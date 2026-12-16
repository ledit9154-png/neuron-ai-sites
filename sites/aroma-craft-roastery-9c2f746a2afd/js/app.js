/* База данных продуктов кофейни */
const products = [
    {
        id: 1,
        name: "Эфиопия Сидамо",
        category: "beans",
        tag: "Зерно 250г",
        notes: "Ноты жасмина, бергамона и персика",
        desc: "Легкий и яркий моносорт натуральной обработки с фруктовым букетом и цитрусовой кислинкой.",
        price: 1250,
        image: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Колумбия Уила",
        category: "beans",
        tag: "Зерно 250г",
        notes: "Ноты молочного шоколада и карамели",
        desc: "Сбалансированный кофе с плотным телом, сладким карамельным послевкусием и нотами орехов.",
        price: 1100,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Бразилия Серьядо",
        category: "beans",
        tag: "Зерно 250г",
        notes: "Ноты жареного фундука и какао",
        desc: "Классическая бразильская арабика с минимальной кислинкой, идеальна для эспрессо и гейзерной кофеварки.",
        price: 980,
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Дрип-пакеты Кения АА",
        category: "drip",
        tag: "Коробка 5 шт",
        notes: "Ноты черной смородины и томата",
        desc: "Спешелти кофе в удобном формате. Просто залейте горячей водой в чашке.",
        price: 650,
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "Авторский Раф Лаванда",
        category: "drinks",
        tag: "В кофейне",
        notes: "Цветочный аромат и нежные сливки",
        desc: "Фирменный напиток на двойном эспрессо с натуральным лавандовым сиропом и сливками.",
        price: 420,
        image: "https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 6,
        name: "Флэт Уайт",
        category: "drinks",
        tag: "В кофейне",
        notes: "Двойной эспрессо и шелковистое молоко",
        desc: "Идеальный баланс крепкого кофе и текстурного вспененного молока без лишней пены.",
        price: 360,
        image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 7,
        name: "Круассан миндальный",
        category: "desserts",
        tag: "Выпечка",
        notes: "Хрустящая корочка и крем франжипан",
        desc: "Свежеиспеченный слоеный круассан с щедрой начинкой из миндального крема и лепестками миндаля.",
        price: 310,
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 8,
        name: "Матэ-Тарталетка с юдзу",
        category: "desserts",
        tag: "Десерт",
        notes: "Цитрусовая кислинка и песочное тесто",
        desc: "Изысканный десерт ручной работы с ярким японским цитрусом юдзу и нежным кремом.",
        price: 390,
        image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=600&auto=format&fit=crop"
    }
];

/* Состояние корзины */
let cart = JSON.parse(localStorage.getItem('aroma_cart')) || [];

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    renderProducts(products);
    initFilters();
    initCart();
    initSearch();
    initSubscriptionCalculator();
    initForms();
    initAnimations();
});

/* Навигация и мобильное меню */
function initNavigation() {
    const burgerBtn = document.getElementById('burgerBtn');
    const closeMobileBtn = document.getElementById('closeMobileBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    burgerBtn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
    });

    closeMobileBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });
}

/* Рендер каталога товаров */
function renderProducts(items) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    if (items.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--muted); padding: 40px;">Товары не найдены</p>';
        return;
    }

    grid.innerHTML = items.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="product-tag">${product.tag}</span>
            </div>
            <div class="product-body">
                <h3>${product.name}</h3>
                <div class="product-notes">${product.notes}</div>
                <p class="product-desc">${product.desc}</p>
                <div class="product-footer">
                    <span class="product-price">${product.price} ₽</span>
                    <button class="btn btn-outline add-to-cart-btn" data-id="${product.id}">В корзину</button>
                </div>
            </div>
        </div>
    `).join('');

    // Привязка событий к кнопкам добавления
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            addToCart(id);
        });
    });
}

/* Фильтрация каталога */
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            const filter = e.target.dataset.filter;
            if (filter === 'all') {
                renderProducts(products);
            } else {
                const filtered = products.filter(p => p.category === filter);
                renderProducts(filtered);
            }
        });
    });

    // Быстрые карточки категорий
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const cat = card.dataset.category;
            const targetBtn = document.querySelector(`.filter-btn[data-filter="${cat}"]`);
            if (targetBtn) {
                filterBtns.forEach(b => b.classList.remove('active'));
                targetBtn.classList.add('active');
                renderProducts(products.filter(p => p.category === cat));
            }
        });
    });
}

/* Корзина */
function initCart() {
    const cartOpenBtn = document.getElementById('cartOpenBtn');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartDrawer = document.getElementById('cartDrawer');
    const checkoutBtn = document.getElementById('checkoutBtn');

    cartOpenBtn.addEventListener('click', () => {
        cartDrawer.classList.add('active');
        cartOverlay.classList.add('active');
        updateCartUI();
    });

    const closeCart = () => {
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
    };

    cartCloseBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Ваша корзина пуста');
            return;
        }
        showToast('Заказ успешно оформлен! Спасибо, что выбрали нас.');
        cart = [];
        saveCart();
        updateCartUI();
        closeCart();
    });

    updateCartBadge();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartBadge();
    showToast(`Товар «${product.name}» добавлен в корзину`);

    // Анимация иконки корзины
    const badge = document.getElementById('cartBadge');
    gsap.fromTo(badge, { scale: 1.4 }, { scale: 1, duration: 0.3, ease: 'back.out' });
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    updateCartBadge();
}

function changeQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
            updateCartBadge();
        }
    }
}

function saveCart() {
    localStorage.setItem('aroma_cart', JSON.stringify(cart));
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = totalCount;
}

function updateCartUI() {
    const container = document.getElementById('cartItems');
    const totalPriceEl = document.getElementById('cartTotalPrice');

    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--muted); margin-top: 40px;">Корзина пуста</p>';
        totalPriceEl.textContent = '0 ₽';
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-price">${item.price * item.quantity} ₽</div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Удалить</button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPriceEl.textContent = `${total} ₽`;
}

/* Поиск */
function initSearch() {
    const searchOpenBtn = document.getElementById('searchOpenBtn');
    const searchCloseBtn = document.getElementById('searchCloseBtn');
    const searchModal = document.getElementById('searchModal');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    searchOpenBtn.addEventListener('click', () => {
        searchModal.classList.add('active');
        searchInput.focus();
    });

    searchCloseBtn.addEventListener('click', () => {
        searchModal.classList.remove('active');
    });

    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            searchModal.classList.remove('active');
        }
    });

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query.length === 0) {
            searchResults.innerHTML = '';
            return;
        }

        const matched = products.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.notes.toLowerCase().includes(query) ||
            p.desc.toLowerCase().includes(query)
        );

        if (matched.length === 0) {
            searchResults.innerHTML = '<p style="color: var(--muted); text-align: center; padding: 20px;">Ничего не найдено</p>';
            return;
        }

        searchResults.innerHTML = matched.map(item => `
            <div class="search-result-item" onclick="selectSearchResult(${item.id})">
                <img src="${item.image}" alt="${item.name}">
                <div>
                    <h4 style="font-size: 16px;">${item.name}</h4>
                    <span style="font-size: 13px; color: var(--accent); font-weight: 600;">${item.price} ₽</span>
                </div>
            </div>
        `).join('');
    });
}

function selectSearchResult(id) {
    document.getElementById('searchModal').classList.remove('active');
    const productEl = document.querySelector(`.product-card[data-id="${id}"]`);
    if (productEl) {
        productEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        gsap.fromTo(productEl, { scale: 1 }, { scale: 1.05, duration: 0.3, yoyo: true, repeat: 1 });
    }
}

/* Калькулятор подписки */
function initSubscriptionCalculator() {
    const weightSelect = document.getElementById('subWeight');
    const freqSelect = document.getElementById('subFrequency');
    const priceEl = document.getElementById('subPrice');
    const subscribeBtn = document.getElementById('subSubscribeBtn');

    function calculate() {
        const weight = parseInt(weightSelect.value);
        let basePrice = 1100;
        if (weight === 500) basePrice = 1950;
        if (weight === 1000) basePrice = 3600;

        // Скидка по подписке 15%
        let finalPrice = Math.round(basePrice * 0.85);
        priceEl.textContent = `${finalPrice} ₽ / доставка`;
    }

    weightSelect.addEventListener('change', calculate);
    freqSelect.addEventListener('change', calculate);
    calculate();

    subscribeBtn.addEventListener('click', () => {
        showToast('Подписка успешно оформлена! Первый заказ будет отправлен завтра.');
    });
}

/* Формы и отправка */
function initForms() {
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Заявка принята! Мы свяжемся с вами в ближайшее время.');
            bookingForm.reset();
        });
    }
}

/* Тост */
function showToast(message) {
    const toast = document.getElementById('toastNotification');
    const msgEl = document.getElementById('toastMessage');
    msgEl.textContent = message;

    toast.classList.add('active');
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

/* Анимации GSAP */
function initAnimations() {
    // Проверка prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    gsap.from('.hero-content > *', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out'
    });

    gsap.from('.hero-blob', {
        opacity: 0,
        scale: 0.8,
        duration: 1,
        delay: 0.3,
        ease: 'back.out'
    });
}