const products = [
    {
        id: 1,
        title: "CyberPhone X1 Ultra",
        category: "smartphones",
        price: 89990,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
        tag: "Флагман",
        description: "Флагманский киберсмартфон с голографическим дисплеем, процессором квантового типа и 108-мегапиксельной камерой ночного видения."
    },
    {
        id: 2,
        title: "NEO-Audio Quantum Pro",
        category: "audio",
        price: 24990,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
        tag: "Хит продаж",
        description: "Премиальные наушники с активным шумоподавлением и пространственным звучанием до 48 часов без подзарядки."
    },
    {
        id: 3,
        title: "Matrix RGB Mechanical Keyboard",
        category: "gaming",
        price: 12990,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80",
        tag: "Топовый гейминг",
        description: "Механическая клавиатура с кастомизируемой RGB-подсветкой, оптическими свитчами и авиационным алюминиевым корпусом."
    },
    {
        id: 4,
        title: "NeonMatrix Smart Hub",
        category: "smart-home",
        price: 14500,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&w=600&q=80",
        tag: "Скидка",
        description: "Центральный хаб управления умным домом с голосовым ассистентом на базе нейросети и поддержкой всех протоколов связи."
    },
    {
        id: 5,
        title: "Cyberpunk Gaming Mouse V2",
        category: "gaming",
        price: 6490,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=600&q=80",
        tag: "16000 DPI",
        description: "Ультралегкая игровая мышь с сенсором 16000 DPI, карбоновыми микропереключателями и футуристическим дизайном."
    },
    {
        id: 6,
        title: "Neural Bass TWS Earbuds",
        category: "audio",
        price: 9990,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
        tag: "Hi-Res",
        description: "Беспроводные TWS наушники с глубоким басом, поддержкой Hi-Res аудио и защитой от влаги по стандарту IPX7."
    },
    {
        id: 7,
        title: "Quantum Smartphone Pro 5G",
        category: "smartphones",
        price: 74990,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80",
        tag: "Новинка",
        description: "Мощный 5G смартфон для геймеров и создателей контента с поддержкой быстрой зарядки 120W."
    },
    {
        id: 8,
        title: "Holographic Projector Lamp",
        category: "smart-home",
        price: 19990,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1507646897598-3f19e4832454?auto=format&fit=crop&w=600&q=80",
        tag: "Эксклюзив",
        description: "Стильный голографический проектор для создания атмосферы киберпанка в вашей комнате."
    }
];

const categoriesData = [
    { id: "smartphones", name: "Смартфоны", icon: "📱" },
    { id: "audio", name: "Аудиосистемы", icon: "🎧" },
    { id: "gaming", name: "Гейминг", icon: "🎮" },
    { id: "smart-home", name: "Умный дом", icon: "🏠" }
];

let cart = [];
let currentCategory = 'all';
let searchQuery = '';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const categoriesGrid = document.getElementById('categoriesGrid');
const filterChips = document.querySelectorAll('.filter-chip');
const searchInput = document.getElementById('searchInput');
const noResults = document.getElementById('noResults');
const cartBtn = document.getElementById('cartBtn');
const cartClose = document.getElementById('cartClose');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsContainer = document.getElementById('cartItems');
const cartBadge = document.getElementById('cartBadge');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');
const burgerBtn = document.getElementById('burgerBtn');
const nav = document.querySelector('.nav');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const checkoutModal = document.getElementById('checkoutModal');
const modalClose = document.getElementById('modalClose');
const checkoutForm = document.getElementById('checkoutForm');
const newsletterForm = document.getElementById('newsletterForm');
const newsletterBtn = document.getElementById('newsletterBtn');
const modalSubmitBtn = document.getElementById('modalSubmitBtn');

// Product Modal Elements
const productModal = document.getElementById('productModal');
const productModalClose = document.getElementById('productModalClose');
const productModalGrid = document.getElementById('productModalGrid');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderProducts(products);
    setupEventListeners();
});

// Render Categories
function renderCategories() {
    if (!categoriesGrid) return;
    categoriesGrid.innerHTML = categoriesData.map(cat => `
        <div class="category-card" data-category="${cat.id}" tabindex="0" role="button" aria-label="Категория ${cat.name}">
            <div class="category-icon" aria-hidden="true">${cat.icon}</div>
            <div class="category-name">${cat.name}</div>
        </div>
    `).join('');

    document.querySelectorAll('.category-card').forEach(card => {
        const handleSelect = () => {
            const catId = card.dataset.category;
            currentCategory = catId;
            filterChips.forEach(chip => {
                chip.classList.toggle('active', chip.dataset.category === catId);
            });
            filterAndRenderProducts();
            document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        };

        card.addEventListener('click', handleSelect);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleSelect();
            }
        });
    });
}

// Render Products
function renderProducts(items) {
    if (!productsGrid) return;
    
    if (items.length === 0) {
        productsGrid.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }

    productsGrid.style.display = 'grid';
    noResults.style.display = 'none';

    productsGrid.innerHTML = items.map(product => `
        <div class="product-card">
            <div class="product-img-wrapper" data-id="${product.id}">
                <span class="product-tag">${product.tag}</span>
                <img src="${product.image}" alt="${product.title}" class="product-img" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${getCategoryName(product.category)}</span>
                <h3 class="product-title" data-id="${product.id}">${product.title}</h3>
                <div class="product-rating" aria-label="Рейтинг ${product.rating} из 5">★ ${product.rating}</div>
                <div class="product-footer">
                    <span class="product-price">${product.price.toLocaleString()} ₽</span>
                    <button class="add-to-cart-btn" data-id="${product.id}" aria-label="Добавить ${product.title} в корзину">
                        <span aria-hidden="true">+</span>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Bind add to cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            addToCart(id);
        });
    });

    // Bind product detail view clicks
    document.querySelectorAll('.product-img-wrapper, .product-title').forEach(el => {
        el.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            openProductModal(id);
        });
    });
}

function getCategoryName(catId) {
    const cat = categoriesData.find(c => c.id === catId);
    return cat ? cat.name : 'Гаджет';
}

// Filter & Search Logic
function filterAndRenderProducts() {
    let filtered = products;

    if (currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === currentCategory);
    }

    if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(p => p.title.toLowerCase().includes(query));
    }

    renderProducts(filtered);
}

// Event Listeners setup
function setupEventListeners() {
    // Filter chips
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentCategory = chip.dataset.category;
            filterAndRenderProducts();
        });
    });

    // Search input
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            filterAndRenderProducts();
        });
    }

    // Cart open / close
    if (cartBtn) cartBtn.addEventListener('click', openCart);
    if (cartClose) cartClose.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

    // Product Modal close
    if (productModalClose) {
        productModalClose.addEventListener('click', closeProductModal);
    }

    if (productModal) {
        productModal.addEventListener('click', (e) => {
            if (e.target === productModal) {
                closeProductModal();
            }
        });
    }

    // Escape key closes modals/drawer
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCart();
            closeCheckoutModal();
            closeProductModal();
        }
    });

    // Mobile menu toggle
    if (burgerBtn) {
        burgerBtn.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('open');
            burgerBtn.setAttribute('aria-expanded', isOpen);
        });
    }

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
            if (burgerBtn) burgerBtn.setAttribute('aria-expanded', 'false');
        });
    });

    // Checkout modal
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showToast('Ваша корзина пуста');
                return;
            }
            closeCart();
            openCheckoutModal();
        });
    }

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            closeCheckoutModal();
        });
    }

    if (checkoutModal) {
        checkoutModal.addEventListener('click', (e) => {
            if (e.target === checkoutModal) {
                closeCheckoutModal();
            }
        });
    }

    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!modalSubmitBtn) return;
            
            modalSubmitBtn.classList.add('loading');
            modalSubmitBtn.disabled = true;

            setTimeout(() => {
                modalSubmitBtn.classList.remove('loading');
                modalSubmitBtn.disabled = false;
                closeCheckoutModal();
                showToast('Заказ успешно оформлен! Спасибо за покупку.');
                cart = [];
                updateCart();
                checkoutForm.reset();
            }, 1000);
        });
    }

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!newsletterBtn) return;

            newsletterBtn.classList.add('loading');
            newsletterBtn.disabled = true;

            setTimeout(() => {
                newsletterBtn.classList.remove('loading');
                newsletterBtn.disabled = false;
                showToast('Вы успешно подписаны на рассылку!');
                newsletterForm.reset();
            }, 1000);
        });
    }
}

// Cart Logic
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showToast(`Товар "${product.title}" добавлен в корзину`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function changeQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCart();
    }
}

function updateCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalCount;

    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalPrice.textContent = totalPrice.toLocaleString() + ' ₽';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="cart-empty">Ваша корзина пуста</p>';
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}" class="cart-item-img">
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.title}</h4>
                <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
                <div class="cart-item-controls">
                    <button onclick="window.updateQty(${item.id}, -1)" aria-label="Уменьшить количество">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="window.updateQty(${item.id}, 1)" aria-label="Увеличить количество">+</button>
                </div>
            </div>
            <button class="cart-item-remove" onclick="window.removeItem(${item.id})">Удалить</button>
        </div>
    `).join('');
}

window.updateQty = (id, delta) => changeQuantity(id, delta);
window.removeItem = (id) => removeFromCart(id);

function openCart() {
    cartDrawer.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    cartOverlay.classList.add('open');
}

function closeCart() {
    cartDrawer.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    cartOverlay.classList.remove('open');
}

function openCheckoutModal() {
    checkoutModal.classList.add('open');
    checkoutModal.setAttribute('aria-hidden', 'false');
}

function closeCheckoutModal() {
    checkoutModal.classList.remove('open');
    checkoutModal.setAttribute('aria-hidden', 'true');
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !productModalGrid) return;

    productModalGrid.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="product-modal-img">
        <div class="product-modal-info">
            <span class="product-category">${getCategoryName(product.category)}</span>
            <h3>${product.title}</h3>
            <div class="product-rating" aria-label="Рейтинг ${product.rating} из 5">★ ${product.rating}</div>
            <p class="product-modal-desc">${product.description}</p>
            <div class="product-modal-price">${product.price.toLocaleString()} ₽</div>
            <button class="btn btn-primary" id="modalAddToCart" data-id="${product.id}">Добавить в корзину</button>
        </div>
    `;

    const addBtn = document.getElementById('modalAddToCart');
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            addToCart(product.id);
            closeProductModal();
        });
    }

    productModal.classList.add('open');
    productModal.setAttribute('aria-hidden', 'false');
}

function closeProductModal() {
    if (!productModal) return;
    productModal.classList.remove('open');
    productModal.setAttribute('aria-hidden', 'true');
}

function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}