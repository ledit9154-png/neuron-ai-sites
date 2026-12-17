/* VERTEX CAPITAL — Main Application Logic & Animation Engine */

document.addEventListener('DOMContentLoaded', () => {
    initCanvasBackground();
    initNavigation();
    initCounters();
    initMiniChart();
    initMarketsTable();
    initAnalyticsChart();
    initFAQ();
    initModalsAndForms();
    initTiltEffects();
});

/* 1. Background Canvas (Particles & Aurora Field) */
function initCanvasBackground() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const count = 50;

    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 2 + 1,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            alpha: Math.random() * 0.5 + 0.2
        });
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Subtle gradient background glow
        const gradient = ctx.createRadialGradient(width * 0.8, height * 0.2, 50, width * 0.8, height * 0.2, width);
        gradient.addColorStop(0, 'rgba(0, 240, 255, 0.04)');
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        // Particles
        ctx.fillStyle = 'rgba(0, 240, 255, 0.5)';
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 240, 255, ${p.alpha})`;
            ctx.fill();
        });

        requestAnimationFrame(animate);
    }
    animate();
}

/* 2. Navigation & Mobile Drawer */
function initNavigation() {
    const toggle = document.getElementById('mobileToggle');
    const menu = document.getElementById('navMenu');
    const links = document.querySelectorAll('.nav-link');

    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            const isOpen = menu.classList.toggle('mobile-active');
            toggle.classList.toggle('active');
            toggle.setAttribute('aria-expanded', isOpen);
        });
    }

    links.forEach(link => {
        link.addEventListener('click', () => {
            if (menu) menu.classList.remove('mobile-active');
            if (toggle) {
                toggle.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
            }
            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Scrollspy active update
    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY + 200;
        document.querySelectorAll('.section').forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                links.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-target') === id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

/* 3. GSAP / Custom Animated Counters */
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    let animated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                counters.forEach(counter => {
                    const target = parseFloat(counter.getAttribute('data-count'));
                    const prefix = counter.getAttribute('data-prefix') || '';
                    const suffix = counter.getAttribute('data-suffix') || '';
                    let current = 0;
                    const duration = 2000; // ms
                    const stepTime = 30;
                    const steps = duration / stepTime;
                    const increment = target / steps;

                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        counter.textContent = prefix + (target % 1 !== 0 ? current.toFixed(1) : Math.floor(current)) + suffix;
                    }, stepTime);
                });
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) observer.observe(heroStats);
}

/* 4. Hero Mini Chart */
function initMiniChart() {
    const canvas = document.getElementById('heroMiniChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.offsetWidth || 300;
    canvas.height = 140;

    const data = [2320, 2335, 2330, 2342, 2338, 2345, 2340, 2348.5];

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const max = Math.max(...data);
        const min = Math.min(...data);
        const range = max - min || 1;
        const stepX = canvas.width / (data.length - 1);

        ctx.beginPath();
        ctx.strokeStyle = '#00F0FF';
        ctx.lineWidth = 2;

        data.forEach((val, i) => {
            const x = i * stepX;
            const y = canvas.height - ((val - min) / range) * (canvas.height - 20) - 10;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // Gradient fill under curve
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
        grad.addColorStop(0, 'rgba(0, 240, 255, 0.25)');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fill();
    }
    draw();

    // Simulate live fluctuation
    setInterval(() => {
        const last = data[data.length - 1];
        const next = last + (Math.random() - 0.48) * 1.5;
        data.push(Number(next.toFixed(2)));
        data.shift();
        draw();
    }, 2000);
}

/* 5. Markets Table with Demo Feed */
const marketInstruments = [
    { name: 'EUR/USD', ticker: 'EURUSD', category: 'forex', bid: 1.0845, ask: 1.0847, change: '+0.34%' },
    { name: 'GBP/USD', ticker: 'GBPUSD', category: 'forex', bid: 1.2680, ask: 1.2683, change: '-0.12%' },
    { name: 'USD/JPY', ticker: 'USDJPY', category: 'forex', bid: 151.20, ask: 151.23, change: '+0.58%' },
    { name: 'Apple Inc.', ticker: 'AAPL', category: 'stocks', bid: 175.40, ask: 175.50, change: '+1.45%' },
    { name: 'Tesla Inc.', ticker: 'TSLA', category: 'stocks', bid: 172.80, ask: 173.00, change: '-2.10%' },
    { name: 'S&P 500 Index', ticker: 'SPX500', category: 'indices', bid: 5210.5, ask: 5211.0, change: '+0.75%' },
    { name: 'NASDAQ 100', ticker: 'NDX', category: 'indices', bid: 18340.0, ask: 18342.0, change: '+0.92%' },
    { name: 'Gold Spot', ticker: 'XAUUSD', category: 'commodities', bid: 2348.5, ask: 2348.8, change: '+1.24%' },
    { name: 'Crude Oil WTI', ticker: 'USOIL', category: 'commodities', bid: 83.15, ask: 83.20, change: '-0.45%' }
];

function initMarketsTable() {
    const tbody = document.getElementById('marketsTableBody');
    const searchInput = document.getElementById('marketSearchInput');
    const tabButtons = document.querySelectorAll('.market-tabs .tab-btn');
    if (!tbody) return;
    let currentCategory = 'all';
    let searchQuery = '';

    function render() {
        tbody.innerHTML = '';
        const filtered = marketInstruments.filter(item => {
            const matchesCat = currentCategory === 'all' || item.category === currentCategory;
            const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.ticker.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCat && matchesSearch;
        });

        if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color: var(--text-muted); padding: 2rem;">Инструменты не найдены</td></tr>`;
            return;
        }

        filtered.forEach(item => {
            const isPos = item.change.startsWith('+');
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${item.name}</strong></td>
                <td><span class="badge-demo">${item.ticker}</span></td>
                <td>${item.bid.toFixed(2)}</td>
                <td>${item.ask.toFixed(2)}</td>
                <td style="color: ${isPos ? 'var(--accent-emerald-deep)' : '#FF5F56'}">${item.change}</td>
                <td><button class="btn-ghost" style="padding: 4px 10px; font-size: 0.8rem;" onclick="openTradeModal('${item.ticker}')">Торговать</button></td>
            `;
            tbody.appendChild(tr);
        });
    }

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            currentCategory = btn.getAttribute('data-category');
            render();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            render();
        });
    }

    render();

    // Periodic simulated price ticks
    setInterval(() => {
        marketInstruments.forEach(item => {
            const delta = (Math.random() - 0.49) * 0.05;
            item.bid += delta;
            item.ask += delta;
        });
        render();
    }, 3000);
}

window.openTradeModal = function(ticker) {
    showToast(`Демо-ордер по ${ticker} открыт в терминале.`);
};

/* 6. Main Analytics Chart */
function initAnalyticsChart() {
    const canvas = document.getElementById('mainAnalyticsChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.offsetWidth || 500;
    canvas.height = 380;

    let chartData = [1.0790, 1.0805, 1.0798, 1.0820, 1.0815, 1.0835, 1.0825, 1.0845];

    function renderChart() {
        canvas.width = canvas.parentElement.offsetWidth || 500;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const max = Math.max(...chartData);
        const min = Math.min(...chartData);
        const range = max - min || 0.001;
        const stepX = canvas.width / (chartData.length - 1);

        ctx.beginPath();
        ctx.strokeStyle = '#00F0FF';
        ctx.lineWidth = 3;

        chartData.forEach((val, i) => {
            const x = i * stepX;
            const y = canvas.height - ((val - min) / range) * (canvas.height - 60) - 30;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // Fill gradient
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
        grad.addColorStop(0, 'rgba(0, 240, 255, 0.2)');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fill();
    }

    renderChart();
    window.addEventListener('resize', renderChart);

    // Timeframe selector simulation
    document.querySelectorAll('.tf-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            chartData = chartData.map(v => Number((v + (Math.random() - 0.5) * 0.005).toFixed(4)));
            renderChart();
        });
    });
}

/* 7. FAQ Accordion */
function initFAQ() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach(item => {
        const btn = item.querySelector('.faq-question');
        if (btn) {
            btn.addEventListener('click', () => {
                const isOpen = item.classList.contains('active');
                items.forEach(i => {
                    i.classList.remove('active');
                    const b = i.querySelector('.faq-question');
                    if (b) b.setAttribute('aria-expanded', 'false');
                });
                if (!isOpen) {
                    item.classList.add('active');
                    btn.setAttribute('aria-expanded', 'true');
                }
            });
        }
    });
}

/* 8. Modals, Forms & Toasts */
function initModalsAndForms() {
    const overlay = document.getElementById('modalOverlay');
    const openBtn = document.getElementById('openAccountBtn');
    const closeBtn = document.getElementById('closeModal');
    const contactForm = document.getElementById('contactForm');
    const modalForm = document.getElementById('modalForm');

    // Login Modal elements
    const loginOverlay = document.getElementById('loginModalOverlay');
    const openLoginBtn = document.getElementById('openLoginModal');
    const closeLoginBtn = document.getElementById('closeLoginModal');
    const loginForm = document.getElementById('loginForm');

    function openModal() {
        if (overlay) overlay.classList.add('active');
    }

    function closeModal() {
        if (overlay) overlay.classList.remove('active');
    }

    function openLogin() {
        if (loginOverlay) loginOverlay.classList.add('active');
    }

    function closeLogin() {
        if (loginOverlay) loginOverlay.classList.remove('active');
    }

    if (openBtn) openBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });
    }

    if (openLoginBtn) openLoginBtn.addEventListener('click', openLogin);
    if (closeLoginBtn) closeLoginBtn.addEventListener('click', closeLogin);
    if (loginOverlay) {
        loginOverlay.addEventListener('click', (e) => {
            if (e.target === loginOverlay) closeLogin();
        });
    }

    // ESC key closes modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            closeLogin();
        }
    });

    document.querySelectorAll('.select-plan-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const plan = e.target.getAttribute('data-plan');
            const select = document.getElementById('modalPlanSelect');
            if (select) {
                for (let opt of select.options) {
                    if (opt.value === plan) opt.selected = true;
                }
            }
            openModal();
        });
    });

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Запрос успешно отправлен! Инвестиционный менеджер свяжется с вами.');
            contactForm.reset();
        });
    }

    if (modalForm) {
        modalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            closeModal();
            showToast('Демо-счет успешно создан! Проверьте почту для получения доступов.');
            modalForm.reset();
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            closeLogin();
            showToast('Авторизация успешна! Добро пожаловать в Vertex Pro.');
            loginForm.reset();
        });
    }
}

function showToast(msg) {
    const toast = document.getElementById('toastNotification');
    const text = document.getElementById('toastText');
    if (!toast || !text) return;
    text.textContent = msg;
    toast.classList.add('active');
    setTimeout(() => {
        toast.classList.remove('active');
    }, 4000);
}

/* 9. 3D Tilt Cards Effect */
function initTiltEffects() {
    const cards = document.querySelectorAll('[data-neuron-tilt]');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const xc = rect.width / 2;
            const yc = rect.height / 2;
            const dx = (x - xc) / xc;
            const dy = (y - yc) / yc;

            card.style.transform = `perspective(1000px) rotateY(${dx * 6}deg) rotateX(${-dy * 6}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0px)';
        });
    });
}