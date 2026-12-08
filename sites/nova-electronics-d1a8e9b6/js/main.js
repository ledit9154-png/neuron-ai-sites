document.addEventListener('DOMContentLoaded', () => {
    // Каталог товаров
    const products = [
        {
            id: 1,
            title: 'Nova CyberX Pro',
            category: 'smartphones',
            price: 1299,
            rating: 4.9,
            reviewsCount: 142,
            image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 2,
            title: 'NovaBook Ultra 16',
            category: 'laptops',
            price: 2499,
            rating: 5.0,
            reviewsCount: 98,
            image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 3,
            title: 'SoundNova Pro Max',
            category: 'audio',
            price: 449,
            rating: 4.8,
            reviewsCount: 230,
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 4,
            title: 'NovaWatch CyberGen',
            category: 'accessories',
            price: 349,
            rating: 4.7,
            reviewsCount: 75,
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 5,
            title: 'Nova Horizon X',
            category: 'smartphones',
            price: 999,
            rating: 4.8,
            reviewsCount: 64,
            image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 6,
            title: 'NovaBook Air 14',
            category: 'laptops',
            price: 1699,
            rating: 4.9,
            reviewsCount: 110,
            image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 7,
            title: 'SoundNova Buds 3',
            category: 'audio',
            price: 199,
            rating: 4.6,
            reviewsCount: 312,
            image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=600&auto=format&fit=crop'
        },
        {
            id: 8,
            title: 'Nova PowerHub 140W',
            category: 'accessories',
            price: 119,
            rating: 4.9,
            reviewsCount: 165,
            image: 'https://images.unsplash.com/photo-1609592424104-97d4c42e185a?q=80&w=600&auto=format&fit=crop'
        }
    ];

    let cart = [];
    let wishlist = [];

    // DOM Элементы
    const productGrid = document.getElementById('productGrid');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartToggleBtn = document.getElementById('cartToggleBtn');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartCount = document.getElementById('cartCount');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const wishlistCount = document.getElementById('wishlistCount');
    const wishlistBtn = document.getElementById('wishlistBtn');
    const wishlistModal = document.getElementById('wishlistModal');
    const closeWishlistModalBtn = document.getElementById('closeWishlistModalBtn');
    const wishlistItemsList = document.getElementById('wishlistItemsList');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const orderModal = document.getElementById('orderModal');
    const closeOrderModalBtn = document.getElementById('closeOrderModalBtn');
    const modalOkBtn = document.getElementById('modalOkBtn');
    const orderNumber = document.getElementById('orderNumber');
    const searchInput = document.getElementById('searchInput');
    const mobileSearchInput = document.getElementById('mobileSearchInput');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const toastContainer = document.getElementById('toastContainer');

    // Мобильное меню
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMobileMenuBtn = document.getElementById('closeMobileMenuBtn');

    if (hamburgerBtn && mobileMenu && closeMobileMenuBtn) {
        hamburgerBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            cartOverlay.classList.add('active');
        });

        closeMobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            cartOverlay.classList.remove('active');
        });
    }

    // Toast уведомления
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>${message}</span>`;
        toastContainer.appendChild(toast);
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    // Рендер каталога
    function renderProducts(items) {
        if (!productGrid) return;
        productGrid.innerHTML = '';
        
        if (items.length === 0) {
            productGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--muted); padding: 40px;">Товары не найдены</p>';
            return;
        }

        items.forEach(product => {
            const isWishlisted = wishlist.some(item => item.id === product.id);
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-img-box">
                    <img src="${product.image}" alt="${product.title}" loading="lazy">
                    <button class="wishlist-card-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}" aria-label="В избранное">
                        <i class="fa-${isWishlisted ? 'solid' : 'regular'} fa-heart"></i>
                    </button>
                </div>
                <div class="product-content">
                    <span class="product-category">${getCategoryName(product.category)}</span>
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-rating">
                        <i class="fa-solid fa-star"></i> <strong>${product.rating}</strong> <span>(${product.reviewsCount})</span>
                    </div>
                    <div class="product-footer">
                        <span class="product-price">$${product.price}</span>
                        <button class="add-to-cart-btn" data-id="${product.id}" aria-label="В корзину">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                </div>
            `;
            productGrid.appendChild(card);
        });

        attachCardListeners();
    }

    function getCategoryName(cat) {
        const map = {
            smartphones: 'Смартфоны',
            laptops: 'Ноутбуки',
            audio: 'Аудио',
            accessories: 'Аксессуары'
        };
        return map[cat] || cat;
    }

    // Фильтрация
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            
            if (filter === 'all') {
                renderProducts(products);
            } else {
                const filtered = products.filter(p => p.category === filter);
                renderProducts(filtered);
            }
        });
    });

    // Поиск
    function handleSearch(query) {
        const filtered = products.filter(p => p.title.toLowerCase().includes(query.toLowerCase()));
        renderProducts(filtered);
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => handleSearch(e.target.value));
    }

    if (mobileSearchInput) {
        mobileSearchInput.addEventListener('input', (e) => handleSearch(e.target.value));
    }

    // Обработчики карточек
    function attachCardListeners() {
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                addToCart(id);
            });
        });

        document.querySelectorAll('.wishlist-card-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                toggleWishlist(id, btn);
            });
        });
    }

    // Корзина
    function addToCart(id) {
        const product = products.find(p => p.id === id);
        const existing = cart.find(item => item.id === id);

        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ ...product, qty: 1 });
        }

        updateCartUI();
        showToast(`Товар «${product.title}» добавлен в корзину`);
    }

    function updateCartUI() {
        const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
        cartCount.textContent = totalQty;

        if (cart.length === 0) {
            cartItemsList.innerHTML = '<p style="text-align: center; color: var(--muted); margin-top: 40px;">Корзина пуста</p>';
            cartTotalPrice.textContent = '$0';
            return;
        }

        cartItemsList.innerHTML = '';
        let totalPrice = 0;

        cart.forEach(item => {
            totalPrice += item.price * item.qty;
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">$${item.price}</div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})"><i class="fa-solid fa-trash-can"></i></button>
            `;
            cartItemsList.appendChild(div);
        });

        cartTotalPrice.textContent = `$${totalPrice}`;
    }

    window.changeQty = function(id, delta) {
        const item = cart.find(i => i.id === id);
        if (item) {
            item.qty += delta;
            if (item.qty <= 0) {
                cart = cart.filter(i => i.id !== id);
            }
            updateCartUI();
        }
    };

    window.removeFromCart = function(id) {
        cart = cart.filter(i => i.id !== id);
        updateCartUI();
        showToast('Товар удален из корзины');
    };

    // Избранное
    function toggleWishlist(id, btnElement) {
        const product = products.find(p => p.id === id);
        const index = wishlist.findIndex(item => item.id === id);

        if (index > -1) {
            wishlist.splice(index, 1);
            if (btnElement) {
                btnElement.classList.remove('active');
                btnElement.innerHTML = '<i class="fa-regular fa-heart"></i>';
            }
            showToast('Товар удален из избранного');
        } else {
            wishlist.push(product);
            if (btnElement) {
                btnElement.classList.add('active');
                btnElement.innerHTML = '<i class="fa-solid fa-heart"></i>';
            }
            showToast('Товар добавлен в избранное');
        }
        wishlistCount.textContent = wishlist.length;
        renderWishlistModal();
        renderProducts(products);
    }

    function renderWishlistModal() {
        if (!wishlistItemsList) return;
        if (wishlist.length === 0) {
            wishlistItemsList.innerHTML = '<p style="color: var(--muted); text-align: center; padding: 20px;">Избранное пусто</p>';
            return;
        }
        wishlistItemsList.innerHTML = '';
        wishlist.forEach(item => {
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">$${item.price}</div>
                </div>
                <button class="btn btn-primary" style="padding: 8px 12px; font-size: 12px;" onclick="addToCartFromWishlist(${item.id})">В корзину</button>
                <button class="remove-item" onclick="removeFromWishlist(${item.id})"><i class="fa-solid fa-trash-can"></i></button>
            `;
            wishlistItemsList.appendChild(div);
        });
    }

    window.addToCartFromWishlist = function(id) {
        addToCart(id);
    };

    window.removeFromWishlist = function(id) {
        toggleWishlist(id, null);
    };

    if (wishlistBtn && wishlistModal && closeWishlistModalBtn) {
        wishlistBtn.addEventListener('click', () => {
            renderWishlistModal();
            wishlistModal.classList.add('active');
        });

        closeWishlistModalBtn.addEventListener('click', () => {
            wishlistModal.classList.remove('active');
        });
    }

    // Управление корзиной Drawer
    cartToggleBtn.addEventListener('click', () => {
        cartDrawer.classList.add('active');
        cartOverlay.classList.add('active');
    });

    closeCartBtn.addEventListener('click', () => {
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
        mobileMenu.classList.remove('active');
    });

    cartOverlay.addEventListener('click', () => {
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
        mobileMenu.classList.remove('active');
        wishlistModal.classList.remove('active');
        orderModal.classList.remove('active');
    });

    // Оформление заказа
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Корзина пуста!');
            return;
        }
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
        
        const randomId = '#NV-' + Math.floor(1000 + Math.random() * 9000);
        orderNumber.textContent = randomId;
        orderModal.classList.add('active');
        
        cart = [];
        updateCartUI();
    });

    closeOrderModalBtn.addEventListener('click', () => {
        orderModal.classList.remove('active');
    });

    modalOkBtn.addEventListener('click', () => {
        orderModal.classList.remove('active');
    });

    // Быстрый заказ в Hero
    const heroQuickBuy = document.getElementById('heroQuickBuy');
    if (heroQuickBuy) {
        heroQuickBuy.addEventListener('click', () => {
            addToCart(1);
            cartDrawer.classList.add('active');
            cartOverlay.classList.add('active');
        });
    }

    // Форма подписки
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Спасибо за подписку на секретные релизы!');
            newsletterForm.reset();
        });
    }

    // Инициализация
    renderProducts(products);
    updateCartUI();
});