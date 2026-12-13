/* CRYPTONEX Exchange Frontend Application */

// База данных торговых пар
const tradingPairs = [
    { symbol: 'BTC/USDT', base: 'BTC', quote: 'USDT', price: 64250.00, change: 3.45, high: 65100.00, low: 62000.00, volume: 1245890.50 },
    { symbol: 'ETH/USDT', base: 'ETH', quote: 'USDT', price: 3480.00, change: -1.20, high: 3550.00, low: 3410.00, volume: 892340.20 },
    { symbol: 'SOL/USDT', base: 'SOL', quote: 'USDT', price: 142.50, change: 8.75, high: 148.00, low: 130.20, volume: 642100.00 },
    { symbol: 'BNB/USDT', base: 'BNB', quote: 'USDT', price: 585.20, change: 0.45, high: 592.00, low: 580.00, volume: 312400.10 },
    { symbol: 'XRP/USDT', base: 'XRP', quote: 'USDT', price: 0.5820, change: 2.10, high: 0.5950, low: 0.5690, volume: 452100.80 },
    { symbol: 'ADA/USDT', base: 'ADA', quote: 'USDT', price: 0.4510, change: -0.85, high: 0.4650, low: 0.4440, volume: 184500.00 },
    { symbol: 'DOGE/USDT', base: 'DOGE', quote: 'USDT', price: 0.1245, change: 5.60, high: 0.1310, low: 0.1180, volume: 721400.50 },
    { symbol: 'AVAX/USDT', base: 'AVAX', quote: 'USDT', price: 28.40, change: -2.30, high: 29.80, low: 27.90, volume: 215400.30 }
];

// Состояние приложения
let state = {
    currentPair: tradingPairs[0],
    balances: {
        USDT: 10000.00,
        BTC: 0.5,
        ETH: 2.0,
        SOL: 0,
        BNB: 0,
        XRP: 0,
        ADA: 0,
        DOGE: 0,
        AVAX: 0
    },
    lockedBalances: {
        USDT: 0,
        BTC: 0,
        ETH: 0,
        SOL: 0,
        BNB: 0,
        XRP: 0,
        ADA: 0,
        DOGE: 0,
        AVAX: 0
    },
    orderType: 'limit', // limit, market, stop
    openOrders: [],
    tradeHistory: [],
    chartTimeframe: '15m'
};

// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', () => {
    initPairsDropdown();
    updateTicker();
    updateBalancesUI();
    initOrderBook();
    initChart();
    initEventListeners();
    initTabs();
    renderAssetsTable();

    // Симуляция живых торгов (каждые 2 секунды)
    setInterval(simulateMarketTick, 2000);
});

// Уведомления (Toasts)
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = type === 'success' ? '<i class="fa-solid fa-circle-check price-up" aria-hidden="true"></i>' : '<i class="fa-solid fa-circle-exclamation price-down" aria-hidden="true"></i>';
    toast.innerHTML = `${icon} <span>${message}</span>`;
    
    container.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Инициализация выпадающего списка пар
function initPairsDropdown() {
    const currentPairEl = document.querySelector('.current-pair');
    const dropdownMenu = document.getElementById('pairs-menu');
    const pairsListEl = document.getElementById('pairs-list');
    const searchInput = document.getElementById('pair-search');

    if (!currentPairEl || !dropdownMenu) return;

    currentPairEl.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdownMenu.classList.toggle('show');
        const isShown = dropdownMenu.classList.contains('show');
        currentPairEl.setAttribute('aria-expanded', isShown);
    });

    currentPairEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            dropdownMenu.classList.toggle('show');
            const isShown = dropdownMenu.classList.contains('show');
            currentPairEl.setAttribute('aria-expanded', isShown);
        }
    });

    document.addEventListener('click', () => {
        dropdownMenu.classList.remove('show');
        currentPairEl.setAttribute('aria-expanded', 'false');
    });

    dropdownMenu.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    function renderList(filter = '') {
        if (!pairsListEl) return;
        pairsListEl.innerHTML = '';
        const filtered = tradingPairs.filter(p => p.symbol.toLowerCase().includes(filter.toLowerCase()));
        
        filtered.forEach(pair => {
            const div = document.createElement('div');
            div.className = 'pair-option';
            div.innerHTML = `
                <span class="p-name">${pair.symbol}</span>
                <span class="p-price ${pair.change >= 0 ? 'price-up' : 'price-down'}">${pair.price.toFixed(pair.price < 1 ? 4 : 2)}</span>
            `;
            div.addEventListener('click', () => {
                switchPair(pair);
                dropdownMenu.classList.remove('show');
                currentPairEl.setAttribute('aria-expanded', 'false');
            });
            pairsListEl.appendChild(div);
        });
    }

    renderList();

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            renderList(e.target.value);
        });
    }
}

// Переключение торговой пары
function switchPair(pair) {
    state.currentPair = pair;
    document.getElementById('active-pair-name').textContent = pair.symbol;
    document.getElementById('order-base-curr').textContent = pair.base;
    document.getElementById('buy-curr-label').textContent = pair.base;
    document.getElementById('sell-curr-label').textContent = pair.base;
    document.getElementById('form-quote-curr').textContent = pair.quote;
    
    document.getElementById('order-price').value = pair.price;
    document.getElementById('order-stop-price').value = '';
    document.getElementById('order-amount').value = '';
    document.getElementById('order-total').value = '';
    document.getElementById('slider-fill').style.width = '0%';

    updateTicker();
    updateBalancesUI();
    initOrderBook();
    redrawChart();
}

// Обновление тикера
function updateTicker() {
    const p = state.currentPair;
    const priceEl = document.getElementById('ticker-price');
    const changeEl = document.getElementById('ticker-change');
    if (!priceEl || !changeEl) return;
    
    priceEl.textContent = p.price.toFixed(p.price < 1 ? 4 : 2);
    priceEl.className = `ticker-val ${p.change >= 0 ? 'price-up' : 'price-down'}`;
    
    changeEl.textContent = `${p.change >= 0 ? '+' : ''}${p.change.toFixed(2)}%`;
    changeEl.className = `ticker-val ${p.change >= 0 ? 'price-up' : 'price-down'}`;

    document.getElementById('ticker-high').textContent = p.high.toFixed(p.price < 1 ? 4 : 2);
    document.getElementById('ticker-low').textContent = p.low.toFixed(p.price < 1 ? 4 : 2);
    document.getElementById('ticker-volume').textContent = p.volume.toLocaleString('en-US', {maximumFractionDigits: 2});
}

// Обновление балансов в интерфейсе
function updateBalancesUI() {
    const quote = state.currentPair.quote;
    
    const headerBalance = document.getElementById('header-balance');
    if (headerBalance) {
        headerBalance.textContent = state.balances.USDT.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    }
    
    const formBalance = document.getElementById('form-available-balance');
    if (formBalance) {
        formBalance.textContent = state.balances[quote].toLocaleString('en-US', {minimumFractionDigits: 4, maximumFractionDigits: 4});
    }
    
    const quoteCurr = document.getElementById('form-quote-curr');
    if (quoteCurr) {
        quoteCurr.textContent = quote;
    }
    
    renderAssetsTable();
    renderOpenOrders();
}

// Инициализация Стакана Ордеров
function initOrderBook() {
    const asksContainer = document.getElementById('asks-container');
    const bidsContainer = document.getElementById('bids-container');
    const currentPriceEl = document.getElementById('ob-current-price');
    const equivalentEl = document.getElementById('ob-current-equivalent');

    if (!asksContainer || !bidsContainer || !currentPriceEl) return;

    const p = state.currentPair;
    currentPriceEl.textContent = p.price.toFixed(p.price < 1 ? 4 : 2);
    if (equivalentEl) {
        equivalentEl.textContent = `≈ $${p.price.toFixed(2)}`;
    }
    currentPriceEl.className = p.change >= 0 ? 'price-up' : 'price-down';

    asksContainer.innerHTML = '';
    bidsContainer.innerHTML = '';

    // Генерация асков (выше текущей цены)
    let askPrice = p.price;
    for (let i = 0; i < 7; i++) {
        askPrice += p.price * 0.0005;
        const amount = (Math.random() * 2 + 0.1).toFixed(4);
        const total = (askPrice * amount).toFixed(2);
        
        const row = document.createElement('div');
        row.className = 'orderbook-row';
        row.innerHTML = `
            <span>${askPrice.toFixed(p.price < 1 ? 4 : 2)}</span>
            <span>${amount}</span>
            <span>${total}</span>
        `;
        row.addEventListener('click', () => {
            document.getElementById('order-price').value = askPrice.toFixed(p.price < 1 ? 4 : 2);
            calculateTotal();
        });
        asksContainer.prepend(row);
    }

    // Генерация бидов (ниже текущей цены)
    let bidPrice = p.price;
    for (let i = 0; i < 7; i++) {
        bidPrice -= p.price * 0.0005;
        const amount = (Math.random() * 2 + 0.1).toFixed(4);
        const total = (bidPrice * amount).toFixed(2);
        
        const row = document.createElement('div');
        row.className = 'orderbook-row';
        row.innerHTML = `
            <span>${bidPrice.toFixed(p.price < 1 ? 4 : 2)}</span>
            <span>${amount}</span>
            <span>${total}</span>
        `;
        row.addEventListener('click', () => {
            document.getElementById('order-price').value = bidPrice.toFixed(p.price < 1 ? 4 : 2);
            calculateTotal();
        });
        bidsContainer.appendChild(row);
    }
}

// Отрисовка графического терминала (Canvas)
let chartData = [];

function initChart() {
    generateChartData();
    redrawChart();
    window.addEventListener('resize', redrawChart);

    // Переключение таймфреймов
    document.querySelectorAll('.tf-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            state.chartTimeframe = e.target.getAttribute('data-tf');
            generateChartData();
            redrawChart();
        });
    });
}

function generateChartData() {
    chartData = [];
    let basePrice = state.currentPair.price;
    let time = Date.now() - 50 * 15 * 60 * 1000;
    
    for (let i = 0; i < 50; i++) {
        const change = (Math.random() - 0.48) * (basePrice * 0.005);
        basePrice += change;
        time += 15 * 60 * 1000;
        chartData.push({
            time: new Date(time),
            price: basePrice
        });
    }
    chartData[chartData.length - 1].price = state.currentPair.price;
}

function redrawChart() {
    const canvas = document.getElementById('cryptoCanvas');
    if (!canvas || !canvas.parentElement) return;
    const ctx = canvas.getContext('2d');
    
    const width = canvas.parentElement.clientWidth;
    const height = canvas.parentElement.clientHeight;
    
    if (width === 0 || height === 0) return;

    canvas.width = width;
    canvas.height = height;
    
    ctx.clearRect(0, 0, width, height);
    
    if (chartData.length === 0) return;

    const prices = chartData.map(d => d.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const padding = 30;
    
    const graphHeight = height - padding * 2;
    const graphWidth = width - 40;

    function getX(index) {
        return 20 + (index / (chartData.length - 1)) * graphWidth;
    }

    function getY(price) {
        if (maxPrice === minPrice) return height / 2;
        return height - padding - ((price - minPrice) / (maxPrice - minPrice)) * graphHeight;
    }

    // Отрисовка сетки
    ctx.strokeStyle = '#2b313a';
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++ ) {
        const y = padding + (graphHeight / 3) * i;
        ctx.beginPath();
        ctx.moveTo(20, y);
        ctx.lineTo(width - 20, y);
        ctx.stroke();
    }

    // Отрисовка градиента области графика
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    const isUp = state.currentPair.change >= 0;
    const colorHex = isUp ? 'rgba(14, 203, 129, ' : 'rgba(246, 70, 93, ';
    
    gradient.addColorStop(0, colorHex + '0.3)');
    gradient.addColorStop(1, colorHex + '0.0)');

    ctx.beginPath();
    ctx.moveTo(getX(0), getY(chartData[0].price));
    for (let i = 1; i < chartData.length; i++) {
        ctx.lineTo(getX(i), getY(chartData[i].price));
    }
    ctx.lineTo(getX(chartData.length - 1), height - padding);
    ctx.lineTo(getX(0), height - padding);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Отрисовка линии тренда
    ctx.beginPath();
    ctx.moveTo(getX(0), getY(chartData[0].price));
    for (let i = 1; i < chartData.length; i++) {
        ctx.lineTo(getX(i), getY(chartData[i].price));
    }
    ctx.strokeStyle = isUp ? '#0ecb81' : '#f6465d';
    ctx.lineWidth = 2;
    ctx.stroke();
}

// Интерактив формы ордеров
function initEventListeners() {
    const priceInput = document.getElementById('order-price');
    const amountInput = document.getElementById('order-amount');

    if (priceInput) {
        priceInput.value = state.currentPair.price;
        priceInput.addEventListener('input', calculateTotal);
    }

    if (amountInput) {
        amountInput.addEventListener('input', calculateTotal);
    }

    // Переключение типа ордера (Лимитный / Рыночный / Стоп-лимит)
    document.querySelectorAll('.order-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            document.querySelectorAll('.order-tab').forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            e.target.classList.add('active');
            e.target.setAttribute('aria-selected', 'true');
            state.orderType = e.target.getAttribute('data-type');
            
            const priceGroup = document.getElementById('price-group');
            const stopPriceGroup = document.getElementById('stop-price-group');

            if (state.orderType === 'market') {
                if (priceGroup) priceGroup.style.display = 'none';
                if (stopPriceGroup) stopPriceGroup.style.display = 'none';
                if (priceInput) priceInput.value = state.currentPair.price;
            } else if (state.orderType === 'stop') {
                if (priceGroup) priceGroup.style.display = 'flex';
                if (stopPriceGroup) stopPriceGroup.style.display = 'flex';
                if (priceInput) priceInput.value = state.currentPair.price;
            } else {
                if (priceGroup) priceGroup.style.display = 'flex';
                if (stopPriceGroup) stopPriceGroup.style.display = 'none';
                if (priceInput) priceInput.value = state.currentPair.price;
            }
            calculateTotal();
        });
    });

    // Процентные кнопки (ползунок)
    document.querySelectorAll('.pct-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const pct = parseInt(e.target.getAttribute('data-pct'));
            const sliderFill = document.getElementById('slider-fill');
            if (sliderFill) sliderFill.style.width = `${pct}%`;
            
            const quote = state.currentPair.quote;
            const available = state.balances[quote] || 0;
            const targetUsdt = (available * pct) / 100;
            const price = parseFloat(priceInput ? priceInput.value : 0) || state.currentPair.price;
            
            if (price > 0 && amountInput) {
                const amount = targetUsdt / price;
                amountInput.value = amount.toFixed(4);
                calculateTotal();
            }
        });
    });

    // Кнопки Купить / Продать
    const btnBuy = document.getElementById('btn-buy');
    const btnSell = document.getElementById('btn-sell');
    if (btnBuy) btnBuy.addEventListener('click', () => executeOrder('BUY'));
    if (btnSell) btnSell.addEventListener('click', () => executeOrder('SELL'));

    // Модальное окно кошелька
    const walletModal = document.getElementById('wallet-modal');
    const openWalletBtn = document.getElementById('open-wallet-modal');
    const closeWalletBtn = document.getElementById('close-wallet-modal');

    if (openWalletBtn && walletModal) {
        openWalletBtn.addEventListener('click', () => {
            walletModal.classList.add('show');
        });
    }
    if (closeWalletBtn && walletModal) {
        closeWalletBtn.addEventListener('click', () => {
            walletModal.classList.remove('show');
        });
    }

    // Модальное окно профиля
    const profileModal = document.getElementById('profile-modal');
    const openProfileBtn = document.getElementById('open-profile-modal');
    const closeProfileBtn = document.getElementById('close-profile-modal');
    const closeProfileBtnAction = document.getElementById('close-profile-btn');

    if (openProfileBtn && profileModal) {
        openProfileBtn.addEventListener('click', () => {
            profileModal.classList.add('show');
        });
    }
    if (closeProfileBtn && profileModal) {
        closeProfileBtn.addEventListener('click', () => {
            profileModal.classList.remove('show');
        });
    }
    if (closeProfileBtnAction && profileModal) {
        closeProfileBtnAction.addEventListener('click', () => {
            profileModal.classList.remove('show');
        });
    }

    window.addEventListener('click', (e) => {
        if (walletModal && e.target === walletModal) walletModal.classList.remove('show');
        if (profileModal && e.target === profileModal) profileModal.classList.remove('show');
    });

    // Пополнение баланса
    document.querySelectorAll('.deposit-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const coin = e.target.getAttribute('data-coin');
            const amount = parseFloat(e.target.getAttribute('data-amount'));
            
            state.balances[coin] = (state.balances[coin] || 0) + amount;
            updateBalancesUI();
            showToast(`Успешно зачислено ${amount} ${coin}!`, 'success');
            if (walletModal) walletModal.classList.remove('show');
        });
    });
}

function calculateTotal() {
    const priceEl = document.getElementById('order-price');
    const amountEl = document.getElementById('order-amount');
    const totalInput = document.getElementById('order-total');
    if (!totalInput) return;

    const price = parseFloat(priceEl ? priceEl.value : 0) || 0;
    const amount = parseFloat(amountEl ? amountEl.value : 0) || 0;
    
    const total = price * amount;
    totalInput.value = total > 0 ? total.toFixed(2) : '';
}

// Исполнение ордера или размещение лимитного
function executeOrder(side) {
    const priceInput = document.getElementById('order-price');
    const amountInput = document.getElementById('order-amount');

    const price = state.orderType === 'market' ? state.currentPair.price : parseFloat(priceInput ? priceInput.value : 0);
    const amount = parseFloat(amountInput ? amountInput.value : 0);

    if (!amount || amount <= 0) {
        showToast('Введите корректное количество', 'error');
        return;
    }

    const total = price * amount;
    const base = state.currentPair.base;
    const quote = state.currentPair.quote;

    if (state.orderType === 'market') {
        if (side === 'BUY') {
            if (state.balances[quote] < total) {
                showToast(`Недостаточно средств (${quote})`, 'error');
                return;
            }
            state.balances[quote] -= total;
            state.balances[base] = (state.balances[base] || 0) + amount;
            showToast(`Рыночный ордер: куплено ${amount} ${base}!`, 'success');
        } else {
            if ((state.balances[base] || 0) < amount) {
                showToast(`Недостаточно актива (${base})`, 'error');
                return;
            }
            state.balances[base] -= amount;
            state.balances[quote] += total;
            showToast(`Рыночный ордер: продано ${amount} ${base}!`, 'success');
        }

        const now = new Date().toLocaleTimeString();
        state.tradeHistory.unshift({
            time: now,
            pair: state.currentPair.symbol,
            side: side,
            price: price,
            amount: amount,
            status: 'Исполнено'
        });
        renderTradeHistory();
    } else {
        if (side === 'BUY') {
            if (state.balances[quote] < total) {
                showToast(`Недостаточно средств для ордера (${quote})`, 'error');
                return;
            }
            state.balances[quote] -= total;
            state.lockedBalances[quote] = (state.lockedBalances[quote] || 0) + total;
        } else {
            if ((state.balances[base] || 0) < amount) {
                showToast(`Недостаточно актива для ордера (${base})`, 'error');
                return;
            }
            state.balances[base] -= amount;
            state.lockedBalances[base] = (state.lockedBalances[base] || 0) + amount;
        }

        const newOrder = {
            id: Date.now(),
            time: new Date().toLocaleTimeString(),
            pair: state.currentPair.symbol,
            type: state.orderType.toUpperCase() + ' ' + (side === 'BUY' ? 'BUY' : 'SELL'),
            side: side,
            price: price,
            amount: amount,
            base: base,
            quote: quote,
            total: total
        };
        state.openOrders.unshift(newOrder);
        showToast(`Лимитный ордер успешно размещен`, 'success');
        renderOpenOrders();
    }

    updateBalancesUI();
    
    if (amountInput) amountInput.value = '';
    const totalInput = document.getElementById('order-total');
    if (totalInput) totalInput.value = '';
    const sliderFill = document.getElementById('slider-fill');
    if (sliderFill) sliderFill.style.width = '0%';
}

// Отмена открытого ордера
window.cancelOrder = function(orderId) {
    const index = state.openOrders.findIndex(o => o.id === orderId);
    if (index === -1) return;

    const order = state.openOrders[index];
    if (order.side === 'BUY') {
        state.lockedBalances[order.quote] -= order.total;
        state.balances[order.quote] += order.total;
    } else {
        state.lockedBalances[order.base] -= order.amount;
        state.balances[order.base] += order.amount;
    }

    state.openOrders.splice(index, 1);
    showToast(`Ордер #${orderId} отменен`, 'success');
    updateBalancesUI();
};

// Инициализация вкладок внизу страницы
function initTabs() {
    document.querySelectorAll('.bottom-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            document.querySelectorAll('.bottom-tab').forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            e.target.classList.add('active');
            e.target.setAttribute('aria-selected', 'true');
            const targetId = e.target.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);
            if (targetContent) targetContent.classList.add('active');
        });
    });
}

function renderOpenOrders() {
    const tbody = document.getElementById('open-orders-tbody');
    const countEl = document.getElementById('open-count');
    if (countEl) countEl.textContent = state.openOrders.length;
    if (!tbody) return;

    if (state.openOrders.length === 0) {
        tbody.innerHTML = '<tr class="empty-row"><td colspan="6">Нет открытых ордеров</td></tr>';
        return;
    }

    tbody.innerHTML = '';
    state.openOrders.forEach(order => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${order.time}</td>
            <td>${order.pair}</td>
            <td class="${order.side === 'BUY' ? 'price-up' : 'price-down'}">${order.type}</td>
            <td>${order.price.toFixed(order.price < 1 ? 4 : 2)}</td>
            <td>${order.amount}</td>
            <td><button class="cancel-order-btn" onclick="cancelOrder(${order.id})">Отмена</button></td>
        `;
        tbody.appendChild(tr);
    });
}

function renderTradeHistory() {
    const tbody = document.getElementById('trade-history-tbody');
    if (!tbody) return;

    if (state.tradeHistory.length === 0) {
        tbody.innerHTML = '<tr class="empty-row"><td colspan="6">История сделок пуста</td></tr>';
        return;
    }

    tbody.innerHTML = '';
    state.tradeHistory.forEach(trade => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${trade.time}</td>
            <td>${trade.pair}</td>
            <td class="${trade.side === 'BUY' ? 'price-up' : 'price-down'}">${trade.side === 'BUY' ? 'Покупка' : 'Продажа'}</td>
            <td>${trade.price.toFixed(trade.price < 1 ? 4 : 2)}</td>
            <td>${trade.amount}</td>
            <td class="price-up">${trade.status}</td>
        `;
        tbody.appendChild(tr);
    });
}

function renderAssetsTable() {
    const tbody = document.getElementById('assets-tbody');
    if (!tbody) return;
    tbody.innerHTML = '';

    Object.keys(state.balances).forEach(coin => {
        const balance = state.balances[coin];
        const locked = state.lockedBalances[coin] || 0;
        if (balance > 0 || locked > 0 || coin === 'USDT' || coin === 'BTC' || coin === 'ETH') {
            let usdtEq = (balance + locked);
            if (coin !== 'USDT') {
                const foundPair = tradingPairs.find(p => p.base === coin && p.quote === 'USDT');
                if (foundPair) {
                    usdtEq = (balance + locked) * foundPair.price;
                } else {
                    usdtEq = 0;
                }
            }

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${coin}</strong></td>
                <td>${balance.toFixed(4)}</td>
                <td>${locked.toFixed(4)}</td>
                <td>$${usdtEq.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
            `;
            tbody.appendChild(tr);
        }
    });
}

// Симуляция изменения рынка в реальном времени
function simulateMarketTick() {
    tradingPairs.forEach(pair => {
        const delta = (Math.random() - 0.49) * (pair.price * 0.002);
        pair.price += delta;
        pair.change += (Math.random() - 0.5) * 0.05;
        if (pair.price > pair.high) pair.high = pair.price;
        if (pair.price < pair.low) pair.low = pair.price;
    });

    updateTicker();
    initOrderBook();
    
    if (state.openOrders.length > 0) {
        const currentPrice = state.currentPair.price;
        state.openOrders.forEach((order, index) => {
            if (order.pair === state.currentPair.symbol) {
                let executed = false;
                if (order.side === 'BUY' && currentPrice <= order.price) {
                    executed = true;
                } else if (order.side === 'SELL' && currentPrice >= order.price) {
                    executed = true;
                }

                if (executed) {
                    if (order.side === 'BUY') {
                        state.lockedBalances[order.quote] -= order.total;
                        state.balances[order.base] = (state.balances[order.base] || 0) + order.amount;
                    } else {
                        state.lockedBalances[order.base] -= order.amount;
                        state.balances[order.quote] += order.total;
                    }

                    state.tradeHistory.unshift({
                        time: new Date().toLocaleTimeString(),
                        pair: order.pair,
                        side: order.side,
                        price: order.price,
                        amount: order.amount,
                        status: 'Исполнено'
                    });

                    showToast(`Лимитный ордер по ${order.pair} исполнен!`, 'success');
                    state.openOrders.splice(index, 1);
                    updateBalancesUI();
                    renderTradeHistory();
                }
            }
        });
    }

    if (chartData.length > 0) {
        chartData.shift();
        chartData.push({
            time: new Date(),
            price: state.currentPair.price
        });
        redrawChart();
    }
}