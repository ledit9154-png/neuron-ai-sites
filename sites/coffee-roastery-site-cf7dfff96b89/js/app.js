document.addEventListener('DOMContentLoaded', () => {
    // Данные меню
    const menuItems = [
        {
            id: 'm1',
            category: 'coffee',
            title: 'Эспрессо',
            description: 'Классика кофейного мастерства с плотной золотистой крема.',
            price: 160,
            tag: 'Классика',
            image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'm2',
            category: 'coffee',
            title: 'Капучино',
            description: 'Идеальный баланс эспрессо и нежной бархатистой молочной пены.',
            price: 230,
            tag: 'Хит продаж',
            image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'm3',
            category: 'coffee',
            title: 'Флэт Уайт',
            description: 'Двойной порционный эспрессо с микропеной молока. Яркий вкус.',
            price: 260,
            tag: 'Бодрящий',
            image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'm4',
            category: 'tea',
            title: 'Церемониальная Матча',
            description: 'Японская зеленая матча высшего сорта на кокосовом молоке.',
            price: 290,
            tag: 'Суперфуд',
            image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'm5',
            category: 'dessert',
            title: 'Чизкейк Нью-Йорк',
            description: 'Классический нежный десерт по традиционному рецепту.',
            price: 320,
            tag: 'Десерт',
            image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'm6',
            category: 'dessert',
            title: 'Круассан миндальный',
            description: 'Свежеиспеченный хрустящий круассан с миндальным франжипаном.',
            price: 240,
            tag: 'Выпечка',
            image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80'
        }
    ];

    // Данные интернет-магазина зерна
    const shopItems = [
        {
            id: 's1',
            title: 'Эфиопия Сидамо Гр.1',
            description: 'Ноты жасмина, бергамота и спелого персика. Мытая обработка.',
            weight: '250г',
            price: 850,
            image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 's2',
            title: 'Колумбия Уила',
            description: 'Шоколадный профиль с нотами карамели и красного яблока.',
            weight: '250г',
            price: 790,
            image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 's3',
            title: 'Гватемала Антигуа',
            description: 'Плотное тело, ноты темного шоколада, пряностей и цитрусов.',
            weight: '250г',
            price: 820,
            image: 'https://images.unsplash.com/photo-1611854779393-1b2da9d401fe?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 's4',
            title: 'Эспрессо Бленд №1',
            description: 'Сбалансированная смесь Бразилии и Эфиопии для кофемашин.',
            weight: '1000г',
            price: 2100,
            image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80'
        }
    ];

    // Корзина
    let cart = JSON.parse(localStorage.getItem('aroma_cart')) || [];

    // Элементы DOM
    const menuGrid = document.getElementById('menuGrid');
    const shopGrid = document.getElementById('shopGrid');
    const cartBtn = document.getElementById('cartBtn');
    const cartBadge = document.getElementById('cartBadge');
    const cartModal = document.getElementById('cartModal');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    const openBookingModal = document.getElementById('openBookingModal');
    const bookingModal = document.getElementById('bookingModal');
    const closeBookingBtn = document.getElementById('closeBookingBtn');
    const bookingForm = document.getElementById('bookingForm');
    
    const burgerBtn = document.getElementById('burgerBtn');
    const navLinks = document.querySelector('.nav-links');
    
    const toast = document.getElementById('toastNotification');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const newsletterForm = document.getElementById('newsletterForm');

    // Отрендерить меню
    function renderMenu(filter = 'all') {
        if (!menuGrid) return;
        const filtered = filter === 'all' ? menuItems : menuItems.filter(i => i.category === filter);
        menuGrid.innerHTML = filtered.map(item => `
            <div class="menu-card">
                <div class="card-img-wrapper">
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                    <span class="card-tag">${item.tag}</span>
                </div>
                <div class="card-body">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <div class="card-footer">
                        <span class="price">${item.price} ₽</span>
                        <button class="btn-add" onclick="window.addToCart('${item.id}', '${item.title}', ${item.price}, 'menu')">В корзину</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Отрендерить магазин
    function renderShop() {
        if (!shopGrid) return;
        shopGrid.innerHTML = shopItems.map(item => `
            <div class="shop-card">
                <div class="card-img-wrapper">
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                    <span class="card-tag">${item.weight}</span>
                </div>
                <div class="card-body">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <div class="card-footer">
                        <span class="price">${item.price} ₽</span>
                        <button class="btn-add" onclick="window.addToCart('${item.id}', '${item.title}', ${item.price}, 'shop')">Купить</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Глобальная функция добавления в корзину
    window.addToCart = (id, title, price, type) => {
        const existing = cart.find(i => i.id === id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ id, title, price, quantity: 1 });
        }
        saveAndRenderCart();
        showToast(`«${title}» добавлен в корзину`);
    };

    function saveAndRenderCart() {
        localStorage.setItem('aroma_cart', JSON.stringify(cart));
        const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBadge.textContent = totalQty;
        
        // Рендер элементов в модалке
        if (cart.length === 0) {
            cartItemsList.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 20px;">Ваша корзина пуста</p>';
        } else {
            cartItemsList.innerHTML = cart.map(item => `
                <div class="cart-item-row">
                    <div class="cart-item-info">
                        <h4>${item.title}</h4>
                        <span>${item.price} ₽ × ${item.quantity}</span>
                    </div>
                    <div class="cart-item-actions">
                        <button class="qty-btn" onclick="window.changeQty('${item.id}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="window.changeQty('${item.id}', 1)">+</button>
                        <button class="remove-item" onclick="window.removeItem('${item.id}')">&times;</button>
                    </div>
                </div>
            `).join('');
        }

        const totalSum = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalPrice.textContent = `${totalSum} ₽`;
    }

    window.changeQty = (id, delta) => {
        const item = cart.find(i => i.id === id);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                cart = cart.filter(i => i.id !== id);
            }
            saveAndRenderCart();
        }
    };

    window.removeItem = (id) => {
        cart = cart.filter(i => i.id !== id);
        saveAndRenderCart();
    };

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Анимация счетчиков в hero
    const statsNumbers = document.querySelectorAll('.stat-num');
    let animated = false;

    function checkCounters() {
        if (animated) return;
        const heroSection = document.querySelector('.hero');
        if (!heroSection) return;
        const rect = heroSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
            animated = true;
            statsNumbers.forEach(num => {
                const target = +num.getAttribute('data-count');
                const suffix = num.getAttribute('data-suffix') || '';
                let current = 0;
                const duration = 2000;
                const stepTime = 30;
                const steps = duration / stepTime;
                const increment = target / steps;

                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        num.textContent = target.toLocaleString() + suffix;
                        clearInterval(timer);
                    } else {
                        num.textContent = Math.floor(current).toLocaleString() + suffix;
                    }
                }, stepTime);
            });
        }
    }

    window.addEventListener('scroll', checkCounters);
    checkCounters();

    // Фильтры меню
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu(btn.getAttribute('data-filter'));
        });
    });

    // Управление модалками
    cartBtn.addEventListener('click', () => {
        cartModal.classList.add('open');
        cartModal.setAttribute('aria-hidden', 'false');
    });
    closeCartBtn.addEventListener('click', () => {
        cartModal.classList.remove('open');
        cartModal.setAttribute('aria-hidden', 'true');
    });
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('open');
            cartModal.setAttribute('aria-hidden', 'true');
        }
    });

    openBookingModal.addEventListener('click', () => {
        bookingModal.classList.add('open');
        bookingModal.setAttribute('aria-hidden', 'false');
    });
    closeBookingBtn.addEventListener('click', () => {
        bookingModal.classList.remove('open');
        bookingModal.setAttribute('aria-hidden', 'true');
    });
    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            bookingModal.classList.remove('open');
            bookingModal.setAttribute('aria-hidden', 'true');
        }
    });

    // Оформление заказа
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Корзина пуста!');
            return;
        }
        showToast('Заказ успешно оформлен! Ожидайте звонок.');
        cart = [];
        saveAndRenderCart();
        cartModal.classList.remove('open');
        cartModal.setAttribute('aria-hidden', 'true');
    });

    // Отправка формы бронирования
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        bookingModal.classList.remove('open');
        bookingModal.setAttribute('aria-hidden', 'true');
        showToast('Столик успешно забронирован! Ждем вас.');
        bookingForm.reset();
    });

    // Подписка на рассылку
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Спасибо за подписку! Промокод отправлен на почту.');
        newsletterForm.reset();
    });

    // Мобильное меню
    burgerBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Инициализация при загрузке
    renderMenu();
    renderShop();
    saveAndRenderCart();
});