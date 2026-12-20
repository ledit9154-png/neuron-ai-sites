document.addEventListener('DOMContentLoaded', () => {

    // Данные меню кофейни
    const menuData = {
        espresso: [
            { id: 'm1', name: 'Эспрессо Доппио', desc: 'Двойная порция насыщенного зерна Бразилия Серрадо', price: 210, img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80' },
            { id: 'm2', name: 'Капучино Классик', desc: 'Эспрессо и бархатная микропена молока на ваш выбор', price: 290, img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80' },
            { id: 'm3', name: 'Флэт Уайт', desc: 'Двойной ристретто с нежным молоком и шелковистой текстурой', price: 330, img: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80' },
            { id: 'm4', name: 'Лавандовый Раф', desc: 'Фирменный авторский напиток со сливками и лавандой', price: 390, img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80' }
        ],
        filter: [
            { id: 'm5', name: 'Фильтр-кофе (V60)', desc: 'Чистая чашка с яркими нотами цитрусов и бергамота', price: 260, img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80' },
            { id: 'm6', name: 'Аэропресс', desc: 'Плотный и насыщенный кофе с полным раскрытием тела', price: 290, img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80' },
            { id: 'm7', name: 'Кемекс', desc: 'Деликатное заваривание через плотный фильтр', price: 320, img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80' }
        ],
        tea: [
            { id: 'm8', name: 'Матча Латте', desc: 'Японская церемониальная матча на кокосовом молоке', price: 350, img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80' },
            { id: 'm9', name: 'Таежный Сбор', desc: 'Черный чай с шишками, можжевельником и брусникой', price: 280, img: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80' },
            { id: 'm10', name: 'Имбирно-облепиховый', desc: 'Яркий согревающий чай с апельсином и медом', price: 310, img: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=600&q=80' }
        ],
        bakery: [
            { id: 'm11', name: 'Миндальный Круассан', desc: 'С хрустящей корочкой, марципаном и лепестками миндаля', price: 270, img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80' },
            { id: 'm12', name: 'Чизкейк Нью-Йорк', desc: 'Классический нежный десерт на песочной основе', price: 340, img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80' },
            { id: 'm13', name: 'Морковный тарт', desc: 'С грецким орехом, корицей и кремом чиз', price: 310, img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80' }
        ]
    };

    // Данные каталога зерен (E-commerce)
    const productsData = [
        {
            id: 'p1',
            name: 'Ethiopia Yirgacheffe G1',
            country: 'Эфиопия',
            roast: 'light',
            roastName: 'Светлая обжарка',
            notes: 'Жасмин, бергамот, спелый персик',
            desc: 'Мытая обработка. Идеально для воронки V60 и альтернативных методов заваривания.',
            price250: 950,
            price1000: 3400,
            img: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80',
            popular: true
        },
        {
            id: 'p2',
            name: 'Colombia Supremo',
            country: 'Колумбия',
            roast: 'medium',
            roastName: 'Средняя обжарка',
            notes: 'Молочный шоколад, фундук, карамель',
            desc: 'Сбалансированный плотный эспрессо с мягкой цитрусовой кислинкой.',
            price250: 890,
            price1000: 3100,
            img: 'https://images.unsplash.com/photo-1611854779393-1b2da9d401fe?auto=format&fit=crop&w=600&q=80',
            popular: true
        },
        {
            id: 'p3',
            name: 'Brazil Cerrado',
            country: 'Бразилия',
            roast: 'dark',
            roastName: 'Тёмная обжарка',
            notes: 'Какао-бобы, жареный орех, табак',
            desc: 'Насыщенное тело без кислинки. Прекрасно сочетается с молоком.',
            price250: 790,
            price1000: 2750,
            img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
            popular: false
        },
        {
            id: 'p4',
            name: 'Kenya AA Plus',
            country: 'Кения',
            roast: 'light',
            roastName: 'Светлая обжарка',
            notes: 'Черная смородина, томатный лист, лайм',
            desc: 'Мощный комплексный вкус с яркой винной кислотностью для ценителей.',
            price250: 1100,
            price1000: 3900,
            img: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&q=80',
            popular: true
        }
    ];

    // Состояние корзины
    let cart = [];

    // DOM Элементы
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const menuGrid = document.getElementById('menuGrid');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const productsGrid = document.getElementById('productsGrid');
    const roastFilter = document.getElementById('roastFilter');
    const sortSelect = document.getElementById('sortSelect');
    
    const cartTrigger = document.getElementById('cartTrigger');
    const cartDrawer = document.getElementById('cartDrawer');
    const closeCart = document.getElementById('closeCart');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    const cartBadge = document.getElementById('cartBadge');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const checkoutBtn = document.getElementById('checkoutBtn');

    const searchTrigger = document.getElementById('searchTrigger');
    const searchModal = document.getElementById('searchModal');
    const closeSearch = document.getElementById('closeSearch');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    const bookingForm = document.getElementById('bookingForm');
    const bookingSuccess = document.getElementById('bookingSuccess');

    // Мобильное меню
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Отрендерить меню кофейни
    function renderMenu(category) {
        const items = menuData[category] || menuData.espresso;
        menuGrid.innerHTML = items.map(item => `
            <div class="menu-item-card">
                <div class="menu-item-img">
                    <img src="${item.img}" alt="${item.name}" loading="lazy">
                </div>
                <div class="menu-item-body">
                    <div>
                        <div class="menu-item-top">
                            <h4>${item.name}</h4>
                            <span class="price">${item.price} ₽</span>
                        </div>
                        <p>${item.desc}</p>
                    </div>
                    <button class="btn-sm add-to-cart-btn" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}" data-type="drink" aria-label="Добавить ${item.name} в заказ">+ В заказ</button>
                </div>
            </div>
        `).join('');

        attachAddToCartListeners();
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu(btn.dataset.category);
        });
    });

    renderMenu('espresso');

    // Отрендерить каталог зерен
    function renderProducts() {
        let filtered = [...productsData];
        const roastVal = roastFilter.value;
        const sortVal = sortSelect.value;

        if (roastVal !== 'all') {
            filtered = filtered.filter(p => p.roast === roastVal);
        }

        if (sortVal === 'price-asc') {
            filtered.sort((a, b) => a.price250 - b.price250);
        } else if (sortVal === 'price-desc') {
            filtered.sort((a, b) => b.price250 - a.price250);
        }

        if (filtered.length === 0) {
            productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">По вашему запросу зерна не найдены.</p>';
            return;
        }

        productsGrid.innerHTML = filtered.map(p => `
            <div class="product-card" data-id="${p.id}">
                <div class="product-img">
                    <span class="roast-badge">${p.roastName}</span>
                    <img src="${p.img}" alt="${p.name}" loading="lazy">
                </div>
                <div class="product-body">
                    <span class="product-country">${p.country}</span>
                    <h3>${p.name}</h3>
                    <div class="product-notes">✨ ${p.notes}</div>
                    <p class="product-desc">${p.desc}</p>
                    <div class="product-options">
                        <select class="option-size" aria-label="Выберите фасовку пачки для ${p.name}">
                            <option value="250">250 г</option>
                            <option value="1000">1 кг</option>
                        </select>
                        <select class="option-grind" aria-label="Выберите тип помола для ${p.name}">
                            <option value="Зерно">В зернах</option>
                            <option value="Эспрессо">Под эспрессо</option>
                            <option value="Фильтр/V60">Под фильтр</option>
                            <option value="Турка">В турку</option>
                        </select>
                    </div>
                    <div class="product-footer">
                        <span class="product-price" id="price-${p.id}">${p.price250} ₽</span>
                        <button class="btn-sm add-bean-btn" data-id="${p.id}" data-name="${p.name}" aria-label="Добавить ${p.name} в корзину">+ В корзину</button>
                    </div>
                </div>
            </div>
        `).join('');

        // Обработчики изменения веса для обновления цены
        document.querySelectorAll('.product-card').forEach(card => {
            const id = card.dataset.id;
            const product = productsData.find(item => item.id === id);
            const sizeSelect = card.querySelector('.option-size');
            const priceEl = card.querySelector(`#price-${id}`);

            sizeSelect.addEventListener('change', (e) => {
                if (e.target.value === '1000') {
                    priceEl.textContent = product.price1000 + ' ₽';
                } else {
                    priceEl.textContent = product.price250 + ' ₽';
                }
            });
        });

        attachBeanCartListeners();
    }

    roastFilter.addEventListener('change', renderProducts);
    sortSelect.addEventListener('change', renderProducts);
    renderProducts();

    // Добавление в корзину (меню)
    function attachAddToCartListeners() {
        document.querySelectorAll('.add-to-cart-btn, .add-item-quick').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const name = e.target.dataset.name;
                const price = parseInt(e.target.dataset.price);
                addToCart({
                    id: name,
                    name: name,
                    price: price,
                    details: 'Стандарт'
                });
            });
        });
    }

    // Добавление в корзину (зерна)
    function attachBeanCartListeners() {
        document.querySelectorAll('.add-bean-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.dataset.id;
                const product = productsData.find(p => p.id === id);
                const card = e.target.closest('.product-card');
                const size = card.querySelector('.option-size').value;
                const grind = card.querySelector('.option-grind').value;

                const price = size === '1000' ? product.price1000 : product.price250;
                const sizeLabel = size === '1000' ? '1 кг' : '250 г';

                addToCart({
                    id: `${id}-${size}-${grind}`,
                    name: `${product.name} (${sizeLabel})`,
                    price: price,
                    details: `Помол: ${grind}`
                });
            });
        });
    }

    function addToCart(newItem) {
        const existing = cart.find(item => item.id === newItem.id);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ ...newItem, qty: 1 });
        }
        updateCartUI();
        openCartDrawer();
    }

    function updateCartUI() {
        const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
        cartBadge.textContent = totalCount;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="cart-empty">
                    <p>Ваша корзина пока пуста</p>
                    <span>Добавьте свежеобжаренное зерно или напитки из меню</span>
                </div>
            `;
            cartFooter.style.display = 'none';
            return;
        }

        cartFooter.style.display = 'block';
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item-row">
                <div class="cart-item-info">
                    <h5>${item.name}</h5>
                    <span>${item.details}</span>
                    <p style="font-weight: 600; margin-top: 4px;">${item.price} ₽</p>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn decrease-qty" data-id="${item.id}" aria-label="Уменьшить количество">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn increase-qty" data-id="${item.id}" aria-label="Увеличить количество">+</button>
                </div>
            </div>
        `).join('');

        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        cartTotalPrice.textContent = totalPrice + ' ₽';

        attachCartQuantityListeners();
    }

    function attachCartQuantityListeners() {
        document.querySelectorAll('.increase-qty').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.dataset.id;
                const item = cart.find(i => i.id === id);
                if (item) item.qty += 1;
                updateCartUI();
            });
        });

        document.querySelectorAll('.decrease-qty').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.dataset.id;
                const item = cart.find(i => i.id === id);
                if (item) {
                    item.qty -= 1;
                    if (item.qty <= 0) {
                        cart = cart.filter(i => i.id !== id);
                    }
                }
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

    cartTrigger.addEventListener('click', openCartDrawer);
    closeCart.addEventListener('click', closeCartDrawer);
    cartOverlay.addEventListener('click', closeCartDrawer);

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        alert('Демонстрационный заказ успешно оформлен! Бариста уже готовит кофе.');
        cart = [];
        updateCartUI();
        closeCartDrawer();
    });

    // Поиск
    searchTrigger.addEventListener('click', () => {
        searchModal.classList.add('active');
        searchInput.focus();
    });

    closeSearch.addEventListener('click', () => {
        searchModal.classList.remove('active');
    });

    // Закрытие поиска по Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchModal.classList.remove('active');
            closeCartDrawer();
        }
    });

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (!query) {
            searchResults.innerHTML = '<p class="search-hint">Начните ввод для поиска по меню и каталогу...</p>';
            return;
        }

        const allDrinks = [...menuData.espresso, ...menuData.filter, ...menuData.tea, ...menuData.bakery];
        const matchedDrinks = allDrinks.filter(d => d.name.toLowerCase().includes(query));
        const matchedBeans = productsData.filter(p => p.name.toLowerCase().includes(query) || p.country.toLowerCase().includes(query));

        const combined = [...matchedDrinks, ...matchedBeans];

        if (combined.length === 0) {
            searchResults.innerHTML = '<p class="search-hint">Ничего не найдено по вашему запросу.</p>';
            return;
        }

        searchResults.innerHTML = combined.map(item => `
            <div class="search-result-item">
                <div>
                    <strong>${item.name}</strong>
                    <p style="font-size: 13px; color: var(--text-muted);">${item.desc || item.notes || ''}</p>
                </div>
                <span style="color: var(--accent); font-weight: 700;">${item.price || item.price250} ₽</span>
            </div>
        `).join('');
    });

    // Бронирование столика
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        bookingSuccess.style.display = 'block';
        bookingForm.reset();
        setTimeout(() => {
            bookingSuccess.style.display = 'none';
        }, 5000);
    });

    // Intersection Observer для анимаций появления
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-neuron-reveal]').forEach(el => {
        observer.observe(el);
    });

});