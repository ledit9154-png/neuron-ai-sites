/* База данных премиальных товаров NOVA TECH */
const productsData = [
    {
        id: 1,
        title: "NovaPhone Ultra 16 Pro",
        category: "Смартфоны",
        price: 129990,
        oldPrice: 149990,
        rating: 4.9,
        reviewsCount: 142,
        badge: "Хит 2025",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
        description: "Флагманский смартфон с квантовым OLED-дисплеем 165Гц, титановым корпусом аэрокосмического класса и 200 МП камерой с ночным телеобъективом.",
        specs: {
            "Процессор": "Nova Quantum A18 Pro",
            "Экран": "6.8'' AMOLED 165Hz",
            "Память": "1 ТБ / 16 ГБ ОЗУ",
            "Аккумулятор": "5400 мАч (120W зарядка)",
            "Защита": "IP68 Titanium"
        }
    },
    {
        id: 2,
        title: "NovaBook X1 Carbon Studio",
        category: "Ноутбуки",
        price: 219990,
        oldPrice: 249990,
        rating: 5.0,
        reviewsCount: 89,
        badge: "New",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
        description: "Ультратонкий профессиональный ноутбук для создания тяжелого контента, 3D-моделирования и киберспорта с поддержкой нейросети.",
        specs: {
            "Процессор": "Quantum M3 Max",
            "Дисплей": "15.6'' Retina 4K Touch",
            "Накопитель": "2 ТБ SSD NVMe",
            "Оперативная память": "32 ГБ LPDDR5X",
            "Вес": "1.22 кг"
        }
    },
    {
        id: 3,
        title: "CyberSound Elite ANC",
        category: "Наушники",
        price: 45990,
        oldPrice: 52990,
        rating: 4.8,
        reviewsCount: 230,
        badge: "Top Audio",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
        description: "Беспроводные полноразмерные наушники с адаптивным активным шумоподавлением нового поколения и пространственным звуком 360.",
        specs: {
            "Тип": "Полноразмерные закрытые",
            "Автономность": "до 60 часов",
            "Драйверы": "40мм с неодимовым магнитом",
            "Шумоподавление": "Адаптивное до 48 дБ",
            "Интерфейс": "Bluetooth 5.4 / Lossless"
        }
    },
    {
        id: 4,
        title: "NovaWatch Cyber Edition",
        category: "Аксессуары",
        price: 38990,
        oldPrice: 42990,
        rating: 4.7,
        reviewsCount: 95,
        badge: "Sale",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
        description: "Умные часы премиум-класса с сапфировым стеклом, титановым безелем и полным набором биометрических датчиков здоровья.",
        specs: {
            "Корпус": "Титан Grade 5",
            "Стекло": "Сапфировое с антибликом",
            "Датчики": "ЭКГ, SpO2, Температура кожи",
            "Водозащита": "10 АТМ (дайвинг)",
            "Батарея": "до 14 дней"
        }
    },
    {
        id: 5,
        title: "NovaTab Studio Pro 13",
        category: "Планшеты",
        price: 99990,
        oldPrice: 110000,
        rating: 4.9,
        reviewsCount: 64,
        badge: "Хит",
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80",
        description: "Мощнейший планшет для художников и дизайнеров с поддержкой стилуса с ультранизкой задержкой и OLED экраном.",
        specs: {
            "Экран": "13.2'' 144Hz OLED",
            "Процессор": "Quantum X8",
            "Память": "512 ГБ",
            "Стилус": "NovaPen Pro в комплекте",
            "Толщина": "5.1 мм"
        }
    },
    {
        id: 6,
        title: "NovaBuds Pro Wireless",
        category: "Наушники",
        price: 24990,
        oldPrice: 29990,
        rating: 4.8,
        reviewsCount: 310,
        badge: "Hit",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
        description: "Миниатюрные внутриканальные наушники с чистым студийным звуком и защитой от влаги IPX7.",
        specs: {
            "Тип": "TWS наушники",
            "Автономность": "до 36 часов с кейсом",
            "Кодеки": "LDAC, AAC, SBC",
            "Микрофоны": "6 микрофонов с AI фильтрацией"
        }
    },
    {
        id: 7,
        title: "NovaGlass VR Quantum",
        category: "Аксессуары",
        price: 79990,
        oldPrice: 89990,
        rating: 4.9,
        reviewsCount: 45,
        badge: "Новинка",
        image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=800&q=80",
        description: "Очки виртуальной и дополненной реальности с разрешением 8K на каждый глаз и нулевой задержкой отклика.",
        specs: {
            "Разрешение": "Dual 4K Micro-OLED",
            "Угол обзора": "120 градусов",
            "Трекинг": "6DoF внутри-наружу",
            "Частота": "120 Гц"
        }
    },
    {
        id: 8,
        title: "NovaCharge Hub 240W",
        category: "Аксессуары",
        price: 12990,
        oldPrice: 15990,
        rating: 4.9,
        reviewsCount: 180,
        badge: "Sale",
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
        description: "Мощное зарядное устройство на базе нитрида галлия (GaN) с 4 портами для одновременной зарядки ноутбуков и смартфонов.",
        specs: {
            "Мощность": "240 Вт суммарно",
            "Порты": "3x USB-C, 1x USB-A",
            "Технологии": "PD 3.1, QC 5.0",
            "Защита": "От перегрева и скачков тока"
        }
    }
];

/* Состояние приложения */
let cart = JSON.parse(localStorage.getItem('nova_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('nova_wishlist')) || [];
let currentFilter = 'all';
let currentSort = 'default';
let searchQuery = '';
let promoDiscount = 0;

/* DOM Элементы */
const productsGrid = document.getElementById('productsGrid');
const cartBadge = document.getElementById('cartBadge');
const wishlistBadge = document.getElementById('wishlistBadge');
const cartBtn = document.getElementById('cartBtn');
const wishlistBtn = document.getElementById('wishlistBtn');
const cartDrawer = document.getElementById('cartDrawer');
const wishlistDrawer = document.getElementById('wishlistDrawer');
const cartClose = document.getElementById('cartClose');
const wishlistClose = document.getElementById('wishlistClose');
const cartItemsList = document.getElementById('cartItemsList');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartTotal = document.getElementById('cartTotal');
const wishlistItemsList = document.getElementById('wishlistItemsList');
const searchTriggerBtn = document.getElementById('searchTriggerBtn');
const searchOverlay = document.getElementById('searchOverlay');
const searchClose = document.getElementById('searchClose');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const filterTags = document.querySelectorAll('.filter-tag');
const categoryCards = document.querySelectorAll('.category-card');
const noResults = document.getElementById('noResults');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');
const productModal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');
const modalProductDetails = document.getElementById('modalProductDetails');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const checkoutClose = document.getElementById('checkoutClose');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutFinalPrice = document.getElementById('checkoutFinalPrice');
const applyPromoBtn = document.getElementById('applyPromoBtn');
const promoInput = document.getElementById('promoInput');

/* Инициализация */
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateBadges();
    initEventListeners();
    initGSAPAnimations();
});

/* Инициализация GSAP анимированного интерфейса */
function initGSAPAnimations() {
    if (typeof gsap === 'undefined') return;

    // Регистрация плагина ScrollTrigger
    if (typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    // Hero Timeline
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTl
        .from('.hero-badge', { opacity: 0, y: 20, duration: 0.8 }, '+=0.2')
        .from('.hero-text h1', { opacity: 0, y: 30, duration: 1 }, '-=0.4')
        .from('.hero-text p', { opacity: 0, y: 20, duration: 0.8 }, '-=0.6')
        .from('.hero-buttons', { opacity: 0, y: 20, duration: 0.8 }, '-=0.6')
        .from('.hero-stats', { opacity: 0, y: 20, duration: 0.8 }, '-=0.6')
        .from('.hero-device-card', { opacity: 0, scale: 0.9, duration: 1.2 }, '-=1');

    // GSAP анимированные счетчики
    const counters = document.querySelectorAll('.stat-num[data-count]');
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-count'));
        const suffix = counter.getAttribute('data-suffix') || '';
        const decimals = target % 1 !== 0 ? 1 : 0;
        
        gsap.to(counter, {
            scrollTrigger: {
                trigger: counter,
                start: 'top 85%',
                once: true
            },
            innerHTML: target,
            duration: 2,
            snap: { innerHTML: decimals ? 0.1 : 1 },
            onUpdate: function() {
                counter.textContent = parseFloat(counter.innerHTML).toFixed(decimals) + suffix;
            }
        });
    });

    // ScrollTrigger появления секций
    const sections = document.querySelectorAll('section:not(#hero)');
    sections.forEach(section => {
        gsap.from(section.querySelectorAll('.section-header, .categories-grid, .filter-bar, .products-grid, .features-grid, .about-grid, .contacts-grid'), {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 40,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power2.out'
        });
    });
}

/* Рендеринг карточек товаров */
function renderProducts() {
    let filtered = productsData.filter(item => {
        const matchesCategory = currentFilter === 'all' || item.category.toLowerCase() === currentFilter.toLowerCase();
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              item.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Сортировка
    if (currentSort === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    if (filtered.length === 0) {
        productsGrid.innerHTML = '';
        noResults.style.display = 'block';
        return;
    } else {
        noResults.style.display = 'none';
    }

    productsGrid.innerHTML = filtered.map(product => {
        const isWishlist = wishlist.some(item => item.id === product.id);
        return `
            <div class="product-card" data-id="${product.id}">
                <span class="product-badge">${product.badge}</span>
                <button class="wishlist-card-btn ${isWishlist ? 'active' : ''}" onclick="toggleWishlist(${product.id}, event)" aria-label="В избранное">
                    <i class="fa-${isWishlist ? 'solid' : 'regular'} fa-heart"></i>
                </button>
                <div class="product-img-wrap" onclick="openProductModal(${product.id})">
                    <img src="${product.image}" alt="${product.title}" class="product-img" loading="lazy">
                </div>
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-title" onclick="openProductModal(${product.id})">${product.title}</h3>
                    <div class="product-rating">
                        <i class="fa-solid fa-star"></i>
                        <span>${product.rating} (${product.reviewsCount})</span>
                    </div>
                    <div class="product-footer">
                        <div class="product-price">${product.price.toLocaleString()} ₽</div>
                        <button class="btn-add-cart" onclick="addToCart(${product.id}, event)" aria-label="Добавить в корзину">
                            <i class="fa-solid fa-bag-shopping"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Плавное появление новых карточек
    if (typeof gsap !== 'undefined') {
        gsap.from('.product-card', {
            opacity: 0,
            y: 20,
            duration: 0.5,
            stagger: 0.05,
            ease: 'power2.out'
        });
    }
}

/* Управление Корзиной */
function addToCart(productId, event) {
    if (event) event.stopPropagation();
    const product = productsData.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateBadges();
    renderCartItems();
    showToast(`Товар "${product.title}" добавлен в корзину`);
}

function updateCartQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== productId);
        }
    }
    saveCart();
    updateBadges();
    renderCartItems();
}

function removeFromCart(productId) {
    cart = cart.filter(i => i.id !== productId);
    saveCart();
    updateBadges();
    renderCartItems();
    showToast('Товар удален из корзины');
}

function saveCart() {
    localStorage.setItem('nova_cart', JSON.stringify(cart));
}

function renderCartItems() {
    if (cart.length === 0) {
        cartItemsList.innerHTML = `<p style="color: var(--text-muted); text-align: center; margin-top: 40px;">Корзина пуста</p>`;
        cartSubtotal.textContent = '0 ₽';
        cartTotal.textContent = '0 ₽';
        return;
    }

    cartItemsList.innerHTML = cart.map(item => `
        <div class="cart-item-card">
            <img src="${item.image}" alt="${item.title}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateCartQuantity(${item.id}, -1)" aria-label="Уменьшить количество">-</button>
                    <span class="cart-item-qty">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateCartQuantity(${item.id}, 1)" aria-label="Увеличить количество">+</button>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Удалить товар"><i class="fa-solid fa-trash"></i></button>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = Math.max(0, subtotal * (1 - promoDiscount));

    cartSubtotal.textContent = subtotal.toLocaleString() + ' ₽';
    cartTotal.textContent = total.toLocaleString() + ' ₽';
}

/* Управление Избранным */
function toggleWishlist(productId, event) {
    if (event) event.stopPropagation();
    const product = productsData.find(p => p.id === productId);
    const index = wishlist.findIndex(item => item.id === productId);

    if (index > -1) {
        wishlist.splice(index, 1);
        showToast(`Товар "${product.title}" удален из избранного`);
    } else {
        wishlist.push(product);
        showToast(`Товар "${product.title}" добавлен в избранное`);
    }

    saveWishlist();
    updateBadges();
    renderWishlistItems();
    renderProducts();
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(i => i.id !== productId);
    saveWishlist();
    updateBadges();
    renderWishlistItems();
    renderProducts();
    showToast('Товар удален из избранного');
}

function saveWishlist() {
    localStorage.setItem('nova_wishlist', JSON.stringify(wishlist));
}

function renderWishlistItems() {
    if (wishlist.length === 0) {
        wishlistItemsList.innerHTML = `<p style="color: var(--text-muted); text-align: center; margin-top: 40px;">Список избранного пуст</p>`;
        return;
    }

    wishlistItemsList.innerHTML = wishlist.map(item => `
        <div class="cart-item-card">
            <img src="${item.image}" alt="${item.title}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
            </div>
            <button class="btn-add-cart" onclick="addToCart(${item.id}); removeFromWishlist(${item.id});" title="В корзину" aria-label="Перенести в корзину">
                <i class="fa-solid fa-bag-shopping"></i>
            </button>
            <button class="cart-item-remove" onclick="removeFromWishlist(${item.id})" aria-label="Удалить из избранного"><i class="fa-solid fa-trash"></i></button>
        </div>
    `).join('');
}

function updateBadges() {
    const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalCartCount;
    wishlistBadge.textContent = wishlist.length;
}

/* Модальное окно товара */
function openProductModal(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    modalProductDetails.innerHTML = `
        <div class="modal-gallery">
            <img src="${product.image}" alt="${product.title}">
        </div>
        <div class="modal-info">
            <span class="hero-badge">${product.category}</span>
            <h2>${product.title}</h2>
            <div class="modal-price">${product.price.toLocaleString()} ₽</div>
            <p class="modal-desc">${product.description}</p>
            <div class="modal-specs-list">
                ${Object.entries(product.specs).map(([key, val]) => `
                    <div class="modal-spec-row">
                        <span>${key}</span>
                        <span>${val}</span>
                    </div>
                `).join('')}
            </div>
            <button class="btn btn-primary btn-full" onclick="addToCart(${product.id}); closeModal();">
                <span>Добавить в корзину</span>
                <i class="fa-solid fa-bag-shopping"></i>
            </button>
        </div>
    `;

    productModal.classList.add('active');
}

function closeModal() {
    productModal.classList.remove('active');
}

/* Вспомогательные функции */
function showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function filterByCategory(categoryName) {
    currentFilter = categoryName;
    filterTags.forEach(t => {
        if (t.getAttribute('data-filter').toLowerCase() === categoryName.toLowerCase()) {
            t.classList.add('active');
        } else {
            t.classList.remove('active');
        }
    });
    renderProducts();
    const catalogElem = document.getElementById('catalog');
    if (catalogElem) {
        catalogElem.scrollIntoView({ behavior: 'smooth' });
    }
}

/* Слушатели событий */
function initEventListeners() {
    // Открытие/закрытие корзины
    cartBtn.addEventListener('click', () => {
        renderCartItems();
        cartDrawer.classList.add('active');
    });
    cartClose.addEventListener('click', () => cartDrawer.classList.remove('active'));
    cartDrawer.addEventListener('click', (e) => {
        if (e.target === cartDrawer) cartDrawer.classList.remove('active');
    });

    // Открытие/закрытие избранного
    wishlistBtn.addEventListener('click', () => {
        renderWishlistItems();
        wishlistDrawer.classList.add('active');
    });
    wishlistClose.addEventListener('click', () => wishlistDrawer.classList.remove('active'));
    wishlistDrawer.addEventListener('click', (e) => {
        if (e.target === wishlistDrawer) wishlistDrawer.classList.remove('active');
    });

    // Поиск
    searchTriggerBtn.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        setTimeout(() => searchInput.focus(), 100);
    });
    searchClose.addEventListener('click', () => searchOverlay.classList.remove('active'));
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderProducts();
    });

    document.querySelectorAll('.tag-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            searchQuery = btn.getAttribute('data-tag');
            searchInput.value = searchQuery;
            searchOverlay.classList.remove('active');
            renderProducts();
            document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Фильтры по тегам
    filterTags.forEach(tag => {
        tag.addEventListener('click', () => {
            filterTags.forEach(t => t.classList.remove('active'));
            tag.classList.add('active');
            currentFilter = tag.getAttribute('data-filter');
            renderProducts();
        });
    });

    // Категории карточки
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.getAttribute('data-category');
            filterByCategory(cat);
        });
    });

    // Сортировка
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });

    // Сброс фильтров
    resetFiltersBtn.addEventListener('click', () => {
        currentFilter = 'all';
        searchQuery = '';
        searchInput.value = '';
        currentSort = 'default';
        sortSelect.value = 'default';
        filterTags.forEach(t => {
            if (t.getAttribute('data-filter') === 'all') t.classList.add('active');
            else t.classList.remove('active');
        });
        renderProducts();
    });

    // Модалка товара
    modalClose.addEventListener('click', closeModal);
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) closeModal();
    });

    // Мобильное меню
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => navMenu.classList.remove('active'));
    });

    // Промокод
    applyPromoBtn.addEventListener('click', () => {
        const code = promoInput.value.trim().toUpperCase();
        if (code === 'NOVA2025') {
            promoDiscount = 0.1;
            showToast('Промокод применен: скидка 10%');
            renderCartItems();
        } else {
            showToast('Неверный промокод');
        }
    });

    // Оформление заказа
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Ваша корзина пуста');
            return;
        }
        cartDrawer.classList.remove('active');
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const total = Math.max(0, subtotal * (1 - promoDiscount));
        checkoutFinalPrice.textContent = total.toLocaleString() + ' ₽';
        checkoutModal.classList.add('active');
    });

    checkoutClose.addEventListener('click', () => checkoutModal.classList.remove('active'));
    checkoutModal.addEventListener('click', (e) => {
        if (e.target === checkoutModal) checkoutModal.classList.remove('active');
    });

    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        checkoutModal.classList.remove('active');
        cart = [];
        promoDiscount = 0;
        saveCart();
        updateBadges();
        showToast('Заказ успешно оформлен! Ожидайте курьера.');
    });

    // Формы контактов и подписки
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Сообщение отправлено! Эксперт свяжется с вами.');
        contactForm.reset();
    });

    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Вы успешно подписались на закрытые релизы NOVA TECH!');
        newsletterForm.reset();
    });
}