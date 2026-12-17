document.addEventListener('DOMContentLoaded', () => {
    // База данных товаров
    const products = [
        {
            id: 'ethiopia-irgacheffe',
            name: 'Эфиопия Иргачеффе',
            category: 'beans',
            price: 32,
            oldPrice: 38,
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop',
            badge: 'Хит обжарки',
            description: 'Мытая обработка. Ноты жасмина, бергамота, персика и бергамота.'
        },
        {
            id: 'colombia-paraiso',
            name: 'Колумбия Эль Параисо',
            category: 'beans',
            price: 36,
            rating: 5.0,
            image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?q=80&w=800&auto=format&fit=crop',
            badge: 'Эксперимент',
            description: 'Анаэробная ферментация. Во вкусе тропические фрукты, манго и личи.'
        },
        {
            id: 'brazil-santos',
            name: 'Бразилия Серрадо',
            category: 'beans',
            price: 26,
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1611854779393-1b2da9d401fe?q=80&w=800&auto=format&fit=crop',
            badge: 'Классика',
            description: 'Плотное тело, ноты молочного шоколада, жареного ореха и карамели.'
        },
        {
            id: 'signature-cappuccino',
            name: 'Фирменный Капучино',
            category: 'drinks',
            price: 6.5,
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=800&auto=format&fit=crop',
            badge: 'В кофейне',
            description: 'Двойной ристретто на авторском зерне и шелковистая молочная микропена.'
        },
        {
            id: 'espresso-tonic',
            name: 'Эспрессо Тоник',
            category: 'drinks',
            price: 7.0,
            rating: 4.7,
            image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=800&auto=format&fit=crop',
            badge: 'Лето',
            description: 'Освежающий напиток из тоника, льда и двойного шока эспрессо.'
        },
        {
            id: 'v60-dripper',
            name: 'Дриппер Hario V60',
            category: 'accessories',
            price: 45,
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=800&auto=format&fit=crop',
            badge: 'Equipment',
            description: 'Японский керамический пуровер для заваривания чистейшего фильтр-кофе.'
        },
        {
            id: 'aeropress',
            name: 'Кофеварка AeroPress',
            category: 'accessories',
            price: 160,
            rating: 5.0,
            image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop',
            badge: 'Popular',
            description: 'Легендарное портативное устройство для идеального иммерсионного заваривания.'
        },
        {
            id: 'kenya-aa',
            name: 'Кения АА Кириньяга',
            category: 'beans',
            price: 34,
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop',
            badge: 'Спешиэлити',
            description: 'Яркая цитрусовая кислотность, черная смородина и винно-ягодный профиль.'
        }
    ];

    let cart = [];
    let currentCurrency = 'BYN';
    let currencyRate = 1;

    // Элементы DOM
    const productsGrid = document.getElementById('products-grid');
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const tabButtons = document.querySelectorAll('.tab-btn');
    const emptyState = document.getElementById('empty-state');
    const cartToggle = document.getElementById('cart-toggle');
    const cartModal = document.getElementById('cart-modal');
    const cartClose = document.getElementById('cart-close');
    const cartBadge = document.getElementById('cart-badge');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    const checkoutModal = document.getElementById('checkout-modal');
    const checkoutClose = document.getElementById('checkout-close');
    const orderForm = document.getElementById('order-form');
    const currencyToggle = document.getElementById('currency-toggle');
    const burgerToggle = document.getElementById('burger-toggle');
    const mainNav = document.getElementById('main-nav');

    // Рендер каталога
    function renderCatalog(items) {
        productsGrid.innerHTML = '';
        if (items.length === 0) {
            emptyState.classList.remove('hidden');
            return;
        }
        emptyState.classList.add('hidden');

        items.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            const displayPrice = (product.price * currencyRate).toFixed(2);
            const symbol = currentCurrency === 'USD' ? '$' : 'BYN';

            card.innerHTML = `
                <div class="product-img-box">
                    <span class="product-badge">${product.badge}</span>
                    <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">
                </div>
                <div class="product-content">
                    <span class="product-category">${getCategoryName(product.category)}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-desc">${product.description}</p>
                    <div class="product-footer">
                        <span class="price">${displayPrice} ${symbol}</span>
                        <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">В корзину</button>
                    </div>
                </div>
            `;
            productsGrid.appendChild(card);
        });

        // Привязка кликов к кнопкам в карточках
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                addToCart(id);
            });
        });
    }

    function getCategoryName(cat) {
        switch(cat) {
            case 'beans': return 'Зерно в зёрнах';
            case 'drinks': return 'Напиток в кофейне';
            case 'accessories': return 'Аксессуар';
            default: return 'Товар';
        }
    }

    // Фильтрация и поиск
    let activeCategory = 'all';

    function filterAndSortProducts() {
        let result = [...products];

        if (activeCategory !== 'all') {
            result = result.filter(p => p.category === activeCategory);
        }

        const query = searchInput.value.toLowerCase().trim();
        if (query) {
            result = result.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.description.toLowerCase().includes(query)
            );
        }

        const sortVal = sortSelect.value;
        if (sortVal === 'price-asc') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortVal === 'price-desc') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortVal === 'popular') {
            result.sort((a, b) => b.rating - a.rating);
        }

        renderCatalog(result);
    }

    tabButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            tabButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            activeCategory = e.target.getAttribute('data-category');
            filterAndSortProducts();
        });
    });

    searchInput.addEventListener('input', filterAndSortProducts);
    sortSelect.addEventListener('change', filterAndSortProducts);

    const resetFilterBtn = document.getElementById('reset-filter');
    if (resetFilterBtn) {
        resetFilterBtn.addEventListener('click', () => {
            searchInput.value = '';
            activeCategory = 'all';
            tabButtons.forEach(b => b.classList.remove('active'));
            tabButtons[0].classList.add('active');
            filterAndSortProducts();
        });
    }

    // Корзина
    function addToCart(productId, customName = null, customPrice = null) {
        let itemToAdd;
        if (customName) {
            itemToAdd = {
                id: 'custom-' + Date.now(),
                name: customName,
                price: customPrice,
                image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop',
                quantity: 1
            };
        } else {
            const product = products.find(p => p.id === productId);
            if (!product) return;
            itemToAdd = {
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            };
        }

        const existing = cart.find(i => i.id === itemToAdd.id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push(itemToAdd);
        }

        updateCartUI();
        showToast(`Товар "${itemToAdd.name}" добавлен в корзину`);
    }

    function updateCartUI() {
        const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBadge.textContent = totalCount;

        cartItemsContainer.innerHTML = '';
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 40px 0;">Корзина пуста</p>';
            cartTotalPrice.textContent = (0).toFixed(2) + ' ' + (currentCurrency === 'USD' ? '$' : 'BYN');
            return;
        }

        let totalSum = 0;
        cart.forEach(item => {
            const itemSum = item.price * item.quantity * currencyRate;
            totalSum += itemSum;
            const symbol = currentCurrency === 'USD' ? '$' : 'BYN';

            const el = document.createElement('div');
            el.className = 'cart-item';
            el.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span>${(item.price * currencyRate).toFixed(2)} ${symbol}</span>
                </div>
                <div class="cart-item-controls">
                    <button class="decrease-qty" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="increase-qty" data-id="${item.id}">+</button>
                </div>
            `;
            cartItemsContainer.appendChild(el);
        });

        const symbol = currentCurrency === 'USD' ? '$' : 'BYN';
        cartTotalPrice.textContent = totalSum.toFixed(2) + ' ' + symbol;

        // Обработчики количества
        document.querySelectorAll('.decrease-qty').forEach(btn => {
            btn.addEventListener('click', (e) => {
                changeQuantity(e.target.getAttribute('data-id'), -1);
            });
        });
        document.querySelectorAll('.increase-qty').forEach(btn => {
            btn.addEventListener('click', (e) => {
                changeQuantity(e.target.getAttribute('data-id'), 1);
            });
        });
    }

    function changeQuantity(id, delta) {
        const item = cart.find(i => i.id === id);
        if (!item) return;
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        updateCartUI();
    }

    function showToast(message) {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Быстрое добавление из Hero
    document.querySelectorAll('.btn-quick-add').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            addToCart(id);
        });
    });

    // Управление модалками
    cartToggle.addEventListener('click', () => cartModal.classList.add('active'));
    cartClose.addEventListener('click', () => cartModal.classList.remove('active'));
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) cartModal.classList.remove('active');
    });

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Корзина пуста');
            return;
        }
        cartModal.classList.remove('active');
        
        const summaryBox = document.getElementById('checkout-summary');
        const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
        const totalPrice = cart.reduce((s, i) => s + (i.price * i.quantity), 0) * currencyRate;
        const symbol = currentCurrency === 'USD' ? '$' : 'BYN';
        summaryBox.innerHTML = `Товаров: <strong>${totalItems}</strong><br>К оплате: <strong>${totalPrice.toFixed(2)} ${symbol}</strong>`;

        checkoutModal.classList.add('active');
    });

    checkoutClose.addEventListener('click', () => checkoutModal.classList.remove('active'));
    checkoutModal.addEventListener('click', (e) => {
        if (e.target === checkoutModal) checkoutModal.classList.remove('active');
    });

    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('customer-name').value;
        checkoutModal.classList.remove('active');
        cart = [];
        updateCartUI();
        showToast(`Спасибо, ${name}! Заказ успешно оформлен. Ждем вас в кофейне.`);
        orderForm.reset();
    });

    // Конструктор напитка
    const builderState = {
        base: 'Эспрессо',
        basePrice: 5,
        size: 'S (200 мл)',
        sizePrice: 0,
        milk: 'Обычное',
        milkPrice: 0,
        syrup: 'Без сиропа',
        syrupPrice: 0
    };

    document.querySelectorAll('.builder-group').forEach(group => {
        const groupName = group.querySelector('.option-grid').getAttribute('data-group');
        group.querySelectorAll('.opt-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                group.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');

                const val = e.target.getAttribute('data-val');
                const price = parseFloat(e.target.getAttribute('data-price'));

                if (groupName === 'base') {
                    builderState.base = val;
                    builderState.basePrice = price;
                    document.getElementById('cup-name-label').textContent = val;
                } else if (groupName === 'size') {
                    builderState.size = val;
                    builderState.sizePrice = price;
                    document.getElementById('cup-size-label').textContent = val;
                } else if (groupName === 'milk') {
                    builderState.milk = val;
                    builderState.milkPrice = price;
                } else if (groupName === 'syrup') {
                    builderState.syrup = val;
                    builderState.syrupPrice = price;
                }

                const total = (builderState.basePrice + builderState.sizePrice + builderState.milkPrice + builderState.syrupPrice) * currencyRate;
                const symbol = currentCurrency === 'USD' ? '$' : 'BYN';
                document.getElementById('builder-price').textContent = total.toFixed(2) + ' ' + symbol;
            });
        });
    });

    document.getElementById('add-builder-to-cart').addEventListener('click', () => {
        const customName = `${builderState.base} (${builderState.size}, ${builderState.milk}, ${builderState.syrup})`;
        const customPrice = builderState.basePrice + builderState.sizePrice + builderState.milkPrice + builderState.syrupPrice;
        addToCart(null, customName, customPrice);
    });

    // Переключение валюты
    currencyToggle.addEventListener('click', () => {
        if (currentCurrency === 'BYN') {
            currentCurrency = 'USD';
            currencyRate = 0.31;
            currencyToggle.querySelector('span').textContent = 'USD ($)';
        } else {
            currentCurrency = 'BYN';
            currencyRate = 1;
            currencyToggle.querySelector('span').textContent = 'BYN';
        }
        filterAndSortProducts();
        updateCartUI();
        // Обновление цены конструктора
        const total = (builderState.basePrice + builderState.sizePrice + builderState.milkPrice + builderState.syrupPrice) * currencyRate;
        const symbol = currentCurrency === 'USD' ? '$' : 'BYN';
        document.getElementById('builder-price').textContent = total.toFixed(2) + ' ' + symbol;
    });

    // Мобильное меню
    burgerToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });

    document.querySelectorAll('.main-nav a').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
        });
    });

    // Подписка на рассылку
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Спасибо за подписку! Промокод на скидку 10% отправлен на ваш email.');
            e.target.reset();
        });
    }

    // Инициализация счетчиков с GSAP ScrollTrigger если подключен
    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
        
        // Анимация метрик
        document.querySelectorAll('.metric-num').forEach(el => {
            const target = parseInt(el.getAttribute('data-count'), 10);
            const suffix = el.getAttribute('data-suffix') || '';
            ScrollTrigger.create({
                trigger: el,
                start: 'top 85%',
                once: true,
                onEnter: () => {
                    gsap.to({ val: 0 }, {
                        val: target,
                        duration: 2,
                        ease: 'power2.out',
                        onUpdate: function() {
                            el.textContent = Math.floor(this.targets()[0].val) + suffix;
                        }
                    });
                }
            });
        });
    }

    // Первичный рендер каталога
    filterAndSortProducts();
});