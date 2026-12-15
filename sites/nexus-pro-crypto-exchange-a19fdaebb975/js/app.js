const canvas = document.getElementById('bg-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 800;
const posArray = new Float32Array(particlesCount * 3);

for(let i = 0; i < particlesCount * 3; i++) {
  posArray[i] = (Math.random() - 0.5) * 50;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

const particlesMaterial = new THREE.PointsMaterial({
  size: 0.12,
  color: 0x16B89A,
  transparent: true,
  opacity: 0.7
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

camera.position.z = 25;

let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (event) => {
  mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
});

function animate3D() {
  requestAnimationFrame(animate3D);
  particlesMesh.rotation.y += 0.0008 + mouseX * 0.0005;
  particlesMesh.rotation.x += 0.0005 + mouseY * 0.0005;
  renderer.render(scene, camera);
}
animate3D();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

let cryptoData = [
  { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin', price: 91450, change: 3.42, high: 92800, low: 89100, category: 'layer1', icon: '₿' },
  { id: 'ethereum', symbol: 'ETH', name: 'Ethereum', price: 3420, change: -1.15, high: 3510, low: 3380, category: 'layer1', icon: 'Ξ' },
  { id: 'solana', symbol: 'SOL', name: 'Solana', price: 215.8, change: 8.64, high: 222.0, low: 198.5, category: 'layer1', icon: '◎' },
  { id: 'cardano', symbol: 'ADA', name: 'Cardano', price: 0.85, change: 2.10, high: 0.88, low: 0.82, category: 'layer1', icon: '₳' },
  { id: 'ripple', symbol: 'XRP', name: 'XRP', price: 2.34, change: 5.40, high: 2.45, low: 2.15, category: 'layer1', icon: '✕' },
  { id: 'chainlink', symbol: 'LINK', name: 'Chainlink', price: 18.90, change: -0.45, high: 19.50, low: 18.20, category: 'defi', icon: '⬡' },
  { id: 'uniswap', symbol: 'UNI', name: 'Uniswap', price: 12.40, change: 4.12, high: 12.90, low: 11.80, category: 'defi', icon: '🦄' },
  { id: 'avalanche-2', symbol: 'AVAX', name: 'Avalanche', price: 42.50, change: 1.85, high: 44.00, low: 41.20, category: 'layer1', icon: '🔺' },
  { id: 'polkadot', symbol: 'DOT', name: 'Polkadot', price: 8.75, change: -2.30, high: 9.10, low: 8.50, category: 'layer1', icon: '●' },
  { id: 'polygon-ecosystem-token', symbol: 'POL', name: 'Polygon', price: 0.62, change: 0.95, high: 0.65, low: 0.60, category: 'layer1', icon: '⬟' }
];

let favorites = JSON.parse(localStorage.getItem('nexus_favs')) || ['bitcoin', 'ethereum', 'solana'];
let activePair = cryptoData[0];
let userBalanceUSD = parseFloat(localStorage.getItem('nexus_balance')) || 10000.00;
let userHoldings = JSON.parse(localStorage.getItem('nexus_holdings')) || { BTC: 0.5, ETH: 3.0, SOL: 15.0 };
let activeOrders = JSON.parse(localStorage.getItem('nexus_orders')) || [];
let tradeHistory = JSON.parse(localStorage.getItem('nexus_history')) || [];
let currentPortfolioTab = 'orders';

const ctx = document.getElementById('cryptoChart').getContext('2d');

const chartGradient = ctx.createLinearGradient(0, 0, 0, 300);
chartGradient.addColorStop(0, 'rgba(22, 184, 154, 0.4)');
chartGradient.addColorStop(1, 'rgba(22, 184, 154, 0.0)');

let cryptoChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00', 'Сейчас'],
    datasets: [{
      label: 'Цена',
      data: [90000, 90500, 89800, 91200, 90800, 91500, 91100, 91300, 91450],
      borderColor: '#16B89A',
      borderWidth: 2,
      backgroundColor: chartGradient,
      fill: true,
      tension: 0.35,
      pointRadius: 0,
      pointHoverRadius: 6
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: '#0D2932',
        titleColor: '#F1FAF7',
        bodyColor: '#16B89A',
        borderColor: '#38C9B0',
        borderWidth: 1
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(56, 201, 176, 0.08)' },
        ticks: { color: '#9BBAB5', font: { family: 'JetBrains Mono', size: 10 } }
      },
      y: {
        grid: { color: 'rgba(56, 201, 176, 0.08)' },
        ticks: { color: '#9BBAB5', font: { family: 'JetBrains Mono', size: 10 } }
      }
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false
    }
  }
});

function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>⚡</span> ${message}`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function updateHeaderBalance() {
  document.getElementById('header-balance').textContent = userBalanceUSD.toLocaleString('en-US', { minimumFractionDigits: 2 });
  document.getElementById('max-buy-label').textContent = `Доступно: ${userBalanceUSD.toLocaleString('en-US', { minimumFractionDigits: 2 })} USDT`;
  
  const holding = userHoldings[activePair.symbol] || 0;
  document.getElementById('max-sell-label').textContent = `Доступно: ${holding} ${activePair.symbol}`;
  document.getElementById('buy-unit-label').textContent = activePair.symbol;
  document.getElementById('sell-unit-label').textContent = activePair.symbol;

  localStorage.setItem('nexus_balance', userBalanceUSD);
  localStorage.setItem('nexus_holdings', JSON.stringify(userHoldings));
}

function renderCryptoList(filter = 'all', searchQuery = '') {
  const container = document.getElementById('crypto-list-container');
  container.innerHTML = '';

  let filtered = cryptoData.filter(coin => {
    const matchesSearch = coin.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          coin.symbol.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    if (filter === 'fav') return favorites.includes(coin.id);
    if (filter === 'layer1') return coin.category === 'layer1';
    if (filter === 'defi') return coin.category === 'defi';
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div style="text-align: center; color: var(--muted); padding: 20px; font-size: 13px;">Монеты не найдены</div>`;
    return;
  }

  filtered.forEach(coin => {
    const isFav = favorites.includes(coin.id);
    const isActive = activePair.id === coin.id;
    const item = document.createElement('div');
    item.className = `crypto-item ${isActive ? 'active' : ''}`;
    item.innerHTML = `
      <div style="display: flex; align-items: center; gap: 8px;">
        <button class="fav-btn ${isFav ? 'active' : ''}" data-id="${coin.id}" title="В избранное">★</button>
        <div class="crypto-info" onclick="selectPair('${coin.id}')" style="cursor: pointer; display: flex; align-items: center; gap: 10px;">
          <div class="crypto-icon">${coin.icon}</div>
          <div class="crypto-names">
            <div class="symbol">${coin.symbol}/USDT</div>
            <div class="name">${coin.name}</div>
          </div>
        </div>
      </div>
      <div class="crypto-price-col" onclick="selectPair('${coin.id}')" style="cursor: pointer;">
        <div class="crypto-price mono">$${coin.price >= 10 ? coin.price.toLocaleString('en-US') : coin.price.toFixed(4)}</div>
        <div class="price-change mono ${coin.change >= 0 ? 'positive' : 'negative'}">
          ${coin.change >= 0 ? '+' : ''}${coin.change}%
        </div>
      </div>
    `;
    container.appendChild(item);
  });

  container.querySelectorAll('.fav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      if (favorites.includes(id)) {
        favorites = favorites.filter(f => f !== id);
        showToast(`Монета удалена из избранного`);
      } else {
        favorites.push(id);
        showToast(`Монета добавлена в избранное`);
      }
      localStorage.setItem('nexus_favs', JSON.stringify(favorites));
      renderCryptoList(currentFilter, document.getElementById('market-search').value);
    });
  });
}

let currentFilter = 'all';
document.querySelectorAll('.tabs .tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tabs .tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.getAttribute('data-filter');
    renderCryptoList(currentFilter, document.getElementById('market-search').value);
  });
});

document.getElementById('market-search').addEventListener('input', (e) => {
  renderCryptoList(currentFilter, e.target.value);
});

function selectPair(id) {
  const found = cryptoData.find(c => c.id === id);
  if (found) {
    activePair = found;
    document.getElementById('active-pair-name').textContent = `${activePair.symbol} / USDT`;
    document.getElementById('active-pair-price').textContent = `$${activePair.price >= 10 ? activePair.price.toLocaleString() : activePair.price.toFixed(4)}`;
    
    const changeEl = document.getElementById('active-pair-change');
    changeEl.textContent = `${activePair.change >= 0 ? '+' : ''}${activePair.change}%`;
    changeEl.className = `stat-val mono ${activePair.change >= 0 ? 'positive' : 'negative'}`;
    
    document.getElementById('active-pair-high').textContent = `$${activePair.high >= 10 ? activePair.high.toLocaleString() : activePair.high.toFixed(4)}`;
    document.getElementById('active-pair-low').textContent = `$${activePair.low >= 10 ? activePair.low.toLocaleString() : activePair.low.toFixed(4)}`;

    document.getElementById('buy-price-input').value = activePair.price;
    document.getElementById('sell-price-input').value = activePair.price;

    updateHeaderBalance();
    renderOrderBook();
    renderCryptoList(currentFilter, document.getElementById('market-search').value);
    updateChartData();
  }
}

window.selectPair = selectPair;

function renderOrderBook() {
  const asksContainer = document.getElementById('asks-container');
  const bidsContainer = document.getElementById('bids-container');
  
  asksContainer.innerHTML = `
    <div class="ob-header">
      <span>Цена</span>
      <span>Объём</span>
      <span>Всего</span>
    </div>
  `;
  bidsContainer.innerHTML = '';

  let basePrice = activePair.price;
  let totalAsk = 0;
  let totalBid = 0;

  let asksList = [];
  for (let i = 7; i > 0; i--) {
    let p = basePrice * (1 + i * 0.0008);
    let amount = (Math.random() * 2 + 0.1).toFixed(3);
    totalAsk += parseFloat(amount);
    asksList.push({ price: p, amount, total: totalAsk.toFixed(3) });
  }

  asksList.forEach(row => {
    let depthPercent = Math.min((row.total / (totalAsk || 1)) * 100, 100);
    let div = document.createElement('div');
    div.className = 'ob-row';
    div.innerHTML = `
      <div class="ob-depth-bar" style="width: ${depthPercent}%"></div>
      <span class="mono">${row.price >= 10 ? row.price.toFixed(2) : row.price.toFixed(4)}</span>
      <span class="mono">${row.amount}</span>
      <span class="mono">${row.total}</span>
    `;
    div.onclick = () => { document.getElementById('buy-price-input').value = row.price.toFixed(2); };
    asksContainer.appendChild(div);
  });

  document.getElementById('spread-price-display').textContent = `$${basePrice >= 10 ? basePrice.toLocaleString('en-US', {minimumFractionDigits: 2}) : basePrice.toFixed(4)}`;
  document.getElementById('spread-price-display').className = `current-price-spread mono ${activePair.change >= 0 ? 'positive' : 'negative'}`;

  let bidsList = [];
  for (let i = 1; i <= 7; i++) {
    let p = basePrice * (1 - i * 0.0008);
    let amount = (Math.random() * 2 + 0.1).toFixed(3);
    totalBid += parseFloat(amount);
    bidsList.push({ price: p, amount, total: totalBid.toFixed(3) });
  }

  bidsList.forEach(row => {
    let depthPercent = Math.min((row.total / (totalBid || 1)) * 100, 100);
    let div = document.createElement('div');
    div.className = 'ob-row';
    div.innerHTML = `
      <div class="ob-depth-bar" style="width: ${depthPercent}%"></div>
      <span class="mono">${row.price >= 10 ? row.price.toFixed(2) : row.price.toFixed(4)}</span>
      <span class="mono">${row.amount}</span>
      <span class="mono">${row.total}</span>
    `;
    div.onclick = () => { document.getElementById('sell-price-input').value = row.price.toFixed(2); };
    bidsContainer.appendChild(div);
  });
}

function updateChartData() {
  let base = activePair.price;
  let mockData = [];
  for (let i = 0; i < 9; i++) {
    let variance = (Math.random() - 0.48) * (base * 0.02);
    mockData.push(parseFloat((base + variance).toFixed(2)));
  }
  mockData[8] = base;

  cryptoChart.data.datasets[0].data = mockData;
  cryptoChart.data.datasets[0].borderColor = activePair.change >= 0 ? '#16B89A' : '#FF4D6D';
  
  const grad = ctx.createLinearGradient(0, 0, 0, 300);
  grad.addColorStop(0, activePair.change >= 0 ? 'rgba(22, 184, 154, 0.4)' : 'rgba(255, 77, 109, 0.4)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  cryptoChart.data.datasets[0].backgroundColor = grad;

  cryptoChart.update();
}

function renderPortfolioView() {
  const thead = document.getElementById('portfolio-table-head');
  const tbody = document.getElementById('orders-table-body');

  if (currentPortfolioTab === 'orders') {
    thead.innerHTML = `
      <tr>
        <th>Время</th>
        <th>Пара</th>
        <th>Тип</th>
        <th>Цена исполнения</th>
        <th>Количество</th>
        <th>Статус</th>
        <th>Действие</th>
      </tr>
    `;
    if (activeOrders.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; color: var(--muted); padding: 24px;">
            Нет активных ордеров. Совершите сделку через торговую панель выше.
          </td>
        </tr>
      `;
      return;
    }
    tbody.innerHTML = '';
    activeOrders.forEach((ord, index) => {
      let tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="mono">${ord.time}</td>
        <td style="font-weight: 700;">${ord.pair}</td>
        <td style="color: ${ord.type === 'BUY' ? 'var(--success)' : 'var(--danger)'}; font-weight: 700;">${ord.type}</td>
        <td class="mono">$${ord.price.toLocaleString()}</td>
        <td class="mono">${ord.amount}</td>
        <td><span style="color: var(--success); background: rgba(22,184,154,0.1); padding: 2px 8px; border-radius: 4px; font-size: 11px;">Исполнен</span></td>
        <td><button class="btn btn-outline" style="padding: 2px 8px; font-size: 11px;" onclick="cancelOrder(${index})">Отмена</button></td>
      `;
      tbody.appendChild(tr);
    });
  } else if (currentPortfolioTab === 'history') {
    thead.innerHTML = `
      <tr>
        <th>Время</th>
        <th>Пара</th>
        <th>Тип</th>
        <th>Цена</th>
        <th>Количество</th>
        <th>Сумма (USDT)</th>
      </tr>
    `;
    if (tradeHistory.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; color: var(--muted); padding: 24px;">
            История сделок пуста.
          </td>
        </tr>
      `;
      return;
    }
    tbody.innerHTML = '';
    tradeHistory.forEach(tx => {
      let tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="mono">${tx.time}</td>
        <td style="font-weight: 700;">${tx.pair}</td>
        <td style="color: ${tx.type === 'BUY' ? 'var(--success)' : 'var(--danger)'}; font-weight: 700;">${tx.type}</td>
        <td class="mono">$${tx.price.toLocaleString()}</td>
        <td class="mono">${tx.amount}</td>
        <td class="mono">$${tx.totalUSD.toLocaleString('en-US', {minimumFractionDigits: 2})}</td>
      `;
      tbody.appendChild(tr);
    });
  } else if (currentPortfolioTab === 'wallet') {
    thead.innerHTML = `
      <tr>
        <th>Актив</th>
        <th>Название</th>
        <th>Доступно</th>
        <th>Цена в USDT</th>
        <th>Стоимость (USDT)</th>
      </tr>
    `;
    tbody.innerHTML = `
      <tr>
        <td style="font-weight: 700;">USDT</td>
        <td>Tether USD</td>
        <td class="mono">${userBalanceUSD.toLocaleString('en-US', {minimumFractionDigits: 2})}</td>
        <td class="mono">$1.00</td>
        <td class="mono">$${userBalanceUSD.toLocaleString('en-US', {minimumFractionDigits: 2})}</td>
      </tr>
    `;

    Object.keys(userHoldings).forEach(symbol => {
      let amount = userHoldings[symbol];
      if (amount > 0) {
        let coinInfo = cryptoData.find(c => c.symbol === symbol);
        let coinPrice = coinInfo ? coinInfo.price : 0;
        let valUsdt = amount * coinPrice;
        let tr = document.createElement('tr');
        tr.innerHTML = `
          <td style="font-weight: 700;">${symbol}</td>
          <td>${coinInfo ? coinInfo.name : symbol}</td>
          <td class="mono">${amount}</td>
          <td class="mono">$${coinPrice.toLocaleString()}</td>
          <td class="mono">$${valUsdt.toLocaleString('en-US', {minimumFractionDigits: 2})}</td>
        `;
        tbody.appendChild(tr);
      }
    });
  }
  localStorage.setItem('nexus_orders', JSON.stringify(activeOrders));
  localStorage.setItem('nexus_history', JSON.stringify(tradeHistory));
}

document.querySelectorAll('.portfolio-tabs .tab-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    document.querySelectorAll('.portfolio-tabs .tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const text = btn.textContent.trim();
    if (text.includes('Открытые')) currentPortfolioTab = 'orders';
    else if (text.includes('История')) currentPortfolioTab = 'history';
    else if (text.includes('Балансы')) currentPortfolioTab = 'wallet';
    renderPortfolioView();
  });
});

window.cancelOrder = function(index) {
  let ord = activeOrders[index];
  if (ord.type === 'BUY') {
    userBalanceUSD += ord.totalUSD;
    userHoldings[ord.symbol] = Math.max(0, (userHoldings[ord.symbol] || 0) - ord.amount);
  } else {
    userBalanceUSD -= ord.totalUSD;
    userHoldings[ord.symbol] = (userHoldings[ord.symbol] || 0) + ord.amount;
  }
  activeOrders.splice(index, 1);
  updateHeaderBalance();
  renderPortfolioView();
  showToast('Ордер отменен, средства возвращены');
};

document.getElementById('execute-buy-btn').addEventListener('click', () => {
  let price = parseFloat(document.getElementById('buy-price-input').value);
  let amount = parseFloat(document.getElementById('buy-amount-input').value);

  if (!price || !amount || amount <= 0) {
    showToast('⚠️ Укажите корректную сумму и цену для покупки');
    return;
  }

  let totalUSD = price * amount;
  if (totalUSD > userBalanceUSD) {
    showToast('❌ Недостаточно средств на балансе USDT');
    return;
  }

  userBalanceUSD -= totalUSD;
  userHoldings[activePair.symbol] = (userHoldings[activePair.symbol] || 0) + amount;

  let now = new Date().toLocaleTimeString();
  let newOrder = {
    time: now,
    pair: `${activePair.symbol}/USDT`,
    type: 'BUY',
    price: price,
    amount: amount,
    totalUSD: totalUSD,
    symbol: activePair.symbol
  };
  activeOrders.unshift(newOrder);
  tradeHistory.unshift(newOrder);

  updateHeaderBalance();
  renderPortfolioView();
  showToast(`✅ Успешно куплено ${amount} ${activePair.symbol} за $${totalUSD.toFixed(2)}`);
  document.getElementById('buy-amount-input').value = '';
});

document.getElementById('execute-sell-btn').addEventListener('click', () => {
  let price = parseFloat(document.getElementById('sell-price-input').value);
  let amount = parseFloat(document.getElementById('sell-amount-input').value);
  let currentHolding = userHoldings[activePair.symbol] || 0;

  if (!price || !amount || amount <= 0) {
    showToast('⚠️ Укажите корректную сумму и цену для продажи');
    return;
  }

  if (amount > currentHolding) {
    showToast(`❌ Недостаточно монеты ${activePair.symbol} в портфеле`);
    return;
  }

  let totalUSD = price * amount;
  userBalanceUSD += totalUSD;
  userHoldings[activePair.symbol] = currentHolding - amount;

  let now = new Date().toLocaleTimeString();
  let newOrder = {
    time: now,
    pair: `${activePair.symbol}/USDT`,
    type: 'SELL',
    price: price,
    amount: amount,
    totalUSD: totalUSD,
    symbol: activePair.symbol
  };
  activeOrders.unshift(newOrder);
  tradeHistory.unshift(newOrder);

  updateHeaderBalance();
  renderPortfolioView();
  showToast(`✅ Успешно продано ${amount} ${activePair.symbol} за $${totalUSD.toFixed(2)}`);
  document.getElementById('sell-amount-input').value = '';
});

document.getElementById('deposit-demo-btn').addEventListener('click', () => {
  userBalanceUSD += 5000;
  updateHeaderBalance();
  if (currentPortfolioTab === 'wallet') renderPortfolioView();
  showToast('💰 Баланс пополнен на 5,000 демо-USDT');
});

document.getElementById('reset-balance-btn').addEventListener('click', () => {
  userBalanceUSD = 10000;
  userHoldings = { BTC: 0.5, ETH: 3.0, SOL: 15.0 };
  activeOrders = [];
  tradeHistory = [];
  updateHeaderBalance();
  renderPortfolioView();
  showToast('🔄 Демо-баланс сброшен к исходному');
});

async function fetchLiveCryptoPrices() {
  try {
    const ids = cryptoData.map(c => c.id).join(',');
    const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();

    let updated = false;
    cryptoData.forEach(coin => {
      if (data[coin.id]) {
        let newPrice = data[coin.id].usd;
        let newChange = data[coin.id].usd_24h_change;
        if (newPrice && newPrice !== coin.price) {
          coin.price = newPrice;
          if (newChange !== undefined) coin.change = parseFloat(newChange.toFixed(2));
          if (newPrice > coin.high) coin.high = newPrice;
          if (newPrice < coin.low) coin.low = newPrice;
          updated = true;
        }
      }
    });

    if (updated) {
      renderCryptoList(currentFilter, document.getElementById('market-search').value);
      selectPair(activePair.id);
      document.getElementById('update-indicator').style.color = 'var(--success)';
    }
  } catch (err) {
    console.warn('CoinGecko API rate limit or offline, using simulated live ticks:', err);
    document.getElementById('update-indicator').style.color = '#FFA500';
    
    cryptoData.forEach(coin => {
      let delta = (Math.random() - 0.49) * (coin.price * 0.001);
      coin.price = parseFloat((coin.price + delta).toFixed(coin.price < 1 ? 4 : 2));
      coin.change = parseFloat((coin.change + (Math.random() - 0.5) * 0.1).toFixed(2));
    });
    renderCryptoList(currentFilter, document.getElementById('market-search').value);
    selectPair(activePair.id);
  }
}

selectPair('bitcoin');
renderCryptoList();
renderPortfolioView();
updateHeaderBalance();

setInterval(fetchLiveCryptoPrices, 12000);