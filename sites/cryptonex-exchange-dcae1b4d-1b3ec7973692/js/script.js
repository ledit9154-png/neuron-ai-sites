const markets = [
    { symbol: 'BTCUSDT', name: 'BTC/USDT', price: 65420.50, change: 2.34, high: 66100, low: 64200, volume: '45,210 BTC', base: 'BTC' },
    { symbol: 'ETHUSDT', name: 'ETH/USDT', price: 3510.20, change: -0.85, high: 3600, low: 3450, volume: '128,400 ETH', base: 'ETH' },
    { symbol: 'SOLUSDT', name: 'SOL/USDT', price: 145.80, change: 5.12, high: 150, low: 138, volume: '890,120 SOL', base: 'SOL' },
    { symbol: 'BNBUSDT', name: 'BNB/USDT', price: 580.10, change: 1.15, high: 590, low: 570, volume: '54,320 BNB', base: 'BNB' },
    { symbol: 'XRPUSDT', name: 'XRP/USDT', price: 0.5240, change: -1.20, high: 0.54, low: 0.51, volume: '45,200,000 XRP', base: 'XRP' }
];

let currentMarket = markets[0];
let userBalance = 10000.00;
let openOrders = [];
let tradeHistory = [];
let marketSearchQuery = '';

// DOM элементы
const userBalanceEl = document.getElementById('userBalance');
const marketsListEl = document.getElementById('marketsList');
const marketSearchEl = document.getElementById('marketSearch');
const headerPriceEl = document.getElementById('headerPrice');
const headerChangeEl = document.getElementById('headerChange');
const high24El = document.getElementById('high24');
const low24El = document.getElementById('low24');
const volume24El = document.getElementById('volume24');
const pairTitleEl = document.querySelector('.pair-title');

const buyPriceEl = document.getElementById('buyPrice');
const sellPriceEl = document.getElementById('sellPrice');
const buyAmountEl = document.getElementById('buyAmount');
const sellAmountEl = document.getElementById('sellAmount');
const baseAssetEl = document.getElementById('baseAsset');
const baseAssetSellEl = document.getElementById('baseAssetSell');
const baseAssetLabelEl = document.getElementById('baseAssetLabel');
const baseAssetSellLabel = document.getElementById('baseAssetSellLabel');
const buySymbolEl = document.getElementById('buySymbol');
const sellSymbolEl = document.getElementById('sellSymbol');

const asksContainer = document.getElementById('asksContainer');
const bidsContainer = document.getElementById('bidsContainer');
const spreadPrice = document.getElementById('spreadPrice');

const openOrdersTableBody = document.getElementById('openOrdersTableBody');
const historyTableBody = document.getElementById('historyTableBody');
const openCountEl = document.getElementById('openCount');

// Инициализация графиков Chart.js
const ctx = document.getElementById('priceChart').getContext('2d');
let priceChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'],
        datasets: [{
            label: 'Цена',
            data: [64000, 64500, 64200, 64800, 65100, 64900, currentMarket.price],
            borderColor: '#0ecb81',
            backgroundColor: 'rgba(14, 203, 129, 0.05)',
            borderWidth: 2,
            fill: true,
            tension: 0.2
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { color: '#2b313a' }, ticks: { color: '#848e9c' } },
            y: { grid: { color: '#2b313a' }, ticks: { color: '#848e9c' } }
        }
    }
});

function initMarkets() {
    marketsListEl.innerHTML = '';
    const filtered = markets.filter(m => m.name.toLowerCase().includes(marketSearchQuery.toLowerCase()) || m.symbol.toLowerCase().includes(marketSearchQuery.toLowerCase()));
    
    if (filtered.length === 0) {
        marketsListEl.innerHTML = '<div style="padding: 12px; text-align: center; color: var(--text-secondary); font-size: 13px;">Ничего не найдено</div>';
        return;
    }

    filtered.forEach(m => {
        const div = document.createElement('div');
        div.className = `market-item ${m.symbol === currentMarket.symbol ? 'active' : ''}`;
        div.setAttribute('role', 'button');
        div.setAttribute('tabindex', '0');
        div.innerHTML = `
            <span>${m.name}</span>
            <span class="price">${m.price.toLocaleString(undefined, {minimumFractionDigits: m.price < 1 ? 4 : 2})}</span>
            <span class="change ${m.change >= 0 ? 'green' : 'red'}">${m.change >= 0 ? '+' : ''}${m.change}%</span>
        `;
        div.addEventListener('click', () => selectMarket(m));
        div.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectMarket(m);
            }
        });
        marketsListEl.appendChild(div);
    });
}

marketSearchEl.addEventListener('input', (e) => {
    marketSearchQuery = e.target.value;
    initMarkets();
});

function selectMarket(market) {
    currentMarket = market;
    pairTitleEl.textContent = market.name;
    buyPriceEl.value = market.price;
    sellPriceEl.value = market.price;
    baseAssetEl.textContent = market.base;
    baseAssetSellEl.textContent = market.base;
    baseAssetLabelEl.textContent = market.base;
    baseAssetSellLabel.textContent = market.base;
    buySymbolEl.textContent = market.base;
    sellSymbolEl.textContent = market.base;

    initMarkets();
    updateTerminalInfo();
    generateOrderBook();
    updateChartData();
}

function updateChartData() {
    const base = currentMarket.price;
    const historyData = [base * 0.98, base * 0.99, base * 0.985, base * 0.995, base * 1.002, base * 0.998, base];
    priceChart.data.datasets[0].data = historyData;
    priceChart.data.datasets[0].borderColor = currentMarket.change >= 0 ? '#0ecb81' : '#f6465d';
    priceChart.data.datasets[0].backgroundColor = currentMarket.change >= 0 ? 'rgba(14, 203, 129, 0.05)' : 'rgba(246, 70, 93, 0.05)';
    priceChart.update();
}

function updateTerminalInfo() {
    headerPriceEl.textContent = currentMarket.price.toLocaleString(undefined, {minimumFractionDigits: currentMarket.price < 1 ? 4 : 2});
    headerPriceEl.className = `current-price ${currentMarket.change >= 0 ? 'green' : 'red'}`;
    headerChangeEl.textContent = `${currentMarket.change >= 0 ? '+' : ''}${currentMarket.change}%`;
    headerChangeEl.className = `price-change ${currentMarket.change >= 0 ? 'green' : 'red'}`;
    high24El.textContent = currentMarket.high.toLocaleString();
    low24El.textContent = currentMarket.low.toLocaleString();
    volume24El.textContent = currentMarket.volume;
}

function generateOrderBook() {
    asksContainer.innerHTML = '';
    bidsContainer.innerHTML = '';
    spreadPrice.textContent = currentMarket.price.toLocaleString(undefined, {minimumFractionDigits: currentMarket.price < 1 ? 4 : 2});
    spreadPrice.className = `spread-price ${currentMarket.change >= 0 ? 'green' : 'red'}`;

    const step = currentMarket.price * 0.0002;
    for (let i = 5; i > 0; i--) {
        const askPrice = (currentMarket.price + i * step).toFixed(currentMarket.price < 1 ? 4 : 2);
        const askAmount = (Math.random() * 1.5 + 0.1).toFixed(4);
        const askDiv = document.createElement('div');
        askDiv.className = 'ob-row';
        askDiv.innerHTML = `<span>${askPrice}</span><span>${askAmount}</span><span>${(askPrice * askAmount).toFixed(2)}</span>`;
        asksContainer.appendChild(askDiv);
    }

    for (let i = 1; i <= 5; i++) {
        const bidPrice = (currentMarket.price - i * step).toFixed(currentMarket.price < 1 ? 4 : 2);
        const bidAmount = (Math.random() * 1.5 + 0.1).toFixed(4);
        const bidDiv = document.createElement('div');
        bidDiv.className = 'ob-row';
        bidDiv.innerHTML = `<span>${bidPrice}</span><span>${bidAmount}</span><span>${(bidPrice * bidAmount).toFixed(2)}</span>`;
        bidsContainer.appendChild(bidDiv);
    }
}

// Симуляция живых цен через интервал
setInterval(() => {
    markets.forEach(m => {
        const delta = (Math.random() - 0.48) * (m.price * 0.001);
        m.price = parseFloat((m.price + delta).toFixed(m.price < 1 ? 4 : 2));
        m.change = parseFloat((m.change + (delta > 0 ? 0.01 : -0.01)).toFixed(2));
    });
    updateTerminalInfo();
    initMarkets();
    generateOrderBook();
}, 3000);

// Покупка и продажа
document.getElementById('executeBuy').addEventListener('click', () => {
    const price = parseFloat(buyPriceEl.value);
    const amount = parseFloat(buyAmountEl.value);
    if (!amount || amount <= 0) return alert('Введите корректное количество');
    const total = price * amount;
    if (total > userBalance) return alert('Недостаточно средств на балансе!');

    userBalance -= total;
    userBalanceEl.textContent = userBalance.toLocaleString(undefined, {minimumFractionDigits: 2});

    const order = {
        id: Date.now(),
        time: new Date().toLocaleTimeString(),
        pair: currentMarket.name,
        type: 'Покупка',
        price,
        amount
    };
    openOrders.unshift(order);
    tradeHistory.unshift(order);
    updateTables();
    buyAmountEl.value = '';
});

document.getElementById('executeSell').addEventListener('click', () => {
    const price = parseFloat(sellPriceEl.value);
    const amount = parseFloat(sellAmountEl.value);
    if (!amount || amount <= 0) return alert('Введите корректное количество');

    const total = price * amount;
    userBalance += total;
    userBalanceEl.textContent = userBalance.toLocaleString(undefined, {minimumFractionDigits: 2});

    const order = {
        id: Date.now(),
        time: new Date().toLocaleTimeString(),
        pair: currentMarket.name,
        type: 'Продажа',
        price,
        amount
    };
    openOrders.unshift(order);
    tradeHistory.unshift(order);
    updateTables();
    sellAmountEl.value = '';
});

function updateTables() {
    openCountEl.textContent = openOrders.length;
    openOrdersTableBody.innerHTML = openOrders.length === 0 ? 
        '<tr><td colspan="6" style="text-align: center; color: var(--text-secondary);">Нет открытых ордеров</td></tr>' :
        openOrders.map(o => `
            <tr>
                <td>${o.time}</td>
                <td>${o.pair}</td>
                <td style="color: ${o.type === 'Покупка' ? 'var(--green)' : 'var(--red)'}">${o.type}</td>
                <td>${o.price.toLocaleString()}</td>
                <td>${o.amount}</td>
                <td><button class="btn btn-danger" style="padding: 2px 6px; font-size: 11px;" onclick="cancelOrder(${o.id})">Отмена</button></td>
            </tr>
        `).join('');

    historyTableBody.innerHTML = tradeHistory.length === 0 ?
        '<tr><td colspan="5" style="text-align: center; color: var(--text-secondary);">История сделок пуста</td></tr>' :
        tradeHistory.map(o => `
            <tr>
                <td>${o.time}</td>
                <td>${o.pair}</td>
                <td style="color: ${o.type === 'Покупка' ? 'var(--green)' : 'var(--red)'}">${o.type}</td>
                <td>${o.price.toLocaleString()}</td>
                <td>${o.amount}</td>
            </tr>
        `).join('');
}

window.cancelOrder = function(id) {
    openOrders = openOrders.filter(o => o.id !== id);
    updateTables();
};

// Переключение вкладок нижней панели
document.querySelectorAll('.footer-tab').forEach(tab => {
    tab.addEventListener('click', (e) => {
        document.querySelectorAll('.footer-tab').forEach(t => {
            t.classList.remove('active');
            t.setAttribute('aria-selected', 'false');
        });
        const btn = e.currentTarget;
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        const target = btn.getAttribute('data-target');
        if (target === 'openOrders') {
            document.getElementById('openOrdersPanel').classList.remove('hidden');
            document.getElementById('tradeHistoryPanel').classList.add('hidden');
        } else {
            document.getElementById('openOrdersPanel').classList.add('hidden');
            document.getElementById('tradeHistoryPanel').classList.remove('hidden');
        }
    });
});

// Переключение таймфреймов графиков
document.querySelectorAll('.tf-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        updateChartData();
    });
});

// Модальное окно пополнения
const modal = document.getElementById('depositModal');
document.getElementById('depositBtn').addEventListener('click', () => {
    modal.style.display = 'flex';
    document.getElementById('depositAmount').focus();
});
document.getElementById('closeModal').addEventListener('click', () => modal.style.display = 'none');
document.getElementById('confirmDeposit').addEventListener('click', () => {
    const amt = parseFloat(document.getElementById('depositAmount').value);
    if (amt > 0) {
        userBalance += amt;
        userBalanceEl.textContent = userBalance.toLocaleString(undefined, {minimumFractionDigits: 2});
        modal.style.display = 'none';
    }
});

// Закрытие модального окна по клику вне области или ESC
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
        modal.style.display = 'none';
    }
});

// Первичная инициализация
selectMarket(currentMarket);
updateTables();