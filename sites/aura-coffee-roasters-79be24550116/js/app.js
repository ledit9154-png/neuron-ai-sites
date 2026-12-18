/* === AURA Coffee Roasters Application Logic === */

const products = [
    {
        id: 1,
        name: "Эфиопия Иргачеффе G1",
        category: "beans",
        price: 950,
        weight: "250г",
        desc: "Ноты жасмина, бергамота и спелого персика. Идеально для воронки (V60).",
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop",
        details: "Регион: Сидамо, Обработка: Мытая. Высота произрастания: 1900-2200м. Обжарка: под фильтр."
    },
    {
        id: 2,
        name: "Колумбия Эль Параисо",
        category: "beans",
        price: 1100,
        weight: "250г",
        desc: "Яркий дескриптор: клубника, маракуйя и молочный шоколад. Экспериментальная ферментация.",
        image: "https://images.unsplash.com/photo-1610889556528-9a770e32642f?q=80&w=800&auto=format&fit=crop",
        details: "Ферма: El Paraiso, Колумбия. Обработка: Термошоковая анаэробная. Утонченный фруктовый профиль."
    },
    {
        id: 3,
        name: "Бразилия Серрадо (Эспрессо)",
        category: "beans",
        price: 820,
        weight: "250г",
        desc: "Плотное тело, ноты жареного фундука, какао и карамели. Без кислинки.",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop",
        details: "Регион: Минас-Жерайс. Обработка: Натуральная. Идеально сбалансировано для эспрессо-машины."
    },
    {
        id: 4,
        name: "Кения Ньери AA",
        category: "beans",
        price: 1050,
        weight: "250г",
        desc: "Выраженная черная смородина, томаты черри и цитрусовая кислотность.",
        image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?q=80&w=800&auto=format&fit=crop",
        details: "Регион: Ньери. Обработка: Мытая. Премиальный африканский лот с мощным вкусовым профилем."
    },
    {
        id: 5,
        name: "Авторский Бачата-Латте",
        category: "espresso",
        price: 420,
        weight: "350 мл",
        desc: "Двойной ристретто на кокосовом молоке с добавлением сиропа бобов тонка.",
        image: "https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=800&auto=format&fit=crop",
        details: "Фирменный напиток нашего шеф-бариста. Подается горячим или со льдом."
    },
    {
        id: 6,
        name: "Классический Флэт Уайт",
        category: "espresso",
        price: 360,
        weight: "200 мл",
        desc: "Двойной порционный эспрессо с шелковистой микропеной молока.",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=800&auto=format&fit=crop",
        details: "Гармоничное сочетание крепости и нежной текстуры."
    },
    {
        id: 7,
        name: "Фильтр-кофе Дня (Batch Brew)",
        category: "filter",
        price: 250,
        weight: "300 мл",
        desc: "Чистый и объемный вкус свежесваренного американского спешелти кофе.",
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=800&auto=format&fit=crop",
        details: "Сорт недели меняется каждый понедельник. Уточняйте у бариста."
    },
    {
        id: 8,
        name: "Миндальный круассан",
        category: "desserts",
        price: 310,
        weight: "120г",
        desc: "Французская выпечка с франжипаном и миндальными лепестками, выпекаем трижды в день.",
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop",
        details: "Свежеиспеченный хрустящий круассан с нежной миндальной начинкой."
    }
];

// Состояние корзины и избранного
let cart = JSON.parse(localStorage.getItem('aura_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('aura_wishlist')) || [];

// DOM элементы
const productsGrid = document.getElementById('productsGrid');
const categoryTabs = document.getElementById('categoryTabs');
const catalogSearchInput = document.getElementById('catalogSearchInput');
const emptyState = document.getElementById('emptyState');

const cartTrigger = document.getElementById('cartTrigger');
const wishlistTrigger = document.getElementById('wishlistTrigger');
const cartCount = document.getElementById('cartCount');
const wishlistCount = document.getElementById('wishlistCount');

const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItemsList = document.getElementById('cartItemsList');
const cartEmptyMsg = document.getElementById('cartEmptyMsg');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');

const wishlistModal = document.getElementById('wishlistModal');
const closeWishlist = document.getElementById('closeWishlist');
const wishlistItemsList = document.getElementById('wishlistItemsList');
const wishlistEmptyMsg = document.getElementById('wishlistEmptyMsg');

const productModal = document.getElementById('productModal');
const closeProductModal = document.getElementById('closeProductModal');
const productDetailContent = document.getElementById('productDetailContent');

const mobileToggle = document.getElementById('mobileToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
const closeDrawer = document.getElementById('closeDrawer');

const toastNotification = document.getElementById('toastNotification');
const toastText = document.getElementById('toastText');

const newsletterForm = document.getElementById('newsletterForm');
const newsletterSuccess = document.getElementById('newsletterSuccess');

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    updateCounters();
    initEventListeners();
    initAnimations();
});

// Рендеринг карточек продуктов
function renderProducts(items) {
    if (items.length === 0) {
        productsGrid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }
    emptyState.classList.add('hidden');

    productsGrid.innerHTML = items.map(product => {
        const isWishlisted = wishlist.some(item => item.id === product.id);
        return `
            <div class="product-card" data-id="${product.id}">
                <div class="product-image-wrap">
                    <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">
                    <button class="wishlist-toggle ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})" aria-label="В избранное">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                    </button>
                </div>
                <div class="product-info">
                    <span class="product-category">${getCategoryName(product.category)} • ${product.weight}</span>
                    <h3 class="product-title" style="cursor:pointer;" onclick="openProductDetail(${product.id})">${product.name}</h3>
                    <p class="product-desc">${product.desc}</p>
                    <div class="product-footer">
                        <span class="product-price">${product.price} ₽</span>
                        <button class="add-to-cart-btn" onclick="addToCart(${product.id})">В корзину</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function getCategoryName(cat) {
    const map = {
        'beans': 'Зерно',
        'espresso': 'Эспрессо-бар',
        'filter': 'Фильтр',
        'desserts': 'Десерты'
    };
    return map[cat] || cat;
}

// Фильтрация и поиск
let currentCategory = 'all';
let searchQuery = '';

function filterProducts() {
    let filtered = products;
    if (currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === currentCategory);
    }
    if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
    }
    renderProducts(filtered);
}

// Обработчики событий
function initEventListeners() {
    // Вкладки категорий
    categoryTabs.addEventListener('click', (e) => {
        if (e.target.classList.contains('tab-btn')) {
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.getAttribute('data-category');
            filterProducts();
        }
    });

    // Поиск
    catalogSearchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        filterProducts();
    });

    // Мобильное меню
    mobileToggle.addEventListener('click', () => mobileDrawer.classList.add('open'));
    closeDrawer.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    });

    // Модальные окна корзины
    cartTrigger.addEventListener('click', openCartModal);
    closeCart.addEventListener('click', () => cartModal.classList.remove('open'));
    cartModal.addEventListener('click', (e) => { if (e.target === cartModal) cartModal.classList.remove('open'); });

    // Модальные окна избранного
    wishlistTrigger.addEventListener('click', openWishlistModal);
    closeWishlist.addEventListener('click', () => wishlistModal.classList.remove('open'));
    wishlistModal.addEventListener('click', (e) => { if (e.target === wishlistModal) wishlistModal.classList.remove('open'); });

    // Модалка деталей продукта
    closeProductModal.addEventListener('click', () => productModal.classList.remove('open'));
    productModal.addEventListener('click', (e) => { if (e.target === productModal) productModal.classList.remove('open'); });

    // Оформление заказа
    checkoutBtn.addEventListener('click', () => {
        showToast('Заказ успешно оформлен! Ожидайте SMS с подтверждением.');
        cart = [];
        saveAndSync();
        cartModal.classList.remove('open');
    });

    // Подписка
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        newsletterSuccess.classList.remove('hidden');
        newsletterForm.reset();
        setTimeout(() => newsletterSuccess.classList.add('hidden'), 5000);
    });

    // Закрытие модальных окон по Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            cartModal.classList.remove('open');
            wishlistModal.classList.remove('open');
            productModal.classList.remove('open');
            mobileDrawer.classList.remove('open');
        }
    });
}

// Корзина логика
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    saveAndSync();
    showToast(`Товар "${product.name}" добавлен в корзину`);
}

function updateCartQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            cart = cart.filter(i => i.id !== productId);
        }
    }
    saveAndSync();
    renderCartItems();
}

function saveAndSync() {
    localStorage.setItem('aura_cart', JSON.stringify(cart));
    localStorage.setItem('aura_wishlist', JSON.stringify(wishlist));
    updateCounters();
    filterProducts();
}

function updateCounters() {
    const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalCartItems;
    wishlistCount.textContent = wishlist.length;
}

function openCartModal() {
    renderCartItems();
    cartModal.classList.add('open');
}

function renderCartItems() {
    if (cart.length === 0) {
        cartItemsList.innerHTML = '';
        cartEmptyMsg.classList.remove('hidden');
        checkoutBtn.disabled = true;
        cartTotalPrice.textContent = '0 ₽';
        return;
    }
    cartEmptyMsg.classList.add('hidden');
    checkoutBtn.disabled = false;

    let total = 0;
    cartItemsList.innerHTML = cart.map(item => {
        total += item.price * item.qty;
        return `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span>${item.price} ₽ × ${item.qty} = <strong>${item.price * item.qty} ₽</strong></span>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)" aria-label="Уменьшить количество">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)" aria-label="Увеличить количество">+</button>
                </div>
            </div>
        `;
    }).join('');
    cartTotalPrice.textContent = `${total} ₽`;
}

// Избранное логика
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    const index = wishlist.findIndex(item => item.id === productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast(`Товар удален из избранного`);
    } else {
        wishlist.push(product);
        showToast(`Товар добавлен в избранное`);
    }
    saveAndSync();
    if (wishlistModal.classList.contains('open')) {
        renderWishlistItems();
    }
}

function openWishlistModal() {
    renderWishlistItems();
    wishlistModal.classList.add('open');
}

function renderWishlistItems() {
    if (wishlist.length === 0) {
        wishlistItemsList.innerHTML = '';
        wishlistEmptyMsg.classList.remove('hidden');
        return;
    }
    wishlistEmptyMsg.classList.add('hidden');

    wishlistItemsList.innerHTML = wishlist.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <span>${item.price} ₽ (${item.weight})</span>
            </div>
            <button class="add-to-cart-btn" onclick="addToCart(${item.id}); toggleWishlist(${item.id});">В корзину</button>
        </div>
    `).join('');
}

// Детали товара
function openProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    productDetailContent.innerHTML = `
        <div class="product-detail-layout">
            <img src="${product.image}" alt="${product.name}" class="product-detail-img">
            <div class="product-detail-info">
                <span class="product-category">${getCategoryName(product.category)} • Фасовка: ${product.weight}</span>
                <h3>${product.name}</h3>
                <p>${product.desc}</p>
                <p><strong>Детали:</strong> ${product.details}</p>
                <div class="product-detail-price">${product.price} ₽</div>
                <button class="btn btn-primary" onclick="addToCart(${product.id}); productModal.classList.remove('open');">Добавить в корзину</button>
            </div>
        </div>
    `;
    productModal.classList.add('open');
}

// Тост уведомление
function showToast(text) {
    toastText.textContent = text;
    toastNotification.classList.add('show');
    setTimeout(() => {
        toastNotification.classList.remove('show');
    }, 3000);
}

// Простые анимации GSAP при загрузке
function initAnimations() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.from('.hero-title', { opacity: 0, y: 30, duration: 1, ease: 'power3.out' });
    gsap.from('.hero-subtitle', { opacity: 0, y: 30, duration: 1, delay: 0.2, ease: 'power3.out' });
    gsap.from('.hero-buttons', { opacity: 0, y: 20, duration: 1, delay: 0.4, ease: 'power3.out' });
    gsap.from('.hero-img', { opacity: 0, scale: 0.95, duration: 1.2, delay: 0.3, ease: 'power3.out' });
}
