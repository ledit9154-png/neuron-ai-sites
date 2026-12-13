const products = [
    {
        id: 1,
        title: "NeuralX VR-Matrix Pro",
        category: "vr",
        price: 89990,
        oldPrice: 119990,
        rating: 4.9,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=800&q=80",
        badge: "discount",
        isNew: true,
        description: "Ультрареалистичный шлем виртуальной реальности с тактильной обратной связью, частотой обновления 144 Гц и бесшовной интеграцией с нейроинтерфейсами."
    },
    {
        id: 2,
        title: "Quantum Drone Skystrike X9",
        category: "drones",
        price: 145000,
        oldPrice: 165000,
        rating: 4.8,
        reviews: 94,
        image: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=800&q=80",
        badge: "discount",
        isNew: false,
        description: "Тактический разведывательный дрон с квантовым шифрованием связи, автономией до 4 часов полёта и камерой 8K HDR с ночным видением."
    },
    {
        id: 3,
        title: "CyberDeck Terminal MK-V",
        category: "cybernetics",
        price: 210000,
        oldPrice: null,
        rating: 5.0,
        reviews: 56,
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
        badge: "new",
        isNew: true,
        description: "Портативная кибер-дека для сетевых инженеров и хоккеистов данных. Встроенный охладитель жидким азотом и квантовый процессор."
    },
    {
        id: 4,
        title: "Neural Interface Chip Link-3",
        category: "neural",
        price: 74990,
        oldPrice: 89990,
        rating: 4.7,
        reviews: 210,
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
        badge: "discount",
        isNew: false,
        description: "Биосовместимый нейрочип третьего поколения для мгновенной синхронизации с облачными базами знаний и киберимплантами."
    },
    {
        id: 5,
        title: "HoloLens CyberVision AR",
        category: "vr",
        price: 115000,
        oldPrice: null,
        rating: 4.6,
        reviews: 82,
        image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=800&q=80",
        badge: "new",
        isNew: true,
        description: "Умные очки дополненной реальности с проецированием голограмм прямо на сетчатку глаза и поддержкой жестов в воздухе."
    },
    {
        id: 6,
        title: "SonicPulse Neon Headphones",
        category: "audio",
        price: 24990,
        oldPrice: 32990,
        rating: 4.9,
        reviews: 340,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
        badge: "discount",
        isNew: false,
        description: "Наушники с активным шумоподавлением на базе ИИ и объемным 360-градусным звуком. RGB подсветка синхронизируется с ритмом музыки."
    },
    {
        id: 7,
        title: "Exoskeleton Leg Support Rig",
        category: "cybernetics",
        price: 320000,
        oldPrice: 350000,
        rating: 4.9,
        reviews: 41,
        image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
        badge: "discount",
        isNew: false,
        description: "Усиливающий силовой экзоскелет нижних конечностей. Снижает нагрузку на суставы на 85% и позволяет переносить тяжелые грузы."
    },
    {
        id: 8,
        title: "Autonomous Recon Drone Nano",
        category: "drones",
        price: 68000,
        oldPrice: null,
        rating: 4.5,
        reviews: 77,
        image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=800&q=80",
        badge: "new",
        isNew: true,
        description: "Миниатюрный нано-дрон размером с ладонь с автопилотом по нейросетям и бесшумными лопастями."
    },
    {
        id: 9,
        title: "Biometric Neural Scanner",
        category: "neural",
        price: 49990,
        oldPrice: 59990,
        rating: 4.7,
        reviews: 112,
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
        badge: "discount",
        isNew: false,
        description: "Высокоточный сканер биометрических параметров мозга и уровня стресса с мгновенным анализом."
    },
    {
        id: 10,
        title: "Cybernetic Smart Watch Apex",
        category: "cybernetics",
        price: 38990,
        oldPrice: null,
        rating: 4.8,
        reviews: 195,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
        badge: "new",
        isNew: true,
        description: "Надежные умные часы в титановом корпусе с проекционным дисплеем и солнечной подзарядкой батареи."
    },
    {
        id: 11,
        title: "Holographic Projector Cube",
        category: "audio",
        price: 55000,
        oldPrice: 65000,
        rating: 4.6,
        reviews: 63,
        image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80",
        badge: "discount",
        isNew: false,
        description: "Настольный голографический проектор с поддержкой объемного звука и трансляцией интерактивных 3D моделей в воздухе."
    },
    {
        id: 12,
        title: "Neural Stream Transceiver",
        category: "neural",
        price: 92000,
        oldPrice: null,
        rating: 4.9,
        reviews: 88,
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
        badge: "new",
        isNew: true,
        description: "Трансивер для беспроводной передачи нейро-потоков и мыслеобразов на высокой скорости с минимальной задержкой."
    }
];

let cart = JSON.parse(localStorage.getItem('novamarket_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('novamarket_wishlist')) || [];
let currentCategory = 'all';
let currentFilter = 'all';
let currentSort = 'default';
let searchQuery = '';

const productsGrid = document.getElementById('productsGrid');
const cartCount = document.getElementById('cartCount');
const wishlistCount = document.getElementById('wishlistCount');
const cartDrawer = document.getElementById('cartDrawer');
const wishlistDrawer = document.getElementById('wishlistDrawer');
const overlay = document.getElementById('overlay');
const cartBtn = document.getElementById('cartBtn');
const wishlistBtn = document.getElementById('wishlistBtn');
const closeCart = document.getElementById('closeCart');
const closeWishlist = document.getElementById('closeWishlist');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const wishlistItemsContainer = document.getElementById('wishlistItemsContainer');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartTotal = document.getElementById('cartTotal');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const categoriesGrid = document.getElementById('categoriesGrid');
const filterTags = document.getElementById('filterTags');
const checkoutBtn = document.getElementById('checkoutBtn');
const toastContainer = document.getElementById('toastContainer');

const productModalOverlay = document.getElementById('productModalOverlay');
const productModalContent = document.getElementById('productModalContent');

function init() {
    renderProducts();
    updateCounters();
    setupEventListeners();
}

function setupEventListeners() {
    cartBtn.addEventListener('click', () => {
        openDrawer(cartDrawer);
        renderCart();
    });
    closeCart.addEventListener('click', () => closeDrawers());

    wishlistBtn.addEventListener('click', () => {
        openDrawer(wishlistDrawer);
        renderWishlist();
    });
    closeWishlist.addEventListener('click', () => closeDrawers());

    overlay.addEventListener('click', () => closeDrawers());

    document.getElementById('profileBtn').addEventListener('click', () => {
        showToast('Авторизация в системе кибер-профиля активна.');
    });

    document.getElementById('heroLearnMore').addEventListener('click', () => {
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderProducts();
    });

    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });

    categoriesGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.category-card');
        if (!card) return;
        selectCategory(card.dataset.category);
    });

    categoriesGrid.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            const card = e.target.closest('.category-card');
            if (!card) return;
            e.preventDefault();
            selectCategory(card.dataset.category);
        }
    });

    filterTags.addEventListener('click', (e) => {
        const tag = e.target.closest('.filter-tag');
        if (!tag) return;

        document.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
        tag.classList.add('active');
        currentFilter = tag.dataset.filter;
        renderProducts();
    });

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Ваша корзина пуста!');
            return;
        }
        showToast('Заказ успешно оформлен! Ожидайте доставку.');
        cart = [];
        saveCart();
        renderCart();
        updateCounters();
        closeDrawers();
    });

    productModalOverlay.addEventListener('click', (e) => {
        if (e.target === productModalOverlay) {
            closeProductModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeDrawers();
            closeProductModal();
        }
    });
}

function selectCategory(categoryKey) {
    document.querySelectorAll('.category-card').forEach(c => {
        if (c.dataset.category === categoryKey) {
            c.classList.add('active');
        } else {
            c.classList.remove('active');
        }
    });
    currentCategory = categoryKey;
    renderProducts();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
}

function setCategoryFilter(categoryKey) {
    selectCategory(categoryKey);
}

function renderProducts() {
    let filtered = products.filter(item => {
        if (currentCategory !== 'all' && item.category !== currentCategory) return false;
        if (currentFilter === 'sale' && !item.oldPrice) return false;
        if (currentFilter === 'new' && !item.isNew) return false;
        if (currentFilter === 'top' && item.rating < 4.8) return false;
        if (searchQuery && !item.title.toLowerCase().includes(searchQuery)) return false;
        return true;
    });

    if (currentSort === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    if (filtered.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 0; color: var(--text-muted);">
                <i class="fa-solid fa-ghost" style="font-size: 48px; margin-bottom: 16px;"></i>
                <p>По вашему запросу ничего не найдено</p>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = filtered.map(item => {
        const isWishlisted = wishlist.some(w => w.id === item.id);
        return `
            <div class="product-card">
                <div class="product-img-wrap" onclick="openProductModal(${item.id})" tabindex="0" role="button" aria-label="Просмотреть товар ${item.title}">
                    <img src="${item.image}" alt="${item.title}" class="product-img" loading="lazy">
                    <div class="product-badges">
                        ${item.oldPrice ? '<span class="badge badge-discount">Скидка</span>' : ''}
                        ${item.isNew ? '<span class="badge badge-new">New</span>' : ''}
                    </div>
                </div>
                <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${item.id})"
                    aria-label="${isWishlisted ? 'Удалить из избранного' : 'В избранное'}" 
                    title="${isWishlisted ? 'Удалить из избранного' : 'В избранное'}">
                    <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                </button>
                <div class="product-info">
                    <div class="product-category">${getCategoryName(item.category)}</div>
                    <h3 class="product-title" onclick="openProductModal(${item.id})" tabindex="0" role="button">${item.title}</h3>
                    <div class="product-rating">
                        <i class="fa-solid fa-star"></i>
                        <span>${item.rating} (${item.reviews})</span>
                    </div>
                    <div class="product-footer">
                        <div class="product-price-wrap">
                            <div class="product-price">${item.price.toLocaleString()} ₽</div>
                            ${item.oldPrice ? `<div class="product-old-price">${item.oldPrice.toLocaleString()} ₽</div>` : ''}
                        </div>
                        <button class="add-to-cart-btn" onclick="addToCart(${item.id})
                            title="Добавить в корзину" aria-label="Добавить в корзину">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function getCategoryName(cat) {
    const names = {
        cybernetics: 'Кибернетика',
        drones: 'Дроны & БПЛА',
        neural: 'Нейросети',
        vr: 'VR / AR',
        audio: 'Акустика'
    };
    return names[cat] || cat;
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCounters();
    showToast(`Товар "${product.title}" добавлен в корзину!`);
}

function updateCartQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }

    saveCart();
    renderCart();
    updateCounters();
}

function removeFromCart(productId) {
    cart = cart.filter(i => i.id !== productId);
    saveCart();
    renderCart();
    updateCounters();
}

function saveCart() {
    localStorage.setItem('novamarket_cart', JSON.stringify(cart));
}

function renderCart() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-bag-shopping"></i>
                <p>Ваша корзина пуста</p>
            </div>
        `;
        cartSubtotal.textContent = '0 ₽';
        cartTotal.textContent = '0 ₽';
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
                <div class="cart-quantity-controls">
                    <button class="qty-btn" onclick="updateCartQuantity(${item.id}, -1)" aria-label="Уменьшить количество">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateCartQuantity(${item.id}, 1)" aria-label="Увеличить количество">+</button>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Удалить товар">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartSubtotal.textContent = total.toLocaleString() + ' ₽';
    cartTotal.textContent = total.toLocaleString() + ' ₽';
}

function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const index = wishlist.findIndex(w => w.id === productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast(`Товар удален из избранного`);
    } else {
        wishlist.push(product);
        showToast(`Товар добавлен в избранное!`);
    }

    saveWishlist();
    updateCounters();
    renderProducts();
    if (wishlistDrawer.classList.contains('active')) {
        renderWishlist();
    }
}

function saveWishlist() {
    localStorage.setItem('novamarket_wishlist', JSON.stringify(wishlist));
}

function renderWishlist() {
    if (wishlist.length === 0) {
        wishlistItemsContainer.innerHTML = `
            <div class="empty-state">
                <i class="fa-regular fa-heart"></i>
                <p>Список избранного пуст</p>
            </div>
        `;
        return;
    }

    wishlistItemsContainer.innerHTML = wishlist.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
            </div>
            <button class="cart-item-remove" onclick="toggleWishlist(${item.id})" aria-label="Удалить из избранного">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        </div>
    `).join('');
}

function updateCounters() {
    const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalCartItems;
    wishlistCount.textContent = wishlist.length;
}

function openDrawer(drawer) {
    overlay.classList.add('active');
    drawer.classList.add('active');
}

function closeDrawers() {
    overlay.classList.remove('active');
    cartDrawer.classList.remove('active');
    wishlistDrawer.classList.remove('active');
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const isWishlisted = wishlist.some(w => w.id === product.id);

    productModalContent.innerHTML = `
        <button class="modal-close" onclick="closeProductModal()" aria-label="Закрыть модальное окно">
            <i class="fa-solid fa-xmark"></i>
        </button>
        <div class="product-detail-grid">
            <div>
                <img src="${product.image}" alt="${product.title}" class="product-detail-img">
            </div>
            <div class="product-detail-info">
                <div class="product-category">${getCategoryName(product.category)}</div>
                <h2>${product.title}</h2>
                <div class="product-rating" style="margin-bottom: 16px;">
                    <i class="fa-solid fa-star"></i>
                    <span>${product.rating} (${product.reviews} отзывов)</span>
                </div>
                <p style="color: var(--text-muted); font-size: 14px; line-height: 1.6; margin-bottom: 24px;">
                    ${product.description}
                </p>
                <div style="display: flex; align-items: center; gap: 20px; margin-bottom: 24px;">
                    <div class="product-price" style="font-size: 26px;">${product.price.toLocaleString()} ₽</div>
                    ${product.oldPrice ? `<div class="product-old-price" style="font-size: 16px;">${product.oldPrice.toLocaleString()} ₽</div>` : ''}
                </div>
                <div style="display: flex; gap: 12px;">
                    <button class="btn btn-primary" style="flex: 1;" onclick="addToCart(${product.id}); closeProductModal();">
                        <i class="fa-solid fa-bag-shopping"></i>
                        <span>Добавить в корзину</span>
                    </button>
                    <button class="action-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id}); openProductModal(${product.id});"
                        title="Избранное" aria-label="Избранное" style="width: 50px; height: 50px;">
                        <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `;

    productModalOverlay.classList.add('active');
}

function closeProductModal() {
    productModalOverlay.classList.remove('active');
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1) reverse forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function openModalMessage(text) {
    showToast(text);
}

function addFeaturedToCart() {
    addToCart(1);
}

document.addEventListener('DOMContentLoaded', init);