/* ==================================================
   NOIR COFFEE — Full E-commerce Application JS
   ================================================== */

// База данных 12 премиальных товаров specialty-кофейни
const productsData = [
    {
        id: 1,
        title: "Эфиопия Сидамо Micro-lot",
        category: "beans",
        price: 1450,
        rating: 4.9,
        weight: "250 г",
        roast: "Светлая (Light)",
        process: "Мытая (Washed)",
        notes: "Бергамот, жасмин, спелый персик",
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop",
        badge: "Хит продаж",
        description: "Элегантный моносорт с высокогорных ферм региона Сидамо. Обладает изысканным цветочным ароматом с яркими нотами бергамота и сочного персика. Идеально для воронки (V60) и фильтра."
    },
    {
        id: 2,
        title: "Колумбия Супремо Dark Roast",
        category: "beans",
        price: 1390,
        rating: 4.8,
        weight: "250 г",
        roast: "Тёмная (Dark)",
        process: "Натуральная",
        notes: "Тёмный шоколад, карамель, грецкий орех",
        image: "https://images.unsplash.com/photo-1587049352847-4a222e784d38?q=80&w=800&auto=format&fit=crop",
        badge: "Премиум",
        description: "Насыщенный бленд отборных колумбийских зерен глубокой обжарки. Плотное тело, ноты горького шоколада и приятная карамельная сладость на послевкусии. Создан для эспрессо."
    },
    {
        id: 3,
        title: "Гватемала Антигуа Single Origin",
        category: "beans",
        price: 1520,
        rating: 5.0,
        weight: "250 г",
        roast: "Средняя (Medium)",
        process: "Мытая",
        notes: "Красное яблоко, корица, молочный шоколад",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop",
        badge: "Новинка",
        description: "Вулканические почвы региона Антигуа дарят этому кофе сложный дымный аромат с нотками пряностей, спелого красного яблока и нежного молочного шоколада."
    },
    {
        id: 4,
        title: "Кения Ньери AA Micro-lot",
        category: "beans",
        price: 1680,
        rating: 4.9,
        weight: "250 г",
        roast: "Светлая",
        process: "Мытая",
        notes: "Черная смородина, грейпфрут, гибискус",
        image: "https://images.unsplash.com/photo-1610632380989-68fef40dda67?q=80&w=800&auto=format&fit=crop",
        badge: "Редкий лот",
        description: "Легендарный кенийский кофе крупного калибра AA. Выраженная винная кислинка, ноты черной смородины и освежающий цитрусовый профиль для ценителей кислотного кофе."
    },
    {
        id: 5,
        title: "Бразилия Серьядо (Дрип-пакеты, 10 шт)",
        category: "drip",
        price: 990,
        rating: 4.7,
        weight: "10 шт х 12г",
        roast: "Средняя",
        process: "Натуральная",
        notes: "Жареный фундук, какао-бобы, ваниль",
        image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop",
        badge: "Удобно",
        description: "Набор порционных дрип-пакетов для заваривания прямо в чашке. Никакого оборудования — только свежемолотый бразильский кофе с ароматом фундука и ванили в любом месте."
    },
    {
        id: 6,
        title: "Коста-Рика Тарразу (Дрип-пакеты, 10 шт)",
        category: "drip",
        price: 1050,
        rating: 4.8,
        weight: "10 шт х 12г",
        roast: "Средняя",
        process: "Хани (Honey)",
        notes: "Мёд, красный апельсин, нуга",
        image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=800&auto=format&fit=crop",
        badge: "Хит",
        description: "Кофе обработок методом Honey с ярким медовым телом и нотками сладкого апельсина. Удобный формат дрип-пакетов для путешествий и офиса."
    },
    {
        id: 7,
        title: "Эфиопия Иргачеффе (Дрип-пакеты, 10 шт)",
        category: "drip",
        price: 1100,
        rating: 4.9,
        weight: "10 шт х 12г",
        roast: "Светлая",
        process: "Мытая",
        notes: "Лимонник, бергамот, чайная роза",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop",
        badge: "Премиум",
        description: "Цветочная классика в порционном формате. Иргачеффе в дрип-пакетах раскрывается нотами лимонника и чайной розы при заваривании обычной горячей водой."
    },
    {
        id: 8,
        title: "Пуровер Hario V60 (Медь + Стекло)",
        category: "accessories",
        price: 3490,
        rating: 5.0,
        weight: "0.4 кг",
        roast: "Оборудование",
        process: "Япония",
        notes: "Профессиональный инструмент",
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=800&auto=format&fit=crop",
        badge: "Pro",
        description: "Легендарная воронка Hario V60 из термостойкого стекла с медным держателем. Обеспечивает идеальную экстракцию и чистый вкус specialty кофе."
    },
    {
        id: 9,
        title: "Электрическая кофемолка Fellow Ode Gen 2",
        category: "accessories",
        price: 18900,
        rating: 4.9,
        weight: "4.6 кг",
        roast: "Оборудование",
        process: "США / Китай",
        notes: "Жернова 64мм",
        image: "https://images.unsplash.com/photo-1589396340552-eb87b134e21d?q=80&w=800&auto=format&fit=crop",
        badge: "Top",
        description: "Профессиональная домашняя кофемолка с плоскими стальными жерновами 64 мм. 31 степень помола для альтернативных способов заваривания."
    },
    {
        id: 10,
        title: "Керамическая чашка NOIR Signature (300 мл)",
        category: "accessories",
        price: 1250,
        rating: 4.8,
        weight: "300 г",
        roast: "Посуда",
        process: "Ручная работа",
        notes: "Матовый графит",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop",
        badge: "Эксклюзив",
        description: "Фирменная толстостенная чашка ручной работы в фирменном матово-графитовом исполнении NOIR COFFEE. Отлично держит температуру напитка."
    },
    {
        id: 11,
        title: "Подарочный набор «The Noir Collection»",
        category: "sets",
        price: 4800,
        rating: 5.0,
        weight: "3 x 250г + Ложка",
        roast: "Ассорти",
        process: "Подарок",
        notes: "Три моносорта + стальная мерная ложка",
        image: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?q=80&w=800&auto=format&fit=crop",
        badge: "Подарок",
        description: "Элегантная подарочная коробка, включающая 3 топовых моносорта зёрен (Эфиопия, Колумбия, Кения) по 250г и фирменную стальную мерную ложку с гравировкой."
    },
    {
        id: 12,
        title: "Подарочный набор для пуровера (V60 + Чайник)",
        category: "sets",
        price: 6500,
        rating: 4.9,
        weight: "Комплект",
        roast: "Набор бариста",
        process: "Ready to Brew",
        notes: "Воронка, чайник с узким носиком, фильтры",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop",
        badge: "Хит подарков",
        description: "Готовый набор для домашнего бариста: стеклянная воронка V60, специальный чайник с узким носиком для контроля пролива и пачка бумажных фильтров."
    }
];

// Состояние приложения
let cart = JSON.parse(localStorage.getItem('noir_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('noir_wishlist')) || [];
let currentCategory = 'all';
let currentSearch = '';
let currentSort = 'default';

// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', () => {
    initCounters();
    renderProducts();
    updateBadges();
    initEventListeners();
});

// Анимированные счетчики в Hero
function initCounters() {
    const counters = document.querySelectorAll('.stat-num');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-count');
        let count = 0;
        const speed = target / 30;
        const updateCount = () => {
            count += speed;
            if (count < target) {
                counter.innerText = Math.ceil(count);
                setTimeout(updateCount, 40);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
}

// Рендеринг карточек товаров
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const emptyState = document.getElementById('emptySearch');
    
    // Фильтрация
    let filtered = productsData.filter(item => {
        const matchesCat = currentCategory === 'all' || item.category === currentCategory;
        const matchesSearch = item.title.toLowerCase().includes(currentSearch.toLowerCase()) || 
                              item.notes.toLowerCase().includes(currentSearch.toLowerCase()) ||
                              item.description.toLowerCase().includes(currentSearch.toLowerCase());
        return matchesCat && matchesSearch;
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
        grid.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    } else {
        emptyState.style.display = 'none';
    }

    grid.innerHTML = filtered.map(product => {
        const isWishlisted = wishlist.some(id => id === product.id);
        return `
            <div class="product-card" data-id="${product.id}">
                <div class="product-img-wrap">
                    <span class="product-badge">${product.badge}</span>
                    <button class="wishlist-toggle ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id}, event)" title="В избранное" aria-label="В избранное">
                        <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                    <img src="${product.image}" alt="${product.title}" loading="lazy">
                </div>
                <div class="product-info">
                    <div class="product-meta">
                        <span>${product.category === 'beans' ? product.weight : product.category}</span>
                        <span><i class="fas fa-star" style="color: var(--accent-gold);"></i> ${product.rating}</span>
                    </div>
                    <h3 class="product-title" onclick="openProductModal(${product.id})">${product.title}</h3>
                    <p class="product-desc">${product.notes}</p>
                    <div class="product-footer">
                        <span class="product-price">${product.price} ₽</span>
                        <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                            <i class="fas fa-shopping-bag"></i> В корзину
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Обработчики событий
function initEventListeners() {
    // Мобильное меню
    const mobileMenu = document.getElementById('mobileMenu');
    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
        mobileMenu.classList.add('active');
        mobileMenu.setAttribute('aria-hidden', 'false');
    });
    document.getElementById('closeMobileMenu').addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        mobileMenu.setAttribute('aria-hidden', 'true');
    });
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileMenu.setAttribute('aria-hidden', 'true');
        });
    });

    // Категории
    document.querySelectorAll('.cat-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.getAttribute('data-category');
            renderProducts();
        });
    });

    // Поиск
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        renderProducts();
    });

    // Сортировка
    const sortSelect = document.getElementById('sortSelect');
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });

    // Сброс фильтров
    const resetBtn = document.getElementById('resetFilterBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            currentCategory = 'all';
            currentSearch = '';
            searchInput.value = '';
            document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
            document.querySelector('.cat-tab[data-category="all"]').classList.add('active');
            renderProducts();
        });
    }

    // Модальное окно поиска
    const searchModal = document.getElementById('searchModal');
    document.getElementById('searchTriggerBtn').addEventListener('click', () => {
        searchModal.classList.add('active');
        searchModal.setAttribute('aria-hidden', 'false');
        document.getElementById('modalSearchInput').focus();
    });
    document.getElementById('closeSearchModal').addEventListener('click', () => {
        searchModal.classList.remove('active');
        searchModal.setAttribute('aria-hidden', 'true');
    });

    const modalSearchInput = document.getElementById('modalSearchInput');
    modalSearchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const resultsList = document.getElementById('modalSearchResults');
        if (!query) {
            resultsList.innerHTML = '';
            return;
        }
        const matches = productsData.filter(p => p.title.toLowerCase().includes(query) || p.notes.toLowerCase().includes(query));
        resultsList.innerHTML = matches.map(p => `
            <div class="search-result-item" onclick="openProductModal(${p.id}); document.getElementById('searchModal').classList.remove('active');">
                <img src="${p.image}" class="search-result-img" alt="">
                <div>
                    <strong>${p.title}</strong>
                    <div style="color: var(--accent-gold); font-size: 13px;">${p.price} ₽</div>
                </div>
            </div>
        `).join('');
    });

    // Корзина Drawer
    const cartDrawer = document.getElementById('cartDrawer');
    document.getElementById('cartBtn').addEventListener('click', () => {
        renderCartItems();
        cartDrawer.classList.add('active');
        cartDrawer.setAttribute('aria-hidden', 'false');
    });
    document.getElementById('closeCartBtn').addEventListener('click', () => {
        cartDrawer.classList.remove('active');
        cartDrawer.setAttribute('aria-hidden', 'true');
    });

    // Избранное Drawer
    const wishlistDrawer = document.getElementById('wishlistDrawer');
    document.getElementById('wishlistBtn').addEventListener('click', () => {
        renderWishlistItems();
        wishlistDrawer.classList.add('active');
        wishlistDrawer.setAttribute('aria-hidden', 'false');
    });
    document.getElementById('closeWishlistBtn').addEventListener('click', () => {
        wishlistDrawer.classList.remove('active');
        wishlistDrawer.setAttribute('aria-hidden', 'true');
    });

    // Кнопка оформления заказа
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Корзина пуста');
            return;
        }
        showToast('Заказ успешно оформлен! Спасибо за покупку в NOIR COFFEE.');
        cart = [];
        saveCart();
        updateBadges();
        renderCartItems();
        cartDrawer.classList.remove('active');
        cartDrawer.setAttribute('aria-hidden', 'true');
    });

    // Форма контактов
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('formSuccessMsg').style.display = 'flex';
        setTimeout(() => {
            document.getElementById('formSuccessMsg').style.display = 'none';
            document.getElementById('contactForm').reset();
        }, 4000);
        showToast('Сообщение отправлено!');
    });

    // Форма подписки футер
    document.getElementById('subForm').addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('subSuccess').style.display = 'block';
        setTimeout(() => {
            document.getElementById('subSuccess').style.display = 'none';
            document.getElementById('subForm').reset();
        }, 4000);
        showToast('Вы успешно подписались на рассылку!');
    });

    // Закрытие модальных окон по клику вне
    window.addEventListener('click', (e) => {
        const pModal = document.getElementById('productModal');
        if (e.target === pModal) {
            pModal.classList.remove('active');
            pModal.setAttribute('aria-hidden', 'true');
        }
        if (e.target === searchModal) {
            searchModal.classList.remove('active');
            searchModal.setAttribute('aria-hidden', 'true');
        }
    });
}

// Добавление в корзину
function addToCart(productId, grind = 'Зерно') {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = cart.findIndex(item => item.id === productId && item.grind === grind);
    if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            grind: grind,
            quantity: 1
        });
    }

    saveCart();
    updateBadges();
    showToast(`Товар "${product.title}" добавлен в корзину`);
}

function saveCart() {
    localStorage.setItem('noir_cart', JSON.stringify(cart));
}

function updateBadges() {
    const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartBadge').innerText = totalCartItems;
    document.getElementById('cartCountHeader').innerText = totalCartItems;

    document.getElementById('wishlistBadge').innerText = wishlist.length;
    document.getElementById('wishlistCountHeader').innerText = wishlist.length;
}

// Рендеринг корзины
function renderCartItems() {
    const list = document.getElementById('cartItemsList');
    const totalPriceEl = document.getElementById('cartTotalPrice');

    if (cart.length === 0) {
        list.innerHTML = `
            <div class="empty-cart-state">
                <i class="fas fa-shopping-bag"></i>
                <p>Ваша корзина пуста</p>
            </div>
        `;
        totalPriceEl.innerText = '0 ₽';
        return;
    }

    let total = 0;
    list.innerHTML = cart.map((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        return `
            <div class="cart-item">
                <img src="${item.image}" class="cart-item-img" alt="">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div style="font-size: 12px; color: var(--text-muted);">Помол: ${item.grind}</div>
                    <div class="cart-item-price">${item.price} ₽</div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="changeQty(${index}, -1)" aria-label="Уменьшить количество">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQty(${index}, 1)" aria-label="Увеличить количество">+</button>
                        <button class="remove-item-btn" onclick="removeFromCart(${index})" aria-label="Удалить товар"><i class="fas fa-trash-alt"></i></button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    totalPriceEl.innerText = `${total.toLocaleString()} ₽`;
}

function changeQty(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
    updateBadges();
    renderCartItems();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateBadges();
    renderCartItems();
}

// Избранное
function toggleWishlist(productId, event) {
    if (event) event.stopPropagation();
    const index = wishlist.indexOf(productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast('Товар удален из избранного');
    } else {
        wishlist.push(productId);
        showToast('Товар добавлен в избранное');
    }
    localStorage.setItem('noir_wishlist', JSON.stringify(wishlist));
    updateBadges();
    renderProducts();
    renderWishlistItems();
}

function renderWishlistItems() {
    const list = document.getElementById('wishlistItemsList');
    if (wishlist.length === 0) {
        list.innerHTML = `
            <div class="empty-cart-state">
                <i class="far fa-heart"></i>
                <p>В избранном пока ничего нет</p>
            </div>
        `;
        return;
    }

    const items = productsData.filter(p => wishlist.includes(p.id));
    list.innerHTML = items.map(product => `
        <div class="cart-item">
            <img src="${product.image}" class="cart-item-img" alt="">
            <div class="cart-item-info">
                <div class="cart-item-title">${product.title}</div>
                <div class="cart-item-price">${product.price} ₽</div>
                <div style="margin-top: 8px; display: flex; gap: 10px;">
                    <button class="btn btn-primary" style="padding: 6px 12px; font-size: 11px;" onclick="addToCart(${product.id}); toggleWishlist(${product.id})">В корзину</button>
                    <button class="remove-item-btn" onclick="toggleWishlist(${product.id})"><i class="fas fa-trash-alt"></i> Убрать</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Подробная карточка товара (Модальное окно)
function openProductModal(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('productModal');
    const body = document.getElementById('modalBody');

    body.innerHTML = `
        <div class="modal-img-col">
            <img src="${product.image}" alt="${product.title}">
        </div>
        <div class="modal-info-col">
            <span class="section-tag">${product.badge} • ${product.weight}</span>
            <h2 class="modal-title">${product.title}</h2>
            <div class="modal-price">${product.price} ₽</div>
            <p class="modal-desc">${product.description}</p>
            <div style="margin-bottom: 20px; font-size: 13px; color: var(--text-muted);">
                <div><strong>Степень обжарки:</strong> ${product.roast}</div>
                <div><strong>Способ обработки:</strong> ${product.process}</div>
                <div><strong>Вкусовые ноты:</strong> ${product.notes}</div>
            </div>
            ${product.category === 'beans' ? `
                <div class="modal-options">
                    <label>Выберите помол:</label>
                    <div class="grind-options" id="grindOptions">
                        <button class="grind-btn active" data-grind="Зерно">Зерно</button>
                        <button class="grind-btn" data-grind="Эспрессо">Эспрессо</button>
                        <button class="grind-btn" data-grind="Фильтр / V60">Фильтр / V60</button>
                        <button class="grind-btn" data-grind="Френч-пресс">Френч-пресс</button>
                    </div>
                </div>
            ` : ''}
            <button class="btn btn-primary btn-full" id="modalAddBtn">
                <i class="fas fa-shopping-bag"></i> Добавить в корзину
            </button>
        </div>
    `;

    let selectedGrind = 'Зерно';
    if (product.category === 'beans') {
        document.querySelectorAll('.grind-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.grind-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                selectedGrind = e.target.getAttribute('data-grind');
            });
        });
    }

    document.getElementById('modalAddBtn').addEventListener('click', () => {
        addToCart(product.id, selectedGrind);
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
    });
    
    document.getElementById('closeModalBtn').onclick = () => {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
    };

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
}

// Функция хелпер для глобального вызова из футера
function filterByCategory(cat) {
    currentCategory = cat;
    document.querySelectorAll('.cat-tab').forEach(t => {
        if (t.getAttribute('data-category') === cat) {
            t.classList.add('active');
        } else {
            t.classList.remove('active');
        }
    });
    renderProducts();
    const catalogSec = document.getElementById('catalog');
    if (catalogSec) catalogSec.scrollIntoView({ behavior: 'smooth' });
}

// Toast уведомления
function showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas fa-check-circle"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}