/* Velvet & Bean Coffee Shop Application Script */

const products = [
    {
        id: 1,
        name: "Капучино Классик",
        category: "coffee",
        price: 320,
        volume: "300 мл",
        badge: "Хит",
        isVegan: false,
        desc: "Двойной ристретто и бархатистая молочная пена с нежным сбалансированным вкусом.",
        img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Раф Лаванда-Халва",
        category: "author",
        price: 410,
        volume: "340 мл",
        badge: "Новинка",
        isVegan: false,
        desc: "Авторский напиток на сливках с добавлением цветов лаванды и халвичной пасты.",
        img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Бамбл кофе на апельсине",
        category: "author",
        price: 380,
        volume: "400 мл",
        badge: "Лето",
        isVegan: true,
        desc: "Освежающий слоистый коктейль со свежевыжатым апельсиновым соком, карамелью и двойным эспрессо.",
        img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Флэт Уайт",
        category: "coffee",
        price: 350,
        volume: "250 мл",
        badge: "Спешелти",
        isVegan: false,
        desc: "Двойная порция насыщенного эспрессо с микропеной молока для истинных ценителей кофе.",
        img: "https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "Миндальный круассан",
        category: "bakery",
        price: 290,
        volume: "120 г",
        badge: "Свежая выпечка",
        isVegan: false,
        desc: "Хрустящее слоеное тесто с нежным миндальным франжипаном и лепестками миндаля.",
        img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 6,
        name: "Нежные сырники с ягодами",
        category: "breakfast",
        price: 450,
        volume: "250 г",
        badge: "Завтрак",
        isVegan: false,
        desc: "Творожные сырники из фермерского молока подаются со сметаной, свежей малиной и соусом из манго.",
        img: "https://images.unsplash.com/photo-1533089860894-a7c6f0a88666?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 7,
        name: "Матча Латте на кокосовом",
        category: "author",
        price: 390,
        volume: "350 мл",
        badge: "Vegan",
        isVegan: true,
        desc: "Японская церемониальная матча высшего сорта с бархатистым кокосовым молоком.",
        img: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 8,
        name: "Лимонный тарт с меренгой",
        category: "bakery",
        price: 340,
        volume: "140 г",
        badge: "Десерт",
        isVegan: false,
        desc: "Песочная корзиночка с освежающим лимонным курдом и опаленной воздушной меренгой.",
        img: "https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 9,
        name: "Авокадо-тост с яйцом пашот",
        category: "breakfast",
        price: 480,
        volume: "280 г",
        badge: "Хит",
        isVegan: false,
        desc: "Хрустящий злаковый хлеб, гуакамоле из спелого авокадо, яйцо пашот и семена тыквы.",
        img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 10,
        name: "Зерна Коста-Рика Тарразу",
        category: "beans",
        price: 980,
        volume: "250 г",
        badge: "Обжарка",
        isVegan: true,
        desc: "Ноты карамели, красного яблока и фундука. Идеально под эспрессо и гейзерную кофеварку.",
        img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop"
    }
];

// State management
let cart = JSON.parse(localStorage.getItem('vb_cart')) || [];
let favorites = JSON.parse(localStorage.getItem('vb_fav')) || [];
let currentCategory = 'all';
let currentSearch = '';
let currentSort = 'default';

// DOM Elements
const productGrid = document.getElementById('product-grid');
const categoryFilters = document.getElementById('category-filters');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');
const emptyState = document.getElementById('empty-state');
const resetFilterBtn = document.getElementById('reset-filter-btn');

const cartBtn = document.getElementById('cart-btn');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const closeCart = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartBadge = document.getElementById('cart-badge');
const cartCountTitle = document.getElementById('cart-count-title');
const cartTotalPrice = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');

const favoritesBtn = document.getElementById('favorites-btn');
const favDrawer = document.getElementById('fav-drawer');
const favOverlay = document.getElementById('fav-overlay');
const closeFav = document.getElementById('close-fav');
const favItemsContainer = document.getElementById('fav-items-container');
const favBadge = document.getElementById('fav-badge');
const favCountTitle = document.getElementById('fav-count-title');

const mobileToggle = document.getElementById('mobile-toggle');
const nav = document.getElementById('nav');
const header = document.getElementById('header');

const toast = document.getElementById('toast');
const toastMsg = document.getElementById('toast-msg');

const reservationForm = document.getElementById('reservation-form');
const successModal = document.getElementById('success-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const successModalText = document.getElementById('success-modal-text');

const productModal = document.getElementById('product-modal');
const closeProductModal = document.getElementById('close-product-modal');
const prodModalContent = document.getElementById('prod-modal-content');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    updateFavUI();
    initCounters();
    initScrollHeader();
    initEventListeners();
});

// Scroll Header Effect
function initScrollHeader() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Animated Counters (Hero Stats)
function initCounters() {
    const counters = document.querySelectorAll('.stat-num');
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-count'));
        const prefix = counter.getAttribute('data-prefix') || '';
        const suffix = counter.getAttribute('data-suffix') || '';
        const decimals = parseInt(counter.getAttribute('data-decimals')) || 0;
        
        let current = 0;
        const increment = target / 30;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = prefix + current.toFixed(decimals) + suffix;
        }, 40);
    });
}

// Event Listeners Setup
function initEventListeners() {
    // Mobile menu toggle
    mobileToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
    });

    nav.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => nav.classList.remove('active'));
    });

    // Search input
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value.toLowerCase().trim();
        renderProducts();
    });

    // Category filters
    categoryFilters.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            categoryFilters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.getAttribute('data-category');
            renderProducts();
        });
    });

    // Sort select
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });

    resetFilterBtn.addEventListener('click', () => {
        currentCategory = 'all';
        currentSearch = '';
        searchInput.value = '';
        categoryFilters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        categoryFilters.querySelector('[data-category="all"]').classList.add('active');
        renderProducts();
    });

    // Cart Drawer toggles
    cartBtn.addEventListener('click', () => {
        cartDrawer.classList.add('active');
        cartOverlay.classList.add('active');
    });

    closeCart.addEventListener('click', closeCartDrawer);
    cartOverlay.addEventListener('click', closeCartDrawer);

    // Favorites Drawer toggles
    favoritesBtn.addEventListener('click', () => {
        favDrawer.classList.add('active');
        favOverlay.classList.add('active');
    });

    closeFav.addEventListener('click', closeFavDrawer);
    favOverlay.addEventListener('click', closeFavDrawer);

    // Bundle add-to-cart buttons
    document.querySelectorAll('.add-bundle').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = {
                id: btn.getAttribute('data-id'),
                name: btn.getAttribute('data-name'),
                price: parseInt(btn.getAttribute('data-price')),
                img: btn.getAttribute('data-img'),
                volume: '250 г'
            };
            addToCart(item);
        });
    });

    // Subscription button
    const subOrderBtn = document.getElementById('sub-order-btn');
    if (subOrderBtn) {
        subOrderBtn.addEventListener('click', () => {
            const subItem = {
                id: 'sub-coffee',
                name: 'Кофейный абонемент (Подписка 2 недели)',
                price: 1690,
                img: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop',
                volume: 'Абонемент'
            };
            addToCart(subItem);
        });
    }

    // Checkout action
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        showToast('Заказ успешно оформлен! Ожидайте готовности через 15 минут.');
        cart = [];
        saveCart();
        updateCartUI();
        closeCartDrawer();
    });

    // Reservation form
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('res-name').value;
        const guests = document.getElementById('res-guests').value;
        const date = document.getElementById('res-date').value;
        const time = document.getElementById('res-time').value;
        
        successModalText.textContent = `${name}, ваш столик на ${guests} гостей забронирован на ${date} в ${time}. Ждем вас!`;
        successModal.classList.add('active');
        reservationForm.reset();
    });

    closeModalBtn.addEventListener('click', () => {
        successModal.classList.remove('active');
    });

    // Product modal close
    closeProductModal.addEventListener('click', () => {
        productModal.classList.remove('active');
    });

    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) productModal.classList.remove('active');
    });
}

function closeCartDrawer() {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
}

function closeFavDrawer() {
    favDrawer.classList.remove('active');
    favOverlay.classList.remove('active');
}

// Render Menu Products
function renderProducts() {
    let filtered = products.filter(p => {
        const matchCat = currentCategory === 'all' || p.category === currentCategory;
        const matchSearch = p.name.toLowerCase().includes(currentSearch) || p.desc.toLowerCase().includes(currentSearch);
        return matchCat && matchSearch;
    });

    // Sorting
    if (currentSort === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'name') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (filtered.length === 0) {
        productGrid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');
    productGrid.innerHTML = filtered.map(p => {
        const isFav = favorites.some(f => f.id === p.id);
        return `
            <div class="product-card">
                <div class="product-img-wrap" onclick="openProductModal(${p.id})">
                    <span class="product-badge ${p.isVegan ? 'vegan' : ''}">${p.badge}</span>
                    <button class="fav-toggle-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); toggleFavorite(${p.id})" aria-label="В избранное">
                        <svg width="18" height="18" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                    </button>
                    <img src="${p.img}" alt="${p.name}" class="product-img" loading="lazy">
                </div>
                <div class="product-info">
                    <div class="product-meta">
                        <span>${p.volume}</span>
                        <span>${p.category.toUpperCase()}</span>
                    </div>
                    <h3 class="product-title" onclick="openProductModal(${p.id})">${p.name}</h3>
                    <p class="product-desc">${p.desc}</p>
                    <div class="product-footer">
                        <span class="product-price">${p.price} ₽</span>
                        <button class="btn btn-primary btn-sm" onclick="addProductID(${p.id})">В корзину</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Global helper for footer links
window.filterByCategory = function(cat) {
    currentCategory = cat;
    categoryFilters.querySelectorAll('.filter-btn').forEach(b => {
        if (b.getAttribute('data-category') === cat) {
            b.classList.add('active');
        } else {
            b.classList.remove('active');
        }
    });
    renderProducts();
    const menuElem = document.getElementById('menu');
    if (menuElem) menuElem.scrollIntoView({ behavior: 'smooth' });
};

// Cart Management
window.addProductID = function(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    addToCart(product);
};

function addToCart(item) {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    saveCart();
    updateCartUI();
    showToast(`«${item.name}» добавлен в корзину`);
}

function saveCart() {
    localStorage.setItem('vb_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
    const totalPrice = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);

    cartBadge.textContent = totalCount;
    cartCountTitle.textContent = totalCount;
    cartTotalPrice.textContent = totalPrice + ' ₽';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="text-align:center; color: var(--muted-dark); margin-top:40px;">Ваша корзина пока пуста ☕</p>`;
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${item.price} ₽</div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="changeQty('${item.id}', -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
                    <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">Удалить</button>
                </div>
            </div>
        </div>
    `).join('');
}

window.changeQty = function(id, delta) {
    const item = cart.find(i => i.id == id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id != id);
    }
    saveCart();
    updateCartUI();
};

window.removeFromCart = function(id) {
    cart = cart.filter(i => i.id != id);
    saveCart();
    updateCartUI();
};

// Favorites Management
window.toggleFavorite = function(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const index = favorites.findIndex(f => f.id === id);
    if (index > -1) {
        favorites.splice(index, 1);
        showToast(`«${product.name}» удален из избранного`);
    } else {
        favorites.push(product);
        showToast(`«${product.name}» добавлен в избранное ❤️`);
    }

    saveFav();
    updateFavUI();
    renderProducts();
};

function saveFav() {
    localStorage.setItem('vb_fav', JSON.stringify(favorites));
}

function updateFavUI() {
    favBadge.textContent = favorites.length;
    favCountTitle.textContent = favorites.length;

    if (favorites.length === 0) {
        favItemsContainer.innerHTML = `<p style="text-align:center; color: var(--muted-dark); margin-top:40px;">В избранном пока ничего нет</p>`;
        return;
    }

    favItemsContainer.innerHTML = favorites.map(item => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${item.price} ₽</div>
                <button class="cart-item-remove" onclick="toggleFavorite(${item.id})">Удалить</button>
            </div>
        </div>
    `).join('');
}

// Product Detail Modal
window.openProductModal = function(id) {
    const p = products.find(prod => prod.id === id);
    if (!p) return;

    prodModalContent.innerHTML = `
        <div class="prod-modal-grid">
            <img src="${p.img}" alt="${p.name}" class="prod-modal-img">
            <div>
                <span class="product-badge ${p.isVegan ? 'vegan' : ''}" style="position:static; display:inline-block; margin-bottom:12px;">${p.badge}</span>
                <h2>${p.name}</h2>
                <p style="color: var(--muted-dark); margin: 8px 0 16px;">Объем / порция: <strong>${p.volume}</strong></p>
                <p style="font-size: 15px; margin-bottom: 24px;">${p.desc}</p>
                <div style="display:flex; align-items:center; justify-content:space-between;">
                    <span style="font-size: 24px; font-weight:700; font-family:'Playfair Display',serif;">${p.price} ₽</span>
                    <button class="btn btn-primary" onclick="addProductID(${p.id}); productModal.classList.remove('active');">В корзину</button>
                </div>
            </div>
        </div>
    `;
    screenReaderAnnounce(p.name);
    productModal.classList.add('active');
};

function screenReaderAnnounce(text) {
    // Accessible support announcement helper if needed
}

// Toast Notification helper
function showToast(msg) {
    toastMsg.textContent = msg;
    toast.classList.add('active');
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}
