// База данных товаров игровой электроники
const products = [
    {
        id: 1,
        name: 'Игровой ноутбук ROG Titan X17',
        category: 'laptops',
        price: 189990,
        image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80',
        description: 'Флагманский игровой ноутбук с процессором Intel Core i9, видеокартой RTX 4080 и экраном 240Hz для бескомпромиссного киберспорта.'
    },
    {
        id: 2,
        name: 'ПК CyberPower Storm Ultra',
        category: 'pcs',
        price: 245000,
        image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80',
        description: 'Мощный игровой системный блок в уникальном корпусе с кастомным водяным охлаждением и топовыми комплектующими.'
    },
    {
        id: 3,
        name: 'Механическая клавиатура HyperBeam Pro',
        category: 'keyboards',
        price: 12990,
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
        description: 'Оптико-механические переключатели, настраиваемая RGB-подсветка каждой клавиши и прочный алюминиевый корпус.'
    },
    {
        id: 4,
        name: 'Игровая мышь Neon Viper Wireless',
        category: 'mice',
        price: 7990,
        image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80',
        description: 'Сверхлегкая беспроводная мышь с датчиком 26000 DPI и временем отклика менее 1 мс.'
    },
    {
        id: 5,
        name: 'Монитор UltraCurved 34" 165Hz',
        category: 'monitors',
        price: 54990,
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
        description: 'Изогнутый ультраширокий монитор с разрешением QHD, частотой 165 Гц и поддержкой HDR600.'
    },
    {
        id: 6,
        name: 'Наушники Phantom 7.1 Surround',
        category: 'headsets',
        price: 10490,
        image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
        description: 'Профессиональная гарнитура с объемным звуком 7.1, амбушюрами с эффектом памяти и студийным микрофоном.'
    },
    {
        id: 7,
        name: 'Игровой ноутбук Phantom Stealth 15',
        category: 'laptops',
        price: 134990,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
        description: 'Тонкий и мощный игровой ноутбук с RTX 4070 для киберспортсменов в движении.'
    },
    {
        id: 8,
        name: 'Клавиатура Razer BlackWidow V4',
        category: 'keyboards',
        price: 15990,
        image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80',
        description: 'Эргономичная механическая клавиатура с многофункциональным колесиком управления.'
    }
];

let cart = JSON.parse(localStorage.getItem('gamezone_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('gamezone_wishlist')) || [];

// DOM элементы
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilters = document.getElementById('categoryFilters');
const sortSelect = document.getElementById('sortSelect');

const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItemsList = document.getElementById('cartItemsList');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const cartCount = document.getElementById('cartCount');

const wishlistBtn = document.getElementById('wishlistBtn');
const wishlistModal = document.getElementById('wishlistModal');
const closeWishlist = document.getElementById('closeWishlist');
const wishlistItemsList = document.getElementById('wishlistItemsList');
const wishlistCount = document.getElementById('wishlistCount');

const productModal = document.getElementById('productModal');
const closeProductModal = document.getElementById('closeProductModal');
const productDetailContent = document.getElementById('productDetailContent');

const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckout = document.getElementById('closeCheckout');
const checkoutForm = document.getElementById('checkoutForm');

const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

// Мобильное меню
menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
    });
});

// Рендер каталога
function renderProducts(items) {
    productsGrid.innerHTML = '';
    
    if (items.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">Товары не найдены</p>';
        return;
    }

    items.forEach((product, index) => {
        const isWishlisted = wishlist.some(item => item.id === product.id);
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = `${index * 0.05}s`;
        card.innerHTML = `
            <div class="product-img-wrapper" onclick="openProductModal(${product.id})">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist(${product.id})" title="В избранное" aria-label="В избранное">
                    <i class="fa-${isWishlisted ? 'solid' : 'regular'} fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <span class="product-category">${getCategoryName(product.category)}</span>
                <h3 class="product-title" onclick="openProductModal(${product.id})">${product.name}</h3>
                <div class="product-footer">
                    <span class="product-price">${product.price.toLocaleString()} ₽</span>
                    <button class="btn btn-primary" onclick="addToCart(${product.id})" title="Добавить в корзину" aria-label="Добавить в корзину">
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

function getCategoryName(cat) {
    const names = {
        laptops: 'Ноутбуки',
        pcs: 'Игровые ПК',
        keyboards: 'Клавиатуры',
        mice: 'Мыши',
        monitors: 'Мониторы',
        headsets: 'Наушники'
    };
    return names[cat] || cat;
}

// Фильтрация и поиск
function getFilteredProducts() {
    const activeCategory = document.querySelector('.filter-chip.active').dataset.category;
    const searchQuery = searchInput.value.toLowerCase().trim();
    const sortValue = sortSelect.value;

    let result = products.filter(product => {
        const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery) || product.description.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    if (sortValue === 'price-asc') {
        result.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-desc') {
        result.sort((a, b) => b.price - a.price);
    }

    return result;
}

// Обработчики фильтров
categoryFilters.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-chip')) {
        document.querySelectorAll('.filter-chip').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        renderProducts(getFilteredProducts());
    }
});

searchInput.addEventListener('input', () => {
    renderProducts(getFilteredProducts());
});

sortSelect.addEventListener('change', () => {
    renderProducts(getFilteredProducts());
});

// Корзина
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveAndRefreshCart();
}

function updateQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== productId);
        }
    }
    saveAndRefreshCart();
}

function removeFromCart(productId) {
    cart = cart.filter(i => i.id !== productId);
    saveAndRefreshCart();
}

function saveAndRefreshCart() {
    localStorage.setItem('gamezone_cart', JSON.stringify(cart));
    renderCart();
}

function renderCart() {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartItemsList.innerHTML = '';

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<p style="text-align: center; color: var(--text-muted); padding: 30px;">Ваша корзина пуста</p>';
        cartTotalPrice.textContent = '0 ₽';
        return;
    }

    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="item-details">
                <div class="item-title">${item.name}</div>
                <div class="item-price">${item.price.toLocaleString()} ₽</div>
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Удалить" aria-label="Удалить"><i class="fa-solid fa-trash"></i></button>
        `;
        cartItemsList.appendChild(div);
    });

    cartTotalPrice.textContent = total.toLocaleString() + ' ₽';
}

// Избранное
function toggleWishlist(productId) {
    const index = wishlist.findIndex(item => item.id === productId);
    if (index > -1) {
        wishlist.splice(index, 1);
    } else {
        const product = products.find(p => p.id === productId);
        wishlist.push(product);
    }
    localStorage.setItem('gamezone_wishlist', JSON.stringify(wishlist));
    renderWishlist();
    renderProducts(getFilteredProducts());
}

function renderWishlist() {
    wishlistCount.textContent = wishlist.length;
    wishlistItemsList.innerHTML = '';

    if (wishlist.length === 0) {
        wishlistItemsList.innerHTML = '<p style="text-align: center; color: var(--text-muted); padding: 30px;">В избранном пока ничего нет</p>';
        return;
    }

    wishlist.forEach(item => {
        const div = document.createElement('div');
        div.className = 'wishlist-item';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="item-details">
                <div class="item-title">${item.name}</div>
                <div class="item-price">${item.price.toLocaleString()} ₽</div>
            </div>
            <button class="btn btn-primary" style="padding: 8px 14px; font-size: 0.85rem;" onclick="addToCart(${item.id}); toggleWishlist(${item.id}); closeModal(wishlistModal);">В корзину</button>
            <button class="remove-btn" onclick="toggleWishlist(${item.id})" title="Удалить" aria-label="Удалить"><i class="fa-solid fa-trash"></i></button>
        `;
        wishlistItemsList.appendChild(div);
    });
}

// Подробный просмотр товара
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const isWishlisted = wishlist.some(item => item.id === product.id);

    productDetailContent.innerHTML = `
        <div class="product-detail-img">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-detail-info">
            <span class="product-category">${getCategoryName(product.category)}</span>
            <h2>${product.name}</h2>
            <div class="price">${product.price.toLocaleString()} ₽</div>
            <p>${product.description}</p>
            <div style="display: flex; gap: 12px; align-items: center;">
                <button class="btn btn-primary" onclick="addToCart(${product.id}); closeModal(productModal);">Добавить в корзину</button>
                <button class="icon-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id}); openProductModal(${product.id});" title="В избранное" aria-label="В избранное">
                    <i class="fa-${isWishlisted ? 'solid' : 'regular'} fa-heart"></i>
                </button>
            </div>
        </div>
    `;
    productModal.classList.add('open');
}

function closeModal(modal) {
    modal.classList.remove('open');
}

// События модальных окон
cartBtn.addEventListener('click', () => {
    renderCart();
    cartModal.classList.add('open');
});
closeCart.addEventListener('click', () => closeModal(cartModal));

wishlistBtn.addEventListener('click', () => {
    renderWishlist();
    wishlistModal.classList.add('open');
});
closeWishlist.addEventListener('click', () => closeModal(wishlistModal));

closeProductModal.addEventListener('click', () => closeModal(productModal));
closeCheckout.addEventListener('click', () => closeModal(checkoutModal));

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        closeModal(e.target);
    }
});

// Оформление заказа
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Ваша корзина пуста!');
        return;
    }
    closeModal(cartModal);
    checkoutModal.classList.add('open');
});

checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('customerName').value;
    alert(`Спасибо за заказ, ${name}! Наш менеджер свяжется с вами в ближайшее время для подтверждения доставки.`);
    cart = [];
    saveAndRefreshCart();
    closeModal(checkoutModal);
    checkoutForm.reset();
});

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    renderCart();
    renderWishlist();
});
