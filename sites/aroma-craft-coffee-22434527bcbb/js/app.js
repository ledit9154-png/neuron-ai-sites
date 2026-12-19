/* Aroma Craft E-commerce Application Logic */

const menuProducts = [
    {
        id: 'drink-1',
        name: 'Фирменный Капучино',
        category: 'espresso',
        price: 320,
        volume: '300 мл',
        desc: 'Двойной ристретто на зерне Эфиопия с шелковистой микропенкой молочного сахара.',
        image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80',
        tag: 'Хит'
    },
    {
        id: 'drink-2',
        name: 'Флэт Уайт',
        category: 'espresso',
        price: 340,
        volume: '220 мл',
        desc: 'Насыщенный двойной шот эспрессо и бархатистое цельное молоко.',
        image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80',
        tag: 'Классика'
    },
    {
        id: 'drink-3',
        name: 'Раф Лаванда-Мед',
        category: 'author',
        price: 410,
        volume: '350 мл',
        desc: 'Авторский напиток на сливках с натуральными соцветиями лаванды и алтайским медом.',
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
        tag: 'Авторский'
    },
    {
        id: 'drink-4',
        name: 'Эспрессо-тоник',
        category: 'author',
        price: 380,
        volume: '400 мл',
        desc: 'Освежающий лонг на основе охлажденного тоника, цитрусового кордиала и двойного эспрессо.',
        image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80',
        tag: 'Лето'
    },
    {
        id: 'drink-5',
        name: 'Фильтр-кофе V60',
        category: 'filter',
        price: 280,
        volume: '350 мл',
        desc: 'Чистая чашка свежего спешелти зерна недели с ярким фруктовым профилем.',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
        tag: 'Спешелти'
    },
    {
        id: 'drink-6',
        name: 'Аэропресс',
        category: 'filter',
        price: 300,
        volume: '300 мл',
        desc: 'Плотное тело напитка с богатой ароматикой и сбалансированной кислотностью.',
        image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80',
        tag: 'Крафт'
    },
    {
        id: 'drink-7',
        name: 'Матча Латте на кокосовом',
        category: 'author',
        price: 390,
        volume: '350 мл',
        desc: 'Церемониальная органическая японская матча с нежным кокосовым молоком без сахара.',
        image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80',
        tag: 'Bio'
    },
    {
        id: 'drink-8',
        name: 'Баскский чизкейк',
        category: 'desserts',
        price: 360,
        volume: '150 г',
        desc: 'Нежнейший сливочный десерт с карамелизированной корочкой по авторскому рецепту.',
        image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80',
        tag: 'Десерт'
    },
    {
        id: 'drink-9',
        name: 'Мимоза с малиной и фисташкой',
        category: 'desserts',
        price: 340,
        volume: '130 г',
        desc: 'Воздушный бисквит, мусс из белого шоколада и свежая малина.',
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
        tag: 'Десерт'
    }
];

const beanProducts = [
    {
        id: 'bean-1',
        name: 'Эфиопия Иргачефф (250г)',
        origin: 'Эфиопия, Сидамо',
        notes: 'Жасмин, бергамот, спелый персик',
        roast: 'Светлая (Фильтр)',
        price: 650,
        image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&q=80',
        desc: 'Яркое моносортное зерно класса Specialty. Идеально раскрывается в воронке V60 или капельной кофеварке. Прямые поставки от фермеров.'
    },
    {
        id: 'bean-2',
        name: 'Колумбия Уила (250г)',
        origin: 'Колумбия, Уила',
        notes: 'Молочный шоколад, фундук, красное яблоко',
        roast: 'Средняя (Эспрессо)',
        price: 620,
        image: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&w=600&q=80',
        desc: 'Сбалансированный бленд с плотным телом и приятной шоколадной сладостью. Прекрасно сочетается с молоком в капучино и латте.'
    },
    {
        id: 'bean-3',
        name: 'Гватемала Антигуа (250г)',
        origin: 'Гватемала, Антигуа',
        notes: 'Пряности, карамель, темный шоколад',
        roast: 'Средняя (Универсал)',
        price: 680,
        image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80',
        desc: 'Зерна с вулканических склонов Антигуа. Обладают глубоким ароматом пряностей, карамели и благородным долгим послевкусием.'
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('aroma_cart')) || [];

// DOM Elements
const menuGrid = document.getElementById('menuGrid');
const beansGrid = document.getElementById('beansGrid');
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartOpenBtn = document.getElementById('cartOpenBtn');
const cartCloseBtn = document.getElementById('cartCloseBtn');
const cartBadge = document.getElementById('cartBadge');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');
const mobileToggle = document.getElementById('mobileToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
const menuSearch = document.getElementById('menuSearch');
const tabBtns = document.querySelectorAll('.tab-btn');
const bookingForm = document.getElementById('bookingForm');
const toastNotification = document.getElementById('toastNotification');
const toastMessage = document.getElementById('toastMessage');

const productModalBackdrop = document.getElementById('productModalBackdrop');
const productModal = document.getElementById('productModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalContentGrid = document.getElementById('modalContentGrid');
const workStatusText = document.getElementById('workStatusText');

// Check working hours dynamically
function checkWorkStatus() {
    if (!workStatusText) return;
    const now = new Date();
    const day = now.getDay(); // 0 is Sunday, 6 is Saturday
    const hour = now.getHours();
    
    let isOpen = false;
    let closeTime = '22:00';
    
    if (day === 0 || day === 6) {
        // Weekend: 09:00 - 23:00
        if (hour >= 9 && hour < 23) {
            isOpen = true;
        }
        closeTime = '23:00';
    } else {
        // Weekday: 08:00 - 22:00
        if (hour >= 8 && hour < 22) {
            isOpen = true;
        }
        closeTime = '22:00';
    }

    const dot = document.querySelector('.status-dot');
    if (isOpen) {
        workStatusText.textContent = `Открыто до ${closeTime}`;
        if (dot) dot.classList.remove('closed');
    } else {
        workStatusText.textContent = `Закрыто (откроется в ${day === 0 || day === 6 ? '09:00' : '08:00'})`;
        if (dot) dot.classList.add('closed');
    }
}

// Render Menu
function renderMenu(category = 'espresso', searchQuery = '') {
    if (!menuGrid) return;
    
    let filtered = menuProducts.filter(item => {
        const matchesCategory = category === 'all' || item.category === category;
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              item.desc.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        menuGrid.innerHTML = `<div class="cart-empty" style="grid-column: 1/-1;">Ничего не найдено по вашему запросу</div>`;
        return;
    }

    menuGrid.innerHTML = filtered.map(item => `
        <div class="product-card">
            <div class="product-img-wrap" data-id="${item.id}" role="button" tabindex="0" aria-label="Посмотреть детали ${item.name}">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="product-tag">${item.tag}</span>
            </div>
            <div class="product-content">
                <div>
                    <div class="product-title-row">
                        <h3 data-id="${item.id}" role="button" tabindex="0">${item.name}</h3>
                        <span class="product-price">${item.price} ₽</span>
                    </div>
                    <p class="product-desc">${item.desc}</p>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 15px;">
                    <span style="font-size: 0.85rem; color: var(--text-muted);">${item.volume}</span>
                    <button type="button" class="btn-sm add-to-cart-btn" data-id="${item.id}">В корзину</button>
                </div>
            </div>
        </div>
    `).join('');

    attachProductCardListeners();
}

// Render Beans
function renderBeans() {
    if (!beansGrid) return;

    beansGrid.innerHTML = beanProducts.map(bean => `
        <div class="bean-card">
            <div>
                <div class="bean-origin">${bean.origin}</div>
                <h3 data-id="${bean.id}" role="button" tabindex="0" style="cursor: pointer;">${bean.name}</h3>
                <p class="bean-notes">Дескрипторы: ${bean.notes}</p>
                <div class="bean-specs">
                    <div class="bean-spec">Обжарка: <span>${bean.roast}</span></div>
                </div>
            </div>
            <div class="bean-footer">
                <span class="product-price">${bean.price} ₽</span>
                <button type="button" class="btn-sm add-to-cart-btn" data-id="${bean.id}">В корзину</button>
            </div>
        </div>
    `).join('');

    attachProductCardListeners();
}

// Product Modal Details
function openProductModal(id) {
    let allProducts = [...menuProducts, ...beanProducts];
    let product = allProducts.find(p => p.id === id);
    if (!product) return;

    modalContentGrid.innerHTML = `
        <div>
            <img src="${product.image}" alt="${product.name}" class="modal-img">
        </div>
        <div class="modal-details">
            <span class="tag" style="color: var(--bio-green); font-weight: 700; font-size: 0.8rem; text-transform: uppercase; margin-bottom: 8px; display: inline-block;">${product.category || product.origin || 'Спешелти'}</span>
            <h3>${product.name}</h3>
            <span class="modal-price">${product.price} ₽ ${product.volume ? '/ ' + product.volume : '/ 250г'}</span>
            <p>${product.desc || 'Свежеобжаренный продукт высшего качества из нашей коллекции.'}</p>
            <button type="button" class="btn btn-primary full-width add-to-cart-btn" data-id="${product.id}">Добавить в корзину</button>
        </div>
    `;

    productModalBackdrop.classList.add('open');
    attachProductCardListeners();
}

function closeProductModal() {
    if (productModalBackdrop) {
        productModalBackdrop.classList.remove('open');
    }
}

// Cart Operations
function addToCart(id) {
    let allProducts = [...menuProducts, ...beanProducts];
    let product = allProducts.find(p => p.id === id);
    if (!product) return;

    let existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();
    showToast(`Товар «${product.name}» добавлен в корзину`);
    closeProductModal();
}

function updateQuantity(id, change) {
    let item = cart.find(i => i.id === id);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== id);
    }

    saveCart();
    updateCartUI();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('aroma_cart', JSON.stringify(cart));
}

function updateCartUI() {
    let totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    let totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (cartBadge) {
        cartBadge.textContent = totalCount;
        cartBadge.style.display = totalCount > 0 ? 'flex' : 'none';
    }

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<div class="cart-empty">Ваша корзина пока пуста</div>`;
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 8px;">
                <div class="cart-item-info" style="flex-grow: 1; padding: 0 10px;">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">${item.price} ₽</div>
                </div>
                <div class="cart-item-controls">
                    <button type="button" class="qty-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
                    <span style="font-size: 0.9rem; font-weight: 600; width: 20px; text-align: center;">${item.quantity}</span>
                    <button type="button" class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                    <button type="button" class="cart-item-remove" onclick="removeFromCart('${item.id}')" aria-label="Удалить">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                </div>
            </div>
        `).join('');
    }

    if (cartTotalPrice) {
        cartTotalPrice.textContent = `${totalPrice.toLocaleString()} ₽`;
    }
}

function attachProductCardListeners() {
    document.querySelectorAll('.add-to-cart-btn, .add-quick-btn').forEach(btn => {
        btn.onclick = (e) => {
            const id = e.currentTarget.getAttribute('data-id');
            addToCart(id);
        };
    });

    document.querySelectorAll('.product-img-wrap, .product-title-row h3, .bean-card h3').forEach(el => {
        el.onclick = (e) => {
            const id = e.currentTarget.getAttribute('data-id') || e.currentTarget.closest('[data-id]')?.getAttribute('data-id');
            if (id) openProductModal(id);
        };
    });
}

// Toast Notification
function showToast(message) {
    if (!toastNotification || !toastMessage) return;
    toastMessage.textContent = message;
    toastNotification.classList.add('show');
    setTimeout(() => {
        toastNotification.classList.remove('show');
    }, 3000);
}

// Event Listeners & UI Interactions
document.addEventListener('DOMContentLoaded', () => {
    renderMenu('espresso');
    renderBeans();
    updateCartUI();
    checkWorkStatus();

    // Cart Drawer Toggle
    if (cartOpenBtn && cartDrawer && cartBackdrop) {
        cartOpenBtn.onclick = () => {
            cartDrawer.classList.add('open');
            cartBackdrop.classList.add('open');
        };
    }

    if (cartCloseBtn && cartDrawer && cartBackdrop) {
        cartCloseBtn.onclick = () => {
            cartDrawer.classList.remove('open');
            cartBackdrop.classList.remove('open');
        };
    }

    if (cartBackdrop && cartDrawer) {
        cartBackdrop.onclick = () => {
            cartDrawer.classList.remove('open');
            cartBackdrop.classList.remove('open');
        };
    }

    // Product Modal Close
    if (modalCloseBtn && productModalBackdrop) {
        modalCloseBtn.onclick = closeProductModal;
        productModalBackdrop.onclick = (e) => {
            if (e.target === productModalBackdrop) closeProductModal();
        };
    }

    // Mobile Navigation Drawer Toggle
    if (mobileToggle && mobileDrawer) {
        mobileToggle.onclick = () => {
            mobileDrawer.classList.toggle('open');
            mobileToggle.classList.toggle('active');
        };

        document.querySelectorAll('.mobile-link').forEach(link => {
            link.onclick = () => {
                mobileDrawer.classList.remove('open');
                mobileToggle.classList.remove('active');
            };
        });
    }

    // Menu Tabs Filtering
    let currentCategory = 'espresso';
    tabBtns.forEach(btn => {
        btn.onclick = (e) => {
            tabBtns.forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            currentCategory = e.currentTarget.getAttribute('data-category');
            renderMenu(currentCategory, menuSearch ? menuSearch.value : '');
        };
    });

    // Menu Search
    if (menuSearch) {
        menuSearch.oninput = (e) => {
            renderMenu(currentCategory, e.target.value);
        };
    }

    // Checkout Simulation
    if (checkoutBtn) {
        checkoutBtn.onclick = () => {
            if (cart.length === 0) {
                showToast('Ваша корзина пуста');
                return;
            }
            alert('Спасибо за заказ! Заказ на самовывоз успешно оформлен. Мы ждем вас в Aroma Craft!');
            cart = [];
            saveCart();
            updateCartUI();
            cartDrawer.classList.remove('open');
            cartBackdrop.classList.remove('open');
        };
    }

    // Masterclass and Subscription Buttons
    document.querySelectorAll('.book-masterclass-btn, .subscribe-box-btn').forEach(btn => {
        btn.onclick = (e) => {
            const title = e.currentTarget.getAttribute('data-title');
            alert(`Заявка принята! Вы выбрали: «${title}». Наш менеджер свяжется с вами для подтверждения.`);
        };
    });

    // Booking Form Submission
    if (bookingForm) {
        bookingForm.onsubmit = (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('bookName');
            const phoneInput = document.getElementById('bookPhone');
            const dateInput = document.getElementById('bookDate');
            
            if (!nameInput.value.trim() || !phoneInput.value.trim() || !dateInput.value) {
                showToast('Пожалуйста, заполните все обязательные поля формы бронирования.');
                return;
            }

            showToast(`Спасибо, ${nameInput.value}! Столик успешно забронирован.`);
            bookingForm.reset();
        };
    }
});
