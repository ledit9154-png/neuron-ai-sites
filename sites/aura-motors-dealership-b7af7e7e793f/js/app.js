/* Каталог автомобилей */
const carsData = [
    {
        id: 1,
        name: "Porsche 911 Turbo S",
        category: "new",
        brand: "porsche",
        price: 28500000,
        year: 2025,
        power: "650 л.с.",
        acceleration: "2.7 с",
        transmission: "Робот",
        image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1000&auto=format&fit=crop",
        description: "Легендарный немецкий суперкар с невероятной динамикой, полным приводом и непревзойденным комфортом на каждый день."
    },
    {
        id: 2,
        name: "Lamborghini Urus Performante",
        category: "new",
        brand: "lamborghini",
        price: 34000000,
        year: 2024,
        power: "666 л.с.",
        acceleration: "3.3 с",
        transmission: "Автомат",
        image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?q=80&w=1000&auto=format&fit=crop",
        description: "Самый дерзкий и технологичный Super SUV. Увеличенная мощность, карбоновые элементы кузова и трековый режим Corsa."
    },
    {
        id: 3,
        name: "Mercedes-AMG G 63",
        category: "used",
        brand: "mercedes",
        price: 31000000,
        year: 2023,
        power: "585 л.с.",
        acceleration: "4.5 с",
        transmission: "Автомат",
        image: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?q=80&w=1000&auto=format&fit=crop",
        description: "Культовый внедорожник в эксклюзивном исполнении. Прошел полную детейлинг-подготовку, состояние нового автомобиля."
    },
    {
        id: 4,
        name: "Audi RS e-tron GT",
        category: "electro",
        brand: "audi",
        price: 19500000,
        year: 2024,
        power: "646 л.с.",
        acceleration: "3.3 с",
        transmission: "Автомат",
        image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=1000&auto=format&fit=crop",
        description: "Инновационный электрический гран-туризмо с молниеносным откликом на педаль акселератора и футуристичным дизайном."
    },
    {
        id: 5,
        name: "Ferrari F8 Tributo",
        category: "used",
        brand: "ferrari",
        price: 38000000,
        year: 2022,
        power: "720 л.с.",
        acceleration: "2.9 с",
        transmission: "Робот",
        image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=1000&auto=format&fit=crop",
        description: "Шедевр итальянского автопрома с двигателем V8 Bi-turbo. Чистые эмоции, идеальная аэродинамика и коллекционная ценность."
    },
    {
        id: 6,
        name: "Rolls-Royce Ghost Series II",
        category: "new",
        brand: "rolls-royce",
        price: 49000000,
        year: 2025,
        power: "571 л.с.",
        acceleration: "4.8 с",
        transmission: "Автомат",
        image: "https://images.unsplash.com/photo-1631548344607-4256f17e3350?q=80&w=1000&auto=format&fit=crop",
        description: "Воплощение абсолютной роскоши и тишины. Плавность хода на уровне ковра-самолета и ручная отделка салона."
    }
];

let cart = [];
let wishlist = [];

document.addEventListener('DOMContentLoaded', () => {
    // Инициализация интерфейса
    renderCars(carsData);
    initFilters();
    initSearchAndSort();
    initConfigurator();
    initCalculator();
    initForms();
    initMobileMenu();
    initModals();
    initCounters();
});

/* Форматирование цены */
function formatPrice(price) {
    return price.toLocaleString('ru-RU') + ' ₽';
}

/* Рендеринг карточек автомобилей */
function renderCars(cars) {
    const grid = document.getElementById('cars-grid');
    const emptyState = document.getElementById('empty-state');
    
    grid.innerHTML = '';
    
    if (cars.length === 0) {
        emptyState.style.display = 'block';
        return;
    } else {
        emptyState.style.display = 'none';
    }

    cars.forEach(car => {
        const isWishlisted = wishlist.includes(car.id);
        const card = document.createElement('div');
        card.className = 'car-card';
        card.innerHTML = `
            <div class="car-img-box">
                <img src="${car.image}" alt="${car.name}" loading="lazy">
                <span class="car-tag">${car.year} г.</span>
                <button class="car-wishlist ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${car.id}, event)" aria-label="В избранное">
                    <i class="fa-${isWishlisted ? 'solid' : 'regular'} fa-heart"></i>
                </button>
            </div>
            <div class="car-content">
                <h3 class="car-title">${car.name}</h3>
                <p class="car-subtitle">${car.description.substring(0, 75)}...</p>
                <div class="car-specs">
                    <div class="car-spec-item">
                        <i class="fa-solid fa-gauge-high"></i>
                        <span>${car.power}</span>
                        <span>Мощность</span>
                    </div>
                    <div class="car-spec-item">
                        <i class="fa-solid fa-bolt"></i>
                        <span>${car.acceleration}</span>
                        <span>0-100 км/ч</span>
                    </div>
                    <div class="car-spec-item">
                        <i class="fa-solid fa-gear"></i>
                        <span>${car.transmission}</span>
                        <span>КПП</span>
                    </div>
                </div>
                <div class="car-footer">
                    <div class="car-price">${formatPrice(car.price)}</div>
                    <div style="display: flex; gap: 8px;">
                        <button class="btn btn-glass" onclick="openCarModal(${car.id})">Обзор</button>
                        <button class="btn btn-gold" onclick="addToCart(${car.id})">В корзину</button>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

/* Фильтрация по табам */
function initFilters() {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const filter = tab.getAttribute('data-filter');
            filterAndSortCars();
        });
    });
}

/* Поиск и сортировка */
function initSearchAndSort() {
    const searchInput = document.getElementById('car-search');
    const sortSelect = document.getElementById('car-sort');

    searchInput.addEventListener('input', filterAndSortCars);
    sortSelect.addEventListener('change', filterAndSortCars);
}

function filterAndSortCars() {
    const activeTab = document.querySelector('.tab-btn.active');
    const filter = activeTab ? activeTab.getAttribute('data-filter') : 'all';
    const searchQuery = document.getElementById('car-search').value.toLowerCase();
    const sortValue = document.getElementById('car-sort').value;

    let result = carsData.filter(car => {
        const matchesTab = filter === 'all' || car.category === filter;
        const matchesSearch = car.name.toLowerCase().includes(searchQuery) || car.description.toLowerCase().includes(searchQuery);
        return matchesTab && matchesSearch;
    });

    if (sortValue === 'price-asc') {
        result.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-desc') {
        result.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'year-desc') {
        result.sort((a, b) => b.year - a.year);
    }

    renderCars(result);
}

/* Конфигуратор */
function initConfigurator() {
    const modelBtns = document.querySelectorAll('[data-group="model"] .opt-btn');
    const colorBtns = document.querySelectorAll('.color-btn');
    const addonCheckboxes = document.querySelectorAll('.checkbox-options input');
    
    let selectedModel = carsData[0];
    let selectedColor = "#0f172a";
    let addonsTotal = 0;

    function updateConfig() {
        document.getElementById('config-model-name').textContent = selectedModel.name;
        document.getElementById('config-image').src = selectedModel.image;
        document.getElementById('color-badge').style.backgroundColor = selectedColor;

        let total = selectedModel.price + addonsTotal;
        document.getElementById('config-total-price').textContent = formatPrice(total);
    }

    modelBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modelBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const modelName = btn.getAttribute('data-model');
            selectedModel = carsData.find(c => c.name === modelName) || carsData[0];
            updateConfig();
        });
    });

    colorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            colorBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedColor = btn.getAttribute('data-color');
            updateConfig();
        });
    });

    addonCheckboxes.forEach(chk => {
        chk.addEventListener('change', () => {
            addonsTotal = 0;
            addonCheckboxes.forEach(c => {
                if (c.checked) {
                    addonsTotal += parseInt(c.getAttribute('data-price'));
                }
            });
            updateConfig();
        });
    });

    document.getElementById('order-configured-car').addEventListener('click', () => {
        showToast(`Заказ на ${selectedModel.name} принят! Менеджер свяжется с вами.`);
    });
}

/* Кредитный калькулятор */
function initCalculator() {
    const priceRange = document.getElementById('calc-price');
    const initialRange = document.getElementById('calc-initial');
    const termRange = document.getElementById('calc-term');

    const priceVal = document.getElementById('price-val');
    const initialVal = document.getElementById('initial-val');
    const termVal = document.getElementById('term-val');
    const monthlyPayment = document.getElementById('monthly-payment');

    function calculate() {
        const price = parseInt(priceRange.value);
        const initial = parseInt(initialRange.value);
        const term = parseInt(termRange.value);

        if (initial >= price) {
            initialRange.value = price - 500000;
        }

        priceVal.textContent = formatPrice(price);
        initialVal.textContent = formatPrice(parseInt(initialRange.value));
        termVal.textContent = `${term} месяцев`;

        const loanAmount = price - parseInt(initialRange.value);
        const annualRate = 0.12;
        const monthlyRate = annualRate / 12;
        
        const payment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
        monthlyPayment.textContent = formatPrice(Math.round(payment)) + ' / мес';
    }

    priceRange.addEventListener('input', calculate);
    initialRange.addEventListener('input', calculate);
    termRange.addEventListener('input', calculate);
    calculate();

    document.getElementById('apply-credit-btn').addEventListener('click', () => {
        showToast('Заявка на кредит отправлена. Ожидайте одобрения банков.');
    });
}

/* Формы и валидация */
function initForms() {
    const tradeinForm = document.getElementById('tradein-form');
    tradeinForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Заявка на Trade-in принята! Эксперт свяжется для оценки.');
        tradeinForm.reset();
    });

    const testDriveForm = document.getElementById('test-drive-form');
    testDriveForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Тест-драйв успешно забронирован! Ждем вас в шоуруме.');
        testDriveForm.reset();
    });
}

/* Мобильное меню */
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const drawer = document.getElementById('mobile-drawer');
    const closeBtn = document.getElementById('drawer-close');

    hamburger.addEventListener('click', () => {
        drawer.classList.add('open');
    });

    closeBtn.addEventListener('click', () => {
        drawer.classList.remove('open');
    });

    document.querySelectorAll('.drawer-link').forEach(link => {
        link.addEventListener('click', () => {
            drawer.classList.remove('open');
        });
    });
}

/* Модальные окна */
function initModals() {
    const carModal = document.getElementById('car-modal');
    const modalClose = document.getElementById('modal-close');
    
    modalClose.addEventListener('click', () => {
        carModal.classList.remove('active');
    });

    carModal.addEventListener('click', (e) => {
        if (e.target === carModal) carModal.classList.remove('active');
    });

    const cartModal = document.getElementById('cart-modal');
    const cartBtn = document.getElementById('cart-btn');
    const cartClose = document.getElementById('cart-close');

    cartBtn.addEventListener('click', () => {
        renderCartItems();
        cartModal.classList.add('active');
    });

    cartClose.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });

    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) cartModal.classList.remove('active');
    });

    document.getElementById('checkout-btn').addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Ваша корзина пуста');
            return;
        }
        showToast('Заказ успешно оформлен! Персональный менеджер свяжется с вами.');
        cart = [];
        updateCartBadge();
        cartModal.classList.remove('active');
    });

    document.getElementById('test-drive-open').addEventListener('click', () => {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('hero-test-drive').addEventListener('click', () => {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
}

/* Открытие модального окна автомобиля */
window.openCarModal = function(id) {
    const car = carsData.find(c => c.id === id);
    if (!car) return;

    const content = document.getElementById('modal-content');
    content.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: center;">
            <img src="${car.image}" alt="${car.name}" style="width: 100%; border-radius: var(--radius-md); object-fit: cover; height: 260px;">
            <div>
                <span class="car-tag" style="position: static; display: inline-block; margin-bottom: 12px;">${car.year} год</span>
                <h2 style="font-size: 26px; margin-bottom: 12px;">${car.name}</h2>
                <p style="color: var(--text-muted); font-size: 14px; margin-bottom: 20px;">${car.description}</p>
                <div style="font-size: 28px; font-weight: 700; color: var(--accent-gold); font-family: 'Outfit'; margin-bottom: 20px;">${formatPrice(car.price)}</div>
                <button class="btn btn-gold btn-full" onclick="addToCart(${car.id}); document.getElementById('car-modal').classList.remove('active');">
                    Добавить в корзину
                </button>
            </div>
        </div>
    `;

    document.getElementById('car-modal').classList.add('active');
};

/* Корзина */
window.addToCart = function(id) {
    const car = carsData.find(c => c.id === id);
    if (car && !cart.includes(car)) {
        cart.push(car);
        updateCartBadge();
        showToast(`${car.name} добавлен в корзину`);
    } else {
        showToast('Автомобиль уже в корзине');
    }
};

window.removeFromCart = function(index) {
    cart.splice(index, 1);
    updateCartBadge();
    renderCartItems();
    showToast('Автомобиль удален из корзины');
};

function updateCartBadge() {
    document.getElementById('cart-badge').textContent = cart.length;
}

function renderCartItems() {
    const container = document.getElementById('cart-items-container');
    const totalPriceEl = document.getElementById('cart-total-price');
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-cart-text">Корзина бронирования пуста</p>';
        totalPriceEl.textContent = '0 ₽';
        return;
    }

    let total = 0;
    cart.forEach((car, index) => {
        total += car.price;
        const item = document.createElement('div');
        item.className = 'cart-item';
        item.innerHTML = `
            <img src="${car.image}" alt="${car.name}">
            <div class="cart-item-info">
                <h5>${car.name}</h5>
                <span>${formatPrice(car.price)}</span>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${index})"><i class="fa-solid fa-trash"></i></button>
        `;
        container.appendChild(item);
    });

    totalPriceEl.textContent = formatPrice(total);
}

/* Избранное (Wishlist) */
window.toggleWishlist = function(id, event) {
    event.stopPropagation();
    const index = wishlist.indexOf(id);
    if (index === -1) {
        wishlist.push(id);
        showToast('Добавлено в избранное');
    } else {
        wishlist.splice(index, 1);
        showToast('Удалено из избранного');
    }
    document.getElementById('wishlist-badge').textContent = wishlist.length;
    renderCars(carsData);
};

/* Уведомления Toast */
function showToast(text) {
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toast-text');
    toastText.textContent = text;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

/* Анимация чисел в Hero с помощью GSAP */
function initCounters() {
    const counters = document.querySelectorAll('.stat-num');
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-count'));
        const suffix = counter.getAttribute('data-suffix') || '';
        
        gsap.to(counter, {
            scrollTrigger: {
                trigger: counter,
                start: "top 85%"
            },
            innerHTML: target,
            duration: 2,
            snap: { innerHTML: 0.1 },
            onUpdate: function() {
                let val = parseFloat(counter.innerHTML);
                if (target % 1 !== 0) {
                    counter.innerHTML = val.toFixed(1) + suffix;
                } else {
                    counter.innerHTML = Math.round(val) + suffix;
                }
            }
        });
    });
}