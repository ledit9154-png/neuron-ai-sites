class BootScene extends Phaser.Scene {
    constructor() {
        super('BootScene');
    }

    preload() {
        this.createProceduralAssets();
    }

    createProceduralAssets() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });

        // 1. Текстура дороги/земли джунглей
        graphics.fillStyle(0x233823);
        graphics.fillRect(0, 0, 64, 64);
        graphics.fillStyle(0x1e301e);
        graphics.fillRect(8, 8, 14, 14);
        graphics.fillRect(38, 40, 18, 18);
        graphics.generateTexture('dirt', 64, 64);
        graphics.clear();

        // 2. Дерево / Джунгли препятствие
        graphics.fillStyle(0x78350f);
        graphics.fillRect(22, 22, 20, 36);
        graphics.fillStyle(0x15803d);
        graphics.fillCircle(32, 24, 20);
        graphics.fillStyle(0x16a34a);
        graphics.fillCircle(24, 30, 12);
        graphics.fillCircle(40, 30, 12);
        graphics.generateTexture('tree', 64, 64);
        graphics.clear();

        // 3. Камень препятствие
        graphics.fillStyle(0x4b5563);
        graphics.fillRoundedRect(12, 16, 40, 32, 10);
        graphics.fillStyle(0x6b7280);
        graphics.fillRoundedRect(16, 20, 20, 12, 6);
        graphics.generateTexture('rock', 64, 64);
        graphics.clear();

        // 4. Бананомобиль (Машинка с обезьяной)
        graphics.fillStyle(0xf59e0b); // Желтый кузов
        graphics.fillRoundedRect(6, 14, 52, 36, 8);
        // Лобовое и заднее стекло
        graphics.fillStyle(0x1e293b);
        graphics.fillRect(16, 18, 22, 10);
        graphics.fillRect(16, 36, 22, 8);
        // Колеса
        graphics.fillStyle(0x0f172a);
        graphics.fillRect(10, 8, 10, 8);
        graphics.fillRect(44, 8, 10, 8);
        graphics.fillRect(10, 48, 10, 8);
        graphics.fillRect(44, 48, 10, 8);
        // Голова обезьяны в окне
        graphics.fillStyle(0xb45309);
        graphics.fillCircle(27, 23, 7);
        graphics.fillStyle(0xfde047);
        graphics.fillRect(20, 10, 14, 4); // Банановый капот
        graphics.generateTexture('car', 64, 64);
        graphics.clear();

        // 5. Зона парковки
        graphics.lineStyle(4, 0x4ade80, 1);
        graphics.strokeRect(4, 4, 88, 56);
        graphics.fillStyle(0x4ade80, 0.25);
        graphics.fillRect(4, 4, 88, 56);
        graphics.generateTexture('parking', 96, 64);
        graphics.clear();

        // 6. Банан
        graphics.fillStyle(0xfde047);
        graphics.beginPath();
        graphics.arc(32, 32, 12, Math.PI * 0.2, Math.PI * 1.8, false);
        graphics.lineTo(32, 32);
        graphics.fillPath();
        graphics.generateTexture('banana', 64, 64);
        graphics.clear();
    }

    create() {
        this.scene.start('GameScene');
    }
}

class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
    }

    init() {
        this.currentLevel = 1;
        this.maxLevels = 5;
        this.score = 0;
        this.timeLeft = 45;
        this.bananasCollected = 0;
        this.totalBananas = 3;
        this.gameState = 'MENU';
    }

    create() {
        const width = this.scale.width;
        const height = this.scale.height;

        // Создание тайлового фона джунглей
        this.bg = this.add.tileSprite(0, 0, width * 2, height * 2, 'dirt').setScrollFactor(0);

        // Инициализация физического мира
        this.physics.world.setBounds(0, 0, 1400, 1000);

        this.setupUI();
        this.setupInput();

        // Корректная обработка изменения размера окна
        this.scale.on('resize', this.resizeGame, this);
    }

    resizeGame(gameSize) {
        if (this.bg) {
            this.bg.setSize(gameSize.width * 2, gameSize.height * 2);
        }
    }

    startLevel(level) {
        this.currentLevel = level;
        this.timeLeft = Math.max(25, 55 - level * 5);
        this.bananasCollected = 0;
        this.totalBananas = 2 + level;
        this.gameState = 'PLAYING';

        // Очистка старых объектов
        if (this.obstacles) this.obstacles.clear(true, true);
        if (this.bananas) this.bananas.clear(true, true);
        if (this.car) this.car.destroy();
        if (this.parkingZone) this.parkingZone.destroy();

        // Создание зоны парковки в случайной дальней точке
        const pX = 1150;
        const pY = 200 + ((level * 180) % 650);
        this.parkingZone = this.physics.add.staticImage(pX, pY, 'parking');

        // Создание машины игрока
        this.car = this.physics.add.sprite(150, 500, 'car');
        this.car.setCollideWorldBounds(true);
        this.car.setDrag(450);
        this.car.setMaxVelocity(320);
        this.car.setAngle(0);

        // Препятствия (Деревья и камни в джунглях)
        this.obstacles = this.physics.add.staticGroup();
        const obstacleCount = 5 + level * 2;
        for (let i = 0; i < obstacleCount; i++) {
            let ox = Phaser.Math.Between(300, 1200);
            let oy = Phaser.Math.Between(100, 900);
            // Не ставим препятствия прямо на старте и парковке
            if (Phaser.Math.Distance.Between(ox, oy, 150, 500) > 160 && 
                Phaser.Math.Distance.Between(ox, oy, pX, pY) > 160) {
                let textureKey = (i % 2 === 0) ? 'tree' : 'rock';
                this.obstacles.create(ox, oy, textureKey);
            }
        }

        // Бананы для сбора
        this.bananas = this.physics.add.group();
        for (let i = 0; i < this.totalBananas; i++) {
            let bx = Phaser.Math.Between(250, 1250);
            let by = Phaser.Math.Between(100, 900);
            // Избегаем спавна банана на старте
            if (Phaser.Math.Distance.Between(bx, by, 150, 500) > 120) {
                let banana = this.bananas.create(bx, by, 'banana');
                banana.setScale(0.7);
            } else {
                let banana = this.bananas.create(bx + 200, by + 100, 'banana');
                banana.setScale(0.7);
            }
        }

        // Коллизии с физическими объектами
        this.physics.add.collider(this.car, this.obstacles, this.hitObstacle, null, this);
        this.physics.overlap(this.car, this.bananas, this.collectBanana, null, this);

        // Камера следует за машиной
        this.cameras.main.startFollow(this.car, true, 0.1, 0.1);
        this.cameras.main.setBounds(0, 0, 1400, 1000);

        // Таймер уровня
        if (this.levelTimer) this.levelTimer.remove();
        this.levelTimer = this.time.addEvent({
            delay: 1000,
            callback: this.updateTimer,
            callbackScope: this,
            loop: true
        });

        this.updateHUD();
    }

    update(time, delta) {
        if (this.gameState !== 'PLAYING') return;

        let acceleration = 300;
        let rotationSpeed = 3.8;

        // Управление поворотами
        if (this.cursors.left.isDown || this.touchLeft) {
            this.car.angle -= rotationSpeed;
        }
        if (this.cursors.right.isDown || this.touchRight) {
            this.car.angle += rotationSpeed;
        }

        // Управление газом / тормозом
        if (this.cursors.up.isDown || this.touchUp) {
            this.physics.velocityFromRotation(this.car.rotation, acceleration, this.car.body.acceleration);
        } else if (this.cursors.down.isDown || this.touchDown) {
            this.physics.velocityFromRotation(this.car.rotation, -acceleration / 2, this.car.body.acceleration);
        } else {
            this.car.setAcceleration(0);
        }

        // Проверка парковки (машина находится в зоне парковки, почти остановилась и собрала все бананы)
        let distToParking = Phaser.Math.Distance.Between(
            this.car.x, this.car.y,
            this.parkingZone.x, this.parkingZone.y
        );

        if (distToParking < 45 && this.car.body.speed < 25 && this.bananasCollected >= this.totalBananas) {
            this.winLevel();
        }
    }

    hitObstacle(car, obstacle) {
        // Отскок при столкновении и штраф по времени
        car.setVelocity(-car.body.velocity.x * 0.4, -car.body.velocity.y * 0.4);
        this.timeLeft = Math.max(0, this.timeLeft - 2);
        this.updateHUD();
        
        if (this.timeLeft <= 0) {
            this.gameOver();
        }
    }

    collectBanana(car, banana) {
        banana.destroy();
        this.bananasCollected++;
        this.updateHUD();
    }

    updateTimer() {
        if (this.gameState !== 'PLAYING') return;
        this.timeLeft--;
        this.updateHUD();

        if (this.timeLeft <= 0) {
            this.gameOver();
        }
    }

    updateHUD() {
        const levelEl = document.getElementById('hud-level');
        const timerEl = document.getElementById('hud-timer');
        const bananasEl = document.getElementById('hud-bananas');
        
        if (levelEl) levelEl.innerText = this.currentLevel;
        if (timerEl) timerEl.innerText = this.timeLeft;
        if (bananasEl) bananasEl.innerText = `${this.bananasCollected}/${this.totalBananas}`;
    }

    winLevel() {
        this.gameState = 'WIN';
        if (this.levelTimer) this.levelTimer.remove();
        if (this.car) {
            this.car.setAcceleration(0);
            this.car.setVelocity(0);
        }

        if (this.currentLevel < this.maxLevels) {
            this.showGameOverScreen("УРОВЕНЬ ПРОЙДЕН!", `Отличная парковка на уровне ${this.currentLevel}!`, false, false);
        } else {
            this.showGameOverScreen("ПОБЕДА В ДЖУНГЛЯХ!", "Ты собрал все бананы и стал легендой парковки!", true, false);
        }
    }

    gameOver() {
        this.gameState = 'GAMEOVER';
        if (this.levelTimer) this.levelTimer.remove();
        if (this.car) {
            this.car.setAcceleration(0);
            this.car.setVelocity(0);
        }
        this.showGameOverScreen("ВРЕМЯ ВЫШЛО!", "Обезьяна не успела припарковать бананомобиль.", false, true);
    }

    setupUI() {
        const startBtn = document.getElementById('start-btn');
        const instructionsBtn = document.getElementById('instructions-btn');
        const backBtn = document.getElementById('back-btn');
        const nextBtn = document.getElementById('next-btn');
        const restartBtn = document.getElementById('restart-btn');

        const menuScreen = document.getElementById('menu-screen');
        const instructionsScreen = document.getElementById('instructions-screen');
        const gameoverScreen = document.getElementById('gameover-screen');
        const hud = document.getElementById('hud');
        const touchControls = document.getElementById('touch-controls');

        if (startBtn) {
            startBtn.onclick = () => {
                menuScreen.classList.add('hidden');
                hud.classList.remove('hidden');
                touchControls.classList.remove('hidden');
                this.startLevel(1);
            };
        }

        if (instructionsBtn) {
            instructionsBtn.onclick = () => {
                menuScreen.classList.add('hidden');
                instructionsScreen.classList.remove('hidden');
            };
        }

        if (backBtn) {
            backBtn.onclick = () => {
                instructionsScreen.classList.add('hidden');
                menuScreen.classList.remove('hidden');
            };
        }

        if (nextBtn) {
            nextBtn.onclick = () => {
                gameoverScreen.classList.add('hidden');
                if (this.currentLevel < this.maxLevels && this.gameState !== 'GAMEOVER') {
                    this.startLevel(this.currentLevel + 1);
                } else {
                    // Возврат в главное меню после прохождения всех уровней
                    hud.classList.add('hidden');
                    touchControls.classList.add('hidden');
                    menuScreen.classList.remove('hidden');
                    this.gameState = 'MENU';
                }
            };
        }

        if (restartBtn) {
            restartBtn.onclick = () => {
                gameoverScreen.classList.add('hidden');
                this.startLevel(this.currentLevel);
            };
        }
    }

    showGameOverScreen(title, text, isFinal = false, isFailed = false) {
        const gameoverScreen = document.getElementById('gameover-screen');
        const titleEl = document.getElementById('gameover-title');
        const textEl = document.getElementById('gameover-text');
        
        if (titleEl) titleEl.innerText = title;
        if (textEl) textEl.innerText = text;
        
        const nextBtn = document.getElementById('next-btn');
        const restartBtn = document.getElementById('restart-btn');

        if (isFailed) {
            nextBtn.classList.add('hidden');
            restartBtn.classList.remove('hidden');
        } else if (isFinal) {
            nextBtn.innerText = 'В МЕНЮ';
            nextBtn.classList.remove('hidden');
            restartBtn.classList.remove('hidden');
        } else {
            nextBtn.innerText = 'СЛЕДУЮЩИЙ УРОВЕНЬ';
            nextBtn.classList.remove('hidden');
            restartBtn.classList.remove('hidden');
            restartBtn.innerText = 'ЗАНОВО';
        }

        if (gameoverScreen) gameoverScreen.classList.remove('hidden');
    }

    setupInput() {
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D
        });

        // Создаем единый объект управления с проверкой WASD и стрелок
        this.inputKeys = {
            left: { get isDown() { return self.cursors.left.isDown || self.wasd.left.isDown; } },
            right: { get isDown() { return self.cursors.right.isDown || self.wasd.right.isDown; } },
            up: { get isDown() { return self.cursors.up.isDown || self.wasd.up.isDown; } },
            down: { get isDown() { return self.cursors.down.isDown || self.wasd.down.isDown; } }
        };
        
        const self = this;
        this.cursors.left = this.inputKeys.left;
        this.cursors.right = this.inputKeys.right;
        this.cursors.up = this.inputKeys.up;
        this.cursors.down = this.inputKeys.down;

        // Мобильные сенсорные кнопки с поддержкой мультитача
        this.touchUp = false;
        this.touchDown = false;
        this.touchLeft = false;
        this.touchRight = false;

        const bindTouch = (id, prop) => {
            const btn = document.getElementById(id);
            if (!btn) return;

            const activate = (e) => {
                e.preventDefault();
                this[prop] = true;
                btn.classList.add('pressed');
            };

            const deactivate = (e) => {
                e.preventDefault();
                this[prop] = false;
                btn.classList.remove('pressed');
            };

            btn.addEventListener('touchstart', activate, { passive: false });
            btn.addEventListener('touchend', deactivate, { passive: false });
            btn.addEventListener('touchcancel', deactivate, { passive: false });
            btn.addEventListener('mousedown', activate);
            btn.addEventListener('mouseup', deactivate);
            btn.addEventListener('mouseleave', deactivate);
        };

        bindTouch('btn-up', 'touchUp');
        bindTouch('btn-down', 'touchDown');
        bindTouch('btn-left', 'touchLeft');
        bindTouch('btn-right', 'touchRight');
    }
}

// Конфигурация Phaser игры
const config = {
    type: Phaser.AUTO,
    width: window.innerWidth,
    height: window.innerHeight,
    parent: 'game-container',
    backgroundColor: '#1a2f1d',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [BootScene, GameScene]
};

const game = new Phaser.Game(config);