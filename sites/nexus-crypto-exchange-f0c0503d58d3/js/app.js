document.addEventListener('DOMContentLoaded', () => {
    // База данных рынка в реальном времени
    const marketData = [
        { id: 'BTCUSDT', name: 'Bitcoin', symbol: 'BTC', price: 64231.45, change24h: 2.4, volume: '1.2B', high: 65120.00, low: 63450.00, category: 'layer1', icon: '₿', unit: 'BTC' },
        { id: 'ETHUSDT', name: 'Ethereum', symbol: 'ETH', price: 3450.12, change24h: 1.8, volume: '850M', high: 3510.50, low: 3380.00, category: 'layer1', icon: 'Ξ', unit: 'ETH' },
        { id: 'SOLUSDT', name: 'Solana', symbol: 'SOL', price: 145.67, change24h: -0.5, volume: '320M', high: 149.80, low: 142.10, category: 'layer1', icon: '◎', unit: 'SOL' },
        { id: 'AVAXUSDT', name: 'Avalanche', symbol: 'AVAX', price: 28.45, change24h: 5.2, volume: '140M', high: 29.50, low: 26.80, category: 'layer1', icon: '🔺', unit: 'AVAX' },
        { id: 'UNIUSDT', name: 'Uniswap', symbol: 'UNI', price: 9.85, change24h: -1.2, volume: '95M', high: 10.20, low: 9.65, category: 'defi', icon: '🦄', unit: 'UNI' },
        { id: 'LINKUSDT', name: 'Chainlink', symbol: 'LINK', price: 18.20, change24h: 3.4, volume: '110M', high: 18.90, low: 17.50, category: 'defi', icon: '🔗', unit: 'LINK' },
        { id: 'NEARUSDT', name: 'NEAR Protocol', symbol: 'NEAR', price: 5.65, change24h: 7.1, volume: '180M', high: 5.90, low: 5.20, category: 'ai', icon: '🌐', unit: 'NEAR' },
        { id: 'FETUSDT', name: 'Artificial Superintelligence', symbol: 'FET', price: 1.45, change24h: 12.4, volume: '210M', high: 1.55, low: 1.28, category: 'ai', icon: '🤖', unit: 'FET' }
    ];

    // Состояние пользователя
    const state = {
        balances: {
            USDT: 10000.00,
            BTC: 0.0,
            ETH: 0.0,
            SOL: 0.0,
            AVAX: 0.0,
            UNI: 0.0,
            LINK: 0.0,
            NEAR: 0.0,
            FET: 0.0
        },
        activePair: 'BTCUSDT',
        orderSide: 'buy',
        orderType: 'market',
        openOrders: [],
        tradeHistory: [],
        isAuthenticated: false
    };

    // Инициализация счетчиков в Hero (GSAP-like count animation)
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-value[data-count]');
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-count');
            const prefix = counter.getAttribute('data-prefix') || '';
            const suffix = counter.getAttribute('data-suffix') || '';
            let current = 0;
            const duration = 2000; // 2s
            const steps = 60;
            const increment = target / steps;
            const stepTime = duration / steps;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                let formatted = Math.floor(current).toLocaleString();
                if (target > 1000000) {
                    formatted = (current / 1000000).toFixed(1) + 'B';
                }
                counter.textContent = prefix + formatted + suffix;
            }, stepTime);
        });
    }
    animateCounters();

    // Отрисовка рыночной таблицы
    const marketBody = document.getElementById('market-body');
    const searchInput = document.getElementById('search');
    const tabBtns = document.querySelectorAll('.tab-btn');
    let currentCategory = 'all';
    let searchQuery = '';

    function renderMarkets() {
        if (!marketBody) return;
        marketBody.innerHTML = '';

        const filtered = marketData.filter(coin => {
            const matchesCat = currentCategory === 'all' || coin.category === currentCategory;
            const matchesSearch = coin.name.toLowerCase().includes(searchQuery.toLowerCase()) || coin.symbol.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCat && matchesSearch;
        });

        if (filtered.length === 0) {
            marketBody.innerHTML = `<tr><td colspan="6" class="empty-state">Активы не найдены</td></tr>`;
            return;
        }

        filtered.forEach(coin => {
            const tr = document.createElement('tr');
            const isPos = coin.change24h >= 0;
            tr.innerHTML = `
                <td>
                    <div class="coin-info">
                        <span class="coin-icon">${coin.icon}</span>
                        <div>
                            <strong>${coin.name}</strong>
                            <span class="coin-sub">${coin.symbol}</span>
                        </div>
                    </div>
                </td>
                <td class="mono">$${coin.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                <td><span class="trend ${isPos ? 'positive' : 'negative'}">${isPos ? '+' : ''}${coin.change24h}%</span></td>
                <td class="mono">$${coin.volume}</td>
                <td class="mono"><span class="text-green">$${coin.high}</span> / <span class="text-red">$${coin.low}</span></td>
                <td><button class="btn-outline btn-sm" data-trade="${coin.id}">Торговать</button></td>
            `;

            tr.querySelector('button').addEventListener('click', (e) => {
                e.stopPropagation();
                state.activePair = coin.id;
                const select = document.getElementById('active-pair-select');
                if (select) select.value = coin.id;
                updateTerminal();
                document.getElementById('trade').scrollIntoView({ behavior: 'smooth' });
            });

            tr.addEventListener('click', () => {
                state.activePair = coin.id;
                const select = document.getElementById('active-pair-select');
                if (select) select.value = coin.id;
                updateTerminal();
            });

            marketBody.appendChild(tr);
        });
    }

    renderMarkets();

    // Фильтрация и поиск
    searchInput?.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderMarkets();
    });

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.getAttribute('data-filter');
            renderMarkets();
        });
    });

    // Терминал и ордербук
    const activePairSelect = document.getElementById('active-pair-select');
    const orderbookAsks = document.getElementById('orderbook-asks');
    const orderbookBids = document.getElementById('orderbook-bids');
    const spreadPrice = document.getElementById('spread-price');
    const orderPriceInput = document.getElementById('order-price');
    const baseUnitLabel = document.getElementById('base-unit');
    const submitOrderBtn = document.getElementById('submit-order-btn');
    const tradeForm = document.getElementById('trade-form');

    function getCurrentCoin() {
        return marketData.find(c => c.id === state.activePair) || marketData[0];
    }

    function updateTerminal() {
        const coin = getCurrentCoin();
        if (baseUnitLabel) baseUnitLabel.textContent = coin.symbol;
        if (orderPriceInput && state.orderType !== 'market') {
            orderPriceInput.value = coin.price;
        }
        
        const submitBtnText = state.orderSide === 'buy' ? `Купить ${coin.symbol}` : `Продать ${coin.symbol}`;
        if (submitOrderBtn) {
            submitOrderBtn.textContent = submitBtnText;
            if (state.orderSide === 'sell') {
                submitOrderBtn.classList.add('sell-action');
            } else {
                submitOrderBtn.classList.remove('sell-action');
            }
        }

        if (spreadPrice) spreadPrice.textContent = `$${coin.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
        
        renderOrderbook(coin);
        calculateOrderTotals();
    }

    function renderOrderbook(coin) {
        if (!orderbookAsks || !orderbookBids) return;
        orderbookAsks.innerHTML = '';
        orderbookBids.innerHTML = '';

        // Генерация фальш-стакана вокруг текущей цены
        const basePrice = coin.price;
        
        // Asks (Продажа выше текущей цены)
        for (let i = 5; i >= 1; i--) {
            const askPrice = +(basePrice + i * (basePrice * 0.0003)).toFixed(2);
            const amount = +(Math.random() * 2 + 0.1).toFixed(4);
            const total = +(askPrice * amount).toFixed(2);
            const depth = Math.min(100, i * 15);

            const row = document.createElement('div');
            row.className = 'orderbook-row ask';
            row.style.setProperty('--depth', depth + '%');
            row.innerHTML = `<span>${askPrice.toLocaleString()}</span><span>${amount}</span><span>${total}</span>`;
            orderbookAsks.appendChild(row);
        }

        // Bids (Покупка ниже текущей цены)
        for (let i = 1; i <= 5; i++) {
            const bidPrice = +(basePrice - i * (basePrice * 0.0003)).toFixed(2);
            const amount = +(Math.random() * 2 + 0.1).toFixed(4);
            const total = +(bidPrice * amount).toFixed(2);
            const depth = Math.min(100, (6 - i) * 15);

            const row = document.createElement('div');
            row.className = 'orderbook-row bid';
            row.style.setProperty('--depth', depth + '%');
            row.innerHTML = `<span>${bidPrice.toLocaleString()}</span><span>${amount}</span><span>${total}</span>`;
            orderbookBids.appendChild(row);
        }
    }

    activePairSelect?.addEventListener('change', (e) => {
        state.activePair = e.target.value;
        updateTerminal();
    });

    // Переключение стороны ордера (Купить / Продать)
    const sideBtns = document.querySelectorAll('.side-btn');
    sideBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sideBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.orderSide = btn.getAttribute('data-side');
            updateTerminal();
        });
    });

    // Тип ордера
    const orderTypeSelect = document.getElementById('order-type-select');
    const priceGroup = document.getElementById('price-group');
    orderTypeSelect?.addEventListener('change', (e) => {
        state.orderType = e.target.value;
        if (state.orderType === 'market') {
            if (priceGroup) priceGroup.style.display = 'none';
        } else {
            if (priceGroup) priceGroup.style.display = 'block';
        }
    });

    // Расчет итогов ордера
    const orderAmountInput = document.getElementById('order-amount');
    const amountSlider = document.getElementById('amount-slider');
    const orderFeeEl = document.getElementById('order-fee');
    const orderTotalEl = document.getElementById('order-total');
    const userBalanceUsdtEl = document.getElementById('user-balance-usdt');

    function calculateOrderTotals() {
        const coin = getCurrentCoin();
        const amount = parseFloat(orderAmountInput?.value) || 0;
        const price = state.orderType === 'market' ? coin.price : (parseFloat(orderPriceInput?.value) || coin.price);
        const subtotal = amount * price;
        const fee = subtotal * 0.0002;
        const total = subtotal + fee;

        if (orderFeeEl) orderFeeEl.textContent = fee.toFixed(2) + ' USDT';
        if (orderTotalEl) orderTotalEl.textContent = total.toFixed(2) + ' USDT';
        if (userBalanceUsdtEl) userBalanceUsdtEl.textContent = state.balances.USDT.toLocaleString('en-US', { minimumFractionDigits: 2 }) + ' USDT';
    }

    orderAmountInput?.addEventListener('input', calculateOrderTotals);
    orderPriceInput?.addEventListener('input', calculateOrderTotals);

    amountSlider?.addEventListener('input', (e) => {
        const pct = +e.target.value;
        const coin = getCurrentCoin();
        const price = state.orderType === 'market' ? coin.price : (parseFloat(orderPriceInput?.value) || coin.price);
        
        if (state.orderSide === 'buy') {
            const maxUsdt = state.balances.USDT * (pct / 100);
            const amount = maxUsdt / price;
            if (orderAmountInput) orderAmountInput.value = amount.toFixed(4);
        } else {
            const maxBase = (state.balances[coin.symbol] || 0) * (pct / 100);
            if (orderAmountInput) orderAmountInput.value = maxBase.toFixed(4);
        }
        calculateOrderTotals();
    });

    // Отправка ордера
    tradeForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const coin = getCurrentCoin();
        const amount = parseFloat(orderAmountInput?.value);
        
        if (!amount || amount <= 0) {
            showToast('Укажите корректное количество', 'error');
            return;
        }

        const price = state.orderType === 'market' ? coin.price : (parseFloat(orderPriceInput?.value) || coin.price);
        const total = amount * price;

        if (state.orderSide === 'buy') {
            if (state.balances.USDT < total) {
                showToast('Недостаточно средств USDT на балансе', 'error');
                return;
            }
            state.balances.USDT -= total;
            state.balances[coin.symbol] = (state.balances[coin.symbol] || 0) + amount;
        } else {
            if ((state.balances[coin.symbol] || 0) < amount) {
                showToast(`Недостаточно монет ${coin.symbol} на балансе`, 'error');
                return;
            }
            state.balances[coin.symbol] -= amount;
            state.balances.USDT += total;
        }

        // Добавление в историю
        const tradeRecord = {
            time: new Date().toLocaleTimeString(),
            pair: coin.symbol + '/USDT',
            type: state.orderType.toUpperCase(),
            side: state.orderSide === 'buy' ? 'ПОКУПКА' : 'ПРОДАЖА',
            price: '$' + price.toLocaleString(),
            amount: amount + ' ' + coin.symbol,
            status: 'Исполнено'
        };

        state.tradeHistory.unshift(tradeRecord);
        renderTradeHistory();
        updatePortfolioUI();

        showToast(`Ордер успешно исполнен: ${tradeRecord.side} ${tradeRecord.amount}`, 'success');
        if (orderAmountInput) orderAmountInput.value = '';
        if (amountSlider) amountSlider.value = 0;
        calculateOrderTotals();
    });

    function renderTradeHistory() {
        const tbody = document.getElementById('trade-history-body');
        if (!tbody) return;
        tbody.innerHTML = '';

        if (state.tradeHistory.length === 0) {
            tbody.innerHTML = `<tr><td colspan="7" class="empty-state">История сделок пуста</td></tr>`;
            return;
        }

        state.tradeHistory.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${item.time}</td>
                <td class="mono">${item.pair}</td>
                <td>${item.type}</td>
                <td><span class="${item.side === 'ПОКУПКА' ? 'text-green' : 'text-red'}">${item.side}</span></td>
                <td class="mono">${item.price}</td>
                <td class="mono">${item.amount}</td>
                <td><span class="text-green">${item.status}</span></td>
            `;
            tbody.appendChild(tr);
        });
    }
    renderTradeHistory();

    // Переключение вкладок истории
    const historyTabs = document.querySelectorAll('.history-tab');
    historyTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            historyTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const targetId = tab.getAttribute('data-target');
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            document.getElementById(targetId)?.classList.add('active');
        });
    });

    // График Canvas в терминале
    const canvas = document.getElementById('trade-canvas');
    const ctx = canvas?.getContext('2d');

    function drawChart() {
        if (!canvas || !ctx) return;
        const width = canvas.parentElement.clientWidth;
        const height = canvas.parentElement.clientHeight;
        canvas.width = width;
        canvas.height = height;

        ctx.clearRect(0, 0, width, height);

        // Рисуем сетку
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.lineWidth = 1;
        for (let x = 0; x < width; x += 50) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
        }
        for (let y = 0; y < height; y += 40) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }

        // Рисуем свечи / линейный график
        const coin = getCurrentCoin();
        const pointsCount = 40;
        const stepX = width / pointsCount;
        let currentYVal = coin.price;
        
        const points = [];
        for (let i = 0; i <= pointsCount; i++) {
            const noise = (Math.sin(i + coin.price) * 50) + (Math.random() * 30 - 15);
            const val = currentYVal + noise;
            points.push(val);
        }

        const minVal = Math.min(...points) * 0.999;
        const maxVal = Math.max(...points) * 1.001;
        const rangeVal = maxVal - minVal;

        // Градиент заливки
        const gradient = ctx.createLinearGradient(0, 0, 0, height);
        gradient.addColorStop(0, 'rgba(6, 182, 212, 0.3)');
        gradient.addColorStop(1, 'rgba(6, 182, 212, 0.0)');

        ctx.beginPath();
        ctx.moveTo(0, height);
        
        points.forEach((val, i) => {
            const x = i * stepX;
            const y = height - ((val - minVal) / rangeVal) * (height - 30) - 15;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.fill();

        // Линия графика
        ctx.beginPath();
        points.forEach((val, i) => {
            const x = i * stepX;
            const y = height - ((val - minVal) / rangeVal) * (height - 30) - 15;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = '#06B6D4';
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    window.addEventListener('resize', drawChart);
    setTimeout(drawChart, 100);

    // Обновление портфеля
    function updatePortfolioUI() {
        const totalUsdtEl = document.getElementById('portfolio-total');
        const balanceUsdtVal = document.getElementById('balance-usdt-val');
        const balanceBtcVal = document.getElementById('balance-btc-val');
        const balanceEthVal = document.getElementById('balance-eth-val');
        const balanceSolVal = document.getElementById('balance-sol-val');

        let totalSum = state.balances.USDT;
        marketData.forEach(coin => {
            const amount = state.balances[coin.symbol] || 0;
            totalSum += amount * coin.price;
        });

        if (totalUsdtEl) totalUsdtEl.textContent = '$' + totalSum.toLocaleString('en-US', { minimumFractionDigits: 2 });
        if (balanceUsdtVal) balanceUsdtVal.textContent = state.balances.USDT.toLocaleString('en-US', { minimumFractionDigits: 2 });
        if (balanceBtcVal) balanceBtcVal.textContent = (state.balances.BTC || 0).toFixed(4);
        if (balanceEthVal) balanceEthVal.textContent = (state.balances.ETH || 0).toFixed(4);
        if (balanceSolVal) balanceSolVal.textContent = (state.balances.SOL || 0).toFixed(4);

        calculateOrderTotals();
    }

    // Модальные окна
    const authModal = document.getElementById('auth-modal');
    const depositModal = document.getElementById('deposit-modal');
    const loginBtn = document.getElementById('login-btn');
    const registerBtn = document.getElementById('register-btn');
    const modalClose = document.getElementById('modal-close');
    const depositClose = document.getElementById('deposit-close');
    const depositBtn = document.getElementById('deposit-btn');

    loginBtn?.addEventListener('click', () => {
        document.getElementById('modal-title').textContent = 'Вход в аккаунт Nexus';
        document.getElementById('auth-submit').textContent = 'Войти';
        authModal?.classList.add('open');
    });

    registerBtn?.addEventListener('click', () => {
        document.getElementById('modal-title').textContent = 'Регистрация в Nexus';
        document.getElementById('auth-submit').textContent = 'Создать аккаунт';
        authModal?.classList.add('open');
    });

    modalClose?.addEventListener('click', () => authModal?.classList.remove('open'));
    depositClose?.addEventListener('click', () => depositModal?.classList.remove('open'));

    depositBtn?.addEventListener('click', () => depositModal?.classList.add('open'));

    document.querySelectorAll('.deposit-preset').forEach(btn => {
        btn.addEventListener('click', () => {
            const amount = btn.getAttribute('data-amount');
            const input = document.getElementById('deposit-custom-amount');
            if (input) input.value = amount;
        });
    });

    const depositForm = document.getElementById('deposit-form');
    depositForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const amount = parseFloat(document.getElementById('deposit-custom-amount')?.value) || 0;
        if (amount > 0) {
            state.balances.USDT += amount;
            updatePortfolioUI();
            depositModal?.classList.remove('open');
            showToast(`Успешно зачислено $${amount.toLocaleString()} USDT`, 'success');
        }
    });

    const authForm = document.getElementById('auth-form');
    authForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        state.isAuthenticated = true;
        authModal?.classList.remove('open');
        showToast('Вы успешно авторизованы в системе', 'success');
        if (loginBtn) loginBtn.textContent = 'Кабинет';
        if (registerBtn) registerBtn.style.display = 'none';
    });

    // Toast система уведомлений
    function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <span>${type === 'success' ? '✅' : '❌'}</span>
            <div>
                <strong>${type === 'success' ? 'Успешно' : 'Ошибка'}</strong>
                <p style="font-size: 0.85rem; color: var(--text-muted);">${message}</p>
            </div>
        `;

        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }

    // Имитация живых колебаний цен раз в несколько секунд
    setInterval(() => {
        marketData.forEach(coin => {
            const delta = (Math.random() - 0.48) * (coin.price * 0.001);
            coin.price = +(coin.price + delta).toFixed(2);
            coin.change24h = +(coin.change24h + (Math.random() - 0.5) * 0.1).toFixed(2);
        });

        // Обновляем виджет в херо
        const heroPrice = document.getElementById('hero-price');
        const btcCoin = marketData.find(c => c.id === 'BTCUSDT');
        if (heroPrice && btcCoin) {
            heroPrice.textContent = '$' + btcCoin.price.toLocaleString('en-US', { minimumFractionDigits: 2 });
        }

        renderMarkets();
        updateTerminal();
        drawChart();
    }, 4000);

    updateTerminal();
    updatePortfolioUI();
});