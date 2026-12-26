/* База данных продуктов (Кофе в зернах) */
const beansProducts = [
    {
        id: 'bean-1',
        name: 'Эфиопия Иргачефф G1',
        origin: 'Эфиопия',
        notes: 'Цитрусовые ноты, бергамот, жасмин',
        price250: 790,
        price1000: 2790,
        image: 'https://images.unsplash.com/photo-1611854779393-1b2da9d401fe?q=80&w=600&auto=format&fit=crop',
        tag: 'Микролот'
    },
    {
        id: 'bean-2',
        name: 'Колумбия Уила Супремо',
        origin: 'Колумбия',
        notes: 'Молочный шоколад, карамель, красное яблоко',
        price250: 720,
        price1000: 2550,
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop',
        tag: 'Хит продаж'
    },
    {
        id: 'bean-3',
        name: 'Кения Ньери АА',
        origin: 'Кения',
        notes: 'Черная смородина, грейпфрут, патока',
        price250: 890,
        price1000: 3190,
        image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600&auto=format&fit=crop',
        tag: 'Яркий вкус'
    },
    {
        id: 'bean-4',
        name: 'Гватемала Антигуа',
        origin: 'Гватемала',
        notes: 'Пряный шоколад, фундук, нотки табака',
        price250: 750,
        price1000: 2690,
        image: 'https://images.unsplash.com/photo-1587049352847-4a222e784d38?q=80&w=600&auto=format&fit=crop',
        tag: 'Сбалансированный'
    },
    {
        id: 'bean-5',
        name: 'Эфиопия Сидамо Натуральная',
        origin: 'Эфиопия',
        notes: 'Ягодный джем, черника, клубника',
        price250: 810,
        price1000: 2890,
        image: 'https://images.unsplash.com/photo-1589396245899-2a818318e888?q=80&w=600&auto=format&fit=crop',
        tag: 'Анаэробная'
    },
    {
        id: 'bean-6',
        name: 'Колумбия Кастильо Бленд',
        origin: 'Колумбия',
        notes: 'Жареный миндаль, какао, цедра апельсина',
        price250: 680,
        price1000: 2390,
        image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=600&auto=format&fit=crop',
        tag: 'Классика'
    }
];

/* Меню кофейни по категориям */
const cafeMenu = {
    classic: [
        { name: 'Эспрессо / Доппио', price: '220 ₽', desc: 'Насыщенный шот с плотной крема', img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=400&auto=format&fit=crop' },
        { name: 'Капучино', price: '320 / 380 ₽', desc: 'Классический баланс эспрессо и бархатного молока', img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=400&auto=format&fit=crop' },
        { name: 'Флэт Уайт', price: '360 ₽', desc: 'Двойной ристретто с шелковистым молоком', img: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?q=80&w=400&auto=format&fit=crop' },
        { name: 'Американо / Фильтр-кофе', price: '240 ₽', desc: 'Свежезаваренный кофе из зерен недели', img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=400&auto=format&fit=crop' }
    ],
    author: [
        { name: 'Раф Цитрусовая Лаванда', price: '420 ₽', desc: 'Авторский раф с лавандовым сиропом и цедрой', img: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=400&auto=format&fit=crop' },
        { name: 'Бамбл кофе с апельсином', price: '390 ₽', desc: 'Эспрессо, свежевыжатый сок, карамель', img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=400&auto=format&fit=crop' },
        { name: 'Матча Латте на кокосовом', price: '410 ₽', desc: 'Японская церемониальная матча', img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=400&auto=format&fit=crop' },
        { name: 'Эспрессо Тоник с розмарином', price: '380 ₽', desc: 'Освежающий микс с хвойной ноткой', img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=400&auto=format&fit=crop' }
    ],
    breakfast: [
        { name: 'Авокадо тост с яйцом пашот', price: '520 ₽', desc: 'На ремесленном бриоше с семенами тыквы', img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=400&auto=format&fit=crop' },
        { name: 'Сырники из фермерского творога', price: '460 ₽', desc: 'С ягодами и кремом из ванильной рикотты', img: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?q=80&w=400&auto=format&fit=crop' },
        { name: 'Бранч-бокс с лососем', price: '690 ₽', desc: 'Слабосоленый лосось, авокадо, яйцо, микс салата', img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=400&auto=format&fit=crop' }
    ],
    desserts: [
        { name: 'Миндальный круассан', price: '290 ₽', desc: 'Слоёная выпечка с франжипаном и лепестками миндаля', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=400&auto=format&fit=crop' },
        { name: 'Чизкейк Баскский', price: '390 ₽', desc: 'Нежный обгорелый чизкейк с карамельной ноткой', img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=400&auto=format&fit=crop' },
        { name: 'Морковный тарт с пеканом', price: '350 ₽', desc: 'Пряный бисквит с кремом чиз', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=400&auto=format&fit=crop' }
    ]
};

/* Состояние корзины */
let cart = [];

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initBeansCatalog();
    initCafeMenu();
    initSubscriptionCalculator();
    initBookingForm();
    initCartDrawer();
});

/* Мобильное меню */
function initMobileMenu() {
    const toggleBtn = document.getElementById('mobileToggle');
    const drawer = document.getElementById('mobileDrawer');
    const closeBtn = document.getElementById('drawerClose');
    const links = document.querySelectorAll('.drawer-link');

    toggleBtn.addEventListener('click', () => {
        drawer.classList.add('active');
    });

    closeBtn.addEventListener('click', () => {
        drawer.classList.remove('active');
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            drawer.classList.remove('active');
        });
    });
}

/* Каталог зерна */
function initBeansCatalog() {
    const grid = document.getElementById('beansProductGrid');
    const searchInput = document.getElementById('beanSearchInput');
    const filterBtns = document.querySelectorAll('.filter-pill');
    const emptyState = document.getElementById('emptyBeansState');

    let currentOrigin = 'all';
    let searchQuery = '';

    function render() {
        grid.innerHTML = '';
        
        const filtered = beansProducts.filter(item => {
            const matchOrigin = currentOrigin === 'all' || item.origin === currentOrigin;
            const query = searchQuery.toLowerCase();
            const matchSearch = item.name.toLowerCase().includes(query) || item.notes.toLowerCase().includes(query) || item.origin.toLowerCase().includes(query);
            return matchOrigin && matchSearch;
        });

        if (filtered.length === 0) {
            emptyState.style.display = 'block';
            return;
        } else {
            emptyState.style.display = 'none';
        }

        filtered.forEach(product => {
            const card = document.createElement('article');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-img-wrap">
                    <span class="product-tag">${product.tag}</span>
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>
                <div class="product-content">
                    <span class="product-origin">${product.origin}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-notes">${product.notes}</p>
                    <div class="weight-select-group">
                        <button class="weight-btn active" data-weight="250" data-id="${product.id}">250 г</button>
                        <button class="weight-btn" data-weight="1000" data-id="${product.id}">1 кг</button>
                    </div>
                    <div class="product-meta">
                        <span class="product-price" id="price-${product.id}">${product.price250} ₽</span>
                        <button class="btn btn-primary-outline add-to-cart-btn" data-id="${product.id}">В корзину</button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });

        // Обработчики веса
        grid.querySelectorAll('.weight-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const weight = e.target.getAttribute('data-weight');
                
                // Переключение активной кнопки в группе
                const group = e.target.parentElement;
                group.querySelectorAll('.weight-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');

                const prod = beansProducts.find(p => p.id === id);
                const priceEl = document.getElementById(`price-${id}`);
                if (prod && priceEl) {
                    priceEl.textContent = (weight === '1000' ? prod.price1000 : prod.price250) + ' ₽';
                }
            });
        });

        // Обработчики добавления в корзину
        grid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const prodCard = e.target.closest('.product-card');
                const activeWeightBtn = prodCard.querySelector('.weight-btn.active');
                const weight = activeWeightBtn.getAttribute('data-weight');
                
                const prod = beansProducts.find(p => p.id === id);
                const price = weight === '1000' ? prod.price1000 : prod.price250;
                const weightLabel = weight === '1000' ? '1 кг' : '250 г';

                addToCart({
                    id: `${prod.id}-${weight}`,
                    name: `${prod.name} (${weightLabel})`,
                    price: price,
                    weight: weightLabel
                });
            });
        });
    }

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim();
        render();
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentOrigin = e.target.getAttribute('data-origin');
            render();
        });
    });

    render();
}

/* Меню кофейни (табы) */
function initCafeMenu() {
    const tabs = document.querySelectorAll('#menuTabs .tab-btn');
    const grid = document.getElementById('menuItemsGrid');

    function renderCategory(catKey) {
        const items = cafeMenu[catKey] || [];
        grid.innerHTML = '';
        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'menu-item-card';
            card.innerHTML = `
                <img src="${item.img}" alt="${item.name}" class="menu-item-img" loading="lazy">
                <div class="menu-item-info">
                    <div class="menu-item-header">
                        <h4 class="menu-item-title">${item.name}</h4>
                        <span class="menu-item-price">${item.price}</span>
                    </div>
                    <p class="menu-item-desc">${item.desc}</p>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            tabs.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            renderCategory(e.target.getAttribute('data-category'));
        });
    });

    renderCategory('classic');
}

/* Калькулятор подписки */
function initSubscriptionCalculator() {
    const range = document.getElementById('cupsPerDay');
    const display = document.getElementById('cupsCountDisplay');
    const weightEl = document.getElementById('recWeight');
    const priceEl = document.getElementById('calcTotalPrice');
    const subBtn = document.getElementById('subscribeBtn');

    function updateCalc() {
        const cups = parseInt(range.value);
        let weightText = '';
        let price = 0;

        display.textContent = `${cups} чашк${cups === 1 ? 'а' : cups < 5 ? 'и' : 'ей'} в день`;

        if (cups <= 1) {
            weightText = '250 г / 2 недели';
            price = 720;
        } else if (cups <= 2) {
            weightText = '500 г / 2 недели';
            price = 1190;
        } else if (cups <= 4) {
            weightText = '1 кг / 2 недели';
            price = 2290;
        } else {
            weightText = '1 кг / неделя';
            price = 2490;
        }

        weightEl.textContent = weightText;
        priceEl.textContent = price + ' ₽ / отпр.';
    }

    range.addEventListener('input', updateCalc);
    updateCalc();

    subBtn.addEventListener('click', () => {
        showModal('Подписка оформлена (Демо)!', 'Спасибо! Это демонстрационный режим без списания средств. Подтверждение симуляции отправлено.');
    });
}

/* Бронирование столика */
function initBookingForm() {
    const form = document.getElementById('bookingForm');
    // Установим минимальную дату сегодня
    const dateInput = document.getElementById('bookDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
        dateInput.value = today;
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('bookName').value;
        const time = document.getElementById('bookTime').value;
        const guests = document.getElementById('bookGuests').value;

        if (!time) {
            alert('Пожалуйста, выберите время');
            return;
        }

        showModal('Столик забронирован (Демо)!', `${name}, мы ждём вас! Демо-бронь на ${guests} гостей подтверждена на ${time}. Данные не передавались на сервер.`);
        form.reset();
        if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];
    });
}

/* Корзина и Drawer */
function initCartDrawer() {
    const toggleBtn = document.getElementById('cartToggleBtn');
    const backdrop = document.getElementById('cartBackdrop');
    const drawer = document.getElementById('cartDrawer');
    const closeBtn = document.getElementById('cartCloseBtn');
    const emptyGoBtn = document.getElementById('emptyCartGoBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');

    function openCart() {
        backdrop.classList.add('active');
        drawer.classList.add('active');
        renderCart();
    }

    function closeCart() {
        backdrop.classList.remove('active');
        drawer.classList.remove('active');
    }

    toggleBtn.addEventListener('click', openCart);
    backdrop.addEventListener('click', closeCart);
    closeBtn.addEventListener('click', closeCart);
    if (emptyGoBtn) emptyGoBtn.addEventListener('click', closeCart);

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        closeCart();
        showModal('Заказ принят (Демо)!', 'Спасибо за покупку в Aroma & Craft! Это статический демонстрационный режим, платежи и заказы не обрабатываются сервером.');
        cart = [];
        updateCartBadge();
    });
}

function addToCart(item) {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            ...item,
            qty: 1
        });
    }
    updateCartBadge();
    showToast(`Товар добавлен в корзину`);
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
    badge.textContent = totalQty;
}

function renderCart() {
    const container = document.getElementById('cartItemsContainer');
    const footer = document.getElementById('cartFooter');
    const totalPriceEl = document.getElementById('cartTotalPrice');

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <p>Ваша корзина пока пуста</p>
                <a href="#beans" class="btn btn-primary" onclick="document.getElementById('cartBackdrop').click();">Перейти к покупкам</a>
            </div>
        `;
        footer.style.display = 'none';
        return;
    }

    footer.style.display = 'block';
    container.innerHTML = '';
    let totalSum = 0;

    cart.forEach(item => {
        totalSum += item.price * item.qty;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-meta">${item.price} ₽ × ${item.qty}</div>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="changeQty('${item.id}', -1)">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
                <button class="cart-item-remove" onclick="removeItem('${item.id}')">Удалить</button>
            </div>
        `;
        container.appendChild(div);
    });

    totalPriceEl.textContent = totalSum + ' ₽';
}

window.changeQty = function(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
    }
    updateCartBadge();
    renderCart();
};

window.removeItem = function(id) {
    cart = cart.filter(i => i.id !== id);
    updateCartBadge();
    renderCart();
};

/* Модальные окна и Toast */
function showModal(title, text) {
    const overlay = document.getElementById('modalOverlay');
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalText').textContent = text;
    overlay.classList.add('active');

    const closeBtn = document.getElementById('modalCloseBtn');
    const closeFn = () => {
        overlay.classList.remove('active');
        closeBtn.removeEventListener('click', closeFn);
    };
    closeBtn.addEventListener('click', closeFn);
}

function showToast(text) {
    const toast = document.getElementById('toastNotification');
    document.getElementById('toastText').textContent = text;
    toast.classList.add('active');
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}