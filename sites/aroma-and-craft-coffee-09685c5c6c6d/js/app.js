/* Aroma & Craft Interactive Engine */

document.addEventListener('DOMContentLoaded', () => {
    // Menu Data
    const menuItems = [
        {
            id: 'm1',
            name: 'Аффгато с фисташковым урбечем',
            category: 'espresso',
            price: 420,
            tag: 'Хит сезона',
            desc: 'Двойной ристретто на органическом пломбире с добавлением натуральной фисташковой пасты.',
            image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'm2',
            name: 'Лавандовый раф',
            category: 'signature',
            price: 390,
            tag: 'Бестселлер',
            desc: 'Авторский эспрессо с цветочными бутонами французской лаванды и нежными сливками.',
            image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'm3',
            name: 'Бум-Латте на кокосовом',
            category: 'signature',
            price: 410,
            tag: 'Vegan',
            desc: 'Насыщенный шот эспрессо с воздушной пенкой из натурального кокосового молока.',
            image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'm4',
            name: 'Флэт Уайт',
            category: 'espresso',
            price: 340,
            tag: 'Классика',
            desc: 'Двойная порция бархатного эспрессо и микропена шелковистой текстуры молока.',
            image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'm5',
            name: 'Чизкейк Нью-Йорк с маракуйей',
            category: 'desserts',
            price: 450,
            tag: 'Десерт',
            desc: 'Классический сливочный десерт на песочной основе с ярким тропическим соусом.',
            image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'm6',
            name: 'Шоколадный фондант',
            category: 'desserts',
            price: 390,
            tag: 'Крафтовый',
            desc: 'Теплый бисквит с текучим центром из бельгийского темного шоколада 72%.',
            image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'm7',
            name: 'Тост с авокадо и яйцом пашот',
            category: 'breakfast',
            price: 520,
            tag: 'Завтрак',
            desc: 'Хрустящий злаковый хлеб, спелое авокадо, яйцо пашот и соус голландез.',
            image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'm8',
            name: 'Сырники из фермерского творога',
            category: 'breakfast',
            price: 460,
            tag: 'Хит утра',
            desc: 'Подаются с домашней сметаной, сезонными ягодами и кленовым сиропом.',
            image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80'
        }
    ];

    // Beans Data
    const beansItems = [
        {
            id: 'b1',
            name: 'Эфиопия Иргачеффе G1',
            origin: 'Эфиопия • Мытая обработка',
            notes: 'Ноты: жасмин, бергамот, спелая земляника',
            roast: 'Светлая под фильтр',
            weight: '250 г',
            price: 890,
            image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'b2',
            name: 'Колумбия Уила Микролот',
            origin: 'Колумбия • Натуральная',
            notes: 'Ноты: молочный шоколад, фундук, сушеная вишня',
            roast: 'Средняя под эспрессо',
            weight: '250 г',
            price: 820,
            image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'b3',
            name: 'Гватемала Антигуа Вулканик',
            origin: 'Гватемала • Мытая',
            notes: 'Ноты: темный шоколад, карамель, пряности',
            roast: 'Средняя универсальная',
            weight: '250 г',
            price: 850,
            image: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&w=600&q=80'
        }
    ];

    // Cart State
    let cart = [];

    // DOM Elements
    const menuGrid = document.getElementById('menuGrid');
    const beansGrid = document.getElementById('beansGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const openCartBtn = document.getElementById('openCart');
    const closeCartBtn = document.getElementById('closeCart');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartBody = document.getElementById('cartBody');
    const cartBadge = document.getElementById('cartBadge');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileClose = document.getElementById('mobileClose');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const openBookingBtns = document.querySelectorAll('.booking-open-btn');
    const bookingModal = document.getElementById('bookingModal');
    const closeBooking = document.getElementById('closeBooking');

    const toast = document.getElementById('toastNotification');
    const toastText = document.getElementById('toastText');

    const contactForm = document.getElementById('contactForm');
    const bookingForm = document.getElementById('bookingForm');
    const newsletterForm = document.getElementById('newsletterForm');

    // Render Menu Items
    function renderMenu(filter = 'all') {
        if (!menuGrid) return;
        const filtered = filter === 'all' ? menuItems : menuItems.filter(item => item.category === filter);
        
        menuGrid.innerHTML = filtered.map(item => `
            <div class="menu-card">
                <div class="menu-img-wrap">
                    <span class="menu-tag-badge">${item.tag}</span>
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                </div>
                <div class="menu-card-body">
                    <div>
                        <h3>${item.name}</h3>
                        <p>${item.desc}</p>
                    </div>
                    <div class="menu-card-footer">
                        <span class="price">${item.price} ₽</span>
                        <button class="add-to-cart-btn" data-id="${item.id}" aria-label="Добавить в корзину">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        // Bind add to cart events
        menuGrid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                addToCart(btn.dataset.id, menuItems);
            });
        });
    }

    // Render Beans Items
    function renderBeans() {
        if (!beansGrid) return;
        beansGrid.innerHTML = beansItems.map(item => `
            <div class="bean-card">
                <div class="bean-img">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                </div>
                <div class="bean-body">
                    <span class="bean-origin">${item.origin}</span>
                    <h3>${item.name}</h3>
                    <p class="bean-notes">${item.notes}</p>
                    <div class="bean-meta">
                        <span>${item.roast}</span>
                        <span>${item.weight}</span>
                    </div>
                    <div class="bean-footer">
                        <span class="price">${item.price} ₽</span>
                        <button class="btn btn-primary" style="padding: 8px 16px; font-size: 0.9rem;" data-id="${item.id}">
                            В корзину
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        // Bind add to cart events for beans
        beansGrid.querySelectorAll('.btn-primary').forEach(btn => {
            btn.addEventListener('click', () => {
                addToCart(btn.dataset.id, beansItems);
            });
        });
    }

    // Add to Cart Logic
    function addToCart(id, sourceArray) {
        const item = sourceArray.find(i => i.id === id);
        if (!item) return;

        const existing = cart.find(i => i.id === id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...item, quantity: 1 });
        }

        updateCartUI();
        showToast(`«${item.name}» добавлено в заказ`);
    }

    // Update Cart UI
    function updateCartUI() {
        const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBadge.textContent = totalCount;

        if (cart.length === 0) {
            cartBody.innerHTML = '<p style="color: var(--muted); text-align: center; margin-top: 40px;">Ваша корзина пока пуста</p>';
            cartTotalPrice.textContent = '0 ₽';
            return;
        }

        cartBody.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h5>${item.name}</h5>
                    <span>${item.price} ₽</span>
                    <div class="cart-item-controls">
                        <button type="button" class="qty-decrease" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button type="button" class="qty-increase" data-id="${item.id}">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" data-id="${item.id}" aria-label="Удалить товар">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `).join('');

        // Bind cart item controls
        cartBody.querySelectorAll('.qty-decrease').forEach(btn => {
            btn.addEventListener('click', () => changeQty(btn.dataset.id, -1));
        });
        cartBody.querySelectorAll('.qty-increase').forEach(btn => {
            btn.addEventListener('click', () => changeQty(btn.dataset.id, 1));
        });
        cartBody.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => removeItem(btn.dataset.id));
        });

        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalPrice.textContent = `${totalPrice} ₽`;
    }

    // Cart manipulation helpers
    function changeQty(id, delta) {
        const item = cart.find(i => i.id === id);
        if (!item) return;
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        updateCartUI();
    }

    function removeItem(id) {
        cart = cart.filter(i => i.id !== id);
        updateCartUI();
    }

    // Toast Notification
    function showToast(text) {
        toastText.textContent = text;
        toast.classList.add('active');
        setTimeout(() => {
            toast.classList.remove('active');
        }, 3000);
    }

    // Filter Buttons Event
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu(btn.dataset.filter);
        });
    });

    // Cart Drawer Open/Close
    openCartBtn.addEventListener('click', () => {
        cartDrawer.classList.add('active');
        cartOverlay.classList.add('active');
    });

    closeCartBtn.addEventListener('click', () => {
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
    });

    cartOverlay.addEventListener('click', () => {
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
    });

    // Checkout Simulation
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Ваша корзина пуста!');
            return;
        }
        alert('Спасибо за заказ! В реальном приложении здесь происходит безопасная оплата и оформление доставки. Номер вашего демо-заказа: #' + Math.floor(100000 + Math.random() * 900000));
        cart = [];
        updateCartUI();
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
    });

    // Mobile Menu
    mobileToggle.addEventListener('click', () => {
        mobileMenu.classList.add('active');
    });

    mobileClose.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });

    // Booking Modal
    openBookingBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            bookingModal.classList.add('active');
            if (mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
            }
        });
    });

    closeBooking.addEventListener('click', () => {
        bookingModal.classList.remove('active');
    });

    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            bookingModal.classList.remove('active');
        }
    });

    // Forms Submissions
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Сообщение отправлено! Мы свяжемся с вами.');
            contactForm.reset();
        });
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Дегустация успешно забронирована!');
            bookingModal.classList.remove('active');
            bookingForm.reset();
        });
    }

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Вы успешно подписались на клуб!');
            newsletterForm.reset();
        });
    }

    // GSAP Animations & Counters
    if (typeof gsap !== 'undefined') {
        // Counter Animation
        const counters = document.querySelectorAll('.stat-num');
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-count');
            const suffix = counter.getAttribute('data-suffix') || '';
            
            gsap.to(counter, {
                scrollTrigger: {
                    trigger: counter,
                    start: 'top 85%',
                    once: true
                },
                innerHTML: target,
                duration: 2,
                snap: { innerHTML: 1 },
                onUpdate: function() {
                    counter.innerHTML = Math.ceil(counter.innerHTML) + suffix;
                }
            });
        });

        // Hero Entrance Choreography
        gsap.from('.hero-content > *', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out'
        });

        gsap.from('.hero-visual', {
            opacity: 0,
            scale: 0.95,
            duration: 1,
            delay: 0.3,
            ease: 'power3.out'
        });
    }

    // Initial Render
    renderMenu();
    renderBeans();
});