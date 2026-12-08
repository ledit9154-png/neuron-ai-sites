document.addEventListener('DOMContentLoaded', () => {
    // Мобильное меню
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMobileMenuBtn = document.getElementById('closeMobileMenuBtn');

    if (hamburgerBtn && mobileMenu && closeMobileMenuBtn) {
        hamburgerBtn.addEventListener('click', () => mobileMenu.classList.add('active'));
        closeMobileMenuBtn.addEventListener('click', () => mobileMenu.classList.remove('active'));
    }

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

    if (loginBtn) loginBtn.addEventListener('click', () => openAuthModal('Вход в Лимон Финанс'));
    if (openAccountBtn) openAccountBtn.addEventListener('click', () => openAuthModal('Открытие карты Лимон Black'));
    if (mobileLoginBtn) mobileLoginBtn.addEventListener('click', () => openAuthModal('Вход в Лимон Финанс'));
    if (mobileOpenBtn) mobileOpenBtn.addEventListener('click', () => openAuthModal('Открытие карты Лимон Black'));

    window.openModal = function(serviceName) {
        openAuthModal(`Заявка на продукт: ${serviceName}`);
    };

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => authModal.classList.remove('active'));
    }

    window.addEventListener('click', (e) => {
        if (e.target === authModal) authModal.classList.remove('active');
    });

    // Обработка формы
    const authForm = document.getElementById('authForm');
    if (authForm) {
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            authModal.classList.remove('active');
            showToast('Заявка успешно отправлена! Ожидайте SMS с подтверждением.');
            authForm.reset();
        });
    }

    // Интерактивный калькулятор вклада
    const depositSumRange = document.getElementById('depositSum');
    const depositTermRange = document.getElementById('depositTerm');
    const depositSumVal = document.getElementById('depositSumVal');
    const depositTermVal = document.getElementById('depositTermVal');
    const totalEarned = document.getElementById('totalEarned');
    const netProfit = document.getElementById('netProfit');

    function calculateDeposit() {
        if (!depositSumRange || !depositTermRange) return;
        const sum = parseInt(depositSumRange.value);
        const months = parseInt(depositTermRange.value);
        
        depositSumVal.textContent = sum.toLocaleString('ru-RU') + ' ₽';
        depositTermVal.textContent = months + (months === 1 ? ' месяц' : months < 5 ? ' месяца' : ' месяцев');

        // Ставка 18.5% годовых сложный процент
        const rate = 0.185;
        const total = sum * Math.pow(1 + rate / 12, months);
        const profit = total - sum;

        totalEarned.textContent = Math.round(total).toLocaleString('ru-RU') + ' ₽';
        netProfit.textContent = '+' + Math.round(profit).toLocaleString('ru-RU') + ' ₽';
    }

    if (depositSumRange && depositTermRange) {
        depositSumRange.addEventListener('input', calculateDeposit);
        depositTermRange.addEventListener('input', calculateDeposit);
        calculateDeposit();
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
});