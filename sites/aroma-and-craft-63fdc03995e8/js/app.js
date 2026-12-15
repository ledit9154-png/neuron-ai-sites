/* ==========================================================================
   Aroma & Craft — Frontend JavaScript Application
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Database of Menu Items
    const menuItems = [
        {
            id: 1,
            name: 'Эспрессо Доппио',
            category: 'espresso',
            price: 220,
            desc: 'Двойная порция насыщенного спешелти эспрессо с нотами темного шоколада.',
            img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 2,
            name: 'Капучино на зерне Эфиопия',
            category: 'espresso',
            price: 290,
            desc: 'Классический кофейный напиток с бархатистой микропеной молока.',
            img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 3,
            name: 'Флэт Уайт',
            category: 'espresso',
            price: 320,
            desc: 'Двойной ристретто с нежным взбитым молоком для истинных ценителей крепости.',
            img: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 4,
            name: 'Лаванда-Мед Раф',
            category: 'author',
            price: 390,
            desc: 'Эспрессо, сливки 10%, натуральный лавандовый сироп и горный мед.',
            img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 5,
            name: 'Апельсиновый Бамбл',
            category: 'author',
            price: 360,
            desc: 'Освежающий слоистый коктейль из свежевыжатого апельсинового сока и эспрессо.',
            img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 6,
            name: 'Айс Латте Карамель',
            category: 'author',
            price: 370,
            desc: 'Холодный кофейный напиток с ледяной крошкой и домашней карамелью.',
            img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 7,
            name: 'Фильтр-кофе V60',
            category: 'filter',
            price: 250,
            desc: 'Чистый яркий вкус кофе заварного метода приготовления через воронку.',
            img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 8,
            name: 'Колд Брю (Холодная экстракция)',
            category: 'filter',
            price: 280,
            desc: 'Кофе холодного заваривания в течение 12 часов с легкими фруктовыми нотами.',
            img: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 9,
            name: 'Фисташковый рулет',
            category: 'dessert',
            price: 340,
            desc: 'Нежный бисквит с фисташковым кремом и малиновой начинкой.',
            img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 10,
            name: 'Морковный кекс с грецким орехом',
            category: 'dessert',
            price: 280,
            desc: 'Ароматный пряный десерт с кремом из творожного сыра.',
            img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=800&auto=format&fit=crop'
        }
    ];

    // Database of Coffee Beans Catalog
    const catalogItems = [
        {
            id: 101,
            name: 'Ethiopia Yirgacheffe G1',
            notes: 'Ноты: жасмин, бергамот, спелая земляника',
            roast: 'Светлая обжарка (фильтр)',
            weight: '250 г',
            price: 890,
            img: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 102,
            name: 'Colombia Supremo',
            notes: 'Ноты: молочный шоколад, фундук, красное яблоко',
            roast: 'Средняя обжарка (эспрессо)',
            weight: '250 г',
            price: 820,
            img: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 103,
            name: 'Brazil Santos NY2',
            notes: 'Ноты: какао-бобы, жареный миндаль, карамель',
            roast: 'Темная обжарка (плотный вкус)',
            weight: '250 г',
            price: 760,
            img: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600&auto=format&fit=crop'
        }
    ];

    // Cart State
    let cart = [];

    // DOM Elements
    const menuGrid = document.getElementById('menuGrid');
    const catalogGrid = document.getElementById('catalogGrid');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const cartToggleBtn = document.getElementById('cartToggleBtn');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartCount = document.getElementById('cartCount');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const burgerBtn = document.getElementById('burgerBtn');
    const nav = document.getElementById('nav');
    const bookingForm = document.getElementById('bookingForm');
    const subscribeForm = document.getElementById('subscribeForm');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalTitle = document.getElementById('modalTitle');
    const modalText = document.getElementById('modalText');

    // Render Menu
    function renderMenu(category = 'all') {
        if (!menuGrid) return;
        menuGrid.innerHTML = '';
        
        const filtered = category === 'all' 
            ? menuItems 
            : menuItems.filter(item => item.category === category);

        filtered.forEach(item => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-img">
                    <img src="${item.img}" alt="${item.name}" loading="lazy">
                </div>
                <div class="product-content">
                    <div>
                        <h3 class="product-title">${item.name}</h3>
                        <p class="product-desc">${item.desc}</p>
                    </div>
                    <div class="product-footer">
                        <span class="price">${item.price} ₽</span>
                        <button class="btn-icon-add add-to-cart-btn" data-id="${item.id}" data-type="menu" aria-label="Добавить ${item.name} в корзину">+</button>
                    </div>
                </div>
            `;
            menuGrid.appendChild(card);
        });

        bindAddToCartButtons();
    }

    // Render Catalog
    function renderCatalog() {
        if (!catalogGrid) return;
        catalogGrid.innerHTML = '';

        catalogItems.forEach(item => {
            const card = document.createElement('div');
            card.className = 'catalog-card';
            card.innerHTML = `
                <div class="catalog-img">
                    <img src="${item.img}" alt="${item.name}" loading="lazy">
                </div>
                <div class="catalog-info">
                    <h3>${item.name}</h3>
                    <div class="catalog-notes">${item.notes}</div>
                    <div class="catalog-meta">
                        <span>${item.roast}</span>
                        <span>${item.weight}</span>
                    </div>
                </div>
                <div class="catalog-footer">
                    <span class="price">${item.price} ₽</span>
                    <button class="btn btn-primary add-to-cart-btn" data-id="${item.id}" data-type="catalog">В корзину</button>
                </div>
            `;
            catalogGrid.appendChild(card);
        });

        bindAddToCartButtons();
    }

    // Add to Cart functionality
    function bindAddToCartButtons() {
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                const type = e.currentTarget.getAttribute('data-type');
                let product = null;

                if (type === 'menu') {
                    product = menuItems.find(i => i.id === id);
                } else {
                    product = catalogItems.find(i => i.id === id);
                }

                if (product) {
                    addToCart(product);
                }
            });
        });

        // Also handle the feature hero card button
        const heroAddBtn = document.querySelector('.hero-feature-card .btn-icon-add');
        if (heroAddBtn && !heroAddBtn.hasAttribute('data-bound')) {
            heroAddBtn.setAttribute('data-bound', 'true');
            heroAddBtn.addEventListener('click', () => {
                const name = heroAddBtn.getAttribute('data-name');
                const price = parseInt(heroAddBtn.getAttribute('data-price'));
                const img = heroAddBtn.getAttribute('data-img');
                addToCart({ id: 999, name, price, img });
            });
        }
    }

    function addToCart(product) {
        const existing = cart.find(item => item.id === product.id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCartUI();
        openCart();
    }

    function updateCartUI() {
        if (!cartItemsList) return;
        cartItemsList.innerHTML = '';

        let totalCount = 0;
        let totalPrice = 0;

        if (cart.length === 0) {
            cartItemsList.innerHTML = '<div class="cart-empty">Ваша корзина пуста</div>';
        } else {
            cart.forEach(item => {
                totalCount += item.quantity;
                totalPrice += item.price * item.quantity;

                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">${item.price} ₽</div>
                        <div class="cart-item-controls">
                            <button class="qty-btn decrease-qty" data-id="${item.id}" aria-label="Уменьшить количество">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn increase-qty" data-id="${item.id}" aria-label="Увеличить количество">+</button>
                            <button class="cart-item-remove" data-id="${item.id}">Удалить</button>
                        </div>
                    </div>
                `;
                cartItemsList.appendChild(cartItem);
            });
        }

        if (cartCount) cartCount.textContent = totalCount;
        if (cartTotalPrice) cartTotalPrice.textContent = totalPrice + ' ₽';

        bindCartControls();
    }

    function bindCartControls() {
        document.querySelectorAll('.increase-qty').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                const item = cart.find(i => i.id === id);
                if (item) {
                    item.quantity += 1;
                    updateCartUI();
                }
            });
        });

        document.querySelectorAll('.decrease-qty').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                const item = cart.find(i => i.id === id);
                if (item) {
                    item.quantity -= 1;
                    if (item.quantity <= 0) {
                        cart = cart.filter(i => i.id !== id);
                    }
                    updateCartUI();
                }
            });
        });

        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                cart = cart.filter(i => i.id !== id);
                updateCartUI();
            });
        });
    }

    // Cart open/close
    function openCart() {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('open');
    }

    function closeCart() {
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('open');
    }

    if (cartToggleBtn) cartToggleBtn.addEventListener('click', openCart);
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

    // Tabs handling
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-category');
            renderMenu(category);
        });
    });

    // Mobile Menu Burger
    if (burgerBtn && nav) {
        burgerBtn.addEventListener('click', () => {
            nav.classList.toggle('open');
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('open');
            });
        });
    }

    // Booking Form Handler
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showModal(
                'Столик забронирован!',
                'Мы ждем вас в назначенное время. SMS-подтверждение отправлено на ваш телефон.'
            );
            bookingForm.reset();
        });
    }

    // Subscribe Form Handler
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showModal(
                'Вы подписаны!',
                'Промокод на скидку 15% отправлен на ваш email. Приятных покупок!'
            );
            subscribeForm.reset();
        });
    }

    // Checkout Button
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) return;
            closeCart();
            showModal(
                'Заказ успешно оформлен!',
                'Спасибо за покупку! Наш бариста уже начал собирать ваш заказ.'
            );
            cart = [];
            updateCartUI();
        });
    }

    // Modal Functions
    function showModal(title, text) {
        modalTitle.textContent = title;
        modalText.textContent = text;
        modalBackdrop.classList.add('open');
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', () => {
            modalBackdrop.classList.remove('open');
        });
    }

    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) {
                modalBackdrop.classList.remove('open');
            }
        });
    }

    // Initialize Initial Data
    renderMenu('all');
    renderCatalog();

    // GSAP Counter Animation & ScrollTrigger Initialization
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Animate numeric counters
        const statNums = document.querySelectorAll('.stat-num');
        statNums.forEach(numEl => {
            const target = parseInt(numEl.getAttribute('data-count'));
            const suffix = numEl.getAttribute('data-suffix') || '';
            
            ScrollTrigger.create({
                trigger: numEl,
                start: 'top 85%',
                once: true,
                onEnter: () => {
                    gsap.to({ val: 0 }, {
                        val: target,
                        duration: 2,
                        ease: 'power1.out',
                        onUpdate: function() {
                            numEl.textContent = Math.floor(this.targets()[0].val) + suffix;
                        }
                    });
                }
            });
        });
    }
});
