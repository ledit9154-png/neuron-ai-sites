class BootScene extends Phaser.Scene {
    constructor() {
        super('BootScene');
    }

    preload() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });

        // 1. Игрок (неоновый кибер-парень)
        graphics.clear();
        graphics.fillStyle(0x00ffff, 1);
        graphics.fillRect(4, 4, 24, 28);
        graphics.fillStyle(0xff00ff, 1);
        graphics.fillRect(8, 8, 16, 8); // шлем
        graphics.fillStyle(0xffffff, 1);
        graphics.fillRect(10, 10, 6, 4); // визор
        graphics.generateTexture('player', 32, 32);

        // 2. Платформа (неоновый блок)
        graphics.clear();
        graphics.fillStyle(0x111133, 1);
        graphics.fillRect(0, 0, 64, 32);
        graphics.lineStyle(2, 0x00ffff, 1);
        graphics.strokeRect(0, 0, 64, 32);
        graphics.generateTexture('platform', 64, 32);

        // 3. Монета (энерго-кристалл)
        graphics.clear();
        graphics.fillStyle(0xffcc00, 1);
        graphics.fillCircle(12, 12, 10);
        graphics.lineStyle(2, 0xffffff, 1);
        graphics.strokeCircle(12, 12, 10);
        graphics.generateTexture('coin', 24, 24);

        // 4. Враг (кибер-дрон)
        graphics.clear();
        graphics.fillStyle(0xff0055, 1);
        graphics.fillTriangle(16, 2, 2, 30, 30, 30);
        graphics.fillStyle(0xffff00, 1);
        graphics.fillCircle(16, 18, 4);
        graphics.generateTexture('enemy', 32, 32);

        // 5. Контрольная точка
        graphics.clear();
        graphics.fillStyle(0x00ff66, 0.5);
        graphics.fillRect(12, 0, 8, 64);
        graphics.fillStyle(0x00ff66, 1);
        graphics.fillCircle(16, 8, 8);
        graphics.generateTexture('checkpoint', 32, 64);
    }

    create() {
        this.scene.start('GameScene', { level: 1, lives: 3 });
    }
}

class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
    }

    init(data) {
        this.currentLevel = data.level || 1;
        this.lives = data.lives !== undefined ? data.lives : 3;
        this.score = 0;
        this.checkpointX = 100;
        this.checkpointY = 400;
    }

    create() {
        // Настройка параметров уровня в зависимости от номера
        this.levelWidth = 3200 + (this.currentLevel - 1) * 800;
        this.totalCoins = 8 + this.currentLevel * 2;

        // Создание фонового параллакса
        this.createParallaxBackground();

        // Создание мира (платформы)
        this.platforms = this.physics.add.staticGroup();
        this.createLevelGeometry();

        // Создание игрока
        this.player = this.physics.add.sprite(this.checkpointX, this.checkpointY, 'player');
        this.player.setBounce(0.05);
        this.player.setCollideWorldBounds(false);
        this.player.body.setGravityY(850);

        // Монеты
        this.coins = this.physics.add.group();
        this.spawnCoins();

        // Враги / Препятствия
        this.enemies = this.physics.add.group();
        this.spawnEnemies();

        // Контрольные точки
        this.checkpoints = this.physics.add.staticGroup();
        const cpX = this.levelWidth - 300;
        const cp = this.checkpoints.create(cpX, 300, 'checkpoint');
        cp.body.setSize(8, 64);

        // Столкновения
        this.physics.add.collider(this.player, this.platforms);
        this.physics.add.collider(this.coins, this.platforms);
        this.physics.add.collider(this.enemies, this.platforms);

        this.physics.add.overlap(this.player, this.coins, this.collectCoin, null, this);
        this.physics.add.overlap(this.player, this.enemies, this.hitEnemy, null, this);
        this.physics.add.overlap(this.player, this.checkpoints, this.reachCheckpoint, null, this);

        // Настройка камеры
        this.cameras.main.setBounds(0, 0, this.levelWidth, 600);
        this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
        this.cameras.main.setFollowOffset(0, 50);

        // Управление клавиатурой
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keyW = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        this.keySpace = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

        // Флаги мобильного управления
        this.touchLeft = false;
        this.touchRight = false;
        this.touchJump = false;

        this.setupTouchControls();

        // Переключаем интерфейс на HUD
        document.getElementById('main-menu').classList.remove('active');
        document.getElementById('pause-menu').classList.remove('active');
        document.getElementById('win-screen').classList.remove('active');
        document.getElementById('gameover-screen').classList.remove('active');
        document.getElementById('hud').classList.add('active');
        
        if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
            document.getElementById('touch-controls').classList.remove('touch-hidden');
        }

        this.updateHUD();
    }

    createParallaxBackground() {
        this.add.rectangle(0, 0, this.levelWidth, 600, 0x050510).setOrigin(0, 0);

        for (let x = 0; x < this.levelWidth; x += 100) {
            let line = this.add.line(0, 0, x, 0, x, 600, 0x111133);
            line.setOrigin(0, 0);
        }
    }

    createLevelGeometry() {
        // Главная земля с разрывами на высоких уровнях
        for (let x = 0; x < this.levelWidth; x += 64) {
            if (this.currentLevel >= 2 && x > 1200 && x < 1400) continue;
            if (this.currentLevel >= 3 && x > 2200 && x < 2450) continue;
            this.platforms.create(x, 568, 'platform');
        }

        // Генерация платформ динамически на основе текущего уровня
        let baseCoords = [
            { x: 300, y: 450, count: 4 },
            { x: 600, y: 360, count: 5 },
            { x: 950, y: 280, count: 4 },
            { x: 1300, y: 400, count: 6 },
            { x: 1700, y: 320, count: 5 },
            { x: 2100, y: 440, count: 4 },
            { x: 2400, y: 300, count: 6 },
            { x: 2800, y: 220, count: 5 }
        ];

        // Добавляем дополнительные платформы для более длинных уровней
        if (this.levelWidth > 3200) {
            baseCoords.push(
                { x: 3250, y: 420, count: 5 },
                { x: 3650, y: 300, count: 5 }
            );
        }

        baseCoords.forEach(p => {
            for (let i = 0; i < p.count; i++) {
                this.platforms.create(p.x + (i * 64), p.y, 'platform');
            }
        });
    }

    spawnCoins() {
        let coinPositions = [
            { x: 300, y: 390 }, { x: 364, y: 390 },
            { x: 650, y: 300 }, { x: 750, y: 300 },
            { x: 1000, y: 220 },
            { x: 1400, y: 340 }, { x: 1500, y: 340 },
            { x: 1800, y: 260 },
            { x: 2200, y: 380 },
            { x: 2500, y: 240 }
        ];

        if (this.levelWidth > 3200) {
            coinPositions.push(
                { x: 3300, y: 360 }, { x: 3700, y: 240 }
            );
        }

        coinPositions.forEach((pos, idx) => {
            if (idx < this.totalCoins) {
                let coin = this.coins.create(pos.x, pos.y, 'coin');
                coin.setBounceY(0.2);
            }
        });
        this.totalCoins = Math.min(this.totalCoins, coinPositions.length);
    }

    spawnEnemies() {
        const enemyCoords = [
            { x: 500, y: 520, minX: 400, maxX: 700, speed: 80 + this.currentLevel * 15 },
            { x: 1100, y: 520, minX: 1000, maxX: 1300, speed: 90 + this.currentLevel * 15 },
            { x: 1800, y: 520, minX: 1700, maxX: 2000, speed: 100 + this.currentLevel * 15 },
            { x: 2600, y: 520, minX: 2400, maxX: 2800, speed: 110 + this.currentLevel * 15 }
        ];

        enemyCoords.forEach(data => {
            let enemy = this.enemies.create(data.x, data.y, 'enemy');
            enemy.body.setGravityY(850);
            enemy.minX = data.minX;
            enemy.maxX = data.maxX;
            enemy.speed = data.speed;
            enemy.setVelocityX(enemy.speed);
        });
    }

    setupTouchControls() {
        const bindTouch = (id, action) => {
            const el = document.getElementById(id);
            if (!el) return;

            const pressHandler = (e) => {
                e.preventDefault();
                this[action] = true;
            };
            const releaseHandler = (e) => {
                e.preventDefault();
                this[action] = false;
            };

            el.addEventListener('pointerdown', pressHandler);
            el.addEventListener('pointerup', releaseHandler);
            el.addEventListener('pointercancel', releaseHandler);
            el.addEventListener('pointerleave', releaseHandler);
        };

        bindTouch('touch-left', 'touchLeft');
        bindTouch('touch-right', 'touchRight');
        bindTouch('touch-jump', 'touchJump');
    }

    update(time, delta) {
        if (this.scene.isPaused()) return;

        // Движение врагов
        this.enemies.children.iterate(enemy => {
            if (!enemy) return;
            if (enemy.x >= enemy.maxX) {
                enemy.setVelocityX(-enemy.speed);
            } else if (enemy.x <= enemy.minX) {
                enemy.setVelocityX(enemy.speed);
            }
        });

        // Управление движением игрока
        const isLeft = this.cursors.left.isDown || this.keyA.isDown || this.touchLeft;
        const isRight = this.cursors.right.isDown || this.keyD.isDown || this.touchRight;
        const isJump = this.cursors.up.isDown || this.keyW.isDown || this.keySpace.isDown || this.touchJump;

        if (isLeft) {
            this.player.setVelocityX(-240);
        } else if (isRight) {
            this.player.setVelocityX(240);
        } else {
            this.player.setVelocityX(0);
        }

        if (isJump && this.player.body.touching.down) {
            this.player.setVelocityY(-500);
        }

        // Проверка падения в пропасть
        if (this.player.y > 650) {
            this.playerLoseLife();
        }
    }

    collectCoin(player, coin) {
        coin.disableBody(true, true);
        this.score += 1;
        this.updateHUD();

        // Эффект частиц при сборе
        let particles = this.add.particles(coin.x, coin.y, 'coin', {
            speed: { min: -100, max: 100 },
            angle: { min: 0, max: 360 },
            scale: { start: 0.5, end: 0 },
            lifespan: 300,
            quantity: 6
        });
        this.time.delayedCall(300, () => particles.destroy());

        if (this.score >= this.totalCoins) {
            this.winGame();
        }
    }

    hitEnemy(player, enemy) {
        // Если игрок падает сверху на врага — уничтожаем врага
        if (player.body.touching.down && enemy.body.touching.up) {
            enemy.destroy();
            player.setVelocityY(-320);
            this.score += 2;
            this.updateHUD();

            if (this.score >= this.totalCoins) {
                this.winGame();
            }
        } else {
            this.playerLoseLife();
        }
    }

    reachCheckpoint(player, checkpoint) {
        this.checkpointX = checkpoint.x;
        this.checkpointY = checkpoint.y - 50;
        checkpoint.setTint(0x00ff00);
        this.winGame();
    }

    playerLoseLife() {
        this.lives--;
        this.updateHUD();
        if (this.lives <= 0) {
            this.gameOver();
        } else {
            this.player.setPosition(this.checkpointX, this.checkpointY);
            this.player.setVelocity(0, 0);
        }
    }

    updateHUD() {
        const coinEl = document.getElementById('coin-count');
        const totalEl = document.getElementById('coin-total');
        const lifeEl = document.getElementById('life-count');
        const levelEl = document.getElementById('level-count');

        if (coinEl) coinEl.innerText = this.score;
        if (totalEl) totalEl.innerText = this.totalCoins;
        if (lifeEl) lifeEl.innerText = '❤️'.repeat(Math.max(0, this.lives));
        if (levelEl) levelEl.innerText = this.currentLevel;
    }

    winGame() {
        if (this.isGameOverState) return;
        this.isGameOverState = true;
        this.physics.pause();
        document.getElementById('hud').classList.remove('active');
        document.getElementById('touch-controls').classList.add('touch-hidden');
        document.getElementById('win-stats').innerText = `Уровень ${this.currentLevel} пройден! Собрано монет: ${this.score} / ${this.totalCoins}`;
        document.getElementById('win-screen').classList.add('active');
    }

    gameOver() {
        if (this.isGameOverState) return;
        this.isGameOverState = true;
        this.physics.pause();
        document.getElementById('hud').classList.remove('active');
        document.getElementById('touch-controls').classList.add('touch-hidden');
        document.getElementById('gameover-screen').classList.add('active');
    }
}

// Инициализация игры при загрузке DOM
window.addEventListener('DOMContentLoaded', () => {
    const config = {
        type: Phaser.AUTO,
        width: window.innerWidth,
        height: window.innerHeight,
        parent: 'game-container',
        backgroundColor: '#05050a',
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

    window.game = new Phaser.Game(config);

    // Привязка UI кнопок
    document.getElementById('start-btn').addEventListener('click', () => {
        if (window.game && window.game.scene.keys['GameScene']) {
            window.game.scene.start('GameScene', { level: 1, lives: 3 });
        }
    });

    document.getElementById('pause-btn').addEventListener('click', () => {
        if (window.game && window.game.scene.isActive('GameScene')) {
            window.game.scene.pause('GameScene');
            document.getElementById('pause-menu').classList.add('active');
            document.getElementById('touch-controls').classList.add('touch-hidden');
        }
    });

    document.getElementById('resume-btn').addEventListener('click', () => {
        if (window.game) {
            window.game.scene.resume('GameScene');
            document.getElementById('pause-menu').classList.remove('active');
            if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
                document.getElementById('touch-controls').classList.remove('touch-hidden');
            }
        }
    });

    document.getElementById('restart-pause-btn').addEventListener('click', () => {
        document.getElementById('pause-menu').classList.remove('active');
        if (window.game) {
            const currentScene = window.game.scene.getScene('GameScene');
            const lvl = currentScene ? currentScene.currentLevel : 1;
            window.game.scene.start('GameScene', { level: lvl, lives: 3 });
        }
    });

    document.getElementById('next-btn').addEventListener('click', () => {
        document.getElementById('win-screen').classList.remove('active');
        if (window.game) {
            const currentScene = window.game.scene.getScene('GameScene');
            const nextLvl = currentScene ? currentScene.currentLevel + 1 : 2;
            const currentLives = currentScene ? currentScene.lives : 3;
            window.game.scene.start('GameScene', { level: nextLvl, lives: currentLives });
        }
    });

    document.getElementById('retry-btn').addEventListener('click', () => {
        document.getElementById('gameover-screen').classList.remove('active');
        if (window.game) {
            window.game.scene.start('GameScene', { level: 1, lives: 3 });
        }
    });
});
