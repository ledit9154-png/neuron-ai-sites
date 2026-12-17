/* База данных продуктов маркетплейса */
const products = [
    {
        id: 1,
        title: "Cyber RTX 5090 Quantum",
        category: "gpu",
        price: 189990,
        oldPrice: 210000,
        rating: 4.9,
        badge: "Хит",
        image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80",
        desc: "Флагманская видеокарта с поддержкой нейро-рендеринга и квантовой трассировки лучей."
    },
    {
        id: 2,
        title: "Acoustic Neural Hifi-X",
        category: "audio",
        price: 45990,
        oldPrice: 52000,
        rating: 4.8,
        badge: "Sale",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
        desc: "Беспроводные наушники с активным подавлением шума и пространственным аудио."
    },
    {
        id: 3,
        title: "CyberDeck Mechanical V3",
        category: "neural",
        price: 24990,
        oldPrice: null,
        rating: 4.7,
        badge: "Новинка",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80",
        desc: "Кастомная клавиатура с тактильными магнитно-оптимальными свитчами и RGB подсветкой."
    },
    {
        id: 4,
        title: "Neural Watch Chronos",
        category: "wearables",
        price: 32990,
        oldPrice: 38990,
        rating: 4.6,
        badge: "Sale",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
        desc: "Умные часы с биометрическим сканером и голографическим циферблатом."
    },
    {
        id: 5,
        title: "Quantum Core i9-15900K",
        category: "gpu",
        price: 68990,
        oldPrice: null,
        rating: 4.9,
        badge: "Top",
        image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=600&q=80",
        desc: "Процессор для экстремального гейминга и нейросетевых вычислений."
    },
    {
        id: 6,
        title: "Matrix Audio DAC Pro",
        category: "audio",
        price: 54990,
        oldPrice: 61000,
        rating: 4.8,
        badge: "Hi-Res",
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80",
        desc: "Студийный цифро-аналоговый преобразователь с ламповым каскадом."
    },
    {
        id: 7,
        title: "Holoscreen Retina 32",
        category: "neural",
        price: 89990,
        oldPrice: 99990,
        rating: 4.7,
        badge: "Sale",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80",
        desc: "Изогнутый OLED монитор 240Hz с поддержкой HDR1000 и квантовых точек."
    },
    {
        id: 8,
        title: "CyberRing Bio-Tracker",
        category: "wearables",
        price: 18990,
        oldPrice: null,
        rating: 4.5,
        badge: "Новинка",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80",
        desc: "Кольцо для непрерывного мониторинга энергии организма и сна."
    }
];

// Состояние приложения
let cart = JSON.parse(localStorage.getItem('neogrid_cart')) || [];
let favorites = JSON.parse(localStorage.getItem('neogrid_favorites')) || [];
let currentCategory = 'all';
let currentSort = 'popular';
let searchQuery = '';

// DOM элементы
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const searchDropdown = document.getElementById('searchDropdown');
const categoriesGrid = document.getElementById('categoriesGrid');
const sortSelect = document.getElementById('sortSelect');
const emptyState = document.getElementById('emptyState');
const resetFilterBtn = document.getElementById('resetFilterBtn');

const cartBtn = document.getElementById('cartBtn');
const cartBadge = document.getElementById('cartBadge');
const cartModal = document.getElementById('cartModal');
const closeCartModal = document.getElementById('closeCartModal');
const cartModalBody = document.getElementById('cartModalBody');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');

const favoritesBtn = document.getElementById('favoritesBtn');
const favoritesBadge = document.getElementById('favoritesBadge');
const favoritesModal = document.getElementById('favoritesModal');
const closeFavoritesModal = document.getElementById('closeFavoritesModal');
const favoritesModalBody = document.getElementById('favoritesModalBody');

const burgerBtn = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
const toast = document.getElementById('toast');

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateBadges();
    initEventListeners();
    startSaleTimer();
});

// Слушатели событий
function initEventListeners() {
    // Поиск
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim().toLowerCase();
        renderSearchDropdown();
        renderProducts();
    });

    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchDropdown.contains(e.target)) {
            searchDropdown.classList.remove('active');
        }
    });

    // Категории
    categoriesGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('.cat-btn');
        if (!btn) return;
        
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        currentCategory = btn.dataset.category;
        renderProducts();
    });

    // Сортировка
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });

    // Сброс фильтров
    resetFilterBtn.addEventListener('click', () => {
        searchQuery = '';
        searchInput.value = '';
        currentCategory = 'all';
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        document.querySelector('.cat-btn[data-category="all"]').classList.add('active');
        renderProducts();
    });

    // Мобильное меню
    burgerBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });

    // Модальные окна корзины
    cartBtn.addEventListener('click', () => {
        openCartModal();
    });

    closeCartModal.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });

    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) cartModal.classList.remove('active');
    });

    // Модальные окна избранного
    favoritesBtn.addEventListener('click', () => {
        openFavoritesModal();
    });

    closeFavoritesModal.addEventListener('click', () => {
        favoritesModal.classList.remove('active');
    });

    favoritesModal.addEventListener('click', (e) => {
        if (e.target === favoritesModal) favoritesModal.classList.remove('active');
    });

    // Оформление заказа
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        showToast('Заказ успешно оформлен! Ожидайте квантовой доставки.');
        cart = [];
        saveData();
        updateBadges();
        cartModal.classList.remove('active');
    });

    // Рассылка
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterInput = document.getElementById('newsletterInput');
    const newsletterMsg = document.getElementById('newsletterMsg');
    
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (newsletterInput.value) {
            newsletterMsg.textContent = 'Спасибо! Вы подписаны на кибер-рассылку.';
            newsletterInput.value = '';
            setTimeout(() => {
                newsletterMsg.textContent = '';
            }, 4000);
        }
    });
}

// Фильтрация и рендеринг товаров
function renderProducts() {
    let filtered = products.filter(item => {
        const matchesCat = currentCategory === 'all' || item.category === currentCategory;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery) || item.desc.toLowerCase().includes(searchQuery);
        return matchesCat && matchesSearch;
    });

    // Сортировка
    filtered.sort((a, b) => {
        if (currentSort === 'cheap') return a.price - b.price;
        if (currentSort === 'expensive') return b.price - a.price;
        if (currentSort === 'rating') return b.rating - a.rating;
        return 0; // popular
    });

    if (filtered.length === 0) {
        productsGrid.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';

    productsGrid.innerHTML = filtered.map(item => {
        const isFav = favorites.includes(item.id);
        return `
            <div class="product-card">
                <div class="product-image-wrap">
                    <span class="product-badge">${item.badge}</span>
                    <button class="favorite-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite(${item.id})" aria-label="В избранное">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                    </button>
                    <img src="${item.image}" alt="${item.title}" class="product-img" loading="lazy">
                </div>
                <div class="product-content">
                    <span class="product-category">${getCategoryName(item.category)}</span>
                    <h3 class="product-title">${item.title}</h3>
                    <div class="product-footer">
                        <span class="product-price">${item.price.toLocaleString()} ₽</span>
                        <button class="btn btn-primary btn-sm" onclick="addToCart(${item.id})">Купить</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Живой поиск в выпадающем списке
function renderSearchDropdown() {
    if (!searchQuery) {
        searchDropdown.classList.remove('active');
        return;
    }

    const matches = products.filter(item => item.title.toLowerCase().includes(searchQuery)).slice(0, 5);
    
    if (matches.length === 0) {
        searchDropdown.classList.remove('active');
        return;
    }

    searchDropdown.innerHTML = matches.map(item => `
        <div class="search-item" onclick="selectSearchItem(${item.id})">
            <img src="${item.image}" alt="${item.title}">
            <div>
                <div style="font-weight:600; font-size:0.9rem;">${item.title}</div>
                <div style="color:var(--primary-neon); font-size:0.8rem;">${item.price.toLocaleString()} ₽</div>
            </div>
        </div>
    `).join('');
    
    searchDropdown.classList.add('active');
}

function selectSearchItem(id) {
    const item = products.find(p => p.id === id);
    if (item) {
        searchQuery = '';
        searchInput.value = item.title;
        searchDropdown.classList.remove('active');
        renderProducts();
    }
}

function getCategoryName(cat) {
    const map = {
        'gpu': 'Видеокарты',
        'audio': 'Аудиофилия',
        'neural': 'Neural Gadgets',
        'wearables': 'Wearables'
    };
    return map[cat] || cat;
}

// Управление корзиной
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveData();
    updateBadges();
    showToast(`Товар "${product.title}" добавлен в корзину`);
}

function quickAdd(title, price, image) {
    const existing = cart.find(item => item.title === title);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: 999, title, price, image, qty: 1 });
    }
    saveData();
    updateBadges();
    showToast(`Товар "${title}" добавлен в корзину`);
}

function updateCartQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(c => c.id !== id);
    }
    saveData();
    updateBadges();
    renderCartModal();
}

function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    saveData();
    updateBadges();
    renderCartModal();
}

function openCartModal() {
    renderCartModal();
    cartModal.classList.add('active');
}

function renderCartModal() {
    if (cart.length === 0) {
        cartModalBody.innerHTML = '<p style="color:var(--muted); text-align:center; padding: 40px 0;">Ваша корзина пуста</p>';
        cartTotalPrice.textContent = '0 ₽';
        return;
    }

    let total = 0;
    cartModalBody.innerHTML = cart.map(item => {
        total += item.price * item.qty;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">&times;</button>
                </div>
            </div>
        `;
    }).join('');

    cartTotalPrice.textContent = total.toLocaleString() + ' ₽';
}

// Избранное
function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(favId => favId !== id);
        showToast('Товар удален из избранного');
    } else {
        favorites.push(id);
        showToast('Товар добавлен в избранное');
    }
    saveData();
    updateBadges();
    renderProducts();
}

function openFavoritesModal() {
    const favProducts = products.filter(p => favorites.includes(p.id));
    
    if (favProducts.length === 0) {
        favoritesModalBody.innerHTML = '<p style="color:var(--muted); text-align:center; padding: 40px 0;">Список избранного пуст</p>';
    } else {
        favoritesModalBody.innerHTML = favProducts.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
                </div>
                <button class="btn btn-primary btn-sm" onclick="addToCart(${item.id}); favoritesModal.classList.remove('active');">В корзину</button>
            </div>
        `).join('');
    }
    favoritesModal.classList.add('active');
}

// Сохранение и бейджи
function saveData() {
    localStorage.setItem('neogrid_cart', JSON.stringify(cart));
    localStorage.setItem('neogrid_favorites', JSON.stringify(favorites));
}

function updateBadges() {
    const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartBadge.textContent = totalCartItems;
    favoritesBadge.textContent = favorites.length;
}

// Уведомления Toast
function showToast(text) {
    toast.textContent = text;
    toast.classList.add('active');
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// Таймер распродажи
function startSaleTimer() {
    let hoursElem = document.getElementById('hours');
    let minutesElem = document.getElementById('minutes');
    let secondsElem = document.getElementById('seconds');
    
    if (!hoursElem) return;

    let totalSecs = 18 * 3600 + 42 * 60 + 59;

    setInterval(() => {
        if (totalSecs > 0) totalSecs--;
        
        let h = Math.floor(totalSecs / 3600);
        let m = Math.floor((totalSecs % 3600) / 60);
        let s = totalSecs % 60;

        hoursElem.textContent = String(h).padStart(2, '0');
        minutesElem.textContent = String(m).padStart(2, '0');
        secondsElem.textContent = String(s).padStart(2, '0');
    }, 1000);
}

function filterByCategory(cat) {
    currentCategory = cat;
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    const btn = document.querySelector(`.cat-btn[data-category="${cat}"]`);
    if (btn) btn.classList.add('active');
    renderProducts();
}
