/* База данных товаров */
const productsData = [
    {
        id: 1,
        title: 'NeoPulse X ANC',
        category: 'audio',
        brand: 'NeoPulse',
        price: 29990,
        rating: 4.9,
        isNew: true,
        isHit: true,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800&auto=format&fit=crop',
        description: 'Флагманские беспроводные наушники с адаптивным активным шумоподавлением, пространственным звуком и автономностью до 40 часов.'
    },
    {
        id: 2,
        title: 'CyberPhone 15 Pro Ultra',
        category: 'smartphones',
        brand: 'CyberPhone',
        price: 129990,
        rating: 5.0,
        isNew: true,
        isHit: true,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop',
        description: 'Инновационный титановый корпус, революционная квадрокамера с ночным зумом и процессор Quantum M3.'
    },
    {
        id: 3,
        title: 'ApexWatch Cyber Edition',
        category: 'wearables',
        brand: 'ApexWatch',
        price: 34990,
        rating: 4.8,
        isNew: false,
        isHit: true,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=800&auto=format&fit=crop',
        description: 'Умные часы премиум-класса с сапфировым стеклом, медицинскими датчиками нового поколения и защитой 10 ATM.'
    },
    {
        id: 4,
        title: 'VoltCore MagStation 3-in-1',
        category: 'accessories',
        brand: 'VoltCore',
        price: 8990,
        rating: 4.7,
        isNew: true,
        isHit: false,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?q=80&w=800&auto=format&fit=crop',
        description: 'Элегантная зарядная станция с поддержкой быстрой беспроводной зарядки для всех ваших устройств экосистемы.'
    },
    {
        id: 5,
        title: 'NeoPulse SoundBar 7.1',
        category: 'audio',
        brand: 'NeoPulse',
        price: 49990,
        rating: 4.9,
        isNew: false,
        isHit: true,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=800&auto=format&fit=crop',
        description: 'Мощный саундбар с поддержкой Dolby Atmos и беспроводным сабвуфером для кинематографического звука дома.'
    },
    {
        id: 6,
        title: 'CyberPhone Lite 5G',
        category: 'smartphones',
        brand: 'CyberPhone',
        price: 54990,
        rating: 4.6,
        isNew: true,
        isHit: false,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=800&auto=format&fit=crop',
        description: 'Сбалансированный смартфон с ярким AMOLED-экраном 144 Гц и ультрабыстрой зарядкой 120Вт.'
    },
    {
        id: 7,
        title: 'ApexWatch Sport Band',
        category: 'wearables',
        brand: 'ApexWatch',
        price: 19990,
        rating: 4.5,
        isNew: false,
        isHit: false,
        inStock: false,
        image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop',
        description: 'Спортивный фитнес-трекер с GPS, встроенным пульсоксиметром и автономностью до 14 дней.'
    },
    {
        id: 8,
        title: 'VoltCore GaN 140W Charger',
        category: 'accessories',
        brand: 'VoltCore',
        price: 5990,
        rating: 4.9,
        isNew: false,
        isHit: true,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?q=80&w=800&auto=format&fit=crop',
        description: 'Сверхкомпактное зарядное устройство на базе GaN технологии для одновременной зарядки ноутбука и планшета.'
    }
];

/* Состояние приложения */
let cart = [];
let favorites = [];

/* DOM Элементы */
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const priceRange = document.getElementById('priceRange');
const priceLimit = document.getElementById('priceLimit');
const resultsCount = document.getElementById('resultsCount').querySelector('span');
const emptyCatalog = document.getElementById('emptyCatalog');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const resetFiltersBtn = document.getElementById('resetFilters');

const cartBtn = document.getElementById('cartBtn');
const cartBadge = document.getElementById('cartBadge');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItemsList = document.getElementById('cartItemsList');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');

const favoritesBtn = document.getElementById('favoritesBtn');
const favoritesBadge = document.getElementById('favoritesBadge');
const favoritesModal = document.getElementById('favoritesModal');
const closeFavorites = document.getElementById('closeFavorites');
const favoritesItemsList = document.getElementById('favoritesItemsList');

const productModal = document.getElementById('productModal');
const closeProductModal = document.getElementById('closeProductModal');
const productModalBody = document.getElementById('productModalBody');

const successModal = document.getElementById('successModal');
const closeSuccessBtn = document.getElementById('closeSuccessBtn');
const orderNumber = document.getElementById('orderNumber');

const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

/* Инициализация приложения */
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(productsData);
    updateBadges();
    initEventListeners();
    initCountdown();
    initCounters();
});

/* Обработчики событий */
function initEventListeners() {
    // Поиск
    searchInput.addEventListener('input', filterAndSortProducts);

    // Сортировка
    sortSelect.addEventListener('change', filterAndSortProducts);

    // Ползунок цены
    priceRange.addEventListener('input', (e) => {
        priceLimit.textContent = `до ${Number(e.target.value).toLocaleString()} ₽`;
        filterAndSortProducts();
    });

    // Чекбоксы фильтров
    document.querySelectorAll('input[name="cat"], input[name="brand"], #inStockOnly, #isNewOnly').forEach(el => {
        el.addEventListener('change', filterAndSortProducts);
    });

    // Сброс фильтров
    resetFiltersBtn.addEventListener('click', resetFilters);
    clearSearchBtn.addEventListener('click', resetFilters);

    // Мобильное меню
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('mobile-active');
    });

    // Корзина модалка
    cartBtn.addEventListener('click', () => {
        renderCartItems();
        openModal(cartModal);
    });
    closeCart.addEventListener('click', () => closeModal(cartModal));

    // Избранное модалка
    favoritesBtn.addEventListener('click', () => {
        renderFavorites();
        openModal(favoritesModal);
    });
    closeFavorites.addEventListener('click', () => closeModal(favoritesModal));

    // Закрытие модалки товара
    closeProductModal.addEventListener('click', () => closeModal(productModal));

    // Оформление заказа
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Ваша корзина пуста');
            return;
        }
        closeModal(cartModal);
        cart = [];
        updateBadges();
        orderNumber.textContent = '#' + Math.floor(10000 + Math.random() * 90000);
        openModal(successModal);
    });

    closeSuccessBtn.addEventListener('click', () => closeModal(successModal));

    // Быстрый доступ по категориям
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.getAttribute('data-category');
            document.querySelectorAll('input[name="cat"]').forEach(inp => {
                inp.checked = inp.value === cat;
            });
            filterAndSortProducts();
            document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Закрытие модалок по клику вне контента
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
        }
    });

    // Подписка на рассылку
    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Спасибо за подписку на рассылку NEO TECH!');
        e.target.reset();
    });

    // Кнопка обзора в Hero
    document.getElementById('heroReviewBtn').addEventListener('click', () => {
        openProductModal(productsData[0].id);
    });
}

/* Рендеринг карточек товаров */
function renderProducts(products) {
    productsGrid.innerHTML = '';
    resultsCount.textContent = products.length;

    if (products.length === 0) {
        emptyCatalog.style.display = 'block';
        return;
    } else {
        emptyCatalog.style.display = 'none';
    }

    products.forEach(product => {
        const isFav = favorites.some(item => item.id === product.id);
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img-wrap">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
                <div class="product-badges">
                    ${product.isNew ? '<span class="badge-tag badge-new">Новинка</span>' : ''}
                    ${product.isHit ? '<span class="badge-tag badge-hit">Хит</span>' : ''}
                </div>
                <button class="favorite-action-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite(${product.id})">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                </button>
            </div>
            <div class="product-content">
                <span class="product-category">${getCategoryName(product.category)}</span>
                <a href="#" class="product-title" onclick="openProductModal(${product.id}); return false;">${product.title}</a>
                <p class="product-desc">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">${product.price.toLocaleString()} ₽</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">В корзину</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

/* Фильтрация и сортировка товаров */
function filterAndSortProducts() {
    const searchQuery = searchInput.value.toLowerCase().trim();
    
    // Выбранная категория
    const selectedCatEl = document.querySelector('input[name="cat"]:checked');
    const selectedCat = selectedCatEl ? selectedCatEl.value : 'all';

    // Выбранный бренд
    const selectedBrandEl = document.querySelector('input[name="brand"]:checked');
    const selectedBrand = selectedBrandEl ? selectedBrandEl.value : 'all';

    // Цена
    const maxPrice = Number(priceRange.value);

    // Чекбоксы
    const inStockOnly = document.getElementById('inStockOnly').checked;
    const isNewOnly = document.getElementById('isNewOnly').checked;

    let filtered = productsData.filter(product => {
        // Поиск
        const matchesSearch = product.title.toLowerCase().includes(searchQuery) || 
                              product.description.toLowerCase().includes(searchQuery);
        if (!matchesSearch) return false;

        // Категория
        if (selectedCat !== 'all' && product.category !== selectedCat) return false;

        // Бренд
        if (selectedBrand !== 'all' && product.brand !== selectedBrand) return false;

        // Цена
        if (product.price > maxPrice) return false;

        // В наличии
        if (inStockOnly && !product.inStock) return false;

        // Новинки
        if (isNewOnly && !product.isNew) return false;

        return true;
    });

    // Сортировка
    const sortBy = sortSelect.value;
    if (sortBy === 'cheap') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'expensive') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'new') {
        filtered.sort((a, b) => (b.isNew === a.isNew)? 0 : b.isNew ? 1 : -1);
    } else if (sortBy === 'popular') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    renderProducts(filtered);
}

/* Сброс фильтров */
function resetFilters() {
    searchInput.value = '';
    document.querySelector('input[name="cat"][value="all"]').checked = true;
    document.querySelector('input[name="brand"][value="all"]').checked = true;
    priceRange.value = 150000;
    priceLimit.textContent = 'до 150 000 ₽';
    document.getElementById('inStockOnly').checked = false;
    document.getElementById('isNewOnly').checked = false;
    sortSelect.value = 'popular';
    renderProducts(productsData);
}

/* Управление корзиной */
function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateBadges();
    renderCartItems();
    
    showNotification(`Товар "${product.title}" добавлен в корзину!`);
}

function updateCartQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }
    updateBadges();
    renderCartItems();
}

function removeFromCart(productId) {
    cart = cart.filter(i => i.id !== productId);
    updateBadges();
    renderCartItems();
}

function renderCartItems() {
    cartItemsList.innerHTML = '';
    if (cart.length === 0) {
        cartItemsList.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 40px 0;">Ваша корзина пуста</p>';
        cartTotalPrice.textContent = '0 ₽';
        return;
    }

    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)">+</button>
                <button class="remove-item-btn" onclick="removeFromCart(${item.id})">&times;</button>
            </div>
        `;
        cartItemsList.appendChild(div);
    });
    cartTotalPrice.textContent = total.toLocaleString() + ' ₽';
}

/* Управление избранным */
function toggleFavorite(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const index = favorites.findIndex(item => item.id === productId);
    if (index > -1) {
        favorites.splice(index, 1);
        showNotification(`Товар "${product.title}" удален из избранного`);
    } else {
        favorites.push(product);
        showNotification(`Товар "${product.title}" добавлен в избранное!`);
    }
    updateBadges();
    filterAndSortProducts();
    if (favoritesModal.classList.contains('active')) {
        renderFavorites();
    }
}

function renderFavorites() {
    favoritesItemsList.innerHTML = '';
    if (favorites.length === 0) {
        favoritesItemsList.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 40px 0;">Список избранного пуст</p>';
        return;
    }

    favorites.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
            </div>
            <button class="btn btn-primary" style="padding: 6px 12px; font-size: 0.8rem;" onclick="addToCart(${item.id}); toggleFavorite(${item.id}); closeModal(favoritesModal);">В корзину</button>
        `;
        favoritesItemsList.appendChild(div);
    });
}

/* Обновление бейджей */
function updateBadges() {
    const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalCartItems;
    favoritesBadge.textContent = favorites.length;
}

/* Модальное окно товара */
function openProductModal(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    productModalBody.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: center;">
            <img src="${product.image}" alt="${product.title}" style="width: 100%; height: 280px; object-fit: cover; border-radius: var(--radius);">
            <div>
                <span style="font-size: 0.8rem; color: var(--accent-cyan); text-transform: uppercase;">${getCategoryName(product.category)}</span>
                <h2 style="font-family: 'Space Grotesk', sans-serif; font-size: 1.5rem; margin: 8px 0 12px;">${product.title}</h2>
                <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 16px;">${product.description}</p>
                <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 20px;">
                    <span style="font-family: 'Space Grotesk', sans-serif; font-size: 1.5rem; font-weight: 700;">${product.price.toLocaleString()} ₽</span>
                    <span style="background: rgba(0,255,133,0.15); color: var(--emerald); padding: 4px 8px; border-radius: 6px; font-size: 0.8rem; font-weight: 600;">${product.inStock ? 'В наличии' : 'Под заказ'}</span>
                </div>
                <button class="btn btn-primary" onclick="addToCart(${product.id}); closeModal(productModal);" style="width: 100%;">Добавить в корзину</button>
            </div>
        </div>
    `;
    openModal(productModal);
}

/* Вспомогательные функции */
function getCategoryName(catKey) {
    const map = {
        'audio': 'Аудио',
        'smartphones': 'Смартфоны',
        'wearables': 'Носимые гаджеты',
        'accessories': 'Аксессуары'
    };
    return map[catKey] || catKey;
}

function openModal(modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function showNotification(text) {
    const notif = document.createElement('div');
    notif.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: var(--surface);
        border: 1px solid var(--accent-cyan);
        color: var(--text-main);
        padding: 12px 20px;
        border-radius: var(--radius);
        box-shadow: 0 10px 30px rgba(0,240,255,0.2);
        z-index: 2000;
        font-weight: 500;
        font-size: 0.9rem;
        animation: slideIn 0.3s ease;
    `;
    notif.textContent = text;
    document.body.appendChild(notif);

    setTimeout(() => {
        notif.style.opacity = '0';
        notif.style.transition = 'opacity 0.3s ease';
        setTimeout(() => notif.remove(), 300);
    }, 2500);
}

/* Таймер обратного отсчета */
function initCountdown() {
    let hoursEl = document.getElementById('hours');
    let minutesEl = document.getElementById('minutes');
    let secondsEl = document.getElementById('seconds');

    if (!hoursEl || !minutesEl || !secondsEl) return;

    let totalSeconds = 12 * 3600 + 45 * 60 + 30;

    setInterval(() => {
        if (totalSeconds <= 0) return;
        totalSeconds--;

        let h = Math.floor(totalSeconds / 3600);
        let m = Math.floor((totalSeconds % 3600) / 60);
        let s = totalSeconds % 60;

        hoursEl.textContent = String(h).padStart(2, '0');
        minutesEl.textContent = String(m).padStart(2, '0');
        secondsEl.textContent = String(s).padStart(2, '0');
    }, 1000);
}

/* Анимация счетчиков */
function initCounters() {
    const counters = document.querySelectorAll('.stat-num');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-count');
        const suffix = counter.getAttribute('data-suffix') || '';
        let current = 0;
        const increment = target / 50;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current) + suffix;
                setTimeout(updateCounter, 30);
            } else {
                counter.textContent = target + suffix;
            }
        };
        updateCounter();
    });
}
