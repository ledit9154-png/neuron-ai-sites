document.addEventListener('DOMContentLoaded', () => {
    // Переключение темы
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    themeToggle.addEventListener('click', () => {
        if (body.getAttribute('data-theme') === 'light') {
            body.removeAttribute('data-theme');
            themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        } else {
            body.setAttribute('data-theme', 'light');
            themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }
    });

    // Мобильное меню
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMobile = document.getElementById('closeMobile');

    if (hamburgerBtn && mobileMenu) {
        hamburgerBtn.addEventListener('click', () => mobileMenu.classList.add('active'));
        closeMobile.addEventListener('click', () => mobileMenu.classList.remove('active'));
    }

    // Модальные окна
    const mainModal = document.getElementById('mainModal');
    const closeModal = document.getElementById('closeModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalConfirmBtn = document.getElementById('modalConfirmBtn');
    const modalInput = document.getElementById('modalInput');

    window.openModal = function(title, desc = 'Заполните данные для продолжения сделки с гарантией безопасности.') {
        if (mobileMenu) mobileMenu.classList.remove('active');
        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        if (modalInput) modalInput.value = '';
        mainModal.classList.add('active');
    };

    if (closeModal) {
        closeModal.addEventListener('click', () => mainModal.classList.remove('active'));
    }

    window.addEventListener('click', (e) => {
        if (e.target === mainModal) mainModal.classList.remove('active');
    });

    if (modalConfirmBtn) {
        modalConfirmBtn.addEventListener('click', () => {
            mainModal.classList.remove('active');
            showToast('Заявка успешно создана! Ожидайте продавца.');
        });
    }

    // Функция покупки товара
    window.buyItem = function(productName, price) {
        openModal(`Покупка: ${productName}`, `Сумма к оплате: ${price}. Введите ваш игровой ID для мгновенной доставки.`);
    };

    // Фильтрация игр по клику на иконку
    const gameItems = document.querySelectorAll('.game-item');
    const productCards = document.querySelectorAll('.product-card');

    gameItems.forEach(item => {
        item.addEventListener('click', () => {
            gameItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            const gameName = item.getAttribute('data-game');
            
            productCards.forEach(card => {
                if (gameName === 'All' || card.getAttribute('data-game') === gameName) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    window.filterGameByFooter = function(gameName) {
        gameItems.forEach(i => {
            if (i.getAttribute('data-game') === gameName) {
                i.click();
            }
        });
        window.scrollTo({ top: 400, behavior: 'smooth' });
    };

    // Сбросить фильтр
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');
    if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener('click', () => {
            gameItems.forEach(i => {
                if (i.getAttribute('data-game') === 'All') i.classList.add('active');
                else i.classList.remove('active');
            });
            productCards.forEach(card => card.style.display = 'flex');
            showToast('Фильтры сброшены');
        });
    }

    // Поиск по товарам
    const searchInput = document.getElementById('searchInput');
    const mobileSearchInput = document.getElementById('mobileSearchInput');

    function handleSearch(val) {
        const query = val.toLowerCase();
        productCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const game = (card.getAttribute('data-game') || '').toLowerCase();
            if (title.includes(query) || game.includes(query)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => handleSearch(e.target.value));
    }

    if (mobileSearchInput) {
        mobileSearchInput.addEventListener('input', (e) => handleSearch(e.target.value));
    }

    // Уведомления Toast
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