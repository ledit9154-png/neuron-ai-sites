/* Данные кофейни */
const menuData = {
    espresso: [
        {
            id: "e1",
            name: "Flat White",
            vol: "200 мл",
            price: 280,
            desc: "Двойной ристретто с бархатистой вспененной молочной текстурой.",
            image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&q=80&w=600"
        },
        {
            id: "e2",
            name: "Капучино",
            vol: "300 мл",
            price: 260,
            desc: "Классический баланс эспрессо, сладкого молока и нежной пенки.",
            image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600"
        },
        {
            id: "e3",
            name: "Раф Цитрусовый Лаванда",
            vol: "350 мл",
            price: 340,
            desc: "Авторские сливки с лавандовым сиропом собственной варки и цедрой апельсина.",
            image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600"
        },
        {
            id: "e4",
            name: "Эспрессо Доппио",
            vol: "60 мл",
            price: 200,
            desc: "Плотный двойной эспрессо с нотками темного шоколада и цитрусовой кислинкой.",
            image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=600"
        }
    ],
    filter: [
        {
            id: "f1",
            name: "V60 Эфиопия Иргачефф",
            vol: "350 мл",
            price: 310,
            desc: "Яркий цветочный профиль с нотками бергамота, жасмина и спелого персика.",
            image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600"
        },
        {
            id: "f2",
            name: "Аэропресс Колумбия",
            vol: "300 мл",
            price: 290,
            desc: "Плотное тело напитка, сладкие ноты молочного шоколада и карамели.",
            image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=600"
        },
        {
            id: "f3",
            name: "Кемекс Гватемала",
            vol: "400 мл",
            price: 330,
            desc: "Чистый сбалансированный вкус с оттенками печеного яблока и фундука.",
            image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600"
        }
    ],
    author: [
        {
            id: "a1",
            name: "Бамбл Кофе",
            vol: "400 мл",
            price: 360,
            desc: "Освежающий слоистый коктейль на основе апельсинового фреша и эспрессо.",
            image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=80&w=600"
        },
        {
            id: "a2",
            name: "Пряный Раф с Халвой",
            vol: "350 мл",
            price: 380,
            desc: "Уникальный десертный напиток с добавлением тахини и кусочков халвы.",
            image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=600"
        }
    ],
    food: [
        {
            id: "fd1",
            name: "Круассан миндальный",
            vol: "120 г",
            price: 240,
            desc: "С хрустящей корочкой, нежным миндальным кремом и лепестками миндаля.",
            image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600"
        },
        {
            id: "fd2",
            name: "Авокадо тост с яйцом пашот",
            vol: "250 г",
            price: 420,
            desc: "На зерновом ремесленном хлебе с крем-чизом, спелым авокадо и семенами.",
            image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=600"
        },
        {
            id: "fd3",
            name: "Сырники из фермерского творога",
            vol: "220 г",
            price: 380,
            desc: "Подаются с домашней сметаной и ягодным кули из малины и смородины.",
            image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&q=80&w=600"
        }
    ]
};

const beansData = [
    {
        id: "b1",
        origin: "Эфиопия • Мытая обработка",
        name: "Yirgacheffe Grade 1",
        notes: "Жасмин, бергамот, персик",
        desc: "Легкое тело, яркая фруктовая кислотность и долгое чайное послевкусие.",
        price: 950
    },
    {
        id: "b2",
        origin: "Колумбия • Натуральная",
        name: "Huila San Agustin",
        notes: "Молочный шоколад, фундук, карамель",
        desc: "Сбалансированный плотный сорт с нотками обжаренных орехов и сладостью какао.",
        price: 890
    },
    {
        id: "b3",
        origin: "Кения • Хани",
        name: "Nyeri Hill AA",
        notes: "Черная смородина, лайм, тростниковый сахар",
        desc: "Выразительный ягодный профиль с сочной цитрусовой кислотностью.",
        price: 1050
    }
];

/* Состояние корзины */
let cart = JSON.parse(localStorage.getItem('aroma_cart')) || [];

/* Рендеринг меню */
function renderMenu(category) {
    const grid = document.getElementById('menuGrid');
    if (!grid) return;
    const items = menuData[category] || [];
    
    grid.innerHTML = items.map(item => `
        <div class="card">
            <div class="card-img">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
            </div>
            <div class="card-body">
                <div class="card-title-row">
                    <h3>${item.name}</h3>
                    <span class="card-vol">${item.vol}</span>
                </div>
                <p class="card-desc">${item.desc}</p>
                <div class="card-footer">
                    <span class="card-price">${item.price} ₽</span>
                    <button class="btn-primary add-to-cart-btn" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}">
                        В корзину
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const { id, name, price } = e.target.dataset;
            addToCart({ id, name, price: Number(price), type: 'menu' });
        });
    });
}

/* Рендеринг зерен */
function renderBeans() {
    const grid = document.getElementById('beansGrid');
    if (!grid) return;
    
    grid.innerHTML = beansData.map(bean => `
        <div class="bean-card">
            <div class="bean-origin">${bean.origin}</div>
            <h3 class="bean-title">${bean.name}</h3>
            <div class="bean-notes">${bean.notes}</div>
            <p class="bean-desc">${bean.desc}</p>
            <div class="bean-options">
                <label for="grind-${bean.id}">Помол:</label>
                <select id="grind-${bean.id}" aria-label="Степень помола для ${bean.name}" class="grind-select">
                    <option value="Цельное зерно">Цельное зерно</option>
                    <option value="Под эспрессо">Под эспрессо</option>
                    <option value="Под фильтр / V60">Под фильтр / V60</option>
                    <option value="Под френч-пресс">Под френч-пресс</option>
                    <option value="Под турку">Под турку</option>
                </select>
            </div>
            <div class="bean-footer">
                <span class="card-price">${bean.price} ₽ <small style="font-size:0.8rem; color:var(--muted-brass)">/ 250г</small></span>
                <button class="btn-primary add-bean-btn" data-id="${bean.id}" data-name="${bean.name}" data-price="${bean.price}">
                    Купить зерно
                </button>
            </div>
        </div>
    `).join('');

    document.querySelectorAll('.add-bean-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const { id, name, price } = e.target.dataset;
            const selectEl = document.getElementById(`grind-${id}`);
            const grindType = selectEl ? selectEl.value : 'Цельное зерно';
            addToCart({ 
                id: `${id}-${grindType}`,
                name: `${name} (${grindType})`,
                price: Number(price), 
                type: 'bean' 
            });
        });
    });
}

/* Управление корзиной */
function addToCart(item) {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    updateCartState();
    showToast(`Товар "${item.name}" добавлен в корзину`);
}

function updateCartState() {
    localStorage.setItem('aroma_cart', JSON.stringify(cart));
    
    const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
    const badge = document.getElementById('cartBadge');
    if (badge) badge.textContent = totalCount;
    
    renderCartModal();
}

function renderCartModal() {
    const container = document.getElementById('cartItemsContainer');
    const totalPriceEl = document.getElementById('cartTotalPrice');
    
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = `<p style="text-align: center; color: var(--muted-brass); padding: 40px 0;">Ваша корзина пуста</p>`;
        if (totalPriceEl) totalPriceEl.textContent = '0 ₽';
        return;
    }
    
    let totalSum = 0;
    
    container.innerHTML = cart.map(item => {
        const itemSum = item.price * item.qty;
        totalSum += itemSum;
        return `
            <div class="cart-item-row">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span>${item.price} ₽ × ${item.qty}</span>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" type="button" aria-label="Уменьшить количество" onclick="changeQty('${item.id}', -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" type="button" aria-label="Увеличить количество" onclick="changeQty('${item.id}', 1)">+</button>
                </div>
            </div>
        `;
    }).join('');
    
    if (totalPriceEl) totalPriceEl.textContent = `${totalSum} ₽`;
}

window.changeQty = function(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        updateCartState();
    }
};

/* Toast уведомления */
function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

/* Инициализация интерфейса и событий */
document.addEventListener('DOMContentLoaded', () => {
    // Рендер меню и зерен
    renderMenu('espresso');
    renderBeans();
    updateCartState();

    // Табы меню
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderMenu(e.target.dataset.cat);
        });
    });

    // Управление модальным окном корзины
    const cartModal = document.getElementById('cartModal');
    const cartTrigger = document.getElementById('cartTrigger');
    const closeCartModal = document.getElementById('closeCartModal');
    const cartBackdrop = document.getElementById('cartBackdrop');

    if (cartTrigger) {
        cartTrigger.addEventListener('click', () => cartModal.classList.add('active'));
    }
    if (closeCartModal) {
        closeCartModal.addEventListener('click', () => cartModal.classList.remove('active'));
    }
    if (cartBackdrop) {
        cartBackdrop.addEventListener('click', () => cartModal.classList.remove('active'));
    }

    // Управление модальным окном бронирования
    const bookingModal = document.getElementById('bookingModal');
    const openBookingModal = document.getElementById('openBookingModal');
    const closeBookingModal = document.getElementById('closeBookingModal');
    const bookingBackdrop = document.getElementById('bookingBackdrop');

    if (openBookingModal) {
        openBookingModal.addEventListener('click', () => bookingModal.classList.add('active'));
    }
    if (closeBookingModal) {
        closeBookingModal.addEventListener('click', () => bookingModal.classList.remove('active'));
    }
    if (bookingBackdrop) {
        bookingBackdrop.addEventListener('click', () => bookingModal.classList.remove('active'));
    }

    // Обработка форм с демо-оповещением (без отправки на несуществующий сервер)
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Столик успешно забронирован! (Демо-режим)');
            bookingForm.reset();
        });
    }

    const modalBookingForm = document.getElementById('modalBookingForm');
    if (modalBookingForm) {
        modalBookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Столик успешно забронирован! (Демо-режим)');
            bookingModal.classList.remove('active');
            modalBookingForm.reset();
        });
    }

    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showToast('Ваша корзина пуста');
                return;
            }
            showToast('Заказ успешно оформлен! Спасибо за покупку в Aroma & Craft (Демо)');
            cart = [];
            updateCartState();
            cartModal.classList.remove('active');
        });
    }

    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Вы успешно подписаны на секретные рецепты!');
            newsletterForm.reset();
        });
    }

    // Установка текущей даты по умолчанию для инпутов бронирования
    const todayStr = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        input.value = todayStr;
        input.min = todayStr;
    });
});