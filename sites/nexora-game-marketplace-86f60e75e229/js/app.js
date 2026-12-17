/* База данных товаров и категорий маркетплейса NEXORA */
const categoriesData = [
    { id: 'steam', name: 'Steam / Пополнения', count: '48 товаров', image: 'https://images.unsplash.com/photo-1612287233202-b51b36671dfc?auto=format&fit=crop&w=500&q=80', category: 'steam' },
    { id: 'valorant', name: 'Valorant Points', count: '24 товара', image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=500&q=80', category: 'valorant' },
    { id: 'genshin', name: 'Genshin Impact', count: '32 товара', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=500&q=80', category: 'genshin' },
    { id: 'subscriptions', name: 'Премиум Подписки', count: '18 товаров', image: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=500&q=80', category: 'subscriptions' },
    { id: 'keys', name: 'Игровые Ключи AAA', count: '64 товара', image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=500&q=80', category: 'steam' }
];

const productsData = [
    {
        id: 1,
        title: 'Пополнение Steam кошелька (РФ/СНГ)',
        category: 'steam',
        categoryName: 'Steam',
        price: 950,
        oldPrice: 1100,
        rating: 4.9,
        reviewsCount: 1420,
        image: 'https://images.unsplash.com/photo-1612287233202-b51b36671dfc?auto=format&fit=crop&w=600&q=80',
        badge: 'Хит продаж',
        description: 'Мгновенное пополнение баланса вашего Steam аккаунта в рублях без комиссий. Средства зачисляются автоматически в течение 10 секунд после оплаты.'
    },
    {
        id: 2,
        title: 'Valorant Points — 2550 VP + Бонус',
        category: 'valorant',
        categoryName: 'Valorant',
        price: 1890,
        oldPrice: 2200,
        rating: 4.8,
        reviewsCount: 890,
        image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=600&q=80',
        badge: '-15%',
        description: 'Официальный цифровой код на 2550 VP для покупки скинов, бандлов и боевого пропуска в шутере Valorant.'
    },
    {
        id: 3,
        title: 'Genshin Impact — 3000 Кристаллов Сотворения',
        category: 'genshin',
        categoryName: 'Genshin Impact',
        price: 2490,
        oldPrice: 2900,
        rating: 5.0,
        reviewsCount: 650,
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80',
        badge: 'Лучший выбор',
        description: 'Быстрое зачисление кристаллов сотворения по вашему UID в Genshin Impact с гарантией безопасности сделки.'
    },
    {
        id: 4,
        title: 'Xbox Game Pass Ultimate — 3 Месяца',
        category: 'subscriptions',
        categoryName: 'Подписки',
        price: 1190,
        oldPrice: 1790,
        rating: 4.9,
        reviewsCount: 2100,
        image: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=600&q=80',
        badge: '-35%',
        description: 'Код активации подписки Xbox Game Pass Ultimate для ПК и консолей Xbox Series X|S / One. Сотни игр в каталоге.'
    },
    {
        id: 5,
        title: 'Cyberpunk 2077: Phantom Liberty (Steam Key)',
        category: 'steam',
        categoryName: 'Steam',
        price: 1350,
        oldPrice: 1600,
        rating: 4.9,
        reviewsCount: 940,
        image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=600&q=80',
        badge: 'Хит',
        description: 'Шпионский триллер-дополнение к культовой RPG Cyberpunk 2077. Официальный мировой Steam-ключ.'
    },
    {
        id: 6,
        title: 'Discord Nitro — 1 Год (Global)',
        category: 'subscriptions',
        categoryName: 'Подписки',
        price: 3490,
        oldPrice: 4990,
        rating: 4.7,
        reviewsCount: 430,
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
        badge: 'Экономия 30%',
        description: 'Годовая подписка Discord Nitro: HD стримы, кастомные эмодзи, большие файлы до 500 МБ и два буста сервера.'
    },
    {
        id: 7,
        title: 'Hogwarts Legacy (Steam Ключ)',
        category: 'steam',
        categoryName: 'Steam',
        price: 1790,
        oldPrice: 2500,
        rating: 4.8,
        reviewsCount: 780,
        image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80',
        badge: 'Популярно',
        description: 'Погрузитесь в волшебный мир Хогвартса 1800-х годов. Исследуйте открытый мир, варите зелья и творите заклинания.'
    },
    {
        id: 8,
        title: 'PlayStation Plus Deluxe — 12 Месяцев (Турция)',
        category: 'subscriptions',
        categoryName: 'Подписки',
        price: 4890,
        oldPrice: 5900,
        rating: 4.9,
        reviewsCount: 1120,
        image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80',
        badge: 'Топ продаж',
        description: 'Максимальная подписка PS Plus с каталогом сотен игр для PS4 и PS5, пробными версиями новинок и классикой.'
    }
];

/* Состояние приложения */
let cart = JSON.parse(localStorage.getItem('nexora_cart')) || [];
let favorites = JSON.parse(localStorage.getItem('nexora_favorites')) || [];
let currentCategory = 'all';
let currentSort = 'popular';
let searchQuery = '';

/* DOM элементы */
const productsGrid = document.getElementById('productsGrid');
const categoriesGrid = document.getElementById('categoriesGrid');
const cartBadge = document.getElementById('cartBadge');
const favoritesBadge = document.getElementById('favoritesBadge');
const cartBtn = document.getElementById('cartBtn');
const favoritesBtn = document.getElementById('favoritesBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartBody = document.getElementById('cartBody');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');
const globalSearch = document.getElementById('globalSearch');
const mobileSearchInput = document.getElementById('mobileSearchInput');
const sortSelect = document.getElementById('sortSelect');
const filterChips = document.querySelectorAll('.chip');
const emptyState = document.getElementById('emptyState');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');

const mobileToggle = document.getElementById('mobileToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
const mobileDrawerOverlay = document.getElementById('mobileDrawerOverlay');
const closeDrawer = document.getElementById('closeDrawer');

const productModalOverlay = document.getElementById('productModalOverlay');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalContent = document.getElementById('modalContent');

const loginBtn = document.getElementById('loginBtn');
const authModalOverlay = document.getElementById('authModalOverlay');
const closeAuthBtn = document.getElementById('closeAuthBtn');
const authForm = document.getElementById('authForm');

/* Инициализация приложения */
document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderProducts();
    updateCounters();
    initTimer();

    // Обработчики событий поиска
    globalSearch.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim().toLowerCase();
        if (mobileSearchInput) mobileSearchInput.value = e.target.value;
        renderProducts();
    });

    if (mobileSearchInput) {
        mobileSearchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.trim().toLowerCase();
            globalSearch.value = e.target.value;
            renderProducts();
        });
    }

    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });

    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentCategory = chip.dataset.category;
            renderProducts();
        });
    });

    resetFiltersBtn.addEventListener('click', () => {
        currentCategory = 'all';
        searchQuery = '';
        globalSearch.value = '';
        if (mobileSearchInput) mobileSearchInput.value = '';
        filterChips.forEach(c => c.dataset.category === 'all' ? c.classList.add('active') : c.classList.remove('active'));
        renderProducts();
    });

    // Управление корзиной
    cartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    // Мобильное меню
    mobileToggle.addEventListener('click', openMobileDrawer);
    closeDrawer.addEventListener('click', closeMobileDrawer);
    if (mobileDrawerOverlay) {
        mobileDrawerOverlay.addEventListener('click', closeMobileDrawer);
    }

    // Авторизация
    loginBtn.addEventListener('click', () => authModalOverlay.classList.add('open'));
    closeAuthBtn.addEventListener('click', () => authModalOverlay.classList.remove('open'));
    authModalOverlay.addEventListener('click', (e) => {
        if (e.target === authModalOverlay) authModalOverlay.classList.remove('open');
    });

    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        authModalOverlay.classList.remove('open');
        showToast('Вы успешно вошли в аккаунт NEXORA ID!');
        authForm.reset();
    });

    // Закрытие модального окна товара
    closeModalBtn.addEventListener('click', closeProductModal);
    productModalOverlay.addEventListener('click', (e) => {
        if (e.target === productModalOverlay) closeProductModal();
    });

    checkoutBtn.addEventListener('click', handleCheckout);

    // Кнопка избранного в шапке (фильтрация только избранных)
    favoritesBtn.addEventListener('click', () => {
        currentCategory = 'favorites';
        filterChips.forEach(c => c.classList.remove('active'));
        renderProducts();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });

    // Закрытие по ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCart();
            closeProductModal();
            authModalOverlay.classList.remove('open');
            closeMobileDrawer();
        }
    });
});

/* Мобильное меню */
function openMobileDrawer() {
    mobileDrawer.classList.add('open');
    if (mobileDrawerOverlay) mobileDrawerOverlay.classList.add('open');
}

function closeMobileDrawer() {
    mobileDrawer.classList.remove('open');
    if (mobileDrawerOverlay) mobileDrawerOverlay.classList.remove('open');
}

/* Рендеринг категорий */
function renderCategories() {
    categoriesGrid.innerHTML = categoriesData.map(cat => `
        <div class="category-card" onclick="filterByCategory('${cat.category}')">
            <img src="${cat.image}" alt="${cat.name}" loading="lazy">
            <div class="category-info">
                <h3>${cat.name}</h3>
                <span>${cat.count}</span>
            </div>
        </div>
    `).join('');
}

function filterByCategory(cat) {
    currentCategory = cat;
    filterChips.forEach(c => {
        if (c.dataset.category === cat) {
            c.classList.add('active');
        } else {
            c.classList.remove('active');
        }
    });
    renderProducts();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
}

/* Рендеринг каталога продуктов */
function renderProducts() {
    let filtered = productsData.filter(item => {
        if (currentCategory === 'favorites') {
            return favorites.includes(item.id);
        }
        const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery) || item.categoryName.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    // Сортировка
    if (currentSort === 'cheap') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'expensive') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    } else {
        filtered.sort((a, b) => b.reviewsCount - a.reviewsCount);
    }

    if (filtered.length === 0) {
        productsGrid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    } else {
        emptyState.classList.add('hidden');
    }

    productsGrid.innerHTML = filtered.map(product => {
        const isFav = favorites.includes(product.id);
        return `
            <div class="product-card">
                <div class="product-img-wrap" onclick="openProductModal(${product.id})">
                    <span class="product-badge ${product.badge.includes('-') ? 'discount' : ''}">${product.badge}</span>
                    <button class="favorite-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); toggleFavorite(${product.id})" aria-label="В избранное">
                        <i class="fa-solid fa-heart"></i>
                    </button>
                    <img src="${product.image}" alt="${product.title}" loading="lazy">
                </div>
                <div class="product-body">
                    <span class="product-category-tag">${product.categoryName}</span>
                    <h3 class="product-title" onclick="openProductModal(${product.id})">${product.title}</h3>
                    <div class="product-rating">
                        <i class="fa-solid fa-star"></i>
                        <span>${product.rating} (${product.reviewsCount})</span>
                    </div>
                    <div class="product-footer">
                        <div class="product-price">
                            <span class="current-price">${product.price.toLocaleString()} ₽</span>
                            <span class="old-price">${product.oldPrice.toLocaleString()} ₽</span>
                        </div>
                        <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                            <i class="fa-solid fa-cart-plus"></i> В корзину
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

/* Управление избранным */
function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(favId => favId !== id);
        showToast('Товар удален из избранного');
    } else {
        favorites.push(id);
        showToast('Товар добавлен в избранное');
    }
    localStorage.setItem('nexora_favorites', JSON.stringify(favorites));
    updateCounters();
    renderProducts();
}

/* Управление корзиной */
function addToCart(id) {
    const product = productsData.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCounters();
    showToast(`Товар «${product.title}» добавлен в корзину!`);
}

function updateCartQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
    }
    saveCart();
    updateCounters();
    renderCartItems();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    updateCounters();
    renderCartItems();
    showToast('Товар удален из корзины');
}

function saveCart() {
    localStorage.setItem('nexora_cart', JSON.stringify(cart));
}

function updateCounters() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalCount;
    favoritesBadge.textContent = favorites.length;
}

function openCart() {
    renderCartItems();
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('open');
}

function closeCart() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('open');
}

function renderCartItems() {
    if (cart.length === 0) {
        cartBody.innerHTML = `
            <div style="text-align: center; padding: 40px 0; color: var(--text-muted);">
                <i class="fa-solid fa-cart-shopping" style="font-size: 3rem; margin-bottom: 16px;"></i>
                <p>Ваша корзина пуста</p>
            </div>
        `;
        cartTotalPrice.textContent = '0 ₽';
        return;
    }

    let totalPrice = 0;
    cartBody.innerHTML = cart.map(item => {
        totalPrice += item.price * item.quantity;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-info">
                    <h4>${item.title}</h4>
                    <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="updateCartQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateCartQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-item-btn" onclick="removeFromCart(${item.id})" aria-label="Удалить товар">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `;
    }).join('');

    cartTotalPrice.textContent = `${totalPrice.toLocaleString()} ₽`;
}

/* Оформление заказа */
function handleCheckout() {
    if (cart.length === 0) {
        showToast('Корзина пуста!');
        return;
    }
    cart = [];
    saveCart();
    updateCounters();
    closeCart();
    showToast('Заказ успешно оформлен! Ключи отправлены на ваш Email.');
}

/* Модальное окно товара */
function openProductModal(id) {
    const product = productsData.find(p => p.id === id);
    if (!product) return;

    modalContent.innerHTML = `
        <div>
            <img src="${product.image}" alt="${product.title}" class="modal-img">
        </div>
        <div class="modal-info">
            <span class="product-category-tag">${product.categoryName}</span>
            <h2>${product.title}</h2>
            <div class="product-rating" style="margin-bottom: 16px;">
                <i class="fa-solid fa-star"></i>
                <span>${product.rating} (${product.reviewsCount} отзывов)</span>
            </div>
            <p class="modal-desc">${product.description}</p>
            <div class="modal-price-row">
                <div>
                    <span class="current-price" style="font-size: 1.75rem;">${product.price.toLocaleString()} ₽</span>
                    <span class="old-price" style="font-size: 1rem; margin-left: 8px;">${product.oldPrice.toLocaleString()} ₽</span>
                </div>
                <span style="color: var(--emerald); font-weight: 600;"><i class="fa-solid fa-check"></i> В наличии</span>
            </div>
            <button class="btn btn-primary btn-block" onclick="addToCart(${product.id}); closeProductModal();">
                <i class="fa-solid fa-cart-plus"></i> Добавить в корзину
            </button>
        </div>
    `;

    productModalOverlay.classList.add('open');
}

function closeProductModal() {
    productModalOverlay.classList.remove('open');
}

/* Toast сообщения */
function showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
    
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/* Таймер обратного отсчета */
function initTimer() {
    let hours = 12, minutes = 45, seconds = 30;
    setInterval(() => {
        seconds--;
        if (seconds < 0) {
            seconds = 59;
            minutes--;
            if (minutes < 0) {
                minutes = 59;
                hours--;
                if (hours < 0) hours = 24;
            }
        }
        const hEl = document.getElementById('hours');
        const mEl = document.getElementById('minutes');
        const sEl = document.getElementById('seconds');
        if (hEl) hEl.textContent = String(hours).padStart(2, '0');
        if (mEl) mEl.textContent = String(minutes).padStart(2, '0');
        if (sEl) sEl.textContent = String(seconds).padStart(2, '0');
    }, 1000);
}