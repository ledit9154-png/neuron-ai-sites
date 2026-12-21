document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const burgerBtn = document.getElementById('burgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    burgerBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });

    // Modal Handling
    const modal = document.getElementById('testDriveModal');
    const openModalBtns = [document.getElementById('openModalBtn'), document.getElementById('mobileModalBtn'), document.getElementById('ctaModalBtn')];
    const closeModalBtn = document.getElementById('closeModalBtn');

    openModalBtns.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', () => {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        }
    });

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    closeModalBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Test Drive Form Submission
    const form = document.getElementById('testDriveForm');
    const formSuccess = document.getElementById('formSuccess');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        formSuccess.style.display = 'block';
        setTimeout(() => {
            closeModal();
            form.reset();
            formSuccess.style.display = 'none';
            showToast('Заявка на тест-драйв успешно отправлена!');
        }, 2000);
    });

    // Toast Notification helper
    function showToast(text) {
        const toast = document.getElementById('toastNotification');
        const toastText = document.getElementById('toastText');
        toastText.textContent = text;
        toast.classList.add('active');
        setTimeout(() => {
            toast.classList.remove('active');
        }, 3500);
    }

    // Interactive 3D / 2D Canvas Car Rotator & Customizer
    const canvas = document.getElementById('carCanvas');
    const ctx = canvas.getContext('2d');
    const loader = document.getElementById('canvasLoader');

    function resizeCanvas() {
        const rect = canvas.parentElement.getBoundingClientRect();
        canvas.width = rect.width * window.devicePixelRatio;
        canvas.height = rect.height * window.devicePixelRatio;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Car State
    let carState = {
        angle: 0,
        targetAngle: 0,
        isDragging: false,
        startX: 0,
        basePrice: 28490000,
        color: '#00f2fe',
        colorName: 'Квантовый Синий',
        wheelType: 'standard',
        wheelPrice: 0,
        interior: 'obsidian',
        interiorPrice: 0
    };

    function updateTotalPrice() {
        const totalPrice = carState.basePrice + carState.wheelPrice + carState.interiorPrice;
        const formatted = '₽ ' + totalPrice.toLocaleString('ru-RU');
        const priceEl = document.getElementById('totalPriceText');
        if (priceEl) {
            priceEl.textContent = formatted;
        }
    }

    // Hide loader after short simulation
    setTimeout(() => {
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => loader.remove(), 500);
        }
    }, 800);

    // Mouse / Touch events for rotation with passive option where appropriate
    const canvasWrapper = document.getElementById('canvasWrapper');

    canvasWrapper.addEventListener('mousedown', (e) => {
        carState.isDragging = true;
        carState.startX = e.clientX;
    });

    window.addEventListener('mousemove', (e) => {
        if (!carState.isDragging) return;
        const deltaX = e.clientX - carState.startX;
        carState.targetAngle += deltaX * 0.008;
        carState.startX = e.clientX;
    });

    window.addEventListener('mouseup', () => {
        carState.isDragging = false;
    });

    // Touch support
    canvasWrapper.addEventListener('touchstart', (e) => {
        carState.isDragging = true;
        carState.startX = e.touches[0].clientX;
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
        if (!carState.isDragging) return;
        const deltaX = e.touches[0].clientX - carState.startX;
        carState.targetAngle += deltaX * 0.008;
        carState.startX = e.touches[0].clientX;
    }, { passive: true });

    window.addEventListener('touchend', () => {
        carState.isDragging = false;
    });

    // Color swatches interaction
    const swatches = document.querySelectorAll('.swatch');
    const colorNameEl = document.getElementById('currentColorName');

    swatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            swatches.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');
            carState.color = swatch.getAttribute('data-color');
            carState.colorName = swatch.getAttribute('data-name');
            colorNameEl.textContent = carState.colorName;
            showToast(`Цвет кузова изменен: ${carState.colorName}`);
        });
    });

    // Wheel buttons interaction
    const wheelBtns = document.querySelectorAll('.wheel-btn');
    wheelBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            wheelBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            carState.wheelType = btn.getAttribute('data-wheel');
            carState.wheelPrice = carState.wheelType === 'sport' ? 250000 : (carState.wheelType === 'turbine' ? 450000 : 0);
            updateTotalPrice();
            showToast(`Колесные диски обновлены`);
        });
    });

    // Interior buttons interaction
    const interiorBtns = document.querySelectorAll('.interior-btn');
    interiorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            interiorBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            carState.interior = btn.getAttribute('data-interior');
            carState.interiorPrice = carState.interior === 'white' ? 350000 : (carState.interior === 'carbon' ? 550000 : 0);
            updateTotalPrice();
            showToast(`Салон обновлен`);
        });
    });

    // Order config button
    document.getElementById('orderConfigBtn').addEventListener('click', () => {
        showToast('Конфигурация сохранена! Переход к оформлению...');
        setTimeout(() => {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }, 800);
    });

    // Model card buttons
    document.querySelectorAll('.select-model-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modelName = e.target.getAttribute('data-model');
            const modelPrice = parseInt(e.target.getAttribute('data-price'), 10) || 28490000;
            carState.basePrice = modelPrice;
            document.querySelector('.hero-title').textContent = modelName;
            
            // Sync modal select dropdown
            const clientModelSelect = document.getElementById('clientModel');
            if (clientModelSelect) {
                for (let opt of clientModelSelect.options) {
                    if (opt.value === modelName) {
                        opt.selected = true;
                        break;
                    }
                }
            }
            
            updateTotalPrice();
            showToast(`Выбрана модель: ${modelName}`);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // Canvas Rendering Loop for Stylized 3D-like Car
    function renderCar() {
        const width = canvas.parentElement.clientWidth;
        const height = canvas.parentElement.clientHeight;
        
        ctx.clearRect(0, 0, width, height);

        // Smooth interpolation for rotation
        carState.angle += (carState.targetAngle - carState.angle) * 0.1;

        ctx.save();
        ctx.translate(width / 2, height / 2 + 20);

        const cosA = Math.cos(carState.angle);
        const sinA = Math.sin(carState.angle);

        // Draw floor reflection / glow
        const grad = ctx.createRadialGradient(0, 40, 10, 0, 40, 180);
        grad.addColorStop(0, 'rgba(0, 242, 254, 0.25)');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(0, 50, 180 + Math.sin(carState.angle) * 20, 60, 0, 0, Math.PI * 2);
        ctx.fill();

        // Draw stylized futuristic car representation based on rotation angle
        // Car Body Shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.beginPath();
        ctx.ellipse(0, 35, 160 * Math.abs(cosA) + 40, 25, 0, 0, Math.PI * 2);
        ctx.fill();

        // Main Body Paint with selected color
        ctx.fillStyle = carState.color;
        ctx.shadowColor = carState.color;
        ctx.shadowBlur = 25;

        ctx.beginPath();
        // Sleek aerodynamic body silhouette
        const scaleFactor = 1 + (cosA * 0.05);
        ctx.scale(scaleFactor, 1);

        if (cosA >= 0) {
            // Front facing right
            ctx.moveTo(-140, 15);
            ctx.bezierCurveTo(-130, -10, -80, -35, -20, -40);
            ctx.bezierCurveTo(40, -45, 90, -30, 130, -5);
            ctx.bezierCurveTo(150, 5, 155, 20, 140, 25);
            ctx.bezierCurveTo(90, 30, -90, 30, -140, 15);
        } else {
            // Front facing left
            ctx.moveTo(140, 15);
            ctx.bezierCurveTo(130, -10, 80, -35, 20, -40);
            ctx.bezierCurveTo(-40, -45, -90, -30, -130, -5);
            ctx.bezierCurveTo(-150, 5, -155, 20, -140, 25);
            ctx.bezierCurveTo(-90, 30, 90, 30, 140, 15);
        }
        ctx.closePath();
        ctx.fill();

        ctx.shadowBlur = 0; // reset shadow for glass & details

        // Cabin Glass Canopy
        ctx.fillStyle = carState.interior === 'white' ? 'rgba(200, 210, 230, 0.85)' : 'rgba(10, 15, 30, 0.85)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-60, -25);
        ctx.lineTo(-20, -50);
        ctx.lineTo(40, -48);
        ctx.lineTo(80, -20);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Wheels based on wheelType
        const wheelOffset = 95;
        drawWheel(-wheelOffset, 30, carState.wheelType);
        drawWheel(wheelOffset, 30, carState.wheelType);

        // Headlights & Accent LED
        ctx.fillStyle = '#00f2fe';
        ctx.shadowColor = '#00f2fe';
        ctx.shadowBlur = 15;
        ctx.beginPath();
        if (cosA >= 0) {
            ctx.arc(135, 12, 4, 0, Math.PI * 2);
        } else {
            ctx.arc(-135, 12, 4, 0, Math.PI * 2);
        }
        ctx.fill();

        ctx.restore();
        requestAnimationFrame(renderCar);
    }

    function drawWheel(x, y, type) {
        ctx.save();
        ctx.translate(x, y);
        
        // Tire
        ctx.fillStyle = '#111318';
        ctx.strokeStyle = '#2c313c';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(0, 0, 22, 28, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Rim design
        ctx.fillStyle = type === 'sport' ? '#4facfe' : (type === 'turbine' ? '#a78bfa' : '#94a3b8');
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();

        // Rim spokes
        ctx.strokeStyle = '#080d1a';
        ctx.lineWidth = 2;
        for (let i = 0; i < (type === 'turbine' ? 8 : 5); i++) {
            const angle = (i * Math.PI * 2) / (type === 'turbine' ? 8 : 5);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(angle) * 14, Math.sin(angle) * 14);
            ctx.stroke();
        }

        ctx.restore();
    }

    requestAnimationFrame(renderCar);

    // Animated Numbers Counter on scroll
    const counters = document.querySelectorAll('.spec-value');
    let animated = false;

    function runCounters() {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-count');
            const decimals = +counter.getAttribute('data-decimals') || 0;
            const suffix = counter.getAttribute('data-suffix') || '';
            const duration = 2000;
            let startTime = null;

            function updateCount(currentTime) {
                if (!startTime) startTime = currentTime;
                const progress = currentTime - startTime;
                const percentage = Math.min(progress / duration, 1);
                
                // easeOutQuad
                const current = target * (percentage * (2 - percentage));
                
                counter.textContent = current.toFixed(decimals) + suffix;

                if (percentage < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    counter.textContent = target.toFixed(decimals) + suffix;
                }
            }
            requestAnimationFrame(updateCount);
        });
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                runCounters();
            }
        });
    }, { threshold: 0.3 });

    const specsSection = document.getElementById('specs');
    if (specsSection) {
        observer.observe(specsSection);
    }
});