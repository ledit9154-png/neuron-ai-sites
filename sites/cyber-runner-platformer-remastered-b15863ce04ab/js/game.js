/**
 * Cyber Runner: Neon Odyssey — Remastered Game Engine
 * Professional Indie 2D Platformer with Parallax, Particles, Glow and Advanced HUD.
 */

class ParticleSystem {
    constructor() {
        this.particles = [];
    }

    emit(x, y, color, count = 10, speed = 3, size = 3) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const s = Math.random() * speed + 1;
            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * s,
                vy: Math.sin(angle) * s,
                color: color,
                size: Math.random() * size + 2,
                alpha: 1,
                decay: Math.random() * 0.03 + 0.01
            });
        }
    }

    update() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= p.decay;
            if (p.alpha <= 0) {
                this.particles.splice(i, 1);
            }
        }
    }

    draw(ctx) {
        ctx.save();
        for (const p of this.particles) {
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
}

class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        // Виртуальное разрешение для идеального масштабирования
        this.virtualWidth = 1280;
        this.virtualHeight = 720;
        
        this.state = 'START'; // START, PLAYING, PAUSED, WIN, GAMEOVER
        this.currentLevel = 0;
        this.score = 0;
        this.coinsCollected = 0;
        this.totalCoins = 10;
        
        this.particles = new ParticleSystem();
        this.keys = {};
        this.touch = { left: false, right: false, jump: false };
        
        this.camera = { x: 0, y: 0, width: this.virtualWidth, height: this.virtualHeight };
        
        // Игровые сущности
        this.player = null;
        this.levels = [];
        this.platforms = [];
        this.coins = [];
        this.hazards = [];
        this.goal = null;
        this.decorations = [];
        
        this.setupLevels();
        this.resize();
        this.bindEvents();
        
        this.lastTime = performance.now();
        requestAnimationFrame((t) => this.loop(t));
    }

    resize() {
        const dpr = window.devicePixelRatio || 1;
        this.canvas.width = window.innerWidth * dpr;
        this.canvas.height = window.innerHeight * dpr;
        this.ctx.scale(dpr, dpr);
    }

    bindEvents() {
        window.addEventListener('resize', () => this.resize());
        
        window.addEventListener('keydown', (e) => {
            if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'KeyA', 'KeyD', 'KeyW', 'Space'].includes(e.code)) {
                e.preventDefault();
            }
            this.keys[e.code] = true;
            if (e.code === 'Escape' && (this.state === 'PLAYING' || this.state === 'PAUSED')) {
                this.togglePause();
            }
        });

        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });

        // Кнопки интерфейса
        document.getElementById('startBtn').addEventListener('click', () => this.startGame());
        document.getElementById('pauseBtn').addEventListener('click', () => this.togglePause());
        document.getElementById('resumeBtn').addEventListener('click', () => this.togglePause());
        document.getElementById('restartBtnPause').addEventListener('click', () => this.restartLevel());
        document.getElementById('menuBtnPause').addEventListener('click', () => this.goToMenu());
        document.getElementById('nextLevelBtn').addEventListener('click', () => this.nextLevel());
        document.getElementById('restartBtn').addEventListener('click', () => this.restartLevel());
        document.getElementById('menuBtnGameover').addEventListener('click', () => this.goToMenu());

        // Мобильные кнопки управления
        const bindTouch = (id, prop) => {
            const btn = document.getElementById(id);
            if (!btn) return;
            const setTrue = (e) => { e.preventDefault(); this.touch[prop] = true; btn.classList.add('pressed'); };
            const setFalse = (e) => { e.preventDefault(); this.touch[prop] = false; btn.classList.remove('pressed'); };
            
            btn.addEventListener('touchstart', setTrue, {passive: false});
            btn.addEventListener('touchend', setFalse, {passive: false});
            btn.addEventListener('mousedown', setTrue);
            btn.addEventListener('mouseup', setFalse);
            btn.addEventListener('mouseleave', setFalse);
        };

        bindTouch('btnLeft', 'left');
        bindTouch('btnRight', 'right');
        bindTouch('btnJump', 'jump');
    }

    setupLevels() {
        // Определение уровней с объектами
        this.levels = [
            {
                worldWidth: 3200,
                playerStart: { x: 100, y: 500 },
                platforms: [
                    { x: 0, y: 600, w: 1000, h: 120, type: 'ground' },
                    { x: 1150, y: 500, w: 400, h: 220, type: 'ground' },
                    { x: 1700, y: 420, w: 350, h: 300, type: 'ground' },
                    { x: 2250, y: 550, w: 1000, h: 170, type: 'ground' },
                ],
                hazards: [
                    { x: 600, y: 560, w: 40, h: 40, type: 'spike' },
                    { x: 650, y: 560, w: 40, h: 40, type: 'spike' },
                    { x: 1300, y: 460, w: 40, h: 40, type: 'drone' },
                    { x: 1900, y: 380, w: 50, h: 40, type: 'laser' },
                    { x: 2500, y: 510, w: 40, h: 40, type: 'spike' }
                ],
                coins: [
                    { x: 300, y: 520, collected: false },
                    { x: 500, y: 450, collected: false },
                    { x: 800, y: 520, collected: false },
                    { x: 1250, y: 420, collected: false },
                    { x: 1500, y: 420, collected: false },
                    { x: 1850, y: 340, collected: false },
                    { x: 2100, y: 340, collected: false },
                    { x: 2400, y: 470, collected: false },
                    { x: 2700, y: 470, collected: false },
                    { x: 3000, y: 470, collected: false }
                ],
                goal: { x: 3100, y: 480, w: 60, h: 120 }
            },
            {
                worldWidth: 4000,
                playerStart: { x: 100, y: 500 },
                platforms: [
                    { x: 0, y: 600, w: 800, h: 120, type: 'ground' },
                    { x: 950, y: 480, w: 300, h: 240, type: 'ground' },
                    { x: 1400, y: 380, w: 350, h: 340, type: 'ground' },
                    { x: 1900, y: 520, w: 400, h: 200, type: 'ground' },
                    { x: 2500, y: 400, w: 300, h: 320, type: 'ground' },
                    { x: 2950, y: 550, w: 1100, h: 170, type: 'ground' }
                ],
                hazards: [
                    { x: 500, y: 560, w: 40, h: 40, type: 'spike' },
                    { x: 1050, y: 440, w: 40, h: 40, type: 'drone' },
                    { x: 1550, y: 340, w: 40, h: 40, type: 'laser' },
                    { x: 2100, y: 480, w: 40, h: 40, type: 'spike' },
                    { x: 2650, y: 360, w: 40, h: 40, type: 'drone' },
                    { x: 3300, y: 510, w: 40, h: 40, type: 'laser' }
                ],
                coins: [
                    { x: 250, y: 520, collected: false },
                    { x: 600, y: 520, collected: false },
                    { x: 1050, y: 400, collected: false },
                    { x: 1250, y: 400, collected: false },
                    { x: 1550, y: 300, collected: false },
                    { x: 2050, y: 440, collected: false },
                    { x: 2300, y: 440, collected: false },
                    { x: 2650, y: 320, collected: false },
                    { x: 3100, y: 470, collected: false },
                    { x: 3600, y: 470, collected: false }
                ],
                goal: { x: 3850, y: 430, w: 60, h: 120 }
            }
        ];
    }

    loadLevel(index) {
        if (index >= this.levels.length) {
            this.showWinScreen(true);
            return;
        }
        this.currentLevel = index;
        const lvl = this.levels[index];
        
        this.player = {
            x: lvl.playerStart.x,
            y: lvl.playerStart.y,
            w: 36,
            h: 56,
            vx: 0,
            vy: 0,
            speed: 5.5,
            jumpForce: -13.5,
            gravity: 0.55,
            grounded: false,
            facing: 1,
            hp: 100,
            maxHp: 100,
            animTimer: 0,
            isMoving: false
        };

        this.platforms = JSON.parse(JSON.stringify(lvl.platforms));
        this.hazards = JSON.parse(JSON.stringify(lvl.hazards));
        this.coins = JSON.parse(JSON.stringify(lvl.coins));
        this.goal = JSON.parse(JSON.stringify(lvl.goal));
        
        this.coinsCollected = 0;
        this.totalCoins = this.coins.length;
        this.updateHUD();
    }

    startGame() {
        this.score = 0;
        this.loadLevel(0);
        this.state = 'PLAYING';
        document.getElementById('startScreen').classList.add('hidden');
        document.getElementById('hud').classList.remove('hidden');
        document.getElementById('touchControls').classList.remove('hidden');
    }

    restartLevel() {
        this.loadLevel(this.currentLevel);
        this.state = 'PLAYING';
        document.getElementById('pauseScreen').classList.add('hidden');
        document.getElementById('gameOverScreen').classList.add('hidden');
        document.getElementById('winScreen').classList.add('hidden');
        document.getElementById('hud').classList.remove('hidden');
        document.getElementById('touchControls').classList.remove('hidden');
    }

    nextLevel() {
        this.loadLevel(this.currentLevel + 1);
        this.state = 'PLAYING';
        document.getElementById('winScreen').classList.add('hidden');
        document.getElementById('hud').classList.remove('hidden');
        document.getElementById('touchControls').classList.remove('hidden');
    }

    goToMenu() {
        this.state = 'START';
        document.getElementById('pauseScreen').classList.add('hidden');
        document.getElementById('gameOverScreen').classList.add('hidden');
        document.getElementById('winScreen').classList.add('hidden');
        document.getElementById('hud').classList.add('hidden');
        document.getElementById('touchControls').classList.add('hidden');
        document.getElementById('startScreen').classList.remove('hidden');
    }

    togglePause() {
        if (this.state === 'PLAYING') {
            this.state = 'PAUSED';
            document.getElementById('pauseScreen').classList.remove('hidden');
        } else if (this.state === 'PAUSED') {
            this.state = 'PLAYING';
            document.getElementById('pauseScreen').classList.add('hidden');
        }
    }

    showGameOver() {
        this.state = 'GAMEOVER';
        document.getElementById('hud').classList.add('hidden');
        document.getElementById('touchControls').classList.add('hidden');
        document.getElementById('gameOverScreen').classList.remove('hidden');
    }

    showWinScreen(isFinal = false) {
        this.state = 'WIN';
        document.getElementById('hud').classList.add('hidden');
        document.getElementById('touchControls').classList.add('hidden');
        document.getElementById('winScore').innerText = this.score;
        document.getElementById('winCoins').innerText = `${this.coinsCollected}/${this.totalCoins}`;
        
        const btn = document.getElementById('nextLevelBtn');
        if (isFinal || this.currentLevel >= this.levels.length - 1) {
            btn.querySelector('span').innerText = 'ГЛАВНОЕ МЕНЮ';
            btn.onclick = () => this.goToMenu();
        } else {
            btn.querySelector('span').innerText = 'СЛЕДУЮЩИЙ УРОВЕНЬ';
            btn.onclick = () => this.nextLevel();
        }
        
        document.getElementById('winScreen').classList.remove('hidden');
    }

    updateHUD() {
        document.getElementById('hudLevel').innerText = this.currentLevel + 1;
        document.getElementById('hudScore').innerText = this.score;
        document.getElementById('hudCoins').innerText = `${this.coinsCollected}/${this.totalCoins}`;
        const hpPct = Math.max(0, (this.player.hp / this.player.maxHp) * 100);
        document.getElementById('hudHpFill').style.width = `${hpPct}%`;
    }

    update(dt) {
        if (this.state !== 'PLAYING') return;

        const p = this.player;
        const lvl = this.levels[this.currentLevel];

        // Ввод
        const moveLeft = this.keys['ArrowLeft'] || this.keys['KeyA'] || this.touch.left;
        const moveRight = this.keys['ArrowRight'] || this.keys['KeyD'] || this.touch.right;
        const jump = this.keys['ArrowUp'] || this.keys['KeyW'] || this.keys['Space'] || this.touch.jump;

        p.vx = 0;
        p.isMoving = false;
        if (moveLeft) {
            p.vx = -p.speed;
            p.facing = -1;
            p.isMoving = true;
        }
        if (moveRight) {
            p.vx = p.speed;
            p.facing = 1;
            p.isMoving = true;
        }

        // Гравитация и прыжок
        p.vy += p.gravity;
        p.grounded = false;

        // Движение по X и коллизии с платформами
        p.x += p.vx;
        if (p.x < 0) p.x = 0;
        if (p.x + p.w > lvl.worldWidth) p.x = lvl.worldWidth - p.w;

        for (const plat of this.platforms) {
            if (this.checkCollision(p, plat)) {
                if (p.vx > 0) p.x = plat.x - p.w;
                else if (p.vx < 0) p.x = plat.x + plat.w;
            }
        }

        // Движение по Y и коллизии
        p.y += p.vy;
        for (const plat of this.platforms) {
            if (this.checkCollision(p, plat)) {
                if (p.vy > 0) {
                    // Приземление
                    p.y = plat.y - p.h;
                    p.vy = 0;
                    p.grounded = true;
                    if (Math.abs(p.vy) > 2) {
                        this.particles.emit(p.x + p.w / 2, p.y + p.h, '#00f0ff', 6, 2, 2);
                    }
                } else if (p.vy < 0) {
                    // Удар головой о потолок
                    p.y = plat.y + plat.h;
                    p.vy = 0;
                }
            }
        }

        // Обработка прыжка
        if (jump && p.grounded) {
            p.vy = p.jumpForce;
            p.grounded = false;
            this.particles.emit(p.x + p.w / 2, p.y + p.h, '#00f0ff', 12, 3, 3);
        }

        // Анимация шагов
        if (p.grounded && p.isMoving && Math.random() < 0.3) {
            this.particles.emit(p.x + p.w / 2, p.y + p.h, '#b000ff', 2, 1, 2);
        }

        // Падение в пропасть
        if (p.y > this.virtualHeight + 100) {
            p.hp = 0;
            this.updateHUD();
            this.showGameOver();
            return;
        }

        // Сбор монет
        for (const c of this.coins) {
            if (!c.collected) {
                const coinBox = { x: c.x - 15, y: c.y - 15, w: 30, h: 30 };
                if (this.checkCollision(p, coinBox)) {
                    c.collected = true;
                    this.coinsCollected++;
                    this.score += 100;
                    this.particles.emit(c.x, c.y, '#ffee00', 15, 4, 3);
                    this.updateHUD();
                }
            }
        }

        // Столкновение с ловушками / врагами
        for (const h of this.hazards) {
            const hazBox = { x: h.x, y: h.y, w: h.w, h: h.h };
            if (this.checkCollision(p, hazBox)) {
                p.hp -= 1.5; // Урон за кадр соприкосновения
                this.particles.emit(p.x + p.w / 2, p.y + p.h / 2, '#ff007f', 3, 3, 2);
                this.updateHUD();
                if (p.hp <= 0) {
                    this.showGameOver();
                    return;
                }
            }
        }

        // Проверка финиша
        const goalBox = { x: this.goal.x, y: this.goal.y, w: this.goal.w, h: this.goal.h };
        if (this.checkCollision(p, goalBox)) {
            this.score += 500;
            this.showWinScreen(false);
        }

        // Камера следует за игроком с плавным сглаживанием (lerp)
        const targetCamX = p.x - this.virtualWidth / 2 + p.w / 2;
        this.camera.x += (targetCamX - this.camera.x) * 0.1;
        
        // Ограничение камеры в пределах мира
        if (this.camera.x < 0) this.camera.x = 0;
        if (this.camera.x > lvl.worldWidth - this.virtualWidth) {
            this.camera.x = lvl.worldWidth - this.virtualWidth;
        }

        this.particles.update();
    }

    checkCollision(rect1, rect2) {
        return rect1.x < rect2.x + rect2.w &&
               rect1.x + rect1.w > rect2.x &&
               rect1.y < rect2.y + rect2.h &&
               rect1.y + rect1.h > rect2.y;
    }

    render() {
        const ctx = this.ctx;
        ctx.clearRect(0, 0, this.virtualWidth, this.virtualHeight);

        // 1. Отрисовка параллакс-фона
        this.drawParallaxBackground();

        ctx.save();
        ctx.translate(-this.camera.x, -this.camera.y);

        // 2. Отрисовка декораций и мира
        this.drawWorld();

        // 3. Отрисовка платформ
        for (const plat of this.platforms) {
            this.drawPlatform(plat);
        }

        // 4. Отрисовка монет
        for (const c of this.coins) {
            if (!c.collected) {
                this.drawCoin(c);
            }
        }

        // 5. Отрисовка ловушек / дронов
        for (const h of this.hazards) {
            this.drawHazard(h);
        }

        // 6. Отрисовка портала финиша
        this.drawGoal();

        // 7. Отрисовка игрока
        this.drawPlayer();

        // 8. Отрисовка частиц
        this.particles.draw(ctx);

        ctx.restore();
    }

    drawParallaxBackground() {
        const ctx = this.ctx;
        const cx = this.camera.x;

        // Градиентное небо
        const bgGrad = ctx.createLinearGradient(0, 0, 0, this.virtualHeight);
        bgGrad.addColorStop(0, '#050510');
        bgGrad.addColorStop(0.5, '#0a0b1c');
        bgGrad.addColorStop(1, '#151026');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, this.virtualWidth, this.virtualHeight);

        // Дальний слой (сетка и неоновые горы/небоскребы)
        ctx.save();
        ctx.fillStyle = 'rgba(0, 240, 255, 0.03)';
        const farX = -(cx * 0.2) % 200;
        for (let i = -200; i < this.virtualWidth + 200; i += 200) {
            ctx.fillRect(i + farX, 100, 100, this.virtualHeight);
        }

        // Неоновые небоскребы заднего плана
        ctx.fillStyle = '#0d0e1f';
        const city1X = -(cx * 0.4);
        const buildings1 = [0, 120, 280, 450, 600, 750, 950, 1100, 1300, 1500, 1700, 1900, 2100, 2300, 2500, 2700, 2900, 3100, 3300, 3500, 3700];
        const heights1 = [300, 450, 350, 500, 400, 480, 380, 520, 420, 460, 390, 490, 430, 370, 510, 440, 480, 390, 460, 410, 490];
        
        for (let i = 0; i < buildings1.length; i++) {
            const bx = buildings1[i] + city1X;
            const bh = heights1[i];
            ctx.fillRect(bx, this.virtualHeight - bh - 120, 140, bh);
            // Окна
            ctx.fillStyle = 'rgba(0, 240, 255, 0.15)';
            ctx.shadowBlur = 8;
            ctx.shadowColor = '#00f0ff';
            ctx.fillRect(bx + 20, this.virtualHeight - bh - 100, 20, 30);
            ctx.fillRect(bx + 60, this.virtualHeight - bh - 60, 20, 30);
            ctx.fillStyle = '#0d0e1f';
            ctx.shadowBlur = 0;
        }
        ctx.restore();
    }

    drawWorld() {
        // Дополнительные декоративные элементы уровня
    }

    drawPlatform(plat) {
        const ctx = this.ctx;
        ctx.save();

        // Основной корпус платформы с индустриальной текстурой
        const grad = ctx.createLinearGradient(plat.x, plat.y, plat.x, plat.y + plat.h);
        grad.addColorStop(0, '#1a1d36');
        grad.addColorStop(0.1, '#111326');
        grad.addColorStop(1, '#070812');

        ctx.fillStyle = grad;
        ctx.shadowBlur = 15;
        ctx.shadowColor = 'rgba(0, 240, 255, 0.2)';
        ctx.fillRect(plat.x, plat.y, plat.w, plat.h);

        // Неоновая верхняя грань
        ctx.fillStyle = '#00f0ff';
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#00f0ff';
        ctx.fillRect(plat.x, plat.y, plat.w, 4);

        // Декоративные панели и линии
        ctx.strokeStyle = 'rgba(176, 0, 255, 0.4)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let px = plat.x + 40; px < plat.x + plat.w; px += 80) {
            ctx.moveTo(px, plat.y + 10);
            ctx.lineTo(px, plat.y + plat.h - 10);
        }
        ctx.stroke();

        ctx.restore();
    }

    drawCoin(c) {
        const ctx = this.ctx;
        const time = performance.now() * 0.005;
        const floatY = c.y + Math.sin(time + c.x) * 6;

        ctx.save();
        ctx.translate(c.x, floatY);
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#ffee00';

        // Внешнее кольцо
        ctx.fillStyle = '#ffee00';
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();

        // Внутренняя выемка
        ctx.fillStyle = '#0a0b14';
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, Math.PI * 2);
        ctx.fill();

        // Блик
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-4, -4, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    drawHazard(h) {
        const ctx = this.ctx;
        ctx.save();
        
        if (h.type === 'spike') {
            ctx.fillStyle = '#ff007f';
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#ff007f';
            ctx.beginPath();
            ctx.moveTo(h.x, h.y + h.h);
            ctx.lineTo(h.x + h.w / 2, h.y);
            ctx.lineTo(h.x + h.w, h.y + h.h);
            ctx.closePath();
            ctx.fill();
        } else if (h.type === 'drone') {
            // Летающий кибер-дрон с пульсирующим глазом
            const time = performance.now() * 0.008;
            const hoverY = h.y + Math.sin(time) * 10;
            
            ctx.fillStyle = '#1c1e33';
            ctx.strokeStyle = '#ff007f';
            ctx.lineWidth = 2;
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#ff007f';

            ctx.beginPath();
            ctx.ellipse(h.x + h.w/2, hoverY + h.h/2, h.w/2, h.h/3, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Красный глаз
            ctx.fillStyle = '#ff0000';
            ctx.shadowColor = '#ff0000';
            ctx.beginPath();
            ctx.arc(h.x + h.w/2, hoverY + h.h/2, 6, 0, Math.PI * 2);
            ctx.fill();
        } else if (h.type === 'laser') {
            // Лазерная турель
            ctx.fillStyle = '#222';
            ctx.fillRect(h.x, h.y, h.w, h.h);
            
            ctx.strokeStyle = '#ff007f';
            ctx.lineWidth = 4;
            ctx.shadowBlur = 20;
            ctx.shadowColor = '#ff007f';
            ctx.beginPath();
            ctx.moveTo(h.x + h.w/2, h.y);
            ctx.lineTo(h.x + h.w/2, h.y - 100);
            ctx.stroke();
        }

        ctx.restore();
    }

    drawGoal() {
        const ctx = this.ctx;
        const g = this.goal;
        const time = performance.now() * 0.006;

        ctx.save();
        ctx.shadowBlur = 30;
        ctx.shadowColor = '#00ff66';

        // Портал выхода
        const grad = ctx.createLinearGradient(g.x, g.y, g.x + g.w, g.y + g.h);
        grad.addColorStop(0, 'rgba(0, 255, 102, 0.2)');
        grad.addColorStop(0.5, 'rgba(0, 240, 255, 0.4)');
        grad.addColorStop(1, 'rgba(0, 255, 102, 0.2)');
        
        ctx.fillStyle = grad;
        ctx.strokeStyle = '#00ff66';
        ctx.lineWidth = 3;
        
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
            ctx.roundRect(g.x, g.y, g.w, g.h, 12);
        } else {
            ctx.rect(g.x, g.y, g.w, g.h);
        }
        ctx.fill();
        ctx.stroke();

        ctx.restore();
    }

    drawPlayer() {
        const p = this.player;
        const ctx = this.ctx;

        ctx.save();
        ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
        ctx.scale(p.facing, 1);

        // Эффект свечения кибер-костюма
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#00f0ff';

        // Тело персонажа (высокотехнологичный экзоскелет)
        ctx.fillStyle = '#101324';
        ctx.strokeStyle = '#00f0ff';
        ctx.lineWidth = 2.5;

        // Торс
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
            ctx.roundRect(-p.w/2, -p.h/2, p.w, p.h, 8);
        } else {
            ctx.rect(-p.w/2, -p.h/2, p.w, p.h);
        }
        ctx.fill();
        ctx.stroke();

        // Шлем с неоновым визором
        ctx.fillStyle = '#00f0ff';
        ctx.fillRect(-p.w/2 + 4, -p.h/2 + 6, p.w - 8, 12);

        // Нагрудный реактор (свечение)
        ctx.fillStyle = '#b000ff';
        ctx.shadowColor = '#b000ff';
        ctx.beginPath();
        ctx.arc(0, 2, 6, 0, Math.PI * 2);
        ctx.fill();

        // Плечи и руки
        ctx.fillStyle = '#1a1d36';
        ctx.fillRect(-p.w/2 - 4, -p.h/2 + 20, 6, 16);
        ctx.fillRect(p.w/2 - 2, -p.h/2 + 20, 6, 16);

        ctx.restore();
    }

    loop(timestamp) {
        const dt = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;

        this.update(dt);
        this.render();

        requestAnimationFrame((t) => this.loop(t));
    }
}

// Запуск игры при загрузке DOM
window.addEventListener('DOMContentLoaded', () => {
    window.game = new Game();
});