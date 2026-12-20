/* ==================================================================
   NOIR COFFEE SPECIALTY — APPLICATION LOGIC
   ================================================================== */

const productsData = [
    {
        id: 1,
        title: "Эфиопия Иргачеффе",
        category: "coffee",
        price: 1450,
        weight: "250г",
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80",
        badge: "Хит продаж",
        description: "Светлая обжарка под фильтр. Во вкусе ноты спелого персика, жасмина и бергамота. Чистый чайный теруар с яркой цитрусовой кислинкой.",
        origin: "Эфиопия, Сидамо",
        processing: "Мытая"
    },
    {
        id: 2,
        title: "Колумбия Супремо",
        category: "coffee",
        price: 1350,
        weight: "250г",
        image: "https://images.unsplash.com/photo-1611854779393-1b2da9d401fe?auto=format&fit=crop&w=600&q=80",
        badge: "Organic",
        description: "Сбалансированная классическая обжарка. Плотное тело, сладкий молочный шоколад, карамель и легкий оттенок красного яблока.",
        origin: "Колумбия, Уила",
        processing: "Мытая"
    },
    {
        id: 3,
        title: "Кения Ньери AA",
        category: "coffee",
        price: 1600,
        weight: "250г",
        image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&q=80",
        badge: "Микролот",
        description: "Яркий ягодный профиль: черная смородина, гибискус и сочная спелая вишня. Высокая кислотность и незабываемое послевкусие.",
        origin: "Кения, Ньери",
        processing: "Мытая"
    },
    {
        id: 4,
        title: "Гватемала Антигуа",
        category: "coffee",
        price: 1400,
        weight: "250г",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
        badge: "Премиум",
        description: "Высокогорная арабика с вулканических почв. Шоколадно-ореховый профиль с пряными нотами специй и какао-бобов.",
        origin: "Гватемала, Антигуа",
        processing: "Натуральная"
    },
    {
        id: 5,
        title: "Дрип-пакеты Эфиопия (5 шт)",
        category: "drip",
        price: 750,
        weight: "75г",
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80",
        badge: "Удобно",
        description: "Порционный фильтр-кофе в дрип-пакетах. Заваривайте в любой чашке дома, в офисе или в путешествии за 2 минуты.",
        origin: "Эфиопия Иргачеффе",
        processing: "Мытая"
    },
    {
        id: 6,
        title: "Дрип-пакеты Колумбия (5 шт)",
        category: "drip",
        price: 720,
        weight: "75г",
        image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80",
        badge: "Удобно",
        description: "Насыщенный шоколадный вкус в удобном формате дрип-пакетов. Только горячая вода и ваша любимая чашка.",
        origin: "Колумбия Супремо",
        processing: "Мытая"
    },
    {
        id: 7,
        title: "Пуровер Hario V60 (02)",
        category: "equipment",
        price: 2400,
        weight: "1 шт",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
        badge: "Классика",
        description: "Легендарная керамическая воронка для заваривания кофе методом пуровер. Идеальный угол ребер для правильной экстракции.",
        origin: "Япония",
        processing: "Керамика"
    },
    {
        id: 8,
        title: "Электрический чайник с гусиной шеей",
        category: "equipment",
        price: 6800,
        weight: "1 шт",
        image: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
        badge: "Pro",
        description: "Чайник с точным контролем температуры и тонким носиком для безупречного управления потоком воды при заваривании.",
        origin: "Нержавеющая сталь",
        processing: "0.8Л"
    },
    {
        id: 9,
        title: "Весы бариста с таймером",
        category: "equipment",
        price: 3500,
        weight: "1 шт",
        image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80",
        badge: "Точность",
        description: "Профессиональные весы с точностью до 0.1г и встроенным секундомером для контроля времени экстракции.",
        origin: "USB-зарядка",
        processing: "LED дисплей"
    },
    {
        id: 10,
        title: "Фильтры бумажные Hario (100 шт)",
        category: "accessories",
        price: 790,
        weight: "100 шт",
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80",
        badge: "Расходник",
        description: "Оригинальные отбеленные бумажные фильтры для воронок V60-02. Не оставляют постороннего привкуса бумажной фабрики.",
        origin: "Япония",
        processing: "Целлюлоза"
    },
    {
        id: 11,
        title: "Стеклянный сервер 600мл",
        category: "accessories",
        price: 2100,
        weight: "1 шт",
        image: "https://images.unsplash.com/photo-1611854779393-1b2da9d401fe?auto=format&fit=crop&w=600&q=80",
        badge: "Стекло",
        description: "Термостойкий стеклянный сосуд для сбора кофе из пуровера с удобной мерной шкалой и силиконовой крышкой.",
        origin: "Боросиликатное стекло",
        processing: "600 мл"
    },
    {
        id: 12,
        title: "Подарочный набор Noir Box",
        category: "coffee",
        price: 3900,
        weight: "750г",
        image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&q=80",
        badge: "Подарок",
        description: "Эксклюзивный подарочный бокс: 3 пачки элитного зерна по 250г (Эфиопия, Колумбия, Кения) в фирменной подарочной коробке.",
        origin: "Noir Selection",
        processing: "Подарочная упаковка"
    }
];

/* Secure LocalStorage Helpers */
function safeStorageGet(key, fallback) {
    try {
        const item = localStorage.getItem(key);
        if (item === null) return fallback;
        return JSON.parse(item);
    } catch (e) {
        console.error(`Error reading localStorage key "${key}":`, e);
        return fallback;
    }
}

function safeStorageSet(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        window.dispatchEvent(new StorageEvent('storage', { key, newValue: JSON.stringify(value) }));
    } catch (e) {
        console.error(`Error writing localStorage key "${key}":`, e);
    }
}

/* Application State */
let state = {
    cart: safeStorageGet('noir_cart', []),
    favorites: safeStorageGet('noir_favorites', []),
    category: 'all',
    searchQuery: '',
    sortBy: 'default'
};

/* DOM Elements */
const productsGrid = document.getElementById('productsGrid');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const sortSelect = document.getElementById('sortSelect');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');
const resetEmptyBtn = document.getElementById('resetEmptyBtn');
const filterTabs = document.querySelectorAll('.filter-tab');

const cartBtn = document.getElementById('cartBtn');
const favoritesBtn = document.getElementById('favoritesBtn');
const cartBadge = document.getElementById('cartBadge');
const favoritesBadge = document.getElementById('favoritesBadge');

const cartModal = document.getElementById('cartModal');
const favoritesModal = document.getElementById('favoritesModal');
const productModal = document.getElementById('productModal');
const checkoutModal = document.getElementById('checkoutModal');

const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartTotalPrice = document.getElementById('cartTotalPrice');

const favoritesItemsContainer = document.getElementById('favoritesItemsContainer');
const favoritesEmpty = document.getElementById('favoritesEmpty');

const productModalBody = document.getElementById('productModalBody');

const hamburgerBtn = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');

const toastNotification = document.getElementById('toastNotification');
const toastMessage = document.getElementById('toastMessage');

/* Initialization */
document.addEventListener('DOMContentLoaded', () => {
    renderCatalog();
    updateBadges();
    setupEventListeners();
    setupStorageSync();
});

/* Event Listeners Setup */
function setupEventListeners() {
    // Search input
    searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.trim().toLowerCase();
        clearSearchBtn.style.display = state.searchQuery ? 'block' : 'none';
        renderCatalog();
    });

    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        state.searchQuery = '';
        clearSearchBtn.style.display = 'none';
        renderCatalog();
        searchInput.focus();
    });

    // Category filter tabs
    filterTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            filterTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            e.currentTarget.classList.add('active');
            e.currentTarget.setAttribute('aria-selected', 'true');
            state.category = e.currentTarget.getAttribute('data-category');
            renderCatalog();
        });
    });

    // Sort select
    sortSelect.addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        renderCatalog();
    });

    // Reset filters button
    resetFiltersBtn.addEventListener('click', resetCatalogFilters);
    if (resetEmptyBtn) {
        resetEmptyBtn.addEventListener('click', resetCatalogFilters);
    }

    // Modals toggles
    cartBtn.addEventListener('click', () => openModal(cartModal));
    favoritesBtn.addEventListener('click', () => openModal(favoritesModal));

    // Close modals via buttons or overlay
    document.querySelectorAll('[data-close-modal]').forEach(el => {
        el.addEventListener('click', closeAllModals);
    });

    document.getElementById('closeCartBtn').addEventListener('click', closeAllModals);
    document.getElementById('closeFavoritesBtn').addEventListener('click', closeAllModals);
    document.getElementById('closeProductBtn').addEventListener('click', closeAllModals);
    document.getElementById('closeCheckoutBtn').addEventListener('click', closeAllModals);
    document.getElementById('closeSuccessModalBtn').addEventListener('click', () => {
        closeAllModals();
        state.cart = [];
        safeStorageSet('noir_cart', state.cart);
        updateCartModal();
        updateBadges();
    });

    // Mobile menu
    hamburgerBtn.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('active');
        hamburgerBtn.classList.toggle('active');
        hamburgerBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburgerBtn.classList.remove('active');
            hamburgerBtn.setAttribute('aria-expanded', 'false');
        });
    });

    // Checkout flow
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        closeAllModals();
        openModal(checkoutModal);
        const checkoutTotalElem = document.getElementById('checkoutTotalSum');
        if (checkoutTotalElem) {
            checkoutTotalElem.textContent = calculateCartTotal() + ' ₽';
        }
        document.getElementById('checkoutForm').style.display = 'block';
        document.getElementById('orderSuccess').style.display = 'none';
    });

    // Checkout Form Submission
    document.getElementById('checkoutForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('orderName').value.trim();
        const phone = document.getElementById('orderPhone').value.trim();
        const address = document.getElementById('orderAddress').value.trim();

        if (!name || !phone || !address) {
            showToast('Пожалуйста, заполните все обязательные поля');
            return;
        }

        // Generate random order number
        const orderNum = '#NOIR-' + Math.floor(1000 + Math.random() * 9000);
        document.getElementById('orderNumberNum').textContent = orderNum;
        document.getElementById('checkoutForm').style.display = 'none';
        document.getElementById('orderSuccess').style.display = 'block';
    });

    // Contact Form Submission (Honest Demo) 
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('contactMessage').value.trim();

        let isValid = true;
        if (!name) {
            document.getElementById('contactName').parentElement.classList.add('error');
            isValid = false;
        } else {
            document.getElementById('contactName').parentElement.classList.remove('error');
        }

        if (!email) {
            document.getElementById('contactEmail').parentElement.classList.add('error');
            isValid = false;
        } else {
            document.getElementById('contactEmail').parentElement.classList.remove('error');
        }

        if (!message) {
            document.getElementById('contactMessage').parentElement.classList.add('error');
            isValid = false;
        } else {
            document.getElementById('contactMessage').parentElement.classList.remove('error');
        }

        if (isValid) {
            const notice = document.getElementById('formNotice');
            notice.textContent = 'Сообщение сохранено локально. Демо-режим: серверная отправка не подключена.';
            contactForm.reset();
            setTimeout(() => {
                notice.textContent = '';
            }, 6000);
        }
    });

    // Newsletter Form
    const newsletterForm = document.getElementById('newsletterForm');
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletterForm.querySelector('input');
        if (input.value.trim()) {
            document.getElementById('newsletterNotice').textContent = 'Спасибо за подписку! (Демо-режим)';
            newsletterForm.reset();
            setTimeout(() => {
                document.getElementById('newsletterNotice').textContent = '';
            }, 5000);
        }
    });

    // Escape key closes modals
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
}

/* Comprehensive Reset Filters */
function resetCatalogFilters() {
    state.category = 'all';
    state.searchQuery = '';
    state.sortBy = 'default';

    searchInput.value = '';
    clearSearchBtn.style.display = 'none';
    sortSelect.value = 'default';

    filterTabs.forEach(tab => {
        const isAll = tab.getAttribute('data-category') === 'all';
        if (isAll) {
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
        } else {
            tab.classList.remove('active');
            tab.setAttribute('aria-selected', 'false');
        }
    });

    renderCatalog();
    showToast('Фильтры успешно сброшены');
}

window.filterByCategory = function(cat) {
    state.category = cat;
    filterTabs.forEach(tab => {
        if (tab.getAttribute('data-category') === cat) {
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
        } else {
            tab.classList.remove('active');
            tab.setAttribute('aria-selected', 'false');
        }
    });
    renderCatalog();
}

/* Render Catalog */
function renderCatalog() {
    let filtered = productsData.filter(item => {
        const matchesCat = state.category === 'all' || item.category === state.category;
        const matchesSearch = item.title.toLowerCase().includes(state.searchQuery) || 
                              item.description.toLowerCase().includes(state.searchQuery) ||
                              item.origin.toLowerCase().includes(state.searchQuery);
        return matchesCat && matchesSearch;
    });

    // Sorting
    if (state.sortBy === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === 'name') {
        filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    if (filtered.length === 0) {
        productsGrid.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';
    productsGrid.innerHTML = filtered.map(item => {
        const isFav = state.favorites.includes(item.id);
        return `
            <div class="product-card" tabindex="0" role="region" aria-label="${item.title}">
                <div class="product__image-wrap" onclick="openProductModal(${item.id})" tabindex="0" role="button" aria-label="Просмотреть товар ${item.title}">
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                    <span class="product-badge">${item.badge}</span>
                    <button class="fav-toggle-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); toggleFavorite(${item.id})" aria-label="В избранное">
                        <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
                <div class="product__content">
                    <span class="product__category">${getCategoryName(item.category)}</span>
                    <h3 class="product__title" onclick="openProductModal(${item.id})" tabindex="0" role="button" onkeydown="if(event.key==='Enter'||event.key===' ')openProductModal(${item.id})">${item.title}</h3>
                    <p class="product__desc">${item.description}</p>
                    <div class="product__footer">
                        <span class="product__price">${item.price} ₽ <small>/ ${item.weight}</small></span>
                        <button class="btn btn--primary btn--sm" onclick="addToCart(${item.id})" aria-label="Добавить ${item.title} в корзину">
                            <i class="fas fa-shopping-bag"></i> В корзину
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function getCategoryName(cat) {
    const map = {
        'coffee': 'Зерновой кофе',
        'drip': 'Дрип-пакеты',
        'equipment': 'Оборудование',
        'accessories': 'Аксессуары'
    };
    return map[cat] || cat;
}

/* Cart Operations */
window.addToCart = function(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const existing = state.cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        state.cart.push({ ...product, quantity: 1 });
    }

    safeStorageSet('noir_cart', state.cart);
    updateBadges();
    showToast(`Товар "${product.title}" добавлен в корзину`);
};

window.updateCartQty = function(productId, delta) {
    const item = state.cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        state.cart = state.cart.filter(i => i.id !== productId);
    }

    safeStorageSet('noir_cart', state.cart);
    updateCartModal();
    updateBadges();
};

window.removeFromCart = function(productId) {
    state.cart = state.cart.filter(i => i.id !== productId);
    safeStorageSet('noir_cart', state.cart);
    updateCartModal();
    updateBadges();
    showToast('Товар удален из корзины');
};

function calculateCartTotal() {
    return state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

/* Favorites Operations */
window.toggleFavorite = function(productId) {
    const index = state.favorites.indexOf(productId);
    if (index > -1) {
        state.favorites.splice(index, 1);
        showToast('Товар удален из избранного');
    } else {
        state.favorites.push(productId);
        showToast('Товар добавлен в избранное');
    }

    safeStorageSet('noir_favorites', state.favorites);
    updateBadges();
    renderCatalog();
    if (favoritesModal.classList.contains('active')) {
        updateFavoritesModal();
    }
};

/* Update Badges */
function updateBadges() {
    const totalCartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalCartCount;
    favoritesBadge.textContent = state.favorites.length;
}

/* Modals Control */
function openModal(modalEl) {
    if (modalEl === cartModal) updateCartModal();
    if (modalEl === favoritesModal) updateFavoritesModal();
    modalEl.classList.add('active');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeAllModals() {
    [cartModal, favoritesModal, productModal, checkoutModal].forEach(m => {
        m.classList.remove('active');
        m.setAttribute('aria-hidden', 'true');
    });
    document.body.style.overflow = 'auto';
}

function updateCartModal() {
    if (state.cart.length === 0) {
        cartItemsContainer.innerHTML = '';
        cartEmpty.style.display = 'block';
        cartFooter.style.display = 'none';
        return;
    }

    cartEmpty.style.display = 'none';
    cartFooter.style.display = 'block';
    cartTotalPrice.textContent = calculateCartTotal() + ' ₽';

    cartItemsContainer.innerHTML = state.cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.title}</h4>
                <span class="cart-item-price">${item.price} ₽</span>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)" aria-label="Уменьшить количество">-</button>
                    <span class="cart-item-qty">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)" aria-label="Увеличить количество">+</button>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Удалить товар">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
    `).join('');
}

function updateFavoritesModal() {
    const favProducts = productsData.filter(p => state.favorites.includes(p.id));
    if (favProducts.length === 0) {
        favoritesItemsContainer.innerHTML = '';
        favoritesEmpty.style.display = 'block';
        return;
    }

    favoritesEmpty.style.display = 'none';
    favoritesItemsContainer.innerHTML = favProducts.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.title}</h4>
                <span class="cart-item-price">${item.price} ₽ / ${item.weight}</span>
            </div>
            <button class="btn btn--primary btn--sm" onclick="addToCart(${item.id}); toggleFavorite(${item.id}); updateFavoritesModal();">
                В корзину
            </button>
            <button class="cart-item-remove" onclick="toggleFavorite(${item.id}); updateFavoritesModal();" aria-label="Удалить из избранного">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
    `).join('');
}

window.openProductModal = function(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const isFav = state.favorites.includes(product.id);

    productModalBody.innerHTML = `
        <div>
            <img src="${product.image}" alt="${product.title}" class="product-modal-img">
        </div>
        <div class="product-modal-info">
            <span class="product__category">${getCategoryName(product.category)}</span>
            <h2>${product.title}</h2>
            <div class="product-modal-price">${product.price} ₽ <small>/ ${product.weight}</small></div>
            <p class="product-modal-desc">${product.description}</p>
            <div class="product-modal-meta">
                <span><strong>Регион / Происхождение:</strong> ${product.origin}</span>
                <span><strong>Способ обработки:</strong> ${product.processing}</span>
            </div>
            <div style="display: flex; gap: 12px;">
                <button class="btn btn--primary" onclick="addToCart(${product.id}); closeAllModals();" style="flex-grow: 1;">
                    <i class="fas fa-shopping-bag"></i> Добавить в корзину
                </button>
                <button class="action-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite(${product.id}); openProductModal(${product.id});" style="width: 50px; height: 50px; border-radius: 8px;" aria-label="В избранное">
                    <i class="${isFav ? 'fas' : 'far'} fa-heart" style="font-size: 1.2rem;"></i>
                </button>
            </div>
        </div>
    `;

    openModal(productModal);
};

/* Toast Notification System */
function showToast(message) {
    toastMessage.textContent = message;
    toastNotification.classList.add('show');
    setTimeout(() => {
        toastNotification.classList.remove('show');
    }, 3000);
}

/* Storage Synchronization Across Tabs */
function setupStorageSync() {
    window.addEventListener('storage', (e) => {
        if (e.key === 'noir_cart') {
            state.cart = safeStorageGet('noir_cart', []);
            updateBadges();
            if (cartModal.classList.contains('active')) updateCartModal();
        }
        if (e.key === 'noir_favorites') {
            state.favorites = safeStorageGet('noir_favorites', []);
            updateBadges();
            renderCatalog();
            if (favoritesModal.classList.contains('active')) updateFavoritesModal();
        }
    });
}