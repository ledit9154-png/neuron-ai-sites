/* Aroma Craft Application Script */

const products = [
    {
        id: 1,
        name: "Капучино Авторский",
        category: "coffee",
        price: 320,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80",
        description: "Эспрессо двойной порции, взбитое шелковистое молоко и нотки ванильного сиропа ручной варки.",
        tag: "Хит продаж"
    },
    {
        id: 2,
        name: "Флэт Уайт",
        category: "coffee",
        price: 290,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80",
        description: "Насыщенный двойной ристретто с тонким слоем бархатистой молочной пены. Идеальный баланс вкуса.",
        tag: "Классика"
    },
    {
        id: 3,
        name: "Лавандовый Раф",
        category: "author",
        price: 380,
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80",
        description: "Авторский кофейный напиток на сливках с натуральным цветочком горной лаванды и сиропом.",
        tag: "Specialty"
    },
    {
        id: 4,
        name: "Бум-Эспрессо Тоник",
        category: "author",
        price: 350,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80",
        description: "Освежающий летний лонг-дринк на основе тоника, льда, цедры апельсина и свежего эспрессо.",
        tag: "Новинка"
    },
    {
        id: 5,
        name: "Баскский чизкейк",
        category: "dessert",
        price: 360,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80",
        description: "Знаменитый нежный десерт с карамельной корочкой и сливочным сыром высочайшего качества.",
        tag: "Десерт дня"
    },
    {
        id: 6,
        name: "Круассан миндальный",
        category: "dessert",
        price: 260,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80",
        description: "Хрустящее слоеное тесто на французском масле с начинкой из ароматного миндального франжипана.",
        tag: "Свежая выпечка"
    },
    {
        id: 7,
        name: "Зерно Эфиопия Сидамо (250г)",
        category: "beans",
        price: 980,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&q=80",
        description: "100% арабика natural. Во вкусе: черника, бергамот, молочный шоколад. Обжарка под фильтр.",
        tag: "Зерно для дома"
    },
    {
        id: 8,
        name: "Зерно Колумбия Уила (250г)",
        category: "beans",
        price: 940,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&w=600&q=80",
        description: "Сбалансированная мытая арабика. Нотки карамели, красного яблока и фундука. Универсальное зерно.",
        tag: "Хит обжарки"
    }
];

let cart = [];
let currentCategory = 'all';
let currentSearch = '';
let currentSort = 'default';

document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileMenu();
    renderProducts();
    initTabs();
    initSearchAndSort();
    initCartModal();
    initNewsletter();
    initLocationRoutes();
    initGSAPCounters();
});

/* Эффект шапки при скролле */
function initHeaderScroll() {
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* Мобильное меню */
function initMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileDrawer');
    const links = document.querySelectorAll('.mobile-link');

    btn.addEventListener('click', () => {
        drawer.classList.toggle('active');
        document.body.style.overflow = drawer.classList.contains('active') ? 'hidden' : '';
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            drawer.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/* Рендеринг продуктов */
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const emptyState = document.getElementById('emptyState');

    let filtered = products.filter(item => {
        const matchesCat = currentCategory === 'all' || item.category === currentCategory;
        const matchesSearch = item.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
                              item.description.toLowerCase().includes(currentSearch.toLowerCase());
        return matchesCat && matchesSearch;
    });

    if (currentSort === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    } else {
        emptyState.style.display = 'none';
    }

    grid.innerHTML = filtered.map(item => `
        <div class="product-card">
            <div class="product-img-wrap" onclick="openProductModal(${item.id})">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="product-tag">${item.tag}</span>
            </div>
            <div class="product-content">
                <h3 class="product-title" onclick="openProductModal(${item.id})">${item.name}</h3>
                <p class="product-desc">${item.description}</p>
                <div class="product-footer">
                    <span class="product-price">${item.price} ₽</span>
                    <button class="btn btn-primary btn-sm" onclick="addToCart(${item.id})">В корзину</button>
                </div>
            </div>
        </div>
    `).join('');
}

/* Табы категорий */
function initTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            tabs.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.getAttribute('data-category');
            renderProducts();
        });
    });
}

/* Поиск и сортировка */
function initSearchAndSort() {
    const searchInput = document.getElementById('searchInput');
    const sortSelect = document.getElementById('sortSelect');

    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value.trim();
        renderProducts();
    });

    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });
}

/* Добавление в корзину */
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    showToast(`Товар «${product.name}» добавлен в корзину`);
}

/* Обновление UI корзины */
function updateCartUI() {
    const countBadge = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    countBadge.textContent = totalItems;

    const container = document.getElementById('cartItemsContainer');
    const totalPriceEl = document.getElementById('cartTotalPrice');

    if (cart.length === 0) {
        container.innerHTML = `<p class="empty-cart-msg">Ваша корзина пуста. Выберите любимый кофе в меню!</p>`;
        totalPriceEl.textContent = '0 ₽';
        return;
    }

    let totalPrice = 0;
    container.innerHTML = cart.map(item => {
        totalPrice += item.price * item.quantity;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${item.price} ₽</div>
                </div>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                </div>
            </div>
        `;
    }).join('');

    totalPriceEl.textContent = `${totalPrice} ₽`;
}

function changeQuantity(id, delta) {
    const item = cart.find(p => p.id === id);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }
    updateCartUI();
}

function removeFromCart(id) {
    cart = cart.filter(p => p.id !== id);
    updateCartUI();
    showToast('Товар удален из корзины');
}

/* Управление модалкой корзины */
function initCartModal() {
    const openBtn = document.getElementById('cartOpenBtn');
    const closeBtn = document.getElementById('cartCloseBtn');
    const modal = document.getElementById('cartModal');
    const checkoutBtn = document.getElementById('checkoutBtn');

    openBtn.addEventListener('click', () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Ваша корзина пуста!');
            return;
        }
        showToast('Заказ успешно оформлен! Бариста уже готовит.');
        cart = [];
        updateCartUI();
        modal.classList.remove('active');
        document.body.style.overflow = '';
    });
}

/* Модальное окно деталей продукта */
function openProductModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const modal = document.getElementById('productModal');
    const content = document.getElementById('productModalContent');

    content.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-modal-img">
        <div class="product-modal-details">
            <span class="product-tag" style="margin-bottom: 12px; display:inline-block;">${product.tag}</span>
            <h3>${product.name}</h3>
            <p class="modal-desc">${product.description}</p>
            <span class="modal-price">${product.price} ₽</span>
            <button class="btn btn-primary btn-full" onclick="addToCart(${product.id}); closeProductModal();">Добавить в корзину</button>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    const closeBtn = document.getElementById('productCloseBtn');
    closeBtn.onclick = closeProductModal;

    modal.onclick = (e) => {
        if (e.target === modal) closeProductModal();
    };
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

/* Построение маршрутов к кофейням */
function initLocationRoutes() {
    const routeBtns = document.querySelectorAll('.route-btn');
    routeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const address = btn.getAttribute('data-location');
            showToast(`Маршрут к кофейне (${address}) построен в навигаторе!`);
        });
    });
}

/* Подписка на рассылку */
function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input');
        if (input.value) {
            showToast('Спасибо за подписку! Промокод на скидку 15% отправлен на ваш email.');
            input.value = '';
        }
    });
}

/* GSAP Counters Animation */
function initGSAPCounters() {
    if (typeof gsap === 'undefined') return;
    const counters = document.querySelectorAll('[data-count]');
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-count'));
        const decimals = parseInt(counter.getAttribute('data-decimals')) || 0;
        const suffix = counter.getAttribute('data-suffix') || '';
        
        gsap.to(counter, {
            scrollTrigger: {
                trigger: counter,
                start: 'top 85%',
                once: true
            },
            innerHTML: target,
            duration: 2,
            snap: decimals > 0 ? { innerHTML: 0.1 } : { innerHTML: 1 },
            onUpdate: function() {
                let val = parseFloat(counter.innerHTML);
                counter.innerHTML = val.toFixed(decimals) + suffix;
            }
        });
    });
}

/* Toast уведомления */
function showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast success';
    toast.innerHTML = `
        <svg viewBox="0 0 24 24" width="18" height="18" stroke="2ecc71" stroke-width="2" fill="none"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
        <span>${message}</span>
    `;
    container.email ? '' : null;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}