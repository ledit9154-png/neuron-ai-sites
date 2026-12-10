const products = [
    {
        id: 1,
        title: "CyberPhone X Pro 5G",
        category: "smartphones",
        price: 89990,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
        badge: "Хит"
    },
    {
        id: 2,
        title: "NeonBook Ultra 16",
        category: "laptops",
        price: 142990,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
        badge: "Новинка"
    },
    {
        id: 3,
        title: "AudioSphere CyberPods",
        category: "audio",
        price: 18490,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
        badge: "Скидка"
    },
    {
        id: 4,
        title: "Matrix Gaming Headset V2",
        category: "audio",
        price: 12990,
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80",
        badge: "Топ"
    },
    {
        id: 5,
        title: "SmartWatch Quantum Z",
        category: "accessories",
        price: 24990,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
        badge: "Хит"
    },
    {
        id: 6,
        title: "QuantumPad Mechanical K9",
        category: "accessories",
        price: 15990,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80",
        badge: "Новинка"
    },
    {
        id: 7,
        title: "HoloLens Vision Pro",
        category: "smartphones",
        price: 199990,
        image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=600&q=80",
        badge: "Эксклюзив"
    },
    {
        id: 8,
        title: "Neural Soundbar Pulse",
        category: "audio",
        price: 34990,
        image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80",
        badge: "Топ"
    }
];

let cart = [];
let activeCategory = 'all';
let searchQuery = '';

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const searchInput = document.getElementById('search-input');
const categoryFilters = document.getElementById('category-filters');
const emptySearch = document.getElementById('empty-search');

const cartToggleBtn = document.getElementById('cart-toggle-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartOverlay = document.getElementById('cart-overlay');
const cartDrawer = document.getElementById('cart-drawer');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartCount = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');

const burgerBtn = document.getElementById('burger-btn');
const navMenu = document.getElementById('nav-menu');
const toast = document.getElementById('toast');

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupEventListeners();
});

function setupEventListeners() {
    // Поиск
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim().toLowerCase();
        renderProducts();
    });

    // Фильтры категорий
    categoryFilters.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-chip')) {
            document.querySelectorAll('.filter-chip').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            activeCategory = e.target.getAttribute('data-category');
            renderProducts();
        }
    });

    // Открытие/закрытие корзины
    cartToggleBtn.addEventListener('click', toggleCart);
    closeCartBtn.addEventListener('click', toggleCart);
    cartOverlay.addEventListener('click', toggleCart);

    // Мобильное меню
    burgerBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        burgerBtn.classList.toggle('active');
    });

    // Закрытие мобильного меню при клике на ссылку
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            burgerBtn.classList.remove('active');
        });
    });

    // Оформление заказа
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        showToast('Заказ успешно оформлен! Спасибо за покупку.');
        cart = [];
        updateCart();
        toggleCart();
    });
}

function renderProducts() {
    const filtered = products.filter(product => {
        const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
        const matchesSearch = product.title.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        productsGrid.innerHTML = '';
        emptySearch.classList.remove('hidden');
        return;
    }

    emptySearch.classList.add('hidden');

    productsGrid.innerHTML = filtered.map(product => `
        <div class="product-card">
            <span class="product-badge">${product.badge}</span>
            <div class="product-img-wrap">
                <img src="${product.image}" alt="${product.title}" class="product-img" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${getCategoryName(product.category)}</span>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-footer">
                    <span class="product-price">${product.price.toLocaleString('ru-RU')} ₽</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})" aria-label="Добавить в корзину">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function getCategoryName(cat) {
    const names = {
        smartphones: 'Смартфоны',
        laptops: 'Ноутбуки',
        audio: 'Аудио',
        accessories: 'Аксессуары'
    };
    return names[cat] || cat;
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showToast(`Товар "${product.title}" добавлен в корзину`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function changeQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCart();
    }
}

function updateCart() {
    // Обновление счетчика
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalCount;

    // Обновление содержимого корзины
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-cart">Ваша корзина пуста</p>`;
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.title}</h4>
                    <div class="cart-item-price">${(item.price * item.quantity).toLocaleString('ru-RU')} ₽</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                        <span class="cart-item-qty">${item.quantity}</span>
                        <button class="quantity-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})" aria-label="Удалить товар">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </button>
            </div>
        `).join('');
    }

    // Обновление итоговой суммы
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalPrice.textContent = totalPrice.toLocaleString('ru-RU') + ' ₽';
}

function toggleCart() {
    cartDrawer.classList.toggle('active');
    cartOverlay.classList.toggle('active');
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}