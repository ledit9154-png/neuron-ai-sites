/**
 * AEGIS PRIME — Professional Crypto Exchange Terminal
 * Complete frontend engine with live CoinGecko API integration, fallback simulation, order book, interactive canvas charts, Phaser 3 arcade runner and robust UI state handling.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Состояние приложения
    const state = {
        activeTab: 'trade',
        activePair: 'BTC/USDT',
        balance: 100000.00,
        assets: {
            USDT: 100000.00,
            BTC: 0.45,
            ETH: 4.5,
            SOL: 25.0,
            AVAX: 120.0,
            LINK: 350.0
        },
        watchlist: ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'AVAX/USDT'],
        markets: [],
        orderType: 'spot',
        buyOrSell: 'buy',
        subOrderType: 'market',
        timeframe: '1H',
        openOrders: [],
        isApiLive: false,
        gameInstance: null
    };

    // Базовые моковые данные рынка при недоступности внешнего API
    const fallbackCoins = [
        { id: 'bitcoin', symbol: 'btc', name: 'Bitcoin', current_price: 68420.50, price_change_percentage_24h: 4.28, high_24h: 69150.00, low_24h: 65210.00, total_volume: 1482904112, sparkline_in_7d: { price: [65000, 66200, 65800, 67100, 67900, 68420] } },
        { id: 'ethereum', symbol: 'eth', name: 'Ethereum', current_price: 3540.20, price_change_percentage_24h: 2.15, high_24h: 3600.00, low_24h: 3450.00, total_volume: 852904112, sparkline_in_7d: { price: [3400, 3480, 3450, 3510, 3530, 3540] } },
        { id: 'solana', symbol: 'sol', name: 'Solana', current_price: 184.75, price_change_percentage_24h: 7.42, high_24h: 190.10, low_24h: 171.20, total_volume: 421904112, sparkline_in_7d: { price: [170, 175, 174, 180, 182, 184.75] } },
        { id: 'avalanche-2', symbol: 'avax', name: 'Avalanche', current_price: 29.85, price_change_percentage_24h: -1.14, high_24h: 31.20, low_24h: 29.10, total_volume: 12904112, sparkline_in_7d: { price: [31, 30.5, 30.2, 29.9, 29.6, 29.85] } },
        { id: 'chainlink', symbol: 'link', name: 'Chainlink', current_price: 18.40, price_change_percentage_24h: 3.85, high_24h: 18.90, low_24h: 17.50, total_volume: 92904112, sparkline_in_7d: { price: [17.5, 17.8, 17.9, 18.1, 18.3, 18.4] } }
    ];

    // Инициализация часов
    function updateClock() {
        const now = new Date();
        const clockEl = document.getElementById('live-clock');
        if (clockEl) {
            clockEl.textContent = now.toUTCString().slice(17, 25) + ' UTC';
        }
    }
    setInterval(updateClock, 1000);
    updateClock();

    // Тост уведомления
    function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<span>⚡</span> <span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }

    // Переключение вкладок
    const navButtons = document.querySelectorAll('.nav-item, .footer-link-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetTab = e.currentTarget.getAttribute('data-tab');
            if (!targetTab) return;
            state.activeTab = targetTab;

            document.querySelectorAll('.nav-item').forEach(b => {
                b.classList.toggle('active', b.getAttribute('data-tab') === targetTab);
            });

            tabContents.forEach(tc => tc.classList.remove('active'));
            const activeEl = document.getElementById(`tab-${targetTab}`);
            if (activeEl) activeEl.classList.add('active');

            // Закрыть мобильное меню если открыто
            const mobileMenuEl = document.getElementById('mobile-menu');
            if (mobileMenuEl) mobileMenuEl.classList.remove('open');

            if (targetTab === 'trade') {
                updateActivePairData();
            } else if (targetTab === 'arcade') {
                initPhaserGame();
            }
        });
    });

    // Мобильное меню гамбургер
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
        });
    }

    // Модальные окна
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalCards = document.querySelectorAll('.modal-card');

    function openModal(modalId) {
        if (!modalBackdrop) return;
        modalBackdrop.classList.add('open');
        modalCards.forEach(card => {
            card.classList.remove('open');
            if (card.id === modalId) {
                card.classList.add('open');
            }
        });
    }

    function closeModal() {
        if (!modalBackdrop) return;
        modalBackdrop.classList.remove('open');
        modalCards.forEach(card => card.classList.remove('open'));
    }

    document.querySelectorAll('[data-modal-target]').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const target = el.getAttribute('data-modal-target');
            openModal(target);
        });
    });

    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', closeModal);
    });

    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) closeModal();
        });
    }

    // Загрузка рыночных данных из CoinGecko API с обработкой ошибок и фоллбэком
    async function fetchMarketData() {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 6000);
            const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=true', {
                headers: { 'Accept': 'application/json' },
                signal: controller.signal
            });
            clearTimeout(timeoutId);
            if (!response.ok) throw new Error('API rate limit or network error');
            const data = await response.json();
            state.markets = data;
            state.isApiLive = true;
            const tickerEl = document.getElementById('global-ticker');
            if (tickerEl) {
                tickerEl.innerHTML = `
                    <span class="status-dot online"></span>
                    <span>Системный статус: API CoinGecko Live Connected</span>
                    <span class="separator">|</span>
                    <span>Ликвидность: Институциональный пул tier-1</span>
                `;
            }
        } catch (err) {
            console.warn('API недоступен, активирован отказоустойчивый симулятор:', err);
            state.markets = fallbackCoins;
            state.isApiLive = false;
            const tickerEl = document.getElementById('global-ticker');
            if (tickerEl) {
                tickerEl.innerHTML = `
                    <span class="status-dot" style="background-color: var(--color-warning)"></span>
                    <span>ДЕМО-ДАННЫЕ — API недоступен</span>
                    <span class="separator">|</span>
                    <span>Локальный симулятор котировок</span>
                `;
            }
        }

        renderMarketsTable();
        renderWatchlist();
        updateActivePairData();
        renderWallet();
    }

    // Отрисовка таблицы рынков
    function renderMarketsTable(filter = 'all', searchQuery = '') {
        const tbody = document.getElementById('markets-tbody');
        if (!tbody) return;
        tbody.innerHTML = '';

        let filtered = state.markets.filter(coin => {
            const matchSearch = coin.name.toLowerCase().includes(searchQuery.toLowerCase()) || coin.symbol.toLowerCase().includes(searchQuery.toLowerCase());
            if (filter === 'all') return matchSearch;
            if (filter === 'layer1') return ['btc', 'eth', 'sol', 'avax'].includes(coin.symbol);
            if (filter === 'defi') return ['link'].includes(coin.symbol);
            if (filter === 'ai') return ['near', 'rndr', 'fet'].includes(coin.symbol) || coin.name.toLowerCase().includes('ai');
            return matchSearch;
        });

        if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="7" class="empty-state">Актив не найден</td></tr>`;
            return;
        }

        filtered.forEach(coin => {
            const chg = coin.price_change_percentage_24h || 0;
            const chgClass = chg >= 0 ? 'text-success' : 'text-danger';
            const chgSign = chg >= 0 ? '+' : '';
            const symbolPair = `${coin.symbol.toUpperCase()}/USDT`;

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>
                    <div style="display:flex; align-items:center; gap:8px;">
                        <strong>${coin.name}</strong>
                        <span class="text-muted mono">${coin.symbol.toUpperCase()}</span>
                    </div>
                </td>
                <td class="mono">$${coin.current_price.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                <td class="mono ${chgClass}">${chgSign}${chg.toFixed(2)}%</td>
                <td class="mono">$${(coin.high_24h || coin.current_price * 1.03).toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                <td class="mono">$${(coin.low_24h || coin.current_price * 0.97).toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                <td class="mono">$${(coin.total_volume || 100000000).toLocaleString()}</td>
                <td>
                    <button type="button" class="btn-trade-jump" data-pair="${symbolPair}">Торговать</button>
                </td>
            `;

            tr.querySelector('.btn-trade-jump').addEventListener('click', () => {
                state.activePair = symbolPair;
                const selectEl = document.getElementById('active-pair-select');
                if (selectEl) selectEl.value = symbolPair;
                updateActivePairData();
                const tradeNav = document.querySelector('.nav-item[data-tab="trade"]');
                if (tradeNav) tradeNav.click();
            });

            tbody.appendChild(tr);
        });
    }

    const searchInput = document.getElementById('markets-search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value;
            const activeChip = document.querySelector('.chip.active');
            const filter = activeChip ? activeChip.getAttribute('data-filter') : 'all';
            renderMarketsTable(filter, query);
        });
    }

    document.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', (e) => {
            document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
            e.currentTarget.classList.add('active');
            const filter = e.currentTarget.getAttribute('data-filter');
            const query = searchInput ? searchInput.value : '';
            renderMarketsTable(filter, query);
        });
    });

    // Отрисовка Watchlist
    function renderWatchlist() {
        const container = document.getElementById('watchlist-container');
        if (!container) return;
        container.innerHTML = '';

        state.watchlist.forEach(pair => {
            const base = pair.split('/')[0].toLowerCase();
            const coin = state.markets.find(c => c.symbol.toLowerCase() === base || c.symbol.toLowerCase() === base.slice(0, 3));
            const price = coin ? coin.current_price : 68420;
            const chg = coin ? coin.price_change_percentage_24h : 3.5;
            const chgClass = chg >= 0 ? 'text-success' : 'text-danger';
            const chgSign = chg >= 0 ? '+' : '';

            const div = document.createElement('div');
            div.className = 'watchlist-row';
            div.innerHTML = `
                <div class="wl-left">
                    <span class="wl-symbol">${pair}</span>
                    <span class="wl-name">${coin ? coin.name : base.toUpperCase()}</span>
                </div>
                <div class="wl-right">
                    <span class="wl-price">$${price.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                    <span class="wl-chg ${chgClass}">${chgSign}${chg.toFixed(2)}%</span>
                </div>
            `;
            div.addEventListener('click', () => {
                state.activePair = pair;
                const selectEl = document.getElementById('active-pair-select');
                if (selectEl) selectEl.value = pair;
                updateActivePairData();
            });
            container.appendChild(div);
        });
    }

    // Обновление данных активной пары в терминале
    function updateActivePairData() {
        const base = state.activePair.split('/')[0].toLowerCase();
        const coin = state.markets.find(c => c.symbol.toLowerCase() === base || c.symbol.toLowerCase() === base.slice(0, 3)) || state.markets[0];
        if (!coin) return;

        const price = coin.current_price;
        const chg = coin.price_change_percentage_24h || 2.5;
        const high = coin.high_24h || price * 1.02;
        const low = coin.low_24h || price * 0.98;
        const vol = coin.total_volume || 1000000000;

        const priceEl = document.getElementById('curr-price');
        const changeEl = document.getElementById('curr-change');
        const highEl = document.getElementById('curr-high');
        const lowEl = document.getElementById('curr-low');
        const volEl = document.getElementById('curr-volume');

        if (priceEl) priceEl.textContent = `$${price.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
        if (changeEl) changeEl.textContent = `${chg >= 0 ? '+' : ''}${chg.toFixed(2)}%`;
        if (highEl) highEl.textContent = `$${high.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
        if (lowEl) lowEl.textContent = `$${low.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
        if (volEl) volEl.textContent = `$${vol.toLocaleString()}`;

        const baseCurr = state.activePair.split('/')[0];
        const baseCurrEl = document.getElementById('lbl-base-curr');
        const submitCurrEl = document.getElementById('submit-btn-curr');
        const limitInputEl = document.getElementById('limit-price-input');

        if (baseCurrEl) baseCurrEl.textContent = baseCurr;
        if (submitCurrEl) submitCurrEl.textContent = baseCurr;
        if (limitInputEl) limitInputEl.value = price.toFixed(2);

        renderOrderBook(price);
        drawChart(price);
        updateOrderCalc();
    }

    const pairSelect = document.getElementById('active-pair-select');
    if (pairSelect) {
        pairSelect.addEventListener('change', (e) => {
            state.activePair = e.target.value;
            updateActivePairData();
        });
    }

    // Книга ордеров генерация
    function renderOrderBook(currentPrice) {
        const asksEl = document.getElementById('orderbook-asks');
        const bidsEl = document.getElementById('orderbook-bids');
        const spreadEl = document.getElementById('spread-price');
        if (!asksEl || !bidsEl) return;

        asksEl.innerHTML = '';
        bidsEl.innerHTML = '';

        if (spreadEl) spreadEl.textContent = `$${currentPrice.toLocaleString(undefined, {minimumFractionDigits: 2})} USD`;

        for (let i = 6; i >= 1; i--) {
            const price = currentPrice + (i * (currentPrice * 0.0003));
            const amount = (Math.random() * 1.5 + 0.1).toFixed(4);
            const row = document.createElement('div');
            row.className = 'ob-row ask';
            row.innerHTML = `
                <span>${price.toFixed(2)}</span>
                <span>${amount}</span>
                <span>${(price * amount).toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
            `;
            asksEl.appendChild(row);
        }

        for (let i = 1; i <= 6; i++) {
            const price = currentPrice - (i * (currentPrice * 0.0003));
            const amount = (Math.random() * 1.5 + 0.1).toFixed(4);
            const row = document.createElement('div');
            row.className = 'ob-row bid';
            row.innerHTML = `
                <span>${price.toFixed(2)}</span>
                <span>${amount}</span>
                <span>${(price * amount).toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
            `;
            bidsEl.appendChild(row);
        }
    }

    // Отрисовка интерактивного графика на Canvas
    function drawChart(basePrice) {
        const canvas = document.getElementById('price-chart-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const wrapper = canvas.parentElement;
        if (!wrapper) return;

        const width = wrapper.clientWidth || 600;
        const height = wrapper.clientHeight || 350;

        canvas.width = width;
        canvas.height = height;

        ctx.clearRect(0, 0, width, height);

        const pointsCount = 40;
        const points = [];
        let p = basePrice * 0.97;
        for (let i = 0; i < pointsCount; i++) {
            p += (Math.random() - 0.48) * (basePrice * 0.006);
            points.push(p);
        }
        points[points.length - 1] = basePrice;

        const min = Math.min(...points);
        const max = Math.max(...points);
        const range = max - min || 1;
        const padding = 30;
        const chartHeight = height - padding * 2;
        const stepX = width / (pointsCount - 1);

        ctx.strokeStyle = 'rgba(32, 214, 139, 0.06)';
        ctx.lineWidth = 1;
        for (let i = 1; i < 4; i++) {
            const y = padding + (chartHeight / 4) * i;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }

        ctx.beginPath();
        points.forEach((val, idx) => {
            const x = idx * stepX;
            const y = height - padding - ((val - min) / range) * chartHeight;
            if (idx === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });

        ctx.strokeStyle = '#20D68B';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        const gradient = ctx.createLinearGradient(0, 0, 0, height);
        gradient.addColorStop(0, 'rgba(32, 214, 139, 0.25)');
        gradient.addColorStop(1, 'rgba(32, 214, 139, 0.0)');
        ctx.fillStyle = gradient;
        ctx.fill();
    }

    document.querySelectorAll('.chart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            state.timeframe = e.currentTarget.getAttribute('data-tf');
            const base = state.activePair.split('/')[0].toLowerCase();
            const coin = state.markets.find(c => c.symbol.toLowerCase() === base) || state.markets[0];
            if (coin) drawChart(coin.current_price);
        });
    });

    const buyTab = document.getElementById('tab-buy-switch');
    const sellTab = document.getElementById('tab-sell-switch');
    const submitBtn = document.getElementById('submit-order-btn');

    if (buyTab && sellTab && submitBtn) {
        buyTab.addEventListener('click', () => {
            state.buyOrSell = 'buy';
            buyTab.classList.add('active');
            sellTab.classList.remove('active');
            submitBtn.className = 'action-btn-submit buy-action';
            const baseCurr = state.activePair.split('/')[0];
            submitBtn.innerHTML = `Купить <span id="submit-btn-curr">${baseCurr}</span>`;
        });

        sellTab.addEventListener('click', () => {
            state.buyOrSell = 'sell';
            sellTab.classList.add('active');
            buyTab.classList.remove('active');
            submitBtn.className = 'action-btn-submit sell-action';
            const baseCurr = state.activePair.split('/')[0];
            submitBtn.innerHTML = `Продать <span id="submit-btn-curr">${baseCurr}</span>`;
        });
    }

    document.querySelectorAll('.order-sub-types .subtype').forEach(st => {
        st.addEventListener('click', (e) => {
            document.querySelectorAll('.order-sub-types .subtype').forEach(s => {
                s.classList.remove('active');
                s.setAttribute('aria-selected', 'false');
            });
            e.currentTarget.classList.add('active');
            e.currentTarget.setAttribute('aria-selected', 'true');
            state.subOrderType = e.currentTarget.getAttribute('data-subt');
            const limitGroup = document.getElementById('limit-price-group');
            if (limitGroup) {
                limitGroup.style.display = state.subOrderType === 'market' ? 'none' : 'flex';
            }
        });
    });

    const amountSlider = document.getElementById('amount-slider');
    const amountInput = document.getElementById('order-amount-input');
    const totalCostSpan = document.getElementById('form-total-cost');

    function updateOrderCalc() {
        const amt = parseFloat(amountInput ? amountInput.value : 0) || 0;
        const priceEl = document.getElementById('curr-price');
        const priceTxt = priceEl ? priceEl.textContent.replace('$', '').replace(/,/g, '') : '68420';
        const price = parseFloat(priceTxt) || 68420;
        const total = amt * price;
        if (totalCostSpan) {
            totalCostSpan.textContent = `${total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} USDT`;
        }
    }

    if (amountSlider && amountInput) {
        amountSlider.addEventListener('input', (e) => {
            const val = e.target.value;
            const maxUsdt = state.balance;
            const priceEl = document.getElementById('curr-price');
            const priceTxt = priceEl ? priceEl.textContent.replace('$', '').replace(/,/g, '') : '68420';
            const price = parseFloat(priceTxt) || 68420;
            const calculatedAmount = ((maxUsdt * (val / 100)) / price).toFixed(4);
            amountInput.value = calculatedAmount;
            updateOrderCalc();
        });

        amountInput.addEventListener('input', updateOrderCalc);
    }

    const maxBtn = document.getElementById('btn-max-amount');
    if (maxBtn && amountInput) {
        maxBtn.addEventListener('click', () => {
            const priceEl = document.getElementById('curr-price');
            const priceTxt = priceEl ? priceEl.textContent.replace('$', '').replace(/,/g, '') : '68420';
            const price = parseFloat(priceTxt) || 68420;
            amountInput.value = (state.balance / price).toFixed(4);
            if (amountSlider) amountSlider.value = 100;
            updateOrderCalc();
        });
    }

    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            const amt = parseFloat(amountInput ? amountInput.value : 0);
            if (!amt || amt <= 0) {
                showToast('Укажите корректное количество актива', 'error');
                return;
            }

            const priceEl = document.getElementById('curr-price');
            const priceTxt = priceEl ? priceEl.textContent.replace('$', '').replace(/,/g, '') : '68420';
            const price = parseFloat(priceTxt);
            const total = amt * price;

            if (state.buyOrSell === 'buy' && total > state.balance) {
                showToast('Недостаточно средств на балансе USDT', 'error');
                return;
            }

            const baseCurr = state.activePair.split('/')[0];
            if (state.buyOrSell === 'buy') {
                state.balance -= total;
                state.assets[baseCurr] = (state.assets[baseCurr] || 0) + amt;
            } else {
                state.balance += total;
                state.assets[baseCurr] = Math.max(0, (state.assets[baseCurr] || 0) - amt);
            }

            const headerBalanceEl = document.getElementById('header-balance');
            const formAvailBalEl = document.getElementById('form-available-balance');
            if (headerBalanceEl) headerBalanceEl.textContent = state.balance.toLocaleString(undefined, {minimumFractionDigits: 2});
            if (formAvailBalEl) formAvailBalEl.textContent = `${state.balance.toLocaleString(undefined, {minimumFractionDigits: 2})} USDT`;

            if (state.subOrderType === 'limit') {
                state.openOrders.push({
                    time: new Date().toTimeString().slice(0, 8),
                    pair: state.activePair,
                    type: state.buyOrSell.toUpperCase(),
                    price: price,
                    amount: amt
                });
                renderOpenOrders();
            }

            showToast(`Ордер успешно исполнен: ${state.buyOrSell.toUpperCase()} ${amt} ${state.activePair}`);
            if (amountInput) amountInput.value = '';
            if (amountSlider) amountSlider.value = 0;
            updateOrderCalc();
            renderWallet();
        });
    }

    function renderOpenOrders() {
        const tbody = document.getElementById('orders-tbody');
        const empty = document.getElementById('empty-orders');
        const table = document.getElementById('orders-table');
        const countEl = document.getElementById('open-count');

        if (!tbody || !countEl) return;
        countEl.textContent = state.openOrders.length;

        if (state.openOrders.length === 0) {
            if (empty) empty.style.display = 'block';
            if (table) table.style.display = 'none';
            return;
        }

        if (empty) empty.style.display = 'none';
        if (table) table.style.display = 'table';
        tbody.innerHTML = '';

        state.openOrders.forEach((ord, index) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="mono">${ord.time}</td>
                <td class="mono">${ord.pair}</td>
                <td><span class="${ord.type === 'BUY' ? 'text-success' : 'text-danger'}">${ord.type}</span></td>
                <td class="mono">$${ord.price.toFixed(2)}</td>
                <td class="mono">${ord.amount}</td>
                <td><button type="button" class="btn-cancel-ord" data-idx="${index}">Отмена</button></td>
            `;
            tr.querySelector('.btn-cancel-ord').addEventListener('click', (e) => {
                const idx = parseInt(e.currentTarget.getAttribute('data-idx'));
                state.openOrders.splice(idx, 1);
                renderOpenOrders();
                showToast('Ордер отменен');
            });
            tbody.appendChild(tr);
        });
    }

    document.querySelectorAll('.panel-tabs .tab-sub-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.panel-tabs .tab-sub-btn').forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            e.currentTarget.classList.add('active');
            e.currentTarget.setAttribute('aria-selected', 'true');
            const sub = e.currentTarget.getAttribute('data-sub');
            document.querySelectorAll('.sub-content').forEach(sc => sc.classList.remove('active'));
            const targetSub = document.getElementById(`sub-${sub}`);
            if (targetSub) targetSub.classList.add('active');
        });
    });

    function renderWallet() {
        const container = document.getElementById('wallet-assets-tbody');
        if (!container) return;
        container.innerHTML = '';

        let totalUSD = state.balance;

        Object.keys(state.assets).forEach(coin => {
            const qty = state.assets[coin];
            let price = 1;
            if (coin === 'BTC') price = 68420;
            if (coin === 'ETH') price = 3540;
            if (coin === 'SOL') price = 184;
            if (coin === 'AVAX') price = 29;
            if (coin === 'LINK') price = 18;

            const valUSD = coin === 'USDT' ? qty : qty * price;
            if (coin !== 'USDT') totalUSD += valUSD;

            const div = document.createElement('div');
            div.className = 'wallet-asset-row';
            div.innerHTML = `
                <div style="display:flex; align-items:center; gap:12px;">
                    <div class="coin-badge">${coin.slice(0, 3)}</div>
                    <div>
                        <strong>${coin}</strong>
                        <div class="text-muted text-xs">Цифровой актив</div>
                    </div>
                </div>
                <div style="text-align:right;">
                    <div class="mono font-semibold">${qty.toLocaleString(undefined, {minimumFractionDigits: 2})} ${coin}</div>
                    <div class="text-muted mono text-xs">≈ $${valUSD.toLocaleString(undefined, {minimumFractionDigits: 2})}</div>
                </div>
            `;
            container.appendChild(div);
        });

        const walletTotalEl = document.getElementById('wallet-total-val');
        if (walletTotalEl) walletTotalEl.textContent = `$${totalUSD.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
    }

    const confirmDepositBtn = document.getElementById('confirm-deposit-btn');
    if (confirmDepositBtn) {
        confirmDepositBtn.addEventListener('click', () => {
            state.balance += 10000;
            state.assets.USDT += 10000;
            const headerBalanceEl = document.getElementById('header-balance');
            const formAvailBalEl = document.getElementById('form-available-balance');
            if (headerBalanceEl) headerBalanceEl.textContent = state.balance.toLocaleString(undefined, {minimumFractionDigits: 2});
            if (formAvailBalEl) formAvailBalEl.textContent = `${state.balance.toLocaleString(undefined, {minimumFractionDigits: 2})} USDT`;
            renderWallet();
            closeModal();
            showToast('Успешно зачислено $10,000 USDT (Демо)');
        });
    }

    const confirmWithdrawBtn = document.getElementById('confirm-withdraw-btn');
    if (confirmWithdrawBtn) {
        confirmWithdrawBtn.addEventListener('click', () => {
            const withdrawAmountInput = document.getElementById('withdraw-amount');
            const amt = parseFloat(withdrawAmountInput ? withdrawAmountInput.value : 0) || 0;
            if (amt > state.balance) {
                showToast('Недостаточно средств для вывода', 'error');
                return;
            }
            state.balance -= amt;
            state.assets.USDT -= amt;
            const headerBalanceEl = document.getElementById('header-balance');
            const formAvailBalEl = document.getElementById('form-available-balance');
            if (headerBalanceEl) headerBalanceEl.textContent = state.balance.toLocaleString(undefined, {minimumFractionDigits: 2});
            if (formAvailBalEl) formAvailBalEl.textContent = `${state.balance.toLocaleString(undefined, {minimumFractionDigits: 2})} USDT`;
            renderWallet();
            closeModal();
            showToast(`Успешно выведено $${amt} USDT на внешний адрес`);
        });
    }

    document.querySelectorAll('.stake-trigger').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const coin = e.currentTarget.getAttribute('data-coin');
            const apy = e.currentTarget.getAttribute('data-apy');
            showToast(`Активирован стейкинг ${coin} под ${apy}% APY! Награды начисляются ежечасно.`);
        });
    });

    // Интеграция Phaser 3 Аркады
    function initPhaserGame() {
        const container = document.getElementById('phaser-game-container');
        if (!container || state.gameInstance) return;
        container.innerHTML = '';

        class MainGameScene extends Phaser.Scene {
            constructor() {
                super('MainGameScene');
            }
            preload() {
                // Процедурная генерация графики без внешних ассетов
            }
            create() {
                this.score = 0;
                this.isGameOver = false;

                // Небо / фон
                this.add.rectangle(400, 225, 800, 450, 0x070b09);

                // Дорога
                this.add.rectangle(400, 400, 800, 100, 0x14221a);

                // Игрок (Бык)
                this.player = this.add.rectangle(120, 360, 40, 30, 0x20d68b);
                this.physics && this.physics.add && this.physics.add.existing(this.player);

                this.scoreText = this.add.text(16, 16, 'Счет: 0', { font: '18px JetBrains Mono', fill: '#20d68b' });
                this.instructionsText = this.add.text(16, 40, 'Прыжок: Пробел или Клик', { font: '14px Inter', fill: '#8aa99a' });

                this.obstacles = this.physics ? this.physics.add.group() : [];

                // Управление
                this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
                this.input.on('pointerdown', () => this.jump());

                // Спавн препятствий (медвежьих ловушек)
                this.time.addEvent({
                    delay: 1800,
                    callback: this.spawnObstacle,
                    callbackScope: this,
                    loop: true
                });
            }
            jump() {
                if (this.isGameOver) {
                    this.scene.restart();
                    return;
                }
                if (this.player.y >= 360) {
                    this.player.body ? this.player.body.setVelocityY(-350) : (this.player.y -= 70);
                }
            }
            spawnObstacle() {
                if (this.isGameOver) return;
                const obs = this.add.rectangle(850, 370, 30, 40, 0xff4d6d);
                if (this.physics && this.physics.add) {
                    this.physics.add.existing(obs);
                    obs.body.setVelocityX(-240);
                }
                if (!this.obstacleList) this.obstacleList = [];
                this.obstacleList.push(obs);
            }
            update(time, delta) {
                if (this.isGameOver) return;

                if (Phaser.Input.Keyboard.JustDown(this.spaceKey)) {
                    this.jump();
                }

                // Гравитация для кастомного прямоугольника
                if (this.player.body) {
                    if (this.player.y < 360) {
                        this.player.body.velocity.y += 18;
                    } else {
                        this.player.y = 360;
                        this.player.body.velocity.y = 0;
                    }
                }

                this.score += 1;
                this.scoreText.setText('Счет: ' + Math.floor(this.score / 10));

                // Движение и проверка столкновений препятствий
                if (this.obstacleList) {
                    for (let i = this.obstacleList.length - 1; i >= 0; i--) {
                        const obs = this.obstacleList[i];
                        obs.x -= 4;

                        // Столкновение
                        if (Math.abs(this.player.x - obs.x) < 30 && Math.abs(this.player.y - obs.y) < 30) {
                            this.isGameOver = true;
                            this.add.text(320, 200, ' ИГРА ОКОНЧЕНА \nКликните для рестарта', { font: '20px JetBrains Mono', fill: '#ff4d6d', align: 'center' });
                        }

                        if (obs.x < -50) {
                            obs.destroy();
                            this.obstacleList.splice(i, 1);
                        }
                    }
                }
            }
        }

        const config = {
            type: Phaser.AUTO,
            width: 800,
            height: 450,
            parent: 'phaser-game-container',
            physics: {
                default: 'arcade',
                arcade: {
                    gravity: { y: 600 },
                    debug: false
                }
            },
            scene: MainGameScene
        };

        state.gameInstance = new Phaser.Game(config);
    }

    const startGameBtn = document.getElementById('start-game-btn');
    if (startGameBtn) {
        startGameBtn.addEventListener('click', () => {
            initPhaserGame();
            showToast('Аркада запущена! Используйте пробел для прыжков.');
        });
    }

    fetchMarketData();
});