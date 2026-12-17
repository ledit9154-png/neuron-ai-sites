document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Canvas Aurora Background & Ambient Particles ---
    const canvas = document.getElementById('neuron-aurora-canvas');
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];

    function resizeCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2 + 1;
            this.alpha = Math.random() * 0.5 + 0.2;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
                this.reset();
            }
        }
        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = '#10b981';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    for (let i = 0; i < 50; i++) {
        particles.push(new Particle());
    }

    function animateAurora() {
        ctx.clearRect(0, 0, width, height);
        
        // Draw Aurora gradient background
        const gradient = ctx.createRadialGradient(width * 0.2, height * 0.2, 50, width * 0.5, height * 0.5, width * 0.8);
        gradient.addColorStop(0, 'rgba(16, 185, 129, 0.06)');
        gradient.addColorStop(0.5, 'rgba(26, 35, 51, 0.03)');
        gradient.addColorStop(1, 'rgba(10, 13, 20, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        requestAnimationFrame(animateAurora);
    }
    animateAurora();

    // --- 2. Mobile Drawer Menu ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const drawerClose = document.getElementById('drawer-close');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    function openMobileMenu() {
        mobileDrawer.classList.add('open');
        mobileDrawer.setAttribute('aria-hidden', 'false');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
    }

    function closeMobileMenu() {
        mobileDrawer.classList.remove('open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', openMobileMenu);
    }
    if (drawerClose) {
        drawerClose.addEventListener('click', closeMobileMenu);
    }
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // --- 3. Magnetic Buttons Implementation ---
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0px, 0px)';
        });
    });

    // --- 4. Ripple Effect on Click ---
    const rippleBtns = document.querySelectorAll('.ripple-btn');
    rippleBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // --- 5. 3D Tilt & Spotlight Cards ---
    const tiltCards = document.querySelectorAll('[data-neuron-tilt]');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const xc = rect.width / 2;
            const yc = rect.height / 2;
            
            const dx = (x - xc) / xc;
            const dy = (y - yc) / yc;

            card.style.transform = `perspective(1000px) rotateX(${-dy * 6}deg) rotateY(${dx * 6}deg) translateY(-4px)`;
            
            // Spotlight coords
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });

    // --- 6. Toast Notification System ---
    function showToast(message) {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.classList.add('toast');
        toast.innerHTML = `✨ ${message}`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.transform = 'translateX(120%)';
            setTimeout(() => toast.remove(), 400);
        }, 3500);
    }

    // --- 7. Modals Management ---
    const modalOverlay = document.getElementById('modal-overlay');
    const modalTriggers = document.querySelectorAll('.modal-trigger');
    const modalBoxes = document.querySelectorAll('.modal-box');
    const modalCloses = document.querySelectorAll('.modal-close');

    modalTriggers.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetModalId = btn.getAttribute('data-modal');
            modalBoxes.forEach(box => box.style.display = 'none');
            const targetBox = document.getElementById(targetModalId);
            if (targetBox) {
                targetBox.style.display = 'block';
                modalOverlay.classList.add('open');
                modalOverlay.setAttribute('aria-hidden', 'false');
                const firstInput = targetBox.querySelector('input, select, button');
                if (firstInput) firstInput.focus();
            }
        });
    });

    function closeModal() {
        modalOverlay.classList.remove('open');
        modalOverlay.setAttribute('aria-hidden', 'true');
    }

    modalCloses.forEach(btn => btn.addEventListener('click', closeModal));
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // --- 8. Financial Markets Mock Data & Render ---
    const marketData = [
        { symbol: 'BTC/USD', name: 'Bitcoin', category: 'crypto', price: '67,420.00', change: '+3.42%', positive: true },
        { symbol: 'ETH/USD', name: 'Ethereum', category: 'crypto', price: '3,540.20', change: '+2.18%', positive: true },
        { symbol: 'SOL/USD', name: 'Solana', category: 'crypto', price: '148.50', change: '-0.94%', positive: false },
        { symbol: 'XAU/USD', name: 'Gold Spot', category: 'commodities', price: '2,388.45', change: '+1.84%', positive: true },
        { symbol: 'EUR/USD', name: 'Euro / US Dollar', category: 'forex', price: '1.0892', change: '+0.12%', positive: true },
        { symbol: 'GBP/USD', name: 'British Pound', category: 'forex', price: '1.2745', change: '-0.35%', positive: false },
        { symbol: 'S&P 500', name: 'S&P 500 Index', category: 'indices', price: '5,421.10', change: '+0.75%', positive: true },
        { symbol: 'NASDAQ', name: 'Nasdaq 100', category: 'indices', price: '19,250.80', change: '+1.10%', positive: true }
    ];

    const marketsGrid = document.getElementById('markets-grid');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const searchInput = document.getElementById('market-search-input');
    let currentCategory = 'all';
    let searchQuery = '';

    function renderMarkets() {
        if (!marketsGrid) return;
        marketsGrid.innerHTML = '';
        const filtered = marketData.filter(item => {
            const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
            const matchesSearch = item.symbol.toLowerCase().includes(searchQuery.toLowerCase()) || item.name.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });

        if (filtered.length === 0) {
            marketsGrid.innerHTML = '<p style="color: var(--text-muted); grid-column: span 3; text-align: center;">Инструменты не найдены (DEMO DATA)</p>';
            return;
        }

        filtered.forEach(item => {
            const card = document.createElement('div');
            card.classList.add('market-card', 'spotlight-card');
            card.setAttribute('data-neuron-tilt', '');
            card.innerHTML = `
                <div class="market-card-top">
                    <span class="market-symbol">${item.symbol}</span>
                    <span class="market-category">${item.category.toUpperCase()}</span>
                </div>
                <div class="market-price-row">
                    <span class="market-price font-mono">$${item.price}</span>
                    <span class="market-change ${item.positive ? 'positive' : 'negative'}">${item.change}</span>
                </div>
                <div style="font-size: 0.8rem; color: var(--text-muted);">${item.name} // DEMO</div>
            `;
            card.addEventListener('click', () => {
                showToast(`Выбран инструмент ${item.symbol} ($${item.price}). Демо-данные загружены.`);
            });
            marketsGrid.appendChild(card);
        });
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            currentCategory = btn.getAttribute('data-market');
            renderMarkets();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderMarkets();
        });
    }

    renderMarkets();

    // --- 9. Interactive Terminal Canvas Chart & Orderbook ---
    const chartCanvas = document.getElementById('terminal-chart-canvas');
    if (chartCanvas) {
        const cCtx = chartCanvas.getContext('2d');
        function resizeChartCanvas() {
            chartCanvas.width = chartCanvas.parentElement.clientWidth;
            chartCanvas.height = chartCanvas.parentElement.clientHeight;
            drawChart();
        }
        window.addEventListener('resize', resizeChartCanvas);
        resizeChartCanvas();

        function drawChart() {
            cCtx.clearRect(0, 0, chartCanvas.width, chartCanvas.height);
            
            // Grid lines
            cCtx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
            cCtx.lineWidth = 1;
            for (let i = 0; i < chartCanvas.width; i += 40) {
                cCtx.beginPath();
                cCtx.moveTo(i, 0);
                cCtx.lineTo(i, chartCanvas.height);
                cCtx.stroke();
            }
            for (let j = 0; j < chartCanvas.height; j += 40) {
                cCtx.beginPath();
                cCtx.moveTo(0, j);
                cCtx.lineTo(chartCanvas.width, j);
                cCtx.stroke();
            }

            // Simulated Price Curve
            const points = 50;
            const step = chartCanvas.width / points;
            cCtx.beginPath();
            cCtx.moveTo(0, chartCanvas.height * 0.5);

            let prevY = chartCanvas.height * 0.5;
            for (let i = 0; i <= points; i++) {
                const x = i * step;
                const noise = Math.sin(i * 0.3) * 30 + Math.cos(i * 0.1) * 20;
                const y = chartCanvas.height * 0.5 + noise + (i * 0.5);
                cCtx.lineTo(x, y);
                prevY = y;
            }

            cCtx.strokeStyle = '#10b981';
            cCtx.lineWidth = 2;
            cCtx.stroke();

            // Gradient fill under curve
            cCtx.lineTo(chartCanvas.width, chartCanvas.height);
            cCtx.lineTo(0, chartCanvas.height);
            cCtx.closePath();
            const fillGrad = cCtx.createLinearGradient(0, 0, 0, chartCanvas.height);
            fillGrad.addColorStop(0, 'rgba(16, 185, 129, 0.2)');
            fillGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
            cCtx.fillStyle = fillGrad;
            cCtx.fill();
        }

        // Orderbook simulation render
        const asksContainer = document.getElementById('orderbook-asks');
        const bidsContainer = document.getElementById('orderbook-bids');
        
        function renderOrderbook() {
            if (!asksContainer || !bidsContainer) return;
            asksContainer.innerHTML = '';
            bidsContainer.innerHTML = '';

            let basePrice = 2388.45;
            for (let i = 5; i > 0; i--) {
                const askPrice = (basePrice + i * 0.12).toFixed(2);
                const vol = (Math.random() * 2 + 0.5).toFixed(2);
                const div = document.createElement('div');
                div.classList.add('orderbook-row', 'ask-row');
                div.innerHTML = `<span>$${askPrice}</span><span>${vol}</span>`;
                asksContainer.appendChild(div);
            }

            for (let i = 1; i <= 5; i++) {
                const bidPrice = (basePrice - i * 0.12).toFixed(2);
                const vol = (Math.random() * 2 + 0.5).toFixed(2);
                const div = document.createElement('div');
                div.classList.add('orderbook-row', 'bid-row');
                div.innerHTML = `<span>$${bidPrice}</span><span>${vol}</span>`;
                bidsContainer.appendChild(div);
            }
        }
        renderOrderbook();
        setInterval(renderOrderbook, 4000);
    }

    // --- 10. Investment Calculator Logic ---
    const rangeCapital = document.getElementById('range-capital');
    const rangeMonths = document.getElementById('range-months');
    const valCapital = document.getElementById('val-capital');
    const valMonths = document.getElementById('val-months');
    const selectStrategy = document.getElementById('select-strategy');
    const calcResultSum = document.getElementById('calc-result-sum');

    function updateCalculator() {
        if (!rangeCapital) return;
        const cap = parseFloat(rangeCapital.value);
        const months = parseInt(rangeMonths.value);
        if (valCapital) valCapital.innerText = cap.toLocaleString();
        if (valMonths) valMonths.innerText = months;

        let rate = 0.282;
        if (selectStrategy.value === 'conservative') rate = 0.145;
        if (selectStrategy.value === 'aggressive') rate = 0.468;

        const result = cap * Math.pow(1 + rate / 12, months);
        if (calcResultSum) calcResultSum.innerText = '$' + Math.round(result).toLocaleString();
    }

    if (rangeCapital) {
        rangeCapital.addEventListener('input', updateCalculator);
        rangeMonths.addEventListener('input', updateCalculator);
        selectStrategy.addEventListener('change', updateCalculator);
        updateCalculator();
    }

    // --- 11. FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isOpen = item.classList.contains('active');
                faqItems.forEach(other => {
                    other.classList.remove('active');
                    const btn = other.querySelector('.faq-question');
                    if (btn) btn.setAttribute('aria-expanded', 'false');
                });
                if (!isOpen) {
                    item.classList.add('active');
                    question.setAttribute('aria-expanded', 'true');
                }
            });
        }
    });

    // --- 12. Forms Handling with Validation ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Запрос успешно отправлен! Персональный менеджер свяжется с вами (DEMO).');
            contactForm.reset();
        });
    }

    const modalAccountForm = document.getElementById('modal-account-form');
    if (modalAccountForm) {
        modalAccountForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Демо-аккаунт успешно создан! Проверьте почту для входа.');
            closeModal();
            modalAccountForm.reset();
        });
    }

    const modalLoginForm = document.getElementById('modal-login-form');
    if (modalLoginForm) {
        modalLoginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Успешная авторизация в NEURON AI 5.1 Terminal (DEMO).');
            closeModal();
            modalLoginForm.reset();
        });
    }

    // Trade buttons in terminal
    const btnBuyOrder = document.getElementById('btn-buy-order');
    const btnSellOrder = document.getElementById('btn-sell-order');
    if (btnBuyOrder) {
        btnBuyOrder.addEventListener('click', () => {
            const lotInput = document.getElementById('trade-lot-input');
            const lots = lotInput ? lotInput.value : '1.0';
            showToast(`DEMO BUY ордер успешно исполнен: ${lots} lot(s). Спред учтен.`);
        });
    }
    if (btnSellOrder) {
        btnSellOrder.addEventListener('click', () => {
            const lotInput = document.getElementById('trade-lot-input');
            const lots = lotInput ? lotInput.value : '1.0';
            showToast(`DEMO SELL ордер успешно исполнен: ${lots} lot(s). Спред учтен.`);
        });
    }

    // --- 13. GSAP ScrollTrigger & Counters Animation --- 
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Reveal sections
        const scrollRevs = document.querySelectorAll('.scroll-reveal');
        scrollRevs.forEach(el => {
            gsap.fromTo(el, 
                { opacity: 0, y: 30 }, 
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        });

        // Animated Numeric Counters
        const counters = document.querySelectorAll('[data-count]');
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-count'));
            const prefix = counter.getAttribute('data-prefix') || '';
            const suffix = counter.getAttribute('data-suffix') || '';
            
            ScrollTrigger.create({
                trigger: counter,
                start: 'top 85%',
                once: true,
                onEnter: () => {
                    let obj = { val: 0 };
                    gsap.to(obj, {
                        val: target,
                        duration: 2,
                        ease: 'power1.out',
                        onUpdate: () => {
                            let formatted = target % 1 !== 0 ? obj.val.toFixed(1) : Math.round(obj.val).toLocaleString();
                            counter.innerText = prefix + formatted + suffix;
                        }
                    });
                }
            });
        });
    }
});
