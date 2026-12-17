/* Nexus Global Broker - Frontend Logic & Live Simulations */

document.addEventListener('DOMContentLoaded', () => {
    // База данных активов
    const assetsData = [
        { name: 'EUR / USD', ticker: 'EURUSD', category: 'forex', bid: 1.08745, ask: 1.08755, change: 0.34, volume: '$14.2B', icon: '€$' },
        { name: 'GBP / USD', ticker: 'GBPUSD', category: 'forex', bid: 1.25820, ask: 1.25832, change: -0.15, volume: '$9.8B', icon: '£$' },
        { name: 'USD / JPY', ticker: 'USDJPY', category: 'forex', bid: 154.62, ask: 154.64, change: 0.48, volume: '$11.5B', icon: '$¥' },
        { name: 'Apple Inc.', ticker: 'AAPL', category: 'stocks', bid: 182.50, ask: 182.60, change: 1.25, volume: '$4.1B', icon: '' },
        { name: 'Tesla Motors', ticker: 'TSLA', category: 'stocks', bid: 174.20, ask: 174.35, change: -2.10, volume: '$5.6B', icon: 'TS' },
        { name: 'S&P 500 Index', ticker: 'SPX500', category: 'indices', bid: 5180.5, ask: 5181.2, change: 0.62, volume: '$22.4B', icon: '500' },
        { name: 'NASDAQ 100', ticker: 'NAS100', category: 'indices', bid: 18250.0, ask: 18252.5, change: 0.85, volume: '$19.1B', icon: 'NS' },
        { name: 'Bitcoin', ticker: 'BTC', category: 'crypto', bid: 65420.0, ask: 65450.0, change: 3.45, volume: '$35.2B', icon: '₿' },
        { name: 'Ethereum', ticker: 'ETH', category: 'crypto', bid: 3120.0, ask: 3122.5, change: 2.15, volume: '$18.4B', icon: 'Ξ' },
        { name: 'Gold (Спот)', ticker: 'GOLD', category: 'commodities', bid: 2345.80, ask: 2346.20, change: 0.45, volume: '$12.0B', icon: 'Au' },
        { name: 'Brent Crude Oil', ticker: 'OIL', category: 'commodities', bid: 83.40, ask: 83.48, change: -0.82, volume: '$8.3B', icon: 'OIL' }
    ];

    // 1. Рендеринг тикера котировок сверху
    const tickerTrack = document.getElementById('tickerTrack');
    if (tickerTrack) {
        const renderTicker = () => {
            let html = '';
            const items = [...assetsData, ...assetsData];
            items.forEach(item => {
                const chgClass = item.change >= 0 ? 'positive' : 'negative';
                const chgSign = item.change >= 0 ? '+' : '';
                html += `
                    <div class="ticker-item">
                        <span class="ticker-sym">${item.ticker}:</span>
                        <span class="ticker-val">${item.ask.toFixed(2)}</span>
                        <span class="ticker-chg ${chgClass}">(${chgSign}${item.change}%)</span>
                    </div>
                `;
            });
            tickerTrack.innerHTML = html;
        };
        renderTicker();
    }

    // 2. Рендеринг таблицы рынков с фильтрацией и поиском
    const marketsTableBody = document.getElementById('marketsTableBody');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('marketSearchInput');
    let currentCategory = 'all';
    let searchQuery = '';

    const renderMarketsTable = () => {
        if (!marketsTableBody) return;
        
        const filtered = assetsData.filter(item => {
            const matchCat = currentCategory === 'all' || item.category === currentCategory;
            const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                  item.ticker.toLowerCase().includes(searchQuery.toLowerCase());
            return matchCat && matchSearch;
        });

        if (filtered.length === 0) {
            marketsTableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 2rem; color: var(--text-muted);">Активные инструменты не найдены</td></tr>`;
            return;
        }

        let html = '';
        filtered.forEach(item => {
            const chgClass = item.change >= 0 ? 'positive' : 'negative';
            const chgSign = item.change >= 0 ? '+' : '';
            html += `
                <tr>
                    <td>
                        <div class="asset-name-cell">
                            <div class="asset-icon">${item.icon}</div>
                            <span>${item.name}</span>
                        </div>
                    </td>
                    <td><strong>${item.ticker}</strong></td>
                    <td>${item.bid.toFixed(4)} / <span style="color: var(--accent-primary);">${item.ask.toFixed(4)}</span></td>
                    <td><span class="sym-change ${chgClass}">${chgSign}${item.change}%</span></td>
                    <td>${item.volume}</td>
                    <td>
                        <button class="btn btn-primary" style="padding: 0.35rem 0.75rem; font-size: 0.8rem;" onclick="quickTrade('${item.ticker}')">Торговать</button>
                    </td>
                </tr>
            `;
        });
        marketsTableBody.innerHTML = html;
    };

    renderMarketsTable();

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.getAttribute('data-filter');
            renderMarketsTable();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderMarketsTable();
        });
    }

    // 3. Интерактивный терминал в Hero
    const tabBtns = document.querySelectorAll('.terminal-tabs .tab-btn');
    const terminalSymbolName = document.getElementById('terminalSymbolName');
    const terminalPrice = document.getElementById('terminalPrice');
    const terminalChange = document.getElementById('terminalChange');
    const sellBtn = document.getElementById('sellBtn');
    const buyBtn = document.getElementById('buyBtn');
    
    let activeSymbol = assetsData[0];

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const targetTicker = btn.getAttribute('data-asset');
            const found = assetsData.find(a => a.ticker === targetTicker);
            if (found) {
                activeSymbol = found;
                terminalSymbolName.textContent = `${found.name} Spot`;
                terminalPrice.textContent = found.ask.toFixed(5);
                const sign = found.change >= 0 ? '+' : '';
                terminalChange.textContent = `${sign}${found.change}%`;
                terminalChange.className = `sym-change ${found.change >= 0 ? 'positive' : 'negative'}`;
                sellBtn.textContent = `SELL ${found.bid.toFixed(4)}`;
                buyBtn.textContent = `BUY ${found.ask.toFixed(4)}`;
                drawMiniChart();
            }
        });
    });

    // Отрисовка мини-графика на Canvas
    const chartCanvas = document.getElementById('terminalChart');
    const drawMiniChart = () => {
        if (!chartCanvas) return;
        const ctx = chartCanvas.getContext('2d');
        const w = chartCanvas.width;
        const h = chartCanvas.height;

        ctx.clearRect(0, 0, w, h);

        ctx.beginPath();
        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 2;

        const points = 30;
        const step = w / points;
        let currentY = h * 0.6;

        ctx.moveTo(0, currentY);
        for (let i = 1; i <= points; i++) {
            const delta = (Math.random() - 0.48) * 16;
            currentY += delta;
            if (currentY < 20) currentY = 20;
            if (currentY > h - 20) currentY = h - 20;
            ctx.lineTo(i * step, currentY);
        }
        ctx.stroke();

        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.fillStyle = 'rgba(16, 185, 129, 0.08)';
        ctx.fill();
    };
    drawMiniChart();

    // Симуляция живого обновления цен каждые 3.5 секунды
    setInterval(() => {
        assetsData.forEach(item => {
            const diff = (Math.random() - 0.49) * 0.001 * item.ask;
            item.ask += diff;
            item.bid += diff;
            item.change += (Math.random() - 0.5) * 0.02;
            item.change = parseFloat(item.change.toFixed(2));
        });

        if (activeSymbol && terminalPrice) {
            terminalPrice.textContent = activeSymbol.ask.toFixed(5);
            sellBtn.textContent = `SELL ${activeSymbol.bid.toFixed(4)}`;
            buyBtn.textContent = `BUY ${activeSymbol.ask.toFixed(4)}`;
        }

        const track = document.getElementById('tickerTrack');
        if (track && !track.matches(':hover')) {
            let html = '';
            const items = [...assetsData, ...assetsData];
            items.forEach(item => {
                const chgClass = item.change >= 0 ? 'positive' : 'negative';
                const chgSign = item.change >= 0 ? '+' : '';
                html += `
                    <div class="ticker-item">
                        <span class="ticker-sym">${item.ticker}:</span>
                        <span class="ticker-val">${item.ask.toFixed(2)}</span>
                        <span class="ticker-chg ${chgClass}">(${chgSign}${item.change}%)</span>
                    </div>
                `;
            });
            track.innerHTML = html;
        }
    }, 3500);

    window.executeOrder = (type) => {
        const volElement = document.getElementById('tradeVolume');
        const vol = volElement ? volElement.value : '0.5';
        showToast(`Ордер ${type} по ${activeSymbol.ticker} (${vol} лот) успешно исполнен в симуляторе!`);
    };

    if (sellBtn) sellBtn.addEventListener('click', () => executeOrder('SELL'));
    if (buyBtn) buyBtn.addEventListener('click', () => executeOrder('BUY'));

    window.quickTrade = (ticker) => {
        const found = assetsData.find(a => a.ticker === ticker);
        if (found) {
            showToast(`Демо-ордер на покупку ${found.name} открыт по цене ${found.ask.toFixed(4)}`);
        }
    };

    // 4. Переключение вкладок платформ
    const pTabBtns = document.querySelectorAll('.p-tab-btn');
    const platformPanes = document.querySelectorAll('.platform-pane');

    pTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            pTabBtns.forEach(b => b.classList.remove('active'));
            platformPanes.forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            const targetPane = document.getElementById(targetId);
            if (targetPane) targetPane.classList.add('active');
        });
    });

    // 5. Калькулятор маржи
    const calcAsset = document.getElementById('calcAsset');
    const calcLots = document.getElementById('calcLots');
    const calcLeverage = document.getElementById('calcLeverage');
    const resMargin = document.getElementById('resMargin');
    const resPipValue = document.getElementById('resPipValue');

    const updateCalculator = () => {
        if (!calcAsset || !calcLots || !calcLeverage || !resMargin || !resPipValue) return;
        const lots = parseFloat(calcLots.value) || 1;
        const lev = parseInt(calcLeverage.value) || 200;
        let contractSize = 100000;
        let basePrice = 1.0875;

        if (calcAsset.value === 'BTC') { contractSize = 1; basePrice = 65000; }
        else if (calcAsset.value === 'AAPL') { contractSize = 100; basePrice = 182; }
        else if (calcAsset.value === 'GOLD') { contractSize = 100; basePrice = 2345; }

        const notional = lots * contractSize * basePrice;
        const margin = notional / lev;
        const pipVal = lots * (contractSize * 0.0001);

        resMargin.textContent = `$${margin.toFixed(2)}`;
        resPipValue.textContent = `$${pipVal.toFixed(2)}`;
    };

    if (calcAsset) calcAsset.addEventListener('change', updateCalculator);
    if (calcLots) calcLots.addEventListener('input', updateCalculator);
    if (calcLeverage) calcLeverage.addEventListener('change', updateCalculator);
    updateCalculator();

    // 6. Анимация счетчиков в статистике
    const statNums = document.querySelectorAll('.stat-num');
    let animated = false;

    const runCounters = () => {
        statNums.forEach(el => {
            const target = parseInt(el.getAttribute('data-count'), 10);
            const suffix = el.getAttribute('data-suffix') || '';
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                el.textContent = Math.floor(current) + suffix;
            }, 30);
        });
    };

    window.addEventListener('scroll', () => {
        const statsSection = document.querySelector('.stats-section');
        if (statsSection && !animated) {
            const rect = statsSection.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                runCounters();
                animated = true;
            }
        }
    });

    // 7. Модальное окно
    const authModal = document.getElementById('authModal');
    const openAccountBtn = document.getElementById('openAccountBtn');
    const loginBtn = document.getElementById('loginBtn');
    const heroQuickForm = document.getElementById('heroQuickForm');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalTitle = document.getElementById('modalTitle');

    window.openModal = (mode) => {
        if (authModal) {
            if (mode === 'login') {
                if (modalTitle) modalTitle.textContent = 'Вход в торговый терминал';
            } else {
                if (modalTitle) modalTitle.textContent = 'Открыть торговый счет';
            }
            authModal.classList.add('active');
        }
    };

    if (openAccountBtn) openAccountBtn.addEventListener('click', () => openModal('register'));
    if (loginBtn) loginBtn.addEventListener('click', () => openModal('login'));
    
    if (heroQuickForm) {
        heroQuickForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('heroEmail');
            if (emailInput && emailInput.value && emailInput.value.includes('@')) {
                showToast(`Ссылка для активации счета отправлена на ${emailInput.value}`);
                emailInput.value = '';
            } else {
                openModal('register');
            }
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            if (authModal) authModal.classList.remove('active');
        });
    }

    window.handleModalSubmit = (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('modalName');
        const name = nameInput ? nameInput.value : 'Трейдер';
        if (authModal) authModal.classList.remove('active');
        showToast(`Поздравляем, ${name}! Ваш демо-счет успешно создан. Проверьте почту.`);
    };

    if (authModal) {
        authModal.addEventListener('click', (e) => {
            if (e.target === authModal) {
                authModal.classList.remove('active');
            }
        });
    }

    // Мобильное меню
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mainNav = document.getElementById('mainNav');

    if (hamburgerBtn && mainNav) {
        hamburgerBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });

        mainNav.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
            });
        });
    }

    // Уведомления Toast
    window.showToast = (message) => {
        const container = document.getElementById('toastContainer');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    };
});
