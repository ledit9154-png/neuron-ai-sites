const initialItems = [
    {
        id: 1,
        title: "Излишки солнечной генерации",
        category: "energy",
        description: "Передача электроэнергии в сеть по зеленому тарифу",
        volume: "150 кВт/ч",
        price: "45 токенов",
        author: "ЭкоДом #42"
    },
    {
        id: 2,
        title: "ПЭТ-пластик прессованный",
        category: "materials",
        description: "Чистое сырье для вторичной переработки на заводе",
        volume: "300 кг",
        price: "30 токенов",
        author: "Центр Сбора №3"
    },
    {
        id: 3,
        title: "Органические компостные удобрения",
        category: "goods",
        description: "Экологически чистый продукт для сельского хозяйства",
        volume: "500 кг",
        price: "50 токенов",
        author: "АгроФерма Зеленая"
    },
    {
        id: 4,
        title: "Ветровая микрогенерация",
        category: "energy",
        description: "Ночная выработка энергии ветрогенератором",
        volume: "80 кВт/ч",
        price: "25 токенов",
        author: "Станция Загорье"
    },
    {
        id: 5,
        title: "Древесная щепа и опилки",
        category: "materials",
        description: "Сырье для производства биотоплива или мульчирования",
        volume: "1200 кг",
        price: "40 токенов",
        author: "ЛесПром Эко"
    },
    {
        id: 6,
        title: "Биоразлагаемая упаковка",
        category: "goods",
        description: "Остатки партии эко-стаканчиков и коробок",
        volume: "2000 шт",
        price: "60 токенов",
        author: "Кафе Зеленый Угол"
    }
];

let items = [...initialItems];
let selectedItemForRequest = null;

document.addEventListener('DOMContentLoaded', () => {
    const exchangeGrid = document.getElementById('exchangeGrid');
    const searchInput = document.getElementById('searchInput');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Модалка создания заявки
    const openModalBtn = document.getElementById('openModal');
    const openModalMobileBtn = document.getElementById('openModalMobile');
    const closeModalBtn = document.getElementById('closeModal');
    const modal = document.getElementById('modal');
    const exchangeForm = document.getElementById('exchangeForm');

    // Модалка запроса сделки
    const requestModal = document.getElementById('requestModal');
    const closeRequestModalBtn = document.getElementById('closeRequestModal');
    const requestForm = document.getElementById('requestForm');
    const requestItemInfo = document.getElementById('requestItemInfo');

    // Мобильное меню
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');

    // Калькулятор
    const calcInput = document.getElementById('calcInput');
    const calcOutput = document.getElementById('calcOutput');

    // Создание Toast уведомлений
    function showToast(message, isSuccess = true) {
        let toast = document.getElementById('toastNotification');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'toastNotification';
            toast.className = 'toast';
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.className = `toast show ${isSuccess ? 'success' : ''}`;
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3500);
    }

    // Мобильное меню
    function toggleMobileMenu() {
        const isActive = mobileMenuBtn.classList.toggle('active');
        mobileNav.classList.toggle('active');
        mobileMenuBtn.setAttribute('aria-expanded', isActive);
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            mobileNav.classList.remove('active');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        });
    });

    // Рендер карточек
    function renderItems(itemsToRender) {
        exchangeGrid.innerHTML = '';
        if (itemsToRender.length === 0) {
            exchangeGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-light); padding: 40px;">Ничего не найдено по вашему запросу</p>';
            return;
        }

        itemsToRender.forEach(item => {
            const card = document.createElement('div');
            card.className = 'item-card';
            card.innerHTML = `
                <div class="item-header">
                    <span class="fc-tag">${getCategoryName(item.category)}</span>
                    <span class="item-author">${escapeHtml(item.author)}</span>
                </div>
                <div class="item-body">
                    <h3>${escapeHtml(item.title)}</h3>
                    <p>${escapeHtml(item.description)}</p>
                    <div class="item-meta">
                        <span>Объем: <strong>${escapeHtml(item.volume)}</strong></span>
                    </div>
                </div>
                <div class="item-footer">
                    <span class="item-price">${escapeHtml(item.price)}</span>
                    <button class="btn btn-primary request-btn" data-id="${item.id}" aria-label="Запросить ${escapeHtml(item.title)}">Запросить</button>
                </div>
            `;
            exchangeGrid.appendChild(card);
        });

        // Навешиваем слушатели на кнопки запроса
        document.querySelectorAll('.request-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const itemId = parseInt(e.currentTarget.getAttribute('data-id'));
                const foundItem = items.find(i => i.id === itemId);
                if (foundItem) {
                    selectedItemForRequest = foundItem;
                    requestItemInfo.textContent = `Вы запрашиваете: «${foundItem.title}» (${foundItem.volume}) у ${foundItem.author}. Стоимость: ${foundItem.price}.`;
                    requestModal.classList.add('active');
                    const firstInput = requestModal.querySelector('input');
                    if (firstInput) firstInput.focus();
                }
            });
        });
    }

    function getCategoryName(cat) {
        const map = {
            energy: 'Энергия',
            materials: 'Материалы',
            goods: 'Товары'
        };
        return map[cat] || cat;
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    renderItems(items);

    // Фильтрация и поиск
    let currentCategory = 'all';

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.getAttribute('data-filter');
            filterAndSearch();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            filterAndSearch();
        });
    }

    function filterAndSearch() {
        const query = searchInput.value.toLowerCase().trim();
        const filtered = items.filter(item => {
            const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
            const matchesQuery = item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query) || item.author.toLowerCase().includes(query);
            return matchesCategory && matchesQuery;
        });
        renderItems(filtered);
    }

    // Модальное окно создания заявки
    const openModal = () => {
        modal.classList.add('active');
        const firstInput = modal.querySelector('input');
        if (firstInput) firstInput.focus();
    };
    const closeModal = () => modal.classList.remove('active');

    if (openModalBtn) openModalBtn.addEventListener('click', openModal);
    if (openModalMobileBtn) openModalMobileBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        mobileNav.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        openModal();
    });
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

    // Модальное окно запроса
    const closeRequestModal = () => requestModal.classList.remove('active');
    if (closeRequestModalBtn) closeRequestModalBtn.addEventListener('click', closeRequestModal);

    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
        if (e.target === requestModal) closeRequestModal();
    });

    // Обработка клавиши Esc для закрытия модалок
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            closeRequestModal();
        }
    });

    // Добавление нового элемента
    if (exchangeForm) {
        exchangeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('resourceName');
            const categorySelect = document.getElementById('resourceCategory');
            const volumeInput = document.getElementById('resourceVolume');
            const priceInput = document.getElementById('resourcePrice');

            const newItem = {
                id: Date.now(),
                title: nameInput.value.trim(),
                category: categorySelect.value,
                description: 'Пользовательское предложение в системе',
                volume: volumeInput.value.trim(),
                price: priceInput.value.trim(),
                author: 'Вы (Участник)'
            };

            items.unshift(newItem);
            filterAndSearch();
            closeModal();
            exchangeForm.reset();
            showToast('Ваше предложение успешно опубликовано!');
        });
    }

    // Отправка запроса на сделку
    if (requestForm) {
        requestForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const userName = document.getElementById('userName').value.trim();
            const userContact = document.getElementById('userContact').value.trim();

            if (!userName || !userContact) {
                showToast('Пожалуйста, заполните обязательные поля', false);
                return;
            }

            closeRequestModal();
            requestForm.reset();
            showToast(`Запрос успешно отправлен владельцу! С вами свяжутся.`);
        });
    }

    // Калькулятор СО2
    function updateCalculator() {
        const val = parseFloat(calcInput.value) || 0;
        const saved = (val * 2.1).toFixed(0);
        calcOutput.textContent = `${saved} кг`;
    }

    if (calcInput) {
        calcInput.addEventListener('input', updateCalculator);
        updateCalculator();
    }
});
