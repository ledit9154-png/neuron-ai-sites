document.addEventListener('DOMContentLoaded', () => {
    // Menu items data
    const menuData = {
        espresso: [
            {
                id: 'exp-1',
                name: 'Эспрессо Доппио',
                desc: 'Двойная порция насыщенного эспрессо из мытой Эфиопии с нотами бергамота',
                price: 210,
                volume: '60 мл',
                img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=600&auto=format&fit=crop'
            },
            {
                id: 'exp-2',
                name: 'Капучино Классик',
                desc: 'Эспрессо и шелковистая молочная микропена сбалансированной сладости',
                price: 290,
                volume: '300 мл',
                img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=600&auto=format&fit=crop'
            },
            {
                id: 'exp-3',
                name: 'Флэт Уайт',
                desc: 'Двойной ристретто с плотным слоем взбитого молока и бархатистой текстурой',
                price: 330,
                volume: '200 мл',
                img: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?q=80&w=600&auto=format&fit=crop'
            },
            {
                id: 'exp-4',
                name: 'Американо на зерне дня',
                desc: 'Классический черный кофе с ярким фруктовым телом и ароматом',
                price: 200,
                volume: '250 мл',
                img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop'
            }
        ],
        author: [
            {
                id: 'aut-1',
                name: 'Раф Лаванда-Халва',
                desc: 'Авторский микс с лавандовым сиропом, тахинной халвой и сливками',
                price: 390,
                volume: '350 мл',
                img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop'
            },
            {
                id: 'aut-2',
                name: 'Апельсиновый Бамбл',
                desc: 'Освежающий эспрессо с натуральным апельсиновым соком и карамелью',
                price: 350,
                volume: '400 мл',
                img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=600&auto=format&fit=crop'
            },
            {
                id: 'aut-3',
                name: 'Какао Фисташка-Роза',
                desc: 'Густой бельгийский горячий шоколад с фисташковой пастой и лепестками роз',
                price: 370,
                volume: '300 мл',
                img: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?q=80&w=600&auto=format&fit=crop'
            }
        ],
        tea: [
            {
                id: 'tea-1',
                name: 'Церемониальная Матча Лате',
                desc: 'Японская зеленая матча высшего сорта на кокосовом молоке',
                price: 360,
                volume: '350 мл',
                img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=600&auto=format&fit=crop'
            },
            {
                id: 'tea-2',
                name: 'Таежный сбор с чабрецом',
                desc: 'Черный чай с диким чабрецом, можжевельником и горным медом',
                price: 280,
                volume: '400 мл',
                img: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=600&auto=format&fit=crop'
            },
            {
                id: 'tea-3',
                name: 'Гречишный чай (Ку Цяо)',
                desc: 'Настой татарской гречихи с нотами овсяного печенья и меда, без кофеина',
                price: 270,
                volume: '400 мл',
                img: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=600&auto=format&fit=crop'
            }
        ],
        desserts: [
            {
                id: 'des-1',
                name: 'Морковный пирог с пеканом',
                desc: 'Пряный бисквит с грецким орехом, морковью и кремом чиз',
                price: 340,
                volume: '140 г',
                img: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=600&auto=format&fit=crop'
            },
            {
                id: 'des-2',
                name: 'Баскский чизкейк',
                desc: 'Нежный кремовый десерт с карамельной корочкой по секретному рецепту',
                price: 380,
                volume: '150 г',
                img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=600&auto=format&fit=crop'
            },
            {
                id: 'des-3',
                name: 'Круассан миндальный',
                desc: 'Слоеный хрустящий круассан с франжипаном и миндальными лепестками',
                price: 290,
                volume: '110 г',
                img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop'
            }
        ]
    };

    // Grains data
    const grainsData = [
        {
            id: 'gr-1',
            name: 'Эфиопия Иргачеффе G1',
            origin: 'Эфиопия • Мытая обжарка',
            descriptors: 'Жасмин, бергамот, спелый персик',
            price: 890,
            weight: '250 г',
            type: 'filter',
            img: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?q=80&w=500&auto=format&fit=crop'
        },
        {
            id: 'gr-2',
            name: 'Колумбия Уила Спешел',
            origin: 'Колумбия • Натуральная',
            descriptors: 'Молочный шоколад, фундук, красный апельсин',
            price: 820,
            weight: '250 г',
            type: 'espresso',
            img: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?q=80&w=500&auto=format&fit=crop'
        },
        {
            id: 'gr-3',
            name: 'Бразилия Серрадо',
            origin: 'Бразилия • Полумытая',
            descriptors: 'Жареный миндаль, какао, карамель',
            price: 750,
            weight: '250 г',
            type: 'espresso',
            img: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=500&auto=format&fit=crop'
        },
        {
            id: 'gr-4',
            name: 'Кения Ньери AA',
            origin: 'Кения • Мытая обжарка',
            descriptors: 'Черная смородина, томаты, лайм',
            price: 960,
            weight: '250 г',
            type: 'filter',
            img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=500&auto=format&fit=crop'
        }
    ];

    let cart = [];

    // DOM Elements
    const menuGrid = document.getElementById('menuGrid');
    const grainsGrid = document.getElementById('grainsGrid');
    const cartBadge = document.getElementById('cartBadge');
    const cartToggleBtn = document.getElementById('cartToggleBtn');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCart = document.getElementById('closeCart');
    const cartItems = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    const totalPrice = document.getElementById('totalPrice');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const checkoutModal = document.getElementById('checkoutModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const orderNum = document.getElementById('orderNum');
    const burgerBtn = document.getElementById('burgerBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const closeDrawer = document.getElementById('closeDrawer');
    const clubForm = document.getElementById('clubForm');
    const clubSuccess = document.getElementById('clubSuccess');

    // Render Menu
    function renderMenu(category = 'espresso') {
        const items = menuData[category] || [];
        menuGrid.innerHTML = items.map(item => `
            <div class="product-card">
                <div class="product-img-wrap">
                    <img src="${item.img}" alt="${item.name}" loading="lazy">
                    <span class="product-volume">${item.volume}</span>
                </div>
                <div class="product-body">
                    <h3>${item.name}</h3>
                    <p>${item.desc}</p>
                    <div class="product-footer">
                        <span class="product-price">${item.price} ₽</span>
                        <button class="add-to-cart-btn" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}" data-img="${item.img}" aria-label="Добавить в корзину">+</button>
                    </div>
                </div>
            </div>
        `).join('');

        attachCartListeners();
    }

    // Render Grains
    function renderGrains(filter = 'all') {
        const items = filter === 'all' ? grainsData : grainsData.filter(g => g.type === filter);
        grainsGrid.innerHTML = items.map(item => `
            <div class="grain-card">
                <img src="${item.img}" alt="${item.name}" class="grain-img" loading="lazy">
                <span class="grain-origin">${item.origin}</span>
                <h3>${item.name}</h3>
                <div class="grain-descriptors">Нотки: ${item.descriptors}</div>
                <div class="grain-footer">
                    <span class="product-price">${item.price} ₽ <small>/ ${item.weight}</small></span>
                    <button class="btn-sm add-to-cart-btn" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}" data-img="${item.img}">В корзину</button>
                </div>
            </div>
        `).join('');

        attachCartListeners();
    }

    // Tab switching for Menu
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderMenu(e.target.dataset.category);
        });
    });

    // Filter switching for Grains
    document.querySelectorAll('.filter-chip').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-chip').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderGrains(e.target.dataset.filter);
        });
    });

    // Cart functionality
    function attachCartListeners() {
        document.querySelectorAll('.add-to-cart-btn, .add-special-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const dataset = e.currentTarget.dataset;
                addToCart({
                    id: dataset.id,
                    name: dataset.name,
                    price: parseInt(dataset.price),
                    img: dataset.img
                });
            });
        });
    }

    function addToCart(product) {
        const existing = cart.find(item => item.id === product.id);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ ...product, qty: 1 });
        }
        updateCartUI();
        openCartDrawer();
    }

    function updateCartUI() {
        const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
        cartBadge.textContent = totalCount;

        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <p>🛒 Ваша корзина пока пуста</p>
                    <span>Добавьте ароматный кофе или зерно из каталога</span>
                </div>
            `;
            cartFooter.style.display = 'none';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">${item.price} ₽</div>
                    </div>
                    <div class="cart-item-controls">
                        <button class="qty-btn decrease-qty" data-id="${item.id}" aria-label="Уменьшить количество">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn increase-qty" data-id="${item.id}" aria-label="Увеличить количество">+</button>
                        <button class="remove-item" data-id="${item.id}" aria-label="Удалить товар">&times;</button>
                    </div>
                </div>
            `).join('');
            cartFooter.style.display = 'block';

            const sum = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
            totalPrice.textContent = `${sum} ₽`;

            attachCartControlListeners();
        }
    }

    function attachCartControlListeners() {
        document.querySelectorAll('.increase-qty').forEach(btn => {
            btn.addEventListener('click', () => {
                const item = cart.find(i => i.id === btn.dataset.id);
                if (item) item.qty += 1;
                updateCartUI();
            });
        });

        document.querySelectorAll('.decrease-qty').forEach(btn => {
            btn.addEventListener('click', () => {
                const item = cart.find(i => i.id === btn.dataset.id);
                if (item) {
                    item.qty -= 1;
                    if (item.qty <= 0) {
                        cart = cart.filter(i => i.id !== btn.dataset.id);
                    }
                }
                updateCartUI();
            });
        });

        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', () => {
                cart = cart.filter(i => i.id !== btn.dataset.id);
                updateCartUI();
            });
        });
    }

    function openCartDrawer() {
        cartDrawer.classList.add('active');
        cartOverlay.classList.add('active');
    }

    function closeCartDrawer() {
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
    }

    cartToggleBtn.addEventListener('click', openCartDrawer);
    closeCart.addEventListener('click', closeCartDrawer);
    cartOverlay.addEventListener('click', closeCartDrawer);

    // Checkout process
    checkoutBtn.addEventListener('click', () => {
        closeCartDrawer();
        orderNum.textContent = `#${Math.floor(1000 + Math.random() * 9000)}`;
        checkoutModal.classList.add('active');
        cart = [];
        updateCartUI();
    });

    closeModalBtn.addEventListener('click', () => {
        checkoutModal.classList.remove('active');
    });

    // Mobile Menu Drawer
    burgerBtn.addEventListener('click', () => {
        mobileDrawer.classList.add('active');
    });

    closeDrawer.addEventListener('click', () => {
        mobileDrawer.classList.remove('active');
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileDrawer.classList.remove('active');
        });
    });

    // Club Form Submit
    if (clubForm) {
        clubForm.addEventListener('submit', (e) => {
            e.preventDefault();
            clubForm.style.display = 'none';
            clubSuccess.style.display = 'block';
        });
    }

    // Animated Counters in Hero
    const counters = document.querySelectorAll('.stat-number');
    let animated = false;

    function runCounters() {
        if (animated) return;
        const scrollPos = window.scrollY + window.innerHeight;
        const heroSection = document.querySelector('.hero');
        
        if (heroSection && scrollPos > heroSection.offsetTop + 100) {
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-count');
                const suffix = counter.getAttribute('data-suffix') || '';
                let count = 0;
                const speed = target / 30;

                const updateCount = () => {
                    count += speed;
                    if (count < target) {
                        counter.innerText = Math.ceil(count) + suffix;
                        setTimeout(updateCount, 40);
                    } else {
                        counter.innerText = target + suffix;
                    }
                };
                updateCount();
            });
            animated = true;
        }
    }

    window.addEventListener('scroll', runCounters);

    // Initial render
    renderMenu('espresso');
    renderGrains('all');
});