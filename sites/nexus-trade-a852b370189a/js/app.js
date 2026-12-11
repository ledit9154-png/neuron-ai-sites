/* Nexus Trade Application Logic */

// Mock Data: Rich Product Variety
const initialProducts = [
    {
        id: 1,
        title: "CS2 Prime Account | Global Elite | 1200 Wins | StatTrak Knife",
        game: "CS2",
        type: "Аккаунт",
        price: 149.00,
        rating: 5.0,
        reviews: 842,
        autoDelivery: true,
        online: true,
        seller: "CyberKing_99",
        sellerAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80",
        desc: "Личный аккаунт с первой почтой. Родная почта в комплекте, без вак бана и прайм статус активирован."
    },
    {
        id: 2,
        title: "Valorant Ascendant Account | Vandal Reaver + Oni Phantom",
        game: "Valorant",
        type: "Аккаунт",
        price: 89.50,
        rating: 4.9,
        reviews: 310,
        autoDelivery: true,
        online: true,
        seller: "ValoGod",
        sellerAvatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&q=80",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80",
        desc: "Регион Европа, открыты все агенты, прокачан боевой пропуск, скин на нож."
    },
    {
        id: 3,
        title: "Genshin Impact 55+ AR | Raiden + Nahida + Furina + C2 Neuvillette",
        game: "Genshin Impact",
        type: "Аккаунт",
        price: 110.00,
        rating: 4.8,
        reviews: 195,
        autoDelivery: false,
        online: false,
        seller: "TeyvatMerchant",
        sellerAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
        desc: "Жирный аккаунт с топовыми персонажами и сигнатурным оружием. Исследовано 100% мира."
    },
    {
        id: 4,
        title: "Roblox 10,000 Robux (Быстрый перевод через Gamepass)",
        game: "Roblox",
        type: "Валюта",
        price: 75.00,
        rating: 5.0,
        reviews: 2450,
        autoDelivery: true,
        online: true,
        seller: "RobuxExpress",
        sellerAvatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=100&q=80",
        image: "https://images.unsplash.com/photo-1612287233002-91d0f53267c1?auto=format&fit=crop&w=600&q=80",
        desc: "Легальные робаксы. Комиссия 30% включена в стоимость. Выплата в течение 10 минут."
    },
    {
        id: 5,
        title: "Steam Account with GTA V + Cyberpunk 2077 + Witcher 3",
        game: "Steam",
        type: "Аккаунт",
        price: 24.99,
        rating: 4.7,
        reviews: 512,
        autoDelivery: true,
        online: true,
        seller: "SteamHub",
        sellerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
        image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80",
        desc: "Чистый аккаунт без региональных ограничений. Полный доступ со сменой почты."
    },
    {
        id: 6,
        title: "CS2 AWP | Asiimov (Field-Tested) + Clean Scope",
        game: "CS2",
        type: "Скин",
        price: 64.00,
        rating: 4.9,
        reviews: 120,
        autoDelivery: true,
        online: true,
        seller: "SkinMaster",
        sellerAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
        image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=600&q=80",
        desc: "Мгновенный трейд-оффер на ваш Steam аккаунт сразу после подтверждения платежа."
    },
    {
        id: 7,
        title: "Valorant Radiant Boost (Диаманд -> Радиант) от топ-1 селлера",
        game: "Valorant",
        type: "Бустинг",
        price: 150.00,
        rating: 5.0,
        reviews: 98,
        autoDelivery: false,
        online: true,
        seller: "ProBooster_EU",
        sellerAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80",
        image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=600&q=80",
        desc: "Буст выполняют игроки топ-50 лидерборда без стороннего софта (чистый стрим по желанию)."
    },
    {
        id: 8,
        title: "Genshin Impact 20,000 Primogems Top-Up (UID Only)",
        game: "Genshin Impact",
        type: "Валюта",
        price: 199.00,
        rating: 4.9,
        reviews: 670,
        autoDelivery: true,
        online: true,
        seller: "CrystalShop",
        sellerAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&q=80",
        image: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=600&q=80",
        desc: "Официальное пополнение по UID. Безопасно, с бонусом первого пополнения."
    }
];

const categoriesData = [
    { name: "Counter-Strike 2", game: "CS2", icon: "🎯", count: "4,250 предложений" },
    { name: "Valorant", game: "Valorant", icon: "⚡", count: "2,890 предложений" },
    { name: "Genshin Impact", game: "Genshin Impact", icon: "✨", count: "3,120 предложений" },
    { name: "Roblox", game: "Roblox", icon: "🧱", count: "5,400 предложений" },
    { name: "Steam Аккаунты", game: "Steam", icon: "🎮", count: "1,980 предложений" }
];

const topSellersData = [
    { name: "CyberKing_99", role: "Top Seller #1", rating: 5.0, deals: 4210, avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80" },
    { name: "ValoGod", role: "Verified Pro", rating: 4.9, deals: 2890, avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&q=80" },
    { name: "RobuxExpress", role: "Currency Master", rating: 5.0, deals: 6420, avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=100&q=80" },
    { name: "SkinMaster", role: "Traded Expert", rating: 4.8, deals: 1950, avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80" }
];

// State management
let products = [...initialProducts];
let cart = [];
let activeCategory = "all";

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Initialize Three.js background animation
    initThreeBackground();

    // Render initial views
    renderCategories();
    renderProducts(products);
    renderTopSellers();

    // Setup event listeners
    setupEventListeners();
});

// Three.js Background Animation Setup
function initThreeBackground() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create geometric floating crystals / particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 700;

    const posArray = new Float32Array(particlesCount * 3);

    for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 25;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.04,
        color: 0x00e575,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Add glowing torus knot
    const geometry = new THREE.TorusKnotGeometry(4, 1.2, 128, 32);
    const material = new THREE.MeshBasicMaterial({
        color: 0x8c52ff,
        wireframe: true,
        transparent: true,
        opacity: 0.08
    });
    const torusKnot = new THREE.Mesh(geometry, material);
    scene.add(torusKnot);

    camera.position.z = 10;

    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth) - 0.5;
        mouseY = (event.clientY / window.innerHeight) - 0.5;
    });

    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();

        particlesMesh.rotation.y = elapsedTime * 0.03;
        particlesMesh.rotation.x = elapsedTime * 0.015;

        torusKnot.rotation.x = elapsedTime * 0.05;
        torusKnot.rotation.y = elapsedTime * 0.08;

        particlesMesh.rotation.y += mouseX * 0.1;
        particlesMesh.rotation.x += mouseY * 0.1;

        renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// Render Categories
function renderCategories() {
    const grid = document.getElementById('categoriesGrid');
    if (!grid) return;

    let html = `
        <div class="category-card ${activeCategory === 'all' ? 'active' : ''}" data-game="all" tabindex="0" role="button" aria-label="Все игры">
            <div class="category-icon">⚡</div>
            <h3>Все игры</h3>
            <span>12,400 товаров</span>
        </div>
    `;

    categoriesData.forEach(cat => {
        html += `
            <div class="category-card ${activeCategory === cat.game ? 'active' : ''}" data-game="${cat.game}" tabindex="0" role="button" aria-label="${cat.name}">
                <div class="category-icon">${cat.icon}</div>
                <h3>${cat.name}</h3>
                <span>${cat.count}</span>
            </div>
        `;
    });

    grid.innerHTML = html;

    grid.querySelectorAll('.category-card').forEach(card => {
        const handleSelect = () => {
            activeCategory = card.getAttribute('data-game');
            renderCategories();
            filterProducts();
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
function renderProducts(list) {
    const grid = document.getElementById('productsGrid');
    const countEl = document.getElementById('productCount');
    const emptyState = document.getElementById('emptyState');

    if (!grid) return;

    countEl.textContent = list.length;

    if (list.length === 0) {
        grid.style.display = 'none';
        emptyState.style.display = 'flex';
        return;
    }

    grid.style.display = 'grid';
    emptyState.style.display = 'none';

    let html = '';
    list.forEach(item => {
        const gameClass = item.game.toLowerCase().replace(/\s+/g, '');
        html += `
            <div class="product-card" data-id="${item.id}" tabindex="0" role="button" aria-label="Товар: ${item.title}">
                <div class="product-img-wrapper">
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                    <div class="product-badges">
                        <span class="game-tag ${gameClass}">${item.game}</span>
                        ${item.autoDelivery ? '<span class="auto-badge"><i data-lucide="zap"></i> Авто</span>' : ''}
                    </div>
                </div>
                <div class="product-content">
                    <h3 class="product-title">${item.title}</h3>
                    <div class="seller-info">
                        <img src="${item.sellerAvatar}" alt="${item.seller}">
                        <span>${item.seller}</span>
                        <span class="rating"><i data-lucide="star"></i> ${item.rating}</span>
                    </div>
                    <div class="product-footer">
                        <div class="product-price">$${item.price.toFixed(2)}</div>
                        <button class="btn btn-primary buy-btn" data-id="${item.id}" aria-label="Купить ${item.title}">
                            <i data-lucide="shopping-bag"></i> Купить
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    grid.innerHTML = html;
    lucide.createIcons();

    // Attach click events for product detail / buy
    grid.querySelectorAll('.product-card').forEach(card => {
        const id = parseInt(card.getAttribute('data-id'));
        const buyBtn = card.querySelector('.buy-btn');

        card.addEventListener('click', (e) => {
            if (e.target.closest('.buy-btn')) return;
            openProductModal(id);
        });

        card.addEventListener('keydown', (e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('.buy-btn')) {
                e.preventDefault();
                openProductModal(id);
            }
        });

        buyBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(id);
        });
    });
}

// Render Top Sellers
function renderTopSellers() {
    const grid = document.getElementById('sellersGrid');
    if (!grid) return;

    let html = '';
    topSellersData.forEach(seller => {
        html += `
            <div class="seller-card">
                <img src="${seller.avatar}" alt="${seller.name}" class="seller-avatar">
                <div class="seller-details">
                    <h4>${seller.name} <i data-lucide="check-circle" class="verified-badge"></i></h4>
                    <div class="seller-stats">
                        <span>${seller.role}</span>
                        <span>⭐ ${seller.rating} • ${seller.deals} сделок</span>
                    </div>
                </div>
            </div>
        `;
    });

    grid.innerHTML = html;
    lucide.createIcons();
}

// Filter & Search Logic
function filterProducts() {
    const searchQuery = document.getElementById('searchInput').value.toLowerCase();
    const priceMax = parseFloat(document.getElementById('priceRange').value);
    const autoOnly = document.getElementById('autoDeliveryOnly').checked;
    const onlineOnly = document.getElementById('onlineSellerOnly').checked;

    // Selected games checkboxes
    const gameCheckboxes = document.querySelectorAll('input[name="game"]:checked');
    const selectedGames = Array.from(gameCheckboxes).map(cb => cb.value);

    // Selected types checkboxes
    const typeCheckboxes = document.querySelectorAll('input[name="type"]:checked');
    const selectedTypes = Array.from(typeCheckboxes).map(cb => cb.value);

    let filtered = products.filter(item => {
        // Search query
        if (searchQuery && !item.title.toLowerCase().includes(searchQuery) && !item.game.toLowerCase().includes(searchQuery)) {
            return false;
        }
        // Category rail override
        if (activeCategory !== 'all' && item.game !== activeCategory) {
            return false;
        }
        // Game checkboxes
        if (!selectedGames.includes('all') && selectedGames.length > 0 && !selectedGames.includes(item.game)) {
            return false;
        }
        // Type checkboxes
        if (!selectedTypes.includes('all') && selectedTypes.length > 0 && !selectedTypes.includes(item.type)) {
            return false;
        }
        // Price filter
        if (item.price > priceMax) {
            return false;
        }
        // Auto delivery
        if (autoOnly && !item.autoDelivery) {
            return false;
        }
        // Online seller
        if (onlineOnly && !item.online) {
            return false;
        }
        return true;
    });

    // Sort products
    const sortVal = document.getElementById('sortSelect').value;
    if (sortVal === 'cheap') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'expensive') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortVal === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    } else {
        filtered.sort((a, b) => b.reviews - a.reviews);
    }

    renderProducts(filtered);
}

// Cart Management
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartBadge();
    showToast(`Товар "${product.title.substring(0, 25)}..." добавлен в корзину`);
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    const totalCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    badge.textContent = totalCount;
}

function renderCart() {
    const list = document.getElementById('cartItemsList');
    const totalPriceEl = document.getElementById('cartTotalPrice');

    if (cart.length === 0) {
        list.innerHTML = `<p style="text-align: center; color: var(--muted); padding: 40px 0;">Ваша корзина пуста</p>`;
        totalPriceEl.textContent = '$0.00';
        return;
    }

    let html = '';
    let total = 0;

    cart.forEach(item => {
        const qty = item.quantity || 1;
        const sum = item.price * qty;
        total += sum;

        html += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)} ${qty > 1 ? `x ${qty}` : ''}</div>
                </div>
                <button class="remove-cart-item" data-id="${item.id}" aria-label="Удалить товар из корзины">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
        `;
    });

    list.innerHTML = html;
    totalPriceEl.textContent = `$${total.toFixed(2)}`;
    lucide.createIcons();

    list.querySelectorAll('.remove-cart-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'));
            cart = cart.filter(item => item.id !== id);
            updateCartBadge();
            renderCart();
        });
    });
}

// Product Detail Modal
function openProductModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const modalContent = document.getElementById('productModalContent');
    const gameClass = product.game.toLowerCase().replace(/\s+/g, '');
    modalContent.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
            <div>
                <img src="${product.image}" alt="${product.title}" style="width: 100%; height: 260px; object-fit: cover; border-radius: var(--radius-sm);">
            </div>
            <div>
                <span class="game-tag ${gameClass}">${product.game}</span>
                <h2 style="font-size: 1.25rem; margin: 12px 0;">${product.title}</h2>
                <div class="seller-info" style="margin-bottom: 16px;">
                    <img src="${product.sellerAvatar}" alt="${product.seller}">
                    <span>${product.seller}</span>
                    <span class="rating"><i data-lucide="star"></i> ${product.rating} (${product.reviews})</span>
                </div>
                <p style="color: var(--muted); font-size: 0.9rem; margin-bottom: 20px;">${product.desc}</p>
                <div style="display: flex; align-items: center; justify-content: space-between;">
                    <div style="font-size: 1.75rem; font-weight: 700; color: var(--primary);">$${product.price.toFixed(2)}</div>
                    <button class="btn btn-primary btn-glow modal-buy-btn" data-id="${product.id}" aria-label="Купить товар с гарантом">
                        <i data-lucide="shield-check"></i> Купить с гарантом
                    </button>
                </div>
            </div>
        </div>
    `;

    lucide.createIcons();
    const modal = document.getElementById('productModal');
    modal.classList.add('active');
    const buyBtn = modalContent.querySelector('.modal-buy-btn');
    if (buyBtn) buyBtn.focus();

    buyBtn.addEventListener('click', () => {
        addToCart(product.id);
        modal.classList.remove('active');
        document.getElementById('cartModal').classList.add('active');
        renderCart();
    });
}

// Toast Notification
function showToast(message) {
    const toast = document.getElementById('toastNotification');
    const msg = document.getElementById('toastMessage');
    msg.textContent = message;

    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3500);
}

// Event Listeners Setup
function setupEventListeners() {
    // Search input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', filterProducts);
    }

    // Price range
    const priceRange = document.getElementById('priceRange');
    const priceVal = document.getElementById('priceVal');
    if (priceRange) {
        priceRange.addEventListener('input', (e) => {
            priceVal.textContent = `$${e.target.value}`;
            filterProducts();
        });
    }

    // Checkboxes filters
    document.querySelectorAll('input[name="game"], input[name="type"], #autoDeliveryOnly, #onlineSellerOnly').forEach(el => {
        el.addEventListener('change', filterProducts);
    });

    // Sort select
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', filterProducts);
    }

    // Reset filters button
    const resetBtn = document.getElementById('resetFilters');
    const resetAllBtn = document.getElementById('resetAllBtn');
    const resetAction = () => {
        activeCategory = 'all';
        document.querySelectorAll('input[name="game"], input[name="type"]').forEach(cb => cb.checked = cb.value === 'all');
        document.getElementById('autoDeliveryOnly').checked = false;
        document.getElementById('onlineSellerOnly').checked = false;
        document.getElementById('priceRange').value = 500;
        document.getElementById('priceVal').textContent = '$500';
        if (searchInput) searchInput.value = '';
        renderCategories();
        filterProducts();
    };
    if (resetBtn) resetBtn.addEventListener('click', resetAction);
    if (resetAllBtn) resetAllBtn.addEventListener('click', resetAction);

    // Mobile menu drawer
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const closeDrawer = document.getElementById('closeDrawer');

    const toggleDrawer = () => {
        mobileDrawer.classList.toggle('active');
        drawerOverlay.classList.toggle('active');
        if (mobileDrawer.classList.contains('active')) {
            const firstLink = mobileDrawer.querySelector('a, button');
            if (firstLink) firstLink.focus();
        }
    };

    if (mobileMenuToggle) mobileMenuToggle.addEventListener('click', toggleDrawer);
    if (closeDrawer) closeDrawer.addEventListener('click', toggleDrawer);
    if (drawerOverlay) drawerOverlay.addEventListener('click', toggleDrawer);

    // Mobile drawer link clicks
    document.querySelectorAll('.drawer-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileDrawer.classList.remove('active');
            drawerOverlay.classList.remove('active');
        });
    });

    // Cart modal
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const closeCartBtn = document.getElementById('closeCartBtn');

    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            renderCart();
            cartModal.classList.add('active');
            if (closeCartBtn) closeCartBtn.focus();
        });
    }
    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', () => cartModal.classList.remove('active'));
    }

    // Product modal close
    const productModal = document.getElementById('productModal');
    const closeProductModal = document.getElementById('closeProductModal');
    if (closeProductModal) {
        closeProductModal.addEventListener('click', () => productModal.classList.remove('active'));
    }

    // Sell modal
    const sellBtn = document.getElementById('sellBtn');
    const heroSellBtn = document.getElementById('heroSellBtn');
    const drawerSellBtn = document.getElementById('drawerSellBtn');
    const footerSellLink = document.getElementById('footerSellLink');
    const sellModal = document.getElementById('sellModal');
    const closeSellModal = document.getElementById('closeSellModal');

    const openSell = () => {
        mobileDrawer.classList.remove('active');
        drawerOverlay.classList.remove('active');
        sellModal.classList.add('active');
        const firstInput = document.getElementById('sellTitle');
        if (firstInput) firstInput.focus();
    };

    if (sellBtn) sellBtn.addEventListener('click', openSell);
    if (heroSellBtn) heroSellBtn.addEventListener('click', () => {
        showToast('Система гаранта замораживает средства и переводит их после проверки.');
    });
    if (drawerSellBtn) drawerSellBtn.addEventListener('click', openSell);
    if (footerSellLink) footerSellLink.addEventListener('click', (e) => {
        e.preventDefault();
        openSell();
    });
    if (closeSellModal) closeSellModal.addEventListener('click', () => sellModal.classList.remove('active'));

    // Sell form submit
    const sellForm = document.getElementById('sellForm');
    if (sellForm) {
        sellForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newProduct = {
                id: Date.now(),
                title: document.getElementById('sellTitle').value,
                game: document.getElementById('sellGame').value,
                type: document.getElementById('sellType').value,
                price: parseFloat(document.getElementById('sellPrice').value),
                rating: 5.0,
                reviews: 1,
                autoDelivery: document.getElementById('sellAuto').value === 'true',
                online: true,
                seller: "Вы (Продавец)",
                sellerAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80",
                image: document.getElementById('sellImg').value,
                desc: document.getElementById('sellDesc').value
            };

            products.unshift(newProduct);
            sellModal.classList.remove('active');
            sellForm.reset();
            filterProducts();
            showToast('Ваш товар успешно опубликован на бирже!');
        });
    }

    // Auth modal
    const authBtn = document.getElementById('authBtn');
    const authModal = document.getElementById('authModal');
    const closeAuthModal = document.getElementById('closeAuthModal');

    if (authBtn) authBtn.addEventListener('click', () => {
        authModal.classList.add('active');
        if (closeAuthModal) closeAuthModal.focus();
    });
    if (closeAuthModal) closeAuthModal.addEventListener('click', () => authModal.classList.remove('active'));

    ['steamLoginBtn', 'discordLoginBtn', 'googleLoginBtn'].forEach(id => {
        const btn = document.getElementById(id);
        if (btn) {
            btn.addEventListener('click', () => {
                authModal.classList.remove('active');
                showToast('Успешная авторизация в Nexus Trade!');
                authBtn.innerHTML = '<i data-lucide="user-check"></i><span>Профиль</span>';
                lucide.createIcons();
            });
        }
    });

    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showToast('Корзина пуста');
                return;
            }
            cart = [];
            updateCartBadge();
            cartModal.classList.remove('active');
            showToast('Безопасная сделка оформлена! Данные выданы в чат.');
        });
    }

    // Backdrop close handlers
    document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) {
                backdrop.classList.remove('active');
            }
        });
    });
}
