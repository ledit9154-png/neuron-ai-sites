/* Aroma Craft Cafe Application */

document.addEventListener('DOMContentLoaded', () => {
    // Menu Data
    const menuData = [
        {
            id: 'm1',
            title: 'Эспрессо Дуо',
            category: 'classic',
            price: 220,
            volume: '60 мл',
            desc: 'Плотный шот с яркой цитрусовой кислинкой и карамельным послевкусием.',
            badge: 'Хит',
            image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'm2',
            title: 'Капучино Овсяный',
            category: 'classic',
            price: 340,
            volume: '350 мл',
            desc: 'Классический капучино на нежном органическом овсяном молоке.',
            badge: 'Популярное',
            image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'm3',
            title: 'Фильтр-кофе Эфиопия',
            category: 'classic',
            price: 260,
            volume: '400 мл',
            desc: 'Свежезаваренный кофе методом пуровер с нотами бергамота и жасмина.',
            badge: 'Specialty',
            image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'm4',
            title: 'Лавандовый Раф',
            category: 'author',
            price: 390,
            volume: '350 мл',
            desc: 'Авторский кофейный напиток с натуральным цветком лаванды и сливками.',
            badge: 'Авторский',
            image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'm5',
            title: 'Апельсиновый Раф с розмарином',
            category: 'author',
            price: 410,
            volume: '350 мл',
            desc: 'Яркое сочетание свежего апельсинового фреша, эспрессо и нотки розмарина.',
            badge: 'Новинка',
            image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'm6',
            title: 'Церемониальная Матча',
            category: 'matcha',
            price: 380,
            volume: '300 мл',
            desc: 'Японская зеленая матча высшего сорта на кокосовом молоке.',
            badge: 'Superfood',
            image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'm7',
            title: 'Матча Тоник Лайм',
            category: 'matcha',
            price: 390,
            volume: '400 мл',
            desc: 'Освежающий микс из холодной матчи, тоника и сока лайма со льдом.',
            badge: 'Лето',
            image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80'
        }
    ];

    // Beans Data
    const beansData = [
        {
            id: 'b1',
            title: 'Эфиопия Иргачеф Г1',
            region: 'Африка / Эфиопия',
            roast: 'light',
            notes: 'Жасмин, бергамот, персик, чайное тело',
            price: 1150,
            weight: '250 г',
            image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'b2',
            title: 'Колумбия Уила Супремо',
            region: 'Южная Америка / Колумбия',
            roast: 'medium',
            notes: 'Молочный шоколад, фундук, красное яблоко',
            price: 990,
            weight: '250 г',
            image: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'b3',
            title: 'Бразилия Серрадо',
            region: 'Южная Америка / Бразилия',
            roast: 'medium',
            notes: 'Жареный миндаль, какао, карамель',
            price: 890,
            weight: '250 г',
            image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'b4',
            title: 'Гватемала Антигуа',
            region: 'Центральная Америка / Гватемала',
            roast: 'dark',
            notes: 'Темный шоколад, пряности, чернослив',
            price: 1050,
            weight: '250 г',
            image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80'
        }
    ];

    // State
    let cart = JSON.parse(localStorage.getItem('aroma_cart')) || [];

    // DOM Elements
    const menuGrid = document.getElementById('menuGrid');
    const beansGrid = document.getElementById('beansGrid');
    const menuTabs = document.getElementById('menuTabs');
    const roastFilters = document.getElementById('roastFilters');
    const beanSearch = document.getElementById('beanSearch');
    
    const cartToggleBtn = document.getElementById('cartToggleBtn');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartBadge = document.getElementById('cartBadge');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const checkoutBtn = document.getElementById('checkoutBtn');

    const burgerBtn = document.getElementById('burgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    const bookingModal = document.getElementById('bookingModal');
    const openBookingModal = document.getElementById('openBookingModal');
    const mobileBookingBtn = document.getElementById('mobileBookingBtn');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const bookingForm = document.getElementById('bookingForm');
    const feedbackForm = document.getElementById('feedbackForm');
    const toastNotification = document.getElementById('toastNotification');
    const toastText = document.getElementById('toastText');

    // Render Menu
    function renderMenu(category = 'all') {
        if (!menuGrid) return;
        const filtered = category === 'all' 
            ? menuData 
            : menuData.filter(item => item.category === category);

        menuGrid.innerHTML = filtered.map(item => `
            <div class="menu-card">
                <div class="menu-img-wrap">
                    <span class="menu-badge">${item.badge}</span>
                    <img src="${item.image}" alt="${item.title}" class="menu-img" loading="lazy">
                </div>
                <div class="menu-body">
                    <div class="menu-title-row">
                        <h3>${item.title}</h3>
                        <span class="menu-price">${item.price} ₽</span>
                    </div>
                    <p class="menu-desc">${item.desc}</p>
                    <div class="menu-footer">
                        <span class="menu-volume">${item.volume}</span>
                        <button class="btn btn-primary btn-sm add-to-cart-btn" data-id="${item.id}" data-type="menu">В корзину</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Render Beans
    function renderBeans(roast = 'all', query = '') {
        if (!beansGrid) return;
        let filtered = beansData;
        if (roast !== 'all') {
            filtered = filtered.filter(item => item.roast === roast);
        }
        if (query.trim() !== '') {
            const q = query.toLowerCase();
            filtered = filtered.filter(item => 
                item.title.toLowerCase().includes(q) || 
                item.region.toLowerCase().includes(q) ||
                item.notes.toLowerCase().includes(q)
            );
        }

        if (filtered.length === 0) {
            beansGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--muted); padding: 40px;">Ничего не найдено по вашему запросу</p>`;
            return;
        }

        beansGrid.innerHTML = filtered.map(item => `
            <div class="bean-card">
                <div class="bean-img-wrap">
                    <img src="${item.image}" alt="${item.title}" class="bean-img" loading="lazy">
                </div>
                <div class="bean-body">
                    <span class="bean-region">${item.region}</span>
                    <h3>${item.title}</h3>
                    <p class="bean-notes">Дескрипторы: ${item.notes}</p>
                    <div class="bean-meta">
                        <span class="bean-price">${item.price} ₽ <small style="font-size: 0.8rem; color: var(--muted)">/ ${item.weight}</small></span>
                        <button class="btn btn-primary btn-sm add-to-cart-btn" data-id="${item.id}" data-type="bean">В корзину</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Cart Management
    function addToCart(id, type) {
        let item = null;
        if (type === 'menu') {
            item = menuData.find(m => m.id === id);
        } else {
            item = beansData.find(b => b.id === id);
        }
        if (!item) return;

        const existing = cart.find(c => c.id === id);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({
                id: item.id,
                title: item.title,
                price: item.price,
                image: item.image,
                qty: 1
            });
        }

        saveAndRenderCart();
        showToast(`Добавлено в корзину: ${item.title}`);
    }

    function updateQty(id, delta) {
        const item = cart.find(c => c.id === id);
        if (!item) return;
        item.qty += delta;
        if (item.qty <= 0) {
            cart = cart.filter(c => c.id !== id);
        }
        saveAndRenderCart();
    }

    function removeFromCart(id) {
        cart = cart.filter(c => c.id !== id);
        saveAndRenderCart();
    }

    function saveAndRenderCart() {
        localStorage.setItem('aroma_cart', JSON.stringify(cart));
        renderCartUI();
    }

    function renderCartUI() {
        const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

        if (cartBadge) cartBadge.textContent = totalCount;
        if (cartTotalPrice) cartTotalPrice.textContent = `${totalPrice} ₽`;

        if (!cartItemsList) return;
        if (cart.length === 0) {
            cartItemsList.innerHTML = `<p style="text-align: center; color: var(--muted); padding: 40px;">Ваша корзина пуста</p>`;
            return;
        }

        cartItemsList.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${item.price} ₽</div>
                    <div class="cart-item-controls">
                        <button class="cart-qty-btn" data-id="${item.id}" data-delta="-1" aria-label="Уменьшить количество">-</button>
                        <span>${item.qty}</span>
                        <button class="cart-qty-btn" data-id="${item.id}" data-delta="1" aria-label="Увеличить количество">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" data-id="${item.id}" aria-label="Удалить товар">&times;</button>
            </div>
        `).join('');
    }

    function showToast(text) {
        if (!toastNotification || !toastText) return;
        toastText.textContent = text;
        toastNotification.classList.add('active');
        setTimeout(() => {
            toastNotification.classList.remove('active');
        }, 3000);
    }

    // Event Listeners for Menu Tabs
    if (menuTabs) {
        menuTabs.addEventListener('click', (e) => {
            if (e.target.classList.contains('tab-btn')) {
                document.querySelectorAll('#menuTabs .tab-btn').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');
                renderMenu(e.target.dataset.category);
            }
        });
    }

    // Event Listeners for Roast Filters & Search
    let currentRoast = 'all';
    if (roastFilters) {
        roastFilters.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                document.querySelectorAll('#roastFilters .filter-btn').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');
                currentRoast = e.target.dataset.roast;
                renderBeans(currentRoast, beanSearch ? beanSearch.value : '');
            }
        });
    }

    if (beanSearch) {
        beanSearch.addEventListener('input', (e) => {
            renderBeans(currentRoast, e.target.value);
        });
    }

    // Add to cart delegation
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const id = e.target.dataset.id;
            const type = e.target.dataset.type;
            addToCart(id, type);
        }

        if (e.target.classList.contains('cart-qty-btn')) {
            const id = e.target.dataset.id;
            const delta = parseInt(e.target.dataset.delta);
            updateQty(id, delta);
        }

        if (e.target.classList.contains('cart-item-remove')) {
            const id = e.target.dataset.id;
            removeFromCart(id);
        }
    });

    // Cart Drawer Toggle
    if (cartToggleBtn && cartDrawer && cartOverlay) {
        cartToggleBtn.addEventListener('click', () => {
            cartDrawer.classList.add('active');
            cartOverlay.classList.add('active');
        });
    }

    if (cartCloseBtn && cartDrawer && cartOverlay) {
        cartCloseBtn.addEventListener('click', () => {
            cartDrawer.classList.remove('active');
            cartOverlay.classList.remove('active');
        });
    }

    if (cartOverlay) {
        cartOverlay.addEventListener('click', () => {
            if (cartDrawer) cartDrawer.classList.remove('active');
            cartOverlay.classList.remove('active');
            if (bookingModal) bookingModal.classList.remove('active');
        });
    }

    // Mobile Menu Toggle
    if (burgerBtn && mobileMenu) {
        burgerBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
        });
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
            });
        });
    }

    // Modal Booking
    function openModalHandler() {
        if (bookingModal && cartOverlay) {
            bookingModal.classList.add('active');
            cartOverlay.classList.add('active');
            if (mobileMenu) mobileMenu.classList.remove('active');
        }
    }

    if (openBookingModal) openBookingModal.addEventListener('click', openModalHandler);
    if (mobileBookingBtn) mobileBookingBtn.addEventListener('click', openModalHandler);
    
    if (modalCloseBtn && bookingModal && cartOverlay) {
        modalCloseBtn.addEventListener('click', () => {
            bookingModal.classList.remove('active');
            cartOverlay.classList.remove('active');
        });
    }

    // Form Submissions
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            bookingModal.classList.remove('active');
            if (cartOverlay) cartOverlay.classList.remove('active');
            showToast('Столик успешно забронирован! Ждем вас.');
            bookingForm.reset();
        });
    }

    if (feedbackForm) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Сообщение отправлено! Мы свяжемся с вами.');
            feedbackForm.reset();
        });
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showToast('Ваша корзина пуста');
                return;
            }
            cart = [];
            saveAndRenderCart();
            cartDrawer.classList.remove('active');
            if (cartOverlay) cartOverlay.classList.remove('active');
            showToast('Заказ успешно оформлен! Спасибо за покупку.');
        });
    }

    // Initial Render
    renderMenu('all');
    renderBeans('all', '');
    renderCartUI();

    // GSAP Animations if available
    if (typeof gsap !== 'undefined') {
        gsap.from('.hero-title', { duration: 1, y: 30, opacity: 0, ease: 'power3.out' });
        gsap.from('.hero-desc', { duration: 1, y: 30, opacity: 0, delay: 0.2, ease: 'power3.out' });
        gsap.from('.hero-buttons', { duration: 1, y: 30, opacity: 0, delay: 0.4, ease: 'power3.out' });
        
        if (typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
            gsap.utils.toArray('.section-header').forEach(header => {
                gsap.from(header, {
                    scrollTrigger: {
                        trigger: header,
                        start: 'top 85%'
                    },
                    y: 30,
                    opacity: 0,
                    duration: 0.8
                });
            });
        }
    }
});