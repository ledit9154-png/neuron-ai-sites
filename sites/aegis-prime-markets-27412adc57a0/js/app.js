document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Анимированные счетчики (GSAP / ScrollTrigger) ---
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        const statNumbers = document.querySelectorAll('.stat-num');
        statNumbers.forEach(el => {
            const target = +el.getAttribute('data-count');
            const suffix = el.getAttribute('data-suffix') || '';
            const prefix = el.getAttribute('data-prefix') || '';
            
            ScrollTrigger.create({
                trigger: el,
                start: 'top 85%',
                once: true,
                onEnter: () => {
                    gsap.to({
                        val: 0
                    }, {
                        val: target,
                        duration: 2.5,
                        ease: 'power2.out',
                        onUpdate: function() {
                            el.textContent = prefix + Math.floor(this.targets()[0].val).toLocaleString() + suffix;
                        }
                    });
                }
            });
        });

        // Плавное появление секций при прокрутке
        const sections = document.querySelectorAll('.section');
        sections.forEach(sec => {
            sec.classList.add('reveal-on-scroll');
            ScrollTrigger.create({
                trigger: sec,
                start: 'top 90%',
                once: true,
                onEnter: () => {
                    sec.classList.add('revealed');
                }
            });
        });
    }

    // --- 2. Мобильное меню (Drawer) ---
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileClose = document.getElementById('mobileClose');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function openMobileMenu() {
        if (mobileMenu && mobileOverlay) {
            mobileMenu.classList.add('active');
            mobileOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeMobileMenu() {
        if (mobileMenu && mobileOverlay) {
            mobileMenu.classList.remove('active');
            mobileOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    if (mobileToggle) mobileToggle.addEventListener('click', openMobileMenu);
    if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);
    if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobileMenu);
    mobileLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

    // --- 3. Живой график в мини-терминале (Canvas) ---
    const canvas = document.getElementById('miniChart');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        
        function resizeCanvas() {
            canvas.width = canvas.parentElement.offsetWidth;
            canvas.height = canvas.parentElement.offsetHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        let chartData = [1.0820, 1.0828, 1.0822, 1.0835, 1.0831, 1.0840, 1.0838, 1.0845];
        
        function drawChart() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const max = Math.max(...chartData);
            const min = Math.min(...chartData);
            const range = max - min || 0.0001;
            const padding = 15;
            const w = canvas.width;
            const h = canvas.height - padding * 2;
            
            ctx.beginPath();
            ctx.strokeStyle = '#10B981';
            ctx.lineWidth = 2.5;
            
            chartData.forEach((val, index) => {
                const x = (index / (chartData.length - 1)) * w;
                const y = padding + (1 - (val - min) / range) * h;
                if (index === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            });
            ctx.stroke();

            ctx.lineTo(w, canvas.height);
            ctx.lineTo(0, canvas.height);
            ctx.fillStyle = 'rgba(16, 185, 129, 0.1)';
            ctx.fill();
        }

        drawChart();

        setInterval(() => {
            const last = chartData[chartData.length - 1];
            const delta = (Math.random() - 0.48) * 0.0006;
            const newVal = +(last + delta).toFixed(5);
            chartData.shift();
            chartData.push(newVal);
            
            const activePriceEl = document.getElementById('activePairPrice');
            if (activePriceEl) activePriceEl.textContent = newVal;
            drawChart();
        }, 3000);
    }

    // --- 4. Переключение пар в мини-терминале ---
    const pairTabs = document.querySelectorAll('.pair-tab');
    const activePairName = document.getElementById('activePairName');
    const activePairPrice = document.getElementById('activePairPrice');
    const activePairChange = document.getElementById('activePairChange');

    const pairDataMap = {
        'EURUSD': { name: 'EUR/USD', price: '1.08452', change: '+0.34%' },
        'BTCUSD': { name: 'BTC/USD', price: '68,420.50', change: '+2.18%' },
        'XAUUSD': { name: 'XAU/USD (Gold)', price: '2,342.10', change: '-0.15%' }
    };

    pairTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            pairTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const key = tab.getAttribute('data-pair');
            const data = pairDataMap[key];
            if (data && activePairName && activePairPrice && activePairChange) {
                activePairName.textContent = data.name;
                activePairPrice.textContent = data.price;
                activePairChange.textContent = data.change;
                activePairChange.className = 'pair-change ' + (data.change.startsWith('+') ? 'positive' : 'negative');
            }
        });
    });

    // --- 5. Интерактивная таблица котировок (Market Watch) ---
    const marketInstruments = [
        { name: 'Euro / US Dollar', ticker: 'EURUSD', category: 'forex', bid: '1.08449', ask: '1.08455', change: '+0.34%', icon: 'fa-euro-sign' },
        { name: 'British Pound / US Dollar', ticker: 'GBPUSD', category: 'forex', bid: '1.27120', ask: '1.27128', change: '+0.18%', icon: 'fa-sterling-sign' },
        { name: 'US Dollar / Japanese Yen', ticker: 'USDJPY', category: 'forex', bid: '155.820', ask: '155.832', change: '-0.12%', icon: 'fa-yen-sign' },
        { name: 'Bitcoin', ticker: 'BTCUSD', category: 'crypto', bid: '68400.0', ask: '68425.0', change: '+2.45%', icon: 'fa-bitcoin' },
        { name: 'Ethereum', ticker: 'ETHUSD', category: 'crypto', bid: '3780.25', ask: '3782.50', change: '+1.92%', icon: 'fa-ethereum' },
        { name: 'Apple Inc.', ticker: 'AAPL', category: 'stocks', bid: '189.40', ask: '189.50', change: '+0.85%', icon: 'fa-apple' },
        { name: 'Tesla Inc.', ticker: 'TSLA', category: 'stocks', bid: '178.20', ask: '178.35', change: '-1.42%', icon: 'fa-car' },
        { name: 'S&P 500 Index', ticker: 'US500', category: 'indices', bid: '5320.50', ask: '5321.20', change: '+0.44%', icon: 'fa-chart-pie' },
        { name: 'Gold Spot', ticker: 'XAUUSD', category: 'indices', bid: '2341.80', ask: '2342.30', change: '-0.15%', icon: 'fa-gem' }
    ];

    const marketTableBody = document.getElementById('marketTableBody');
    const marketTabs = document.querySelectorAll('.m-tab');
    const marketSearchInput = document.getElementById('marketSearchInput');

    let currentCategory = 'all';
    let searchQuery = '';

    function renderMarketTable() {
        if (!marketTableBody) return;
        marketTableBody.innerHTML = '';

        const filtered = marketInstruments.filter(item => {
            const matchCat = currentCategory === 'all' || item.category === currentCategory;
            const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.ticker.toLowerCase().includes(searchQuery.toLowerCase());
            return matchCat && matchSearch;
        });

        if (filtered.length === 0) {
            marketTableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 30px;">Инструменты не найдены</td></tr>`;
            return;
        }

        filtered.forEach(item => {
            const isPos = item.change.startsWith('+');
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>
                    <div class="instrument-cell">
                        <div class="instrument-icon"><i class="fa-solid ${item.icon}"></i></div>
                        <span>${item.name}</span>
                    </div>
                </td>
                <td class="mono-text">${item.ticker}</td>
                <td class="mono-text">${item.bid}</td>
                <td class="mono-text">${item.ask}</td>
                <td class="mono-text" style="color: ${isPos ? '#10B981' : '#EF4444'}">${item.change}</td>
                <td><button class="btn btn-outline trade-row-btn" style="padding: 6px 12px; font-size: 0.8rem;" data-ticker="${item.ticker}" aria-label="Торговать инструментом ${item.ticker}">Торговать</button></td>
            `;
            marketTableBody.appendChild(tr);
        });

        marketTableBody.querySelectorAll('.trade-row-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const ticker = btn.getAttribute('data-ticker');
                openTradeModal(ticker);
            });
        });
    }

    marketTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            marketTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentCategory = tab.getAttribute('data-market');
            renderMarketTable();
        });
    });

    if (marketSearchInput) {
        marketSearchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderMarketTable();
        });
    }

    renderMarketTable();

    // --- 6. PHASER 3 MINI GAME (Трейдинг-Ралли / Сбор ликвидности) с полноценным update циклом ---
    let phaserGame = null;
    
    class TradingGameScene extends Phaser.Scene {
        constructor() {
            super('TradingGameScene');
        }
        
        create() {
            this.score = 0;
            this.isGameOver = false;

            // Фоновый цвет поля
            this.add.rectangle(400, 200, 800, 400, 0x0f172a);

            // Дорога / поле для трейдинга
            this.add.rectangle(400, 340, 800, 120, 0x1e293b);
            this.add.line(0, 280, 0, 0, 800, 0, 0x10b981).setOrigin(0,0).setLineWidth(2);

            // Игрок (Бык - символ роста рынка)
            this.player = this.add.rectangle(100, 310, 40, 40, 0x10b981);
            this.physics.add.existing(this.player);
            this.player.body.setCollideWorldBounds(true);
            this.player.body.setImmovable(true);

            // Текст очков
            this.scoreText = this.add.text(20, 20, 'Профит: $0', { font: '18px "JetBrains Mono", monospace', fill: '#10b981' });
            this.instructionText = this.add.text(400, 30, 'Соберите монеты ликвидности!', { font: '14px sans-serif', fill: '#94a3b8' }).setOrigin(0.5, 0);

            // Группы объектов
            this.coins = this.physics.add.group();
            this.bears = this.physics.add.group();

            // Таймеры спавна с учетом игровой дельты
            this.time.addEvent({
                delay: 1500,
                callback: this.spawnCoin,
                callbackScope: this,
                loop: true
            });

            this.time.addEvent({
                delay: 2200,
                callback: this.spawnBear,
                callbackScope: this,
                loop: true
            });

            // Управление с клавиатуры
            this.cursors = this.input.keyboard.createCursorKeys();

            // Управление мышью / тапом
            this.input.on('pointermove', (pointer) => {
                if (!this.isGameOver) {
                    this.player.x = Phaser.Math.Clamp(pointer.x, 30, 770);
                }
            });

            // Коллизии
            this.physics.add.overlap(this.player, this.coins, (player, coin) => {
                coin.destroy();
                this.score += 100;
                this.scoreText.setText('Профит: $' + this.score);
            });

            this.physics.add.overlap(this.player, this.bears, (player, bear) => {
                this.gameOver();
            });
        }

        spawnCoin() {
            if (this.isGameOver) return;
            const x = 850;
            const y = Phaser.Math.Between(260, 330);
            const coin = this.add.circle(x, y, 12, 0xf59e0b);
            this.physics.add.existing(coin);
            coin.body.setVelocityX(-220);
            this.coins.add(coin);
        }

        spawnBear() {
            if (this.isGameOver) return;
            const x = 850;
            const y = Phaser.Math.Between(260, 330);
            const bear = this.add.rectangle(x, y, 35, 35, 0xef4444);
            this.physics.add.existing(bear);
            bear.body.setVelocityX(-260);
            this.bears.add(bear);
        }

        update(time, delta) {
            if (this.isGameOver) return;

            const speedMultiplier = delta / 16.66; // нормализация под дельту времени

            if (this.cursors.left.isDown) {
                this.player.x -= 6 * speedMultiplier;
            } else if (this.cursors.right.isDown) {
                this.player.x += 6 * speedMultiplier;
            }
            this.player.x = Phaser.Math.Clamp(this.player.x, 30, 770);

            // Очистка вышедших за экран объектов в постоянном цикле рендеринга
            this.coins.children.entries.forEach(coin => {
                if (coin.x < -50) coin.destroy();
            });
            this.bears.children.entries.forEach(bear => {
                if (bear.x < -50) bear.destroy();
            });
        }

        gameOver() {
            this.isGameOver = true;
            this.physics.pause();
            this.player.setFillStyle(0xef4444);
            this.add.text(400, 180, 'МЕДВЕЖИЙ ТРЕНД! СТОП-ЛОСС СРАБОТАЛ', { font: 'bold 22px sans-serif', fill: '#ef4444' }).setOrigin(0.5);
            this.add.text(400, 220, `Итоговый результат: $${this.score}`, { font: '18px "JetBrains Mono", monospace', fill: '#ffffff' }).setOrigin(0.5);
        }
    }

    function initPhaserGame() {
        const container = document.getElementById('phaserGameContainer');
        if (!container || phaserGame) return;

        const config = {
            type: Phaser.AUTO,
            width: 800,
            height: 380,
            parent: 'phaserGameContainer',
            physics: {
                default: 'arcade',
                arcade: { gravity: { y: 0 }, debug: false }
            },
            scene: TradingGameScene
        };

        phaserGame = new Phaser.Game(config);
    }

    initPhaserGame();

    const restartGameBtn = document.getElementById('restartGameBtn');
    if (restartGameBtn) {
        restartGameBtn.addEventListener('click', () => {
            if (phaserGame) {
                phaserGame.destroy(true);
                phaserGame = null;
                initPhaserGame();
            }
        });
    }

    // --- 7. Калькулятор доходности ---
    const rangeDeposit = document.getElementById('rangeDeposit');
    const rangeLots = document.getElementById('rangeLots');
    const rangeYield = document.getElementById('rangeYield');

    const valDeposit = document.getElementById('valDeposit');
    const valLots = document.getElementById('valLots');
    const valYield = document.getElementById('valYield');

    const resProfit = document.getElementById('resProfit');
    const resSaving = document.getElementById('resSaving');

    function updateCalculator() {
        if (!rangeDeposit || !valDeposit || !valLots || !valYield || !resProfit || !resSaving) return;
        const dep = +rangeDeposit.value;
        const lots = +rangeLots.value;
        const yld = +rangeYield.value;

        valDeposit.textContent = dep.toLocaleString();
        valLots.textContent = lots;
        valYield.textContent = yld;

        const profit = dep * (yld / 100);
        const saving = lots * 3.50;

        resProfit.textContent = '$' + profit.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
        resSaving.textContent = '$' + saving.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
    }

    [rangeDeposit, rangeLots, rangeYield].forEach(el => {
        if (el) el.addEventListener('input', updateCalculator);
    });
    updateCalculator();

    // --- 8. Модальные окна ---
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const modalContent = document.getElementById('modalContent');

    function openModal(htmlContent) {
        if (!modalOverlay || !modalContent) return;
        modalContent.innerHTML = htmlContent;
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        if (modalOverlay) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });
    }

    // Глобальное закрытие по Esc
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            closeMobileMenu();
        }
    });

    window.openAccountModal = function(tariffName = 'Standard') {
        openModal(`
            <div class="modal-form">
                <h3>Открытие счета (${tariffName})</h3>
                <p>Заполните форму для быстрого доступа к торговой платформе</p>
                <form id="accountForm">
                    <div class="form-group">
                        <label for="modalAccName">Ваше Имя</label>
                        <input type="text" id="modalAccName" placeholder="Иван Иванов" required>
                    </div>
                    <div class="form-group">
                        <label for="modalAccEmail">Email</label>
                        <input type="email" id="modalAccEmail" placeholder="ivan@example.com" required>
                    </div>
                    <div class="form-group">
                        <label for="modalAccPhone">Телефон</label>
                        <input type="tel" id="modalAccPhone" placeholder="+7 (999) 000-00-00" required>
                    </div>
                    <div class="form-group">
                        <label for="modalAccTariff">Тип счета</label>
                        <select id="modalAccTariff">
                            <option ${tariffName==='Standard'?'selected':''}>Standard (от $100)</option>
                            <option ${tariffName==='Pro'?'selected':''}>Pro ECN (от $1,000)</option>
                            <option ${tariffName==='VIP'?'selected':''}>VIP Institutional (от $25,000)</option>
                        </select>
                    </div>
                    <button type="submit" class="btn btn-primary modal-submit-btn">Создать реальный счет</button>
                </form>
            </div>
        `);
        const accountForm = document.getElementById('accountForm');
        if (accountForm) {
            accountForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Счет успешно создан! Данные для входа отправлены на ваш Email.');
                closeModal();
            });
        }
    };

    window.openDemoModal = function() {
        openModal(`
            <div class="modal-form">
                <h3>Открыть бесплатный Демо-счет</h3>
                <p>Тренируйтесь без риска с виртуальными $10,000 на балансе</p>
                <form id="demoForm">
                    <div class="form-group">
                        <label for="modalDemoName">Ваше Имя</label>
                        <input type="text" id="modalDemoName" placeholder="Иван Иванов" required>
                    </div>
                    <div class="form-group">
                        <label for="modalDemoEmail">Email</label>
                        <input type="email" id="modalDemoEmail" placeholder="ivan@example.com" required>
                    </div>
                    <button type="submit" class="btn btn-primary modal-submit-btn">Получить $10,000 демо</button>
                </form>
            </div>
        `);
        const demoForm = document.getElementById('demoForm');
        if (demoForm) {
            demoForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Демо-счет активирован! Виртуальные средства зачислены.');
                closeModal();
            });
        }
    };

    window.openLoginModal = function() {
        openModal(`
            <div class="modal-form">
                <h3>Вход в кабинет трейдера</h3>
                <p>Введите данные для авторизации в Aegis WebTerminal</p>
                <form id="loginForm">
                    <div class="form-group">
                        <label for="modalLoginUser">Email / ID счета</label>
                        <input type="text" id="modalLoginUser" placeholder="trader@example.com" required>
                    </div>
                    <div class="form-group">
                        <label for="modalLoginPass">Пароль</label>
                        <input type="password" id="modalLoginPass" placeholder="••••••••" required>
                    </div>
                    <button type="submit" class="btn btn-primary modal-submit-btn">Войти в систему</button>
                </form>
            </div>
        `);
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Успешная авторизация!');
                closeModal();
            });
        }
    };

    window.openTradeModal = function(ticker) {
        openModal(`
            <div class="modal-form">
                <h3>Быстрое открытие ордера</h3>
                <p>Инструмент: <strong>${ticker}</strong> (Демо режим)</p>
                <form id="tradeForm">
                    <div class="form-group">
                        <label for="modalTradeLots">Объем (лотов)</label>
                        <input type="number" id="modalTradeLots" value="1.0" min="0.01" max="100" step="0.01" required>
                    </div>
                    <div class="form-group">
                        <label for="modalTradeType">Тип ордера</label>
                        <select id="modalTradeType">
                            <option>Рыночный ордер (Market)</option>
                            <option>Отложенный ордер (Limit/Stop)</option>
                        </select>
                    </div>
                    <button type="submit" class="btn btn-primary modal-submit-btn">Исполнить ордер</button>
                </form>
            </div>
        `);
        const tradeForm = document.getElementById('tradeForm');
        if (tradeForm) {
            tradeForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert(`Ордер по инструменту ${ticker} успешно размещен.`);
                closeModal();
            });
        }
    };

    window.openAnalyticsModal = function(title) {
        openModal(`
            <div class="modal-form">
                <h3>${title}</h3>
                <p>Полный аналитический обзор и экспертный комментарий</p>
                <p style="color: var(--text-primary); margin-bottom: 20px;">На текущей сессии рынок демонстрирует высокую волатильность. Ключевые уровни поддержки и сопротивления подтверждены институциональными потоками ликвидности. Рекомендуется соблюдать риск-менеджмент и использовать защитные стоп-лосс ордера.</p>
                <button type="button" class="btn btn-primary modal-submit-btn" onclick="closeModal();">Закрыть обзоры</button>
            </div>
        `);
    };

    const openAccountBtn = document.getElementById('openAccountBtn');
    const heroOpenBtn = document.getElementById('heroOpenBtn');
    const heroDemoBtn = document.getElementById('heroDemoBtn');
    const loginBtn = document.getElementById('loginBtn');
    const calcStartBtn = document.getElementById('calcStartBtn');
    const mobileLoginBtn = document.getElementById('mobileLoginBtn');
    const mobileOpenBtn = document.getElementById('mobileOpenBtn');

    if (openAccountBtn) openAccountBtn.addEventListener('click', () => openAccountModal('Standard'));
    if (heroOpenBtn) heroOpenBtn.addEventListener('click', () => openAccountModal('Standard'));
    if (heroDemoBtn) heroDemoBtn.addEventListener('click', openDemoModal);
    if (loginBtn) loginBtn.addEventListener('click', openLoginModal);
    if (calcStartBtn) calcStartBtn.addEventListener('click', () => openAccountModal('Pro'));
    if (mobileLoginBtn) mobileLoginBtn.addEventListener('click', () => { closeMobileMenu(); openLoginModal(); });
    if (mobileOpenBtn) mobileOpenBtn.addEventListener('click', () => { closeMobileMenu(); openAccountModal('Standard'); });

    document.querySelectorAll('.tariff-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tariff = btn.getAttribute('data-tariff');
            openAccountModal(tariff);
        });
    });

    document.querySelectorAll('.read-analytics-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const title = btn.getAttribute('data-title');
            openAnalyticsModal(title);
        });
    });

    const terminalBuy = document.getElementById('terminalBuy');
    const terminalSell = document.getElementById('terminalSell');
    if (terminalBuy) {
        terminalBuy.addEventListener('click', () => {
            const lotInput = document.getElementById('terminalLot');
            const lot = lotInput ? lotInput.value : '1.0';
            alert(`Успешно открыт ордер BUY (${lot} лот) по рыночной цене!`);
        });
    }
    if (terminalSell) {
        terminalSell.addEventListener('click', () => {
            const lotInput = document.getElementById('terminalLot');
            const lot = lotInput ? lotInput.value : '1.0';
            alert(`Успешно открыт ордер SELL (${lot} лот) по рыночной цене!`);
        });
    }
});