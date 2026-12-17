document.addEventListener('DOMContentLoaded', () => {
    // Menu items data
    const menuItems = [
        {
            id: 1,
            name: 'Капучино',
            category: 'coffee',
            price: 260,
            volume: '300 мл',
            desc: 'Классический кофейный напиток с нежной молочной пенкой и двойным эспрессо.',
            badge: 'Хит',
            image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 2,
            name: 'Латте',
            category: 'coffee',
            price: 290,
            volume: '350 мл',
            desc: 'Мягкий слоистый напиток с большим количеством вспененного молока и эспрессо.',
            badge: 'Популярно',
            image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 3,
            name: 'Американо',
            category: 'coffee',
            price: 200,
            volume: '250 мл',
            desc: 'Эспрессо с добавлением горячей воды. Насыщенный аромат и чистый вкус зерна.',
            badge: 'Классика',
            image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 4,
            name: 'Фирменный Раф',
            category: 'coffee',
            price: 340,
            volume: '350 мл',
            desc: 'Эспрессо, ванильный сахар, сливки и нотки авторской карамели.',
            badge: 'Авторский',
            image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 5,
            name: 'Флэт уайт',
            category: 'coffee',
            price: 280,
            volume: '220 мл',
            desc: 'Двойной эспрессо с тонким слоем бархатистого молока. Крепкий и гармоничный.',
            badge: 'Выбор бариста',
            image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 6,
            name: 'Матча-латте',
            category: 'alt',
            price: 330,
            volume: '350 мл',
            desc: 'Японская церемониальная матча высшего сорта на кокосовом молоке.',
            badge: 'Superfood',
            image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 7,
            name: 'Пуровер V60',
            category: 'alt',
            price: 310,
            volume: '300 мл',
            desc: 'Альтернативный метод заваривания спешелти моносорта с ярким фруктовым профилем.',
            badge: 'Speciality',
            image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 8,
            name: 'Круассан классический',
            category: 'bakery',
            price: 190,
            volume: '90 г',
            desc: 'Французский хрустящий круассан на натуральном сливочном масле 82.5%.',
            badge: 'Свежая выпечка',
            image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 9,
            name: 'Миндальный круассан',
            category: 'bakery',
            price: 250,
            volume: '120 г',
            desc: 'Круассан с нежным миндальным крем-марципаном и лепестками миндаля.',
            badge: 'Хит',
            image: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 10,
            name: 'Чизкейк Нью-Йорк',
            category: 'bakery',
            price: 320,
            volume: '150 г',
            desc: 'Классический нежный десерт на песочной основе с ванильным кремом.',
            badge: 'Десерт',
            image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=600&auto=format&fit=crop'
        }
    ];

    let cart = [];

    // DOM Elements
    const menuGrid = document.getElementById('menuGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cartBtn = document.getElementById('cartBtn');
    const cartClose = document.getElementById('cartClose');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartBody = document.getElementById('cartBody');
    const cartBadge = document.getElementById('cartBadge');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const checkoutModal = document.getElementById('checkoutModal');
    const modalClose = document.getElementById('modalClose');
    const checkoutForm = document.getElementById('checkoutForm');
    const bookingForm = document.getElementById('bookingForm');
    const subscribeForm = document.getElementById('subscribeForm');
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');

    // Render Menu Grid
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
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                    <span class="product-badge">${item.badge}</span>
                </div>
                <div class="product-content">
                    <h3 class="product-title">${item.name}</h3>
                    <p class="product-desc">${item.desc}</p>
                    <div class="product-footer">
                        <span class="product-price">${item.price} ₽</span>
                        <button class="product-add" data-id="${item.id}" aria-label="Добавить в корзину">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                <line x1="12" y1="5" x2="12" y2="19"></line>
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                        </button>
                    </div>
                </div>
            `;
            menuGrid.appendChild(card);
        });

        // Bind add to cart buttons
        document.querySelectorAll('.product-add').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                addToCart(id);
            });
        });
    }

    // Filter handling
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            renderMenu(filter);
        });
    });

    // Cart Logic
    function addToCart(id) {
        const product = menuItems.find(item => item.id === id);
        if (!product) return;

        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        updateCart();
        showToast(`«${product.name}» добавлено в заказ`);
    }

    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        updateCart();
    }

    function changeQty(id, delta) {
        const item = cart.find(item => item.id === id);
        if (!item) return;
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            updateCart();
        }
    }

    function updateCart() {
        if (!cartBody) return;
        
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        cartBadge.textContent = totalItems;
        cartTotalPrice.textContent = `${totalPrice} ₽`;

        if (cart.length === 0) {
            cartBody.innerHTML = `<div class="cart-empty">Ваша корзина пуста.<br>Выберите что-нибудь из меню!</div>`;
            return;
        }

        cartBody.innerHTML = '';
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${item.price} ₽</div>
                    <div class="cart-item-controls">
                        <button class="cart-qty-btn" data-action="decrease" data-id="${item.id}" aria-label="Уменьшить количество">-</button>
                        <span>${item.quantity}</span>
                        <button class="cart-qty-btn" data-action="increase" data-id="${item.id}" aria-label="Увеличить количество">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" data-id="${item.id}" aria-label="Удалить товар">&times;</button>
            `;
            cartBody.appendChild(cartItem);
        });

        // Bind cart dynamic controls to prevent duplicate handlers
        cartBody.querySelectorAll('.cart-qty-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                const action = e.currentTarget.getAttribute('data-action');
                changeQty(id, action === 'increase' ? 1 : -1);
            });
        });

        cartBody.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                removeFromCart(id);
            });
        });
    }

    // Toast notification
    function showToast(msg) {
        if (!toast || !toastMsg) return;
        toastMsg.textContent = msg;
        toast.classList.add('active');
        setTimeout(() => {
            toast.classList.remove('active');
        }, 3000);
    }

    // Drawer Toggles
    function toggleCart(open) {
        if (!cartDrawer || !cartOverlay) return;
        if (open) {
            cartDrawer.classList.add('active');
            cartOverlay.classList.add('active');
        } else {
            cartDrawer.classList.remove('active');
            cartOverlay.classList.remove('active');
        }
    }

    cartBtn.addEventListener('click', () => toggleCart(true));
    cartClose.addEventListener('click', () => toggleCart(false));
    cartOverlay.addEventListener('click', () => toggleCart(false));

    // Checkout Modal
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Корзина пуста');
            return;
        }
        toggleCart(false);
        checkoutModal.classList.add('active');
    });

    modalClose.addEventListener('click', () => {
        checkoutModal.classList.remove('active');
    });

    checkoutModal.classList.add('active');
    checkoutModal.classList.remove('active');

    checkoutModal.addEventListener('click', (e) => {
        if (e.target === checkoutModal) {
            checkoutModal.classList.remove('active');
        }
    });

    // Forms submit handling
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            checkoutModal.classList.remove('active');
            cart = [];
            updateCart();
            showToast('Заказ успешно оформлен! Ожидайте готовности.');
            checkoutForm.reset();
        });
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Столик успешно забронирован! Ждем вас.');
            bookingForm.reset();
        });
    }

    if (subscribeForm) {
        subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Спасибо за подписку на новости!');
            subscribeForm.reset();
        });
    }

    // Mobile Menu Burger
    if (burger && nav) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('active');
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
            });
        });
    }

    // Initial render
    renderMenu('all');
    updateCart();
});