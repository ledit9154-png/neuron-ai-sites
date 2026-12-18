// Aroma & Craft Interactive JS

// Product Catalog Data
const coffeeProducts = [
    {
        id: 1,
        name: "Эфиопия Иргачеффе Натуральная",
        origin: "Эфиопия",
        region: "Иргачеффе",
        process: "Натуральная",
        roast: "filter",
        notes: "Персик, жасмин, бергамот",
        weight: "250 г",
        price: 890,
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 2,
        name: "Колумбия Уила Спешелти",
        origin: "Колумбия",
        region: "Уила",
        process: "Мытая",
        roast: "espresso",
        notes: "Молочный шоколад, фундук, яблоко",
        weight: "250 г",
        price: 820,
        image: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 3,
        name: "Бразилия Серрадо Классик",
        origin: "Бразилия",
        region: "Минас-Жерайс",
        process: "Натуральная",
        roast: "espresso",
        notes: "Жареный миндаль, какао, карамель",
        weight: "250 г",
        price: 750,
        image: "https://images.unsplash.com/photo-1587049352847-4a222e784d38?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 4,
        name: "Кения Ньери Эстейт",
        origin: "Кения",
        region: "Ньери",
        process: "Мытая",
        roast: "filter",
        notes: "Черная смородина, грейпфрут, лайм",
        weight: "250 г",
        price: 950,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 5,
        name: "Гватемала Антигуа Вулканик",
        origin: "Гватемала",
        region: "Антигуа",
        process: "Мытая",
        roast: "espresso",
        notes: "Темный шоколад, апельсиновая цедра, специи",
        weight: "250 г",
        price: 860,
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 6,
        name: "Коста-Рика Тарразу Анаэробная",
        origin: "Коста-Рика",
        region: "Тарразу",
        process: "Анаэробная",
        roast: "filter",
        notes: "Красное яблоко, корица, ваниль",
        weight: "250 г",
        price: 990,
        image: "https://images.unsplash.com/photo-1587049352847-4a222e784d38?auto=format&fit=crop&q=80&w=800"
    }
];

// Coffee Shop Menu Data
const coffeeShopMenu = {
    author: [
        { name: "Лавандовый Раф", desc: "Эспрессо, сливки 11%, лавандовый сироп собственного приготовления", price: 380 },
        { name: "Цитрусовый Раф", desc: "Двойной эспрессо, цедра апельсина, тростниковый сахар, сливки", price: 390 },
        { name: "Флэт Уайт на кокосовом", desc: "Ристретто, взбитое кокосовое молоко без сахара", price: 360 },
        { name: "Бреве с ванилью", desc: "Эспрессо, прогретые сливки и молоко 1:1, ванильный экстракт", price: 370 }
    ],
    classic: [
        { name: "Эспрессо / Американо", desc: "На нашем зерне Бразилия Серрадо", price: 200 },
        { name: "Капучино (300 мл)", desc: "Классический баланс эспрессо и бархатной молочной пены", price: 310 },
        { name: "Латте (400 мл)", desc: "Мягкий молочный кофейный напиток", price: 340 },
        { name: "Фильтр-кофе (Batch brew)", desc: "Свежий спешелти кофе из воронки каждые 2 часа", price: 250 }
    ],
    tea: [
        { name: "Церемониальная Матча Латте", desc: "Японская зеленая матка высшего сорта на альтернативном молоке", price: 420 },
        { name: "Матча Тоник", desc: "Освежающий микс матчи, тоника и сока лайма со льдом", price: 440 },
        { name: "Таежный сбор", desc: "Черный чай с шишками, можжевельником и таежными травами", price: 320 },
        { name: "Облепиховый с розмарином", desc: "Ягодный чай с пюре облепихи, медом и веточкой свежего розмарина", price: 350 }
    ],
    bakery: [
        { name: "Миндальный круассан", desc: "С хрустящей корочкой, заварным кремом и миндальными лепестками", price: 320 },
        { name: "Классический круассан на сливочном масле", desc: "Выпекаем каждые утро в 8:00 по французскому рецепту", price: 220 },
        { name: "Морковный маффин с грецким орехом", desc: "Влажный пряный кекс с творожным кремом", price: 280 },
        { name: "Сырники с фермерской сметаной", desc: "Подаем с ягодным кули из малины и мятой", price: 410 }
    ]
};

// Cart State
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const menuGrid = document.getElementById('menu-grid');
const searchInput = document.getElementById('search-input');
const filterBtns = document.querySelectorAll('.filter-btn');
const menuTabs = document.querySelectorAll('.menu-tab');
const cartBtn = document.getElementById('cart-btn');
const cartClose = document.getElementById('cart-close');
const cartDrawer = document.getElementById('cart-drawer');
const cartItemsContainer = document.getElementById('cart-items');
const cartEmpty = document.getElementById('cart-empty');
const cartFooter = document.getElementById('cart-footer');
const cartTotal = document.getElementById('cart-total');
const cartBadge = document.getElementById('cart-badge');
const toast = document.getElementById('toast');
const toastText = document.getElementById('toast-text');
const menuToggle = document.getElementById('menu-toggle');
const menuClose = document.getElementById('menu-close');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(coffeeProducts);
    renderMenu('author');
    setupEventListeners();
    setupCounters();
});

// Render Products Catalog
function renderProducts(items) {
    if (!productsGrid) return;
    productsGrid.innerHTML = '';
    
    const emptyCatalog = document.getElementById('empty-catalog');
    if (items.length === 0) {
        emptyCatalog.classList.remove('hidden');
        return;
    } else {
        emptyCatalog.classList.add('hidden');
    }

    items.forEach(product => {
        const card = document.createElement('div');
        card.className = 'bg-[#26201D] border border-[#3A322E] rounded-3xl overflow-hidden shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col';
        card.innerHTML = `
            <div class="relative h-60 overflow-hidden group">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                <div class="absolute top-4 left-4 bg-[#141110]/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-[#D4A373] border border-[#3A322E]">
                    ${product.origin}
                </div>
                <div class="absolute top-4 right-4 bg-[#BC6C25] text-white px-3 py-1 rounded-full text-xs font-bold">
                    ${product.weight}
                </div>
            </div>
            <div class="p-6 flex-1 flex flex-col justify-between">
                <div>
                    <div class="text-xs text-[#A39B95] mb-1">Способ: <span class="text-[#F4F1DE]">${product.process}</span> | Обжарка: <span class="text-[#F4F1DE]">${product.roast === 'filter' ? 'Фильтр' : 'Эспрессо'}</span></div>
                    <h3 class="font-['Playfair_Display'] text-xl font-bold text-[#F4F1DE] mb-2">${product.name}</h3>
                    <p class="text-xs text-[#A39B95] mb-4">Ноты: ${product.notes}</p>
                </div>
                <div class="flex items-center justify-between pt-4 border-t border-[#3A322E]">
                    <span class="text-xl font-bold text-[#D4A373]">${product.price} ₽</span>
                    <button onclick="addToCart('${product.name}', ${product.price}, '${product.image}')" class="px-5 py-2.5 rounded-full bg-[#D4A373] text-[#141110] font-bold text-xs hover:brightness-110 active:scale-95 transition-all">
                        В корзину
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

// Render Menu
function renderMenu(category) {
    if (!menuGrid) return;
    menuGrid.innerHTML = '';
    const items = coffeeShopMenu[category] || [];
    
    items.forEach(item => {
        const row = document.createElement('div');
        row.className = 'p-5 rounded-2xl bg-[#26201D] border border-[#3A322E] flex items-center justify-between gap-4 hover:border-[#D4A373]/50 transition-colors';
        row.innerHTML = `
            <div class="flex-1">
                <h4 class="font-['Playfair_Display'] text-lg font-bold text-[#F4F1DE]">${item.name}</h4>
                <p class="text-xs text-[#A39B95] mt-1">${item.desc}</p>
            </div>
            <div class="text-right">
                <span class="text-lg font-bold text-[#D4A373]">${item.price} ₽</span>
                <button onclick="addToCart('${item.name}', ${item.price}, 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=400')" class="block mt-2 px-3 py-1.5 rounded-full bg-[#1A1513] border border-[#3A322E] text-xs font-semibold text-[#F4F1DE] hover:border-[#D4A373] transition-all">
                    + Заказать
                </button>
            </div>
        `;
        menuGrid.appendChild(row);
    });
}

// Event Listeners Setup
function setupEventListeners() {
    // Search filter
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const activeFilterBtn = document.querySelector('.filter-btn.active');
            const currentFilter = activeFilterBtn ? activeFilterBtn.dataset.filter : 'all';
            
            filterAndSearchProducts(currentFilter, term);
        });
    }

    // Catalog filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => {
                b.classList.remove('active', 'bg-[#D4A373]', 'text-[#141110]');
                b.classList.add('text-[#A39B95]');
            });
            e.target.classList.add('active', 'bg-[#D4A373]', 'text-[#141110]');
            e.target.classList.remove('text-[#A39B95]');
            
            const filter = e.target.dataset.filter;
            const term = searchInput ? searchInput.value.toLowerCase() : '';
            filterAndSearchProducts(filter, term);
        });
    });

    // Menu tabs
    menuTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            menuTabs.forEach(t => {
                t.classList.remove('active', 'bg-[#D4A373]', 'text-[#141110]', 'shadow-md');
                t.classList.add('bg-[#26201D]', 'text-[#A39B95]', 'border', 'border-[#3A322E]');
            });
            e.target.classList.add('active', 'bg-[#D4A373]', 'text-[#141110]', 'shadow-md');
            e.target.classList.remove('bg-[#26201D]', 'text-[#A39B95]', 'border', 'border-[#3A322E]');
            
            renderMenu(e.target.dataset.category);
        });
    });

    // Cart Drawer Open/Close
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            cartDrawer.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });
    }

    if (cartClose) {
        cartClose.addEventListener('click', () => {
            cartDrawer.classList.add('hidden');
            document.body.style.overflow = 'auto';
        });
    }

    // Mobile menu
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.remove('translate-x-full');
            document.body.style.overflow = 'hidden';
        });
    }

    if (menuClose) {
        menuClose.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
            document.body.style.overflow = 'auto';
        });
    }

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
            document.body.style.overflow = 'auto';
        });
    });

    // Flavor Calculator Form Submission
    const flavorForm = document.getElementById('flavor-form');
    if (flavorForm) {
        flavorForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const method = flavorForm.querySelector('input[name="method"]:checked').value;
            const taste = flavorForm.querySelector('input[name="taste"]:checked').value;
            
            let recommended = coffeeProducts[0];
            if (method === 'espresso') recommended = coffeeProducts[1];
            if (taste === 'nutty') recommended = coffeeProducts[2];
            if (taste === 'berry') recommended = coffeeProducts[5];

            const resultBox = document.getElementById('calculator-result');
            document.getElementById('result-img').src = recommended.image;
            document.getElementById('result-title').textContent = recommended.name;
            document.getElementById('result-desc').textContent = `Идеально для метода (${method}) с нотами: ${recommended.notes}. Цена: ${recommended.price} ₽`;
            
            const addBtn = document.getElementById('result-add-btn');
            addBtn.onclick = () => addToCart(recommended.name, recommended.price, recommended.image);
            
            resultBox.classList.remove('hidden');
            resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    }

    // Booking Form Submission
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            bookingForm.classList.add('hidden');
            document.getElementById('booking-success').classList.remove('hidden');
        });
    }
}

// Filter and Search combined
function filterAndSearchProducts(filter, term) {
    let result = coffeeProducts;
    if (filter !== 'all') {
        result = result.filter(p => p.roast === filter);
    }
    if (term) {
        result = result.filter(p => p.name.toLowerCase().includes(term) || p.origin.toLowerCase().includes(term) || p.notes.toLowerCase().includes(term));
    }
    renderProducts(result);
}

// Cart Management Functions
function addToCart(name, price, image) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, image, quantity: 1 });
    }
    updateCartUI();
    showToast(`Товар «${name}» добавлен в корзину`);
}

function quickAddToCart(name, price, image) {
    addToCart(name, price, image);
}

function updateQuantity(name, delta) {
    const item = cart.find(i => i.name === name);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.name !== name);
        }
    }
    updateCartUI();
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (totalCount > 0) {
        cartBadge.textContent = totalCount;
        cartBadge.classList.remove('scale-0');
    } else {
        cartBadge.classList.add('scale-0');
    }

    if (!cartItemsContainer) return;
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartEmpty.classList.remove('hidden');
        cartFooter.classList.add('hidden');
        return;
    }

    cartEmpty.classList.add('hidden');
    cartFooter.classList.remove('hidden');

    cart.forEach(item => {
        const row = document.createElement('div');
        row.className = 'flex items-center gap-4 p-3 rounded-2xl bg-[#26201D] border border-[#3A322E]';
        row.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover">
            <div class="flex-1">
                <h4 class="font-semibold text-sm text-[#F4F1DE]">${item.name}</h4>
                <div class="text-xs text-[#D4A373] mt-1">${item.price} ₽</div>
            </div>
            <div class="flex items-center gap-2">
                <button onclick="updateQuantity('${item.name}', -1)" class="w-7 h-7 rounded-lg bg-[#1A1513] border border-[#3A322E] text-xs font-bold text-[#F4F1DE] hover:border-[#D4A373]">-</button>
                <span class="text-sm font-semibold w-5 text-center">${item.quantity}</span>
                <button onclick="updateQuantity('${item.name}', 1)" class="w-7 h-7 rounded-lg bg-[#1A1513] border border-[#3A322E] text-xs font-bold text-[#F4F1DE] hover:border-[#D4A373]">+</button>
            </div>
        `;
        cartItemsContainer.appendChild(row);
    });

    cartTotal.textContent = `${totalPrice} ₽`;
}

function checkoutCart() {
    alert('Демонстрация заказа: спасибо за оформление! В реальном проекте здесь происходит интеграция с эквайрингом.');
    cart = [];
    updateCartUI();
    cartDrawer.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Toast Notification
function showToast(text) {
    if (!toast || !toastText) return;
    toastText.textContent = text;
    toast.classList.remove('translate-y-24', 'opacity-0');
    setTimeout(() => {
        toast.classList.add('translate-y-24', 'opacity-0');
    }, 3000);
}

// Reset Booking Form
function resetBookingForm() {
    const form = document.getElementById('booking-form');
    const success = document.getElementById('booking-success');
    if (form && success) {
        form.reset();
        form.classList.remove('hidden');
        success.classList.add('hidden');
    }
}

// Animated Numbers (GSAP or fallback)
function setupCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const countTo = parseInt(target.getAttribute('data-count'));
                const suffix = target.getAttribute('data-suffix') || '';
                
                let current = 0;
                const increment = Math.ceil(countTo / 30);
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= countTo) {
                        target.textContent = countTo + suffix;
                        clearInterval(timer);
                    } else {
                        target.textContent = current + suffix;
                    }
                }, 40);
                
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
}
