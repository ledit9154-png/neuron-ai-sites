const products = [
    {
        id: 1,
        name: "Nike Air Force 1 Low 'Off-White'",
        category: "sneakers",
        price: 28900,
        oldPrice: 34900,
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80",
        tag: "Limited",
        sizes: ["US 8", "US 9", "US 10", "US 11"]
    },
    {
        id: 2,
        name: "Stüssy Basic Logo Hooded Sweatshirt",
        category: "clothing",
        price: 14500,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
        tag: "Bestseller",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 3,
        name: "Arc'teryx Beta LT Waterproof Jacket",
        category: "clothing",
        price: 42000,
        oldPrice: 48000,
        image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80",
        tag: "Techwear",
        sizes: ["M", "L", "XL"]
    },
    {
        id: 4,
        name: "Jordan 1 Retro High OG 'Chicago'",
        category: "sneakers",
        price: 35000,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=800&q=80",
        tag: "Icon",
        sizes: ["US 8.5", "US 9.5", "US 10.5"]
    },
    {
        id: 5,
        name: "Supreme Waterproof Backpack Black",
        category: "accessories",
        price: 18900,
        oldPrice: 22000,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
        tag: "Drop",
        sizes: ["One Size"]
    },
    {
        id: 6,
        name: "Carhartt WIP Nimbus Pullover Jacket",
        category: "clothing",
        price: 19500,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80",
        tag: "New",
        sizes: ["S", "M", "L"]
    },
    {
        id: 7,
        name: "New Balance 550 Aimé Leon Dore",
        category: "sneakers",
        price: 21500,
        oldPrice: 25000,
        image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=800&q=80",
        tag: "Collab",
        sizes: ["US 8", "US 9", "US 10"]
    },
    {
        id: 8,
        name: "Off-White Industrial Belt Yellow",
        category: "accessories",
        price: 11200,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80",
        tag: "Classic",
        sizes: ["One Size"]
    },
    {
        id: 9,
        name: "Salomon XT-6 Advanced Racing",
        category: "sneakers",
        price: 22900,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
        tag: "Trend",
        sizes: ["US 8.5", "US 9.5", "US 11"]
    },
    {
        id: 10,
        name: "Palace Skateboards Tri-Smudge Tee",
        category: "clothing",
        price: 8900,
        oldPrice: 10500,
        image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
        tag: "Sale",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 11,
        name: "Oakley Factory Team Flesh Sandal",
        category: "sneakers",
        price: 24000,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
        tag: "Avant-Garde",
        sizes: ["US 9", "US 10"]
    },
    {
        id: 12,
        name: "Eastpak x Raf Simons Crossbody Bag",
        category: "accessories",
        price: 13400,
        oldPrice: 16000,
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
        tag: "Limited",
        sizes: ["One Size"]
    }
];

let cart = JSON.parse(localStorage.getItem('street_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('street_wishlist')) || [];
let currentCategory = 'all';
let currentSearchQuery = '';
let currentSort = 'default';

const productsGrid = document.getElementById('products-grid');
const emptyState = document.getElementById('empty-state');
const cartBadge = document.getElementById('cart-badge');
const cartCountBadge = document.getElementById('cart-count-badge');
const wishlistBadge = document.getElementById('wishlist-badge');
const cartItemsContainer = document.getElementById('cart-items-container');
const wishlistItemsContainer = document.getElementById('wishlist-items-container');
const cartTotalPrice = document.getElementById('cart-total-price');

const cartDrawer = document.getElementById('cart-drawer');
const wishlistDrawer = document.getElementById('wishlist-drawer');
const mobileMenu = document.getElementById('mobile-menu');
const searchDropdown = document.getElementById('search-dropdown');

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCounters();
    setupEventListeners();
});

function setupEventListeners() {
    document.getElementById('cart-btn').addEventListener('click', () => {
        renderCartItems();
        cartDrawer.classList.remove('hidden');
    });
    document.getElementById('cart-close').addEventListener('click', () => cartDrawer.classList.add('hidden'));
    cartDrawer.addEventListener('click', (e) => {
        if (e.target === cartDrawer) cartDrawer.classList.add('hidden');
    });

    document.getElementById('wishlist-btn').addEventListener('click', () => {
        renderWishlistItems();
        wishlistDrawer.classList.remove('hidden');
    });
    document.getElementById('wishlist-close').addEventListener('click', () => wishlistDrawer.classList.add('hidden'));
    wishlistDrawer.addEventListener('click', (e) => {
        if (e.target === wishlistDrawer) wishlistDrawer.classList.add('hidden');
    });

    document.getElementById('mobile-menu-toggle').addEventListener('click', () => mobileMenu.classList.remove('hidden'));
    document.getElementById('mobile-menu-close').addEventListener('click', () => mobileMenu.classList.add('hidden'));
    mobileMenu.addEventListener('click', (e) => {
        if (e.target === mobileMenu) mobileMenu.classList.add('hidden');
    });
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });

    const searchToggle = document.getElementById('search-toggle');
    const searchInput = document.getElementById('live-search-input');
    searchToggle.addEventListener('click', () => {
        searchDropdown.classList.toggle('hidden');
        if(!searchDropdown.classList.contains('hidden')) searchInput.focus();
    });
    document.getElementById('search-close').addEventListener('click', () => searchDropdown.classList.add('hidden'));

    searchInput.addEventListener('input', (e) => {
        currentSearchQuery = e.target.value.toLowerCase().trim();
        renderProducts();
    });

    document.querySelectorAll('.cat-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            document.querySelectorAll('.cat-tab').forEach(t => {
                t.classList.remove('bg-primary', 'text-white');
                t.classList.add('text-bodytext');
            });
            e.target.classList.add('bg-primary', 'text-white');
            e.target.classList.remove('text-bodytext');
            currentCategory = e.target.getAttribute('data-category');
            renderProducts();
        });
    });

    document.getElementById('sort-select').addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });
}

function renderProducts() {
    let filtered = products.filter(p => {
        const matchesCategory = currentCategory === 'all' || p.category === currentCategory;
        const matchesSearch = p.name.toLowerCase().includes(currentSearchQuery);
        return matchesCategory && matchesSearch;
    });

    if (currentSort === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (filtered.length === 0) {
        productsGrid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');
    productsGrid.innerHTML = filtered.map(p => {
        const isWishlisted = wishlist.some(item => item.id === p.id);
        return `
            <div class="product-card bg-surface border border-surface-alt p-4 flex flex-col justify-between group">
                <div class="relative overflow-hidden rounded-xl bg-bg aspect-square mb-4">
                    <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500">
                    <span class="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-primary text-white text-[10px] font-bold uppercase tracking-wider">${p.tag}</span>
                    
                    <button onclick="toggleWishlist(${p.id})" aria-label="В избранное" class="absolute top-3 right-3 w-9 h-9 rounded-xl bg-surface/90 backdrop-blur-sm flex items-center justify-center text-bodytext hover:text-accent transition-colors shadow-sm">
                        <svg class="w-5 h-5 ${isWishlisted ? 'fill-accent text-accent' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                    </button>
                </div>
                <div>
                    <p class="text-xs text-muted uppercase tracking-wider">${getCategoryName(p.category)}</p>
                    <h3 class="font-syne font-bold text-base text-primary mt-1 line-clamp-1">${p.name}</h3>
                    
                    <div class="flex items-center gap-2 mt-2">
                        <span class="font-syne font-extrabold text-lg text-primary">${p.price.toLocaleString()} ₽</span>
                        ${p.oldPrice ? `<span class="text-xs text-muted line-through">${p.oldPrice.toLocaleString()} ₽</span>` : ''}
                    </div>
                </div>

                <div class="mt-4 pt-3 border-t border-surface-alt flex items-center gap-2">
                    <label for="size-${p.id}" class="sr-only">Размер</label>
                    <select id="size-${p.id}" aria-label="Размер" class="bg-bg border border-surface-alt text-xs font-medium rounded-lg px-2 py-2 focus:outline-none">
                        ${p.sizes.map(s => `<option value="${s}">${s}</option>`).join('')}
                    </select>
                    <button onclick="addToCart(${p.id})" class="flex-1 py-2.5 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-accent transition-colors shadow-sm">
                        В корзину
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function getCategoryName(cat) {
    const map = { sneakers: 'Кроссовки', clothing: 'Одежда', accessories: 'Аксессуары' };
    return map[cat] || cat;
}

function resetFilters() {
    currentCategory = 'all';
    currentSearchQuery = '';
    document.getElementById('live-search-input').value = '';
    document.querySelectorAll('.cat-tab').forEach((t, i) => {
        if(i === 0) {
            t.classList.add('bg-primary', 'text-white');
            t.classList.remove('text-bodytext');
        } else {
            t.classList.remove('bg-primary', 'text-white');
            t.classList.add('text-bodytext');
        }
    });
    renderProducts();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const sizeSelect = document.getElementById(`size-${productId}`);
    const selectedSize = sizeSelect ? sizeSelect.value : product.sizes[0];

    const existingIndex = cart.findIndex(item => item.id === productId && item.size === selectedSize);
    if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({ ...product, size: selectedSize, quantity: 1 });
    }

    saveAndRefreshCart();
    showToast(`Товар добавлен в корзину (${selectedSize})`);
}

function updateCartQuantity(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    saveAndRefreshCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveAndRefreshCart();
}

function saveAndRefreshCart() {
    localStorage.setItem('street_cart', JSON.stringify(cart));
    updateCounters();
    renderCartItems();
}

function renderCartItems() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="text-center py-16">
                <p class="text-4xl mb-3">🛒</p>
                <p class="font-syne font-bold text-primary">Корзина пуста</p>
                <p class="text-xs text-muted mt-1">Добавьте товар из каталога</p>
            </div>
        `;
        cartTotalPrice.textContent = '0 ₽';
        return;
    }

    let total = 0;
    cartItemsContainer.innerHTML = cart.map((item, index) => {
        total += item.price * item.quantity;
        return `
            <div class="flex items-center gap-4 p-3 bg-bg rounded-xl border border-surface-alt">
                <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-lg object-cover">
                <div class="flex-1 min-w-0">
                    <h4 class="font-syne font-bold text-sm text-primary truncate">${item.name}</h4>
                    <p class="text-xs text-muted mt-0.5">Размер: ${item.size}</p>
                    <p class="font-syne font-extrabold text-sm text-primary mt-1">${(item.price * item.quantity).toLocaleString()} ₽</p>
                </div>
                <div class="flex items-center gap-2">
                    <button onclick="updateCartQuantity(${index}, -1)" aria-label="Уменьшить количество" class="w-7 h-7 rounded-lg bg-surface border border-surface-alt text-xs font-bold">-</button>
                    <span class="text-xs font-bold w-4 text-center">${item.quantity}</span>
                    <button onclick="updateCartQuantity(${index}, 1)" aria-label="Увеличить количество" class="w-7 h-7 rounded-lg bg-surface border border-surface-alt text-xs font-bold">+</button>
                </div>
                <button onclick="removeFromCart(${index})" aria-label="Удалить товар" class="text-muted hover:text-accent p-1">✕</button>
            </div>
        `;
    }).join('');

    cartTotalPrice.textContent = total.toLocaleString() + ' ₽';
}

function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    const index = wishlist.findIndex(item => item.id === productId);

    if (index > -1) {
        wishlist.splice(index, 1);
        showToast('Товар удален из избранного');
    } else {
        wishlist.push(product);
        showToast('Товар добавлен в избранное');
    }

    localStorage.setItem('street_wishlist', JSON.stringify(wishlist));
    updateCounters();
    renderProducts();
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    localStorage.setItem('street_wishlist', JSON.stringify(wishlist));
    updateCounters();
    renderProducts();
    renderWishlistItems();
}

function renderWishlistItems() {
    if (wishlist.length === 0) {
        wishlistItemsContainer.innerHTML = `
            <div class="text-center py-16">
                <p class="text-4xl mb-3">🤍</p>
                <p class="font-syne font-bold text-primary">Список избранного пуст</p>
            </div>
        `;
        return;
    }

    wishlistItemsContainer.innerHTML = wishlist.map(item => `
        <div class="flex items-center gap-4 p-3 bg-bg rounded-xl border border-surface-alt">
            <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-lg object-cover">
            <div class="flex-1 min-w-0">
                <h4 class="font-syne font-bold text-sm text-primary truncate">${item.name}</h4>
                <p class="font-syne font-extrabold text-sm text-primary mt-1">${item.price.toLocaleString()} ₽</p>
            </div>
            <button onclick="removeFromWishlist(${item.id})" aria-label="Удалить из избранного" class="text-muted hover:text-accent p-1">✕</button>
        </div>
    `).join('');
}

function updateCounters() {
    const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalCartItems;
    cartCountBadge.textContent = totalCartItems;

    if (wishlist.length > 0) {
        wishlistBadge.textContent = wishlist.length;
        wishlistBadge.classList.remove('hidden');
    } else {
        wishlistBadge.classList.add('hidden');
    }
}

function checkout() {
    if (cart.length === 0) return;
    alert('Заказ успешно оформлен! Спасибо за покупку в STREET MARKET. Менеджер свяжется с вами для подтверждения.');
    cart = [];
    saveAndRefreshCart();
    cartDrawer.classList.add('hidden');
}

function quickAddHero() {
    addToCart(1);
    cartDrawer.classList.remove('hidden');
    renderCartItems();
}

function handleDropSubscribe(e) {
    e.preventDefault();
    alert('Вы успешно подписаны на закрытый дроп! Ранний доступ придет на указанный email.');
    e.target.reset();
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-6 right-6 z-50 bg-primary text-white text-xs font-bold px-4 py-3 rounded-xl shadow-2xl transition-all duration-300 transform translate-y-10 opacity-0';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.remove('translate-y-10', 'opacity-0');
    }, 50);

    setTimeout(() => {
        toast.classList.add('translate-y-10', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

setInterval(() => {
    const timerEl = document.getElementById('countdown-timer');
    if (!timerEl) return;
    timerEl.textContent = "02 : 14 : 42 : 05";
}, 1000);