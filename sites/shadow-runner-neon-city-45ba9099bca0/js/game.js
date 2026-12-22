/* ==========================================================================
   SHADOW RUNNER: NEON CITY — PHASER 3 GAME ENGINE
   ================ ========================================================== */

const STORAGE_KEY = 'shadow_runner_neon_city_save';

// Game State Management
let gameState = {
    highScore: 0,
    totalCoins: 0,
    currentLevel: 1,
    soundEnabled: true,
    fxEnabled: true,
    touchEnabled: true
};

// Load Save
try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        const parsed = JSON.parse(saved);
        gameState = { ...gameState, ...parsed };
    }
} catch (e) {
    console.warn('LocalStorage unavailable', e);
}

function saveGame() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    } catch (e) {}
}

// UI Controller
class UIController {
    constructor() {
        this.screens = {
            main: document.getElementById('main-menu'),
            levels: document.getElementById('levels-screen'),
            settings: document.getElementById('settings-screen'),
            hud: document.getElementById('hud'),
            pause: document.getElementById('pause-screen'),
            gameover: document.getElementById('gameover-screen'),
            victory: document.getElementById('victory-screen')
        };

        this.initListeners();
    }

    showScreen(name) {
        Object.keys(this.screens).forEach(key => {
            if (this.screens[key]) {
                if (key === name) {
                    this.screens[key].classList.add('active');
                } else {
                    this.screens[key].classList.remove('active');
                }
            }
        });
    }

    initListeners() {
        document.getElementById('btn-play').addEventListener('click', () => {
            this.showScreen('hud');
            startGame(gameState.currentLevel);
        });

        document.getElementById('btn-levels').addEventListener('click', () => {
            this.showScreen('levels');
        });

        document.getElementById('btn-settings').addEventListener('click', () => {
            this.showScreen('settings');
        });

        document.getElementById('btn-back-levels').addEventListener('click', () => {
            this.showScreen('main');
        });

        document.getElementById('btn-back-settings').addEventListener('click', () => {
            this.showScreen('main');
        });

        document.querySelectorAll('.level-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const lvl = parseInt(e.currentTarget.getAttribute('data-level'));
                gameState.currentLevel = lvl;
                saveGame();
                this.showScreen('hud');
                startGame(lvl);
            });
        });

        document.getElementById('toggle-audio').addEventListener('click', (e) => {
            gameState.soundEnabled = !gameState.soundEnabled;
            e.target.textContent = gameState.soundEnabled ? 'ВКЛ' : 'ВЫКЛ';
            e.target.classList.toggle('active', gameState.soundEnabled);
            saveGame();
        });

        document.getElementById('toggle-fx').addEventListener('click', (e) => {
            gameState.fxEnabled = !gameState.fxEnabled;
            e.target.textContent = gameState.fxEnabled ? 'ВКЛ' : 'ВЫКЛ';
            e.target.classList.toggle('active', gameState.fxEnabled);
            saveGame();
        });

        document.getElementById('toggle-touch').addEventListener('click', (e) => {
            gameState.touchEnabled = !gameState.touchEnabled;
            e.target.textContent = gameState.touchEnabled ? 'АВТО' : 'ВСЕГДА';
            e.target.classList.toggle('active', gameState.touchEnabled);
            document.getElementById('mobile-controls').style.display = gameState.touchEnabled ? '' : 'flex';
            saveGame();
        });

        document.getElementById('btn-pause').addEventListener('click', () => {
            pauseGame();
        });

        document.getElementById('btn-resume').addEventListener('click', () => {
            resumeGame();
        });

        document.getElementById('btn-restart').addEventListener('click', () => {
            resumeGame();
            startGame(gameState.currentLevel);
        });

        document.getElementById('btn-quit').addEventListener('click', () => {
            resumeGame();
            quitToMenu();
        });

        document.getElementById('btn-retry').addEventListener('click', () => {
            this.showScreen('hud');
            startGame(gameState.currentLevel);
        });

        document.getElementById('btn-gameover-quit').addEventListener('click', () => {
            quitToMenu();
        });

        document.getElementById('btn-next-level').addEventListener('click', () => {
            if (gameState.currentLevel < 3) {
                gameState.currentLevel++;
                saveGame();
                this.showScreen('hud');
                startGame(gameState.currentLevel);
            } else {
                quitToMenu();
            }
        });

        document.getElementById('btn-victory-quit').addEventListener('click', () => {
            quitToMenu();
        });
    }

    updateHUD(data) {
        const hearts = '❤️'.repeat(Math.max(0, data.health));
        document.getElementById('hud-hearts').textContent = hearts;
        document.getElementById('hud-score').textContent = String(data.score).padStart(6, '0');
        document.getElementById('hud-coins').textContent = `💎 ${data.coins}`;
        document.getElementById('hud-combo').textContent = `КОМБО x${data.combo}`;
        const pct = Math.min(100, (data.distance / data.levelGoal) * 100);
        document.getElementById('progress-fill').style.width = `${pct}%`;
    }

    showGameOver(score, coins) {
        document.getElementById('go-score').textContent = score;
        document.getElementById('go-coins').textContent = coins;
        this.showScreen('gameover');
    }

    showVictory(score, coins) {
        document.getElementById('vic-score').textContent = score;
        document.getElementById('vic-coins').textContent = coins;
        this.showScreen('victory');
    }
}

const ui = new UIController();

// Phaser 3 Game Scene
class NeonRunnerScene extends Phaser.Scene {
    constructor() {
        super('NeonRunnerScene');
    }

    init(data) {
        this.level = data.level || 1;
        this.score = 0;
        this.coins = 0;
        this.health = 3;
        this.combo = 1;
        this.comboTimer = 0;
        this.distance = 0;
        this.levelGoal = 3000 + (this.level * 1500);
        this.isGameOver = false;
        this.isPaused = false;
        this.gameStarted = false;

        this.speed = 6 + (this.level * 1.5);
        this.dashTimer = 0;
        this.isDashing = false;
        this.isSliding = false;
        this.slideTimer = 0;
    }

    preload() {
        // Generate procedural graphical textures & assets to ensure zero missing asset errors
        const graphics = this.add.graphics();

        // Player Runner Sprite Sheet (Procedural Canvas rendering with frame animation variants for fluid indie look)
        const rt = this.make.renderTexture({ width: 64, height: 64 }, false);
        graphics.clear();
        // Body frame 1 (run pose 1)
        graphics.fillStyle(0x00d4ff, 1);
        graphics.fillRoundedRect(16, 16, 32, 40, 8);
        graphics.fillStyle(0xff007f, 1);
        graphics.fillRect(24, 20, 20, 8);
        graphics.fillStyle(0xffffff, 1);
        graphics.fillCircle(32, 36, 6);
        rt.draw(graphics, 0, 0);
        rt.saveTexture('player_run_0');

        // Body frame 2 (run pose 2 - leg lean)
        graphics.clear();
        graphics.fillStyle(0x00d4ff, 1);
        graphics.fillRoundedRect(18, 14, 32, 42, 8);
        graphics.fillStyle(0xff007f, 1);
        graphics.fillRect(26, 18, 20, 8);
        graphics.fillStyle(0xffffff, 1);
        graphics.fillCircle(34, 34, 6);
        rt.clear();
        rt.draw(graphics, 0, 0);
        rt.saveTexture('player_run_1');

        // Jump pose texture
        graphics.clear();
        graphics.fillStyle(0x00d4ff, 1);
        graphics.fillRoundedRect(14, 20, 36, 32, 10);
        graphics.fillStyle(0xff007f, 1);
        graphics.fillRect(22, 22, 22, 8);
        graphics.fillStyle(0xffffff, 1);
        graphics.fillCircle(32, 32, 6);
        rt.clear();
        rt.draw(graphics, 0, 0);
        rt.saveTexture('player_jump');

        // Slide pose texture
        graphics.clear();
        graphics.fillStyle(0x00d4ff, 1);
        graphics.fillRoundedRect(12, 32, 44, 24, 6);
        graphics.fillStyle(0xff007f, 1);
        graphics.fillRect(28, 34, 20, 6);
        rt.clear();
        rt.draw(graphics, 0, 0);
        rt.saveTexture('player_slide');

        // Enemy Drone
        graphics.clear();
        graphics.fillStyle(0xff0055, 1);
        graphics.fillTriangle(32, 10, 10, 50, 54, 50);
        graphics.fillStyle(0x00ffff, 1);
        graphics.fillCircle(32, 35, 6);
        rt.clear();
        rt.draw(graphics, 0, 0);
        rt.saveTexture('enemy');

        // Obstacle barrier
        graphics.clear();
        graphics.fillStyle(0x3d4f7c, 1);
        graphics.fillRect(8, 16, 48, 48);
        graphics.fillStyle(0xff007f, 1);
        graphics.fillRect(12, 20, 40, 8);
        rt.clear();
        rt.draw(graphics, 0, 0);
        rt.saveTexture('obstacle');

        // Coin
        graphics.clear();
        graphics.fillStyle(0xffd700, 1);
        graphics.fillCircle(32, 32, 16);
        graphics.fillStyle(0xffffff, 1);
        graphics.fillCircle(32, 32, 8);
        rt.clear();
        rt.draw(graphics, 0, 0);
        rt.saveTexture('coin');

        // Background Parallax Layers
        this.createParallaxTextures();
    }

    createParallaxTextures() {
        const g = this.add.graphics();

        // Sky & Buildings Level 1, 2, 3 themes
        const themeColors = [
            { sky: 0x080d1a, b1: 0x111b30, b2: 0x1c2b4d, neon: 0x00d4ff },
            { sky: 0x12081a, b1: 0x221133, b2: 0x3b1c54, neon: 0xff007f },
            { sky: 0x051a14, b1: 0x0a3328, b2: 0x115944, neon: 0x00ff88 }
        ];
        this.theme = themeColors[this.level - 1];

        // Sky gradient texture
        g.fillGradientStyle(this.theme.sky, this.theme.sky, 0x020308, 0x020308, 1);
        g.fillRect(0, 0, 800, 600);
        g.generateTexture('sky_bg', 800, 600);
        g.clear();

        // Distant city buildings
        g.fillStyle(this.theme.b1, 1);
        g.fillRect(0, 0, 400, 400);
        for (let i = 0; i < 10; i++) {
            g.fillStyle(Math.random() > 0.5 ? this.theme.neon : 0x2a3d66, 0.7);
            g.fillRect(i * 40 + 5, 50 + Math.random() * 150, 15, 300);
        }
        g.generateTexture('city_far', 400, 400);
        g.clear();

        // Midground buildings with glowing windows
        g.fillStyle(this.theme.b2, 1);
        g.fillRect(0, 0, 600, 450);
        for (let i = 0; i < 12; i++) {
            g.fillStyle(0xffffff, 0.4);
            g.fillRect(i * 50 + 10, 80 + Math.random() * 100, 8, 12);
            g.fillRect(i * 50 + 24, 80 + Math.random() * 100, 8, 12);
        }
        g.generateTexture('city_mid', 600, 450);
        g.clear();

        g.destroy();
    }

    create() {
        const { width, height } = this.scale;

        // Parallax Backgrounds
        this.add.image(width / 2, height / 2, 'sky_bg').setScrollFactor(0);
        this.bgFar = this.add.tileSprite(width / 2, height / 2 + 50, 800, 400, 'city_far').setScrollFactor(0);
        this.bgMid = this.add.tileSprite(width / 2, height / 2 + 100, 800, 450, 'city_mid').setScrollFactor(0);

        // Rain particle effect
        this.rainParticles = this.add.particles(0, 0, 'coin', {
            x: { min: 0, max: width },
            y: -50,
            speedY: { min: 800, max: 1200 },
            speedX: { min: -100, max: -50 },
            scale: { start: 0.15, end: 0.05 },
            alpha: { start: 0.6, end: 0.2 },
            quantity: 3,
            frequency: 20
        });

        // Physics world setup
        this.physics.world.gravity.y = 1800;

        // Ground / Platforms
        this.platforms = this.physics.add.staticGroup();
        for (let i = 0; i < 20; i++) {
            const groundTile = this.add.rectangle(i * 800, 520, 800, 160, this.theme.b2);
            this.physics.add.existing(groundTile, true);
            this.platforms.add(groundTile);
        }

        // Floating platforms & interactive objects groups
        this.obstaclesGroup = this.physics.add.group();
        this.coinsGroup = this.physics.add.group();
        this.enemiesGroup = this.physics.add.group();

        // Player setup with procedural 2D entity movement animation state
        this.player = this.physics.add.sprite(150, 350, 'player_run_0');
        this.player.setCollideWorldBounds(true);
        this.player.setBounce(0);
        this.player.body.setSize(32, 48);

        // Animation timer for running cycle
        this.animTimer = 0;
        this.animFrameIndex = 0;

        // Collisions
        this.physics.add.collider(this.player, this.platforms);
        this.physics.add.overlap(this.player, this.coinsGroup, this.collectCoin, null, this);
        this.physics.add.overlap(this.player, this.obstaclesGroup, this.hitObstacle, null, this);
        this.physics.add.overlap(this.player, this.enemiesGroup, this.hitEnemy, null, this);

        // Controls setup
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keyW = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.keyS = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        this.keySpace = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        this.keyShift = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);

        // Mobile touch hooks
        document.getElementById('touch-jump').onpointerdown = () => this.jumpAction();
        document.getElementById('touch-slide').onpointerdown = () => this.slideAction();
        document.getElementById('touch-dash').onpointerdown = () => this.dashAction();

        // Spawner timer
        this.time.addEvent({
            delay: 1800 - (this.level * 200),
            callback: this.spawnLevelObjects,
            callbackScope: this,
            loop: true
        });

        this.gameStarted = true;
    }

    jumpAction() {
        if (!this.gameStarted || this.isPaused || this.isGameOver) return;
        if (this.player.body.touching.down) {
            this.player.setVelocityY(-650);
            this.canDoubleJump = true;
            this.player.setTexture('player_jump');
        } else if (this.canDoubleJump) {
            this.player.setVelocityY(-550);
            this.canDoubleJump = false;
            this.player.setTexture('player_jump');
            this.spawnSparkEffect(this.player.x, this.player.y);
        }
    }

    slideAction() {
        if (!this.gameStarted || this.isPaused || this.isGameOver) return;
        if (!this.isSliding && this.player.body.touching.down) {
            this.isSliding = true;
            this.slideTimer = 400;
            this.player.body.setSize(32, 24);
            this.player.setDisplaySize(32, 24);
            this.player.setTexture('player_slide');
        }
    }

    dashAction() {
        if (!this.gameStarted || this.isPaused || this.isGameOver) return;
        if (this.dashTimer <= 0) {
            this.isDashing = true;
            this.dashTimer = 1200;
            this.player.setVelocityX(this.speed * 80);
            this.player.setTexture('player_jump');
            this.spawnSparkEffect(this.player.x, this.player.y);
        }
    }

    spawnSparkEffect(x, y) {
        if (!gameState.fxEnabled) return;
        const spark = this.add.circle(x, y, 12, 0x00d4ff, 1);
        this.tweens.add({
            targets: spark,
            scale: 2.5,
            alpha: 0,
            duration: 300,
            onComplete: () => spark.destroy()
        });
    }

    spawnLevelObjects() {
        if (this.isPaused || this.isGameOver) return;

        const spawnX = this.player.x + 900;
        const typeRoll = Math.random();

        if (typeRoll < 0.4) {
            // Obstacle
            const obs = this.obstaclesGroup.create(spawnX, 440, 'obstacle');
            obs.setImmovable(true);
            obs.body.allowGravity = false;
            obs.setVelocityX(-this.speed * 60);
        } else if (typeRoll < 0.7) {
            // Coins arch
            for (let i = 0; i < 4; i++) {
                const coin = this.coinsGroup.create(spawnX + (i * 35), 350 - (i * 20), 'coin');
                coin.body.allowGravity = false;
                coin.setVelocityX(-this.speed * 60);
            }
        } else {
            // Enemy drone with hovering sine movement
            const enemy = this.enemiesGroup.create(spawnX, 300, 'enemy');
            enemy.body.allowGravity = false;
            enemy.setVelocityX(-this.speed * 75);
            enemy.baseY = 300;
            enemy.sineOffset = Math.random() * 10;
        }
    }

    collectCoin(player, coin) {
        coin.destroy();
        this.coins += 1;
        this.score += 150 * this.combo;
        this.combo = Math.min(8, this.combo + 1);
        this.comboTimer = 3000;
    }

    hitObstacle(player, obstacle) {
        obstacle.destroy();
        this.takeDamage();
    }

    hitEnemy(player, enemy) {
        if (this.isDashing) {
            enemy.destroy();
            this.score += 500;
            this.spawnSparkEffect(player.x, player.y);
        } else {
            enemy.destroy();
            this.takeDamage();
        }
    }

    takeDamage() {
        if (this.invulnerable) return;
        this.health--;
        this.combo = 1;
        this.invulnerable = true;

        // Flash effect
        this.tweens.add({
            targets: this.player,
            alpha: 0.2,
            duration: 100,
            yoyo: true,
            repeat: 5,
            onComplete: () => {
                this.player.alpha = 1;
                this.invulnerable = false;
            }
        });

        if (this.health <= 0) {
            this.triggerGameOver();
        }
    }

    triggerGameOver() {
        this.isGameOver = true;
        this.physics.pause();
        gameState.totalCoins += this.coins;
        if (this.score > gameState.highScore) gameState.highScore = this.score;
        saveGame();
        ui.showGameOver(this.score, this.coins);
    }

    triggerVictory() {
        this.isGameOver = true;
        this.physics.pause();
        gameState.totalCoins += this.coins;
        if (this.score > gameState.highScore) gameState.highScore = this.score;
        saveGame();
        ui.showVictory(this.score, this.coins);
    }

    update(time, delta) {
        if (this.isPaused || !this.gameStarted || this.isGameOver) return;

        // Distance & score progression
        this.distance += this.speed;
        this.score += 1;

        // Check level win condition
        if (this.distance >= this.levelGoal) {
            this.triggerVictory();
            return;
        }

        // 2D Entity procedural animation updates for enemies & runner
        this.enemiesGroup.children.iterate((enemy) => {
            if (enemy) {
                enemy.sineOffset += delta * 0.005;
                enemy.y = enemy.baseY + Math.sin(enemy.sineOffset) * 25;
            }
        });

        // Runner animation frames update when on ground and not sliding/dashing
        if (this.player.body.touching.down && !this.isSliding && !this.isDashing) {
            this.animTimer += delta;
            if (this.animTimer > 120) {
                this.animTimer = 0;
                this.animFrameIndex = 1 - this.animFrameIndex;
                this.player.setTexture(`player_run_${this.animFrameIndex}`);
            }
        } else if (!this.player.body.touching.down && !this.isSliding) {
            this.player.setTexture('player_jump');
        }

        // Combo decay
        if (this.comboTimer > 0) {
            this.comboTimer -= delta;
            if (this.comboTimer <= 0) {
                this.combo = 1;
            }
        }

        // Dash timer decay
        if (this.dashTimer > 0) {
            this.dashTimer -= delta;
            if (this.dashTimer <= 0 && this.isDashing) {
                this.isDashing = false;
            }
        }

        // Slide timer decay
        if (this.isSliding) {
            this.slideTimer -= delta;
            if (this.slideTimer <= 0) {
                this.isSliding = false;
                this.player.body.setSize(32, 48);
                this.player.setDisplaySize(32, 48);
            }
        }

        // Auto-run forward speed maintenance
        if (!this.isDashing) {
            this.player.setVelocityX(this.speed * 45);
        }

        // Camera follows player smoothly
        this.cameras.main.scrollX = this.player.x - 200;

        // Parallax scrolling
        this.bgFar.tilePositionX = this.cameras.main.scrollX * 0.3;
        this.bgMid.tilePositionX = this.cameras.main.scrollX * 0.6;

        // Keyboard input bindings
        if (Phaser.Input.Keyboard.JustDown(this.cursors.up) || Phaser.Input.Keyboard.JustDown(this.keyW) || Phaser.Input.Keyboard.JustDown(this.keySpace)) {
            this.jumpAction();
        }
        if (Phaser.Input.Keyboard.JustDown(this.cursors.down) || Phaser.Input.Keyboard.JustDown(this.keyS)) {
            this.slideAction();
        }
        if (Phaser.Input.Keyboard.JustDown(this.cursors.shift) || Phaser.Input.Keyboard.JustDown(this.keyD)) {
            this.dashAction();
        }

        // Update HTML HUD
        ui.updateHUD({
            health: this.health,
            score: this.score,
            coins: this.coins,
            combo: this.combo,
            distance: this.distance,
            levelGoal: this.levelGoal
        });
    }
}

// Phaser Game Initialization
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game-container',
    backgroundColor: '#05050a',
    pixelArt: true,
    scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 1800 },
            debug: false
        }
    },
    scene: [NeonRunnerScene]
};

let phaserGame = null;

function startGame(level) {
    if (phaserGame) {
        phaserGame.destroy(true);
    }
    phaserGame = new Phaser.Game(config);
    phaserGame.scene.start('NeonRunnerScene', { level: level });
}

function pauseGame() {
    if (phaserGame && phaserGame.scene.getScene('NeonRunnerScene')) {
        const scene = phaserGame.scene.getScene('NeonRunnerScene');
        scene.isPaused = true;
        scene.physics.pause();
        ui.showScreen('pause');
    }
}

function resumeGame() {
    if (phaserGame && phaserGame.scene.getScene('NeonRunnerScene')) {
        const scene = phaserGame.scene.getScene('NeonRunnerScene');
        scene.isPaused = false;
        scene.physics.resume();
        ui.showScreen('hud');
    }
}

function quitToMenu() {
    if (phaserGame) {
        phaserGame.destroy(true);
        phaserGame = null;
    }
    ui.showScreen('main');
}
