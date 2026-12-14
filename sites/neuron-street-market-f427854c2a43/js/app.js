const products = [
    {
        id: 1,
        title: "Кибер-худи Neural Overdrive v2",
        brand: "NEURON LABS",
        category: "Apparel",
        price: 12900,
        badge: "DROP #01",
        image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "Беспроводной нейро-интерфейс H-Pods",
        brand: "CYBERDYNE",
        category: "Tech & Gadgets",
        price: 24500,
        badge: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Кроссовки Graviton Gravity-Defier",
        brand: "STREET SUPREME",
        category: "Footwear",
        price: 31200,
        badge: "LIMITED",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 4,
        title: "Тактический рюкзак Mesh Grid 04",
        brand: "NEO TOKYO",
        category: "Accessories",
        price: 15400,
        badge: "NEW",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 5,
        title: "Голографический визор Matrix AR",
        brand: "CYBERDYNE",
        category: "Tech & Gadgets",
        price: 58900,
        badge: "HOT",
        image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 6,
        title: "Бомбер Oversize Carbon Black",
        brand: "NEURON LABS",
        category: "Apparel",
        price: 21000,
        badge: "SALE",
        image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 7,
        title: "Механическая клавиатура CyberDeck TKL",
        brand: "NEO TOKYO",
        category: "Tech & Gadgets",
        price: 16800,
        badge: "POPULAR",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 8,
        title: "Коллекционная фигурка Android-09",
        brand: "STREET SUPREME",
        category: "Collectibles",
        price: 45000,
        badge: "RARE",
        image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop"
    }
];

let state = {
    cart: [],
    wishlist: [],
    category: 'all',
    search: '',
    minPrice: 0,
    maxPrice: 100000,
    brands: ['NEURON LABS', 'CYBERDYNE', 'STREET SUPREME', 'NEO TOKYO'],
    sort: 'default'
};

const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const categoryChips = document.querySelectorAll('.cat-chip');
const minPriceInput = document.getElementById('minPrice');
const maxPriceInput = document.getElementById('maxPrice');
const brandCheckboxes = document.querySelectorAll('.brand-filter');
const sortRadios = document.querySelectorAll('input[name="sort"]');
const resetFiltersBtn = document.getElementById('resetFilters');

const cartToggle = document.getElementById('cartToggle');
const wishlistToggle = document.getElementById('wishlistToggle');
const cartModal = document.getElementById('cartModal');
const wishlistModal = document.getElementById('wishlistModal');
const closeCart = document.getElementById('closeCart');
const closeWishlist = document.getElementById('closeWishlist');
const cartItemsList = document.getElementById('cartItemsList');
const wishlistItemsList = document.getElementById('wishlistItemsList');
const cartCount = document.getElementById('cartCount');
const wishlistCount = document.getElementById('wishlistCount');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');
const toastContainer = document.getElementById('toastContainer');
const exploreBtn = document.getElementById('exploreBtn');
const randomDropBtn = document.getElementById('randomDropBtn');

function initApp() {
    renderProducts();
    setupEventListeners();
}

function setupEventListeners() {
    searchInput.addEventListener('input', (e) => {
        state.search = e.target.value.toLowerCase().trim();
        renderProducts();
    });

    categoryChips.forEach(chip => {
        chip.addEventListener('click', (e) => {
            categoryChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            state.category = chip.getAttribute('data-category');
            renderProducts();
        });
    });

    document.querySelectorAll('[data-cat-link]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const cat = link.getAttribute('data-cat-link');
            state.category = cat;
            categoryChips.forEach(c => {
                if (c.getAttribute('data-category') === cat) c.classList.add('active');
                else c.classList.remove('active');
            });
            renderProducts();
            window.scrollTo({ top: document.querySelector('.categories-section').offsetTop - 50, behavior: 'smooth' });
        });
    });

    minPriceInput.addEventListener('input', (e) => {
        state.minPrice = Number(e.target.value) || 0;
        renderProducts();
    });
    maxPriceInput.addEventListener('input', (e) => {
        state.maxPrice = Number(e.target.value) || 100000;
        renderProducts();
    });

    brandCheckboxes.forEach(cb => {
        cb.addEventListener('change', () => {
            state.brands = Array.from(brandCheckboxes)
                .filter(i => i.checked)
                .map(i => i.value);
            renderProducts();
        });
    });

    sortRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            state.sort = radio.value;
            renderProducts();
        });
    });

    resetFiltersBtn.addEventListener('click', () => {
        state.category = 'all';
        state.search = '';
        state.minPrice = 0;
        state.maxPrice = 100000;
        state.brands = ['NEURON LABS', 'CYBERDYNE', 'STREET SUPREME', 'NEO TOKYO'];
        state.sort = 'default';
        
        searchInput.value = '';
        minPriceInput.value = '0';
        maxPriceInput.value = '100000';
        brandCheckboxes.forEach(cb => cb.checked = true);
        document.querySelector('input[name="sort"][value="default"]').checked = true;
        categoryChips.forEach(c => {
            if (c.getAttribute('data-category') === 'all') c.classList.add('active');
            else c.classList.remove('active');
        });

        renderProducts();
        showToast('Фильтры сброшены', 'fa-rotate-right');
    });

    exploreBtn.addEventListener('click', () => {
        document.querySelector('.categories-section').scrollIntoView({ behavior: 'smooth' });
    });

    randomDropBtn.addEventListener('click', () => {
        const randomProd = products[Math.floor(Math.random() * products.length)];
        addToCart(randomProd.id);
    });

    cartToggle.addEventListener('click', () => {
        cartModal.classList.add('open');
        renderCart();
    });
    closeCart.addEventListener('click', () => cartModal.classList.remove('open'));

    wishlistToggle.addEventListener('click', () => {
        wishlistModal.classList.add('open');
        renderWishlist();
    });
    closeWishlist.addEventListener('click', () => wishlistModal.classList.remove('open'));

    [cartModal, wishlistModal].forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('open');
        });
    });

    checkoutBtn.addEventListener('click', () => {
        if (state.cart.length === 0) {
            showToast('Корзина пуста', 'fa-triangle-exclamation');
            return;
        }
        showToast('Заказ успешно оформлен! Ожидайте трек-номер.', 'fa-circle-check');
        state.cart = [];
        updateCounters();
        renderCart();
        cartModal.classList.remove('open');
    });
}

function getFilteredProducts() {
    return products.filter(p => {
        if (state.category !== 'all' && p.category !== state.category) return false;
        if (state.search && !p.title.toLowerCase().includes(state.search) && !p.brand.toLowerCase().includes(state.search)) return false;
        if (p.price < state.minPrice || p.price > state.maxPrice) return false;
        if (!state.brands.includes(p.brand)) return false;

        return true;
    }).sort((a, b) => {
        if (state.sort === 'price-asc') return a.price - b.price;
        if (state.sort === 'price-desc') return b.price - a.price;
        return 0;
    });
}

function renderProducts() {
    const filtered = getFilteredProducts();

    if (filtered.length === 0) {
        productGrid.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-box-open"></i>
                <h3>Товары не найдены</h3>
                <p>Попробуйте изменить параметры поиска или фильтрации.</p>
                <button class="btn-primary" onclick="document.getElementById('resetFilters').click()">Сбросить фильтры</button>
            </div>
        `;
        return;
    }

    productGrid.innerHTML = filtered.map(product => {
        const isFav = state.wishlist.some(item => item.id === product.id);
        return `
            <div class="product-card">
                <div class="product-badge">${product.badge}</div>
                <button class="product-fav-btn ${isFav ? 'active' : ''}" onclick="toggleWishlist(${product.id})" title="В избранное">
                    <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                </button>
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.title}">
                </div>
                <div class="product-info">
                    <div class="product-meta">
                        <span class="product-category">${product.brand}</span>
                        <h3 class="product-title">${product.title}</h3>
                    </div>
                    <div class="product-footer">
                        <div class="product-price">${product.price.toLocaleString('ru-RU')} ₽</div>
                        <button class="quick-add-btn" onclick="addToCart(${product.id})" title="Быстрое добавление в корзину">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    gsap.from('.product-card', {
        opacity: 0,
        y: 20,
        duration: 0.4,
        stagger: 0.05,
        ease: 'power1.out'
    });
}

window.addToCart = function(id) {
    const product = products.find(p => p.id === id);
    const existing = state.cart.find(item => item.id === id);

    if (existing) {
        existing.qty += 1;
    } else {
        state.cart.push({ ...product, qty: 1 });
    }

    updateCounters();
    renderCart();
    showToast(`Товар добавлен в корзину: ${product.title}`, 'fa-bag-shopping');
}

window.updateCartQty = function(id, delta) {
    const item = state.cart.find(i => i.id === id);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        state.cart = state.cart.filter(i => i.id !== id);
    }

    updateCounters();
    renderCart();
}

window.removeFromCart = function(id) {
    state.cart = state.cart.filter(i => i.id !== id);
    updateCounters();
    renderCart();
}

function renderCart() {
    if (state.cart.length === 0) {
        cartItemsList.innerHTML = `
            <div style="text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
                <i class="fa-solid fa-bag-shopping" style="font-size: 2.5rem; margin-bottom: 1rem;"></i>
                <p>Ваша корзина пуста</p>
            </div>
        `;
        cartTotalPrice.textContent = '0 ₽';
        return;
    }

    let total = 0;
    cartItemsList.innerHTML = state.cart.map(item => {
        total += item.price * item.qty;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${(item.price * item.qty).toLocaleString('ru-RU')} ₽</div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Удалить">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `;
    }).join('');

    cartTotalPrice.textContent = total.toLocaleString('ru-RU') + ' ₽';
}

window.toggleWishlist = function(id) {
    const product = products.find(p => p.id === id);
    const index = state.wishlist.findIndex(item => item.id === id);

    if (index > -1) {
        state.wishlist.splice(index, 1);
        showToast(`Товар удален из избранного`, 'fa-heart');
    } else {
        state.wishlist.push(product);
        showToast(`Товар добавлен в избранное`, 'fa-heart');
    }

    updateCounters();
    renderProducts();
    if (wishlistModal.classList.contains('open')) {
        renderWishlist();
    }
}

function renderWishlist() {
    if (state.wishlist.length === 0) {
        wishlistItemsList.innerHTML = `
            <div style="text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
                <i class="fa-regular fa-heart" style="font-size: 2.5rem; margin-bottom: 1rem;"></i>
                <p>Список избранного пуст</p>
            </div>
        `;
        return;
    }

    wishlistItemsList.innerHTML = state.wishlist.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${item.price.toLocaleString('ru-RU')} ₽</div>
            </div>
            <button class="quick-add-btn" onclick="addToCart(${item.id}); toggleWishlist(${item.id});" title="В корзину">
                <i class="fa-solid fa-plus"></i>
            </button>
            <button class="cart-item-remove" onclick="toggleWishlist(${item.id})" title="Удалить">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        </div>
    `).join('');
}

function updateCounters() {
    const totalCartItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalCartItems;
    cartCount.style.display = totalCartItems > 0 ? 'flex' : 'none';

    wishlistCount.textContent = state.wishlist.length;
    wishlistCount.style.display = state.wishlist.length > 0 ? 'flex' : 'none';
}

function showToast(message, iconClass) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <i class="fa-solid ${iconClass}"></i>
        <span>${message}</span>
    `;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        gsap.to(toast, {
            opacity: 0,
            x: 50,
            duration: 0.3,
            onComplete: () => toast.remove()
        });
    }, 3000);
}

window.addEventListener('DOMContentLoaded', initApp);