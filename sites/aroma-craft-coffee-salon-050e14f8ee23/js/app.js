const menuProducts = [
    {
        id: 1,
        name: 'Капучино на выбор',
        category: 'espresso',
        description: 'Классический напиток с двойным ристретто и бархатистой молочной микропенкой.',
        price: 320,
        image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=500&q=80',
        tag: 'Хит продаж',
        options: {
            volumes: ['250 мл', '350 мл', '450 мл'],
            milks: ['Обычное', 'Овсяное (+60₽)', 'Миндальное (+80₽)', 'Кокосовое (+80₽)']
        }
    },
    {
        id: 2,
        name: 'Флэт Уайт',
        category: 'espresso',
        description: 'Двойная порция эспрессо и нежное молоко с минимальным количеством плотной пены.',
        price: 340,
        image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=500&q=80',
        tag: 'Крепкий',
        options: {
            volumes: ['200 мл', '300 мл'],
            milks: ['Обычное', 'Овсяное (+60₽)', 'Миндальное (+80₽)']
        }
    },
    {
        id: 3,
        name: 'Фильтр-кофе (Кения)',
        category: 'filter',
        description: 'Свежезаваренный кофе методом пуровер. Чистый вкус с нотами смородины и лайма.',
        price: 280,
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80',
        tag: 'Спешиалити',
        options: {
            volumes: ['300 мл', '400 мл'],
            milks: ['Без молока']
        }
    },
    {
        id: 4,
        name: 'Батч-брю',
        category: 'filter',
        description: 'Классический фильтр-кофе из капельной кофеварки. Быстро и насыщенно.',
        price: 220,
        image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=500&q=80',
        tag: 'Классика',
        options: {
            volumes: ['300 мл', '400 мл'],
            milks: ['Без молока']
        }
    },
    {
        id: 5,
        name: 'Латте Лаванда-Мёд',
        category: 'author',
        description: 'Авторский напиток с натуральным лавандовым сиропом и алтайским мёдом.',
        price: 410,
        image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=500&q=80',
        tag: 'Рецепт шефа',
        options: {
            volumes: ['350 мл', '450 мл'],
            milks: ['Обычное', 'Овсяное (+60₽)', 'Кокосовое (+80₽)']
        }
    },
    {
        id: 6,
        name: 'Эспрессо Тоник',
        category: 'author',
        description: 'Освежающий микс двойного эспрессо, тоника, льда и цедры апельсина.',
        price: 390,
        image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=500&q=80',
        tag: 'Лето',
        options: {
            volumes: ['400 мл'],
            milks: ['Без молока']
        }
    },
    {
        id: 7,
        name: 'Морковный кекс с орехами',
        category: 'dessert',
        description: 'Свежая выпечка по авторскому рецепту с грецким орехом и крем-чизом.',
        price: 310,
        image: 'https://images.unsplash.com/photo-1621236378699-829f06f5240d?auto=format&fit=crop&w=500&q=80',
        tag: 'Свежее',
        options: {
            volumes: ['Стандартная порция'],
            milks: ['Без добавок']
        }
    },
    {
        id: 8,
        name: 'Миндальный круассан',
        category: 'dessert',
        description: 'Хрустящий французский круассан с начинкой из франжипана и миндальными лепестками.',
        price: 290,
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=500&q=80',
        tag: 'Хит',
        options: {
            volumes: ['Стандартная порция'],
            milks: ['Без добавок']
        }
    }
];

const grainProducts = [
    {
        id: 101,
        name: 'Эфиопия Иргачефф G1',
        category: 'grain',
        description: 'Натуральная обработка. Во вкусе: спелый персик, бергамот, жасмин. Обжарка под фильтр.',
        price: 850,
        image: 'https://images.unsplash.com/photo-1610632380989-68fef408161d?auto=format&fit=crop&w=500&q=80',
        tag: 'Micro-lot 250г',
        options: {
            volumes: ['250г (в зёрнах)', '1кг (в зёрнах)'],
            milks: ['Помол: Фильтр/Пуровер', 'Помол: Эспрессо', 'Помол: Френч-пресс', 'В зёрнах']
        }
    },
    {
        id: 102,
        name: 'Колумбия Уила Супремо',
        category: 'grain',
        description: 'Мытая обработка. Во вкусе: молочный шоколад, карамель, красный апельсин.',
        price: 790,
        image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=500&q=80',
        tag: 'Эспрессо обжарка 250г',
        options: {
            volumes: ['250г (в зёрнах)', '1кг (в зёрнах)'],
            milks: ['Помол: Эспрессо', 'Помол: Турка', 'В зёрнах']
        }
    },
    {
        id: 103,
        name: 'Бразилия Серрадо',
        category: 'grain',
        description: 'Плотное тело, низкая кислотность. Во вкусе: жареный фундук, какао-бобы, нуга.',
        price: 690,
        image: 'https://images.unsplash.com/photo-1587049352847-4a222e784d38?auto=format&fit=crop&w=500&q=80',
        tag: 'Базовая линейка 250г',
        options: {
            volumes: ['250г (в зёрнах)', '1кг (в зёрнах)'],
            milks: ['Помол: Эспрессо', 'Помол: Гейзер', 'В зёрнах']
        }
    },
    {
        id: 104,
        name: 'Гватемала Антигуа',
        category: 'grain',
        description: 'Сбалансированный вкус с нотами пряностей, тёмного шоколада и зелёного яблока.',
        price: 820,
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80',
        tag: 'Single Origin 250г',
        options: {
            volumes: ['250г (в зёрнах)', '1кг (в зёрнах)'],
            milks: ['Помол: Универсальный', 'В зёрнах']
        }
    }
];

let cart = [];

// DOM Elements
const menuGrid = document.getElementById('menuGrid');
const grainsGrid = document.getElementById('grainsGrid');
const menuFilters = document.getElementById('menuFilters');
const cartDrawer = document.getElementById('cartDrawer');
const cartToggle = document.getElementById('cartToggle');
const closeCart = document.getElementById('closeCart');
const cartBadge = document.getElementById('cartBadge');
const cartItemsContainer = document.getElementById('cartItems');
const cartFooter = document.getElementById('cartFooter');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');
const searchToggle = document.getElementById('searchToggle');
const searchModal = document.getElementById('searchModal');
const closeSearch = document.getElementById('closeSearch');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const productModal = document.getElementById('productModal');
const closeModal = document.getElementById('closeModal');
const modalBody = document.getElementById('modalBody');
const toast = document.getElementById('toast');
const toastText = document.getElementById('toastText');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    renderMenu('all');
    renderGrains();
    setupEventListeners();
    setupCounters();
});

// Render Menu Products
function renderMenu(filter) {
    const filtered = filter === 'all' 
        ? menuProducts 
        : menuProducts.filter(p => p.category === filter);
    
    menuGrid.innerHTML = filtered.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="product-tag">${product.tag}</span>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">${product.price} ₽</span>
                    <button class="add-to-cart-btn" aria-label="Добавить ${product.name}" onclick="openProductModal(${product.id})">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Render Grains Catalog
function renderGrains() {
    grainsGrid.innerHTML = grainProducts.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="product-tag">${product.tag}</span>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">${product.price} ₽</span>
                    <button class="add-to-cart-btn" aria-label="Добавить ${product.name}" onclick="openProductModal(${product.id})">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Event Listeners setup
function setupEventListeners() {
    // Filters
    menuFilters.addEventListener('click', (e) => {
        const tabBtn = e.target.closest('.filter-tab');
        if (tabBtn) {
            document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
            tabBtn.classList.add('active');
            renderMenu(tabBtn.dataset.filter);
        }
    });

    // Cart Drawer Toggle
    cartToggle.addEventListener('click', () => cartDrawer.classList.add('open'));
    closeCart.addEventListener('click', () => cartDrawer.classList.remove('open'));

    // Search Modal Toggle
    searchToggle.addEventListener('click', () => {
        searchModal.classList.add('open');
        searchInput.focus();
    });
    closeSearch.addEventListener('click', () => searchModal.classList.remove('open'));
    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) searchModal.classList.remove('open');
    });

    // Search Input handler
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (!query) {
            searchResults.innerHTML = '<p class="search-hint">Начните вводить название сорта или напитка...</p>';
            return;
        }
        const allItems = [...menuProducts, ...grainProducts];
        const matched = allItems.filter(item => item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query));
        
        if (matched.length === 0) {
            searchResults.innerHTML = '<p class="search-hint">Ничего не найдено</p>';
            return;
        }

        searchResults.innerHTML = matched.map(item => `
            <div class="cart-item" style="cursor:pointer;" onclick="openProductModal(${item.id}); searchModal.classList.remove('open');">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>${item.tag}</p>
                </div>
                <span class="cart-item-price">${item.price} ₽</span>
            </div>
        `).join('');
    });

    // Mobile Hamburger Menu
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });

    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navMenu.classList.remove('open'));
    });

    // Locations Route Buttons
    document.querySelectorAll('.loc-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const address = btn.dataset.location || 'кофейне';
            showToast(`Маршрут к кофейне (${address}) успешно построен!`);
        });
    });

    // Modal close
    closeModal.addEventListener('click', () => productModal.classList.remove('open'));
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) productModal.classList.remove('open');
    });

    // Checkout Button
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        showToast('Заказ на самовывоз успешно оформлен! Ожидайте готовности.');
        cart = [];
        updateCartUI();
        cartDrawer.classList.remove('open');
    });

    // Newsletter Form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('newsletterEmail');
            if (emailInput && emailInput.value.trim()) {
                showToast('Промокод на скидку 15% отправлен на ваш email!');
                newsletterForm.reset();
            }
        });
    }
}

// Product Customization Modal Open
window.openProductModal = function(productId) {
    const allItems = [...menuProducts, ...grainProducts];
    const product = allItems.find(p => p.id === productId);
    if (!product) return;

    modalBody.innerHTML = `
        <div class="modal-product-layout">
            <img src="${product.image}" alt="${product.name}">
            <div class="modal-product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <span class="price" id="modalPrice">${product.price} ₽</span>
            </div>
        </div>
        <div class="customization-group">
            <label>Объём / Фасовка:</label>
            <div class="options-grid" id="volumeOptions">
                ${product.options.volumes.map((v, i) => `<button type="button" class="option-chip ${i === 0 ? 'active' : ''}" data-val="${v}">${v}</button>`).join('')}
            </div>
        </div>
        <div class="customization-group">
            <label>Молоко / Помол:</label>
            <div class="options-grid" id="milkOptions">
                ${product.options.milks.map((m, i) => `<button type="button" class="option-chip ${i === 0 ? 'active' : ''}" data-val="${m}">${m}</button>`).join('')}
            </div>
        </div>
        <button type="button" class="primary-btn" style="width: 100%;" id="modalAddToCart">Добавить в корзину</button>
    `;

    // Option selection logic
    let selectedVolume = product.options.volumes[0];
    let selectedMilk = product.options.milks[0];

    document.querySelectorAll('#volumeOptions .option-chip').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('#volumeOptions .option-chip').forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            selectedVolume = e.currentTarget.dataset.val;
        });
    });

    document.querySelectorAll('#milkOptions .option-chip').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('#milkOptions .option-chip').forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            selectedMilk = e.currentTarget.dataset.val;
        });
    });

    document.getElementById('modalAddToCart').onclick = () => {
        addToCart({
            ...product,
            selectedVolume,
            selectedMilk,
            cartId: Date.now() + Math.random()
        });
        productModal.classList.remove('open');
        showToast(`${product.name} добавлен в корзину`);
    };

    productModal.classList.add('open');
}

// Cart Management
function addToCart(item) {
    cart.push(item);
    updateCartUI();
}

window.removeFromCart = function(cartId) {
    cart = cart.filter(item => item.cartId !== cartId);
    updateCartUI();
}

function updateCartUI() {
    cartBadge.textContent = cart.length;
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fa-solid fa-mug-saucer"></i>
                <p>Корзина пуста</p>
                <span>Добавьте любимый кофе или свежее зерно</span>
            </div>
        `;
        cartFooter.style.display = 'none';
        return;
    }

    cartFooter.style.display = 'block';
    let total = 0;

    cartItemsContainer.innerHTML = cart.map(item => {
        total += item.price;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>${item.selectedVolume}, ${item.selectedMilk}</p>
                    <span class="cart-item-price">${item.price} ₽</span>
                </div>
                <div class="cart-item-controls">
                    <button type="button" aria-label="Удалить товар" onclick="removeFromCart(${item.cartId})"><i class="fa-solid fa-trash-can" style="font-size: 11px;"></i></button>
                </div>
            </div>
        `;
    }).join('');

    cartTotalPrice.textContent = `${total} ₽`;
}

// Toast notification
function showToast(text) {
    toastText.textContent = text;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Counter animation with GSAP
function setupCounters() {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        
        group.querySelectorAll('.stat-num').forEach(el => {
            const countTo = parseInt(el.dataset.count, 10);
            const suffix = el.dataset.suffix || '';
            
            ScrollTrigger.create({
                trigger: el,
                start: 'top 85%',
                once: true,
                onEnter: () => {
                    gsap.to({ val: 0 }, {
                        val: countTo,
                        duration: 2,
                        ease: 'power1.out',
                        onUpdate: function() {
                            el.textContent = Math.floor(this.targets()[0].val) + suffix;
                        }
                    });
                }
            });
        });
    }
}