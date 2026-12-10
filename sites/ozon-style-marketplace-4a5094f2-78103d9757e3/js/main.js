const products = [
    {
        id: 1,
        title: "Смартфон Apple iPhone 15 Pro 256GB, черный графит",
        price: 114990,
        oldPrice: 129990,
        category: "electronics",
        rating: 4.9,
        badge: "-12%",
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        title: "Беспроводные наушники Apple AirPods Pro 2 с кейсом MagSafe",
        price: 21990,
        oldPrice: 26990,
        category: "electronics",
        rating: 4.8,
        badge: "Хит",
        image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        title: "Ноутбук Apple MacBook Air 13 M1 8/256GB серый космос",
        price: 89990,
        oldPrice: 99990,
        category: "electronics",
        rating: 4.9,
        badge: "Рассрочка 0%",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        title: "Робот-пылесос Xiaomi Robot Vacuum S12 белый",
        price: 18490,
        oldPrice: 24990,
        category: "home",
        rating: 4.7,
        badge: "-26%",
        image: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        title: "Увлажнитель воздуха Deerma DEM-F628S с ароматерапией",
        price: 2690,
        oldPrice: 3990,
        category: "home",
        rating: 4.6,
        badge: "Скидка",
        image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        title: "Кроссовки мужские Nike Air Force 1 '07 белые",
        price: 10990,
        oldPrice: 14990,
        category: "clothing",
        rating: 4.8,
        badge: "Оригинал",
        image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 7,
        title: "Электрогриль Tefal OptiGrill+ GC712D34 серебристый",
        price: 15990,
        oldPrice: 21990,
        category: "home",
        rating: 4.9,
        badge: "Хит продаж",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 8,
        title: "Набор сывороток для лица с гиалуроновой кислотой",
        price: 1290,
        oldPrice: 2500,
        category: "beauty",
        rating: 4.7,
        badge: "-48%",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80"
    }
];

let cart = [];
let favorites = [];
let currentCategory = 'all';

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    initAnimations();
    initEventListeners();
});

// Рендеринг товаров
function renderProducts(items) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    if (items.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">Товары не найдены</p>';
        return;
    }

    grid.innerHTML = items.map(item => {
        const isFav = favorites.includes(item.id);
        const inCart = cart.some(i => i.id === item.id);
        return `
            <div class="product-card" data-id="${item.id}">
                <div class="product-image-wrap">
                    <span class="product-badge">${item.badge}</span>
                    <button class="product-fav-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite(${item.id})" aria-label="В избранное">
                        <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                    </button>
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                </div>
                <h4 class="product-title">${item.title}</h4>
                <div class="product-rating">
                    <i class="fa-solid fa-star"></i> ${item.rating}
                </div>
                <div class="product-price-row">
                    <span class="product-price">${item.price.toLocaleString()} ₽</span>
                    <span class="product-old-price">${item.oldPrice.toLocaleString()} ₽</span>
                </div>
                <button class="add-to-cart-btn ${inCart ? 'in-cart' : ''}" onclick="toggleCart(${item.id})">
                    ${inCart ? 'В корзине' : 'В корзину'}
                </button>
            </div>
        `;
    }).join('');

    // Анимация появления товаров через Anime.js
    if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        anime({
            targets: '.product-card',
            opacity: [0, 1],
            translateY: [20, 0],
            delay: anime.stagger(50),
            easing: 'easeOutQuad',
            duration: 600
        });
    }
}

// Управление корзиной
function toggleCart(id) {
    const product = products.find(p => p.id === id);
    const index = cart.findIndex(i => i.id === id);

    if (index > -1) {
        cart.splice(index, 1);
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCartUI();
    renderProducts(getFilteredProducts());
}

function updateCartQuantity(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
    }
    updateCartUI();
    renderProducts(getFilteredProducts());
}

function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    const container = document.getElementById('cartItemsContainer');
    const totalPriceEl = document.getElementById('cartTotalPrice');

    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    badge.textContent = totalCount;
    totalPriceEl.textContent = `${totalPrice.toLocaleString()} ₽`;

    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-muted); margin-top: 40px;">Корзина пуста</p>';
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
                <div class="cart-item-controls">
                    <button onclick="updateCartQuantity(${item.id}, -1)" aria-label="Уменьшить количество">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, 1)" aria-label="Увеличить количество">+</button>
                </div>
            </div>
        </div>
    `).join('');

    // Анимация бадгера через Anime.js
    if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        anime({
            targets: '#cartBadge',
            scale: [1.3, 1],
            duration: 300,
            easing: 'easeInOutQuad'
        });
    }
}

// Избранное
function toggleFavorite(id) {
    const index = favorites.indexOf(id);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(id);
    }
    document.getElementById('favBadge').textContent = favorites.length;
    renderProducts(getFilteredProducts());
}

// Фильтрация и поиск
function getFilteredProducts() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase().trim();
    const priceMin = Number(document.getElementById('priceMin').value) || 0;
    const priceMax = Number(document.getElementById('priceMax').value) || Infinity;
    const sortValue = document.getElementById('sortSelect').value;

    // Читаем выбранные категории из сайдбара
    const catCheckboxes = document.querySelectorAll('.cat-filter');
    let selectedCats = [];
    if (catCheckboxes.length > 0) {
        catCheckboxes.forEach(cb => {
            if (cb.checked) selectedCats.push(cb.value);
        });
    }

    let result = products.filter(item => {
        // Если выбрана вкладка в sub-nav
        const matchesCatTab = currentCategory === 'all' || item.category === currentCategory;
        // Если работают чекбоксы сайдбара (при условии что сабнав в 'all')
        const matchesSidebarCat = currentCategory !== 'all' || selectedCats.length === 0 || selectedCats.includes(item.category);
        
        const matchesSearch = item.title.toLowerCase().includes(searchInput);
        const matchesPrice = item.price >= priceMin && item.price <= priceMax;
        
        return matchesCatTab && matchesSidebarCat && matchesSearch && matchesPrice;
    });

    // Сортировка
    if (sortValue === 'cheap') result.sort((a, b) => a.price - b.price);
    if (sortValue === 'expensive') result.sort((a, b) => b.price - a.price);
    if (sortValue === 'rating') result.sort((a, b) => b.rating - a.rating);

    return result;
}

// Обработчики событий
function initEventListeners() {
    // Поиск
    document.getElementById('searchInput').addEventListener('input', () => {
        renderProducts(getFilteredProducts());
    });
    document.getElementById('searchSubmit').addEventListener('click', (e) => {
        e.preventDefault();
        renderProducts(getFilteredProducts());
    });

    // Сортировка
    document.getElementById('sortSelect').addEventListener('change', () => {
        renderProducts(getFilteredProducts());
    });

    // Фильтры по цене
    document.getElementById('priceMin').addEventListener('input', () => renderProducts(getFilteredProducts()));
    document.getElementById('priceMax').addEventListener('input', () => renderProducts(getFilteredProducts()));

    // Чекбоксы категорий в сайдбаре
    document.querySelectorAll('.cat-filter').forEach(cb => {
        cb.addEventListener('change', () => {
            renderProducts(getFilteredProducts());
        });
    });

    // Кнопка сброса фильтров
    const resetBtn = document.getElementById('resetFilters');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            document.getElementById('priceMin').value = 0;
            document.getElementById('priceMax').value = 150000;
            document.getElementById('searchInput').value = '';
            document.querySelectorAll('.cat-filter').forEach(cb => cb.checked = true);
            currentCategory = 'all';
            document.querySelectorAll('.sub-nav__item').forEach(b => b.classList.remove('active'));
            document.querySelector('.sub-nav__item[data-cat="all"]').classList.add('active');
            renderProducts(products);
        });
    }

    // Категории в sub-nav
    document.querySelectorAll('.sub-nav__item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.sub-nav__item').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.getAttribute('data-cat') || 'all';
            renderProducts(getFilteredProducts());
        });
    });

    // Корзина drawer
    const cartDrawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('overlay');

    document.getElementById('cartBtn').addEventListener('click', () => {
        cartDrawer.classList.add('open');
        overlay.classList.add('open');
    });

    document.getElementById('closeCart').addEventListener('click', () => {
        cartDrawer.classList.remove('open');
        overlay.classList.remove('open');
    });

    // Избранное в шапке
    document.getElementById('favoritesBtn').addEventListener('click', (e) => {
        e.preventDefault();
        if (favorites.length === 0) {
            alert('Список избранного пуст');
            return;
        }
        const favItems = products.filter(p => favorites.includes(p.id));
        renderProducts(favItems);
    });

    overlay.addEventListener('click', () => {
        cartDrawer.classList.remove('open');
        document.getElementById('authModal').classList.remove('open');
        overlay.classList.remove('open');
    });

    // Модальное окно авторизации
    const authModal = document.getElementById('authModal');
    document.getElementById('profileBtn').addEventListener('click', () => {
        authModal.classList.add('open');
        overlay.classList.add('open');
    });

    document.getElementById('closeAuth').addEventListener('click', () => {
        authModal.classList.remove('open');
        overlay.classList.remove('open');
    });

    document.getElementById('authSubmitBtn').addEventListener('click', () => {
        const phoneInput = document.getElementById('authPhoneInput');
        if (!phoneInput.value || phoneInput.value.length < 5) {
            alert('Пожалуйста, введите корректный номер телефона');
            return;
        }
        alert('Код подтверждения отправлен на указанный номер!');
        authModal.classList.remove('open');
        overlay.classList.remove('open');
        document.getElementById('profileBtn').querySelector('span').textContent = 'Профиль';
    });

    document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Корзина пуста');
            return;
        }
        alert('Заказ успешно оформлен! Спасибо за покупку на Ozon.');
        cart = [];
        updateCartUI();
        cartDrawer.classList.remove('open');
        overlay.classList.remove('open');
        renderProducts(getFilteredProducts());
    });
}

// Инициализация GSAP анимаций
function initAnimations() {
    if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        gsap.from('.hero-section', {
            duration: 1,
            y: 30,
            opacity: 0,
            ease: 'power3.out'
        });

        gsap.from('.feature-card', {
            duration: 0.8,
            y: 20,
            opacity: 0,
            stagger: 0.15,
            ease: 'power2.out',
            delay: 0.3
        });
    }
}