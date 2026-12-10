// База данных товаров маркетплейса с подробными описаниями
const products = [
    {
        id: 1,
        title: "Смартфон MegaPhone Pro 12/256GB, Черный",
        price: 59990,
        oldPrice: 74990,
        discount: "-20%",
        rating: 4.9,
        category: "electronics",
        description: "Флагманский смартфон с потрясающим AMOLED-экраном, мощным процессором для любых игр и тяжелых приложений, а также продвинутой системой камер с оптической стабилизацией.",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        title: "Ноутбук UltraBook X15 IPS i5 16GB/512GB",
        price: 68500,
        oldPrice: 82000,
        discount: "-15%",
        rating: 4.8,
        category: "electronics",
        description: "Легкий и производительный ультрабук в прочном металлическом корпусе. Идеально подходит для работы, учебы и мультимедиа. Быстрый SSD на 512 ГБ и яркий IPS экран.",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        title: "Беспроводные наушники SoundPro ANC Wireless",
        price: 7990,
        oldPrice: 12990,
        discount: "-38%",
        rating: 4.7,
        category: "electronics",
        description: "Полноразмерные наушники с активным шумоподавлением и чистейшим звучанием высоких и низких частот. Автономность до 40 часов на одном заряде.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        title: "Робот-пылесос SmartClean V5 с влажной уборкой",
        price: 18990,
        oldPrice: 24990,
        discount: "-24%",
        rating: 4.9,
        category: "appliances",
        description: "Интеллектуальная уборка вашего дома без вашего участия. Сухая и влажная уборка, построение карты помещений с помощью лидара и управление через смартфон.",
        image: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        title: "Кофемашина AromaCapsule для зернового кофе",
        price: 29990,
        oldPrice: 39990,
        discount: "-25%",
        rating: 4.6,
        category: "appliances",
        description: "Приготовьте настоящий итальянский эспрессо, капучино или латте одним нажатием кнопки. Встроенная кофемолка с регулировкой степени помола.",
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        title: "Куртка зимняя утепленная оверсайз, Бежевая",
        price: 8490,
        oldPrice: 14990,
        discount: "-43%",
        rating: 4.5,
        category: "clothes",
        description: "Стильная и теплая зимняя куртка модного кроя оверсайз. Надежно защитит от мороза, ветра и мокрого снега. Современный экологичный утеплитель.",
        image: "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 7,
        title: "Кроссовки спортивные Urban Runner, Unisex",
        price: 4990,
        oldPrice: 7990,
        discount: "-37%",
        rating: 4.8,
        category: "clothes",
        description: "Универсальные кроссовки для бега, тренировок и повседневных прогулок. Дышащий текстильный верх и амортизирующая подошва для максимального комфорта.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 8,
        title: "Набор профессиональной косметики Glow Skin Care",
        price: 3490,
        oldPrice: 5990,
        discount: "-41%",
        rating: 4.9,
        category: "beauty",
        description: "Комплексный уход за лицом: сыворотка с витамином C, увлажняющий крем и тоник. Натуральные компоненты для сияния и здоровья вашей кожи.",
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=500&q=80"
    }
];

// Состояние приложения
let cart = JSON.parse(localStorage.getItem('megamarket_cart')) || [];
let favorites = JSON.parse(localStorage.getItem('megamarket_fav')) || [];
let currentCity = localStorage.getItem('megamarket_city') || 'Москва';
let currentUser = JSON.parse(localStorage.getItem('megamarket_user')) || null;

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    updateCounters();
    initSlider();
    initEvents();
    initAuthUI();
    updateCityDisplay();
});

// Показ уведомлений (Toast)
function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = message;
    container.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Обновление отображения города
function updateCityDisplay() {
    document.getElementById('current-city').innerText = currentCity;
}

// Рендеринг товаров
function renderProducts(items) {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';

    if (items.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--muted);">Товары не найдены</p>';
        return;
    }

    items.forEach(product => {
        const isFav = favorites.includes(product.id);
        const inCart = cart.some(item => item.id === product.id);

        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <button class="product-image" type="button" onclick="openProductModal(${product.id})">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
                <span class="discount-badge">${product.discount}</span>
            </button>
            <button class="fav-btn ${isFav ? 'active' : ''}" type="button" onclick="toggleFavorite(${product.id})" aria-label="В избранное">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            </button>
            <div class="product-info">
                <div class="product-price-box">
                    <span class="current-price">${product.price.toLocaleString()} ₽</span>
                    <span class="old-price">${product.oldPrice.toLocaleString()} ₽</span>
                </div>
                <button class="product-title" type="button" onclick="openProductModal(${product.id})">${product.title}</button>
                <div class="product-rating">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <span>${product.rating}</span>
                </div>
                <button class="buy-btn ${inCart ? 'in-cart' : ''}" type="button" onclick="toggleCart(${product.id})">
                    ${inCart ? 'В корзине' : 'В корзину'}
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Модальное окно товара
function openProductModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const modal = document.getElementById('product-modal');
    const body = document.getElementById('product-modal-body');
    const isFav = favorites.includes(product.id);
    const inCart = cart.some(item => item.id === product.id);

    body.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="product-modal-img">
        <div class="product-modal-details">
            <h2>${product.title}</h2>
            <div class="product-price-box">
                <span class="current-price">${product.price.toLocaleString()} ₽</span>
                <span class="old-price">${product.oldPrice.toLocaleString()} ₽</span>
                <span class="discount-badge" style="position:static;">${product.discount}</span>
            </div>
            <div class="product-rating" style="margin-bottom: 12px;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                <span>${product.rating} / 5.0</span>
            </div>
            <p class="product-modal-desc">${product.description}</p>
            <div style="display: flex; gap: 12px;">
                <button class="checkout-btn" type="button" onclick="toggleCart(${product.id}); openProductModal(${product.id});">
                    ${inCart ? 'Убрать из корзины' : 'Добавить в корзину'}
                </button>
                <button class="fav-btn ${isFav ? 'active' : ''}" type="button" style="position: static; width: 48px; height: 48px; flex-shrink: 0;" onclick="toggleFavorite(${product.id}); openProductModal(${product.id});" aria-label="В избранное">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </button>
            </div>
        </div>
    `;
    modal.classList.add('active');
}

// Управление слайдером
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);
}

// Интерактивные события
function initEvents() {
    // Каталог выпадающий
    const catalogToggle = document.getElementById('catalog-toggle');
    const catalogDropdown = document.getElementById('catalog-dropdown');

    catalogToggle.addEventListener('click', () => {
        const isOpen = catalogDropdown.classList.toggle('active');
        catalogToggle.setAttribute('aria-expanded', isOpen);
    });

    document.addEventListener('click', (e) => {
        if (!catalogToggle.contains(e.target) && !catalogDropdown.contains(e.target)) {
            catalogDropdown.classList.remove('active');
            catalogToggle.setAttribute('aria-expanded', 'false');
        }
    });

    // Кнопки категорий в выпадающем меню
    const dropdownItems = catalogDropdown.querySelectorAll('.catalog-item');
    dropdownItems.forEach(item => {
        item.addEventListener('click', () => {
            const cat = item.getAttribute('data-category');
            filterProducts(cat);
            catalogDropdown.classList.remove('active');
            catalogToggle.setAttribute('aria-expanded', 'false');
            document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Фильтры каталога
    const filterChips = document.querySelectorAll('.filter-chip');
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            const filter = chip.getAttribute('data-filter');
            filterProducts(filter);
        });
    });

    // Быстрые категории
    const catCards = document.querySelectorAll('.category-card');
    catCards.forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.getAttribute('data-cat');
            filterProducts(cat);
            document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Поиск
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');

    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();
        const filtered = products.filter(p => 
            p.title.toLowerCase().includes(query) || 
            p.description.toLowerCase().includes(query)
        );
        document.getElementById('catalog-title').innerText = query ? `Результаты поиска: "${searchInput.value.trim()}"` : 'Хиты продаж и скидки дня';
        renderProducts(filtered);
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    }

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });

    // Модалка корзины
    const cartBtn = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const closeCart = document.getElementById('close-cart');

    cartBtn.addEventListener('click', () => {
        renderCartItems();
        cartModal.classList.add('active');
    });

    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });

    // Оформление заказа
    const checkoutBtn = document.getElementById('checkout-btn');
    const checkoutModal = document.getElementById('checkout-modal');
    const closeCheckout = document.getElementById('close-checkout');
    const orderForm = document.getElementById('order-form');

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Корзина пуста');
            return;
        }
        cartModal.classList.remove('active');
        checkoutModal.classList.add('active');
    });

    closeCheckout.addEventListener('click', () => {
        checkoutModal.classList.remove('active');
    });

    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Заказ успешно оформлен! Спасибо за покупку в MegaMarket.');
        cart = [];
        saveCart();
        updateCounters();
        checkoutModal.classList.remove('active');
        renderProducts(products);
    });

    // Избранное кнопка в шапке
    const favoritesBtn = document.getElementById('favorites-btn');
    favoritesBtn.addEventListener('click', () => {
        const favProducts = products.filter(p => favorites.includes(p.id));
        renderProducts(favProducts);
        document.getElementById('catalog-title').innerText = 'Избранные товары';
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });

    // Выбор города
    const locationBtn = document.getElementById('location-btn');
    const cityModal = document.getElementById('city-modal');
    const closeCity = document.getElementById('close-city');

    locationBtn.addEventListener('click', () => {
        cityModal.classList.add('active');
    });

    closeCity.addEventListener('click', () => {
        cityModal.classList.remove('active');
    });

    const cityOptions = document.querySelectorAll('.city-option');
    cityOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            currentCity = opt.getAttribute('data-city');
            localStorage.setItem('megamarket_city', currentCity);
            updateCityDisplay();
            cityModal.classList.remove('active');
            showToast(`Город изменен на: ${currentCity}`);
        });
    });

    // Авторизация / Профиль
    const profileBtn = document.getElementById('profile-btn');
    const authModal = document.getElementById('auth-modal');
    const closeAuth = document.getElementById('close-auth');
    const authForm = document.getElementById('auth-form');

    profileBtn.addEventListener('click', () => {
        if (currentUser) {
            if (confirm(`Вы вошли как ${currentUser.email}. Хотите выйти из аккаунта?`)) {
                currentUser = null;
                localStorage.removeItem('megamarket_user');
                initAuthUI();
                showToast('Вы вышли из системы');
            }
        } else {
            authModal.classList.add('active');
        }
    });

    closeAuth.addEventListener('click', () => {
        authModal.classList.remove('active');
    });

    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('auth-email').value;
        currentUser = { email };
        localStorage.setItem('megamarket_user', JSON.stringify(currentUser));
        initAuthUI();
        authModal.classList.remove('active');
        showToast(`Успешный вход: ${email}`);
    });

    // Закрытие модалки товара
    const closeProduct = document.getElementById('close-product');
    const productModal = document.getElementById('product-modal');
    closeProduct.addEventListener('click', () => {
        productModal.classList.remove('active');
    });

    // Общее закрытие по клику на оверлей
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });
}

// Инициализация UI авторизации
function initAuthUI() {
    const textEl = document.getElementById('profile-btn-text');
    if (currentUser) {
        textEl.innerText = 'Профиль';
    } else {
        textEl.innerText = 'Войти';
    }
}

// Фильтрация товаров
function filterProducts(category) {
    const titles = {
        all: 'Хиты продаж и скидки дня',
        electronics: 'Электроника и гаджеты',
        appliances: 'Бытовая техника',
        clothes: 'Одежда и обувь',
        home: 'Товары для дома и сада',
        beauty: 'Красота и здоровье',
        sports: 'Спорт и отдых'
    };
    document.getElementById('catalog-title').innerText = titles[category] || 'Товары категории';
    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

// Добавление / удаление из избранного
function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(favId => favId !== id);
        showToast('Товар удален из избранного');
    } else {
        favorites.push(id);
        showToast('Товар добавлен в избранное');
    }
    localStorage.setItem('megamarket_fav', JSON.stringify(favorites));
    updateCounters();
    renderProducts(products);
}

// Добавление / удаление из корзины
function toggleCart(id) {
    const product = products.find(p => p.id === id);
    const index = cart.findIndex(item => item.id === id);

    if (index > -1) {
        cart.splice(index, 1);
        showToast('Товар удален из корзины');
    } else {
        cart.push({ ...product, quantity: 1 });
        showToast('Товар добавлен в корзину');
    }

    saveCart();
    updateCounters();
    renderProducts(products);
}

function saveCart() {
    localStorage.setItem('megamarket_cart', JSON.stringify(cart));
}

// Обновление счетчиков
function updateCounters() {
    document.getElementById('cart-count').innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('fav-count').innerText = favorites.length;
}

// Рендеринг корзины в модалке
function renderCartItems() {
    const container = document.getElementById('cart-items-container');
    const totalPriceEl = document.getElementById('cart-total-price');
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--muted); padding: 20px;">Ваша корзина пуста</p>';
        totalPriceEl.innerText = '0 ₽';
        return;
    }

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        const row = document.createElement('div');
        row.className = 'cart-item-row';
        row.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${(item.price * item.quantity).toLocaleString()} ₽</div>
            </div>
            <div class="cart-item-controls">
                <button type="button" onclick="changeQuantity(${item.id}, -1)" aria-label="Уменьшить">-</button>
                <span>${item.quantity}</span>
                <button type="button" onclick="changeQuantity(${item.id}, 1)" aria-label="Увеличить">+</button>
            </div>
        `;
        container.appendChild(row);
    });

    totalPriceEl.innerText = total.toLocaleString() + ' ₽';
}

// Изменение количества в корзине
function changeQuantity(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        saveCart();
        updateCounters();
        renderCartItems();
        renderProducts(products);
    }
}