/* NovaTech E-Commerce Application Script */

const productsData = [
    {
        id: 1,
        title: "Смартфон NovaTech Quantum X Pro",
        category: "smartphones",
        price: 89990,
        oldPrice: 99990,
        rating: 4.9,
        reviewsCount: 128,
        badge: "Хит",
        badgeClass: "",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
        description: "Флагманский смартфон с 6.8-дюймовым AMOLED экраном 120 Гц, процессором Quantum M3, тройной камерой 200 МП и аккумулятором 5000 мАч с поддержкой быстрой зарядки 120Вт."
    },
    {
        id: 2,
        title: "Ноутбук NovaTech Book Air 14",
        category: "laptops",
        price: 124990,
        oldPrice: 139990,
        rating: 4.8,
        reviewsCount: 94,
        badge: "Sale",
        badgeClass: "sale",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
        description: "Тонкий и легкий ультрабук в цельноалюминиевом корпусе. Оснащен ярким Retina дисплеем 3K, процессором Nova Core i7, 16 ГБ оперативной памяти и быстрым SSD на 1 ТБ."
    },
    {
        id: 3,
        title: "Беспроводные наушники SoundPulse Max",
        category: "audio",
        price: 24990,
        oldPrice: 29990,
        rating: 5.0,
        reviewsCount: 215,
        badge: "Новинка",
        badgeClass: "",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
        description: "Премиальные полноразмерные наушники с активным гибридным шумоподавлением ANC, пространственным звуком и автономностью до 50 часов на одном заряде."
    },
    {
        id: 4,
        title: "Умный хаб NovaTech Home Hub 360",
        category: "smarthome",
        price: 14990,
        oldPrice: 17990,
        rating: 4.7,
        reviewsCount: 76,
        badge: "Sale",
        badgeClass: "sale",
        image: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&w=600&q=80",
        description: "Центр управления умным домом с голосовым ассистентом, встроенным качественным динамиком, поддержкой Zigbee и Matter для подключения сотен датчиков и приборов."
    },
    {
        id: 5,
        title: "Смарт-часы NovaTech Chrono Watch Pro",
        category: "accessories",
        price: 32990,
        oldPrice: 36990,
        rating: 4.9,
        reviewsCount: 142,
        badge: "Хит",
        badgeClass: "",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
        description: "Элегантные титановые смарт-часы с сапфировым стеклом, мониторингом ЭКГ, кислорода в крови, GPS и защитой от воды 5ATM для экстремальных тренировок."
    },
    {
        id: 6,
        title: "Планшет NovaTech Tab Ultra 12.9",
        category: "smartphones",
        price: 76990,
        oldPrice: 84990,
        rating: 4.8,
        reviewsCount: 88,
        badge: "Новинка",
        badgeClass: "",
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80",
        description: "Мощный планшет для творчества и работы с 12.9\" Mini-LED дисплеем 120 Гц, поддержкой стилуса NovaPen Pro и производительным чипсетом Quantum M3."
    },
    {
        id: 7,
        title: "Игровой ноутбук NovaTech Beast 16",
        category: "laptops",
        price: 189990,
        oldPrice: 209990,
        rating: 4.9,
        reviewsCount: 53,
        badge: "Sale",
        badgeClass: "sale",
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80",
        description: "Бескомпромиссная игровая станция с видеокартой RTX 4080, процессором Intel Core i9, экраном QHD+ 240 Гц и эффективной системой жидкостного охлаждения."
    },
    {
        id: 8,
        title: "Беспроводная колонка BassPulse Go",
        category: "audio",
        price: 11990,
        oldPrice: 14990,
        rating: 4.6,
        reviewsCount: 110,
        badge: "Хит",
        badgeClass: "",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80",
        description: "Компактная водонепроницаемая колонка с мощным басом, подсветкой в ритм музыки и автономностью до 24 часов воспроизведения."
    }
];

// Application State
let cart = JSON.parse(localStorage.getItem('novatech_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('novatech_wishlist')) || [];
let currentFilter = 'all';
let currentSearchQuery = '';
let currentSort = 'default';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const emptyState = document.getElementById('emptyState');
const searchToggleBtn = document.getElementById('searchToggleBtn');
const searchBarContainer = document.getElementById('searchBarContainer');
const searchCloseBtn = document.getElementById('searchCloseBtn');
const searchInput = document.getElementById('searchInput');
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileCloseBtn = document.getElementById('mobileCloseBtn');

const cartBtn = document.getElementById('cartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartCloseBtn = document.getElementById('cartCloseBtn');
const cartBody = document.getElementById('cartBody');
const cartFooter = document.getElementById('cartFooter');
const cartBadge = document.getElementById('cartBadge');
const cartItemCountHeader = document.getElementById('cartItemCountHeader');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');

const wishlistBtn = document.getElementById('wishlistBtn');
const wishlistDrawer = document.getElementById('wishlistDrawer');
const wishlistOverlay = document.getElementById('wishlistOverlay');
const wishlistCloseBtn = document.getElementById('wishlistCloseBtn');
const wishlistBody = document.getElementById('wishlistBody');
const wishlistBadge = document.getElementById('wishlistBadge');
const wishlistItemCountHeader = document.getElementById('wishlistItemCountHeader');

const sortSelect = document.getElementById('sortSelect');
const filterChips = document.querySelectorAll('.chip');
const categoryCards = document.querySelectorAll('.category-card');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');

const productModalOverlay = document.getElementById('productModalOverlay');
const productModal = document.getElementById('productModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalContent = document.getElementById('modalContent');

const successModalOverlay = document.getElementById('successModalOverlay');
const successCloseBtn = document.getElementById('successCloseBtn');
const orderNumber = document.getElementById('orderNumber');

const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    updateWishlistUI();
    initEventListeners();
    initGSAPAnimations();
    startCountdown();
});

// GSAP Animations Initialization
function initGSAPAnimations() {
    if (typeof gsap !== 'undefined') {
        // Register ScrollTrigger if available
        if (typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
        }

        // Hero Stagger Animation
        gsap.from('.hero-badge, .hero-title, .hero-desc, .hero-buttons, .hero-stats', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out'
        });

        gsap.from('.hero-image', {
            scale: 0.9,
            opacity: 0,
            duration: 1,
            delay: 0.3,
            ease: 'power3.out'
        });

        // Animate numeric counters
        const statNumbers = document.querySelectorAll('.stat-number');
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'), 10);
            const suffix = stat.getAttribute('data-suffix') || '';
            
            if (!isNaN(target)) {
                gsap.fromTo(stat, 
                    { innerText: 0 }, 
                    {
                        innerText: target,
                        duration: 2,
                        snap: { innerText: 1 },
                        scrollTrigger: {
                            trigger: stat,
                            start: 'top 85%'
                        },
                        onUpdate: function() {
                            const currentVal = Math.ceil(Number(this.targets()[0].innerText));
                            stat.innerText = currentVal + suffix;
                        },
                        onComplete: function() {
                            stat.innerText = target + suffix;
                        }
                    }
                );
            }
        });
    }
}

// Event Listeners
function initEventListeners() {
    // Search toggle
    if (searchToggleBtn) {
        searchToggleBtn.addEventListener('click', () => {
            searchBarContainer.classList.toggle('active');
            if (searchBarContainer.classList.contains('active')) {
                searchInput.focus();
            }
        });
    }

    if (searchCloseBtn) {
        searchCloseBtn.addEventListener('click', () => {
            searchBarContainer.classList.remove('active');
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearchQuery = e.target.value.trim().toLowerCase();
            renderProducts();
        });
    }

    // Mobile menu
    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
        });
    }

    if (mobileCloseBtn) {
        mobileCloseBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    }

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });

    // Cart Drawer
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            cartDrawer.classList.add('active');
            cartOverlay.classList.add('active');
        });
    }

    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

    function closeCart() {
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
    }

    // Wishlist Drawer
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', () => {
            wishlistDrawer.classList.add('active');
            wishlistOverlay.classList.add('active');
        });
    }

    if (wishlistCloseBtn) wishlistCloseBtn.addEventListener('click', closeWishlist);
    if (wishlistOverlay) wishlistOverlay.addEventListener('click', closeWishlist);

    function closeWishlist() {
        wishlistDrawer.classList.remove('active');
        wishlistOverlay.classList.remove('active');
    }

    // Filters and sorting
    filterChips.forEach(chip => {
        chip.addEventListener('click', (e) => {
            filterChips.forEach(c => c.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.getAttribute('data-filter');
            renderProducts();
        });
    });

    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.getAttribute('data-category');
            setActiveFilterAndRender(cat);
        });
    });

    // Footer category links
    document.querySelectorAll('[data-footer-category]').forEach(link => {
        link.addEventListener('click', (e) => {
            const cat = link.getAttribute('data-footer-category');
            setActiveFilterAndRender(cat);
        });
    });

    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderProducts();
        });
    }

    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
            currentFilter = 'all';
            currentSearchQuery = '';
            if (searchInput) searchInput.value = '';
            currentSort = 'default';
            if (sortSelect) sortSelect.value = 'default';
            filterChips.forEach(c => {
                if (c.getAttribute('data-filter') === 'all') c.classList.add('active');
                else c.classList.remove('active');
            });
            renderProducts();
        });
    }

    // Modal close
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProductModal);
    if (productModalOverlay) {
        productModalOverlay.addEventListener('click', (e) => {
            if (e.target === productModalOverlay) closeProductModal();
        });
    }

    // Checkout action
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) return;
            closeCart();
            if (orderNumber) {
                orderNumber.innerText = '#NT-' + Math.floor(1000 + Math.random() * 9000);
            }
            if (successModalOverlay) successModalOverlay.classList.add('active');
            cart = [];
            saveCart();
            updateCartUI();
        });
    }

    if (successCloseBtn) {
        successCloseBtn.addEventListener('click', () => {
            if (successModalOverlay) successModalOverlay.classList.remove('active');
        });
    }

    // Promo banner buy button
    document.querySelectorAll('.promo-buy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'), 10);
            addToCart(id);
            if (cartDrawer && cartOverlay) {
                cartDrawer.classList.add('active');
                cartOverlay.classList.add('active');
            }
        });
    });

    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Спасибо за подписку! Промокод на скидку отправлен.');
            e.target.reset();
        });
    }
}

function setActiveFilterAndRender(cat) {
    currentFilter = cat;
    filterChips.forEach(c => {
        if (c.getAttribute('data-filter') === cat) {
            c.classList.add('active');
        } else {
            c.classList.remove('active');
        }
    });
    renderProducts();
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
}

// Render Products Catalog
function renderProducts() {
    if (!productsGrid) return;

    let filtered = productsData.filter(product => {
        const matchesCategory = currentFilter === 'all' || product.category === currentFilter;
        const matchesSearch = product.title.toLowerCase().includes(currentSearchQuery) || product.description.toLowerCase().includes(currentSearchQuery);
        return matchesCategory && matchesSearch;
    });

    // Sorting
    if (currentSort === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    if (filtered.length === 0) {
        productsGrid.innerHTML = '';
        if (emptyState) emptyState.classList.remove('hidden');
        return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    productsGrid.innerHTML = filtered.map(product => {
        const isWishlisted = wishlist.some(item => item.id === product.id);
        return `
            <div class="product-card">
                ${product.badge ? `<span class="product-badge ${product.badgeClass}">${product.badge}</span>` : ''}
                <button class="wishlist-toggle ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})" aria-label="Избранное">
                    <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                </button>
                <div class="product-image-wrapper" onclick="openProductModal(${product.id})">
                    <img src="${product.image}" alt="${product.title}" loading="lazy">
                </div>
                <div class="product-info">
                    <span class="product-category">${getCategoryName(product.category)}</span>
                    <h3 class="product-title" onclick="openProductModal(${product.id})">${product.title}</h3>
                    <div class="product-rating">
                        <i class="fa-solid fa-star"></i>
                        <span>${product.rating} (${product.reviewsCount})</span>
                    </div>
                    <div class="product-footer">
                        <div class="product-price">
                            <span class="current-price">${product.price.toLocaleString()} ₽</span>
                            <span class="old-price">${product.oldPrice.toLocaleString()} ₽</span>
                        </div>
                        <button class="add-to-cart-btn" onclick="addToCart(${product.id})" aria-label="Добавить в корзину">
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
        smartphones: 'Смартфоны',
        laptops: 'Ноутбуки',
        audio: 'Аудио',
        smarthome: 'Умный дом',
        accessories: 'Аксессуары'
    };
    return names[cat] || cat;
}

// Cart Management
function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    showToast(`Товар "${product.title}" добавлен в корзину`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function changeQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartUI();
    }
}

function saveCart() {
    localStorage.setItem('novatech_cart', JSON.stringify(cart));
}

function updateCartUI() {
    if (!cartBadge || !cartBody) return;

    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartBadge.innerText = totalCount;
    if (cartItemCountHeader) cartItemCountHeader.innerText = `(${totalCount})`;
    if (cartTotalPrice) cartTotalPrice.innerText = totalPrice.toLocaleString() + ' ₽';

    if (cart.length === 0) {
        cartBody.innerHTML = `
            <div style="text-align: center; padding: 40px 0; color: var(--text-secondary);">
                <i class="fa-solid fa-bag-shopping" style="font-size: 3rem; margin-bottom: 16px;"></i>
                <p>Ваша корзина пуста</p>
            </div>
        `;
        if (cartFooter) cartFooter.style.display = 'none';
        return;
    }

    if (cartFooter) cartFooter.style.display = 'block';
    cartBody.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-details">
                <div>
                    <h4 class="cart-item-title">${item.title}</h4>
                    <span class="cart-item-price">${item.price.toLocaleString()} ₽</span>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)" aria-label="Уменьшить количество">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)" aria-label="Увеличить количество">+</button>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Удалить товар"><i class="fa-solid fa-trash-can"></i></button>
        </div>
    `).join('');
}

// Wishlist Management
function toggleWishlist(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const index = wishlist.findIndex(item => item.id === productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast(`Товар удален из избранного`);
    } else {
        wishlist.push(product);
        showToast(`Товар добавлен в избранное`);
    }

    localStorage.setItem('novatech_wishlist', JSON.stringify(wishlist));
    updateWishlistUI();
    renderProducts();
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    localStorage.setItem('novatech_wishlist', JSON.stringify(wishlist));
    updateWishlistUI();
    renderProducts();
}

function updateWishlistUI() {
    if (!wishlistBadge || !wishlistBody) return;

    wishlistBadge.innerText = wishlist.length;
    if (wishlistItemCountHeader) wishlistItemCountHeader.innerText = `(${wishlist.length})`;

    if (wishlist.length === 0) {
        wishlistBody.innerHTML = `
            <div style="text-align: center; padding: 40px 0; color: var(--text-secondary);">
                <i class="fa-regular fa-heart" style="font-size: 3rem; margin-bottom: 16px;"></i>
                <p>Список избранного пуст</p>
            </div>
        `;
        return;
    }

    wishlistBody.innerHTML = wishlist.map(item => `
        <div class="wishlist-item">
            <img src="${item.image}" alt="${item.title}">
            <div class="wishlist-item-details">
                <div>
                    <h4 class="wishlist-item-title">${item.title}</h4>
                    <span class="wishlist-item-price">${item.price.toLocaleString()} ₽</span>
                </div>
                <button class="btn btn-primary" style="padding: 8px 16px; font-size: 0.85rem;" onclick="addToCart(${item.id}); removeFromWishlist(${item.id});">
                    В корзину
                </button>
            </div>
            <button class="wishlist-item-remove" onclick="removeFromWishlist(${item.id})" aria-label="Удалить из избранного"><i class="fa-solid fa-trash-can"></i></button>
        </div>
    `).join('');
}

// Product Modal Details
function openProductModal(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product || !modalContent || !productModalOverlay) return;

    modalContent.innerHTML = `
        <div class="modal-img">
            <img src="${product.image}" alt="${product.title}">
        </div>
        <div class="modal-details">
            <span class="modal-category">${getCategoryName(product.category)}</span>
            <h2>${product.title}</h2>
            <div class="product-rating" style="margin-bottom: 16px;">
                <i class="fa-solid fa-star"></i>
                <span>${product.rating} (${product.reviewsCount} отзывов)</span>
            </div>
            <div class="modal-price">${product.price.toLocaleString()} ₽ <span class="old-price" style="font-size: 1rem; margin-left: 10px;">${product.oldPrice.toLocaleString()} ₽</span></div>
            <p class="modal-desc">${product.description}</p>
            <button class="btn btn-primary" onclick="addToCart(${product.id}); closeProductModal();">
                <i class="fa-solid fa-bag-shopping"></i> Добавить в корзину
            </button>
        </div>
    `;

    productModalOverlay.classList.add('active');
}

function closeProductModal() {
    if (productModalOverlay) {
        productModalOverlay.classList.remove('active');
    }
}

// Countdown Timer
function startCountdown() {
    let time = 2 * 24 * 60 * 60 + 14 * 60 * 60 + 45 * 60 + 30;
    
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    setInterval(() => {
        if (time <= 0) return;
        time--;

        const days = Math.floor(time / (24 * 3600));
        const hours = Math.floor((time % (24 * 3600)) / 3600);
        const minutes = Math.floor((time % 3600) / 60);
        const seconds = time % 60;

        if (daysEl) daysEl.innerText = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.innerText = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.innerText = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.innerText = String(seconds).padStart(2, '0');
    }, 1000);
}

// Toast Notification
function showToast(message) {
    if (!toast || !toastMessage) return;
    toastMessage.innerText = message;
    toast.classList.add('active');
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}