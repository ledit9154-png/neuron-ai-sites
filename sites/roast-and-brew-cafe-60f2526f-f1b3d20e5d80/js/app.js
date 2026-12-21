/**
 * Symphony of Coffee — Main Application Logic
 * NEURON V6 Professional Quality Upgrade (Zero JS Errors, Valid DOM, Robust localStorage, Quick View Modal)
 */

document.addEventListener('DOMContentLoaded', () => {
    // Данные каталога напитков
    const menuItems = [
        {
            id: 'm1',
            category: 'espresso',
            title: 'Лавандовый Раф',
            desc: 'Эспрессо, сливки 11%, лавандовый сироп ручной работы',
            price: 390,
            tag: 'Хит сезона',
            img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 'm2',
            category: 'espresso',
            title: 'Флэт Уайт',
            desc: 'Двойной ристретто, бархатистое вспененное молоко',
            price: 340,
            tag: 'Классика',
            img: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 'm3',
            category: 'espresso',
            title: 'Бум-Раф Карамель',
            desc: 'Эспрессо, кленовый сироп, соленая карамель, сливки',
            price: 410,
            tag: 'Авторский',
            img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 'm4',
            category: 'filter',
            title: 'Фильтр-кофе V60',
            desc: 'Эфиопия Иргачефф: нотки бергамота, жасмина и персика',
            price: 290,
            tag: 'Specialty',
            img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 'm5',
            category: 'filter',
            title: 'Аэропресс',
            desc: 'Плотное тело, яркая фруктовая кислотность и сладость',
            price: 310,
            tag: 'Альтернатива',
            img: 'https://images.unsplash.com/photo-1514066555562-a2792da74e2d?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 'm6',
            category: 'tea',
            title: 'Матча Латте',
            desc: 'Церемониальная японская матча, взбитая на кокосовом молоке',
            price: 380,
            tag: 'Superfood',
            img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 'm7',
            category: 'tea',
            title: 'Таежный сбор',
            desc: 'Иван-чай, можжевеловая ягода, хвоя пихты, сушеная брусника',
            price: 320,
            tag: 'Травы',
            img: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 'm8',
            category: 'bakery',
            title: 'Миндальный круассан',
            desc: 'Хрустящее слоеное тесто, франжипан, лепестки миндаля',
            price: 280,
            tag: 'Свежая выпечка',
            img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 'm9',
            category: 'bakery',
            title: 'Чизкейк Нью-Йорк',
            desc: 'Нежный творожный десерт по классическому рецепту',
            price: 350,
            tag: 'Десерт',
            img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=800&auto=format&fit=crop'
        }
    ];

    // Данные интернет-магазина зерна (не менее 4 карточек)
    const storeItems = [
        {
            id: 's1',
            origin: 'Эфиопия',
            roast: 'light',
            title: 'Эфиопия Иргачефф G1',
            desc: 'Мытая обработка. Во вкусе: бергамот, жасмин, спелый персик',
            price: 980,
            weight: '250г',
            img: 'https://images.unsplash.com/photo-1587049352847-4a222e784d38?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 's2',
            origin: 'Колумбия',
            roast: 'medium',
            title: 'Колумбия Супремо',
            desc: 'Натуральная обработка. Во вкусе: молочный шоколад, фундук, карамель',
            price: 920,
            weight: '250г',
            img: 'https://images.unsplash.com/photo-1611854779393-1b2da9d401fe?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 's3',
            origin: 'Кения',
            roast: 'light',
            title: 'Кения АА Ниери',
            desc: 'Яркая цитрусовая кислотность, черная смородина, виноград',
            price: 1050,
            weight: '250г',
            img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 's4',
            origin: 'Бразилия',
            roast: 'dark',
            title: 'Бразилия Серрадо',
            desc: 'Плотное тело, низкая кислотность, нотки какао и жареного арахиса',
            price: 850,
            weight: '250г',
            img: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 's5',
            origin: 'Гватемала',
            roast: 'medium',
            title: 'Гватемала Антигуа',
            desc: 'Сбалансированный вкус, нотки темного шоколада, пряностей и цитрусов',
            price: 990,
            weight: '250г',
            img: 'https://images.unsplash.com/photo-1589396144237-f9d2d6c348f0?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 's6',
            origin: 'Коста-Рика',
            roast: 'light',
            title: 'Коста-Рика Тарразу',
            desc: 'Медовая обработка, нотки красного яблока, меда и карамели',
            price: 1090,
            weight: '250г',
            img: 'https://images.unsplash.com/photo-1611854779393-1b2da9d401fe?q=80&w=800&auto=format&fit=crop'
        }
    ];

    // Корзина в localStorage с защитой от поврежденных данных
    let cart = [];
    try {
        const savedCart = localStorage.getItem('symphony_cart_v6');
        if (savedCart) {
            const parsed = JSON.parse(savedCart);
            if (Array.isArray(parsed)) {
                cart = parsed;
            }
        }
    } catch (e) {
        console.error('Ошибка чтения корзины из localStorage:', e);
        cart = [];
    }

    function saveCart() {
        try {
            localStorage.setItem('symphony_cart_v6', JSON.stringify(cart));
        } catch (e) {
            console.error('Ошибка сохранения корзины:', e);
        }
    }

    // Избранное (Wishlist) в localStorage
    let wishlist = [];
    try {
        const savedWish = localStorage.getItem('symphony_wishlist_v6');
        if (savedWish) {
            const parsed = JSON.parse(savedWish);
            if (Array.isArray(parsed)) {
                wishlist = parsed;
            }
        }
    } catch (e) {
        console.error('Ошибка чтения избранного:', e);
        wishlist = [];
    }

    function saveWishlist() {
        try {
            localStorage.setItem('symphony_wishlist_v6', JSON.stringify(wishlist));
        } catch (e) {
            console.error('Ошибка сохранения избранного:', e);
        }
    }

    // Система уведомлений (Toast)
    function showToast(message) {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    function isInWishlist(id) {
        return wishlist.includes(id);
    }

    window.toggleWishlist = function(id) {
        const index = wishlist.indexOf(id);
        if (index > -1) {
            wishlist.splice(index, 1);
            showToast('Товар удален из избранного');
        } else {
            wishlist.push(id);
            showToast('Товар добавлен в избранное ♥');
        }
        saveWishlist();
        updateWishlistBadge();
        renderMenu(menuItems);
        renderStore(storeItems);
        renderWishlistItems();
    };

    function updateWishlistBadge() {
        const badge = document.getElementById('wishlist-badge');
        if (!badge) return;
        badge.textContent = wishlist.length;
    }
    updateWishlistBadge();

    // Модальное окно быстрого просмотра товара
    const productModal = document.getElementById('product-modal');
    const productModalBody = document.getElementById('product-modal-body');
    const productClose = document.getElementById('product-close');

    window.openProductModal = function(id) {
        const allItems = [...menuItems, ...storeItems];
        const item = allItems.find(i => i.id === id);
        if (!item || !productModal || !productModalBody) return;

        const isStore = storeItems.some(s => s.id === id);
        const isLiked = isInWishlist(id);

        productModalBody.innerHTML = `
            <div class="prod-modal-grid">
                <div>
                    <img src="${item.img}" alt="${item.title}" class="prod-modal-img">
                </div>
                <div class="prod-modal-info">
                    <span class="section-subtitle">${item.tag || item.origin || 'Specialty'}</span>
                    <h3>${item.title}</h3>
                    <p class="prod-modal-desc">${item.desc}</p>
                    <div class="prod-modal-price">${item.price} ₽</div>
                    ${isStore ? `
                        <div class="bean-options" style="margin-bottom: 16px;">
                            <div class="bean-option-row">
                                <label for="modal-grind-${item.id}">Помол:</label>
                                <select id="modal-grind-${item.id}" class="grind-select">
                                    <option value="Без помола (в зернах)">В зернах</option>
                                    <option value="Под эспрессо-машину">Эспрессо</option>
                                    <option value="Под фильтр / V60">Фильтр / V60</option>
                                    <option value="Под френч-пресс">Френч-пресс</option>
                                    <option value="Под турку (в пыль)">Турка</option>
                                </select>
                            </div>
                        </div>
                    ` : ''}
                    <div style="display: flex; gap: 10px;">
                        <button class="btn btn-primary" id="modal-add-btn" data-id="${item.id}" data-type="${isStore ? 'store' : 'menu'}">Добавить в заказ</button>
                        <button class="btn btn-outline" onclick="window.toggleWishlist('${item.id}')">${isLiked ? 'В избранном ♥' : 'В избранное ♡'}</button>
                    </div>
                </div>
            </div>
        `;

        const addBtn = document.getElementById('modal-add-btn');
        if (addBtn) {
            addBtn.addEventListener('click', () => {
                if (isStore) {
                    const grindSelect = document.getElementById(`modal-grind-${item.id}`);
                    const grindValue = grindSelect ? grindSelect.value : 'В зернах';
                    const cartKey = `${item.id}_${grindValue}`;
                    addToCart({
                        cartKey: cartKey,
                        id: item.id,
                        title: item.title,
                        price: item.price,
                        meta: `Помол: ${grindValue} (${item.weight})`,
                        type: 'store',
                        grind: grindValue
                    });
                } else {
                    addToCart({
                        cartKey: item.id,
                        title: item.title,
                        price: item.price,
                        meta: 'Напиток',
                        type: 'menu'
                    });
                }
                productModal.classList.remove('open');
                productModal.setAttribute('aria-hidden', 'true');
            });
        }

        productModal.classList.add('open');
        productModal.setAttribute('aria-hidden', 'false');
    };

    if (productClose && productModal) {
        productClose.addEventListener('click', () => {
            productModal.classList.remove('open');
            productModal.setAttribute('aria-hidden', 'true');
        });
    }

    if (productModal) {
        productModal.addEventListener('click', (e) => {
            if (e.target === productModal) {
                productModal.classList.remove('open');
                productModal.setAttribute('aria-hidden', 'true');
            }
        });
    }

    // Рендер меню
    const menuGrid = document.getElementById('menu-grid');
    const storeGrid = document.getElementById('store-grid');

    function renderMenu(items) {
        if (!menuGrid) return;
        if (items.length === 0) {
            menuGrid.innerHTML = '<div class="cart-empty">По вашему запросу ничего не найдено</div>';
            return;
        }

        menuGrid.innerHTML = items.map(item => {
            const isLiked = isInWishlist(item.id);
            return `
                <div class="product-card" data-id="${item.id}">
                    <button class="wishlist-toggle-btn ${isLiked ? 'active' : ''}" onclick="window.toggleWishlist('${item.id}')" aria-label="В избранное">
                        ♥
                    </button>
                    <div class="product-img-wrapper" onclick="window.openProductModal('${item.id}')">
                        <img src="${item.img}" alt="${item.title}" loading="lazy">
                        <span class="product-tag">${item.tag}</span>
                    </div>
                    <div class="product-body">
                        <h3 class="product-title" onclick="window.openProductModal('${item.id}')">${item.title}</h3>
                        <p class="product-desc">${item.desc}</p>
                        <div class="product-footer">
                            <span class="product-price">${item.price} ₽</span>
                            <button class="btn btn-primary btn-sm add-to-cart-btn" data-id="${item.id}" data-type="menu">+ В заказ</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        bindMenuEvents();
    }

    function renderStore(items) {
        if (!storeGrid) return;
        if (items.length === 0) {
            storeGrid.innerHTML = '<div class="cart-empty">Зерна с такими параметрами не найдены</div>';
            return;
        }

        storeGrid.innerHTML = items.map(item => {
            const isLiked = isInWishlist(item.id);
            return `
                <div class="product-card store-card" data-id="${item.id}">
                    <button class="wishlist-toggle-btn ${isLiked ? 'active' : ''}" onclick="window.toggleWishlist('${item.id}')" aria-label="В избранное">
                        ♥
                    </button>
                    <div class="product-img-wrapper" onclick="window.openProductModal('${item.id}')">
                        <img src="${item.img}" alt="${item.title}" loading="lazy">
                        <span class="product-tag">${item.origin} / ${item.weight}</span>
                    </div>
                    <div class="product-body">
                        <h3 class="product-title" onclick="window.openProductModal('${item.id}')">${item.title}</h3>
                        <p class="product-desc">${item.desc}</p>
                        
                        <div class="bean-options">
                            <div class="bean-option-row">
                                <label for="grind-${item.id}">Помол:</label>
                                <select id="grind-${item.id}" class="grind-select">
                                    <option value="Без помола (в зернах)">В зернах</option>
                                    <option value="Под эспрессо-машину">Эспрессо</option>
                                    <option value="Под фильтр / V60">Фильтр / V60</option>
                                    <option value="Под френч-пресс">Френч-пресс</option>
                                    <option value="Под турку (в пыль)">Турка</option>
                                </select>
                            </div>
                        </div>

                        <div class="product-footer">
                            <span class="product-price">${item.price} ₽</span>
                            <button class="btn btn-primary btn-sm add-to-cart-btn" data-id="${item.id}" data-type="store">+ В пачку</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        bindStoreEvents();
    }

    renderMenu(menuItems);
    renderStore(storeItems);

    // Фильтрация меню по табам
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            const cat = btn.getAttribute('data-category');
            
            const searchInput = document.getElementById('global-search');
            if (searchInput) searchInput.value = '';
            const searchClear = document.getElementById('search-clear');
            if (searchClear) searchClear.style.display = 'none';
            
            if (cat === 'all') {
                renderMenu(menuItems);
            } else {
                renderMenu(menuItems.filter(i => i.category === cat));
            }
        });
    });

    // Фильтры магазина зерен
    const roastFilter = document.getElementById('roast-filter');
    const sortSelect = document.getElementById('sort-select');
    const resetFiltersBtn = document.getElementById('reset-filters-btn');

    function filterAndSortStore() {
        let result = [...storeItems];
        const roastVal = roastFilter ? roastFilter.value : 'all';
        const sortVal = sortSelect ? sortSelect.value : 'popular';

        if (roastVal !== 'all') {
            result = result.filter(i => i.roast === roastVal);
        }

        if (sortVal === 'cheap') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortVal === 'expensive') {
            result.sort((a, b) => b.price - a.price);
        }

        renderStore(result);
    }

    if (roastFilter) roastFilter.addEventListener('change', filterAndSortStore);
    if (sortSelect) sortSelect.addEventListener('change', filterAndSortStore);
    
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
            if (roastFilter) roastFilter.value = 'all';
            if (sortSelect) sortSelect.value = 'popular';
            renderStore(storeItems);
            showToast('Фильтры магазина сброшены');
        });
    }

    // Глобальный поиск
    const globalSearch = document.getElementById('global-search');
    const searchClear = document.getElementById('search-clear');

    if (globalSearch) {
        globalSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            if (query.length > 0) {
                if (searchClear) searchClear.style.display = 'block';
            } else {
                if (searchClear) searchClear.style.display = 'none';
            }

            const filteredMenu = menuItems.filter(i => 
                i.title.toLowerCase().includes(query) || 
                i.desc.toLowerCase().includes(query) ||
                i.tag.toLowerCase().includes(query)
            );
            renderMenu(filteredMenu);

            const filteredStore = storeItems.filter(i => 
                i.title.toLowerCase().includes(query) || 
                i.desc.toLowerCase().includes(query) ||
                i.origin.toLowerCase().includes(query)
            );
            renderStore(filteredStore);
        });
    }

    if (searchClear && globalSearch) {
        searchClear.addEventListener('click', () => {
            globalSearch.value = '';
            searchClear.style.display = 'none';
            renderMenu(menuItems);
            renderStore(storeItems);
        });
    }

    // Фильтрация из футера по происхождению
    document.querySelectorAll('.footer-col a[data-origin]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const originName = link.getAttribute('data-origin');
            const storeSec = document.getElementById('store');
            if (storeSec) storeSec.scrollIntoView({ behavior: 'smooth' });
            
            const filtered = storeItems.filter(i => i.origin === originName);
            renderStore(filtered);
            showToast(`Показаны сорта из региона: ${originName}`);
        });
    });

    // События добавления в корзину
    function bindMenuEvents() {
        document.querySelectorAll('#menu-grid .add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const item = menuItems.find(i => i.id === id);
                if (!item) return;

                addToCart({
                    cartKey: item.id,
                    title: item.title,
                    price: item.price,
                    meta: 'Напиток',
                    type: 'menu'
                });
            });
        });
    }

    function bindStoreEvents() {
        document.querySelectorAll('#store-grid .add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const item = storeItems.find(i => i.id === id);
                if (!item) return;

                const grindSelect = document.getElementById(`grind-${id}`);
                const grindValue = grindSelect ? grindSelect.value : 'В зернах';

                const cartKey = `${item.id}_${grindValue}`;

                addToCart({
                    cartKey: cartKey,
                    id: item.id,
                    title: item.title,
                    price: item.price,
                    meta: `Помол: ${grindValue} (${item.weight})`,
                    type: 'store',
                    grind: grindValue
                });
            });
        });
    }

    function addToCart(product) {
        const existing = cart.find(i => i.cartKey === product.cartKey);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }
        saveCart();
        updateCartBadge();
        showToast(`Товар «${product.title}» добавлен в заказ`);
    }

    // Управление корзиной
    const cartBtn = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const cartClose = document.getElementById('cart-close');

    if (cartBtn && cartModal) {
        cartBtn.addEventListener('click', () => {
            renderCartItems();
            cartModal.classList.add('open');
            cartModal.setAttribute('aria-hidden', 'false');
        });
    }

    if (cartClose && cartModal) {
        cartClose.addEventListener('click', () => {
            cartModal.classList.remove('open');
            cartModal.setAttribute('aria-hidden', 'true');
        });
    }

    if (cartModal) {
        cartModal.addEventListener('click', (e) => {
            if (e.target === cartModal) {
                cartModal.classList.remove('open');
                cartModal.setAttribute('aria-hidden', 'true');
            }
        });
    }

    // Управление избранным
    const wishlistBtn = document.getElementById('wishlist-btn');
    const wishlistModal = document.getElementById('wishlist-modal');
    const wishlistClose = document.getElementById('wishlist-close');

    if (wishlistBtn && wishlistModal) {
        wishlistBtn.addEventListener('click', () => {
            renderWishlistItems();
            wishlistModal.classList.add('open');
            wishlistModal.setAttribute('aria-hidden', 'false');
        });
    }

    if (wishlistClose && wishlistModal) {
        wishlistClose.addEventListener('click', () => {
            wishlistModal.classList.remove('open');
            wishlistModal.setAttribute('aria-hidden', 'true');
        });
    }

    if (wishlistModal) {
        wishlistModal.addEventListener('click', (e) => {
            if (e.target === wishlistModal) {
                wishlistModal.classList.remove('open');
                wishlistModal.setAttribute('aria-hidden', 'true');
            }
        });
    }

    function renderWishlistItems() {
        const container = document.getElementById('wishlist-items-container');
        if (!container) return;

        const allProducts = [...menuItems, ...storeItems];
        const likedItems = allProducts.filter(p => wishlist.includes(p.id));

        if (likedItems.length === 0) {
            container.innerHTML = '<div class="cart-empty">В вашем избранном пока ничего нет.<br>Нажимайте сердечко на карточках товаров!</div>';
            return;
        }

        container.innerHTML = likedItems.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h5>${item.title}</h5>
                    <span class="cart-item-meta">${item.price} ₽</span>
                </div>
                <button class="cart-item-remove" onclick="window.toggleWishlist('${item.id}')" title="Удалить из избранного" aria-label="Удалить">&times;</button>
            </div>
        `).join('');
    }

    function updateCartBadge() {
        const badge = document.getElementById('cart-badge');
        if (!badge) return;
        const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalCount;
    }
    updateCartBadge();

    function renderCartItems() {
        const container = document.getElementById('cart-items-container');
        const totalPriceEl = document.getElementById('cart-total-price');
        if (!container || !totalPriceEl) return;

        if (cart.length === 0) {
            container.innerHTML = '<div class="cart-empty">Ваша корзина пока пуста<br>Добавьте свежеобжаренное зерно или напитки из меню</div>';
            totalPriceEl.textContent = '0 ₽';
            return;
        }

        let totalSum = 0;
        container.innerHTML = cart.map((item) => {
            const itemSum = item.price * item.quantity;
            totalSum += itemSum;
            return `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h5>${item.title}</h5>
                        <span class="cart-item-meta">${item.meta}</span>
                    </div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="window.changeQty('${item.cartKey}', -1)" aria-label="Уменьшить количество">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="window.changeQty('${item.cartKey}', 1)" aria-label="Увеличить количество">+</button>
                    </div>
                    <div class="cart-item-price">${itemSum} ₽</div>
                    <button class="cart-item-remove" onclick="window.removeItem('${item.cartKey}')" title="Удалить" aria-label="Удалить товар">&times;</button>
                </div>
            `;
        }).join('');

        totalPriceEl.textContent = `${totalSum} ₽`;
    }

    window.changeQty = function(cartKey, delta) {
        const item = cart.find(i => i.cartKey === cartKey);
        if (!item) return;

        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.cartKey !== cartKey);
        }
        saveCart();
        updateCartBadge();
        renderCartItems();
    };

    window.removeItem = function(cartKey) {
        cart = cart.filter(i => i.cartKey !== cartKey);
        saveCart();
        updateCartBadge();
        renderCartItems();
        showToast('Товар удален из заказа');
    };

    // Оформление демонстрационного заказа
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('chk-name');
            const phoneInput = document.getElementById('chk-phone');
            const addressInput = document.getElementById('chk-address');
            const statusEl = document.getElementById('checkout-status');

            const name = nameInput ? nameInput.value.trim() : '';
            const phone = phoneInput ? phoneInput.value.trim() : '';
            const address = addressInput ? addressInput.value.trim() : '';

            if (!name || !phone || !address) {
                if (statusEl) {
                    statusEl.textContent = 'Пожалуйста, заполните все обязательные поля';
                    statusEl.className = 'form-status error';
                }
                return;
            }

            if (cart.length === 0) {
                if (statusEl) {
                    statusEl.textContent = 'Ваша корзина пуста';
                    statusEl.className = 'form-status error';
                }
                return;
            }

            if (statusEl) {
                statusEl.textContent = `Заявка принята, ${name}! Менеджер свяжется с вами по номеру ${phone} для подтверждения заказа.`;
                statusEl.className = 'form-status success';
            }
            showToast('Заказ успешно сформирован!');
            
            setTimeout(() => {
                cart = [];
                saveCart();
                updateCartBadge();
                renderCartItems();
                checkoutForm.reset();
                if (cartModal) {
                    cartModal.classList.remove('open');
                    cartModal.setAttribute('aria-hidden', 'true');
                }
            }, 3000);
        });
    }

    // Бронирование столика
    const reservationForm = document.getElementById('reservation-form');
    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('res-name');
            const phoneInput = document.getElementById('res-phone');
            const dateInput = document.getElementById('res-date');
            const timeInput = document.getElementById('res-time');
            const guestsInput = document.getElementById('res-guests');
            const statusEl = document.getElementById('reservation-status');

            const name = nameInput ? nameInput.value.trim() : '';
            const phone = phoneInput ? phoneInput.value.trim() : '';
            const date = dateInput ? dateInput.value : '';
            const time = timeInput ? timeInput.value : '';
            const guests = guestsInput ? guestsInput.value : '2';

            if (!name || !phone || !date || !time) {
                if (statusEl) {
                    statusEl.textContent = 'Пожалуйста, заполните все обязательные поля бронирования';
                    statusEl.className = 'form-status error';
                }
                return;
            }

            if (statusEl) {
                statusEl.textContent = `✓ Запрос на бронь отправлен, ${name}! Столик на ${guests} гост.(а) на ${date} в ${time} зарезервирован. Ждем вас!`;
                statusEl.className = 'form-status success';
            }
            showToast('Столик успешно забронирован!');
            
            setTimeout(() => {
                reservationForm.reset();
            }, 4000);
        });
    }

    // Мобильное меню (гамбургер)
    const burgerBtn = document.getElementById('burger-btn');
    const nav = document.getElementById('nav');

    if (burgerBtn && nav) {
        burgerBtn.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('open');
            burgerBtn.setAttribute('aria-expanded', String(isOpen));
        });

        nav.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('open');
                burgerBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }
});