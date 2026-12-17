/* Данные каталога кофейни */
const productsData = {
    espresso: [
        { id: 1, title: 'Эспрессо', desc: 'Классический концентрированный кофе с плотной крема.', price: 180, img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80' },
        { id: 2, title: 'Капучино', desc: 'Эспрессо с бархатистой молочной пеной в равных пропорциях.', price: 260, img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80' },
        { id: 3, title: 'Флэт Уайт', desc: 'Двойной эспрессо с нежным взбитым молоком и шелковистой текстурой.', price: 290, img: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80' },
        { id: 4, title: 'Раф Лаванда', desc: 'Авторский раф с натуральным лавандовым сиропом и сливками.', price: 340, img: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80' }
    ],
    alternative: [
        { id: 5, title: 'Фильтр-кофе (V60)', desc: 'Чистый яркий вкус с нотками цитрусов и цветов.', price: 240, img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80' },
        { id: 6, title: 'Аэропресс', desc: 'Плотный насыщенный напиток ручного заваривания.', price: 270, img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80' },
        { id: 7, title: 'Кемекс', desc: 'Сбалансированный кофе с деликатным телом и ароматом.', price: 290, img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80' }
    ],
    beans: [
        { id: 8, title: 'Бразилия Серрадо', desc: 'Нотки молочного шоколада, орехов и карамели. Идеально для эспрессо.', price: 990, img: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&q=80' },
        { id: 9, title: 'Эфиопия Иргачефф', desc: 'Яркий цветочный аромат, бергамот и чайная роза.', price: 1250, img: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&w=600&q=80' },
        { id: 10, title: 'Гватемала Антигуа', desc: 'Плотное тело, нотки пряностей, какао и спелого яблока.', price: 1190, img: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80' }
    ],
    desserts: [
        { id: 11, title: 'Классический круассан', desc: 'Хрустящий слоеный круассан на французском масле.', price: 220, img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80' },
        { id: 12, title: 'Миндальный круассан', desc: 'С нежным франжипаном и миндальными лепестками.', price: 290, img: 'https://images.unsplash.com/photo-1623341214825-9f4f963727da?auto=format&fit=crop&w=600&q=80' },
        { id: 13, title: 'Морковный кейк', desc: 'Пряный бисквит с грецким орехом и кремом чиз.', price: 320, img: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=600&q=80' }
    ]
};

/* Состояние корзины */
let cart = [];

/* DOM элементы */
const productsGrid = document.getElementById('productsGrid');
const tabBtns = document.querySelectorAll('.tab-btn');
const cartBtn = document.getElementById('cartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartItemsContainer = document.getElementById('cartItems');
const cartBadge = document.getElementById('cartBadge');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const burgerBtn = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
const bookingForm = document.getElementById('bookingForm');
const successModal = document.getElementById('successModal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const checkoutBtn = document.getElementById('checkoutBtn');

/* Рендеринг продуктов */
function renderProducts(category) {
    const items = productsData[category] || [];
    productsGrid.innerHTML = items.map(product => `
        <div class="product-card animate-on-scroll">
            <div class="product-card__img">
                <img src="${product.img}" alt="${product.title}" loading="lazy">
            </div>
            <div class="product-card__body">
                <h3 class="product-card__title">${product.title}</h3>
                <p class="product-card__desc">${product.desc}</p>
                <div class="product-card__footer">
                    <span class="price">${product.price} ₽</span>
                    <button class="btn btn--accent btn--sm" onclick="addToCart('${product.title}', ${product.price}, '${product.img}')">В корзину</button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Активируем GSAP анимации для свежеотрендеренных карточек, если доступно
    initScrollAnimations();
}

/* Переключение табов */
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.dataset.tab);
    });
});

/* Управление корзиной */
window.addToCart = function(title, price, img) {
    const existingItem = cart.find(item => item.title === title);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ title, price, img, quantity: 1 });
    }
    updateCart();
    openCart();
};

function updateCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartBadge.textContent = totalCount;
    cartTotalPrice.textContent = `${totalPrice.toLocaleString()} ₽`;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="color: var(--text-muted); text-align: center; margin-top: 40px;">Корзина пуста</p>';
        return;
    }

    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.title}" class="cart-item__img">
            <div class="cart-item__info">
                <div class="cart-item__title">${item.title}</div>
                <div class="cart-item__price">${item.price} ₽</div>
                <div class="cart-item__controls">
                    <button onclick="changeQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>
            </div>
            <button class="cart-item__remove" onclick="removeFromCart(${index})">Удалить</button>
        </div>
    `).join('');
}

window.changeQuantity = function(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    updateCart();
};

window.removeFromCart = function(index) {
    cart.splice(index, 1);
    updateCart();
};

function openCart() {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
}

function closeCart() {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

/* Мобильное меню */
burgerBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    burgerBtn.classList.toggle('active');
});

document.querySelectorAll('.mobile-link, .mobile-cta').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        burgerBtn.classList.remove('active');
    });
});

/* Обработка бронирования */
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    modalTitle.textContent = 'Столик успешно забронирован!';
    modalText.textContent = `${name}, мы ждем вас в назначенное время. Подтверждение отправлено по SMS.`;
    successModal.classList.add('active');
    bookingForm.reset();
});

/* Оформление заказа */
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return;
    modalTitle.textContent = 'Заказ успешно оформлен!';
    modalText.textContent = `Ваш заказ передан бариста. Скоро он будет готов к выдаче.`;
    cart = [];
    updateCart();
    closeCart();
    successModal.classList.add('active');
});

modalClose.addEventListener('click', () => {
    successModal.classList.remove('active');
});

successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
        successModal.classList.remove('active');
    }
});

/* GSAP Motion Engine & Counters */
function initScrollAnimations() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    if (typeof gsap !== 'undefined') {
        // Анимация появления блоков при прокрутке
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        animatedElements.forEach(el => {
            if (!el.dataset.animated) {
                el.dataset.animated = 'true';
                gsap.fromTo(el, 
                    { opacity: 0, y: 30 }, 
                    { 
                        opacity: 1, 
                        y: 0, 
                        duration: 0.8, 
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 85%',
                            once: true
                        }
                    }
                );
            }
        });
    }
}

function initCounters() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const counters = document.querySelectorAll('[data-count]');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-count');
        const suffix = counter.getAttribute('data-suffix') || '';
        
        const updateCount = () => {
            const count = +counter.innerText.replace(/[^0-9.]/g, '');
            const increment = target / 50;

            if (count < target) {
                counter.innerText = Math.ceil(count + increment) + suffix;
                setTimeout(updateCount, 30);
            } else {
                counter.innerText = target + suffix;
            }
        };

        // Запускаем счетчик, когда элемент виден на экране
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCount();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(counter);
    });
}

/* Инициализация */
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('espresso');
    updateCart();

    // Установка минимальной даты для брони сегодняшним днем
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.value = today;
        dateInput.min = today;
    }

    // Инициализация анимаций и счетчиков
    setTimeout(() => {
        initCounters();
        initScrollAnimations();
    }, 100);
});
