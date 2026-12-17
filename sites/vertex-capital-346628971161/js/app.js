/* VERTEX CAPITAL — High-Performance Fintech & Animation Engine */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Custom Magnetic Cursor
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        if (cursorDot && cursorOutline) {
            cursorDot.style.transform = `translate(${posX}px, ${posY}px)`;
            cursorOutline.animate({
                transform: `translate(${posX}px, ${posY}px)`
            }, { duration: 150, fill: 'forwards' });
        }
    });

    // 2. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');

    if (mobileToggle && mobileDrawer) {
        mobileToggle.addEventListener('click', () => {
            mobileDrawer.classList.toggle('active');
        });

        document.querySelectorAll('.mobile-nav-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileDrawer.classList.remove('active');
            });
        });
    }

    // 3. Three.js 3D Hero Canvas
    const canvasContainer = document.getElementById('canvas-container');
    if (canvasContainer && typeof THREE !== 'undefined') {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(60, canvasContainer.clientWidth / canvasContainer.clientHeight, 0.1, 1000);
        camera.position.z = 5;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        canvasContainer.appendChild(renderer.domElement);

        // Create Torus Knot (Quantum Financial Structure)
        const geometry = new THREE.TorusKnotGeometry(1.2, 0.35, 128, 32);
        const material = new THREE.MeshStandardMaterial({
            color: 0x00f0ff,
            roughness: 0.2,
            metalness: 0.8,
            wireframe: false
        });
        const torusKnot = new THREE.Mesh(geometry, material);
        scene.add(torusKnot);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);

        const pointLight = new THREE.PointLight(0x10b981, 2, 50);
        pointLight.position.set(5, 5, 5);
        scene.add(pointLight);

        const pointLight2 = new THREE.PointLight(0x7000ff, 2, 50);
        pointLight2.position.set(-5, -5, 5);
        scene.add(pointLight2);

        // Mouse interaction
        let mouseX = 0;
        let mouseY = 0;
        window.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth) - 0.5;
            mouseY = (e.clientY / window.innerHeight) - 0.5;
        });

        const animate = () => {
            requestAnimationFrame(animate);
            torusKnot.rotation.x += 0.005 + (mouseY * 0.05);
            torusKnot.rotation.y += 0.007 + (mouseX * 0.05);
            renderer.render(scene, camera);
        };
        animate();

        window.addEventListener('resize', () => {
            camera.aspect = canvasContainer.clientWidth / canvasContainer.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
        });
    }

    // 4. GSAP Counter Animation & Scroll Animations
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Counters
        const counters = document.querySelectorAll('.metric-num');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const prefix = counter.getAttribute('data-prefix') || '';
            const suffix = counter.getAttribute('data-suffix') || '';

            ScrollTrigger.create({
                trigger: counter,
                start: 'top 85%',
                once: true,
                onEnter: () => {
                    gsap.to({ val: 0 }, {
                        val: target,
                        duration: 2.5,
                        ease: 'power2.out',
                        onUpdate: function() {
                            counter.textContent = prefix + Math.floor(this.targets()[0].val).toLocaleString() + suffix;
                        }
                    });
                }
            });
        });

        // Section Reveals
        gsap.utils.toArray('.section-title, .section-desc, .strategy-card, .as-item').forEach(el => {
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                },
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out'
            });
        });
    }

    // 5. 3D Tilt Effect on Cards
    const tiltCards = document.querySelectorAll('[data-neuron-tilt]');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });

    // 6. Live Markets Data & Search (DEMO DATA)
    const rawMarketsData = [
        { name: 'Bitcoin', symbol: 'BTC', category: 'crypto', price: 92450.00, change: 5.84, volume: '$42.8B', icon: '₿' },
        { name: 'Ethereum', symbol: 'ETH', category: 'crypto', price: 3420.50, change: 3.12, volume: '$18.2B', icon: 'Ξ' },
        { name: 'Solana', symbol: 'SOL', category: 'crypto', price: 210.80, change: -1.45, volume: '$6.5B', icon: 'S' },
        { name: 'Apple Inc.', symbol: 'AAPL', category: 'stocks', price: 235.10, change: 1.45, volume: '$12.4B', icon: '' },
        { name: 'NVIDIA Corp.', symbol: 'NVDA', category: 'stocks', price: 142.80, change: 4.10, volume: '$24.1B', icon: 'N' },
        { name: 'Tesla Inc.', symbol: 'TSLA', category: 'stocks', price: 220.40, change: -2.30, volume: '$9.8B', icon: 'T' },
        { name: 'EUR / USD', symbol: 'EURUSD', category: 'forex', price: 1.0845, change: -0.15, volume: '$140B', icon: '€' },
        { name: 'GBP / USD', symbol: 'GBPUSD', category: 'forex', price: 1.2910, change: 0.22, volume: '$95B', icon: '£' },
        { name: 'Gold (Spot)', symbol: 'XAU', category: 'commodities', price: 2745.80, change: 0.89, volume: '$45B', icon: 'Au' },
        { name: 'WTI Crude Oil', symbol: 'OIL', category: 'commodities', price: 72.40, change: -1.10, volume: '$28B', icon: 'OIL' }
    ];

    const tableBody = document.getElementById('market-table-body');
    const searchInput = document.getElementById('market-search-input');
    const filterBtns = document.querySelectorAll('.filter-btn');

    let currentCategory = 'all';
    let searchQuery = '';

    function renderMarkets() {
        if (!tableBody) return;
        tableBody.innerHTML = '';

        const filtered = rawMarketsData.filter(item => {
            const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
            const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.symbol.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });

        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 2rem;">Активы не найдены</td></tr>`;
            return;
        }

        filtered.forEach(item => {
            const isPos = item.change >= 0;
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div class="asset-cell">
                        <div class="asset-icon">${item.icon}</div>
                        <span>${item.name}</span>
                    </div>
                </td>
                <td style="font-weight: 700; color: var(--secondary);">${item.symbol}</td>
                <td>$${item.price.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                <td class="${isPos ? 'positive' : 'negative'}">${isPos ? '+' : ''}${item.change}%</td>
                <td>${item.volume}</td>
                <td><button class="btn-glow open-modal-btn" data-modal="account-modal" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;">Торговать</button></td>
            `;
            tableBody.appendChild(row);
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderMarkets();
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.getAttribute('data-filter');
            renderMarkets();
        });
    });

    renderMarkets();

    // 7. Interactive Analytics Canvas Chart
    const chartCanvas = document.getElementById('main-chart-canvas');
    if (chartCanvas) {
        const ctx = chartCanvas.getContext('2d');
        
        function resizeCanvas() {
            chartCanvas.width = chartCanvas.parentElement.clientWidth;
            chartCanvas.height = chartCanvas.parentElement.clientHeight;
            drawChart();
        }

        let currentSymbol = 'BTC';
        let currentTF = '1W';

        function getChartPoints() {
            // Generate realistic demo curve based on symbol
            const base = currentSymbol === 'BTC' ? 90000 : currentSymbol === 'ETH' ? 3400 : currentSymbol === 'SPX' ? 5800 : 2700;
            const points = [];
            let val = base;
            for (let i = 0; i < 30; i++) {
                val += (Math.random() - 0.45) * (base * 0.015);
                points.push(val);
            }
            return points;
        }

        let dataPoints = getChartPoints();

        function drawChart() {
            ctx.clearRect(0, 0, chartCanvas.width, chartCanvas.height);

            const w = chartCanvas.width;
            const h = chartCanvas.height;
            const max = Math.max(...dataPoints);
            const min = Math.min(...dataPoints);
            const range = max - min || 1;

            // Draw Grid Lines
            ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
            ctx.lineWidth = 1;
            for (let i = 1; i < 4; i++) {
                const y = (h / 4) * i;
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(w, y);
                ctx.stroke();
            }

            // Gradient Area
            const grad = ctx.createLinearGradient(0, 0, 0, h);
            grad.addColorStop(0, 'rgba(0, 240, 255, 0.3)');
            grad.addColorStop(1, 'rgba(0, 240, 255, 0.0)');

            ctx.beginPath();
            ctx.moveTo(0, h);
            dataPoints.forEach((p, idx) => {
                const x = (idx / (dataPoints.length - 1)) * w;
                const y = h - ((p - min) / range) * (h - 40) - 20;
                if (idx === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            });
            ctx.lineTo(w, h);
            ctx.lineTo(0, h);
            ctx.fillStyle = grad;
            ctx.fill();

            // Line
            ctx.beginPath();
            dataPoints.forEach((p, idx) => {
                const x = (idx / (dataPoints.length - 1)) * w;
                const y = h - ((p - min) / range) * (h - 40) - 20;
                if (idx === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            });
            ctx.strokeStyle = '#00F0FF';
            ctx.lineWidth = 3;
            ctx.stroke();
        }

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        // Tab switches
        document.querySelectorAll('.t-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.t-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                currentSymbol = tab.getAttribute('data-symbol');
                dataPoints = getChartPoints();
                drawChart();

                const priceEl = document.getElementById('analyst-price');
                if (priceEl) {
                    const p = currentSymbol === 'BTC' ? '$92,450.00' : currentSymbol === 'ETH' ? '$3,420.50' : currentSymbol === 'SPX' ? '$5,840.15' : '$2,745.80';
                    priceEl.textContent = p;
                }
            });
        });

        document.querySelectorAll('.tf-btn').forEach(tf => {
            tf.addEventListener('click', () => {
                document.querySelectorAll('.tf-btn').forEach(t => t.classList.remove('active'));
                tf.classList.add('active');
                currentTF = tf.getAttribute('data-tf');
                dataPoints = getChartPoints();
                drawChart();
            });
        });
    }

    // 8. Compound Interest Calculator
    const rangeAmount = document.getElementById('range-amount');
    const rangeMonthly = document.getElementById('range-monthly');
    const rangeYears = document.getElementById('range-years');
    const rangeApy = document.getElementById('range-apy');

    const valAmount = document.getElementById('val-amount');
    const valMonthly = document.getElementById('val-monthly');
    const valYears = document.getElementById('val-years');
    const valApy = document.getElementById('val-apy');

    const calcTotal = document.getElementById('calc-total-result');
    const calcInvested = document.getElementById('calc-invested');
    const calcProfit = document.getElementById('calc-profit');

    function updateCalculator() {
        if (!rangeAmount) return;
        const p = parseFloat(rangeAmount.value);
        const m = parseFloat(rangeMonthly.value);
        const y = parseInt(rangeYears.value);
        const apy = parseFloat(rangeApy.value) / 100;

        valAmount.textContent = '$' + p.toLocaleString();
        valMonthly.textContent = '$' + m.toLocaleString();
        valYears.textContent = y + (y === 1 ? ' год' : y < 5 ? ' года' : ' лет');
        valApy.textContent = (apy * 100) + '%';

        // Compound interest formula with monthly contributions
        let total = p;
        let totalInvested = p;
        const monthlyRate = apy / 12;

        for (let i = 0; i < y * 12; i++) {
            total = (total + m) * (1 + monthlyRate);
            totalInvested += m;
        }

        const profit = total - totalInvested;

        calcTotal.textContent = '$' + Math.round(total).toLocaleString();
        calcInvested.textContent = '$' + Math.round(totalInvested).toLocaleString();
        calcProfit.textContent = '$' + Math.round(profit).toLocaleString();
    }

    [rangeAmount, rangeMonthly, rangeYears, rangeApy].forEach(input => {
        if (input) input.addEventListener('input', updateCalculator);
    });
    updateCalculator();

    // 9. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(i => {
                i.classList.remove('active');
                const qBtn = i.querySelector('.faq-question');
                if (qBtn) qBtn.setAttribute('aria-expanded', 'false');
            });
            if (!isActive) {
                item.classList.add('active');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // 10. Modals, Forms & Toasts
    const modalOverlay = document.getElementById('account-modal');
    const closeModalBtn = document.getElementById('modal-close-btn');

    function showToast(message) {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<span>⚡</span> <span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }

    // Event delegation for opening modals to handle dynamically created elements
    document.body.addEventListener('click', (e) => {
        const btn = e.target.closest('.open-modal-btn');
        if (btn) {
            e.preventDefault();
            if (modalOverlay) modalOverlay.classList.add('active');
        }
    });

    if (closeModalBtn && modalOverlay) {
        closeModalBtn.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
        });
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) modalOverlay.classList.remove('active');
        });
    }

    const leadForm = document.getElementById('lead-form');
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Заявка успешно отправлена! Менеджер свяжется с вами.');
            leadForm.reset();
        });
    }

    const modalForm = document.getElementById('modal-account-form');
    if (modalForm) {
        modalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            modalOverlay.classList.remove('active');
            showToast('Демо-счёт успешно создан! Проверьте почту.');
            modalForm.reset();
        });
    }
});