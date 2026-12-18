// Sample car data with unique HTTPS images and specifications
const carsData = [
    {
        id: 1,
        brand: "Porsche",
        model: "Taycan Turbo S",
        category: "electric",
        price: 18500000,
        year: 2024,
        power: "761 л.с.",
        gearbox: "Автомат",
        image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80",
        badge: "Электро"
    },
    {
        id: 2,
        brand: "BMW",
        model: "X7 M50i",
        category: "suv",
        price: 14200000,
        year: 2023,
        power: "530 л.с.",
        gearbox: "Автомат",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80",
        badge: "В наличии"
    },
    {
        id: 3,
        brand: "Mercedes-Benz",
        model: "S-Class 450",
        category: "sedan",
        price: 16900000,
        year: 2024,
        power: "367 л.с.",
        gearbox: "Автомат",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80",
        badge: "Новинка"
    },
    {
        id: 4,
        brand: "Audi",
        model: "RS e-tron GT",
        category: "electric",
        price: 15400000,
        year: 2023,
        power: "646 л.с.",
        gearbox: "Автомат",
        image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80",
        badge: "Электро"
    },
    {
        id: 5,
        brand: "Lamborghini",
        model: "Urus Performante",
        category: "sport",
        price: 32000000,
        year: 2024,
        power: "666 л.с.",
        gearbox: "Автомат",
        image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80",
        badge: "Эксклюзив"
    },
    {
        id: 6,
        brand: "Range Rover",
        model: "Autobiography",
        category: "suv",
        price: 22500000,
        year: 2024,
        power: "530 л.с.",
        gearbox: "Автомат",
        image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80",
        badge: "Премиум"
    }
];

let activeCategory = 'all';
let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    // Render initial catalog
    renderCatalog(carsData);

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Close mobile menu on link click
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

    // Category filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => {
                b.classList.remove('bg-blue-600', 'text-white');
                b.classList.add('bg-slate-800/80', 'text-slate-300');
            });
            e.target.classList.remove('bg-slate-800/80', 'text-slate-300');
            e.target.classList.add('bg-blue-600', 'text-white');

            activeCategory = e.target.getAttribute('data-filter');
            filterAndRenderCars();
        });
    });

    // Search input
    const carSearch = document.getElementById('carSearch');
    if (carSearch) {
        carSearch.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            filterAndRenderCars();
        });
    }

    // Loan Calculator logic
    initCalculator();

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast();
            contactForm.reset();
        });
    }

    // Counter animation initialization
    initCounters();
});

function renderCatalog(cars) {
    const grid = document.getElementById('carGrid');
    const emptyState = document.getElementById('emptyState');
    if (!grid) return;

    grid.innerHTML = '';

    if (cars.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    } else {
        emptyState.classList.add('hidden');
    }

    cars.forEach(car => {
        const formattedPrice = new Intl.NumberFormat('ru-RU').format(car.price) + ' ₽';
        const card = document.createElement('div');
        card.className = 'bg-[#111622] rounded-3xl overflow-hidden border border-white/10 hover:border-blue-500/50 transition-all duration-300 group flex flex-col justify-between';
        card.innerHTML = `
            <div>
                <div class="relative h-56 overflow-hidden">
                    <img src="${car.image}" alt="${car.brand} ${car.model}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    <div class="absolute top-4 left-4 bg-blue-600/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full">
                        ${car.badge}
                    </div>
                    <div class="absolute bottom-4 right-4 bg-black/70 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full">
                        ${car.year} г.
                    </div>
                </div>
                <div class="p-6">
                    <div class="text-xs text-blue-400 font-semibold tracking-wider uppercase mb-1">${car.brand}</div>
                    <h3 class="text-xl font-bold text-white mb-3">${car.model}</h3>
                    <div class="grid grid-cols-2 gap-2 py-3 border-y border-white/10 text-xs text-slate-300 mb-4">
                        <div>⚡ ${car.power}</div>
                        <div>⚙️ ${car.gearbox}</div>
                    </div>
                    <div class="text-2xl font-extrabold text-white mb-4">${formattedPrice}</div>
                </div>
            </div>
            <div class="p-6 pt-0">
                <button onclick="openModal('Бронирование: ${car.brand} ${car.model}', 'Вы оставляете заявку на бронирование автомобиля стоимостью ${formattedPrice}.')" class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-600/20 transition-all">
                    Забронировать
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterAndRenderCars() {
    let filtered = carsData;
    if (activeCategory !== 'all') {
        filtered = filtered.filter(car => car.category === activeCategory);
    }
    if (searchQuery) {
        filtered = filtered.filter(car => 
            car.brand.toLowerCase().includes(searchQuery) || 
            car.model.toLowerCase().includes(searchQuery)
        );
    }
    renderCatalog(filtered);
}

// Loan Calculator implementation
function initCalculator() {
    const carPriceInput = document.getElementById('carPriceInput');
    const initialInput = document.getElementById('initialInput');
    const termInput = document.getElementById('termInput');

    const priceValue = document.getElementById('priceValue');
    const initialValue = document.getElementById('initialValue');
    const termValue = document.getElementById('termValue');

    const loanAmountResult = document.getElementById('loanAmountResult');
    const monthlyPaymentResult = document.getElementById('monthlyPaymentResult');
    const requiredIncomeResult = document.getElementById('requiredIncomeResult');

    if (!carPriceInput) return;

    function updateCalc() {
        const price = parseInt(carPriceInput.value);
        let initial = parseInt(initialInput.value);

        // Ensure initial payment doesn't exceed price - 100k
        if (initial > price - 100000) {
            initial = price - 100000;
            initialInput.value = initial;
        }

        const termYears = parseInt(termInput.value);
        const termMonths = termYears * 12;

        const loanAmount = price - initial;
        const annualRate = 0.049; // 4.9%
        const monthlyRate = annualRate / 12;

        // Annuity formula
        let monthlyPayment = 0;
        if (monthlyRate > 0) {
            monthlyPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / (Math.pow(1 + monthlyRate, termMonths) - 1);
        } else {
            monthlyPayment = loanAmount / termMonths;
        }

        const requiredIncome = Math.round(monthlyPayment * 1.3);

        // Format outputs
        priceValue.textContent = new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
        const initialPercent = Math.round((initial / price) * 100);
        initialValue.textContent = new Intl.NumberFormat('ru-RU').format(initial) + ` ₽ (${initialPercent}%)`;
        termValue.textContent = `${termYears} ${termYears === 1 ? 'год' : termYears < 5 ? 'года' : 'лет'} (${termMonths} мес.)`;

        loanAmountResult.textContent = new Intl.NumberFormat('ru-RU').format(Math.round(loanAmount)) + ' ₽';
        monthlyPaymentResult.textContent = new Intl.NumberFormat('ru-RU').format(Math.round(monthlyPayment)) + ' ₽/мес';
        requiredIncomeResult.textContent = 'от ' + new Intl.NumberFormat('ru-RU').format(requiredIncome) + ' ₽';
    }

    carPriceInput.addEventListener('input', () => {
        // Adjust initial max/value proportionally if needed
        updateCalc();
    });
    initialInput.addEventListener('input', updateCalc);
    termInput.addEventListener('input', updateCalc);

    updateCalc();
}

// Modal functionality
function openModal(title, desc) {
    const modal = document.getElementById('appModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');

    if (modal) {
        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        modal.classList.remove('hidden');
    }
}

function closeModal() {
    const modal = document.getElementById('appModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function handleModalSubmit(e) {
    e.preventDefault();
    closeModal();
    showToast();
}

function showToast() {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.classList.remove('translate-y-32');
        setTimeout(() => {
            toast.classList.add('translate-y-32');
        }, 4000);
    }
}

// Simple counter animation
function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-count'));
        const decimals = parseInt(counter.getAttribute('data-decimals')) || 0;
        const suffix = counter.getAttribute('data-suffix') || '';
        let current = 0;
        const duration = 1500; // ms
        const stepTime = 20;
        const steps = duration / stepTime;
        const increment = target / steps;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = current.toFixed(decimals) + suffix;
        }, stepTime);
    });
}