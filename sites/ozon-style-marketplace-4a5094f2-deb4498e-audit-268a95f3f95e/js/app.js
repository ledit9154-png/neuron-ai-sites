let cart = [];
let favorites = [];
let currentCategory = 'all';
let currentSearch = '';
let currentSort = 'popular';
let priceMinFilter = 0;
let priceMaxFilter = Infinity;
let discountOnlyFilter = false;

document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    renderProducts();
    setupEventListeners();
});

function setupEventListeners() {
    // Категории
    document.querySelectorAll('.subnav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            document.querySelectorAll('.subnav-link').forEach(l => l.classList.remove('active'));
            e.currentTarget.classList.add('active');
            currentCategory = e.currentTarget.getAttribute('data-category');
            renderProducts();
        });
    });

    // Кнопка Каталог открывает скролл к каталогу
    const catalogBtn = document.getElementById('catalogBtn');
    if (catalogBtn) {
        catalogBtn.addEventListener('click', () => {
            const catalogSection = document.getElementById('catalog');
            if (catalogSection) {
                catalogSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Профиль и Избранное кнопки
    const profileBtn = document.getElementById('profileBtn');
    if (profileBtn) {
        profileBtn.addEventListener('click', () => {
            alert('Раздел личного кабинета находится в разработке.');
        });
    }

    const favoritesBtn = document.getElementById('favoritesBtn');
    if (favoritesBtn) {
        favoritesBtn.addEventListener('click', () => {
            alert('Список избранного пуст.');
        });
    }

    // Поиск
    const searchInput = document.getElementById('searchInput');
    const searchSubmit = document.getElementById('searchSubmit');

    const handleSearch = () => {
        currentSearch = searchInput.value.trim().toLowerCase();
        renderProducts();
    };

    if (searchInput) searchInput.addEventListener('input', handleSearch);
    if (searchSubmit) searchSubmit.addEventListener('click', handleSearch);

    // Сортировка
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderProducts();
        });
    }

    // Фильтры
    const priceMin = document.getElementById('priceMin');
    const priceMax = document.getElementById('priceMax');
    const discountOnly = document.getElementById('discountOnly');
    const resetFiltersBtn = document.getElementById('resetFilters');

    if (priceMin) {
        priceMin.addEventListener('input', (e) => {
            priceMinFilter = Number(e.target.value) || 0;
            renderProducts();
        });
    }

    if (priceMax) {
        priceMax.addEventListener('input', (e) => {
            priceMaxFilter = Number(e.target.value) || Infinity;
            renderProducts();
        });
    }

    if (discountOnly) {
        discountOnly.addEventListener('change', (e) => {
            discountOnlyFilter = e.target.checked;
            renderProducts();
        });
    }

    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
            if (priceMin) priceMin.value = '';
            if (priceMax) priceMax.value = '';
            if (discountOnly) discountOnly.checked = false;
            if (searchInput) searchInput.value = '';
            priceMinFilter = 0;
            priceMaxFilter = Infinity;
            discountOnlyFilter = false;
            currentSearch = '';
            currentCategory = 'all';
            document.querySelectorAll('.subnav-link').forEach(l => l.classList.remove('active'));
            const allLink = document.querySelector('.subnav-link[data-category="all"]');
            if (allLink) allLink.classList.add('active');
            renderProducts();
        });
    }

    // Корзина открытие/закрытие
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartTrigger = document.getElementById('cartTrigger');
    const closeCart = document.getElementById('closeCart');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (cartTrigger) {
        cartTrigger.addEventListener('click', () => {
            if (cartDrawer) cartDrawer.classList.add('active');
            if (cartOverlay) cartOverlay.classList.add('active');
        });
    }

    if (closeCart) {
        closeCart.addEventListener('click', () => {
            if (cartDrawer) cartDrawer.classList.remove('active');
            if (cartOverlay) cartOverlay.classList.remove('active');
        });
    }

    if (cartOverlay) {
        cartOverlay.addEventListener('click', () => {
            if (cartDrawer) cartDrawer.classList.remove('active');
            if (cartOverlay) cartOverlay.classList.remove('active');
        });
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Корзина пуста');
                return;
            }
            alert('Заказ успешно оформлен! Спасибо за покупку в Ozon.');
            cart = [];
            updateCartUI();
            if (cartDrawer) cartDrawer.classList.remove('active');
            if (cartOverlay) cartOverlay.classList.remove('active');
        });
    }
}

function getFilteredProducts() {
    return productsData.filter(item => {
        if (currentCategory !== 'all' && item.category !== currentCategory) return false;
        if (currentSearch && !item.title.toLowerCase().includes(currentSearch)) return false;
        if (item.price < priceMinFilter || item.price > priceMaxFilter) return false;
        if (discountOnlyFilter && !item.discount) return false;
        return true;
    }).sort((a, b) => {
        if (currentSort === 'cheap') return a.price - b.price;
        if (currentSort === 'expensive') return b.price - a.price;
        if (currentSort === 'rating') return b.rating - a.rating;
        return 0; // popular
    });
}

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    const filtered = getFilteredProducts();

    if (filtered.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--ozon-gray);">Товары не найдены</p>';
        return;
    }

    grid.innerHTML = filtered.map(product => `
        <div class="product-card" data-id="${product.id}">
            <img src="${product.image}" alt="${product.title}" class="product-image" loading="lazy">
            <div class="product-price-block">
                <span class="product-price">${product.price.toLocaleString()} ₽</span>
                ${product.oldPrice ? `<span class="product-old-price">${product.oldPrice.toLocaleString()} ₽</span>` : ''}
            </div>
            <div class="product-title">${product.title}</div>
            <div class="product-rating">★ ${product.rating}</div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id}, this)">В корзину</button>
        </div>
    `).join('');

    if (typeof animateProductsGrid === 'function') {
        animateProductsGrid();
    }
}

function addToCart(id, buttonElement) {
    const product = productsData.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();

    if (typeof animateCartAction === 'function') {
        animateCartAction(buttonElement);
    }
}

function updateQuantity(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    updateCartUI();
}

function updateCartUI() {
    const cartBadge = document.getElementById('cartBadge');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartBadge) cartBadge.textContent = totalItems;

    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotalPrice = document.getElementById('cartTotalPrice');

    if (!cartItemsContainer || !cartTotalPrice) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; color: var(--ozon-gray); margin-top: 40px;">Корзина пуста</p>';
        cartTotalPrice.textContent = '0 ₽';
        return;
    }

    let totalPrice = 0;
    cartItemsContainer.innerHTML = cart.map(item => {
        totalPrice += item.price * item.quantity;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${(item.price * item.quantity).toLocaleString()} ₽</div>
                    <div class="cart-item-controls">
                        <button onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    cartTotalPrice.textContent = totalPrice.toLocaleString() + ' ₽';
}