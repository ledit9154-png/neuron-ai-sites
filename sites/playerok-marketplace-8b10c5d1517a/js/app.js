/* Демо-данные товаров маркетплейса */
const initialProducts = [
    {
        id: 1,
        title: "Roblox Robux x10 000 (Моментальная выдача через Gamepass)",
        game: "roblox",
        category: "currency",
        price: 2850,
        rating: 5.0,
        deals: 1420,
        seller: "NexusShop",
        sellerAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80",
        image: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=600&q=80",
        description: "Быстрая доставка робаксов в Роблокс. Комиссия 30% включена в стоимость! Безопасная передача без риска блокировки.",
        instant: true
    },
    {
        id: 2,
        title: "CS2 Prime Account + StatTrak AK-47 | Огненный змей",
        game: "cs2",
        category: "accounts",
        price: 6490,
        rating: 4.9,
        deals: 890,
        seller: "SkinMaster_CS",
        sellerAvatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=120&q=80",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80",
        description: "Личный аккаунт CS2 с прайм-статусом, родная почта, первая квитанция. Звание в напарниках - Global Elite.",
        instant: true
    },
    {
        id: 3,
        title: "Genshin Impact: Райдэн + Нахида + Сиджвин (С1) 55 ранги",
        game: "genshin",
        category: "accounts",
        price: 3990,
        rating: 5.0,
        deals: 640,
        seller: "TeyvatMerchant",
        sellerAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
        image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80",
        description: "Сервер Европа. Исследовано 100% карты, куча круток и ресурсов. Без привязок к соцсетям.",
        instant: false
    },
    {
        id: 4,
        title: "★ Керамбит | Кровавая паутина (Поношенное) CS2",
        game: "cs2",
        category: "items",
        price: 28500,
        rating: 4.9,
        deals: 1200,
        seller: "SkinMaster_CS",
        sellerAvatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=120&q=80",
        image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=600&q=80",
        description: "Трейд-ссылка активна, передача моментально через Steam Trade Offer. Чистый нож без бана обмена.",
        instant: true
    },
    {
        id: 5,
        title: "Minecraft Лицензия Java + Bedrock (Полный доступ с сд.)",
        game: "minecraft",
        category: "accounts",
        price: 490,
        rating: 4.8,
        deals: 3100,
        seller: "PixelQueen",
        sellerAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80",
        image: "https://images.unsplash.com/photo-1627856013091-fed6e4e30b7d?auto=format&fit=crop&w=600&q=80",
        description: "Лицензионный аккаунт Minecraft с возможностью смены никнейма, скина и пароля. Доступ на Hypixel.",
        instant: true
    },
    {
        id: 6,
        title: "Dota 2: Буст MMR с 3000 до 4000 за 4 дня (Безопасно)",
        game: "dota2",
        category: "services",
        price: 2400,
        rating: 5.0,
        deals: 410,
        seller: "DotaGodBoost",
        sellerAvatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=120&q=80",
        image: "https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=600&q=80",
        description: "Профессиональный буст аккаунта без стороннего ПО. Играют топ-100 игроки сервера. Стрим по желанию.",
        instant: false
    },
    {
        id: 7,
        title: "Roblox: Питомец Neon Shadow Dragon (Adopt Me)",
        game: "roblox",
        category: "items",
        price: 1150,
        rating: 4.9,
        deals: 930,
        seller: "NexusShop",
        sellerAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80",
        image: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=600&q=80",
        description: "Легендарный питомец в игре Adopt Me. Передача через трейд в игре сразу после оплаты.",
        instant: true
    },
    {
        id: 8,
        title: "Genshin Impact: Стартовый аккаунт Фурина + сигнатурное оружие",
        game: "genshin",
        category: "accounts",
        price: 790,
        rating: 4.7,
        deals: 520,
        seller: "TeyvatMerchant",
        sellerAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
        image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80",
        description: "10 ранг приключения, сервер Европа. Идеальный старт для прохождения сюжета с любимым персонажем.",
        instant: true
    }
];

// Состояние приложения
let products = [...initialProducts];
let cart = JSON.parse(localStorage.getItem('playerok_cart')) || [];
let currentFilterGame = 'all';
let currentFilterCategory = 'all';
let currentSort = 'popular';
let searchQuery = '';

// DOM элементы
const productsGrid = document.getElementById('productsGrid');
const emptyState = document.getElementById('emptyState');
const globalSearchInput = document.getElementById('globalSearchInput');
const sortSelect = document.getElementById('sortSelect');
const categoryTabs = document.getElementById('categoryTabs');
const gamesGrid = document.getElementById('gamesGrid');

const cartCount = document.getElementById('cartCount');
const openCartBtn = document.getElementById('openCartBtn');
const cartModal = document.getElementById('cartModal');
const closeCartModal = document.getElementById('closeCartModal');
const cartItemsList = document.getElementById('cartItemsList');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');

const productModal = document.getElementById('productModal');
const closeProductModal = document.getElementById('closeProductModal');
const productModalBody = document.getElementById('productModalBody');

const openSellModalBtn = document.getElementById('openSellModalBtn');
const heroSellBtn = document.getElementById('heroSellBtn');
const mobileSellBtn = document.getElementById('mobileSellBtn');
const sellModal = document.getElementById('sellModal');
const closeSellModal = document.getElementById('closeSellModal');
const sellForm = document.getElementById('sellForm');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    setupEventListeners();
    initGSAPAnimations();
});

// Инициализация GSAP анимаций и счетчиков
function initGSAPAnimations() {
    if (typeof gsap === 'undefined') return;

    // Анимация числовых счетчиков
    const counters = document.querySelectorAll('[data-count]');
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-count'));
        const decimals = parseInt(counter.getAttribute('data-decimals')) || 0;
        const suffix = counter.getAttribute('data-suffix') || '';
        
        gsap.to({
            val: 0
        }, {
            val: target,
            duration: 2,
            ease: 'power1.out',
            scrollTrigger: {
                trigger: counter,
                start: 'top 85%',
                once: true
            },
            onUpdate: function() {
                counter.textContent = this.targets()[0].val.toLocaleString('ru-RU', {
                    minimumFractionDigits: decimals,
                    maximumFractionDigits: decimals
                }) + suffix;
            }
        });
    });
}

// Настройка слушателей событий
function setupEventListeners() {
    // Поиск
    globalSearchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderProducts();
    });

    // Сортировка
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });

    // Клик по играм (фильтр по игре)
    gamesGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.game-card');
        if (!card) return;
        
        document.querySelectorAll('.game-card').forEach(btn => btn.classList.remove('active'));
        card.classList.add('active');
        
        currentFilterGame = card.dataset.game;
        renderProducts();
    });

    // Табы категорий
    categoryTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('.tab-btn');
        if (!btn) return;

        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        currentFilterCategory = btn.dataset.category;
        renderProducts();
    });

    // Сброс фильтров
    resetFiltersBtn.addEventListener('click', () => {
        currentFilterGame = 'all';
        currentFilterCategory = 'all';
        searchQuery = '';
        globalSearchInput.value = '';
        document.querySelectorAll('.game-card').forEach(b => b.classList.remove('active'));
        document.querySelector('.game-card[data-game="all"]').classList.add('active');
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelector('.tab-btn[data-category="all"]').classList.add('active');
        renderProducts();
    });

    // Корзина модалка
    openCartBtn.addEventListener('click', () => {
        openModal(cartModal);
        renderCartItems();
    });
    closeCartModal.addEventListener('click', () => closeModal(cartModal));

    // Товар модалка
    closeProductModal.addEventListener('click', () => closeModal(productModal));

    // Продажа модалка
    [openSellModalBtn, heroSellBtn, mobileSellBtn].forEach(btn => {
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                openModal(sellModal);
            });
        }
    });
    closeSellModal.addEventListener('click', () => closeModal(sellModal));

    // Закрытие модалок по клику вне контента
    [cartModal, productModal, sellModal].forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal(modal);
        });
    });

    // Отправка формы продажи
    sellForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newProduct = {
            id: Date.now(),
            title: document.getElementById('sellTitle').value,
            game: document.getElementById('sellGame').value,
            category: document.getElementById('sellCategory').value,
            price: Number(document.getElementById('sellPrice').value),
            rating: 5.0,
            deals: 0,
            seller: "GamerPro99 (Вы)",
            sellerAvatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=100&q=80",
            image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80",
            description: document.getElementById('sellDesc').value,
            instant: true
        };

        products.unshift(newProduct);
        closeModal(sellModal);
        sellForm.reset();
        renderProducts();
        showToast('Товар успешно опубликован на маркетплейсе!', 'success');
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
        closeModal(cartModal);
        showToast('Безопасная сделка успешно создана! Средства заморожены на эскроу-счете.', 'success');
    });
}

// Функция фильтрации и отрисовки каталога
function renderProducts() {
    let filtered = products.filter(p => {
        const matchGame = currentFilterGame === 'all' || p.game === currentFilterGame;
        const matchCategory = currentFilterCategory === 'all' || p.category === currentFilterCategory;
        const matchSearch = searchQuery === '' || p.title.toLowerCase().includes(searchQuery) || p.seller.toLowerCase().includes(searchQuery);
        return matchGame && matchCategory && matchSearch;
    });

    // Сортировка
    if (currentSort === 'cheap') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'expensive') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    } else {
        filtered.sort((a, b) => b.deals - a.deals);
    }

    productsGrid.innerHTML = '';

    if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    } else {
        emptyState.classList.add('hidden');
    }

    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img-container">
                <img src="${product.image}" alt="${product.title}" width="280" height="180" loading="lazy">
                <span class="product-game-tag">${formatGameName(product.game)}</span>
            </div>
            <div class="product-body">
                <h3 class="product-title">${product.title}</h3>
                <div class="product-seller-row">
                    <div class="seller-name-rating">
                        <span class="seller-name">${product.seller}</span>
                    </div>
                    <span class="seller-rating-val">⭐ ${product.rating} (${product.deals})</span>
                </div>
                <div class="product-footer">
                    <span class="product-price">${product.price.toLocaleString()} ₽</span>
                    <button class="btn-buy" data-id="${product.id}" aria-label="Купить товар ${product.title}">Купить</button>
                </div>
            </div>
        `;

        // Клик по карточке открывает детали (кроме кнопки купить)
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.btn-buy')) {
                openProductModal(product);
            }
        });

        // Кнопка купить
        card.querySelector('.btn-buy').addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(product);
        });

        productsGrid.appendChild(card);
    });
}

// Вспомогательная функция для имен игр
function formatGameName(gameKey) {
    const names = {
        roblox: 'Roblox',
        cs2: 'CS2',
        genshin: 'Genshin Impact',
        dota2: 'Dota 2',
        minecraft: 'Minecraft'
    };
    return names[gameKey] || gameKey;
}

// Фильтрация из футера или извне
window.filterByCategory = function(gameKey) {
    currentFilterGame = gameKey;
    document.querySelectorAll('.game-card').forEach(btn => {
        if (btn.dataset.game === gameKey) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    renderProducts();
    location.hash = '#catalog';
};

window.openSellModal = function() {
    openModal(sellModal);
};

// Модальное окно деталей товара
function openProductModal(product) {
    productModalBody.innerHTML = `
        <div class="modal-product-layout">
            <div class="modal-img-wrap">
                <img src="${product.image}" alt="${product.title}" width="540" height="220" loading="lazy">
            </div>
            <div class="modal-product-info">
                <span class="product-game-tag" style="position:static; display:inline-block; margin-bottom:8px;">${formatGameName(product.game)}</span>
                <h3>${product.title}</h3>
                <div class="modal-seller-box">
                    <div style="display:flex; align-items:center; gap:10px;">
                        <img src="${product.sellerAvatar}" alt="Аватар продавца ${product.seller}" width="36" height="36" loading="lazy" style="width:36px; height:36px; border-radius:50%; object-fit:cover;">
                        <div>
                            <div style="font-weight:600; font-size:14px;">${product.seller}</div>
                            <div style="font-size:12px; color:var(--text-muted);">Проверенный продавец</div>
                        </div>
                    </div>
                    <div style="font-weight:700; color:var(--warning);">⭐ ${product.rating} (${product.deals} сделок)</div>
                </div>
                <p class="modal-desc">${product.description}</p>
                <div class="modal-buy-row">
                    <div>
                        <div style="font-size:12px; color:var(--text-muted);">Цена по безопасной сделке</div>
                        <div class="modal-price">${product.price.toLocaleString()} ₽</div>
                    </div>
                    <button class="btn btn-primary" id="modalBuyNowBtn" aria-label="Купить в один клик товар ${product.title}">Купить в 1 клик</button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('modalBuyNowBtn').addEventListener('click', () => {
        addToCart(product);
        closeModal(productModal);
        openModal(cartModal);
        renderCartItems();
    });

    openModal(productModal);
}

// Управление корзиной
function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        showToast('Этот товар уже добавлен в корзину', 'error');
        return;
    }
    cart.push(product);
    saveCart();
    updateCartUI();
    showToast(`Товар "${product.title.substring(0, 25)}..." добавлен в корзину`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    renderCartItems();
    showToast('Товар удален из корзины', 'success');
}

function saveCart() {
    localStorage.setItem('playerok_cart', JSON.stringify(cart));
}

function updateCartUI() {
    cartCount.textContent = cart.length;
}

function renderCartItems() {
    cartItemsList.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<p style="text-align:center; color:var(--text-muted); padding:20px;">Ваша корзина пуста</p>';
        cartTotalPrice.textContent = '0 ₽';
        return;
    }

    cart.forEach(item => {
        total += item.price;
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <div class="cart-item-info">
                <h5>${item.title}</h5>
                <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
            </div>
            <button class="cart-item-remove" aria-label="Удалить товар из корзины" onclick="removeFromCart(${item.id})">Удалить</button>
        `;
        cartItemsList.appendChild(itemDiv);
    });

    cartTotalPrice.textContent = total.toLocaleString() + ' ₽';
}
window.removeFromCart = removeFromCart;

// Управление модальными окнами
function openModal(modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Toast уведомления
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span>${type === 'success' ? '✅' : '⚠️'}</span>
        <span>${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}