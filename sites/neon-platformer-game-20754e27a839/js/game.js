class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });

        // 1. Игрок (неоновый робот)
        graphics.clear();
        graphics.fillStyle(0x00ffcc, 1);
        graphics.fillRect(0, 0, 32, 48);
        graphics.fillStyle(0xff0055, 1);
        graphics.fillRect(8, 8, 16, 12);
        graphics.generateTexture('player', 32, 48);

        // 2. Платформа
        graphics.clear();
        graphics.fillStyle(0x334155, 1);
        graphics.fillRect(0, 0, 64, 32);
        graphics.fillStyle(0x38bdf8, 1);
        graphics.fillRect(0, 0, 64, 4);
        graphics.generateTexture('platform', 64, 32);

        // 3. Монета
        graphics.clear();
        graphics.fillStyle(0xfacc15, 1);
        graphics.fillCircle(12, 12, 12);
        graphics.fillStyle(0xfef08a, 1);
        graphics.fillCircle(12, 12, 6);
        graphics.generateTexture('coin', 24, 24);

        // 4. Препятствие (Шипы)
        graphics.clear();
        graphics.fillStyle(0xef4444, 1);
        graphics.beginPath();
        graphics.moveTo(0, 32);
        graphics.lineTo(16, 0);
        graphics.lineTo(32, 32);
        graphics.closePath();
        graphics.fill();
        graphics.generateTexture('spike', 32, 32);

        // 5. Фон
        graphics.clear();
        graphics.fillStyle(0x0f172a, 1);
        graphics.fillRect(0, 0, 800, 600);
        graphics.generateTexture('bg', 800, 600);
    }

    create() {
        this.scene.start('GameScene');
    }
}

class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    create() {
        this.score = 0;
        this.lives = 3;
        this.isGameOver = false;
        this.invulnerable = false;

        this.add.image(400, 300, 'bg').setScrollFactor(0);

        this.platforms = this.physics.add.staticGroup();
        this.coins = this.physics.add.group();
        this.spikes = this.physics.add.staticGroup();

        this.buildLevel();

        this.player = this.physics.add.sprite(100, 400, 'player');
        this.player.setBounce(0.0);
        this.player.setCollideWorldBounds(false);
        this.player.body.setGravityY(800);

        this.physics.add.collider(this.player, this.platforms);
        this.physics.add.overlap(this.player, this.coins, this.collectCoin, null, this);
        this.physics.add.collider(this.player, this.spikes, this.hitSpike, null, this);

        this.cameras.main.setBounds(0, 0, 3200, 600);
        this.cameras.main.startFollow(this.player, true, 0.08, 0.08);

        this.cursors = this.input.keyboard.createCursorKeys();
        this.setupTouchControls();

        this.updateHUD();
    }

    buildLevel() {
        for (let x = 0; x < 3200; x += 64) {
            this.platforms.create(x, 584, 'platform');
        }

        const levelData = [
            { x: 400, y: 460 },
            { x: 600, y: 380 },
            { x: 800, y: 300 },
            { x: 1050, y: 420 },
            { x: 1300, y: 340 },
            { x: 1550, y: 450 },
            { x: 1800, y: 320 },
            { x: 2100, y: 400 },
            { x: 2350, y: 280 },
            { x: 2700, y: 360 },
        ];

        levelData.forEach(pos => {
            this.platforms.create(pos.x, pos.y, 'platform');
            this.coins.create(pos.x, pos.y - 50, 'coin');

            if (Math.random() > 0.4) {
                this.spikes.create(pos.x + 30, pos.y - 16, 'spike');
            }
        });

        for (let i = 300; i < 3000; i += 250) {
            this.coins.create(i, 180, 'coin');
        }
    }

    setupTouchControls() {
        const bindTouch = (id, actionStart, actionEnd) => {
            const btn = document.getElementById(id);
            if (!btn) return;

            const handleStart = (e) => {
                e.preventDefault();
                btn.classList.add('pressed');
                actionStart();
            };

            const handleEnd = (e) => {
                e.preventDefault();
                btn.classList.remove('pressed');
                actionEnd();
            };

            btn.addEventListener('touchstart', handleStart, { passive: false });
            btn.addEventListener('touchend', handleEnd, { passive: false });
            btn.addEventListener('mousedown', handleStart);
            btn.addEventListener('mouseup', handleEnd);
            btn.addEventListener('mouseleave', handleEnd);
        };

        this.touchLeft = false;
        this.touchRight = false;
        this.touchJump = false;

        bindTouch('btn-left', () => { this.touchLeft = true; }, () => { this.touchLeft = false; });
        bindTouch('btn-right', () => { this.touchRight = true; }, () => { this.touchRight = false; });
        bindTouch('btn-jump', () => { this.touchJump = true; }, () => { this.touchJump = false; });
    }

    update(time, delta) {
        if (this.isGameOver) return;

        const speed = 250;
        const jumpForce = -480;

        let moveLeft = this.cursors.left.isDown || this.touchLeft;
        let moveRight = this.cursors.right.isDown || this.touchRight;
        let jump = this.cursors.up.isDown || this.cursors.space.isDown || this.touchJump;

        if (moveLeft) {
            this.player.setVelocityX(-speed);
        } else if (moveRight) {
            this.player.setVelocityX(speed);
        } else {
            this.player.setVelocityX(0);
        }

        if (jump && this.player.body.touching.down) {
            this.player.setVelocityY(jumpForce);
        }

        if (this.player.y > 650) {
            this.loseLife();
        }
    }

    collectCoin(player, coin) {
        coin.disableBody(true, true);
        this.score += 10;
        this.updateHUD();

        if (this.score >= 250) {
            this.winGame();
        }
    }

    hitSpike(player, spike) {
        if (this.invulnerable) return;
        this.loseLife();
    }

    loseLife() {
        if (this.invulnerable || this.isGameOver) return;
        
        this.lives--;
        this.updateHUD();

        if (this.lives <= 0) {
            this.gameOver();
        } else {
            this.invulnerable = true;
            this.player.setAlpha(0.5);
            this.player.setPosition(100, 300);
            this.player.setVelocity(0, 0);

            this.time.delayedCall(1500, () => {
                if (this.player && this.player.active) {
                    this.player.setAlpha(1);
                    this.invulnerable = false;
                }
            });
        }
    }

    updateHUD() {
        const scoreEl = document.getElementById('score-display');
        const livesEl = document.getElementById('lives-display');
        if (scoreEl) scoreEl.innerText = `Счёт: ${this.score}`;
        if (livesEl) {
            const hearts = '❤️'.repeat(Math.max(0, this.lives));
            livesEl.innerText = `Жизни: ${hearts}`;
        }
    }

    gameOver() {
        this.isGameOver = true;
        this.physics.pause();
        this.player.setTint(0xef4444);

        this.showEndScreen('ИГРА ОКОНЧЕНА', 'Собрано очков: ' + this.score, '#ef4444');
    }

    winGame() {
        this.isGameOver = true;
        this.physics.pause();
        this.player.setTint(0x22c55e);

        this.showEndScreen('ПОБЕДА!', 'Вы прошли уровень! Счёт: ' + this.score, '#22c55e');
    }

    showEndScreen(title, subtitle, color) {
        const overlay = document.createElement('div');
        overlay.style.position = 'absolute';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.backgroundColor = 'rgba(11, 15, 25, 0.85)';
        overlay.style.display = 'flex';
        overlay.style.flexDirection = 'column';
        overlay.style.justifyContent = 'center';
        overlay.style.alignItems = 'center';
        overlay.style.zIndex = '100';
        overlay.style.backdropFilter = 'blur(8px)';

        overlay.innerHTML = `
            <h1 style="color: ${color}; font-size: 42px; margin-bottom: 10px; text-shadow: 0 4px 10px rgba(0,0,0,0.5); text-align: center;">${title}</h1>
            <p style="font-size: 20px; margin-bottom: 30px; color: #cbd5e1; text-align: center;">${subtitle}</p>
            <button id="restart-btn" style="padding: 15px 35px; font-size: 20px; font-weight: bold; background-color: ${color}; color: #0b0f19; border: none; border-radius: 8px; cursor: pointer; box-shadow: 0 4px 15px rgba(0,0,0,0.4); transition: transform 0.1s;">ПЕРЕЗАПУСК</button>
        `;

        document.getElementById('game-container').appendChild(overlay);

        document.getElementById('restart-btn').addEventListener('click', () => {
            overlay.remove();
            this.scene.restart();
        });
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'game-container',
    scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: [BootScene, GameScene]
};

const game = new Phaser.Game(config);