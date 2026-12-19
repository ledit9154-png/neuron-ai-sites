/* Apex Motors Application Logic */

const carsData = [
    {
        id: 1,
        name: 'Apex GT-9 Lightning',
        category: 'coupe',
        priceUSD: 350000,
        power: '850 л.с.',
        acceleration: '2.4 сек',
        speed: '360 км/ч',
        desc: 'Флагманский спортивный автомобиль с карбоновым монококом, активной аэродинамикой и гибридной силовой установкой нового поколения.',
        image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=85'
    },
    {
        id: 2,
        name: 'Venom Aero R',
        category: 'coupe',
        priceUSD: 480000,
        power: '1050 л.с.',
        acceleration: '2.1 сек',
        speed: '390 км/ч',
        desc: 'Трековый суперкар, созданный для абсолютной доминации на асфальте. Форсированный V8 с двойным турбонаддувом.',
        image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=85'
    },
    {
        id: 3,
        name: 'Titanium X SUV',
        category: 'suv',
        priceUSD: 320000,
        power: '720 л.с.',
        acceleration: '3.3 сек',
        speed: '305 км/ч',
        desc: 'Роскошный спортивный внедорожник с безупречным комфортом представительского седана и динамикой суперкара.',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=85'
    },
    {
        id: 4,
        name: 'Hyperion V12',
        category: 'coupe',
        priceUSD: 600000,
        power: '980 л.с.',
        acceleration: '2.5 сек',
        speed: '375 км/ч',
        desc: 'Лимитированная серия с атмосферным двигателем V12. Ручная сборка каждого экземпляра и эксклюзивная отделка салона.',
        image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=85'
    },
    {
        id: 5,
        name: 'Spectre GT-S',
        category: 'suv',
        priceUSD: 295000,
        power: '680 л.с.',
        acceleration: '3.6 сек',
        speed: '290 км/ч',
        desc: 'Динамичный кроссовер с интеллектуальным полным приводом и премиальной акустической системой Burmester.',
        image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=85'
    },
    {
        id: 6,
        name: 'Nebula Electric Concept',
        category: 'electric',
        priceUSD: 410000,
        power: '1200 л.с.',
        acceleration: '1.9 сек',
        speed: '340 км/ч',
        desc: 'Электрический гиперкар с четырьмя независимыми моторами и запасом хода 650 км на одной зарядке.',
        image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=85'
    }
];

let currentCurrency = 'USD'; // 'USD' or 'RUB'
const usdToRubRate = 95;
let currentFilter = 'all';
let searchQuery = '';

// DOM Elements
const carsGrid = document.getElementById('carsGrid');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const filterTabs = document.querySelectorAll('.filter-tab');
const currencyToggle = document.getElementById('currencyToggle');

// Modals
const carModal = document.getElementById('carModal');
const closeCarModal = document.getElementById('closeCarModal');
const carDetailContainer = document.getElementById('carDetailContainer');

const testDriveModal = document.getElementById('testDriveModal');
const openTestDriveModal = document.getElementById('openTestDriveModal');
const closeTestDriveModal = document.getElementById('closeTestDriveModal');
const testDriveForm = document.getElementById('testDriveForm');

const openVisitModal = document.getElementById('openVisitModal');

const toastNotification = document.getElementById('toastNotification');
const toastMessage = document.getElementById('toastMessage');

// Configurator Elements
const configCarSelect = document.getElementById('configCarSelect');
const downPaymentRange = document.getElementById('downPaymentRange');
const downPaymentVal = document.getElementById('downPaymentVal');
const termRange = document.getElementById('termRange');
const termVal = document.getElementById('termVal');
const summaryCarPrice = document.getElementById('summaryCarPrice');
const summaryLoanAmount = document.getElementById('summaryLoanAmount');
const monthlyPayment = document.getElementById('monthlyPayment');
const requestLeaseBtn = document.getElementById('requestLeaseBtn');
const newsletterForm = document.getElementById('newsletterForm');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// Format price
function formatPrice(usd) {
    if (currentCurrency === 'RUB') {
        const rub = usd * usdToRubRate;
        return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(rub);
    }
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(usd);
}

// Render Catalog
function renderCatalog() {
    if (!carsGrid) return;
    carsGrid.innerHTML = '';
    
    const filtered = carsData.filter(car => {
        const matchesCategory = currentFilter === 'all' || car.category === currentFilter;
        const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) || car.desc.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        if (emptyState) emptyState.style.display = 'block';
        return;
    } else {
        if (emptyState) emptyState.style.display = 'none';
    }

    filtered.forEach(car => {
        const card = document.createElement('div');
        card.className = 'car-card';
        card.innerHTML = `
            <div class="car-image-wrap">
                <span class="car-badge">${getCategoryName(car.category)}</span>
                <img src="${car.image}" alt="${car.name}" loading="lazy">
            </div>
            <div class="car-body">
                <h3 class="car-title">${car.name}</h3>
                <div class="car-specs">
                    <div class="spec-item">
                        <span class="spec-val">${car.power}</span>
                        <span class="spec-lbl">Мощность</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-val">${car.acceleration}</span>
                        <span class="spec-lbl">0-100 км/ч</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-val">${car.speed}</span>
                        <span class="spec-lbl">Макс. скорость</span>
                    </div>
                </div>
                <div class="car-footer">
                    <div class="car-price">${formatPrice(car.priceUSD)}</div>
                    <div class="car-actions">
                        <button class="action-icon-btn test-btn" data-id="${car.id}" title="Записаться на тест-драйв" aria-label="Записаться на тест-драйв">
                            <i class="fa-solid fa-road"></i>
                        </button>
                        <button class="action-icon-btn detail-btn" data-id="${car.id}" title="Подробнее" aria-label="Подробнее">
                            <i class="fa-solid fa-arrow-right"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        carsGrid.appendChild(card);
    });

    // Bind dynamic buttons
    document.querySelectorAll('.detail-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            openCarDetail(id);
        });
    });

    document.querySelectorAll('.test-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            const car = carsData.find(c => c.id === id);
            if (car && testDriveModal) {
                const modalSelect = document.getElementById('modalCarSelect');
                if (modalSelect) modalSelect.value = car.name;
                testDriveModal.classList.add('open');
            }
        });
    });
}

function getCategoryName(cat) {
    switch(cat) {
        case 'coupe': return 'Купе';
        case 'suv': return 'SUV / GT';
        case 'electric': return 'Электро';
        default: return 'Премиум';
    }
}

// Filter tabs
filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentFilter = tab.dataset.filter;
        renderCatalog();
    });
});

// Search input
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim();
        renderCatalog();
    });
}

// Currency toggle
if (currencyToggle) {
    currencyToggle.addEventListener('click', () => {
        currentCurrency = currentCurrency === 'USD' ? 'RUB' : 'USD';
        currencyToggle.textContent = currentCurrency === 'USD' ? 'USD ($)' : 'RUB (₽)';
        renderCatalog();
        updateLeaseCalculator();
    });
}

// Car Detail Modal
function openCarDetail(id) {
    const car = carsData.find(c => c.id === id);
    if (!car || !carDetailContainer || !carModal) return;

    carDetailContainer.innerHTML = `
        <div class="car-detail-img">
            <img src="${car.image}" alt="${car.name}">
        </div>
        <div class="car-detail-info">
            <span class="section-subtitle">${getCategoryName(car.category)}</span>
            <h2>${car.name}</h2>
            <div class="car-detail-price">${formatPrice(car.priceUSD)}</div>
            <p class="car-detail-desc">${car.desc}</p>
            <div class="car-specs" style="margin-bottom: 24px;">
                <div class="spec-item">
                    <span class="spec-val">${car.power}</span>
                    <span class="spec-lbl">Мощность</span>
                </div>
                <div class="spec-item">
                    <span class="spec-val">${car.acceleration}</span>
                    <span class="spec-lbl">0-100 км/ч</span>
                </div>
                <div class="spec-item">
                    <span class="spec-val">${car.speed}</span>
                    <span class="spec-lbl">Макс. скорость</span>
                </div>
            </div>
            <div style="display: flex; gap: 12px;">
                <button class="btn btn-primary" id="modalBookTestBtn" data-name="${car.name}">
                    <i class="fa-solid fa-road"></i> Записаться на тест-драйв
                </button>
            </div>
        </div>
    `;

    const bookBtn = document.getElementById('modalBookTestBtn');
    if (bookBtn) {
        bookBtn.addEventListener('click', (e) => {
            const carName = e.currentTarget.dataset.name;
            const modalSelect = document.getElementById('modalCarSelect');
            if (modalSelect) modalSelect.value = carName;
            carModal.classList.remove('open');
            if (testDriveModal) testDriveModal.classList.add('open');
        });
    }

    carModal.classList.add('open');
}

if (closeCarModal && carModal) {
    closeCarModal.addEventListener('click', () => carModal.classList.remove('open'));
    carModal.addEventListener('click', (e) => {
        if (e.target === carModal) carModal.classList.remove('open');
    });
}

// Test Drive Modal
if (openTestDriveModal && testDriveModal) {
    openTestDriveModal.addEventListener('click', () => testDriveModal.classList.add('open'));
}
if (openVisitModal && testDriveModal) {
    openVisitModal.addEventListener('click', () => testDriveModal.classList.add('open'));
}
if (closeTestDriveModal && testDriveModal) {
    closeTestDriveModal.addEventListener('click', () => testDriveModal.classList.remove('open'));
    testDriveModal.addEventListener('click', (e) => {
        if (e.target === testDriveModal) testDriveModal.classList.remove('open');
    });
}

if (testDriveForm && testDriveModal) {
    testDriveForm.addEventListener('submit', (e) => {
        e.preventDefault();
        testDriveModal.classList.remove('open');
        showToast('Заявка успешно принята! Наш менеджер свяжется с вами.');
        testDriveForm.reset();
    });
}

// Toast Notification
function showToast(msg) {
    if (!toastNotification || !toastMessage) return;
    toastMessage.textContent = msg;
    toastNotification.classList.add('show');
    setTimeout(() => {
        toastNotification.classList.remove('show');
    }, 4000);
}

// Leasing Calculator Logic
if (downPaymentRange && downPaymentVal) {
    downPaymentRange.addEventListener('input', (e) => {
        downPaymentVal.textContent = e.target.value + '%';
        updateLeaseCalculator();
    });
}

if (termRange && termVal) {
    termRange.addEventListener('input', (e) => {
        termVal.textContent = e.target.value + ' месяцев';
        updateLeaseCalculator();
    });
}

if (configCarSelect) {
    configCarSelect.addEventListener('change', updateLeaseCalculator);
}

function updateLeaseCalculator() {
    if (!configCarSelect || !downPaymentRange || !termRange || !summaryCarPrice || !summaryLoanAmount || !monthlyPayment) return;

    const carPriceUSD = parseInt(configCarSelect.value);
    const downPaymentPercent = parseInt(downPaymentRange.value);
    const termMonths = parseInt(termRange.value);

    const loanAmountUSD = carPriceUSD * (1 - downPaymentPercent / 100);
    const monthlyRate = 0.09 / 12;
    const paymentUSD = (loanAmountUSD * monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / (Math.pow(1 + monthlyRate, termMonths) - 1);

    summaryCarPrice.textContent = formatPrice(carPriceUSD);
    summaryLoanAmount.textContent = formatPrice(loanAmountUSD);
    monthlyPayment.innerHTML = `${formatPrice(Math.round(paymentUSD))}<span> / мес</span>`;
}

if (requestLeaseBtn) {
    requestLeaseBtn.addEventListener('click', () => {
        showToast('Заявка на лизинг отправлена в финансовый отдел!');
    });
}

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Вы успешно подписаны на закрытый дайджест Apex Motors!');
        newsletterForm.reset();
    });
}

// Mobile Menu Toggle
if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu) navMenu.classList.remove('active');
    });
});

// GSAP Animations & Counters
document.addEventListener('DOMContentLoaded', () => {
    renderCatalog();
    updateLeaseCalculator();

    // Animate stats counters when in view
    const counters = document.querySelectorAll('.stat-num');
    let animated = false;

    window.addEventListener('scroll', () => {
        const heroSection = document.getElementById('hero');
        if (!heroSection) return;
        const rect = heroSection.getBoundingClientRect();
        
        if (!animated && rect.top <= window.innerHeight / 2) {
            animated = true;
            counters.forEach(counter => {
                const target = parseFloat(counter.getAttribute('data-count'));
                const decimals = parseInt(counter.getAttribute('data-decimals')) || 0;
                const suffix = counter.getAttribute('data-suffix') || '';
                
                let start = 0;
                const duration = 2000;
                const startTime = performance.now();

                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    
                    const easeProgress = 1 - Math.pow(1 - progress, 3);
                    const currentVal = start + (target - start) * easeProgress;
                    
                    counter.textContent = currentVal.toFixed(decimals) + suffix;

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target.toFixed(decimals) + suffix;
                    }
                }
                requestAnimationFrame(updateCounter);
            });
        }
    });

    // GSAP ScrollTrigger animations if GSAP is loaded
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        gsap.from('.section-header', {
            scrollTrigger: {
                trigger: '.section-header',
                start: 'top 85%'
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2
        });

        gsap.from('.advantage-card', {
            scrollTrigger: {
                trigger: '.advantages-grid',
                start: 'top 80%'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15
        });
    }
});
