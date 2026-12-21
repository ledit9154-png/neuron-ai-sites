class BootScene extends Phaser.Scene {
    constructor() {
        super('BootScene');
    }

    preload() {
        let graphics = this.add.graphics();
        
        // Игрок (Кибер-ниндзя с неоновым свечением)
        graphics.fillStyle(0x9b72f2, 1);
        graphics.fillRect(0, 0, 32, 48);
        graphics.fillStyle(0xf08ccb, 1);
        graphics.fillRect(6, 6, 20, 14);
        graphics.fillStyle(0x00ffff, 1);
        graphics.fillRect(8, 10, 16, 4);
        graphics.generateTexture('player', 32, 48);
        graphics.clear();

        // Платформа / Земля
        graphics.fillStyle(0x1e1533, 1);
        graphics.fillRect(0, 0, 64, 64);
        graphics.lineStyle(2, 0x9b72f2, 1);
        graphics.strokeRect(0, 0, 64, 64);
        graphics.generateTexture('tile', 64, 64);
        graphics.clear();

        // Препятствие (Кибер-шипы)
        graphics.fillStyle(0xf08ccb, 1);
        graphics.beginPath();
        graphics.moveTo(0, 32);
        graphics.lineTo(16, 0);
        graphics.lineTo(32, 32);
        graphics.closePath();
        graphics.fillPath();
        graphics.lineStyle(1, 0xffffff, 0.8);
        graphics.strokePath();
        graphics.generateTexture('obstacle', 32, 32);
        graphics.clear();

        // Энерго-кристалл (Монетка)
        graphics.fillStyle(0xf0cc8c, 1);
        graphics.fillCircle(12, 12, 10);
        graphics.fillStyle(0xffffff, 0.8);
        graphics.fillCircle(10, 10, 4);
        graphics.generateTexture('coin', 24, 24);
        graphics.destroy();
    }

    create() {
        this.scene.start('MenuScene');
    }
}

class MenuScene extends Phaser.Scene {
    constructor() {
        super('MenuScene');
    }

    create() {
        let { width, height } = this.scale;

        // Декоративный фон меню
        this.add.rectangle(0, 0, width, height, 0x110d1f).setOrigin(0, 0);

        this.add.text(width / 2, height / 3 - 20, 'NEON CYBER RUNNER', {
            font: 'bold 36px Segoe UI',
            fill: '#fbf7ff',
            align: 'center'
        }).setOrigin(0.5).setShadow(0, 0, '#f08ccb', 15);

        this.add.text(width / 2, height / 2, 'Управление: СТРЕЛКА ВВЕРХ / ПРОБЕЛ — Прыжок\nSHIFT — Рывок (тратит энергию)\nМобильные кнопки доступны на экранах тач-устройств', {
            font: '15px Segoe UI',
            fill: '#b9afcb',
            align: 'center',
            lineSpacing: 8
        }).setOrigin(0.5);

        let startButton = this.add.text(width / 2, height * 0.72, 'НАЧАТЬ ИГРУ', {
            font: 'bold 22px Segoe UI',
            fill: '#110d1f',
            backgroundColor: '#9b72f2',
            padding: { x: 25, y: 12 }
        }).setOrigin(0.5).setInteractive();

        startButton.on('pointerover', () => startButton.setStyle({ backgroundColor: '#f08ccb' }));
        startButton.on('pointerout', () => startButton.setStyle({ backgroundColor: '#9b72f2' }));

        startButton.on('pointerdown', () => {
            this.scene.start('GameScene');
        });

        this.input.keyboard.on('keydown-SPACE', () => {
            this.scene.start('GameScene');
        });

        this.input.keyboard.on('keydown-UP', () => {
            this.scene.start('GameScene');
        });
    }
}

class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
    }

    create() {
        this.score = 0;
        this.energy = 100;
        this.isGameOver = false;
        this.isDashing = false;

        let { width, height } = this.scale;

        // Параллакс фон
        this.bgStars = this.add.tileSprite(0, 0, width, height, 'tile').setOrigin(0, 0);
        this.bgStars.setAlpha(0.2);

        // Группы
        this.platforms = this.physics.add.staticGroup();
        this.obstacles = this.physics.add.group();
        this.coins = this.physics.add.group();

        // Создание пола
        for (let i = 0; i < width * 2; i += 64) {
            let plat = this.platforms.create(i, height - 32, 'tile');
            plat.refreshBody();
        }

        // Игрок
        this.player = this.physics.add.sprite(120, height - 150, 'player');
        this.player.setBounce(0.05);
        this.player.setCollideWorldBounds(true);
        this.player.body.setGravityY(1100);

        // Коллизии
        this.physics.add.collider(this.player, this.platforms);
        this.physics.add.overlap(this.player, this.obstacles, this.hitObstacle, null, this);
        this.physics.add.overlap(this.player, this.coins, this.collectCoin, null, this);

        // Управление клавиатурой
        this.cursors = this.input.keyboard.createCursorKeys();
        this.shiftKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);

        // Управление тач / кнопки (с защитой от повторного назначения)
        const btnJump = document.getElementById('btn-jump');
        const btnDash = document.getElementById('btn-dash');
        
        btnJump.onclick = () => this.jump();
        btnDash.onclick = () => this.dash();

        // Таймеры спавна
        this.obstacleTimer = this.time.addEvent({
            delay: 1600,
            callback: this.spawnObstacle,
            callbackScope: this,
            loop: true
        });

        this.coinTimer = this.time.addEvent({
            delay: 1100,
            callback: this.spawnCoin,
            callbackScope: this,
            loop: true
        });

        // Восстановление энергии со временем
        this.energyTimer = this.time.addEvent({
            delay: 500,
            callback: () => {
                if (!this.isGameOver && this.energy < 100) {
                    this.energy = Math.min(100, this.energy + 3);
                }
            },
            callbackScope: this,
            loop: true
        });
    }

    update(time, delta) {
        if (this.isGameOver) return;

        let { width, height } = this.scale;

        // Движение фона
        this.bgStars.tilePositionX += 3;

        // Прыжок (поддержка удержания и одиночного нажатия)
        if ((Phaser.Input.Keyboard.JustDown(this.cursors.up) || Phaser.Input.Keyboard.JustDown(this.cursors.space)) && this.player.body.touching.down) {
            this.jump();
        }

        // Рывок
        if (Phaser.Input.Keyboard.JustDown(this.shiftKey)) {
            this.dash();
        }

        // Обновление UI
        document.getElementById('score-val').innerText = this.score;
        document.getElementById('energy-val').innerText = this.energy;

        let bestScore = localStorage.getItem('cyber_runner_best') || 0;
        document.getElementById('best-val').innerText = bestScore;

        // Проверка падения
        if (this.player.y > height + 50) {
            this.gameOver();
        }
    }

    jump() {
        if (this.player && this.player.body && this.player.body.touching.down && !this.isGameOver) {
            this.player.setVelocityY(-520);
        }
    }

    dash() {
        if (this.energy >= 30 && !this.isDashing && !this.isGameOver) {
            this.energy -= 30;
            this.isDashing = true;
            let origGravity = this.player.body.gravity.y;
            this.player.body.setGravityY(0);
            this.player.setVelocityY(0);
            this.player.setVelocityX(450);
            this.player.setTint(0x00ffff);

            this.time.delayedCall(250, () => {
                if (this.player && this.player.body) {
                    this.player.body.setGravityY(origGravity);
                    this.player.setVelocityX(0);
                    this.player.clearTint();
                    this.isDashing = false;
                }
            });
        }
    }

    spawnObstacle() {
        if (this.isGameOver) return;
        let { width, height } = this.scale;
        let obstacle = this.obstacles.create(width + 50, height - 80, 'obstacle');
        obstacle.setVelocityX(-320);
        obstacle.setImmovable(true);
        obstacle.body.allowGravity = false;
    }

    spawnCoin() {
        if (this.isGameOver) return;
        let { width, height } = this.scale;
        let yPos = height - 130 - Math.random() * 120;
        let coin = this.coins.create(width + 50, yPos, 'coin');
        coin.setVelocityX(-320);
        coin.body.allowGravity = false;
    }

    collectCoin(player, coin) {
        coin.destroy();
        this.score += 15;
        this.energy = Math.min(100, this.energy + 15);
    }

    hitObstacle(player, obstacle) {
        if (this.isDashing) {
            // Уничтожаем препятствие при рывке!
            obstacle.destroy();
            this.score += 25;
            return;
        }
        this.gameOver();
    }

    gameOver() {
        if (this.isGameOver) return;
        this.isGameOver = true;
        this.physics.pause();
        this.player.setTint(0xf08ccb);

        let bestScore = localStorage.getItem('cyber_runner_best') || 0;
        if (this.score > bestScore) {
            localStorage.setItem('cyber_runner_best', this.score);
            bestScore = this.score;
        }

        let { width, height } = this.scale;
        
        // Затемнение экрана
        this.add.rectangle(0, 0, width, height, 0x080612, 0.75).setOrigin(0, 0);

        this.add.text(width / 2, height / 2 - 50, 'ИГРА ОКОНЧЕНА', {
            font: 'bold 36px Segoe UI',
            fill: '#fbf7ff',
            align: 'center'
        }).setOrigin(0.5).setShadow(0, 0, '#f08ccb', 12);

        this.add.text(width / 2, height / 2, `Счет: ${this.score}  |  Рекорд: ${bestScore}`, {
            font: '20px Segoe UI',
            fill: '#f0cc8c',
            align: 'center'
        }).setOrigin(0.5);

        let restartBtn = this.add.text(width / 2, height / 2 + 65, 'ИГРАТЬ СНОВА', {
            font: 'bold 20px Segoe UI',
            fill: '#110d1f',
            backgroundColor: '#f08ccb',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setInteractive();

        restartBtn.on('pointerover', () => restartBtn.setStyle({ backgroundColor: '#9b72f2' }));
        restartBtn.on('pointerout', () => restartBtn.setStyle({ backgroundColor: '#f08ccb' }));

        restartBtn.on('pointerdown', () => {
            this.scene.restart();
        });

        this.input.keyboard.once('keydown-SPACE', () => {
            this.scene.restart();
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game-container',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: [BootScene, MenuScene, GameScene]
};

const game = new Phaser.Game(config);
