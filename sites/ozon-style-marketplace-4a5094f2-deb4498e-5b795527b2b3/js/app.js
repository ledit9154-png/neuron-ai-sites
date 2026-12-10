document.addEventListener('DOMContentLoaded', () => {
    let cart = JSON.parse(localStorage.getItem('megaozon_cart')) || [];
    let favorites = JSON.parse(localStorage.getItem('megaozon_favorites')) || [];
    let currentCategory = 'all';
    let searchQuery = '';

    const productsGrid = document.getElementById('productsGrid');
    const cartCount = document.getElementById('cartCount');
    const favoritesCount = document.getElementById('favoritesCount');
    const cartBtn = document.getElementById('cartBtn');
    const favoritesBtn = document.getElementById('favoritesBtn');
    const cartModal = document.getElementById('cartModal');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const checkoutModal = document.getElementById('checkoutModal');
    const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
    const favoritesModal = document.getElementById('favoritesModal');
    const closeFavoritesBtn = document.getElementById('closeFavoritesBtn');
    const favoritesItemsList = document.getElementById('favoritesItemsList');
    const orderForm = document.getElementById('orderForm');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const burgerBtn = document.getElementById('burgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMobileBtn = document.getElementById('closeMobileBtn');
    const filterChips = document.querySelectorAll('.filter-chip');
    const navLinks = document.querySelectorAll('.nav-link[data-cat-link]');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-list a[data-mob-cat]');

    // Рендер товаров
    function renderProducts() {
        let filtered = productsData.filter(product => {
            const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
            const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });

        if (filtered.length === 0) {
            productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted); font-size: 18px;">Товары не найдены</p>';
            return;
        }

        productsGrid.innerHTML = filtered.map(product => {
            const isFav = favorites.includes(product.id);
            return `
                <div class="product-card" data-id="${product.id}">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                    <div class="product-image-container">
                        <img src="${product.image}" alt="${product.title}" loading="lazy">
                    </div>
                    <div class="product-info">
                        <div class="product-prices">
                            <span class="product-price">${product.price.toLocaleString()} ₽</span>
                            ${product.oldPrice ? `<span class="product-old-price">${product.oldPrice.toLocaleString()} ₽</span>` : ''}
                        </div>
                        <p class="product-title">${product.title}</p>
                        <div class="product-actions">
                            <button class="btn-add-cart" data-id="${product.id}">В корзину</button>
                            <button class="btn-favorite ${isFav ? 'active' : ''}" data-id="${product.id}" aria-label="В избранное">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        if (typeof animateProductCards === 'function') {
            animateProductCards();
        }

        attachProductEventListeners();
    }

    // Обработчики для карточек
    function attachProductEventListeners() {
        document.querySelectorAll('.btn-add-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'), 10);
                addToCart(id);
                animateCartButton(e.currentTarget);
            });
        });

        document.querySelectorAll('.btn-favorite').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'), 10);
                toggleFavorite(id, e.currentTarget);
            });
        });
    }

    // Корзина логика
    function addToCart(id) {
        const product = productsData.find(p => p.id === id);
        if (!product) return;
        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCartState();
    }

    function updateCartState() {
        localStorage.setItem('megaozon_cart', JSON.stringify(cart));
        const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalCount;
    }

    function updateFavoritesState() {
        localStorage.setItem('megaozon_favorites', JSON.stringify(favorites));
        favoritesCount.textContent = favorites.length;
    }

    function renderCartItems() {
        if (cart.length === 0) {
            cartItemsList.innerHTML = '<p style="text-align: center; color: var(--text-muted); padding: 20px;">Корзина пуста</p>';
            cartTotalPrice.textContent = '0 ₽';
            return;
        }

        cartItemsList.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
                </div>
                <div class="cart-item-controls">
                    <button class="decrease-qty" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="increase-qty" data-id="${item.id}">+</button>
                </div>
            </div>
        `).join('');

        const totalSum = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalPrice.textContent = totalSum.toLocaleString() + ' ₽';

        document.querySelectorAll('.decrease-qty').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'), 10);
                changeQuantity(id, -1);
            });
        });

        document.querySelectorAll('.increase-qty').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'), 10);
                changeQuantity(id, 1);
            });
        });
    }

    function changeQuantity(id, delta) {
        const item = cart.find(i => i.id === id);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                cart = cart.filter(i => i.id !== id);
            }
            updateCartState();
            renderCartItems();
        }
    }

    // Избранное логика
    function toggleFavorite(id, btnElement) {
        if (favorites.includes(id)) {
            favorites = favorites.filter(favId => favId !== id);
            if (btnElement) btnElement.classList.remove('active');
        } else {
            favorites.push(id);
            if (btnElement) btnElement.classList.add('active');
        }
        updateFavoritesState();
        // Если модальное окно избранного открыто, обновляем его
        if (favoritesModal.classList.contains('open')) {
            renderFavoritesItems();
        }
    }

    function renderFavoritesItems() {
        const favProducts = productsData.filter(p => favorites.includes(p.id));
        if (favProducts.length === 0) {
            favoritesItemsList.innerHTML = '<p style="text-align: center; color: var(--text-muted); padding: 20px;">В избранном пока ничего нет</p>';
            return;
        }

        favoritesItemsList.innerHTML = favProducts.map(product => `
            <div class="cart-item">
                <img src="${product.image}" alt="${product.title}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${product.title}</div>
                    <div class="cart-item-price">${product.price.toLocaleString()} ₽</div>
                </div>
                <button class="btn btn-primary" style="padding: 6px 12px; font-size: 13px;" data-fav-add="${product.id}">В корзину</button>
            </div>
        `).join('');

        favoritesItemsList.querySelectorAll('[data-fav-add]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-fav-add'), 10);
                addToCart(id);
                animateCartButton(e.currentTarget);
            });
        });
    }

    // Фильтры категорий
    function setCategory(cat) {
        currentCategory = cat;
        filterChips.forEach(chip => {
            if (chip.getAttribute('data-category') === cat) {
                chip.classList.add('active');
            } else {
                chip.classList.remove('active');
            }
        });
        navLinks.forEach(link => {
            if (link.getAttribute('data-cat-link') === cat) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        renderProducts();
    }

    filterChips.forEach(chip => {
        chip.addEventListener('click', (e) => {
            const cat = e.currentTarget.getAttribute('data-category');
            setCategory(cat);
        });
    });

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const cat = e.currentTarget.getAttribute('data-cat-link');
            if (cat) {
                setCategory(cat);
            }
        });
    });

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const cat = e.currentTarget.getAttribute('data-mob-cat');
            if (cat) {
                setCategory(cat);
                mobileMenu.classList.remove('open');
            }
        });
    });

    // Поиск
    function handleSearch() {
        searchQuery = searchInput.value.trim();
        renderProducts();
    }

    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('input', handleSearch);

    // Открытие/закрытие модалок
    cartBtn.addEventListener('click', () => {
        renderCartItems();
        cartModal.classList.add('open');
    });

    closeCartBtn.addEventListener('click', () => {
        cartModal.classList.remove('open');
    });

    favoritesBtn.addEventListener('click', () => {
        renderFavoritesItems();
        favoritesModal.classList.add('open');
    });

    closeFavoritesBtn.addEventListener('click', () => {
        favoritesModal.classList.remove('open');
    });

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        cartModal.classList.remove('open');
        checkoutModal.classList.add('open');
    });

    closeCheckoutBtn.addEventListener('click', () => {
        checkoutModal.classList.remove('open');
    });

    // Мобильное меню
    burgerBtn.addEventListener('click', () => {
        mobileMenu.classList.add('open');
    });

    closeMobileBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
    });

    // Оформление заказа
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Заказ успешно оформлен! Спасибо за покупку в MegaOzon.');
        cart = [];
        updateCartState();
        checkoutModal.classList.remove('open');
        orderForm.reset();
    });

    // Закрытие модалок по клику вне контейнера
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            e.target.classList.remove('open');
        }
    });

    // Инициализация при загрузке
    updateCartState();
    updateFavoritesState();
    renderProducts();
});