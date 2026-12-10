const products = [
    {
        id: 1,
        title: "NeuralX Core V4",
        category: "neuro",
        categoryName: "Нейро-гарнитура",
        price: 149990,
        oldPrice: 179990,
        rating: 4.9,
        specs: "8 ядер • Прямой синаптический интерфейс • 120Гц",
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=600&auto=format&fit=crop",
        badge: "Хит продаж",
        description: "Флагманская нейро-гарнитура нового поколения. Обеспечивает мгновенный отклика интерфейса «мозг-компьютер» и кристально чистую передачу цифровых эмоций."
    },
    {
        id: 2,
        title: "CyberVision Quantum VR",
        category: "vr",
        categoryName: "VR-система",
        price: 89990,
        oldPrice: 99990,
        rating: 4.8,
        specs: "8K голография • Угол обзора 210° • haptic-feedback",
        image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=600&auto=format&fit=crop",
        badge: "Новинка",
        description: "Погрузитесь в гиперреалистичные виртуальные миры с квантовым рендерингом в реальном времени и тактильной отдачей."
    },
    {
        id: 3,
        title: "Titanium NanoBook Pro",
        category: "quantum",
        categoryName: "Квантовый ноутбук",
        price: 249990,
        oldPrice: 289990,
        rating: 5.0,
        specs: "Квантовый чип Q-9 • 64Гб ОЗУ • Титановый корпус",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=600&auto=format&fit=crop",
        badge: "Эксклюзив",
        description: "Сверхмощный портативный терминал для кибер-инженеров, крипто-аналитиков и разработчиков нейросетей."
    },
    {
        id: 4,
        title: "SkyNet Scout Drone 5G",
        category: "drones",
        categoryName: "Дрон",
        price: 64990,
        oldPrice: 75990,
        rating: 4.7,
        specs: "4K 120FPS камера • Автопилот ИИ • 60 мин полёта",
        image: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?q=80&w=600&auto=format&fit=crop",
        badge: "Скидка 15%",
        description: "Автономный разведывательный дрон с поддержкой 5G-сетей и защищенным шифрованием канала связи."
    },
    {
        id: 5,
        title: "PlasmaSound CyberPod",
        category: "audio",
        categoryName: "Аудиоплазма",
        price: 34990,
        oldPrice: 39990,
        rating: 4.9,
        specs: "Активное шумоподавление • 40ч работы • Hi-Res",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop",
        badge: "Топ звук",
        description: "Беспроводные наушники с плазменными излучателями для чистого звука в любом шумном мегаполисе."
    },
    {
        id: 6,
        title: "Synapse Link Implant V2",
        category: "neuro",
        categoryName: "Нейро-гарнитура",
        price: 119990,
        oldPrice: 130000,
        rating: 4.6,
        specs: "Био-совместимый корпус • 5G модуляция",
        image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600&auto=format&fit=crop",
        badge: "Популярное",
        description: "Компактный нейро-интерфейс для подключения к корпоративным сетям передачи данных на лету."
    },
    {
        id: 7,
        title: "HoloLens CyberView 2077",
        category: "vr",
        categoryName: "VR-система",
        price: 79990,
        oldPrice: 95000,
        rating: 4.8,
        specs: "Прозрачные OLED дисплеи • Жестовое управление",
        image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=600&auto=format&fit=crop",
        badge: "Хит",
        description: "Дополненная реальность профессионального уровня для повседневных задач и виртуального проектирования."
    },
    {
        id: 8,
        title: "AeroDrone Satellite X",
        category: "drones",
        categoryName: "Дрон",
        price: 129990,
        oldPrice: 149990,
        rating: 4.9,
        specs: "Спутниковая связь • Тепловизор • ИИ-сканер",
        image: "https://images.unsplash.com/photo-1579829366248-204fe8413f31?q=80&w=600&auto=format&fit=crop",
        badge: "Премиум",
        description: "Промышленный дрон с поддержкой спутникового интернета для работы в удаленных секторах."
    }
];

// Состояние корзины и фильтров
let cart = JSON.parse(localStorage.getItem('neon_cart')) || [];
let currentCategory = 'all';
let searchQuery = '';
let currentSort = 'popular';
let isDiscountActive = false;

// Элементы DOM
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const sortSelect = document.getElementById('sortSelect');
const cartBadge = document.getElementById('cartBadge');
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartDiscount = document.getElementById('cartDiscount');
const cartTotal = document.getElementById('cartTotal');
const discountRow = document.getElementById('discountRow');
const promoInput = document.getElementById('promoInput');
const applyPromoBtn = document.getElementById('applyPromoBtn');
const checkoutBtn = document.getElementById('checkoutBtn');
const resultCount = document.getElementById('resultCount');
const noResults = document.getElementById('noResults');
const resetFilterBtn = document.getElementById('resetFilterBtn');
const burgerBtn = document.getElementById('burgerBtn');
const navMenu = document.getElementById('navMenu');
const productModal = document.getElementById('productModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalBody = document.getElementById('modalBody');
const successModal = document.getElementById('successModal');
const closeSuccessBtn = document.getElementById('closeSuccessBtn');
const orderNumber = document.getElementById('orderNumber');
const newsletterForm = document.getElementById('newsletterForm');
const toastContainer = document.getElementById('toastContainer');

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    initEventListeners();
});

// Обработчики событий
function initEventListeners() {
    // Поиск
    searchBtn.addEventListener('click', () => {
        searchQuery = searchInput.value.trim().toLowerCase();
        renderProducts();
    });

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim().toLowerCase();
        renderProducts();
    });

    // Сортировка
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });

    // Категории
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            currentCategory = card.getAttribute('data-category');
            renderProducts();
        });
    });

    // Сброс фильтров
    if (resetFilterBtn) {
        resetFilterBtn.addEventListener('click', () => {
            currentCategory = 'all';
            searchQuery = '';
            searchInput.value = '';
            document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
            document.querySelector('.category-card[data-category="all"]').classList.add('active');
            renderProducts();
        });
    }

    // Корзина Drawer
    openCartBtn.addEventListener('click', () => {
        cartDrawer.classList.add('active');
        cartOverlay.classList.add('active');
        closeCartBtn.focus();
    });

    closeCartBtn.addEventListener('click', () => {
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
        openCartBtn.focus();
    });

    cartOverlay.addEventListener('click', () => {
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
        productModal.classList.remove('active');
        successModal.classList.remove('active');
    });

    // Бургер меню
    burgerBtn.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('active');
        burgerBtn.setAttribute('aria-expanded', isOpen);
        burgerBtn.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            burgerBtn.setAttribute('aria-expanded', 'false');
            burgerBtn.setAttribute('aria-label', 'Открыть меню');
        });
    });

    // Промокод
    applyPromoBtn.addEventListener('click', () => {
        const code = promoInput.value.trim().toUpperCase();
        if (code === 'CYBER2077') {
            isDiscountActive = true;
            showToast('Промокод успешно применен! Скидка 15%');
            updateCartUI();
        } else {
            showToast('Неверный промокод', 'error');
        }
    });

    // Оформление заказа
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Корзина пуста', 'error');
            return;
        }
        cart = [];
        saveCart();
        updateCartUI();
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
        
        const randomNum = Math.floor(100000 + Math.random() * 900000);
        orderNumber.textContent = `#NEON-${randomNum}`;
        successModal.classList.add('active');
        closeSuccessBtn.focus();
    });

    closeSuccessBtn.addEventListener('click', () => {
        successModal.classList.remove('active');
        cartOverlay.classList.remove('active');
    });

    // Модалка товара
    closeModalBtn.addEventListener('click', () => {
        productModal.classList.remove('active');
        cartOverlay.classList.remove('active');
    });

    // Рассылка
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('newsletterEmail').value;
            if (email) {
                showToast('Вы успешно подписались на кибер-рассылку!');
                newsletterForm.reset();
            }
        });
    }
}

// Функция фильтрации по категории из футера
function filterByCategory(cat) {
    currentCategory = cat;
    document.querySelectorAll('.category-card').forEach(c => {
        c.classList.remove('active');
        if (c.getAttribute('data-category') === cat) {
            c.classList.add('active');
        }
    });
    renderProducts();
}

// Рендеринг каталога товаров
function renderProducts() {
    let filtered = products.filter(item => {
        const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery) || item.specs.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    // Сортировка
    if (currentSort === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    resultCount.textContent = `Показано устройств: ${filtered.length}`;

    if (filtered.length === 0) {
        productsGrid.innerHTML = '';
        noResults.style.display = 'block';
        return;
    } else {
        noResults.style.display = 'none';
    }

    productsGrid.innerHTML = filtered.map(item => `
        <div class="product-card">
            <div class="product-img-wrap">
                <span class="product-badge">${item.badge}</span>
                <img src="${item.image}" alt="${item.title}" loading="lazy">
            </div>
            <div class="product-content">
                <span class="product-category">${item.categoryName}</span>
                <button type="button" class="product-title" onclick="openProductModal(${item.id})">${item.title}</button>
                <p class="product-specs">${item.specs}</p>
                <div class="product-footer">
                    <div class="product-price">
                        ${item.price.toLocaleString()} ₽
                        <span><del>${item.oldPrice.toLocaleString()} ₽</del></span>
                    </div>
                    <button type="button" class="add-to-cart-btn" onclick="addToCart(${item.id})" aria-label="Добавить ${item.title} в корзину">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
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

    saveCart();
    updateCartUI();
    showToast(`Устройство «${product.title}» добавлено в корзину`);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            removeFromCart(id);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('neon_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    cartBadge.textContent = totalCount;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon" aria-hidden="true">🛒</div>
                <p>Ваша корзина пуста</p>
            </div>
        `;
        cartSubtotal.textContent = '0 ₽';
        cartTotal.textContent = '0 ₽';
        discountRow.style.display = 'none';
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}" class="cart-item-img">
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.title}</h4>
                <div class="cart-item-price">${(item.price * item.qty).toLocaleString()} ₽</div>
                <div class="cart-item-controls">
                    <button type="button" class="qty-btn" onclick="changeQty(${item.id}, -1)" aria-label="Уменьшить количество">-</button>
                    <span class="cart-item-qty">${item.qty}</span>
                    <button type="button" class="qty-btn" onclick="changeQty(${item.id}, 1)" aria-label="Увеличить количество">+</button>
                </div>
            </div>
            <button type="button" class="remove-item-btn" onclick="removeFromCart(${item.id})" aria-label="Удалить ${item.title}">&times;</button>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    cartSubtotal.textContent = `${subtotal.toLocaleString()} ₽`;

    let total = subtotal;
    if (isDiscountActive) {
        const discountAmount = Math.round(subtotal * 0.15);
        cartDiscount.textContent = `-${discountAmount.toLocaleString()} ₽`;
        discountRow.style.display = 'flex';
        total = subtotal - discountAmount;
    } else {
        discountRow.style.display = 'none';
    }

    cartTotal.textContent = `${total.toLocaleString()} ₽`;
}

// Модальное окно товара
function openProductModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    modalBody.innerHTML = `
        <div class="modal-product-grid">
            <img src="${product.image}" alt="${product.title}" class="modal-product-img">
            <div class="modal-product-info">
                <span class="modal-product-category">${product.categoryName} • Рейтинг: ⭐ ${product.rating}</span>
                <h3>${product.title}</h3>
                <p class="modal-product-desc">${product.description}</p>
                <p class="product-specs" style="margin-bottom: 20px;"><strong>Спецификации:</strong> ${product.specs}</p>
                <div class="modal-product-price">${product.price.toLocaleString()} ₽</div>
                <button type="button" class="btn btn-primary" onclick="addToCart(${product.id}); productModal.classList.remove('active'); cartOverlay.classList.remove('active');">
                    <span>Добавить в корзину</span>
                </button>
            </div>
        </div>
    `;

    productModal.classList.add('active');
    cartOverlay.classList.add('active');
    closeModalBtn.focus();
}

// Уведомления Toast
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast`;
    toast.innerHTML = `
        <span aria-hidden="true">${type === 'success' ? '⚡' : '⚠️'}</span>
        <span>${message}</span>
    `;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}