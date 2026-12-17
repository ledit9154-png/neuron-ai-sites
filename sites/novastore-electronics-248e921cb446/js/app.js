/* База данных товаров NovaStore */
const productsData = [
    {
        id: 1,
        title: "CyberPhone X1 Ultra",
        category: "smartphones",
        brand: "NovaTech",
        price: 89990,
        oldPrice: 109990,
        rating: 4.9,
        reviewsCount: 128,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop",
        badge: "Хит продаж",
        isNew: true
    },
    {
        id: 2,
        title: "Apex Gaming Laptop Pro",
        category: "laptops",
        brand: "Apex",
        price: 189990,
        oldPrice: 219990,
        rating: 4.8,
        reviewsCount: 94,
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=800&auto=format&fit=crop",
        badge: "-15%",
        isNew: true
    },
    {
        id: 3,
        title: "Nexus VR Quantum Headset",
        category: "consoles",
        brand: "Nexus",
        price: 54990,
        oldPrice: 65990,
        rating: 4.7,
        reviewsCount: 65,
        image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=800&auto=format&fit=crop",
        badge: "Новинка",
        isNew: true
    },
    {
        id: 4,
        title: "Zenith CyberBass ANC",
        category: "audio",
        brand: "Zenith",
        price: 24990,
        oldPrice: 29990,
        rating: 4.9,
        reviewsCount: 210,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
        badge: "Хит",
        isNew: false
    },
    {
        id: 5,
        title: "Pulse Smart Hub Matrix",
        category: "smart-home",
        brand: "Pulse",
        price: 14990,
        oldPrice: 18990,
        rating: 4.6,
        reviewsCount: 42,
        image: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?q=80&w=800&auto=format&fit=crop",
        badge: "Скидка",
        isNew: false
    },
    {
        id: 6,
        title: "NovaTech Phone 14 Pro",
        category: "smartphones",
        brand: "NovaTech",
        price: 119990,
        oldPrice: 135990,
        rating: 5.0,
        reviewsCount: 315,
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?q=80&w=800&auto=format&fit=crop",
        badge: "Топ",
        isNew: true
    },
    {
        id: 7,
        title: "Apex Stealth Notebook 16",
        category: "laptops",
        brand: "Apex",
        price: 145990,
        oldPrice: 169990,
        rating: 4.7,
        reviewsCount: 88,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop",
        badge: "Хит",
        isNew: false
    },
    {
        id: 8,
        title: "Nexus Station 5 Cyber Edition",
        category: "consoles",
        brand: "Nexus",
        price: 68990,
        oldPrice: 79990,
        rating: 4.9,
        reviewsCount: 450,
        image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?q=80&w=800&auto=format&fit=crop",
        badge: "Легенда",
        isNew: false
    },
    {
        id: 9,
        title: "Zenith Neon Studio Monitor",
        category: "audio",
        brand: "Zenith",
        price: 32990,
        oldPrice: 39990,
        rating: 4.8,
        reviewsCount: 76,
        image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=800&auto=format&fit=crop",
        badge: "Hi-Fi",
        isNew: true
    }
];

/* Состояние приложения */
let state = {
    category: 'all',
    searchQuery: '',
    brands: ['all'],
    maxPrice: 300000,
    sortBy: 'popular',
    cart: [],
    wishlist: []
};

/* DOM элементы */
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const cartBtn = document.getElementById('cartBtn');
const wishlistBtn = document.getElementById('wishlistBtn');
const cartCount = document.getElementById('cartCount');
const wishlistCount = document.getElementById('wishlistCount');
const cartModal = document.getElementById('cartModal');
const wishlistModal = document.getElementById('wishlistModal');
const successModal = document.getElementById('successModal');
const closeCart = document.getElementById('closeCart');
const closeWishlist = document.getElementById('closeWishlist');
const cartItemsList = document.getElementById('cartItemsList');
const cartEmptyMsg = document.getElementById('cartEmptyMsg');
const wishlistItemsList = document.getElementById('wishlistItemsList');
const wishlistEmptyMsg = document.getElementById('wishlistEmptyMsg');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');
const emptyState = document.getElementById('emptyState');
const resetFiltersBtn = document.getElementById('resetFilters');
const priceRange = document.getElementById('priceRange');
const priceValue = document.getElementById('priceValue');
const sortSelect = document.getElementById('sortSelect');
const brandFilterBtn = document.getElementById('brandFilterBtn');
const brandDropdown = document.getElementById('brandDropdown');
const activeFilters = document.getElementById('activeFilters');
const mobileToggle = document.getElementById('mobileToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
const closeDrawer = document.getElementById('closeDrawer');
const newsletterBtn = document.getElementById('newsletterBtn');
const newsletterEmail = document.getElementById('newsletterEmail');

/* Инициализация */
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    renderProducts();
    updateCounters();
    initEventListeners();
});

/* Обработчики событий */
function initEventListeners() {
    // Переключение категории по навигации
    document.querySelectorAll('.nav-link, .drawer-link, .footer-col a[data-cat]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const cat = link.getAttribute('data-category') || link.getAttribute('data-cat');
            if (cat) {
                state.category = cat;
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                document.querySelectorAll(`.nav-link[data-category="${cat}"]`).forEach(l => l.classList.add('active'));
                renderProducts();
                closeMobileDrawer();
                
                // Плавный скролл к каталогу
                const catalogSection = document.getElementById('catalog');
                if (catalogSection) {
                    catalogSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Поиск
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            state.searchQuery = e.target.value.trim().toLowerCase();
            renderProducts();
        });
    }

    // Фильтр цен
    if (priceRange && priceValue) {
        priceRange.addEventListener('input', (e) => {
            state.maxPrice = Number(e.target.value);
            priceValue.textContent = state.maxPrice.toLocaleString('ru-RU');
            renderProducts();
        });
    }

    // Сортировка
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            state.sortBy = e.target.value;
            renderProducts();
        });
    }

    // Выпадающий список брендов
    if (brandFilterBtn && brandDropdown) {
        brandFilterBtn.addEventListener('click', () => {
            const isOpen = brandDropdown.classList.toggle('show');
            brandFilterBtn.setAttribute('aria-expanded', isOpen);
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('.filter-dropdown')) {
                brandDropdown.classList.remove('show');
                brandFilterBtn.setAttribute('aria-expanded', 'false');
            }
        });

        // Чекбоксы брендов
        brandDropdown.querySelectorAll('input[type="checkbox"]').forEach(chk => {
            chk.addEventListener('change', () => {
                const allChk = brandDropdown.querySelector('input[value="all"]');
                if (chk.value === 'all') {
                    if (chk.checked) {
                        brandDropdown.querySelectorAll('input[type="checkbox"]').forEach(c => c.checked = (c === allChk));
                        state.brands = ['all'];
                    }
                } else {
                    if (allChk) allChk.checked = false;
                    const checkedBoxes = Array.from(brandDropdown.querySelectorAll('input[type="checkbox"]:not([value="all"]):checked'));
                    if (checkedBoxes.length === 0) {
                        if (allChk) allChk.checked = true;
                        state.brands = ['all'];
                    } else {
                        state.brands = checkedBoxes.map(b => b.value);
                    }
                }
                renderProducts();
            });
        });
    }

    // Подписка на рассылку
    if (newsletterBtn && newsletterEmail) {
        newsletterBtn.addEventListener('click', () => {
            const email = newsletterEmail.value.trim();
            if (email && email.includes('@')) {
                showNotification('Спасибо за подписку на скидки!');
                newsletterEmail.value = '';
            } else {
                showNotification('Пожалуйста, введите корректный email');
            }
        });
    }

    // Мобильное меню
    if (mobileToggle && mobileDrawer) {
        mobileToggle.addEventListener('click', () => {
            mobileDrawer.classList.add('open');
        });
    }

    if (closeDrawer && mobileDrawer) {
        closeDrawer.addEventListener('click', () => {
            closeMobileDrawer();
        });
    }

    // Модальные окна
    if (cartBtn && cartModal) {
        cartBtn.addEventListener('click', () => {
            renderCart();
            cartModal.classList.add('open');
        });
    }

    if (closeCart && cartModal) {
        closeCart.addEventListener('click', () => {
            cartModal.classList.remove('open');
        });
    }

    if (wishlistBtn && wishlistModal) {
        wishlistBtn.addEventListener('click', () => {
            renderWishlist();
            wishlistModal.classList.add('open');
        });
    }

    if (closeWishlist && wishlistModal) {
        closeWishlist.addEventListener('click', () => {
            wishlistModal.classList.remove('open');
        });
    }

    // Закрытие модалок по клику вне
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) cartModal.classList.remove('open');
        if (e.target === wishlistModal) wishlistModal.classList.remove('open');
        if (e.target === successModal) successModal.classList.remove('open');
    });

    // Оформление заказа
    if (checkoutBtn && cartModal && successModal) {
        checkoutBtn.addEventListener('click', () => {
            if (state.cart.length === 0) return;
            cartModal.classList.remove('open');
            state.cart = [];
            saveToLocalStorage();
            updateCounters();
            const orderNumEl = document.getElementById('orderNumber');
            if (orderNumEl) {
                orderNumEl.textContent = '#NS-' + Math.floor(10000 + Math.random() * 90000);
            }
            successModal.classList.add('open');
        });
    }

    const closeSuccessBtn = document.getElementById('closeSuccessBtn');
    if (closeSuccessBtn && successModal) {
        closeSuccessBtn.addEventListener('click', () => {
            successModal.classList.remove('open');
        });
    }

    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', resetAllFilters);
    }
}

function closeMobileDrawer() {
    if (mobileDrawer) {
        mobileDrawer.classList.remove('open');
    }
}

/* Рендеринг товаров */
function renderProducts() {
    if (!productsGrid) return;

    let filtered = productsData.filter(product => {
        // Категория
        if (state.category !== 'all' && product.category !== state.category) {
            return false;
        }
        // Поиск
        if (state.searchQuery && !product.title.toLowerCase().includes(state.searchQuery)) {
            return false;
        }
        // Цена
        if (product.price > state.maxPrice) {
            return false;
        }
        // Бренд
        if (!state.brands.includes('all') && !state.brands.includes(product.brand)) {
            return false;
        }
        return true;
    });

    // Сортировка
    filtered.sort((a, b) => {
        if (state.sortBy === 'cheap') return a.price - b.price;
        if (state.sortBy === 'expensive') return b.price - a.price;
        if (state.sortBy === 'rating') return b.rating - a.rating;
        return b.reviewsCount - a.reviewsCount; // popular
    });

    renderActiveFilterTags();

    if (filtered.length === 0) {
        productsGrid.innerHTML = '';
        if (emptyState) emptyState.classList.remove('hidden');
        return;
    } else {
        if (emptyState) emptyState.classList.add('hidden');
    }

    productsGrid.innerHTML = filtered.map(product => {
        const isWishlisted = state.wishlist.includes(product.id);
        return `
            <div class="product-card">
                <span class="product-badge ${product.badge.includes('-') ? 'discount' : ''}">${product.badge}</span>
                <button class="wishlist-toggle ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})" aria-label="Добавить в избранное">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </button>
                <div class="product-img-wrapper">
                    <img src="${product.image}" alt="${product.title}" class="product-img" loading="lazy">
                </div>
                <div class="product-info">
                    <span class="product-category">${product.brand}</span>
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-rating">
                        ★ ${product.rating} <span>(${product.reviewsCount})</span>
                    </div>
                    <div class="product-footer">
                        <div class="product-price">
                            <span class="price-current">${product.price.toLocaleString('ru-RU')} ₽</span>
                            <span class="price-old">${product.oldPrice.toLocaleString('ru-RU')} ₽</span>
                        </div>
                        <button class="buy-btn" onclick="addToCart(${product.id})">В корзину</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

/* Активные теги фильтров */
function renderActiveFilterTags() {
    if (!activeFilters) return;
    let tagsHtml = '';
    if (state.category !== 'all') {
        const catNames = {
            'smartphones': 'Смартфоны',
            'laptops': 'Ноутбуки',
            'consoles': 'Консоли',
            'audio': 'Аудио',
            'smart-home': 'Умный дом'
        };
        tagsHtml += `<div class="filter-tag">Категория: ${catNames[state.category]} <button onclick="resetCategory()">&times;</button></div>`;
    }
    if (!state.brands.includes('all')) {
        tagsHtml += `<div class="filter-tag">Бренды: ${state.brands.join(', ')} <button onclick="resetBrands()">&times;</button></div>`;
    }
    if (state.searchQuery) {
        tagsHtml += `<div class="filter-tag">Поиск: "${state.searchQuery}" <button onclick="resetSearch()">&times;</button></div>`;
    }
    activeFilters.innerHTML = tagsHtml;
}

window.resetCategory = function() {
    state.category = 'all';
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    const allLink = document.querySelector('.nav-link[data-category="all"]');
    if (allLink) allLink.classList.add('active');
    renderProducts();
};

window.resetBrands = function() {
    state.brands = ['all'];
    if (brandDropdown) {
        const allChk = brandDropdown.querySelector('input[value="all"]');
        if (allChk) allChk.checked = true;
        brandDropdown.querySelectorAll('input[type="checkbox"]:not([value="all"])').forEach(c => c.checked = false);
    }
    renderProducts();
};

window.resetSearch = function() {
    state.searchQuery = '';
    if (searchInput) searchInput.value = '';
    renderProducts();
};

function resetAllFilters() {
    state.category = 'all';
    state.searchQuery = '';
    state.brands = ['all'];
    state.maxPrice = 300000;
    if (searchInput) searchInput.value = '';
    if (priceRange) priceRange.value = 300000;
    if (priceValue) priceValue.textContent = '300 000';
    window.resetBrands();
    window.resetCategory();
}

/* Корзина */
window.addToCart = function(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    
    const existing = state.cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        state.cart.push({ ...product, quantity: 1 });
    }
    saveToLocalStorage();
    updateCounters();
    showNotification(`Товар "${product.title}" добавлен в корзину`);
};

function renderCart() {
    if (!cartItemsList || !cartEmptyMsg || !cartTotalPrice) return;
    if (state.cart.length === 0) {
        cartItemsList.innerHTML = '';
        cartEmptyMsg.classList.remove('hidden');
        cartTotalPrice.textContent = '0 ₽';
        return;
    }
    cartEmptyMsg.classList.add('hidden');
    
    let total = 0;
    cartItemsList.innerHTML = state.cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${item.price.toLocaleString('ru-RU')} ₽</div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="changeQty(${item.id}, -1)" aria-label="Уменьшить количество">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQty(${item.id}, 1)" aria-label="Увеличить количество">+</button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">Удалить</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    cartTotalPrice.textContent = total.toLocaleString('ru-RU') + ' ₽';
}

window.changeQty = function(productId, delta) {
    const item = state.cart.find(i => i.id === productId);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
        state.cart = state.cart.filter(i => i.id !== productId);
    }
    saveToLocalStorage();
    updateCounters();
    renderCart();
};

window.removeFromCart = function(productId) {
    state.cart = state.cart.filter(i => i.id !== productId);
    saveToLocalStorage();
    updateCounters();
    renderCart();
};

/* Избранное */
window.toggleWishlist = function(productId) {
    const idx = state.wishlist.indexOf(productId);
    if (idx > -1) {
        state.wishlist.splice(idx, 1);
    } else {
        state.wishlist.push(productId);
    }
    saveToLocalStorage();
    updateCounters();
    renderProducts();
    if (wishlistModal && wishlistModal.classList.contains('open')) {
        renderWishlist();
    }
};

function renderWishlist() {
    if (!wishlistItemsList || !wishlistEmptyMsg) return;
    if (state.wishlist.length === 0) {
        wishlistItemsList.innerHTML = '';
        wishlistEmptyMsg.classList.remove('hidden');
        return;
    }
    wishlistEmptyMsg.classList.add('hidden');

    const wishProducts = productsData.filter(p => state.wishlist.includes(p.id));
    wishlistItemsList.innerHTML = wishProducts.map(product => `
        <div class="cart-item">
            <img src="${product.image}" alt="${product.title}">
            <div class="cart-item-details">
                <div class="cart-item-title">${product.title}</div>
                <div class="cart-item-price">${product.price.toLocaleString('ru-RU')} ₽</div>
                <div class="cart-item-controls">
                    <button class="buy-btn" style="padding: 4px 10px; font-size:0.8rem;" onclick="addToCart(${product.id}); toggleWishlist(${product.id});">В корзину</button>
                    <button class="remove-item" onclick="toggleWishlist(${product.id});">Убрать</button>
                </div>
            </div>
        </div>
    `).join('');
}

/* Счетчики и локальное хранилище */
function updateCounters() {
    if (cartCount && wishlistCount) {
        const totalCartItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalCartItems;
        wishlistCount.textContent = state.wishlist.length;
    }
}

function saveToLocalStorage() {
    localStorage.setItem('novastore_cart', JSON.stringify(state.cart));
    localStorage.setItem('novastore_wishlist', JSON.stringify(state.wishlist));
}

function loadFromLocalStorage() {
    const savedCart = localStorage.getItem('novastore_cart');
    const savedWishlist = localStorage.getItem('novastore_wishlist');
    if (savedCart) {
        try { state.cart = JSON.parse(savedCart); } catch(e) {}
    }
    if (savedWishlist) {
        try { state.wishlist = JSON.parse(savedWishlist); } catch(e) {}
    }
}

/* Всплывающее уведомление */
function showNotification(text) {
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = text;
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, var(--primary), var(--accent));
        color: white;
        padding: 12px 24px;
        border-radius: var(--radius-sm);
        box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        z-index: 3000;
        font-weight: 600;
        transform: translateY(100px);
        opacity: 0;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.transform = 'translateY(0)';
        toast.style.opacity = '1';
    }, 10);

    setTimeout(() => {
        toast.style.transform = 'translateY(100px)';
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}