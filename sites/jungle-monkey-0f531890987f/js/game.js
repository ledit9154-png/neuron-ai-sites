/* ========================================================
   JUNGLE MONKEY ADVENTURE - ENHANCED PHASER 3 ENGINE
   ======================================================== */

// Генерация процедурных текстур и векторных спрайтов высокого качества
class AssetGenerator {
    static createTextures(scene) {
        const g = scene.add.graphics();
        
        // 1. Обезьянка (анимационные кадры: idle, run1, run2, jump)
        
        // Idle
        g.clear();
        g.fillStyle(0x795548, 1); // Тело
        g.fillCircle(16, 20, 11);
        g.fillStyle(0x8D6E63, 1); // Животик
        g.fillEllipse(16, 22, 10, 8);
        g.fillStyle(0xD7CCC8, 1); // Мордочка
        g.fillCircle(16, 19, 7);
        g.fillStyle(0x5D4037, 1); // Уши
        g.fillCircle(7, 14, 4);
        g.fillCircle(25, 14, 4);
        g.fillStyle(0x111111, 1); // Глаза
        g.fillCircle(14, 18, 1.5);
        g.fillCircle(18, 18, 1.5);
        g.fillStyle(0xFFFFFF, 1); // Блики глаз
        g.fillCircle(13.5, 17.5, 0.6);
        g.fillCircle(17.5, 17.5, 0.6);
        // Улыбка
        g.lineStyle(1.5, 0x111111);
        g.beginPath();
        g.arc(16, 20, 3, 0.1, Math.PI - 0.1, false);
        g.strokePath();
        g.generateTexture('monkey_idle', 32, 32);

        // Run 1
        g.clear();
        g.fillStyle(0x795548, 1);
        g.fillCircle(16, 18, 11);
        g.fillStyle(0xD7CCC8, 1);
        g.fillCircle(16, 17, 7);
        g.fillStyle(0x5D4037, 1);
        g.fillCircle(7, 12, 4);
        g.fillCircle(25, 12, 4);
        g.fillStyle(0x111111, 1);
        g.fillCircle(14, 16, 1.5);
        g.fillCircle(18, 16, 1.5);
        // Ноги шире (шаг 1)
        g.fillStyle(0x5D4037, 1);
        g.fillRect(8, 26, 5, 5);
        g.fillRect(20, 24, 5, 7);
        g.generateTexture('monkey_run1', 32, 32);

        // Run 2
        g.clear();
        g.fillStyle(0x795548, 1);
        g.fillCircle(16, 18, 11);
        g.fillStyle(0xD7CCC8, 1);
        g.fillCircle(16, 17, 7);
        g.fillStyle(0x5D4037, 1);
        g.fillCircle(7, 12, 4);
        g.fillCircle(25, 12, 4);
        g.fillStyle(0x111111, 1);
        g.fillCircle(14, 16, 1.5);
        g.fillCircle(18, 16, 1.5);
        // Ноги шире (шаг 2)
        g.fillStyle(0x5D4037, 1);
        g.fillRect(8, 24, 5, 7);
        g.fillRect(20, 26, 5, 5);
        g.generateTexture('monkey_run2', 32, 32);

        // Jump
        g.clear();
        g.fillStyle(0x795548, 1);
        g.fillCircle(16, 16, 11);
        g.fillStyle(0xD7CCC8, 1);
        g.fillCircle(16, 15, 7);
        g.fillStyle(0x5D4037, 1);
        g.fillCircle(7, 10, 4);
        g.fillCircle(25, 10, 4);
        g.fillStyle(0x111111, 1);
        g.fillCircle(14, 14, 1.5);
        g.fillCircle(18, 14, 1.5);
        // Сгруппированные ноги
        g.fillStyle(0x5D4037, 1);
        g.fillRect(11, 26, 10, 5);
        g.generateTexture('monkey_jump', 32, 32);

        // 2. Банан (детализированный)
        g.clear();
        g.fillStyle(0xFFEB3B, 1);
        g.beginPath();
        g.arc(12, 16, 10, Phaser.Math.DegToRad(190), Phaser.Math.DegToRad(350), false);
        g.lineTo(21, 6);
        g.closePath();
        g.fill();
        g.fillStyle(0xFBC02D, 1);
        g.beginPath();
        g.arc(12, 16, 7, Phaser.Math.DegToRad(190), Phaser.Math.DegToRad(350), false);
        g.lineTo(19, 9);
        g.closePath();
        g.fill();
        g.fillStyle(0x33691E, 1);
        g.fillRect(19, 4, 3, 5);
        g.generateTexture('banana', 24, 24);

        // 3. Золотая монета
        g.clear();
        g.fillStyle(0xFF8F00, 1);
        g.fillCircle(12, 12, 11);
        g.fillStyle(0xFFD700, 1);
        g.fillCircle(12, 12, 8.5);
        g.fillStyle(0xFFEE58, 1);
        g.fillCircle(10, 10, 3);
        g.generateTexture('coin', 24, 24);

        // 4. Платформа Джунглей (мх, камень, корни)
        g.clear();
        g.fillStyle(0x1B5E20, 1);
        g.fillRect(0, 0, 128, 32);
        g.fillStyle(0x3E2723, 1);
        g.fillRect(0, 10, 128, 22);
        // Текстура мха и коры
        g.fillStyle(0x2E7D32, 1);
        g.fillRect(0, 0, 128, 10);
        g.fillStyle(0x4E342E, 1);
        g.fillRect(12, 14, 24, 5);
        g.fillRect(52, 18, 32, 4);
        g.fillRect(96, 15, 20, 5);
        g.generateTexture('platform', 128, 32);

        // 5. Движущаяся платформа
        g.clear();
        g.fillStyle(0x00695C, 1);
        g.fillRect(0, 0, 96, 24);
        g.fillStyle(0x00897B, 1);
        g.fillRect(4, 4, 88, 16);
        g.fillStyle(0x80CBC4, 1);
        g.fillRect(8, 8, 80, 4);
        g.generateTexture('moving_platform', 96, 24);

        // 6. Шипы / Опасные растения
        g.clear();
        g.fillStyle(0xB71C1C, 1);
        g.beginPath();
        g.moveTo(0, 24);
        g.lineTo(8, 2);
        g.lineTo(16, 24);
        g.closePath();
        g.fill();
        g.fillStyle(0xE53935, 1);
        g.beginPath();
        g.moveTo(3, 24);
        g.lineTo(8, 6);
        g.lineTo(13, 24);
        g.closePath();
        g.fill();
        g.generateTexture('spike', 16, 24);

        // 7. Сборные слои параллакса фона (небо, горы, водопады/лианы)
        const bgG = scene.add.graphics();
        
        // Небо с тропическим градиентом
        bgG.fillGradientStyle(0x1a73e8, 0x1a73e8, 0x0f382b, 0x0f382b, 1);
        bgG.fillRect(0, 0, 800, 600);
        // Солнце / Лучи
        bgG.fillStyle(0xFFEE58, 0.3);
        bgG.fillCircle(650, 120, 90);
        bgG.fillStyle(0xFFEE58, 0.15);
        bgG.fillCircle(650, 120, 140);
        bgG.generateTexture('bg_sky', 800, 600);

        // Дальние горы и туман
        bgG.clear();
        bgG.fillStyle(0x133820, 0.5);
        bgG.beginPath();
        bgG.moveTo(0, 600);
        bgG.lineTo(0, 320);
        bgG.lineTo(120, 240);
        bgG.lineTo(260, 380);
        bgG.lineTo(420, 200);
        bgG.lineTo(600, 350);
        bgG.lineTo(740, 220);
        bgG.lineTo(800, 280);
        bgG.lineTo(800, 600);
        bgG.closePath();
        bgG.fill();
        bgG.generateTexture('bg_mountains', 800, 600);

        // Ближний слой джунглей (лианы, пальмовые силуэты)
        bgG.clear();
        bgG.fillStyle(0x0b2d18, 0.85);
        bgG.fillRect(0, 480, 800, 120);
        for (let i = 40; i < 800; i += 130) {
            bgG.fillRect(i, 200, 24, 300);
            // Крона пальмы
            bgG.fillStyle(0x0f4222, 0.95);
            bgG.fillCircle(i + 12, 200, 50);
            // Висячая лиана
            bgG.lineStyle(3, 0x2e7d32, 0.8);
            bgG.beginPath();
            bgG.moveTo(i + 12, 250);
            bgG.lineTo(i + 12, 420);
            bgG.strokePath();
        }
        bgG.generateTexture('bg_jungle', 800, 600);

        g.destroy();
        bgG.destroy();
    }
}

/* ==================== СЦЕНА 1: ГЛАВНОЕ МЕНЮ ==================== */
class MenuScene extends Phaser.Scene {
    constructor() {
        super('MenuScene');
    }

    create() {
        AssetGenerator.createTextures(this);
        
        // Параллакс фон меню
        this.add.tileSprite(400, 300, 800, 600, 'bg_sky');
        this.add.tileSprite(400, 300, 800, 600, 'bg_mountains');
        this.add.tileSprite(400, 300, 800, 600, 'bg_jungle');

        // Заголовок с анимацией
        const title = this.add.text(400, 140, '🌴 JUNGLE MONKEY 🌴', {
            font: 'bold 48px Arial',
            fill: '#FFF',
            stroke: '#051d0d',
            strokeThickness: 8
        }).setOrigin(0.5);

        this.tweens.add({
            targets: title,
            y: 155,
            duration: 1800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // Подзаголовок
        this.add.text(400, 225, 'Пройдите густые джунгли, соберите бананы и найдите храм!', {
            font: '20px Arial',
            fill: '#E0F2F1',
            stroke: '#051d0d',
            strokeThickness: 3
        }).setOrigin(0.5);

        // Кнопка Старт
        const startBtn = this.add.rectangle(400, 350, 280, 70, 0x4CAF50, 1)
            .setInteractive()
            .setStrokeStyle(4, 0xFFFFFF);

        const startText = this.add.text(400, 350, 'ИГРАТЬ', {
            font: 'bold 28px Arial',
            fill: '#FFF'
        }).setOrigin(0.5);

        startBtn.on('pointerover', () => {
            startBtn.setFillStyle(0x66BB6A);
            startBtn.setScale(1.03);
            startText.setScale(1.03);
        });
        startBtn.on('pointerout', () => {
            startBtn.setFillStyle(0x4CAF50);
            startBtn.setScale(1);
            startText.setScale(1);
        });
        startBtn.on('pointerdown', () => {
            document.getElementById('hud').classList.remove('hidden');
            if (this.sys.game.device.os.android || this.sys.game.device.os.iOS || window.innerWidth < 850) {
                document.getElementById('mobile-controls').classList.remove('hidden');
            }
            this.scene.start('GameScene', { level: 1, score: 0, coins: 0, lives: 3 });
        });

        // Инструкция
        this.add.text(400, 480, 'Управление: A / D или Стрелки — бег. W / Пробел / Вверх — прыжок.\nСоберите все бананы на уровне, чтобы открыть Храм!', {
            font: '15px Arial',
            fill: '#C8E6C9',
            align: 'center',
            stroke: '#051d0d',
            strokeThickness: 3
        }).setOrigin(0.5);
    }
}

/* ==================== СЦЕНА 2: ИГРОВОЙ ПРОЦЕСС ==================== */
class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
    }

    init(data) {
        this.level = data.level || 1;
        this.scoreBananas = data.score || 0;
        this.scoreCoins = data.coins || 0;
        this.lives = data.lives || 3;
        this.totalBananasInLevel = 12 + (this.level * 4);
        this.collectedBananas = 0;
        this.isPaused = false;
    }

    create() {
        // Обновляем HUD
        document.getElementById('score-level').innerText = this.level;
        document.getElementById('score-lives').innerText = this.lives;
        document.getElementById('score-coins').innerText = this.scoreCoins;
        document.getElementById('score-bananas').innerText = '0';
        document.getElementById('total-bananas').innerText = this.totalBananasInLevel;
        document.getElementById('pause-menu').classList.add('hidden');

        // Создаем параллакс фон
        this.sky = this.add.tileSprite(400, 300, 800, 600, 'bg_sky').setScrollFactor(0);
        this.mountains = this.add.tileSprite(400, 300, 800, 600, 'bg_mountains').setScrollFactor(0.2);
        this.jungleBg = this.add.tileSprite(400, 300, 800, 600, 'bg_jungle').setScrollFactor(0.5);

        // Настройка мира
        const worldWidth = 2600 + (this.level * 900);
        this.physics.world.setBounds(0, 0, worldWidth, 600);
        this.cameras.main.setBounds(0, 0, worldWidth, 600);

        // Группы
        this.platforms = this.physics.add.staticGroup();
        this.movingPlatforms = this.physics.add.group({ allowGravity: false, immovable: true });
        this.bananas = this.physics.add.group({ allowGravity: false, immovable: true });
        this.coins = this.physics.add.group({ allowGravity: false, immovable: true });
        this.spikes = this.physics.add.staticGroup();

        // Генерация уровня
        this.generateLevelGeometry(worldWidth);

        // Анимации обезьянки
        if (!this.anims.exists('run')) {
            this.anims.create({
                key: 'run',
                frames: [
                    { key: 'monkey_run1' },
                    { key: 'monkey_run2' }
                ],
                frameRate: 12,
                repeat: -1
            });
        }
        if (!this.anims.exists('idle')) {
            this.anims.create({
                key: 'idle',
                frames: [{ key: 'monkey_idle' }],
                frameRate: 10
            });
        }
        if (!this.anims.exists('jump')) {
            this.anims.create({
                key: 'jump',
                frames: [{ key: 'monkey_jump' }],
                frameRate: 10
            });
        }

        // Главный герой
        this.player = this.physics.add.sprite(100, 400, 'monkey_idle');
        this.player.setBounce(0.04);
        this.player.setCollideWorldBounds(true);
        this.player.body.setSize(22, 26);

        // Камера следует за игроком
        this.cameras.main.startFollow(this.player, true, 0.08, 0.08);

        // Коллизии
        this.physics.add.collider(this.player, this.platforms);
        this.physics.add.collider(this.player, this.movingPlatforms, this.handleMovingPlatformCollision, null, this);
        this.physics.add.collider(this.movingPlatforms, this.platforms);

        this.physics.add.overlap(this.player, this.bananas, this.collectBanana, null, this);
        this.physics.add.overlap(this.player, this.coins, this.collectCoin, null, this);
        this.physics.add.overlap(this.player, this.spikes, this.hitTrap, null, this);

        // Управление с клавиатуры
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keyW = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.keyS = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        this.keyEsc = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

        this.keyEsc.on('down', () => this.togglePause());

        // Кнопка паузы в HUD
        document.getElementById('btn-pause').onclick = () => this.togglePause();
        document.getElementById('btn-resume').onclick = () => this.togglePause();
        document.getElementById('btn-restart').onclick = () => {
            document.getElementById('pause-menu').classList.add('hidden');
            document.getElementById('hud').classList.add('hidden');
            document.getElementById('mobile-controls').classList.add('hidden');
            this.scene.start('MenuScene');
        };

        // Мобильные кнопки
        this.setupTouchControls();
    }

    generateLevelGeometry(worldWidth) {
        // Основная земля с пропастями
        for (let x = 0; x < worldWidth; x += 128) {
            if ((x > 450 && x < 650) || (x > 1150 && x < 1350) || (x > 1850 && x < 2050) || (x > 2600 && x < 2800)) {
                continue; // Пропасть
            }
            this.platforms.create(x + 64, 568, 'platform');
        }

        // Генерация платформ, бананов, монет и ловушек
        const rng = new Phaser.Math.RandomDataGenerator([this.level + 'seed_jungle_v2']);
        let currentX = 280;

        while (currentX < worldWidth - 350) {
            const platformY = rng.integerInRange(280, 450);
            const platformWidthCount = rng.integerInRange(1, 3);
            
            for (let i = 0; i < platformWidthCount; i++) {
                this.platforms.create(currentX + (i * 128), platformY, 'platform');
            }

            // Спавн бананов
            if (rng.frac() > 0.25) {
                this.bananas.create(currentX + 32, platformY - 50, 'banana');
            }
            if (rng.frac() > 0.4) {
                this.bananas.create(currentX + 96, platformY - 50, 'banana');
            }
            // Спавн монеток
            if (rng.frac() > 0.5) {
                this.coins.create(currentX + 64, platformY - 90, 'coin');
            }

            // Движущаяся платформа
            if (rng.frac() > 0.65 && currentX < worldWidth - 600) {
                const movPlat = this.movingPlatforms.create(currentX + 180, platformY - 60, 'moving_platform');
                movPlat.body.velocity.x = rng.pick([-90, 90]);
                movPlat.setData('leftLimit', currentX + 80);
                movPlat.setData('rightLimit', currentX + 320);
            }

            // Ловушки (шипы)
            if (rng.frac() > 0.5) {
                this.spikes.create(currentX + 64, 540, 'spike');
            }

            currentX += rng.integerInRange(240, 400);
        }

        // Финиш / Древний храм (портал)
        this.temple = this.add.rectangle(worldWidth - 160, 470, 90, 160, 0x8D6E63);
        this.physics.add.existing(this.temple, true);
        
        this.templeText = this.add.text(worldWidth - 210, 370, '🏛 ХРАМ (ЗАКРЫТ)', { font: 'bold 16px Arial', fill: '#FF5252', stroke: '#000', strokeThickness: 3 });
        
        this.physics.add.overlap(this.player, this.temple, () => {
            if (this.collectedBananas >= this.totalBananasInLevel) {
                this.finishLevel();
            }
        }, null, this);
    }

    setupTouchControls() {
        const bindTouch = (id, actionDown, actionUp) => {
            const el = document.getElementById(id);
            if (!el) return;
            el.onpointerdown = (e) => { e.preventDefault(); actionDown(); };
            el.onpointerup = (e) => { e.preventDefault(); actionUp(); };
            el.onpointerout = (e) => { e.preventDefault(); actionUp(); };
        };

        this.touchLeft = false;
        this.touchRight = false;
        this.touchJump = false;

        bindTouch('btn-left', () => this.touchLeft = true, () => this.touchLeft = false);
        bindTouch('btn-right', () => this.touchRight = true, () => this.touchRight = false);
        bindTouch('btn-jump', () => this.touchJump = true, () => this.touchJump = false);
    }

    handleMovingPlatformCollision(player, platform) {
        if (player.body.touching.down && platform.body.touching.up) {
            player.x += platform.body.velocity.x * (1 / 60);
        }
    }

    togglePause() {
        this.isPaused = !this.isPaused;
        if (this.isPaused) {
            this.physics.pause();
            document.getElementById('pause-menu').classList.remove('hidden');
        } else {
            this.physics.resume();
            document.getElementById('pause-menu').classList.add('hidden');
        }
    }

    update(time, delta) {
        if (this.isPaused) return;

        const dt = delta / 1000;

        // Движущиеся платформы
        this.movingPlatforms.children.iterate((plat) => {
            if (!plat) return;
            plat.x += plat.body.velocity.x * dt;
            if (plat.x < plat.getData('leftLimit')) {
                plat.body.velocity.x = 90;
                plat.x = plat.getData('leftLimit');
            } else if (plat.x > plat.getData('rightLimit')) {
                plat.body.velocity.x = -90;
                plat.x = plat.getData('rightLimit');
            }
        });

        // Параллакс прокрутка
        this.sky.tilePositionX = this.cameras.main.scrollX * 0.1;
        this.mountains.tilePositionX = this.cameras.main.scrollX * 0.3;
        this.jungleBg.tilePositionX = this.cameras.main.scrollX * 0.6;

        // Управление игроком
        const isLeft = this.cursors.left.isDown || this.keyA.isDown || this.touchLeft;
        const isRight = this.cursors.right.isDown || this.keyD.isDown || this.touchRight;
        const isJump = this.cursors.up.isDown || this.keyW.isDown || this.cursors.space.isDown || this.touchJump;

        const speed = 250;

        if (isLeft) {
            this.player.setVelocityX(-speed);
            this.player.setFlipX(true);
            if (this.player.body.touching.down) {
                this.player.anims.play('run', true);
            }
        } else if (isRight) {
            this.player.setVelocityX(speed);
            this.player.setFlipX(false);
            if (this.player.body.touching.down) {
                this.player.anims.play('run', true);
            }
        } else {
            this.player.setVelocityX(0);
            if (this.player.body.touching.down) {
                this.player.anims.play('idle', true);
            }
        }

        if (isJump && this.player.body.touching.down) {
            this.player.setVelocityY(-500);
            this.player.anims.play('jump', true);
        }

        if (!this.player.body.touching.down) {
            this.player.anims.play('jump', true);
        }

        // Проверка бананов для открытия храма
        if (this.collectedBananas >= this.totalBananasInLevel) {
            this.templeText.setText('🏛 ХРАМ ОТКРЫТ!');
            this.templeText.setStyle({ fill: '#FFD700' });
        }

        // Падение в пропасть
        if (this.player.y > 620) {
            this.loseLife();
        }
    }

    collectBanana(player, banana) {
        banana.destroy();
        this.collectedBananas++;
        this.scoreBananas++;
        document.getElementById('score-bananas').innerText = this.collectedBananas;
    }

    collectCoin(player, coin) {
        coin.destroy();
        this.scoreCoins += 15;
        document.getElementById('score-coins').innerText = this.scoreCoins;
    }

    hitTrap(player, trap) {
        this.loseLife();
    }

    loseLife() {
        this.lives--;
        document.getElementById('score-lives').innerText = this.lives;
        
        if (this.lives <= 0) {
            document.getElementById('hud').classList.add('hidden');
            document.getElementById('mobile-controls').classList.add('hidden');
            this.scene.start('GameOverScene', { score: this.scoreCoins });
        } else {
            this.player.setPosition(100, 300);
            this.player.setVelocity(0, 0);
        }
    }

    finishLevel() {
        document.getElementById('hud').classList.add('hidden');
        document.getElementById('mobile-controls').classList.add('hidden');

        if (this.level < 3) {
            this.scene.start('GameScene', {
                level: this.level + 1,
                score: this.scoreBananas,
                coins: this.scoreCoins,
                lives: this.lives
            });
        } else {
            this.scene.start('VictoryScene', { score: this.scoreCoins, bananas: this.scoreBananas });
        }
    }
}

/* ==================== СЦЕНА 3: ПОБЕДА ==================== */
class VictoryScene extends Phaser.Scene {
    constructor() {
        super('VictoryScene');
    }

    init(data) {
        this.finalScore = data.score || 0;
        this.finalBananas = data.bananas || 0;
    }

    create() {
        this.add.tileSprite(400, 300, 800, 600, 'bg_sky');

        this.add.text(400, 130, '🏆 ПОБЕДА В ДЖУНГЛЯХ! 🏆', {
            font: 'bold 44px Arial',
            fill: '#FFD700',
            stroke: '#051d0d',
            strokeThickness: 6
        }).setOrigin(0.5);

        this.add.text(400, 230, `Вы успешно исследовали древние храмы и спасли всех обезьянок!\n\n🍌 Собрано бананов: ${this.finalBananas}\n🪙 Заработано монет: ${this.finalScore}`, {
            font: '22px Arial',
            fill: '#FFF',
            align: 'center',
            stroke: '#051d0d',
            strokeThickness: 3
        }).setOrigin(0.5);

        const restartBtn = this.add.rectangle(400, 400, 280, 65, 0x4CAF50, 1)
            .setInteractive()
            .setStrokeStyle(3, 0xFFFFFF);

        this.add.text(400, 400, 'ИГРАТЬ СНОВА', {
            font: 'bold 24px Arial',
            fill: '#FFF'
        }).setOrigin(0.5);

        restartBtn.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });
    }
}

/* ==================== СЦЕНА 4: КОНЕЦ ИГРЫ ==================== */
class GameOverScene extends Phaser.Scene {
    constructor() {
        super('GameOverScene');
    }

    init(data) {
        this.finalScore = data.score || 0;
    }

    create() {
        this.add.rectangle(400, 300, 800, 600, 0x050e08, 0.85);

        this.add.text(400, 180, '💀 ИГРА ОКОНЧЕНА 💀', {
            font: 'bold 44px Arial',
            fill: '#FF5252',
            stroke: '#000',
            strokeThickness: 6
        }).setOrigin(0.5);

        this.add.text(400, 260, `Обезьянка устала в тропиках.\nСобрано монет: ${this.finalScore}`, {
            font: '22px Arial',
            fill: '#E0F2F1',
            align: 'center'
        }).setOrigin(0.5);

        const retryBtn = this.add.rectangle(400, 380, 260, 65, 0xE53935, 1)
            .setInteractive()
            .setStrokeStyle(3, 0xFFFFFF);

        this.add.text(400, 380, 'ПОВТОРИТЬ', {
            font: 'bold 24px Arial',
            fill: '#FFF'
        }).setOrigin(0.5);

        retryBtn.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });
    }
}

/* ==================== КОНФИГУРАЦИЯ И ЗАПУСК ==================== */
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
            gravity: { y: 1200 },
            debug: false
        }
    },
    scene: [MenuScene, GameScene, VictoryScene, GameOverScene]
};

window.addEventListener('load', () => {
    window.game = new Phaser.Game(config);
});