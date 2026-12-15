const initialProducts = [
    { id: 1, category: 'Roblox', title: '10 000 Робуксов (Быстрый перевод через Gamepass)', description: 'Моментальная доставка после оплаты. Комиссия роблокса включена в стоимость. Пишите ник в чате заказа!', price: 490, icon: 'fa-cube', popular: true },
    { id: 2, category: 'CS2', title: 'AWP | Азимов (Поношенное) + Скин в подарок', description: 'Float 0.28. Чистый трейд-оффер, передам сразу после подтверждения сделки гарантом.', price: 3450, icon: 'fa-crosshairs', popular: true },
    { id: 3, category: 'Genshin', title: 'Аккаунт: Райдэн + Сяо + Ху Тао (AR 55, Сервер Европа)', description: 'Полная перевязка почты. Без привязок соцсетей и телефонов. Отличное состояние.', price: 1200, icon: 'fa-wand-magic-sparkles', popular: false },
    { id: 4, category: 'Dota 2', title: 'Аркана на Phantom Assassin + Иммортал сет', description: 'Передача подарком или через торговую площадку. На гаранте проверено.', price: 1850, icon: 'fa-shield-halved', popular: true },
    { id: 5, category: 'Fortnite', title: 'Учетная запись с 85 скинами + Эмоция "Тяжелая походка"', description: 'Полный доступ к почте с родным письмом. Возможна игра на ПК, Xbox, PS.', price: 890, icon: 'fa-hat-cowboy', popular: false },
    { id: 6, category: 'Steam', title: 'Баланс Steam 2000 рублей через подарки игр', description: 'Отправка игр в виде подарка из региона Россия/KZ. Быстро и без блокировок.', price: 1650, icon: 'fa-brands fa-steam', popular: true }
];

let products = JSON.parse(localStorage.getItem('player_products')) || initialProducts;
let currentCategory = 'all';
let currentSearch = '';
let selectedProduct = null;

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const categoryBtns = document.querySelectorAll('.category-btn');
const themeToggle = document.getElementById('themeToggle');
const logo = document.querySelector('.logo');

// Modals
const buyModal = document.getElementById('buyModal');
const sellModal = document.getElementById('sellModal');
const infoModal = document.getElementById('infoModal');
const openSellModalBtn = document.getElementById('openSellModal');
const closeBuyModalBtn = document.getElementById('closeBuyModal');
const closeSellModalBtn = document.getElementById('closeSellModal');
const closeInfoModalBtn = document.getElementById('closeInfoModal');
const closeInfoBtn = document.getElementById('closeInfoBtn');
const cancelBuyBtn = document.getElementById('cancelBuyBtn');
const cancelSellBtn = document.getElementById('cancelSellBtn');
const confirmBuyBtn = document.getElementById('confirmBuyBtn');
const sellForm = document.getElementById('sellForm');
const toast = document.getElementById('toast');
const footerLinkBtns = document.querySelectorAll('.footer-link-btn');

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupEventListeners();
    initTheme();
});

function renderProducts() {
    productsGrid.innerHTML = '';
    
    let filtered = products.filter(p => {
        const matchesCategory = currentCategory === 'all' || p.category === currentCategory;
        const searchLower = currentSearch.toLowerCase();
        const matchesSearch = p.title.toLowerCase().includes(searchLower) || 
                              (p.description && p.description.toLowerCase().includes(searchLower));
        return matchesCategory && matchesSearch;
    });

    const sortValue = sortSelect.value;
    if (sortValue === 'cheap') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'expensive') {
        filtered.sort((a, b) => b.price - a.price);
    } else {
        filtered.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
    }

    if (filtered.length === 0) {
        productsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary);">Товары не найдены. Попробуйте изменить параметры поиска.</div>';
        return;
    }

    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img" aria-hidden="true">
                <i class="fa-solid ${p.icon || 'fa-gamepad'}"></i>
            </div>
            <div class="product-body">
                <span class="product-tag">${escapeHtml(p.category)}</span>
                <h3 class="product-title">${escapeHtml(p.title)}</h3>
                <p class="product-desc-snippet">${escapeHtml(p.description || '')}</p>
                <div class="product-footer">
                    <span class="product-price">${Number(p.price).toLocaleString('ru-RU')} ₽</span>
                    <button class="btn btn-primary" onclick="openBuyModal(${p.id})">Купить</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function setupEventListeners() {
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderProducts();
        });
    });

    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value.trim();
        renderProducts();
    });

    sortSelect.addEventListener('change', () => {
        renderProducts();
    });

    themeToggle.addEventListener('click', () => {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeToggle.innerHTML = '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
        } else {
            document.body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggle.innerHTML = '<i class="fa-solid fa-sun" aria-hidden="true"></i>';
        }
    });

    logo.addEventListener('click', () => {
        resetFilters();
    });

    logo.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            resetFilters();
        }
    });

    // Sell Modal
    openSellModalBtn.addEventListener('click', () => sellModal.classList.add('active'));
    closeSellModalBtn.addEventListener('click', () => sellModal.classList.remove('active'));
    cancelSellBtn.addEventListener('click', () => sellModal.classList.remove('active'));
    
    sellModal.addEventListener('click', (e) => {
        if (e.target === sellModal) sellModal.classList.remove('active');
    });

    // Buy Modal
    closeBuyModalBtn.addEventListener('click', () => buyModal.classList.remove('active'));
    cancelBuyBtn.addEventListener('click', () => buyModal.classList.remove('active'));
    
    buyModal.addEventListener('click', (e) => {
        if (e.target === buyModal) buyModal.classList.remove('active');
    });

    // Info Modal
    closeInfoModalBtn.addEventListener('click', () => infoModal.classList.remove('active'));
    closeInfoBtn.addEventListener('click', () => infoModal.classList.remove('active'));
    infoModal.addEventListener('click', (e) => {
        if (e.target === infoModal) infoModal.classList.remove('active');
    });

    footerLinkBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.dataset.info;
            openInfoModal(type);
        });
    });

    // Close modals on ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            buyModal.classList.remove('active');
            sellModal.classList.remove('active');
            infoModal.classList.remove('active');
        }
    });

    sellForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const category = document.getElementById('sellCategory').value;
        const title = document.getElementById('sellTitle').value.trim();
        const price = Number(document.getElementById('sellPrice').value);
        const description = document.getElementById('sellDesc').value.trim();

        if (!title || isNaN(price) || price <= 0 || !description) {
            showToast('Пожалуйста, заполните все поля корректно!', true);
            return;
        }

        let icon = 'fa-gamepad';
        if (category === 'Roblox') icon = 'fa-cube';
        if (category === 'CS2') icon = 'fa-crosshairs';
        if (category === 'Genshin') icon = 'fa-wand-magic-sparkles';
        if (category === 'Dota 2') icon = 'fa-shield-halved';
        if (category === 'Fortnite') icon = 'fa-hat-cowboy';
        if (category === 'Steam') icon = 'fa-brands fa-steam';

        const newProduct = {
            id: Date.now(),
            category,
            title,
            description,
            price,
            icon,
            popular: true
        };

        products.unshift(newProduct);
        localStorage.setItem('player_products', JSON.stringify(products));
        sellModal.classList.remove('active');
        sellForm.reset();
        renderProducts();
        showToast('Товар успешно выставлен на продажу!');
    });

    confirmBuyBtn.addEventListener('click', () => {
        buyModal.classList.remove('active');
        showToast('Покупка успешна! Средства заблокированы на гаранте.');
    });
}

function resetFilters() {
    currentCategory = 'all';
    currentSearch = '';
    searchInput.value = '';
    sortSelect.value = 'popular';
    categoryBtns.forEach(b => b.classList.remove('active'));
    document.querySelector('[data-category="all"]').classList.add('active');
    renderProducts();
}

window.openBuyModal = function(id) {
    selectedProduct = products.find(p => p.id === id);
    if (!selectedProduct) return;

    const modalBody = document.getElementById('buyModalBody');
    modalBody.innerHTML = `
        <p style="margin-bottom: 8px;"><strong>Товар:</strong> ${escapeHtml(selectedProduct.title)}</p>
        <p style="margin-bottom: 8px;"><strong>Категория:</strong> ${escapeHtml(selectedProduct.category)}</p>
        <p style="margin-bottom: 8px;"><strong>Детали:</strong> ${escapeHtml(selectedProduct.description || 'Нет описания')}</p>
        <p style="margin-bottom: 15px;"><strong>К оплате:</strong> <span style="color: var(--accent-color); font-weight: bold;">${Number(selectedProduct.price).toLocaleString('ru-RU')} ₽</span></p>
        <p style="font-size: 13px; color: var(--text-secondary); background: var(--bg-color); padding: 10px; border-radius: 6px; border: 1px solid var(--border-color);">После подтверждения средства будут заблокированы на гаранте до выполнения заказа продавцом.</p>
    `;
    buyModal.classList.add('active');
};

function openInfoModal(type) {
    const titleEl = document.getElementById('infoModalTitle');
    const bodyEl = document.getElementById('infoModalBody');

    if (type === 'support') {
        titleEl.textContent = 'Служба поддержки';
        bodyEl.innerHTML = `
            <p>Наша служба поддержки работает 24/7 для решения любых спорных ситуаций.</p>
            <p>Если у вас возникли вопросы по сделке или получению товара, вы можете связаться с нами через Telegram-бот поддержки или написать на почту:</p>
            <p><strong>Email:</strong> support@playernext.example</p>
            <p><strong>Telegram:</strong> @PlayerNextSupport_Bot</p>
        `;
    } else if (type === 'rules') {
        titleEl.textContent = 'Правила сервиса';
        bodyEl.innerHTML = `
            <p>1. Все сделки на платформе проходят через систему безопасной сделки (гарант).</p>
            <p>2. Продавец получает деньги только после того, как покупатель проверяет товар и подтверждает выполнение заказа.</p>
            <p>3. Запрещена передача данных от чужих аккаунтов без прямого разрешения владельцев и мошенничество.</p>
        `;
    } else if (type === 'privacy') {
        titleEl.textContent = 'Политика конфиденциальности';
        bodyEl.innerHTML = `
            <p>Мы бережно относимся к вашим данным. Личная информация, логины и пароли передаются в зашифрованном виде и используются исключительно для проведения безопасной сделки между покупателем и продавцом.</p>
        `;
    }

    infoModal.classList.add('active');
}

function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fa-solid fa-sun" aria-hidden="true"></i>';
    }
}

function showToast(message, isError = false) {
    toast.textContent = message;
    toast.style.backgroundColor = isError ? 'var(--danger-color)' : 'var(--accent-color)';
    toast.style.display = 'block';
    setTimeout(() => {
        toast.style.display = 'none';
    }, 3500);
}