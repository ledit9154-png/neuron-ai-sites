// База данных товаров интернет-магазина Aether Electra
const products = [
    {
        id: 1,
        title: "Aether Apex X Quantum",
        category: "Смартфоны",
        price: 149990,
        oldPrice: 169990,
        rating: 5.0,
        badge: "hit",
        badgeText: "Хит 2025",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop",
        description: "Флагманский смартфон с квантовым процессором A19X, титановым корпусом, голографическим экраном 240 Гц и нейро-камерой 100 МП."
    },
    {
        id: 2,
        title: "Aether Sonic Pro ANC",
        category: "Наушники",
        price: 34990,
        oldPrice: 39990,
        rating: 4.9,
        badge: "new",
        badgeText: "New",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
        description: "Беспроводные наушники премиум-класса с активным адаптивным шумоподавлением и пространственным звуком Neural Audio 3.0."
    },
    {
        id: 3,
        title: "CyberBox Ultra Console",
        category: "Игровые консоли",
        price: 89990,
        oldPrice: 99990,
        rating: 5.0,
        badge: "hit",
        badgeText: "Топ продаж",
        image: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?q=80&w=800&auto=format&fit=crop",
        description: "Игровая станция нового поколения с поддержкой трассировки лучей в реальном времени, 8K выходом и кастомной системой охлаждения."
    },
    {
        id: 4,
        title: "Aether Vision X VR Headset",
        category: "VR-системы",
        price: 79990,
        oldPrice: 89990,
        rating: 4.8,
        badge: "sale",
        badgeText: "-10%",
        image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=800&auto=format&fit=crop",
        description: "Флагманская гарнитура виртуальной реальности с микро-OLED дисплеями 8K, тактильной обратной связью и трекингом глаз."
    },
    {
        id: 5,
        title: "Neon Cyber Smartwatch",
        category: "Аксессуары",
        price: 24990,
        oldPrice: 29990,
        rating: 4.7,
        badge: "new",
        badgeText: "New",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop",
        description: "Умные часы в титановом корпусе с сапфировым стеклом, мониторингом биоритмов и батареей на 14 дней."
    },
    {
        id: 6,
        title: "Aether Neon Mechanical Keyboard",
        category: "Аксессуары",
        price: 18990,
        oldPrice: null,
        rating: 4.9,
        badge: "hit",
        badgeText: "Хит",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=800&auto=format&fit=crop",
        description: "Кастомная механическая клавиатура с индивидуальной RGB-подсветкой каждой клавиши, хот-свапом и алюминиевым шасси."
    },
    {
        id: 7,
        title: "Quantum Soundbar 9.1",
        category: "Наушники",
        price: 54990,
        oldPrice: 62990,
        rating: 4.8,
        badge: "sale",
        badgeText: "Sale",
        image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=800&auto=format&fit=crop",
        description: "Hi-end саундбар с беспроводным сабвуфером и поддержкой Dolby Atmos для создания кинотеатрального звука дома."
    },
    {
        id: 8,
        title: "Cybernetic Drone X-Pro",
        category: "VR-системы",
        price: 95990,
        oldPrice: 109990,
        rating: 5.0,
        badge: "hit",
        badgeText: "Хит",
        image: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?q=80&w=800&auto=format&fit=crop",
        description: "Профессиональный дрон с камерой 8K, обходом препятствий на базе искусственного интеллекта и дальностью полета до 15 км."
    }
];

// Состояние корзины и избранного
let cart = JSON.parse(localStorage.getItem('aether_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('aether_wishlist')) || [];

// Глобальные функции для работы с корзиной из HTML строк
window.changeQuantity = function(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            window.removeFromCart(productId);
        } else {
            saveCart();
            updateCounters();
            renderCartItems();
        }
    }
};

window.removeFromCart = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCounters();
    renderCartItems();
    showToast('Товар удален из корзины');
};

window.addToCartFromQuickview = function(productId) {
    addToCart(productId);
    const modal = document.getElementById('quickviewModal');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
};

// DOM элементы
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initCatalog();
    initSearch();
    initCart();
    initCounters();
    initScrollReveal();
    initNewsletter();
    updateCounters();
});

// Мобильное меню
function initNavigation() {
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
}

// Рендер каталога товаров
function initCatalog() {
    const grid = document.getElementById('productsGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const sortSelect = document.getElementById('sortSelect');

    if (!grid) return;

    let currentCategory = 'all';
    let currentSort = 'popular';

    function render() {
        let filtered = products.filter(p => currentCategory === 'all' || p.category === currentCategory);

        if (currentSort === 'cheap') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (currentSort === 'expensive') {
            filtered.sort((a, b) => b.price - a.price);
        } else if (currentSort === 'rating') {
            filtered.sort((a, b) => b.rating - a.rating);
        }

        if (filtered.length === 0) {
            grid.innerHTML = '<p class="empty-cart">Товары не найдены в данной категории.</p>';
            return;
        }

        grid.innerHTML = filtered.map(product => `
            <div class="product-card reveal active">
                ${product.badge ? `<span class="product-badge ${product.badge}">${product.badgeText}</span>` : ''}
                <div class="product-image">
                    <img src="${product.image}" alt="${product.title}" loading="lazy">
                    <div class="product-actions-overlay">
                        <button class="card-action-btn quickview-btn" data-id="${product.id}" title="Быстрый просмотр">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                        </button>
                        <button class="card-action-btn wishlist-add-btn ${wishlist.includes(product.id) ? 'active' : ''}" data-id="${product.id}" title="В избранное">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="${wishlist.includes(product.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                        </button>
                    </div>
                </div>
                <div class="product-content">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-rating">${'★'.repeat(Math.floor(product.rating))} (${product.rating})</div>
                    <div class="product-footer">
                        <div class="product-price">
                            ${product.price.toLocaleString()} ₽
                            ${product.oldPrice ? `<span class="product-old-price">${product.oldPrice.toLocaleString()} ₽</span>` : ''}
                        </div>
                        <button class="buy-btn add-to-cart-btn" data-id="${product.id}">В корзину</button>
                    </div>
                </div>
            </div>
        `).join('');

        attachProductEvents();
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.getAttribute('data-category');
            render();
        });
    });

    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            render();
        });
    }

    render();
}

// События карточек товаров (добавление в корзину, избранное, быстрый просмотр)
function attachProductEvents() {
    document.querySelectorAll('.add-to-cart-btn, .add-to-cart-flagship').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'), 10);
            addToCart(id);
        });
    });

    document.querySelectorAll('.wishlist-add-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'), 10);
            toggleWishlist(id, btn);
        });
    });

    document.querySelectorAll('.quickview-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'), 10);
            openQuickview(id);
        });
    });
}

// Управление корзиной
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
    renderCartItems();
    showToast(`Товар "${product.title}" добавлен в корзину`);
}

function saveCart() {
    localStorage.setItem('aether_cart', JSON.stringify(cart));
}

function updateCounters() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = totalCount);

    const wishlistCount = wishlist.length;
    document.querySelectorAll('.wishlist-count').forEach(el => el.textContent = wishlistCount);
}

function initCart() {
    const cartDrawer = document.getElementById('cartDrawer');
    const cartToggleBtns = document.querySelectorAll('.cart-toggle-btn');
    const cartCloseBtn = document.querySelector('.cart-close-btn');
    const cartBackdrop = document.querySelector('.cart-backdrop');
    const clearCartBtn = document.getElementById('clearCartBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');

    cartToggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            cartDrawer.classList.add('active');
            document.body.style.overflow = 'hidden';
            renderCartItems();
        });
    });

    const closeCart = () => {
        cartDrawer.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);

    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            cart = [];
            saveCart();
            updateCounters();
            renderCartItems();
            showToast('Корзина очищена');
        });
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showToast('Ваша корзина пуста');
                return;
            }
            alert('Спасибо за заказ в Aether Electra! Наш консьерж свяжется с вами в течение 5 минут для подтверждения доставки.');
            cart = [];
            saveCart();
            updateCounters();
            renderCartItems();
            closeCart();
        });
    }
}

function renderCartItems() {
    const container = document.getElementById('cartItems');
    const totalPriceEl = document.getElementById('cartTotalPrice');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<div class="empty-cart">Ваша корзина пуста</div>';
        if (totalPriceEl) totalPriceEl.textContent = '0 ₽';
        return;
    } 

    let totalPrice = 0;

    container.innerHTML = cart.map(item => {
        totalPrice += item.price * item.quantity;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.title}</h4>
                    <div class="cart-item-price">${(item.price * item.quantity).toLocaleString()} ₽</div>
                    <div class="cart-item-controls">
                        <button type="button" class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button type="button" class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                        <button type="button" class="cart-item-remove" onclick="removeFromCart(${item.id})">Удалить</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    if (totalPriceEl) totalPriceEl.textContent = totalPrice.toLocaleString() + ' ₽';
}

// Избранное
function toggleWishlist(productId, btn) {
    const index = wishlist.indexOf(productId);
    const svgEl = btn.querySelector('svg');
    if (index > -1) {
        wishlist.splice(index, 1);
        btn.classList.remove('active');
        if (svgEl) svgEl.setAttribute('fill', 'none');
        showToast('Товар удален из избранного');
    } else {
        wishlist.push(productId);
        btn.classList.add('active');
        if (svgEl) svgEl.setAttribute('fill', 'currentColor');
        showToast('Товар добавлен в избранное');
    }
    localStorage.setItem('aether_wishlist', JSON.stringify(wishlist));
    updateCounters();
}

// Быстрый просмотр
function openQuickview(productId) {
    const product = products.find(p => p.id === productId);
    const modal = document.getElementById('quickviewModal');
    const body = document.getElementById('quickviewBody');
    if (!product || !modal || !body) return;

    body.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="quickview-img">
        <div class="quickview-details">
            <span class="product-category">${product.category}</span>
            <h3>${product.title}</h3>
            <div class="product-rating">${'★'.repeat(Math.floor(product.rating))} (${product.rating})</div>
            <div class="quickview-price">${product.price.toLocaleString()} ₽</div>
            <p class="quickview-desc">${product.description}</p>
            <button type="button" class="btn btn-primary" onclick="addToCartFromQuickview(${product.id})">
                <span>Добавить в корзину</span>
            </button>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    const closeBtn = modal.querySelector('.quickview-close');
    const backdrop = modal.querySelector('.quickview-backdrop');

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (closeBtn) closeBtn.onclick = closeModal;
    if (backdrop) backdrop.onclick = closeModal;
}

// Поиск
function initSearch() {
    const searchModal = document.getElementById('searchModal');
    const openBtn = document.querySelector('.search-open-btn');
    const closeBtn = searchModal.querySelector('.search-close-btn');
    const backdrop = searchModal.querySelector('.search-modal__backdrop');
    const input = document.getElementById('searchInput');
    const results = document.getElementById('searchResults');
    const tagBtns = document.querySelectorAll('.tag-btn');

    if (!openBtn) return;

    openBtn.addEventListener('click', () => {
        searchModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        setTimeout(() => input.focus(), 100);
    });

    const closeSearch = () => {
        searchModal.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (closeBtn) closeBtn.addEventListener('click', closeSearch);
    if (backdrop) backdrop.addEventListener('click', closeSearch);

    if (input) {
        input.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            if (!query) {
                results.innerHTML = '<p class="search-hint">Введите запрос для поиска товаров</p>';
                return;
            }

            const matched = products.filter(p => 
                p.title.toLowerCase().includes(query) || 
                p.category.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query)
            );

            if (matched.length === 0) {
                results.innerHTML = '<p class="search-hint">Ничего не найдено</p>';
                return;
            }

            results.innerHTML = matched.map(p => `
                <div class="cart-item search-result-item" style="cursor:pointer;" data-id="${p.id}">
                    <img src="${p.image}" alt="${p.title}" class="cart-item-img">
                    <div class="cart-item-info">
                        <h4 class="cart-item-title">${p.title}</h4>
                        <div class="cart-item-price">${p.price.toLocaleString()} ₽</div>
                    </div>
                </div>
            `).join('');

            results.querySelectorAll('.search-result-item').forEach(item => {
                item.addEventListener('click', () => {
                    const pid = parseInt(item.getAttribute('data-id'), 10);
                    closeSearch();
                    openQuickview(pid);
                });
            });
        });
    }

    tagBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (input) {
                input.value = btn.getAttribute('data-tag');
                input.dispatchEvent(new Event('input'));
            }
        });
    });
}

// Счетчики в витрине (анимация чисел)
function initCounters() {
    const counters = document.querySelectorAll('.spec-val, .stat-num');
    let animated = false;

    window.addEventListener('scroll', () => {
        const showcase = document.getElementById('showcase');
        if (!showcase || animated) return;

        const rect = showcase.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
            animated = true;
            counters.forEach(counter => {
                const target = parseFloat(counter.getAttribute('data-count'));
                const decimals = parseInt(counter.getAttribute('data-decimals') || '0', 10);
                const suffix = counter.getAttribute('data-suffix') || '';
                let current = 0;
                const step = target / 40;
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        counter.textContent = decimals > 0 ? target.toFixed(decimals) + suffix : Math.floor(target) + suffix;
                        clearInterval(timer);
                    } else {
                        counter.textContent = decimals > 0 ? current.toFixed(decimals) + suffix : Math.floor(current) + suffix;
                    }
                }, 30);
            });
        }
    });
}

// Плавное появление секций при прокрутке
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1
    });

    reveals.forEach(reveal => {
        observer.observe(reveal);
    });
}

// Подписка на рассылку
function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    const successMsg = document.getElementById('newsletterSuccess');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        form.style.display = 'none';
        if (successMsg) successMsg.style.display = 'block';
        showToast('Промокод успешно отправлен на ваш email!');
    });
}

// Всплывающие уведомления (Toasts)
function showToast(text) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>⚡</span> <span>${text}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}