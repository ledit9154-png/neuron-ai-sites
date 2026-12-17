/* Данные каталога игровой платформы NEXORA */
const productsData = [
    {
        id: 1,
        title: "Quantum Blade Mk.IX",
        category: "skins",
        game: "Cyberpunk 2077",
        price: 2890,
        oldPrice: 4990,
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop",
        badge: "Хит продаж",
        description: "Эксклюзивный легендарный кибер-клинок с неоновой анимацией и уникальными визуальными эффектами свечения."
    },
    {
        id: 2,
        title: "VALORANT 11,000 Points",
        category: "currency",
        game: "VALORANT",
        price: 6490,
        oldPrice: 7500,
        image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=800&auto=format&fit=crop",
        badge: "Мгновенно",
        description: "Официальный код пополнения баланса Valorant Points для покупки премиальных наборов скинов и боевого пропуска."
    },
    {
        id: 3,
        title: "Grand Master Global Account",
        category: "accounts",
        game: "CS2",
        price: 14990,
        oldPrice: 19990,
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
        badge: "Премиум",
        description: "Элитный аккаунт Counter-Strike 2 с максимальным рангом, богатой историей медалей и прайм-статусом."
    },
    {
        id: 4,
        title: "Xbox Game Pass Ultimate 12m",
        category: "subscriptions",
        game: "Xbox / PC",
        price: 3890,
        oldPrice: 5990,
        image: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?q=80&w=800&auto=format&fit=crop",
        badge: "Скидка 35%",
        description: "Годовая подписка Xbox Game Pass Ultimate с доступом к сотням игр на ПК и консолях в день релиза."
    },
    {
        id: 5,
        title: "AWP | Dragon Lore (Minimal Wear)",
        category: "skins",
        game: "CS2",
        price: 45000,
        oldPrice: 52000,
        image: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?q=80&w=800&auto=format&fit=crop",
        badge: "Редкий",
        description: "Легендарный снайперский скин для CS2 в состоянии Minimal Wear. Культовая вещь для каждого коллекционера."
    },
    {
        id: 6,
        title: "Genshin Impact 6480 Genesis Crystals",
        category: "currency",
        game: "Genshin Impact",
        price: 5890,
        oldPrice: 6800,
        image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop",
        badge: "Бонус x2",
        description: "Кристаллы сотворения для Genshin Impact с мгновенным зачислением по UID за 1 минуту."
    },
    {
        id: 7,
        title: "Apex Legends Heirloom Account",
        category: "accounts",
        game: "Apex Legends",
        price: 8900,
        oldPrice: 12000,
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop",
        badge: "Топ",
        description: "Аккаунт Apex Legends с открытым Реликвием (Heirloom) на Рэйдж и высоким боевым рейтингом."
    },
    {
        id: 8,
        title: "Steam Wallet 5000 RUB Code",
        category: "subscriptions",
        game: "Steam",
        price: 4990,
        oldPrice: 5000,
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
        badge: "Автовыдача",
        description: "Цифровой ключ активации кошелька Steam на 5000 рублей для региона Россия / СНГ."
    }
];

const categoriesData = [
    {
        id: "cs2",
        name: "Counter-Strike 2",
        count: "4,250 товаров",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600&auto=format&fit=crop",
        tag: "skins"
    },
    {
        id: "valorant",
        name: "VALORANT",
        count: "3,120 товаров",
        image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=600&auto=format&fit=crop",
        tag: "currency"
    },
    {
        id: "genshin",
        name: "Genshin Impact",
        count: "2,840 товаров",
        image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600&auto=format&fit=crop",
        tag: "currency"
    },
    {
        id: "cyberpunk",
        name: "Cyberpunk 2077",
        count: "1,590 товаров",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop",
        tag: "skins"
    }
];

/* Состояние приложения */
let cart = JSON.parse(localStorage.getItem('nexora_cart')) || [];
let favorites = JSON.parse(localStorage.getItem('nexora_favorites')) || [];
let currentCategory = 'all';
let currentSort = 'popular';
let searchQuery = '';

/* DOM элементы */
const productsGrid = document.getElementById('products-grid');
const categoriesGrid = document.getElementById('categories-grid');
const cartBadge = document.getElementById('cart-badge');
const favoritesBadge = document.getElementById('favorites-badge');
const cartBtn = document.getElementById('cart-btn');
const favoritesBtn = document.getElementById('favorites-btn');
const cartModal = document.getElementById('cart-modal');
const favoritesModal = document.getElementById('favorites-modal');
const productModal = document.getElementById('product-modal');
const cartItemsContainer = document.getElementById('cart-items-container');
const favoritesItemsContainer = document.getElementById('favorites-items-container');
const cartTotalPrice = document.getElementById('cart-total-price');
const globalSearch = document.getElementById('global-search');
const mobileSearchInput = document.getElementById('mobile-search-input');
const sortSelect = document.getElementById('sort-select');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileMenuClose = document.getElementById('mobile-menu-close');

/* Инициализация */
document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderProducts();
    updateBadges();
    initEventListeners();
    initAnimations();
    startDealTimer();
});

/* Отрисовка категорий на главной */
function renderCategories() {
    if (!categoriesGrid) return;
    categoriesGrid.innerHTML = categoriesData.map(cat => `
        <div class="category-card" onclick="filterByCategory('${cat.tag}')">
            <img src="${cat.image}" alt="${cat.name}" loading="lazy">
            <div class="category-content">
                <h3>${cat.name}</h3>
                <span>${cat.count}</span>
            </div>
        </div>
    `).join('');
}

/* Отрисовка каталога товаров */
function renderProducts() {
    if (!productsGrid) return;

    let filtered = productsData.filter(product => {
        const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
        const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              product.game.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Сортировка
    if (currentSort === 'cheap') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'expensive') {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (filtered.length === 0) {
        productsGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 60px; color: var(--text-muted);">По вашему запросу ничего не найдено</div>`;
        return;
    }

    productsGrid.innerHTML = filtered.map(product => {
        const isFav = favorites.includes(product.id);
        const inCart = cart.some(item => item.id === product.id);
        return `
            <div class="product-card">
                <div class="product-img">
                    <img src="${product.image}" alt="${product.title}" loading="lazy">
                    <span class="product-badge">${product.badge}</span>
                    <button class="product-favorite ${isFav ? 'active' : ''}" onclick="toggleFavorite(${product.id})" aria-label="Добавить в избранное">
                        <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
                    </button>
                </div>
                <div class="product-content">
                    <span class="product-category-tag">${product.game}</span>
                    <h3 class="product-title" onclick="openProductDetails(${product.id})">${product.title}</h3>
                    <div class="product-footer">
                        <span class="product-price">${product.price.toLocaleString()} ₽</span>
                        <button class="btn-add-cart ${inCart ? 'added' : ''}" onclick="toggleCart(${product.id})">
                            ${inCart ? '<i class="fa-solid fa-check"></i> В корзине' : '<i class="fa-solid fa-cart-plus"></i> Купить'}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

/* Фильтрация по категориям */
window.filterByCategory = function(category) {
    currentCategory = category;
    document.querySelectorAll('.chip').forEach(chip => {
        if (chip.getAttribute('data-category') === category) {
            chip.classList.add('active');
        } else {
            chip.classList.remove('active');
        }
    });
    renderProducts();
    
    // Плавный скролл к каталогу
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
};

/* Управление избранным */
window.toggleFavorite = function(id) {
    const index = favorites.indexOf(id);
    if (index > -1) {
        favorites.splice(index, 1);
        showToast('Товар удален из избранного', 'info');
    } else {
        favorites.push(id);
        showToast('Товар добавлен в избранное', 'success');
    }
    localStorage.setItem('nexora_favorites', JSON.stringify(favorites));
    updateBadges();
    renderProducts();
    renderFavoritesModal();
};

/* Управление корзиной */
window.toggleCart = function(id) {
    const product = productsData.find(p => p.id === id);
    const cartIndex = cart.findIndex(item => item.id === id);

    if (cartIndex > -1) {
        cart.splice(cartIndex, 1);
        showToast('Товар удален из корзины', 'info');
    } else {
        cart.push({ ...product, quantity: 1 });
        showToast('Товар добавлен в корзину', 'success');
    }
    localStorage.setItem('nexora_cart', JSON.stringify(cart));
    updateBadges();
    renderProducts();
    renderCartModal();
};

/* Обновление счетчиков */
function updateBadges() {
    if (cartBadge) cartBadge.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (favoritesBadge) favoritesBadge.textContent = favorites.length;
}

/* Модальные окна */
function initEventListeners() {
    // Открытие корзины
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            renderCartModal();
            cartModal.classList.add('active');
            cartModal.setAttribute('aria-hidden', 'false');
        });
    }

    // Открытие избранного
    if (favoritesBtn) {
        favoritesBtn.addEventListener('click', () => {
            renderFavoritesModal();
            favoritesModal.classList.add('active');
            favoritesModal.setAttribute('aria-hidden', 'false');
        });
    }

    // Закрытие модалок
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.modal').forEach(m => {
                m.classList.remove('active');
                m.setAttribute('aria-hidden', 'true');
            });
        });
    });

    // Закрытие по клику вне модалки
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                modal.setAttribute('aria-hidden', 'true');
            }
        });
    });

    // Закрытие по ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal').forEach(m => {
                m.classList.remove('active');
                m.setAttribute('aria-hidden', 'true');
            });
            if (mobileMenu) {
                mobileMenu.classList.remove('active');
                mobileMenu.setAttribute('aria-hidden', 'true');
            }
        }
    });

    // Чипсы фильтров
    document.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', (e) => {
            filterByCategory(e.target.getAttribute('data-category'));
        });
    });

    // Поиск
    if (globalSearch) {
        globalSearch.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderProducts();
        });
    }
    if (mobileSearchInput) {
        mobileSearchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderProducts();
        });
    }

    // Сортировка
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderProducts();
        });
    }

    // Мобильное меню
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            mobileMenu.setAttribute('aria-hidden', 'false');
        });
    }
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileMenu.setAttribute('aria-hidden', 'true');
        });
    }
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileMenu.setAttribute('aria-hidden', 'true');
        });
    });

    // Оформление заказа
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showToast('Корзина пуста', 'error');
                return;
            } 
            showToast('Заказ успешно оформлен! Перенаправление на оплату...', 'success');
            cart = [];
            localStorage.setItem('nexora_cart', JSON.stringify(cart));
            updateBadges();
            renderCartModal();
            renderProducts();
            setTimeout(() => {
                cartModal.classList.remove('active');
                cartModal.setAttribute('aria-hidden', 'true');
            }, 2000);
        });
    }

    // Покупка спецухи
    const buyDealBtn = document.getElementById('buy-deal-btn');
    if (buyDealBtn) {
        buyDealBtn.addEventListener('click', () => {
            toggleCart(1);
            cartModal.classList.add('active');
            cartModal.setAttribute('aria-hidden', 'false');
        });
    }
}

/* Отрисовка корзины в модалке */
function renderCartModal() {
    if (!cartItemsContainer) return;
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="color: var(--text-muted); text-align: center; padding: 40px;">Ваша корзина пуста</p>`;
        if (cartTotalPrice) cartTotalPrice.textContent = '0 ₽';
        return;
    }

    let total = 0;
    cartItemsContainer.innerHTML = cart.map(item => {
        total += item.price * item.quantity;
        return `
            <div class="cart-item">
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                </div>
                <div class="cart-item-info">
                    <h4>${item.title}</h4>
                    <span class="cart-item-price">${item.price.toLocaleString()} ₽</span>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)" aria-label="Уменьшить количество">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)" aria-label="Увеличить количество">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})" aria-label="Удалить товар"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>
        `;
    }).join('');

    if (cartTotalPrice) cartTotalPrice.textContent = total.toLocaleString() + ' ₽';
}

window.changeQty = function(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        localStorage.setItem('nexora_cart', JSON.stringify(cart));
        updateBadges();
        renderCartModal();
        renderProducts();
    }
};

window.removeFromCart = function(id) {
    cart = cart.filter(i => i.id !== id);
    localStorage.setItem('nexora_cart', JSON.stringify(cart));
    updateBadges();
    renderCartModal();
    renderProducts();
    showToast('Товар удален', 'info');
};

/* Отрисовка избранного в модалке */
function renderFavoritesModal() {
    if (!favoritesItemsContainer) return;
    if (favorites.length === 0) {
        favoritesItemsContainer.innerHTML = `<p style="color: var(--text-muted); text-align: center; padding: 40px;">В избранном пока ничего нет</p>`;
        return;
    }

    const favProducts = productsData.filter(p => favorites.includes(p.id));
    favoritesItemsContainer.innerHTML = favProducts.map(product => `
        <div class="cart-item">
            <div class="cart-item-img">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
            </div>
            <div class="cart-item-info">
                <h4>${product.title}</h4>
                <span class="cart-item-price">${product.price.toLocaleString()} ₽</span>
            </div>
            <button class="btn btn-primary" style="padding: 8px 16px; font-size: 0.9rem;" onclick="toggleCart(${product.id}); favoritesModal.classList.remove('active'); favoritesModal.setAttribute('aria-hidden', 'true'); cartModal.classList.add('active'); cartModal.setAttribute('aria-hidden', 'false');">В корзину</button>
        </div>
    `).join('');
}

/* Детали товара */
window.openProductDetails = function(id) {
    const product = productsData.find(p => p.id === id);
    if (!product || !productModal) return;

    const content = document.getElementById('product-details-content');
    content.innerHTML = `
        <div class="product-details-img">
            <img src="${product.image}" alt="${product.title}" loading="lazy">
        </div>
        <div class="product-details-info">
            <span class="product-category-tag">${product.game} • ${product.badge}</span>
            <h2>${product.title}</h2>
            <div class="price">${product.price.toLocaleString()} ₽</div>
            <p>${product.description}</p>
            <button class="btn btn-primary" onclick="toggleCart(${product.id}); productModal.classList.remove('active'); productModal.setAttribute('aria-hidden', 'true');">
                <i class="fa-solid fa-cart-plus"></i> Добавить в корзину
            </button>
        </div>
    `;
    productModal.classList.add('active');
    productModal.setAttribute('aria-hidden', 'false');
};

/* Уведомления */
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-info'}"></i>
        <span>${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

/* Таймер спецпредложения */
function startDealTimer() {
    let time = 12 * 3600 + 45 * 60 + 30;
    const hElem = document.getElementById('hours');
    const mElem = document.getElementById('minutes');
    const sElem = document.getElementById('seconds');

    if (!hElem || !mElem || !sElem) return;

    setInterval(() => {
        if (time > 0) time--;
        const h = Math.floor(time / 3600);
        const m = Math.floor((time % 3600) / 60);
        const s = time % 60;

        hElem.textContent = String(h).padStart(2, '0');
        mElem.textContent = String(m).padStart(2, '0');
        sElem.textContent = String(s).padStart(2, '0');
    }, 1000);
}

/* Анимации с GSAP и числовые счетчики */
function initAnimations() {
    if (typeof gsap === 'undefined') return;

    gsap.from('.hero-content', {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.from('.hero-visual', {
        opacity: 0,
        scale: 0.9,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out'
    });

    // GSAP Counters implementation
    if (typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    const counters = document.querySelectorAll('[data-count]');
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-count'));
        const suffix = counter.getAttribute('data-suffix') || '';
        const decimals = parseInt(counter.getAttribute('data-decimals')) || 0;

        gsap.to({
            val: 0
        }, {
            val: target,
            duration: 2,
            ease: 'power1.out',
            scrollTrigger: {
                trigger: counter,
                start: 'top 85%',
                once: true
            },
            onUpdate: function() {
                counter.textContent = this.targets()[0].val.toFixed(decimals) + suffix;
            }
        });
    });
}