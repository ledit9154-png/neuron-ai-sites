/* База данных продуктов Coca-Cola */
const products = [
    {
        id: 1,
        title: "Coca-Cola Classic",
        category: "classic",
        price: 120,
        volume: "0.5 л (ПЭТ)",
        rating: 4.9,
        badge: "Легенда",
        image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=600&q=80",
        description: "Оригинальный освежающий газированный напиток Coca-Cola, создающий неповторимую атмосферу праздника и радости с 1886 года."
    },
    {
        id: 2,
        title: "Coca-Cola Zero Sugar",
        category: "zero",
        price: 125,
        volume: "0.5 л (Ж/Б)",
        rating: 4.8,
        badge: "0 Калорий",
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80",
        description: "Великолепный вкус любимой Coca-Cola без единой калории и сахара. Максимальная свежесть и легкость."
    },
    {
        id: 3,
        title: "Coca-Cola Cherry",
        category: "fruity",
        price: 140,
        volume: "0.33 л (Ж/Б)",
        rating: 4.9,
        badge: "Хит",
        image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80",
        description: "Изысканное сочетание классической Coca-Cola и сочного спелого аромата вишни. Настоящий взрыв вкуса."
    },
    {
        id: 4,
        title: "Coca-Cola Vanilla",
        category: "fruity",
        price: 140,
        volume: "0.33 л (Ж/Б)",
        rating: 4.7,
        badge: "Новинка",
        image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=600&q=80",
        description: "Мягкие нотки натуральной ванили в гармонии с бодрящим вкусом классической газировки."
    },
    {
        id: 5,
        title: "Sprite Lemon-Lime",
        category: "fruity",
        price: 115,
        volume: "0.5 л (ПЭТ)",
        rating: 4.8,
        badge: "Освежает",
        image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&w=600&q=80",
        description: "Кристально чистый газированный напиток с ярким и бодрящим вкусом лимона и лайма."
    },
    {
        id: 6,
        title: "Fanta Orange",
        category: "fruity",
        price: 115,
        volume: "0.5 л (ПЭТ)",
        rating: 4.9,
        badge: "Сочно",
        image: "https://images.unsplash.com/photo-1543258103-a6dfffc99884?auto=format&fit=crop&w=600&q=80",
        description: "Насыщенный вкус спелых апельсинов с сочной мякотью и веселыми пузырьками."
    },
    {
        id: 7,
        title: "Coca-Cola Energy",
        category: "energy",
        price: 180,
        volume: "0.25 л (Ж/Б)",
        rating: 4.6,
        badge: "Энергия",
        image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80",
        description: "Энергетический напиток на основе экстракта гуараны с кофеином и неповторимым вкусом Coca-Cola."
    },
    {
        id: 8,
        title: "Coca-Cola Limited Edition",
        category: "energy",
        price: 190,
        volume: "0.35 л (Ж/Б)",
        rating: 4.9,
        badge: "Лимитка",
        image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80",
        description: "Эксклюзивная коллекционная серия напитка, созданная в коллаборации с мировыми дизайнерами."
    },
    {
        id: 9,
        title: "Coca-Cola Glass Collector",
        category: "classic",
        price: 250,
        volume: "0.25 л (Стекло)",
        rating: 5.0,
        badge: "Премиум",
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80",
        description: "Культовая стеклянная бутылка винтажного дизайна для истинных ценителей традиций бренда."
    },
    {
        id: 10,
        title: "Sprite Zero Sugar",
        category: "zero",
        price: 120,
        volume: "0.5 л (ПЭТ)",
        rating: 4.7,
        badge: "0 Сахара",
        image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&w=600&q=80",
        description: "Любимый вкус Sprite без калорий и сахара — еще больше освежающего лайма."
    },
    {
        id: 11,
        title: "Fanta Exotic",
        category: "fruity",
        price: 130,
        volume: "0.5 л (ПЭТ)",
        rating: 4.8,
        badge: "Экзотика",
        image: "https://images.unsplash.com/photo-1543258103-a6dfffc99884?auto=format&fit=crop&w=600&q=80",
        description: "Яркий тропический микс экзотических фруктов для незабываемых летних впечатлений."
    },
    {
        id: 12,
        title: "Coca-Cola Zero Lemon",
        category: "zero",
        price: 135,
        volume: "0.5 л (Ж/Б)",
        rating: 4.9,
        badge: "Лимон",
        image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=600&q=80",
        description: "Освежающая новинка: любимая кола без сахара с добавлением натурального лимонного сока."
    }
];

/* Состояние корзины и избранного */
let cart = JSON.parse(localStorage.getItem('cocacola_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('cocacola_wishlist')) || [];

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    updateBadges();
    initEventListeners();
    initAnimations();
});

/* Рендеринг карточек товаров */
function renderProducts(items) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    if (items.length === 0) {
        grid.innerHTML = `<div class="empty-state" style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--muted);">
            <i class="fa-solid fa-face-frown" style="font-size: 2.5rem; margin-bottom: 12px;"></i>
            <p>Напитки не найдены. Попробуйте изменить параметры фильтра.</p>
        </div>`;
        return;
    }

    grid.innerHTML = items.map(p => {
        const isWishlisted = wishlist.includes(p.id);
        return `
            <div class="product-card" data-id="${p.id}">
                <div class="product-image-container" onclick="openProductModal(${p.id})">
                    <span class="product-tag">${p.badge}</span>
                    <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist(${p.id})" aria-label="В избранное">
                        <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                    </button>
                    <img src="${p.image}" alt="${p.title}" loading="lazy">
                </div>
                <div class="product-info">
                    <h3 class="product-title" onclick="openProductModal(${p.id})" style="cursor: pointer;">${p.title}</h3>
                    <p class="product-desc">${p.description.substring(0, 75)}...</p>
                    <div class="product-footer">
                        <span class="product-price">${p.price} ₽</span>
                        <button class="btn-add-cart" onclick="addToCart(${p.id})">
                            <i class="fa-solid fa-plus"></i> В корзину
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

/* Интерактивные события */
function initEventListeners() {
    // Мобильное меню
    const mobileToggle = document.getElementById('mobileToggle');
    const mainNav = document.getElementById('mainNav');
    
    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });

        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });
    }

    // Фильтры каталога
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            filterAndSortProducts();
        });
    });

    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', filterAndSortProducts);
    }

    // Поиск
    const searchTrigger = document.getElementById('searchTrigger');
    const searchModal = document.getElementById('searchModal');
    const closeSearch = document.getElementById('closeSearch');
    const searchInput = document.getElementById('searchInput');

    if (searchTrigger && searchModal) {
        searchTrigger.addEventListener('click', () => {
            searchModal.classList.add('active');
            setTimeout(() => searchInput.focus(), 100);
        });
        closeSearch.addEventListener('click', () => searchModal.classList.remove('active'));
        searchModal.addEventListener('click', (e) => {
            if (e.target === searchModal) searchModal.classList.remove('active');
        });

        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            const resultsContainer = document.getElementById('searchResults');
            
            if (!query) {
                resultsContainer.innerHTML = '';
                return;
            }

            const filtered = products.filter(p => 
                p.title.toLowerCase().includes(query) || 
                p.description.toLowerCase().includes(query)
            );

            resultsContainer.innerHTML = filtered.map(p => `
                <div class="search-result-item" onclick="openProductModal(${p.id}); document.getElementById('searchModal').classList.remove('active');" style="cursor: pointer;">
                    <div style="display: flex; align-items: center; gap: 16px;">
                        <img src="${p.image}" alt="${p.title}" style="width: 48px; height: 48px; object-fit: cover; border-radius: 8px;">
                        <div>
                            <strong>${p.title}</strong>
                            <span style="display: block; font-size: 13px; color: var(--muted);">${p.volume}</span>
                        </div>
                    </div>
                    <span style="font-weight: 700; color: var(--primary);">${p.price} ₽</span>
                </div>
            `).join('') || '<p style="text-align: center; color: var(--muted); padding: 20px;">Ничего не найдено</p>';
        });
    }

    // Корзина Drawer
    const cartTrigger = document.getElementById('cartTrigger');
    const cartDrawer = document.getElementById('cartDrawer');
    const closeCart = document.getElementById('closeCart');

    if (cartTrigger && cartDrawer) {
        cartTrigger.addEventListener('click', () => cartDrawer.classList.add('active'));
        closeCart.addEventListener('click', () => cartDrawer.classList.remove('active'));
    }

    // Оформление заказа
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) return;
            alert('Спасибо за заказ! Заказ успешно оформлен в демонстрационном режиме (без списания средств). Скоро с вами свяжется курьер Coca-Cola Delivery.');
            cart = [];
            saveCart();
            updateCartUI();
            cartDrawer.classList.remove('active');
        });
    }

    // Форма обратной связи
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const successMsg = document.getElementById('formSuccess');
            successMsg.style.display = 'block';
            contactForm.reset();
            setTimeout(() => {
                successMsg.style.display = 'none';
            }, 4000);
        });
    }

    // Закрытие модального окна товара
    const closeProductModal = document.getElementById('closeModal');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const productModal = document.getElementById('productModal');

    if (closeProductModal && productModal) {
        closeProductModal.addEventListener('click', () => productModal.classList.remove('active'));
        modalBackdrop.addEventListener('click', () => productModal.classList.remove('active'));
    }
}

/* Фильтрация и сортировка */
function filterAndSortProducts() {
    const activeFilterBtn = document.querySelector('.filter-btn.active');
    const category = activeFilterBtn ? activeFilterBtn.dataset.filter : 'all';
    const sortValue = document.getElementById('sortSelect').value;

    let result = [...products];

    if (category !== 'all') {
        result = result.filter(p => p.category === category);
    }

    if (sortValue === 'price-asc') {
        result.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-desc') {
        result.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'name') {
        result.sort((a, b) => a.title.localeCompare(b.title));
    }

    renderProducts(result);
}

/* Функции корзины */
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();

    // Анимация иконки корзины
    const cartIcon = document.querySelector('.cart-trigger');
    cartIcon.style.transform = 'scale(1.2)';
    setTimeout(() => cartIcon.style.transform = 'scale(1)', 200);
}

function updateQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }

    saveCart();
    updateCartUI();
}

function removeFromCart(productId) {
    cart = cart.filter(i => i.id !== productId);
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('cocacola_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const cartBadge = document.getElementById('cartBadge');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const checkoutBtn = document.getElementById('checkoutBtn');

    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (cartBadge) cartBadge.textContent = totalCount;
    if (cartTotalPrice) cartTotalPrice.textContent = `${totalPrice} ₽`;
    if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;

    if (!cartItemsList) return;

    if (cart.length === 0) {
        cartItemsList.innerHTML = `
            <div class="empty-cart-state">
                <i class="fa-solid fa-glass-water"></i>
                <p>Ваша корзина пока пуста</p>
            </div>
        `;
        return;
    }

    cartItemsList.innerHTML = cart.map(item => `
        <div class="cart-item-card">
            <img src="${item.image}" alt="${item.title}" class="cart-item-img">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${item.price} ₽</div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)" aria-label="Уменьшить количество">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)" aria-label="Увеличить количество">+</button>
                </div>
            </div>
            <button class="remove-item-btn" onclick="removeFromCart(${item.id})" aria-label="Удалить товар"><i class="fa-solid fa-trash-can"></i></button>
        </div>
    `).join('');
}

/* Избранное (Wishlist) */
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    if (index > -1) {
        wishlist.splice(index, 1);
    } else {
        wishlist.push(productId);
    }

    localStorage.setItem('cocacola_wishlist', JSON.stringify(wishlist));
    updateBadges();
    filterAndSortProducts();
}

function updateBadges() {
    const wishlistBadge = document.getElementById('wishlistBadge');
    const cartBadge = document.getElementById('cartBadge');

    if (wishlistBadge) wishlistBadge.textContent = wishlist.length;
    
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartBadge) cartBadge.textContent = totalCount;
    updateCartUI();
}

/* Модальное окно просмотра товара */
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modalContent = document.getElementById('modalContent');
    const productModal = document.getElementById('productModal');

    modalContent.innerHTML = `
        <div class="modal-image">
            <img src="${product.image}" alt="${product.title}">
        </div>
        <div class="modal-details">
            <span class="product-tag" style="margin-bottom: 12px; display: inline-block;">${product.badge}</span>
            <h3>${product.title}</h3>
            <div class="modal-price">${product.price} ₽</div>
            <p>${product.description}</p>
            <div class="modal-specs">
                <div class="spec-item">
                    <strong>Объем / Тара</strong>
                    <span>${product.volume}</span>
                </div>
                <div class="spec-item">
                    <strong>Рейтинг</strong>
                    <span><i class="fa-solid fa-star" style="color: #FFD700;"></i> ${product.rating}</span>
                </div>
            </div>
            <button class="btn btn-primary btn-block" onclick="addToCart(${product.id}); document.getElementById('productModal').classList.remove('active');">
                <i class="fa-solid fa-bag-shopping"></i> Добавить в корзину
            </button>
        </div>
    `;

    productModal.classList.add('active');
}

/* Анимации GSAP и счетчики */
function initAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // Анимация счетчиков в секции мира
    const counters = document.querySelectorAll('.eco-stat strong');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-count');
        const prefix = counter.getAttribute('data-prefix') || '';
        const suffix = counter.getAttribute('data-suffix') || '';

        ScrollTrigger.create({
            trigger: counter,
            start: 'top 85%',
            onEnter: () => {
                gsap.to({ val: 0 }, {
                    val: target,
                    duration: 2,
                    ease: 'power1.out',
                    onUpdate: function() {
                        counter.textContent = prefix + Math.floor(this.targets()[0].val) + suffix;
                    }
                });
            },
            once: true
        });
    });
}