document.addEventListener('DOMContentLoaded', () => {
    // Данные каталога продукции
    const products = [
        {
            id: 1,
            name: "Ethiopia Yirgacheffe",
            category: "beans",
            price: 1250,
            weight: "250г",
            desc: "Ноты жасмина, бергамота и персика. Легкая кислинка, чистая чашка.",
            image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop",
            tag: "Хит продаж"
        },
        {
            id: 2,
            name: "Colombia Huila",
            category: "beans",
            price: 1100,
            weight: "250г",
            desc: "Карамель, молочный шоколад и красный апельсин. Плотное тело.",
            image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop",
            tag: "Классика"
        },
        {
            id: 3,
            name: "Guatemala Antigua",
            category: "beans",
            price: 1300,
            weight: "250г",
            desc: "Темный шоколад, пряности и спелое яблоко. Сбалансированный вкус.",
            image: "https://images.unsplash.com/photo-1587049352847-4a222e784d38?q=80&w=800&auto=format&fit=crop",
            tag: "Премиум"
        },
        {
            id: 4,
            name: "Авторский Раф Лаванда",
            category: "drinks",
            price: 380,
            weight: "350 мл",
            desc: "Двойной эспрессо, сливки, цветы лаванды и органический сироп.",
            image: "https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=800&auto=format&fit=crop",
            tag: "Бар"
        },
        {
            id: 5,
            name: "Флэт Уайт",
            category: "drinks",
            price: 320,
            weight: "200 мл",
            desc: "Двойная порция ристретто с шелковистой микропеной взбитого молока.",
            image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?q=80&w=800&auto=format&fit=crop",
            tag: "Бар"
        },
        {
            id: 6,
            name: "Батч-брю (Фильтр)",
            category: "drinks",
            price: 250,
            weight: "300 мл",
            desc: "Свежезаваренный фильтр-кофе из сезонного сорта зерна недели.",
            image: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?q=80&w=800&auto=format&fit=crop",
            tag: "Бар"
        },
        {
            id: 7,
            name: "Миндальный круассан",
            category: "desserts",
            price: 290,
            weight: "120г",
            desc: "Хрустящая слоеная выпечка с франжипаном и миндальными лепестками.",
            image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop",
            tag: "Выпечка"
        },
        {
            id: 8,
            name: "Баскский чизкейк",
            category: "desserts",
            price: 390,
            weight: "150г",
            desc: "Нежнейший сливочный десерт с карамелизированной корочкой.",
            image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=800&auto=format&fit=crop",
            tag: "Десерт"
        }
    ];

    let cart = [];

    // Элементы DOM
    const productGrid = document.getElementById('productGrid');
    const searchInput = document.getElementById('searchInput');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cartTrigger = document.getElementById('cartTrigger');
    const cartDrawer = document.getElementById('cartDrawer');
    const closeCart = document.getElementById('closeCart');
    const cartBackdrop = document.getElementById('cartBackdrop');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartBadge = document.getElementById('cartBadge');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const toastNotification = document.getElementById('toastNotification');
    const toastMessage = document.getElementById('toastMessage');

    // Рендер каталога
    function renderProducts(items) {
        if (!productGrid) return;
        if (items.length === 0) {
            productGrid.innerHTML = '<p class="empty-search" style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">Ничего не найдено по вашему запросу.</p>';
            return;
        }

        productGrid.innerHTML = items.map(item => `
            <div class="product-card" data-category="${item.category}">
                <div class="product-image">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                    <span class="product-tag">${item.tag}</span>
                </div>
                <div class="product-content">
                    <h3>${item.name}</h3>
                    <p class="product-desc">${item.desc}</p>
                    <div class="product-bottom">
                        <span class="price">${item.price} ₽</span>
                        <button class="btn-sm add-to-cart" data-id="${item.id}">В корзину</button>
                    </div>
                </div>
            </div>
        `).join('');

        // Привязка кнопок добавления
        document.querySelectorAll('.add-to-cart, .add-to-cart-quick').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(btn.dataset.id);
                let product;
                if (id) {
                    product = products.find(p => p.id === id);
                } else {
                    product = {
                        name: btn.dataset.name,
                        price: parseInt(btn.dataset.price),
                        image: btn.dataset.img
                    };
                }
                addToCart(product);
            });
        });
    }

    // Инициализация отображения
    renderProducts(products);

    // Фильтрация и поиск
    let currentFilter = 'all';
    let searchQuery = '';

    function filterAndSearch() {
        let filtered = products;
        if (currentFilter !== 'all') {
            filtered = filtered.filter(p => p.category === currentFilter);
        }
        if (searchQuery.trim() !== '') {
            const q = searchQuery.toLowerCase();
            filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
        }
        renderProducts(filtered);
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            currentFilter = btn.dataset.filter;
            filterAndSearch();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            filterAndSearch();
        });
    }

    // Управление корзиной
    function addToCart(product) {
        const existing = cart.find(item => item.name === product.name);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCartUI();
        showToast(`Товар «${product.name}» добавлен в корзину`);
    }

    function updateCartUI() {
        const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        if (cartBadge) cartBadge.textContent = totalCount;
        if (cartTotalPrice) cartTotalPrice.textContent = `${totalPrice} ₽`;

        if (!cartItemsList) return;
        if (cart.length === 0) {
            cartItemsList.innerHTML = '<p class="cart-empty">Ваша корзина пуста</p>';
            return;
        }

        cartItemsList.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <img src="${item.image || 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=200&auto=format&fit=crop'}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <span class="cart-item-price">${item.price} ₽</span>
                    <div class="cart-item-controls">
                        <button class="qty-btn" data-index="${index}" data-delta="-1" aria-label="Уменьшить количество">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" data-index="${index}" data-delta="1" aria-label="Увеличить количество">+</button>
                    </div>
                </div>
                <button class="remove-item" data-index="${index}" aria-label="Удалить товар">&times;</button>
            </div>
        `).join('');

        // Делегирование событий для элементов корзины
        cartItemsList.querySelectorAll('.qty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.index);
                const delta = parseInt(btn.dataset.delta);
                changeQty(idx, delta);
            });
        });

        cartItemsList.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.index);
                removeItem(idx);
            });
        });
    }

    function changeQty(index, delta) {
        cart[index].quantity += delta;
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        updateCartUI();
    }

    function removeItem(index) {
        cart.splice(index, 1);
        updateCartUI();
    }

    function openCartModal() {
        if (cartDrawer) {
            cartDrawer.classList.add('open');
            cartDrawer.setAttribute('aria-hidden', 'false');
        }
    }

    function closeCartModal() {
        if (cartDrawer) {
            cartDrawer.classList.remove('open');
            cartDrawer.setAttribute('aria-hidden', 'true');
        }
    }

    if (cartTrigger) {
        cartTrigger.addEventListener('click', openCartModal);
    }
    if (closeCart) {
        closeCart.addEventListener('click', closeCartModal);
    }
    if (cartBackdrop) {
        cartBackdrop.addEventListener('click', closeCartModal);
    }

    // Тост уведомления
    function showToast(msg) {
        if (!toastNotification || !toastMessage) return;
        toastMessage.textContent = msg;
        toastNotification.classList.add('show');
        setTimeout(() => {
            toastNotification.classList.remove('show');
        }, 3000);
    }

    // Мобильное меню
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            hamburger.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', isOpen);
        });
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Калькулятор подписки
    const subSizeRadios = document.querySelectorAll('#subSize input');
    const subFreqRadios = document.querySelectorAll('#subFreq input');
    const subGrindSelect = document.getElementById('subGrind');
    const subTotalPrice = document.getElementById('subTotalPrice');
    const subOrderBtn = document.getElementById('subOrderBtn');

    function calculateSubscription() {
        let size = 250;
        subSizeRadios.forEach(r => {
            if (r.checked) size = parseInt(r.value);
        });

        let freqMultiplier = 1;
        subFreqRadios.forEach(r => {
            if (r.checked) freqMultiplier = parseInt(r.value);
        });

        let basePrice = 890;
        if (size === 500) basePrice = 1650;
        if (size === 1000) basePrice = 3100;

        const total = basePrice * freqMultiplier;
        if (subTotalPrice) subTotalPrice.textContent = `${total} ₽`;
    }

    subSizeRadios.forEach(r => r.addEventListener('change', () => {
        document.querySelectorAll('#subSize .radio-pill').forEach(p => p.classList.remove('active'));
        r.closest('.radio-pill').classList.add('active');
        calculateSubscription();
    }));

    subFreqRadios.forEach(r => r.addEventListener('change', () => {
        document.querySelectorAll('#subFreq .radio-pill').forEach(p => p.classList.remove('active'));
        r.closest('.radio-pill').classList.add('active');
        calculateSubscription();
    }));

    if (subOrderBtn) {
        subOrderBtn.addEventListener('click', () => {
            showToast('Подписка успешно оформлена! Демо-режим.');
        });
    }

    // Формы
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Столик успешно забронирован! Мы ждем вас. (Демо-режим)');
            bookingForm.reset();
        });
    }

    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Спасибо за подписку на новости кофейни! (Демо-режим)');
            newsletterForm.reset();
        });
    }

    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showToast('Ваша корзина пуста');
                return;
            }
            showToast('Заказ принят в обработку (Демо-режим без отправки на сервер)');
            cart = [];
            updateCartUI();
            closeCartModal();
        });
    }

    // Переключатель языка (демо)
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            showToast('Язык интерфейса: Русский (RU)');
        });
    }
});