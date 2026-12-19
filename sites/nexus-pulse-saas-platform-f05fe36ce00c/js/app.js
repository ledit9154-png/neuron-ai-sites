document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle with accessibility support
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');

    function toggleMenu() {
        const isActive = navMenu.classList.toggle('active');
        burgerBtn.classList.toggle('active');
        burgerBtn.setAttribute('aria-expanded', isActive);
    }

    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener('click', toggleMenu);
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('active')) {
                    toggleMenu();
                }
            });
        });
    }

    // Toast notifications helper
    function showToast(message, type = 'success') {
        const container = document.getElementById('toastContainer');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<span>${type === 'success' ? '✅' : 'ℹ️'}</span> <span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    // Modal handling with focus trap and keyboard navigation
    const authModal = document.getElementById('authModal');
    const loginBtn = document.getElementById('loginBtn');
    const ctaDemoBtn = document.getElementById('ctaDemoBtn');
    const heroStartBtn = document.getElementById('heroStartBtn');
    const bottomCtaBtn = document.getElementById('bottomCtaBtn');
    const modalClose = document.getElementById('modalClose');
    const modalTitle = document.getElementById('modalTitle');
    let lastActiveElement = null;

    function openModal(title = 'Регистрация в Nexus Pulse') {
        lastActiveElement = document.activeElement;
        if (modalTitle) modalTitle.textContent = title;
        if (authModal) {
            authModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            const firstInput = authModal.querySelector('input');
            if (firstInput) firstInput.focus();
        }
    }

    function closeModal() {
        if (authModal) {
            authModal.classList.remove('active');
            document.body.style.overflow = '';
            if (lastActiveElement) lastActiveElement.focus();
        }
    }

    if (loginBtn) loginBtn.addEventListener('click', () => openModal('Вход в систему'));
    if (ctaDemoBtn) ctaDemoBtn.addEventListener('click', () => openModal('Начать бесплатный триал'));
    if (heroStartBtn) heroStartBtn.addEventListener('click', () => openModal('Начать 14 дней триала'));
    if (bottomCtaBtn) bottomCtaBtn.addEventListener('click', () => openModal('Быстрый старт'));

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (authModal) {
        authModal.addEventListener('click', (e) => {
            if (e.target === authModal) closeModal();
        });
    }

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && authModal && authModal.classList.contains('active')) {
            closeModal();
        }
    });

    document.querySelectorAll('.plan-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const planName = e.target.getAttribute('data-plan') || 'План';
            openModal(`Оформление тарифа: ${planName}`);
        });
    });

    const authForm = document.getElementById('authForm');
    if (authForm) {
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailField = document.getElementById('userEmail');
            const email = emailField ? emailField.value : 'user';
            showToast(`Успешно! Добро пожаловать, ${email}`);
            closeModal();
            authForm.reset();
        });
    }

    // Newsletter subscription
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('newsletterEmail');
            showToast(`Письмо для подписки отправлено на ${emailInput ? emailInput.value : 'email'}`);
            if (emailInput) emailInput.value = '';
        });
    }

    // Calculator logic
    const teamSizeRange = document.getElementById('teamSize');
    const avgSalaryRange = document.getElementById('avgSalary');
    const teamSizeVal = document.getElementById('teamSizeVal');
    const avgSalaryVal = document.getElementById('avgSalaryVal');
    const savedHours = document.getElementById('savedHours');
    const savedMoney = document.getElementById('savedMoney');

    function updateCalculator() {
        if (!teamSizeRange || !avgSalaryRange) return;
        const size = parseInt(teamSizeRange.value);
        const salary = parseInt(avgSalaryRange.value);

        if (teamSizeVal) teamSizeVal.textContent = size;
        if (avgSalaryVal) avgSalaryVal.textContent = salary;

        const hours = size * 4.8;
        const money = Math.round(hours * (salary / 160) * 12);

        if (savedHours) savedHours.textContent = `${Math.round(hours)} часов / мес`;
        if (savedMoney) savedMoney.textContent = `$${money.toLocaleString()}`;
    }

    if (teamSizeRange && avgSalaryRange) {
        teamSizeRange.addEventListener('input', updateCalculator);
        avgSalaryRange.addEventListener('input', updateCalculator);
        updateCalculator();
    }

    const calcApplyBtn = document.getElementById('calcApplyBtn');
    if (calcApplyBtn) {
        calcApplyBtn.addEventListener('click', () => {
            showToast('Расчет успешно отправлен на ваш email!');
        });
    }

    // Numeric counter animation for stats
    const statNumbers = document.querySelectorAll('.stat-num');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    statNumbers.forEach(stat => {
        const target = parseFloat(stat.getAttribute('data-count') || '0');
        const suffix = stat.getAttribute('data-suffix') || '';
        const duration = 2000;
        let startTime = null;

        if (prefersReducedMotion) {
            stat.textContent = target + suffix;
            return;
        }

        function animateCount(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const current = Math.min(progress / duration, 1);
            const easeProgress = 1 - Math.pow(1 - current, 3);
            const currentVal = (target * easeProgress).toFixed(target % 1 !== 0 ? 1 : 0);

            stat.textContent = currentVal + suffix;

            if (current < 1) {
                requestAnimationFrame(animateCount);
            } else {
                stat.textContent = target + suffix;
            }
        }

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    requestAnimationFrame(animateCount);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(stat);
    });

    // Hero Canvas Animation
    const heroCanvas = document.getElementById('heroCanvas');
    if (heroCanvas && !prefersReducedMotion) {
        const ctx = heroCanvas.getContext('2d');
        let width = heroCanvas.width = heroCanvas.offsetWidth || 400;
        let height = heroCanvas.height = heroCanvas.offsetHeight || 300;

        window.addEventListener('resize', () => {
            if (heroCanvas.offsetWidth && heroCanvas.offsetHeight) {
                width = heroCanvas.width = heroCanvas.offsetWidth;
                height = heroCanvas.height = heroCanvas.offsetHeight;
            }
        });

        let points = [];
        for (let i = 0; i < 35; i++) {
            points.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.8,
                vy: (Math.random() - 0.5) * 0.8
            });
        }

        function drawHeroCanvas() {
            ctx.clearRect(0, 0, width, height);
            ctx.strokeStyle = 'rgba(99, 102, 241, 0.15)';
            ctx.fillStyle = '#6366f1';

            points.forEach((p, index) => {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
                ctx.fill();

                for (let j = index + 1; j < points.length; j++) {
                    let p2 = points[j];
                    let dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                    if (dist < 100) {
                        ctx.strokeStyle = `rgba(99, 102, 241, ${1 - dist / 100})`;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            });
            requestAnimationFrame(drawHeroCanvas);
        }
        drawHeroCanvas();
    }

    // Analytics Chart Canvas
    const metricsCanvas = document.getElementById('metricsCanvas');
    if (metricsCanvas) {
        const mCtx = metricsCanvas.getContext('2d');
        let mWidth = metricsCanvas.width = metricsCanvas.offsetWidth || 500;
        let mHeight = metricsCanvas.height = metricsCanvas.offsetHeight || 250;

        window.addEventListener('resize', () => {
            if (metricsCanvas.offsetWidth && metricsCanvas.offsetHeight) {
                mWidth = metricsCanvas.width = metricsCanvas.offsetWidth;
                mHeight = metricsCanvas.height = metricsCanvas.offsetHeight;
                drawChart(currentDataset);
            }
        });

        const datasets = {
            revenue: {
                title: 'Динамика доходов (USD)',
                data: [18000, 24000, 31000, 42000, 56000, 72000, 95000],
                labels: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл']
            },
            users: {
                title: 'Активные пользователи',
                data: [1200, 1900, 2800, 4100, 5900, 8400, 12500],
                labels: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл']
            },
            tasks: {
                title: 'Выполненные задачи (тыс.)',
                data: [14, 22, 35, 48, 65, 89, 120],
                labels: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл']
            }
        };

        let currentDataset = datasets.revenue;

        function drawChart(dataset) {
            if (!mCtx) return;
            mCtx.clearRect(0, 0, mWidth, mHeight);
            const data = dataset.data;
            const max = Math.max(...data) * 1.1;
            const stepX = mWidth / (data.length - 1);

            const gradient = mCtx.createLinearGradient(0, 0, 0, mHeight);
            gradient.addColorStop(0, 'rgba(99, 102, 241, 0.4)');
            gradient.addColorStop(1, 'rgba(99, 102, 241, 0.0)');

            mCtx.beginPath();
            mCtx.moveTo(0, mHeight);
            data.forEach((val, i) => {
                const x = i * stepX;
                const y = mHeight - (val / max) * (mHeight - 30);
                if (i === 0) mCtx.moveTo(x, y);
                else mCtx.lineTo(x, y);
            });
            mCtx.lineTo(mWidth, mHeight);
            mCtx.closePath();
            mCtx.fillStyle = gradient;
            mCtx.fill();

            mCtx.beginPath();
            data.forEach((val, i) => {
                const x = i * stepX;
                const y = mHeight - (val / max) * (mHeight - 30);
                if (i === 0) mCtx.moveTo(x, y);
                else mCtx.lineTo(x, y);
            });
            mCtx.strokeStyle = '#6366f1';
            mCtx.lineWidth = 3;
            mCtx.stroke();

            data.forEach((val, i) => {
                const x = i * stepX;
                const y = mHeight - (val / max) * (mHeight - 30);

                mCtx.beginPath();
                mCtx.arc(x, y, 5, 0, Math.PI * 2);
                mCtx.fillStyle = '#121824';
                mCtx.fill();
                mCtx.strokeStyle = '#6366f1';
                mCtx.lineWidth = 2;
                mCtx.stroke();

                mCtx.fillStyle = '#94a3b8';
                mCtx.font = '12px Inter, sans-serif';
                mCtx.fillText(dataset.labels[i], x - 10, mHeight - 5);
            });
        }

        drawChart(currentDataset);

        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.tab-btn').forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                e.target.classList.add('active');
                e.target.setAttribute('aria-selected', 'true');
                const tabKey = e.target.getAttribute('data-tab');
                if (tabKey && datasets[tabKey]) {
                    currentDataset = datasets[tabKey];
                    const chartTitleEl = document.getElementById('chartTitle');
                    if (chartTitleEl) chartTitleEl.textContent = currentDataset.title;
                    drawChart(currentDataset);
                }
            });
        });
    }

    // Phaser 3 Simulation Game Implementation
    let phaserGameInstance = null;
    const simStartBtn = document.getElementById('simStartBtn');
    const simResetBtn = document.getElementById('simResetBtn');
    const simScoreEl = document.getElementById('simScore');
    const simStatusEl = document.getElementById('simStatus');

    class TaskSimulatorScene extends Phaser.Scene {
        constructor() {
            super('TaskSimulatorScene');
            this.score = 0;
            this.gameRunning = false;
            this.player = null;
            this.cursors = null;
            this.tasksGroup = null;
            this.bugsGroup = null;
            this.spawnTimer = null;
        }

        create() {
            this.score = 0;
            this.gameRunning = true;
            if (simStatusEl) simStatusEl.textContent = 'Симуляция активна';
            if (simScoreEl) simScoreEl.textContent = '0';

            // Background grid visual
            this.add.grid(450, 200, 900, 400, 40, 40, 0x0a0d14, 1, 0x1f293d, 0.4);

            // Player (Task Processor paddle)
            this.player = this.add.rectangle(450, 360, 90, 20, 0x6366f1);
            this.physics.add.existing(this.player);
            this.player.body.setImmovable(true);
            this.player.body.setCollideWorldBounds(true);

            // Groups
            this.tasksGroup = this.physics.add.group();
            this.bugsGroup = this.physics.add.group();

            // Input
            this.cursors = this.input.keyboard.createCursorKeys();

            // Collisions
            this.physics.add.overlap(this.player, this.tasksGroup, this.collectTask, null, this);
            this.physics.add.overlap(this.player, this.bugsGroup, this.hitBug, null, this);

            // Spawner
            this.spawnTimer = this.time.addEvent({
                delay: 900,
                callback: this.spawnEntity,
                callbackScope: this,
                loop: true
            });
        }

        update() {
            if (!this.gameRunning) return;

            // Keyboard movement
            if (this.cursors.left.isDown) {
                this.player.x -= 8;
            } else if (this.cursors.right.isDown) {
                this.player.x += 8;
            }

            // Mouse / touch movement
            if (this.input.activePointer.isDown) {
                const pointerX = this.input.activePointer.x;
                // Map canvas coordinate to container width if needed
                this.player.x = Phaser.Math.Linear(this.player.x, pointerX, 0.2);
            }

            this.player.body.updateFromGameObject();
        }

        spawnEntity() {
            if (!this.gameRunning) return;
            const x = Phaser.Math.Between(40, 860);
            const isBug = Math.random() < 0.3;

            if (isBug) {
                const bug = this.add.circle(x, 0, 12, 0xef4444);
                this.physics.add.existing(bug);
                bug.body.setVelocityY(Phaser.Math.Between(140, 240));
                this.bugsGroup.add(bug);
            } else {
                const task = this.add.rectangle(x, 0, 24, 24, 0x10b981);
                this.physics.add.existing(task);
                task.body.setVelocityY(Phaser.Math.Between(120, 220));
                this.tasksGroup.add(task);
            }
        }

        collectTask(player, task) {
            task.destroy();
            this.score += 10;
            if (simScoreEl) simScoreEl.textContent = this.score;
        }

        hitBug(player, bug) {
            bug.destroy();
            this.score = Math.max(0, this.score - 15);
            if (simScoreEl) simScoreEl.textContent = this.score;
            if (simStatusEl) simStatusEl.textContent = 'Внимание: Обнаружен баг!';
            this.time.delayedCall(1000, () => {
                if (this.gameRunning && simStatusEl) simStatusEl.textContent = 'Симуляция активна';
            });
        }

        stopGame() {
            this.gameRunning = false;
            if (this.spawnTimer) this.spawnTimer.remove();
            this.physics.pause();
            if (simStatusEl) simStatusEl.textContent = `Симуляция завершена. Итог: ${this.score} очков`;
        }
    }

    function initPhaserGame() {
        const container = document.getElementById('phaserGameContainer');
        if (!container || phaserGameInstance) return;

        const config = {
            type: Phaser.AUTO,
            width: container.clientWidth || 800,
            height: 400,
            parent: 'phaserGameContainer',
            backgroundColor: '#0a0d14',
            physics: {
                default: 'arcade',
                arcade: {
                    gravity: { y: 0 },
                    debug: false
                }
            },
            scene: TaskSimulatorScene
        };

        phaserGameInstance = new Phaser.Game(config);
    }

    if (simStartBtn) {
        simStartBtn.addEventListener('click', () => {
            if (!phaserGameInstance) {
                initPhaserGame();
                showToast('Симулятор запущен!');
            } else {
                // Restart scene if already exists
                const scene = phaserGameInstance.scene.getScene('TaskSimulatorScene');
                if (scene) {
                    scene.scene.restart();
                    showToast('Симулятор перезапущен!');
                }
            }
        });
    }

    if (simResetBtn) {
        simResetBtn.addEventListener('click', () => {
            if (phaserGameInstance) {
                const scene = phaserGameInstance.scene.getScene('TaskSimulatorScene');
                if (scene) {
                    scene.stopGame();
                }
                showToast('Симулятор сброшен.');
            }
        });
    }
});