document.addEventListener('DOMContentLoaded', () => {
    // Данные рынков
    const marketsData = [
        { id: 1, symbol: 'BTC/USD', category: 'crypto', price: '91,420.50', change: '+4.20%', positive: true },
        { id: 2, symbol: 'ETH/USD', category: 'crypto', price: '3,380.10', change: '+2.80%', positive: true },
        { id: 3, symbol: 'SOL/USD', category: 'crypto', price: '185.40', change: '+7.15%', positive: true },
        { id: 4, symbol: 'AAPL', category: 'stocks', price: '178.20', change: '+1.15%', positive: true },
        { id: 5, symbol: 'TSLA', category: 'stocks', price: '212.50', change: '-1.40%', positive: false },
        { id: 6, symbol: 'EUR/USD', category: 'forex', price: '1.0842', change: '-0.15%', positive: false },
        { id: 7, symbol: 'GBP/USD', category: 'forex', price: '1.2650', change: '+0.25%', positive: true },
        { id: 8, symbol: 'GOLD', category: 'stocks', price: '2,345.80', change: '+1.12%', positive: true }
    ];

    const marketGrid = document.getElementById('marketGrid');
    const marketTabs = document.querySelectorAll('.market-tab');

    function renderMarkets(items) {
        if (!marketGrid) return;
        marketGrid.innerHTML = '';
        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'market-card';
            card.innerHTML = `
                <div class="market-card-header">
                    <span class="market-symbol">${item.symbol}</span>
                    <span class="market-badge">${item.category.toUpperCase()}</span>
                </div>
                <div class="market-price">$${item.price}</div>
                <div class="market-change ${item.positive ? 'positive' : 'negative'}">
                    <i class="fa-solid fa-arrow-trend-${item.positive ? 'up' : 'down'}"></i> ${item.change}
                </div>
                <button class="btn btn-secondary btn-full" onclick="quickTrade('${item.symbol}')">Торговать</button>
            `;
            marketGrid.appendChild(card);
        });
    }

    marketTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            marketTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const filter = tab.getAttribute('data-market');
            if (filter === 'all') {
                renderMarkets(marketsData);
            } else {
                renderMarkets(marketsData.filter(m => m.category === filter));
            }
        });
    });

    renderMarkets(marketsData);

    // Симуляция живого обновления котировок в тиере и карточках
    setInterval(() => {
        marketsData.forEach(item => {
            const delta = (Math.random() * 2 - 1) * 5;
            let currentNum = parseFloat(item.price.replace(/,/g, ''));
            currentNum += delta;
            item.price = currentNum.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        });
        const activeTab = document.querySelector('.market-tab.active');
        if (activeTab) {
            const filter = activeTab.getAttribute('data-market');
            if (filter === 'all') renderMarkets(marketsData);
            else renderMarkets(marketsData.filter(m => m.category === filter));
        }
    }, 4000);

    // Мобильное меню
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMobileMenuBtn = document.getElementById('closeMobileMenuBtn');

    if (hamburgerBtn && mobileMenu && closeMobileMenuBtn) {
        hamburgerBtn.addEventListener('click', () => mobileMenu.classList.add('active'));
        closeMobileMenuBtn.addEventListener('click', () => mobileMenu.classList.remove('active'));
    }

    // Закрытие мобильного меню при клике на ссылки
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu) mobileMenu.classList.remove('active');
        });
    });

    // Модальные окна
    const authModal = document.getElementById('authModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const loginBtn = document.getElementById('loginBtn');
    const openAccountBtn = document.getElementById('openAccountBtn');
    const mobileLoginBtn = document.getElementById('mobileLoginBtn');
    const mobileOpenBtn = document.getElementById('mobileOpenBtn');
    const modalTitle = document.getElementById('modalTitle');

    function openAuthModal(titleText) {
        if (modalTitle) modalTitle.textContent = titleText;
        if (authModal) authModal.classList.add('active');
        if (mobileMenu) mobileMenu.classList.remove('active');
    }

    if (loginBtn) loginBtn.addEventListener('click', () => openAuthModal('Вход в торговый кабинет'));
    if (openAccountBtn) openAccountBtn.addEventListener('click', () => openAuthModal('Открытие счета'));
    if (mobileLoginBtn) mobileLoginBtn.addEventListener('click', () => openAuthModal('Вход в торговый кабинет'));
    if (mobileOpenBtn) mobileOpenBtn.addEventListener('click', () => openAuthModal('Открытие счета'));

    window.openModal = function(planName) {
        openAuthModal(`Регистрация тарифа: ${planName}`);
    };

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => authModal.classList.remove('active'));
    }

    // Закрытие модальных окон по клику на фон
    window.addEventListener('click', (e) => {
        if (e.target === authModal) authModal.classList.remove('active');
        if (e.target === document.getElementById('orderModal')) document.getElementById('orderModal').classList.remove('active');
    });

    // Модалка ордера
    const orderModal = document.getElementById('orderModal');
    const closeOrderModalBtn = document.getElementById('closeOrderModalBtn');
    const closeOrderOk = document.getElementById('closeOrderOk');
    const buyOrderBtn = document.getElementById('buyOrderBtn');
    const sellOrderBtn = document.getElementById('sellOrderBtn');
    const txHash = document.getElementById('txHash');

    function executeOrder() {
        const randomHash = '#APX-' + Math.floor(100000 + Math.random() * 900000);
        if (txHash) txHash.textContent = randomHash;
        if (orderModal) orderModal.classList.add('active');
    }

    if (buyOrderBtn) buyOrderBtn.addEventListener('click', executeOrder);
    if (sellOrderBtn) sellOrderBtn.addEventListener('click', executeOrder);

    window.quickTrade = function(symbol) {
        showToast(`Ордер по инструменту ${symbol} подготовлен`);
        executeOrder();
    };

    if (closeOrderModalBtn) closeOrderModalBtn.addEventListener('click', () => orderModal.classList.remove('active'));
    if (closeOrderOk) closeOrderOk.addEventListener('click', () => orderModal.classList.remove('active'));

    // Обработка формы
    const authForm = document.getElementById('authForm');
    if (authForm) {
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            authModal.classList.remove('active');
            showToast('Аккаунт успешно создан! Данные отправлены на ваш Email.');
            authForm.reset();
        });
    }

    // Toast уведомления
    function showToast(message) {
        const toastContainer = document.getElementById('toastContainer');
        if (!toastContainer) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>${message}</span>`;
        toastContainer.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }

    // Переключение пар в терминале
    const pairRows = document.querySelectorAll('.pair-row');
    const activePairTitle = document.getElementById('activePairTitle');
    const activePairPrice = document.getElementById('activePairPrice');

    pairRows.forEach(row => {
        row.addEventListener('click', () => {
            pairRows.forEach(r => r.classList.remove('active'));
            row.classList.add('active');
            const pairName = row.getAttribute('data-pair');
            const priceText = row.querySelector('span:nth-child(2)').textContent;
            if (activePairTitle) activePairTitle.textContent = pairName + '/USD';
            if (activePairPrice) activePairPrice.textContent = priceText;
        });
    });
});