/* Aroma Craft & Roasters Application JavaScript */

document.addEventListener('DOMContentLoaded', () => {

    // Данные каталога напитков
    const menuData = [
        {
            id: 'm1',
            category: 'espresso',
            name: 'Эспрессо Доппио',
            desc: 'Двойная порция насыщенного спешелти эспрессо с нотами темного шоколада.',
            price: 220,
            img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 'm2',
            category: 'espresso',
            name: 'Капучино Классик',
            desc: 'Эспрессо с бархатистой микропеной молока и сладковатым послевкусием.',
            price: 310,
            img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 'm3',
            category: 'author',
            name: 'Лаванда Раф',
            desc: 'Авторский кофейный напиток с натуральным лавандовым сиропом и сливками.',
            price: 390,
            img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 'm4',
            category: 'author',
            name: 'Апельсиновый Раф / Бамбл',
            desc: 'Яркое сочетание эспрессо, свежевыжатого апельсинового сока и карамели.',
            price: 410,
            img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 'm5',
            category: 'matcha',
            name: 'Церемониальная Матча Латте',
            desc: 'Японская зеленая матча высшего сорта с нежным растительным или коровьим молоком.',
            price: 370,
            img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 'm6',
            category: 'bakery',
            name: 'Миндальный Круассан',
            desc: 'Свежеиспеченный хрустящий круассан с франжипаном и лепестками миндаля.',
            price: 290,
            img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop'
        }
    ];

    // Данные интернет-магазина зерна
    const productsData = [
        {
            id: 'p1',
            category: 'espresso',
            name: 'Colombia Huila',
            roast: 'Светлая обжарка',
            notes: 'Ноты молочного шоколада, карамели и красного яблока',
            price: 1150,
            badge: 'Хит продаж',
            img: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 'p2',
            category: 'filter',
            name: 'Ethiopia Yirgacheffe',
            roast: 'Светлая обжарка',
            notes: 'Цветочные ноты, бергамот, спелый персик',
            price: 1290,
            badge: 'New',
            img: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 'p3',
            category: 'espresso',
            name: 'Brazil Santos',
            roast: 'Средняя обжарка',
            notes: 'Жареный фундук, какао-бобы, мандарин',
            price: 990,
            badge: 'Классика',
            img: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 'p4',
            category: 'drip',
            name: 'Дрип-пакеты Box (10 шт)',
            roast: 'Ассорти сортов',
            notes: 'Удобно заваривать дома, в офисе и в путешествии',
            price: 890,
            badge: 'Подарок',
            img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop'
        }
    ];

    // Состояние корзины
    let cart = [];

    // DOM Элементы
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const menuGrid = document.getElementById('menuGrid');
    const productsGrid = document.getElementById('productsGrid');
    const cartBtn = document.getElementById('cartBtn');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCart = document.getElementById('closeCart');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const toast = document.getElementById('toast');
    const newsletterForm = document.getElementById('newsletterForm');

    // Мобильное меню
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            mobileToggle.classList.toggle('open');
        });

        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                mobileToggle.classList.remove('open');
            });
        });
    }

    // Рендер меню напитков
    function renderMenu(category = 'espresso') {
        if (!menuGrid) return;
        const filtered = menuData.filter(item => item.category === category);
        menuGrid.innerHTML = filtered.map(item => `
            <div class="menu-item">
                <img src="${item.img}" alt="${item.name}" class="menu-item-img" loading="lazy">
                <div class="menu-item-info">
                    <div class="menu-item-header">
                        <h4>${item.name}</h4>
                        <span class="menu-item-price">${item.price} ₽</span>
                    </div>
                    <p class="menu-item-desc">${item.desc}</p>
                    <button class="menu-item-action" data-id="${item.id}" data-type="menu">В корзину</button>
                </div>
            </div>
        `).join('');

        attachAddToCartListeners();
    }

    // Рендер магазина зерна
    function renderProducts(filter = 'all') {
        if (!productsGrid) return;
        const filtered = filter === 'all' ? productsData : productsData.filter(item => item.category === filter);
        productsGrid.innerHTML = filtered.map(item => `
            <div class="product-card">
                <div class="product-img-wrap">
                    <span class="product-badge">${item.badge}</span>
                    <img src="${item.img}" alt="${item.name}" class="product-img" loading="lazy">
                </div>
                <div class="product-content">
                    <span class="product-roast">${item.roast}</span>
                    <h3 class="product-title">${item.name}</h3>
                    <p class="product-notes">${item.notes}</p>
                    <div class="product-footer">
                        <span class="product-price">${item.price} ₽</span>
                        <button class="product-add" data-id="${item.id}" data-type="product" aria-label="Добавить в корзину">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        attachAddToCartListeners();
    }

    // Обработчики вкладок меню
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderMenu(e.target.dataset.category);
        });
    });

    // Обработчики фильтров магазина
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderProducts(e.target.dataset.filter);
        });
    });

    // Добавление в корзину
    function attachAddToCartListeners() {
        document.querySelectorAll('[data-type="menu"], [data-type="product"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.id;
                const type = e.currentTarget.dataset.type;
                const item = type === 'menu' ? menuData.find(m => m.id === id) : productsData.find(p => p.id === id);
                
                if (item) {
                    addToCart(item);
                }
            });
        });
    }

    function addToCart(item) {
        const existing = cart.find(i => i.id === item.id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...item, quantity: 1 });
        }
        updateCartUI();
        showToast(`«${item.name}» добавлен в корзину`);
    }

    function updateCartUI() {
        const totalQty = cart.reduce((sum, i) => sum + i.quantity, 0);
        const totalPrice = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);

        if (cartCount) cartCount.textContent = totalQty;
        if (cartTotalPrice) cartTotalPrice.textContent = `${totalPrice} ₽`;

        if (cartItemsContainer) {
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p style="color: var(--muted); text-align: center; padding: 2rem 0;">Ваша корзина пуста</p>';
            } else {
                cartItemsContainer.innerHTML = cart.map(item => `
                    <div class="cart-item">
                        <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                        <div class="cart-item-info">
                            <div class="cart-item-title">${item.name}</div>
                            <div class="cart-item-price">${item.price} ₽</div>
                            <div class="cart-item-controls">
                                <button class="cart-qty-btn" onclick="window.changeQty('${item.id}', -1)" aria-label="Уменьшить количество">-</button>
                                <span>${item.quantity}</span>
                                <button class="cart-qty-btn" onclick="window.changeQty('${item.id}', 1)" aria-label="Увеличить количество">+</button>
                                <button class="cart-remove" onclick="window.removeItem('${item.id}')">Удалить</button>
                            </div>
                        </div>
                    </div>
                `).join('');
            }
        }
    }

    // Глобальные методы для управления количеством в корзине
    window.changeQty = function(id, delta) {
        const item = cart.find(i => i.id === id);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                cart = cart.filter(i => i.id !== id);
            }
            updateCartUI();
        }
    };

    window.removeItem = function(id) {
        cart = cart.filter(i => i.id !== id);
        updateCartUI();
    };

    // Управление выдвижной корзиной
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            cartDrawer.classList.add('open');
            cartOverlay.classList.add('open');
        });
    }

    if (closeCart) {
        closeCart.addEventListener('click', closeCartDrawer);
    }

    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCartDrawer);
    }

    function closeCartDrawer() {
        cartDrawer.classList.remove('open');
        cartOverlay.classList.remove('open');
    }

    // Закрытие корзины по клавише Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCartDrawer();
            if (navMenu) {
                navMenu.classList.remove('open');
                if (mobileToggle) mobileToggle.classList.remove('open');
            }
        }
    });

    // Оформление заказа
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Ваша корзина пуста');
                return;
            }
            alert('Спасибо за заказ! В реальном проекте здесь открывается платежный шлюз.');
            cart = [];
            updateCartUI();
            closeCartDrawer();
        });
    }

    // Toast уведомления
    function showToast(text) {
        if (!toast) return;
        toast.textContent = text;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Форма подписки
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Спасибо за подписку! Промокод отправлен на ваш email.');
            newsletterForm.reset();
        });
    }

    // Инициализация рендеринга
    renderMenu('espresso');
    renderProducts('all');
    updateCartUI();

    // GSAP анимации и анимированные счетчики
    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);

        // Анимация хедера и геро-блока
        gsap.from('.hero-content > *', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power2.out'
        });

        gsap.from('.hero-visual', {
            opacity: 0,
            scale: 0.95,
            duration: 1,
            delay: 0.3,
            ease: 'power2.out'
        });

        // Анимация счетчиков
        const statNums = document.querySelectorAll('.stat-num');
        statNums.forEach(num => {
            const target = parseInt(num.getAttribute('data-count'), 10);
            const suffix = num.getAttribute('data-suffix') || '';
            
            ScrollTrigger.create({
                trigger: num,
                start: 'top 85%',
                once: true,
                onEnter: () => {
                    gsap.to({ val: 0 }, {
                        val: target,
                        duration: 2,
                        ease: 'power1.out',
                        onUpdate: function() {
                            num.textContent = Math.floor(this.targets()[0].val) + suffix;
                        }
                    });
                }
            });
        });

        // Появление секций при скролле
        gsap.utils.toArray('.craft-card, .menu-item, .product-card, .gallery-item').forEach(card => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 90%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                y: 40,
                duration: 0.6,
                ease: 'power2.out'
            });
        });
    }

});