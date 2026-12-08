const products = [
    {
        id: 1,
        title: "Смартфон NEURON 15 Pro Max 512GB",
        category: "smartphones",
        price: 94990,
        oldPrice: 104990,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80",
        tag: "Хит",
        type: "hit"
    },
    {
        id: 2,
        title: "Игровой ноутбук NEURON Apex 16\" (RTX 4080)",
        category: "laptops",
        price: 159990,
        oldPrice: 179990,
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=500&q=80",
        tag: "Новинка",
        type: "new"
    },
    {
        id: 3,
        title: "Беспроводные наушники NEURON SoundX",
        category: "audio",
        price: 26990,
        oldPrice: 31990,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80",
        tag: "Скидка",
        type: "sale"
    },
    {
        id: 4,
        title: "Умные часы NEURON Chrono Ultra",
        category: "smart",
        price: 19990,
        oldPrice: 23990,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
        tag: "Хит",
        type: "hit"
    },
    {
        id: 5,
        title: "Ультрабук NEURON Slim 14\"",
        category: "laptops",
        price: 84990,
        oldPrice: 94990,
        image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=500&q=80",
        tag: "Новинка",
        type: "new"
    },
    {
        id: 6,
        title: "Смартфон NEURON 15 128GB",
        category: "smartphones",
        price: 69990,
        oldPrice: 77990,
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=500&q=80",
        tag: "Скидка",
        type: "sale"
    },
    {
        id: 7,
        title: "Портативная колонка NEURON BassPro",
        category: "audio",
        price: 14990,
        oldPrice: 16990,
        image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=500&q=80",
        tag: "Хит",
        type: "hit"
    },
    {
        id: 8,
        title: "Хаб умного дома NEURON Hub v4",
        category: "smart",
        price: 9990,
        oldPrice: 11990,
        image: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&w=500&q=80",
        tag: "Новинка",
        type: "new"
    }
];

let cart = JSON.parse(localStorage.getItem('neuron_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('neuron_wishlist')) || [];

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    updateCounters();
    initEventListeners();
    initCountdown();
});

function renderProducts(items) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    
    if (items.length === 0) {
        grid.innerHTML = '<p class="empty-cart" style="grid-column: 1/-1;">Товары не найдены</p>';
        return;
    }

    grid.innerHTML = items.map(product => {
        const isWishlisted = wishlist.some(item => item.id === product.id);
        return `
            <div class="product-card">
                <span class="product-badge ${product.type === 'sale' ? 'sale' : ''}">${product.tag}</span>
                <button class="product-wishlist ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})" aria-label="Избранное">
                    <i class="fa-${isWishlisted ? 'solid' : 'regular'} fa-heart"></i>
                </button>
                <div class="product-img-wrapper">
                    <img src="${product.image}" alt="${product.title}" class="product-img">
                </div>
                <div class="product-category">${getCategoryName(product.category)}</div>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-footer">
                    <div class="product-price">
                        ${product.price.toLocaleString()} ₽
                        <span>${product.oldPrice ? product.oldPrice.toLocaleString() + ' ₽' : ''}</span>
                    </div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})" aria-label="Добавить в корзину">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function getCategoryName(cat) {
    const map = {
        'smartphones': 'Смартфоны',
        'laptops': 'Ноутбуки',
        'audio': 'Аудио',
        'smart': 'Умный дом'
    };
    return map[cat] || cat;
}

function filterByCategory(cat) {
    const filtered = products.filter(p => p.category === cat);
    renderProducts(filtered);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
}

function initEventListeners() {
    // Mobile menu
    const menuToggle = document.getElementById('menuToggle');
    const closeMenu = document.getElementById('closeMenu');
    const mobileMenu = document.getElementById('mobileMenu');

    menuToggle?.addEventListener('click', () => mobileMenu.classList.add('open'));
    closeMenu?.addEventListener('click', () => mobileMenu.classList.remove('open'));

    document.querySelectorAll('.mob-link').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });

    // Cart modal
    const cartBtn = document.getElementById('cartBtn');
    const mobileCartTrigger = document.getElementById('mobileCartTrigger');
    const cartModal = document.getElementById('cartModal');
    const closeCart = document.getElementById('closeCart');

    const openCartModal = () => {
        renderCartItems();
        cartModal.classList.add('open');
    };

    cartBtn?.addEventListener('click', openCartModal);
    mobileCartTrigger?.addEventListener('click', openCartModal);
    closeCart?.addEventListener('click', () => cartModal.classList.remove('open'));

    cartModal?.addEventListener('click', (e) => {
        if (e.target === cartModal) cartModal.classList.remove('open');
    });

    // Wishlist modal
    const wishlistBtn = document.getElementById('wishlistBtn');
    const mobileWishlistTrigger = document.getElementById('mobileWishlistTrigger');
    const wishlistModal = document.getElementById('wishlistModal');
    const closeWishlist = document.getElementById('closeWishlist');

    const openWishlistModal = () => {
        renderWishlistItems();
        wishlistModal.classList.add('open');
    };

    wishlistBtn?.addEventListener('click', openWishlistModal);
    mobileWishlistTrigger?.addEventListener('click', openWishlistModal);
    closeWishlist?.addEventListener('click', () => wishlistModal.classList.remove('open'));

    wishlistModal?.addEventListener('click', (e) => {
        if (e.target === wishlistModal) wishlistModal.classList.remove('open');
    });

    // Tabs filter
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            if (filter === 'all') {
                renderProducts(products);
            } else {
                renderProducts(products.filter(p => p.type === filter));
            }
        });
    });

    // Category cards click filter
    document.querySelectorAll('.cat-card').forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.getAttribute('data-category');
            filterByCategory(cat);
        });
    });

    // Search inputs (desktop & mobile)
    const searchInput = document.getElementById('searchInput');
    const mobileSearchInput = document.getElementById('mobileSearchInput');

    const handleSearch = (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = products.filter(p => p.title.toLowerCase().includes(query));
        renderProducts(filtered);
        const catalogEl = document.getElementById('catalog');
        if (query && catalogEl) {
            catalogEl.scrollIntoView({ behavior: 'smooth' });
        }
    };

    searchInput?.addEventListener('input', handleSearch);
    mobileSearchInput?.addEventListener('input', handleSearch);

    // Newsletter
    const newsletterForm = document.getElementById('newsletterForm');
    newsletterForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Вы успешно подписались на рассылку!');
        newsletterForm.reset();
    });

    // Checkout
    const checkoutBtn = document.getElementById('checkoutBtn');
    checkoutBtn?.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Корзина пуста');
            return;
        }
        showToast('Заказ успешно оформлен! Спасибо за покупку.');
        cart = [];
        saveCart();
        updateCounters();
        cartModal.classList.remove('open');
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCounters();
    showToast('Товар добавлен в корзину');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCounters();
    renderCartItems();
}

function changeQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCounters();
        renderCartItems();
    }
}

function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const index = wishlist.findIndex(item => item.id === productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast('Товар удален из избранного');
    } else {
        wishlist.push(product);
        showToast('Товар добавлен в избранное');
    }

    localStorage.setItem('neuron_wishlist', JSON.stringify(wishlist));
    updateCounters();
    renderProducts(products);
    renderWishlistItems();
}

function saveCart() {
    localStorage.setItem('neuron_cart', JSON.stringify(cart));
}

function updateCounters() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    const cartCount = document.getElementById('cartCount');
    const mobileCartCount = document.getElementById('mobileCartCount');
    const wishlistCount = document.getElementById('wishlistCount');
    const mobileWishlistCount = document.getElementById('mobileWishlistCount');

    if (cartCount) cartCount.textContent = totalCount;
    if (mobileCartCount) mobileCartCount.textContent = totalCount;
    if (wishlistCount) wishlistCount.textContent = wishlist.length;
    if (mobileWishlistCount) mobileWishlistCount.textContent = wishlist.length;
}

function renderCartItems() {
    const list = document.getElementById('cartItemsList');
    const totalPriceEl = document.getElementById('cartTotalPrice');
    if (!list) return;

    if (cart.length === 0) {
        list.innerHTML = '<div class="empty-cart">Ваша корзина пуста</div>';
        if (totalPriceEl) totalPriceEl.textContent = '0 ₽';
        return;
    }

    let totalSum = 0;

    list.innerHTML = cart.map(item => {
        totalSum += item.price * item.quantity;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
                </div>
                <div class="cart-item-controls">
                    <button onclick="changeQuantity(${item.id}, -1)" aria-label="Уменьшить">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)" aria-label="Увеличить">+</button>
                </div>
                <i class="fa-solid fa-trash cart-item-remove" onclick="removeFromCart(${item.id})"></i>
            </div>
        `;
    }).join('');

    if (totalPriceEl) totalPriceEl.textContent = totalSum.toLocaleString() + ' ₽';
}

function renderWishlistItems() {
    const list = document.getElementById('wishlistItemsList');
    if (!list) return;

    if (wishlist.length === 0) {
        list.innerHTML = '<div class="empty-cart">Список избранного пуст</div>';
        return;
    }

    list.innerHTML = wishlist.map(item => {
        return `
            <div class="wishlist-item">
                <img src="${item.image}" alt="${item.title}">
                <div class="wishlist-item-info">
                    <div class="wishlist-item-title">${item.title}</div>
                    <div class="wishlist-item-price">${item.price.toLocaleString()} ₽</div>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${item.id}); toggleWishlist(${item.id});" title="В корзину">
                    <i class="fa-solid fa-plus"></i>
                </button>
                <i class="fa-solid fa-trash wishlist-item-remove" onclick="toggleWishlist(${item.id})"></i>
            </div>
        `;
    }).join('');
}

function showToast(message) {
    const toast = document.getElementById('toastNotification');
    const toastMessage = document.getElementById('toastMessage');
    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function initCountdown() {
    let time = 3 * 24 * 3600 + 18 * 3600 + 24 * 60 + 45;
    
    setInterval(() => {
        if (time <= 0) return;
        time--;

        const days = Math.floor(time / (3600 * 24));
        const hours = Math.floor((time % (3600 * 24)) / 3600);
        const minutes = Math.floor((time % 3600) / 60);
        const seconds = time % 60;

        const dEl = document.getElementById('days');
        const hEl = document.getElementById('hours');
        const mEl = document.getElementById('minutes');
        const sEl = document.getElementById('seconds');

        if (dEl) dEl.textContent = String(days).padStart(2, '0');
        if (hEl) hEl.textContent = String(hours).padStart(2, '0');
        if (mEl) mEl.textContent = String(minutes).padStart(2, '0');
        if (sEl) sEl.textContent = String(seconds).padStart(2, '0');
    }, 1000);
}
