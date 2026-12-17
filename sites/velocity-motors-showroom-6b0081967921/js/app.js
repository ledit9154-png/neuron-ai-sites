document.addEventListener('DOMContentLoaded', () => {
    // Car Catalog Database
    const carsData = [
        {
            id: 1,
            name: "Apex Phantom GT",
            category: "supercar",
            price: "32 500 000 ₽",
            image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80",
            status: "В наличии",
            power: "780 л.с.",
            acceleration: "2.8 с",
            engine: "4.0 V8 Twin-Turbo"
        },
        {
            id: 2,
            name: "Titan Storm 900",
            category: "suv",
            price: "24 800 000 ₽",
            image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80",
            status: "В шоуруме",
            power: "650 л.с.",
            acceleration: "3.9 с",
            engine: "4.4 V8 Diesel"
        },
        {
            id: 3,
            name: "Cyberia Pulsar E",
            category: "electric",
            price: "18 900 000 ₽",
            image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80",
            status: "Новинка",
            power: "1020 л.с.",
            acceleration: "2.1 с",
            engine: "Три электромотора"
        },
        {
            id: 4,
            name: "Vanguard Sovereign",
            category: "sedan",
            price: "21 500 000 ₽",
            image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80",
            status: "В наличии",
            power: "612 л.с.",
            acceleration: "3.7 с",
            engine: "4.0 V8 Bi-Turbo"
        },
        {
            id: 5,
            name: "Spectre Blade Coupe",
            category: "supercar",
            price: "38 000 000 ₽",
            image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80",
            status: "Под заказ",
            power: "820 л.с.",
            acceleration: "2.6 с",
            engine: "6.5 V12 Hybrid"
        },
        {
            id: 6,
            name: "Atlas Nomad V8",
            category: "suv",
            price: "19 700 000 ₽",
            image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80",
            status: "В наличии",
            power: "585 л.с.",
            acceleration: "4.5 с",
            engine: "4.0 V8 Biturbo"
        }
    ];

    // Render Catalog
    const carGrid = document.getElementById('carGrid');
    const filterTabs = document.querySelectorAll('.filter-tab');

    function renderCars(filter) {
        carGrid.innerHTML = '';
        const filtered = filter === 'all' ? carsData : carsData.filter(car => car.category === filter);
        
        filtered.forEach(car => {
            const card = document.createElement('div');
            card.className = 'car-card';
            card.innerHTML = `
                <div class="car-image-container">
                    <span class="car-badge-status">${car.status}</span>
                    <img src="${car.image}" alt="${car.name}" class="car-img" loading="lazy">
                </div>
                <div class="car-body">
                    <h3 class="car-title">${car.name}</h3>
                    <div class="car-price">${car.price}</div>
                    <div class="car-specs">
                        <div class="spec-item">
                            <span class="spec-label">Мощность</span>
                            <span class="spec-val">${car.power}</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label">Разгон</span>
                            <span class="spec-val">${car.acceleration}</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label">Двигатель</span>
                            <span class="spec-val">${car.engine}</span>
                        </div>
                    </div>
                    <div class="car-actions">
                        <button class="btn btn-primary buy-btn" data-car="${car.name}">Купить</button>
                        <button class="btn btn-outline test-btn" data-car="${car.name}">Тест-драйв</button>
                    </div>
                </div>
            `;
            carGrid.appendChild(card);
        });

        bindCarButtons();
    }

    renderCars('all');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderCars(tab.dataset.filter);
        });
    });

    // Mobile Navigation Menu
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');

    burgerBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Modal System
    const modalOverlay = document.getElementById('modalOverlay');
    const modalWindow = document.getElementById('modalWindow');
    const modalClose = document.getElementById('modalClose');
    const modalContent = document.getElementById('modalContent');

    function openModal(htmlContent) {
        modalContent.innerHTML = htmlContent;
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        initModalForms();
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Toast Notification
    const toast = document.getElementById('toastNotification');
    const toastText = document.getElementById('toastText');

    function showToast(message) {
        toastText.textContent = message;
        toast.classList.add('active');
        setTimeout(() => {
            toast.classList.remove('active');
        }, 3500);
    }

    // Trigger buttons for modals
    const testDriveHTML = `
        <div class="calc-form">
            <h3>Запись на VIP-тест-драйв</h3>
            <p>Испытайте динамику эксклюзивного суперкара на закрытом треке.</p>
            <form id="modalTestForm">
                <div class="form-group">
                    <label>Ваше имя</label>
                    <input type="text" placeholder="Константин" required>
                </div>
                <div class="form-group">
                    <label>Номер телефона</label>
                    <input type="tel" placeholder="+7 (999) 000-00-00" required>
                </div>
                <div class="form-group">
                    <label>Желаемая модель</label>
                    <select>
                        <option>Apex Phantom GT</option>
                        <option>Titan Storm 900</option>
                        <option>Cyberia Pulsar E</option>
                        <option>Vanguard Sovereign</option>
                        <option>Spectre Blade Coupe</option>
                        <option>Atlas Nomad V8</option>
                    </select>
                </div>
                <button type="submit" class="btn btn-primary btn-full">Подтвердить запись</button>
            </form>
        </div>
    `;

    document.getElementById('openTestDriveModal').addEventListener('click', () => openModal(testDriveHTML));
    document.getElementById('heroTestDriveBtn').addEventListener('click', () => openModal(testDriveHTML));

    function bindCarButtons() {
        document.querySelectorAll('.buy-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const carName = e.target.dataset.car;
                openModal(`
                    <div class="calc-form">
                        <h3>Бронирование автомобиля</h3>
                        <p>Вы бронируете модель: <strong>${carName}</strong></p>
                        <form id="modalBuyForm">
                            <div class="form-group">
                                <label>Ваше имя</label>
                                <input type="text" placeholder="Введите имя" required>
                            </div>
                            <div class="form-group">
                                <label>Телефон</label>
                                <input type="tel" placeholder="+7 (999) 000-00-00" required>
                            </div>
                            <button type="submit" class="btn btn-primary btn-full">Отправить заявку на бронь</button>
                        </form>
                    </div>
                `);
            });
        });

        document.querySelectorAll('.test-btn').forEach(btn => {
            btn.addEventListener('click', () => openModal(testDriveHTML));
        });
    }

    document.querySelectorAll('.credit-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const plan = e.target.dataset.plan;
            openModal(`
                <div class="calc-form">
                    <h3>Заявка на программу: ${plan}</h3>
                    <p>Наш финансовый эксперт подготовит индивидуальный расписание платежей.</p>
                    <form id="modalCreditForm">
                        <div class="form-group">
                            <label>Ваше имя</label>
                            <input type="text" placeholder="Имя" required>
                        </div>
                        <div class="form-group">
                            <label>Телефон</label>
                            <input type="tel" placeholder="+7 (999) 000-00-00" required>
                        </div>
                        <button type="submit" class="btn btn-primary btn-full">Отправить заявку</button>
                    </form>
                </div>
            `);
        });
    });

    function initModalForms() {
        const forms = document.querySelectorAll('#modalTestForm, #modalBuyForm, #modalCreditForm');
        forms.forEach(f => {
            f.addEventListener('submit', (e) => {
                e.preventDefault();
                closeModal();
                showToast('Заявка успешно принята! Менеджер свяжется с вами.');
            });
        });
    }

    // Trade-in Calculator logic
    const tradeInForm = document.getElementById('tradeInForm');
    const tradeInResult = document.getElementById('tradeInResult');
    const estimatedPrice = document.getElementById('estimatedPrice');

    tradeInForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const mileage = parseInt(document.getElementById('carMileage').value) || 50000;
        const year = document.getElementById('carYear').value;
        
        let base = year === '2025' ? 4500000 : year === '2024' ? 3800000 : 2500000;
        let calc = Math.max(800000, base - (mileage * 15));
        
        estimatedPrice.textContent = calc.toLocaleString('ru-RU') + ' ₽';
        tradeInResult.classList.remove('hidden');
        showToast('Предварительный расчет готов!');
    });

    // General Contact Form
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        contactForm.reset();
        showToast('Спасибо! Мы перезвоним вам в течение 5 минут.');
    });

    // GSAP Number Counters & Scroll Animations
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        document.querySelectorAll('.stat-num').forEach(el => {
            const countTo = parseInt(el.getAttribute('data-count'));
            const suffix = el.getAttribute('data-suffix') || '';
            
            ScrollTrigger.create({
                trigger: el,
                start: 'top 85%',
                once: true,
                onEnter: () => {
                    let obj = { val: 0 };
                    gsap.to(obj, {
                        val: countTo,
                        duration: 2,
                        ease: 'power1.out',
                        onUpdate: () => {
                            el.textContent = Math.floor(obj.val) + suffix;
                        }
                    });
                }
            });
        });

        gsap.from('.car-card', {
            scrollTrigger: {
                trigger: '.car-grid',
                start: 'top 80%',
                once: true
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15
        });
    } else {
        // Fallback for counters if GSAP isn't loaded
        document.querySelectorAll('.stat-num').forEach(el => {
            el.textContent = el.getAttribute('data-count') + (el.getAttribute('data-suffix') || '');
        });
    }
});