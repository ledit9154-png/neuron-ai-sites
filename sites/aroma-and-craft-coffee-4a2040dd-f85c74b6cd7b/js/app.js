/* ==================================================
   AROMA & CRAFT COFFEE — APP JAVASCRIPT
   ================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Data Store: Menu Items & Specialty Beans
    const menuData = [
        {
            id: 'm1',
            category: 'espresso',
            title: 'Классический капучино',
            desc: 'Двойной ристретто и взбитое шелковистое молоко с плотной текстурой.',
            price: 320,
            image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80',
            tag: 'Хит'
        },
        {
            id: 'm2',
            category: 'espresso',
            title: 'Лавандовый раф',
            desc: 'Авторский кофейный напиток с натуральным цветочными сиропом и сливками.',
            price: 390,
            image: 'https://images.unsplash.com/photo-1485808191679-edf8637cb646?auto=format&fit=crop&w=600&q=80',
            tag: 'Авторское'
        },
        {
            id: 'm3',
            category: 'filter',
            title: 'Эфиопия Иргачеф (Воронка V60)',
            desc: 'Альтернативный метод заваривания. Ноты жасмина, бергамота и персика.',
            price: 350,
            image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
            tag: 'Спешелти'
        },
        {
            id: 'm4',
            category: 'filter',
            title: 'Колд Брю (Cold Brew)',
            desc: 'Холодная экстракция в течение 18 часов. Освежающий яркий вкус с нотами цитрусов.',
            price: 340,
            image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80',
            tag: 'Лето'
        },
        {
            id: 'm5',
            category: 'food',
            title: 'Нежнейшие сырники из фермерского творога',
            desc: 'Подаются с кремом из маскарпоне и свежими ягодами малины.',
            price: 460,
            image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80',
            tag: 'Завтрак'
        },
        {
            id: 'm6',
            category: 'food',
            title: 'Авокадо-тост с яйцом пашот',
            desc: 'На зерновом ремесленном хлебе с семенами тыквы и микрозеленью.',
            price: 490,
            image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
            tag: 'Популярно'
        },
        {
            id: 'm7',
            category: 'dessert',
            title: 'Морковный десерт с орехами пекан',
            desc: 'Пряный бисквит с кремом чиз и карамелизированным пеканом.',
            price: 380,
            image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=600&q=80',
            tag: 'Десерт'
        },
        {
            id: 'm8',
            category: 'dessert',
            title: 'Шоколадный тарт с морской солью',
            desc: 'Плотный ганаш из темного бельгийского шоколада на песочном тесте.',
            price: 410,
            image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
            tag: 'Рекомендуем'
        }
    ];

    const beansData = [
        {
            id: 'b1',
            title: 'Эфиопия Гуджи (250г)',
            region: 'Сидамо, Эфиопия • Высота 2100м',
            notes: 'Вкусовые ноты: Бергамот, жасмин, спелая земляника.',
            roast: 'Светлая под фильтр',
            price: 950,
            image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'b2',
            title: 'Колумбия Эль Параисо (250г)',
            region: 'Каука, Колумбия • Высота 1950м',
            notes: 'Вкусовые ноты: Манго, маракуйя, молочный шоколад.',
            roast: 'Средняя под эспрессо',
            price: 1100,
            image: 'https://images.unsplash.com/photo-1610884693630-f21582235948?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'b3',
            title: 'Бразилия Серрадо (250г)',
            region: 'Минас-Жерайс, Бразилия • Высота 1100м',
            notes: 'Вкусовые ноты: Жареный фундук, какао, карамель.',
            roast: 'Сбалансированная универсальная',
            price: 850,
            image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80'
        }
    ];

    // Cart State
    let cart = [];

    // DOM Elements
    const menuGrid = document.getElementById('menu-grid');
    const beansGrid = document.getElementById('beans-grid');
    const menuSearch = document.getElementById('menu-search');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cartBtn = document.getElementById('cart-btn');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartClose = document.getElementById('cart-close');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const cartBadge = document.getElementById('cart-badge');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileClose = document.getElementById('mobile-menu-close');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const bookingForm = document.getElementById('booking-form');
    const newsletterForm = document.getElementById('newsletter-form');

    // Render Menu Function
    function renderMenu(items) {
        if (!menuGrid) return;
        if (items.length === 0) {
            menuGrid.innerHTML = `<div class="empty-cart" style="grid-column: 1/-1;"><p>Ничего не найдено</p><span>Попробуйте изменить поисковый запрос</span></div>`;
            return;
        }

        menuGrid.innerHTML = items.map(item => `
            <div class="product-card" data-id="${item.id}">
                <div class="product-img-box">
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                    <span class="product-tag">${item.tag}</span>
                </div>
                <div class="product-body">
                    <h3 class="product-title">${item.title}</h3>
                    <p class="product-desc">${item.desc}</p>
                    <div class="product-footer">
                        <span class="product-price">${item.price} ₽</span>
                        <button class="btn btn-primary add-to-cart-btn" data-id="${item.id}" data-type="menu">
                            <i class="fa-solid fa-plus"></i> В корзину
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        attachCartListeners();
    }

    // Render Beans Function
    function renderBeans() {
        if (!beansGrid) return;
        beansGrid.innerHTML = beansData.map(bean => `
            <div class="bean-card" data-id="${bean.id}">
                <div class="bean-img-box">
                    <img src="${bean.image}" alt="${bean.title}" loading="lazy">
                    <span class="product-tag">${bean.roast}</span>
                </div>
                <div class="bean-content">
                    <div class="bean-meta">
                        <span><i class="fa-solid fa-mountain"></i> ${bean.region}</span>
                    </div>
                    <h3 class="bean-title">${bean.title}</h3>
                    <p class="bean-notes">${bean.notes}</p>
                    <div class="product-footer">
                        <span class="product-price">${bean.price} ₽</span>
                        <button class="btn btn-primary add-to-cart-btn" data-id="${bean.id}" data-type="bean">
                            <i class="fa-solid fa-plus"></i> Купить зерно
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        attachCartListeners();
    }

    // Filter & Search Logic
    let currentCategory = 'all';
    let searchQuery = '';

    function filterAndSearchMenu() {
        let result = menuData;
        if (currentCategory !== 'all') {
            result = result.filter(item => item.category === currentCategory);
        }
        if (searchQuery.trim() !== '') {
            const q = searchQuery.toLowerCase();
            result = result.filter(item => 
                item.title.toLowerCase().includes(q) || 
                item.desc.toLowerCase().includes(q) ||
                item.tag.toLowerCase().includes(q)
            );
        }
        renderMenu(result);
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            currentCategory = btn.getAttribute('data-filter');
            filterAndSearchMenu();
        });
    });

    if (menuSearch) {
        menuSearch.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            filterAndSearchMenu();
        });
    }

    // Cart Management
    function attachCartListeners() {
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = btn.getAttribute('data-id');
                const type = btn.getAttribute('data-type');
                addToCart(id, type);
            });
        });
    }

    function addToCart(id, type) {
        let item = null;
        if (type === 'menu') {
            item = menuData.find(i => i.id === id);
        } else {
            item = beansData.find(i => i.id === id);
        }

        if (!item) return;

        const existingIndex = cart.findIndex(c => c.id === id);
        if (existingIndex > -1) {
            cart[existingIndex].quantity += 1;
        } else {
            cart.push({
                id: item.id,
                title: item.title,
                price: item.price,
                image: item.image,
                quantity: 1
            });
        }

        updateCartUI();
        showToast(`«${item.title}» добавлено в корзину`);

        // Subtle badge pop animation
        if (cartBadge) {
            cartBadge.style.transform = 'scale(1.3)';
            setTimeout(() => { cartBadge.style.transform = 'scale(1)'; }, 200);
        }
    }

    function updateCartUI() {
        const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        if (cartBadge) {
            cartBadge.textContent = totalCount;
        }

        if (cartTotalPrice) {
            cartTotalPrice.textContent = `${totalPrice} ₽`;
        }

        if (!cartItemsContainer) return;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <i class="fa-solid fa-mug-saucer"></i>
                    <p>Корзина пока пуста</p>
                    <span>Выберите напиток или зерно из каталога</span>
                </div>
            `;
            return;
        }

        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${item.price} ₽</div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" data-action="minus" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" data-action="plus" data-id="${item.id}">+</button>
                    </div>
                </div>
                <button class="remove-btn" data-id="${item.id}" aria-label="Удалить товар">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `).join('');

        // Attach item quantity & remove listeners
        cartItemsContainer.querySelectorAll('.qty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                const action = btn.getAttribute('data-action');
                adjustQuantity(id, action);
            });
        });

        cartItemsContainer.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                removeFromCart(id);
            });
        });
    }

    function adjustQuantity(id, action) {
        const item = cart.find(c => c.id === id);
        if (!item) return;
        if (action === 'plus') {
            item.quantity += 1;
        } else if (action === 'minus') {
            item.quantity -= 1;
            if (item.quantity <= 0) {
                cart = cart.filter(c => c.id !== id);
            }
        }
        updateCartUI();
    }

    function removeFromCart(id) {
        cart = cart.filter(c => c.id !== id);
        updateCartUI();
    }

    // Toast Message helper
    function showToast(msg) {
        if (!toast || !toastMessage) return;
        toastMessage.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Cart Drawer Toggle
    function toggleCart(open) {
        if (!cartDrawer || !cartOverlay) return;
        if (open) {
            cartDrawer.classList.add('open');
            cartOverlay.classList.add('show');
            document.body.style.overflow = 'hidden';
        } else {
            cartDrawer.classList.remove('open');
            cartOverlay.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    }

    if (cartBtn) cartBtn.addEventListener('click', () => toggleCart(true));
    if (cartClose) cartClose.addEventListener('click', () => toggleCart(false));
    if (cartOverlay) cartOverlay.addEventListener('click', () => toggleCart(false));

    // Mobile Drawer Toggle
    function toggleMobileMenu(open) {
        if (!mobileDrawer) return;
        if (open) {
            mobileDrawer.classList.add('open');
        } else {
            mobileDrawer.classList.remove('open');
        }
    }

    if (mobileToggle) mobileToggle.addEventListener('click', () => toggleMobileMenu(true));
    if (mobileClose) mobileClose.addEventListener('click', () => toggleMobileMenu(false));

    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => toggleMobileMenu(false));
    });

    // Checkout Button Action
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showToast('Ваша корзина пуста');
                return;
            }
            showToast('Заказ успешно оформлен! Ожидайте подтверждения.');
            cart = [];
            updateCartUI();
            toggleCart(false);
        });
    }

    // Booking Form Submission
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('book-name').value;
            showToast(`Спасибо, ${name}! Столик успешно забронирован.`);
            bookingForm.reset();
        });
    }

    // Newsletter Form Submission
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Вы успешно подписались на рассылку! Скидка 15% ваша.');
            newsletterForm.reset();
        });
    }

    // Initial Render
    renderMenu(menuData);
    renderBeans();

    // GSAP Scroll Animations (if GSAP available and prefers-reduced-motion is off)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof gsap !== 'undefined' && !prefersReducedMotion) {
        gsap.from('.hero-content > *', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power2.out'
        });

        gsap.from('.hero-image-card', {
            opacity: 0,
            scale: 0.95,
            duration: 1,
            delay: 0.3,
            ease: 'power2.out'
        });
    }

});