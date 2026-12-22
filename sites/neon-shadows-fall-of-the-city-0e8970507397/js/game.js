/* ========================================== */
/* NEON SHADOWS: FALL OF THE CITY - PHASER 3 ENGINE */
/* ========================================== */

const CONFIG = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    parent: 'game-container',
    backgroundColor: '#03050c',
    pixelArt: false,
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
    scene: [BootScene, MenuScene, GameScene]
};

let game;
let gameStateData = {
    highScore: 0,
    savedLevel: 1,
    savedScore: 0,
    savedHealth: 100,
    hasSave: false
};

window.addEventListener('load', () => {
    game = new Phaser.Game(CONFIG);
    initUIEvents();
});

/* ------------------------------------------ */
/* BOOT SCENE: Procedural Asset Generation    */
/* ------------------------------------------ */
class BootScene extends Phaser.Scene {
    constructor() {
        super('BootScene');
    }

    preload() {
        // Create high-detail procedural vector textures for game entities & environment
    }

    create() {
        this.generateTextures();
        this.scene.start('MenuScene');
    }

    generateTextures() {
        const graphics = this.add.graphics();

        const drawHeroPose = (pose, frameIndex = 0) => {
            graphics.clear();
            graphics.fillStyle(0x00d4ff, 1);
            if (pose === 'run') {
                graphics.fillRect(10 + frameIndex * 4, 15, 24, 45);
                graphics.fillStyle(0xff0080, 1);
                graphics.fillRect(24, 18, 10, 4);
                graphics.lineStyle(3, 0x00ffff);
                graphics.lineBetween(34, 30, 50, 45);
            } else if (pose === 'jump') {
                graphics.fillRect(12, 10, 24, 48);
                graphics.fillStyle(0xff0080, 1);
                graphics.fillRect(24, 13, 10, 4);
                graphics.lineStyle(3, 0x00ffff);
                graphics.lineBetween(36, 20, 52, 10);
            } else if (pose === 'attack') {
                graphics.fillRect(12, 15, 26, 45);
                graphics.fillStyle(0xff0080, 1);
                graphics.fillRect(26, 18, 10, 4);
                graphics.lineStyle(4, 0xff0055, 0.8);
                graphics.strokeCircle(38, 35, 20);
            } else {
                graphics.fillRect(12, 15, 24, 45);
                graphics.fillStyle(0xff0080, 1);
                graphics.fillRect(24, 18, 10, 4);
                graphics.fillStyle(0x00ffff, 1);
                graphics.fillCircle(24, 35, 4);
            }
        };

        drawHeroPose('idle');
        graphics.generateTexture('hero_idle', 64, 64);
        
        for (let i = 0; i < 4; i++) {
            drawHeroPose('run', i);
            graphics.generateTexture(`hero_run_${i}`, 64, 64);
        }

        drawHeroPose('jump');
        graphics.generateTexture('hero_jump', 64, 64);

        drawHeroPose('attack');
        graphics.generateTexture('hero_attack', 64, 64);

        graphics.clear();
        graphics.fillStyle(0xff0055, 1);
        graphics.fillRect(14, 15, 26, 45);
        graphics.fillStyle(0xfacc15, 1);
        graphics.fillRect(16, 20, 8, 4);
        graphics.generateTexture('enemy_thug', 64, 64);

        graphics.clear();
        graphics.fillStyle(0x94a3b8, 1);
        graphics.fillCircle(24, 24, 16);
        graphics.fillStyle(0xff0000, 1);
        graphics.fillCircle(24, 24, 6);
        graphics.generateTexture('enemy_drone', 48, 48);

        graphics.clear();
        graphics.fillStyle(0x7c3aed, 1);
        graphics.fillRect(16, 10, 64, 90);
        graphics.fillStyle(0x00ffff, 1);
        graphics.fillRect(30, 25, 36, 10);
        graphics.lineStyle(4, 0xff0055);
        graphics.strokeRect(16, 10, 64, 90);
        graphics.generateTexture('boss_sprite', 96, 110);

        graphics.clear();
        graphics.fillStyle(0x00d4ff, 1);
        graphics.fillCircle(16, 16, 12);
        graphics.fillStyle(0xffffff, 1);
        graphics.fillRect(14, 8, 4, 16);
        graphics.generateTexture('item_energy', 32, 32);

        graphics.clear();
        graphics.fillStyle(0xff0055, 1);
        graphics.fillRect(6, 12, 20, 8);
        graphics.fillRect(12, 6, 8, 20);
        graphics.generateTexture('item_health', 32, 32);

        graphics.clear();
        graphics.fillStyle(0x00ffff, 1);
        graphics.fillRect(0, 0, 16, 6);
        graphics.generateTexture('projectile', 16, 6);

        graphics.clear();
        graphics.fillStyle(0xff0055, 1);
        graphics.fillCircle(16, 16, 16);
        graphics.generateTexture('boss_proj', 32, 32);

        graphics.clear();
        graphics.fillStyle(0x1e293b, 1);
        graphics.fillRect(0, 0, 64, 32);
        graphics.lineStyle(2, 0x00d4ff, 0.8);
        graphics.lineBetween(0, 2, 64, 2);
        graphics.generateTexture('tile_platform', 64, 32);

        graphics.clear();
        graphics.fillStyle(0x334155, 1);
        graphics.fillRect(0, 0, 128, 24);
        graphics.lineStyle(2, 0xff0080, 1);
        graphics.lineBetween(0, 2, 128, 2);
        graphics.generateTexture('tile_moving', 128, 24);

        graphics.clear();
        graphics.fillStyle(0x00ffff, 1);
        graphics.fillCircle(4, 4, 4);
        graphics.generateTexture('particle', 8, 8);

        graphics.destroy();
    }
}

/* ------------------------------------------ */
/* MENU SCENE                                 */
/* ------------------------------------------ */
class MenuScene extends Phaser.Scene {
    constructor() {
        super('MenuScene');
    }

    create() {
        updateUIState('menu');
    }
}

/* ------------------------------------------ */
/* GAME SCENE: Cinematic Action-Platformer    */
/* ------------------------------------------ */
class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
    }

    init(data) {
        this.currentLevel = data.level || 1;
        this.score = data.score || 0;
        this.playerHealth = data.health || 100;
        this.playerEnergy = 100;
    }

    create() {
        this.isPaused = false;
        this.isGameOver = false;
        this.isVictory = false;
        this.checkpoints = [];
        this.lastCheckpoint = { x: 100, y: 500 };

        this.setupEnvironment();

        this.keys = this.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            upArrow: Phaser.Input.Keyboard.KeyCodes.UP,
            space: Phaser.Input.Keyboard.KeyCodes.SPACE,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            leftArrow: Phaser.Input.Keyboard.KeyCodes.LEFT,
            right: Phaser.Input.Keyboard.KeyCodes.D,
            rightArrow: Phaser.Input.Keyboard.KeyCodes.RIGHT,
            dash: Phaser.Input.Keyboard.KeyCodes.SHIFT,
            attack: Phaser.Input.Keyboard.KeyCodes.J,
            shoot: Phaser.Input.Keyboard.KeyCodes.K
        });

        this.setupPlayer();
        this.setupEnemiesAndItems();

        this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
        this.cameras.main.setBounds(0, 0, 4000, 1200);

        updateHUD(this.playerHealth, this.playerEnergy, this.score, this.currentLevel);
        updateUIState('playing');

        this.setupWeatherAndParticles();
    }

    setupEnvironment() {
        let skyColors = [0x03050c, 0x05030f, 0x0f0308];
        this.cameras.main.setBackgroundColor(skyColors[this.currentLevel - 1]);

        this.platforms = this.physics.add.staticGroup();
        this.movingPlatforms = this.physics.add.group({ allowGravity: false, immovable: true });

        if (this.currentLevel === 1) {
            for (let x = 0; x < 4000; x += 128) {
                this.platforms.create(x + 64, 1150, 'tile_platform').setScale(2, 2).refreshBody();
            }
            const roofPositions = [
                { x: 400, y: 950, w: 4 }, { x: 700, y: 800, w: 5 }, { x: 1100, y: 650, w: 6 },
                { x: 1600, y: 900, w: 5 }, { x: 2000, y: 750, w: 6 }, { x: 2500, y: 600, w: 7 },
                { x: 3100, y: 800, w: 6 }, { x: 3600, y: 650, w: 5 }
            ];
            roofPositions.forEach(r => {
                for (let i = 0; i < r.w; i++) {
                    this.platforms.create(r.x + (i * 64), r.y, 'tile_platform');
                }
            });

            let mp1 = this.movingPlatforms.create(1400, 750, 'tile_moving');
            mp1.setCollideWorldBounds(false);
            mp1.body.velocity.x = 150;
            mp1.minX = 1300; mp1.maxX = 1800;

            let mp2 = this.movingPlatforms.create(2800, 650, 'tile_moving');
            mp2.setCollideWorldBounds(false);
            mp2.body.velocity.y = 100;
            mp2.minY = 500; mp2.maxY = 900;

        } else if (this.currentLevel === 2) {
            for (let x = 0; x < 4000; x += 128) {
                this.platforms.create(x + 64, 1150, 'tile_platform').setScale(2, 2).refreshBody();
            }
            const labPlatforms = [
                { x: 300, y: 980, w: 4 }, { x: 700, y: 850, w: 5 }, { x: 1200, y: 700, w: 6 },
                { x: 1700, y: 850, w: 4 }, { x: 2100, y: 650, w: 5 }, { x: 2700, y: 800, w: 6 },
                { x: 3300, y: 600, w: 6 }
            ];
            labPlatforms.forEach(r => {
                for (let i = 0; i < r.w; i++) {
                    this.platforms.create(r.x + (i * 64), r.y, 'tile_platform');
                }
            });

            let mp1 = this.movingPlatforms.create(1000, 800, 'tile_moving');
            mp1.body.velocity.x = -180;
            mp1.minX = 800; mp1.maxX = 1500;

        } else {
            for (let x = 0; x < 4000; x += 128) {
                this.platforms.create(x + 64, 1150, 'tile_platform').setScale(2, 2).refreshBody();
            }
            const bossPlatforms = [
                { x: 500, y: 950, w: 5 }, { x: 1100, y: 800, w: 6 },
                { x: 1800, y: 650, w: 8 }, { x: 2800, y: 800, w: 6 }
            ];
            bossPlatforms.forEach(r => {
                for (let i = 0; i < r.w; i++) {
                    this.platforms.create(r.x + (i * 64), r.y, 'tile_platform');
                }
            });
        }
    }

    setupPlayer() {
        this.player = this.physics.add.sprite(150, 900, 'hero_idle');
        this.player.setBounce(0.05);
        this.player.setCollideWorldBounds(true);
        this.player.body.setSize(32, 48);
        this.player.body.setOffset(16, 8);

        this.player.isDashing = false;
        this.player.dashCooldown = 0;
        this.player.isAttacking = false;
        this.player.canDoubleJump = true;
        this.player.facing = 'right';

        this.physics.add.collider(this.player, this.platforms);
        this.physics.add.collider(this.player, this.movingPlatforms, (player, platform) => {
            if (platform.body.velocity.x !== 0) {
                player.x += platform.body.velocity.x * (this.game.loop.delta / 1000);
            }
        });
    }

    setupEnemiesAndItems() {
        this.enemies = this.physics.add.group();
        this.enemyProjectiles = this.physics.add.group();
        this.playerProjectiles = this.physics.add.group();
        this.items = this.physics.add.group();
        this.hazards = this.physics.add.staticGroup();

        let enemyPositions = [];
        if (this.currentLevel === 1) {
            enemyPositions = [800, 1250, 1700, 2200, 2600, 3200, 3700];
        } else if (this.currentLevel === 2) {
            enemyPositions = [600, 1100, 1500, 2000, 2500, 3000, 3500];
        } else {
            enemyPositions = [700, 1300, 2200, 3000];
        }

        enemyPositions.forEach((pos, idx) => {
            let type = (idx % 2 === 0 && this.currentLevel > 1) ? 'drone' : 'thug';
            let enemy = this.enemies.create(pos, 1000, type === 'drone' ? 'enemy_drone' : 'enemy_thug');
            enemy.setBounce(0.1);
            enemy.setCollideWorldBounds(true);
            enemy.enemyType = type;
            enemy.health = type === 'drone' ? 30 : 60;
            enemy.patrolMin = pos - 250;
            enemy.patrolMax = pos + 250;
            enemy.body.velocity.x = 80;
        });

        if (this.currentLevel === 3) {
            this.boss = this.physics.add.sprite(3600, 900, 'boss_sprite');
            this.boss.health = 300;
            this.boss.maxHealth = 300;
            this.boss.phase = 1;
            this.boss.isBoss = true;
            this.boss.setCollideWorldBounds(true);
            this.physics.add.collider(this.boss, this.platforms);
            this.physics.add.overlap(this.player, this.boss, () => {
                this.damagePlayer(15);
            });
        }

        for (let i = 600; i < 3800; i += 500) {
            let itemType = i % 1000 === 0 ? 'item_health' : 'item_energy';
            let item = this.items.create(i, 800, itemType);
            item.itemType = itemType;
        }

        for (let i = 1500; i < 3500; i += 900) {
            let hazard = this.hazards.create(i, 1100, 'tile_platform');
            hazard.setTint(0xff0000);
        }

        this.physics.add.collider(this.enemies, this.platforms);
        this.physics.add.collider(this.items, this.platforms);
        this.physics.add.collider(this.enemyProjectiles, this.platforms, (proj) => proj.destroy());
        this.physics.add.collider(this.playerProjectiles, this.platforms, (proj) => proj.destroy());

        this.physics.add.overlap(this.player, this.items, (player, item) => {
            if (item.itemType === 'item_health') {
                this.playerHealth = Math.min(100, this.playerHealth + 35);
            } else {
                this.playerEnergy = Math.min(100, this.playerEnergy + 40);
            }
            item.destroy();
            updateHUD(this.playerHealth, this.playerEnergy, this.score, this.currentLevel);
        });

        this.physics.add.overlap(this.player, this.enemies, (player, enemy) => {
            this.damagePlayer(10);
        });

        this.physics.add.overlap(this.player, this.hazards, () => {
            this.damagePlayer(25);
        });

        this.physics.add.overlap(this.playerProjectiles, this.enemies, (proj, enemy) => {
            proj.destroy();
            this.damageEnemy(enemy, 25);
        });

        if (this.boss) {
            this.physics.add.overlap(this.playerProjectiles, this.boss, (proj, boss) => {
                proj.destroy();
                this.damageBoss(20);
            });
        }
    }

    setupWeatherAndParticles() {
        this.particles = this.add.particles(0, 0, 'particle', {
            speed: { min: 200, max: 400 },
            angle: { min: 80, max: 100 },
            scale: { start: 0.4, end: 0.1 },
            blendMode: 'ADD',
            lifespan: 1000,
            quantity: 2,
            frequency: 50,
            follow: this.cameras.main
        });
    }

    update(time, delta) {
        if (this.isPaused || this.isGameOver || this.isVictory) return;

        this.movingPlatforms.children.iterate(mp => {
            if (!mp) return;
            if (mp.minX && (mp.x <= mp.minX || mp.x >= mp.maxX)) {
                mp.body.velocity.x *= -1;
            }
            if (mp.minY && (mp.y <= mp.minY || mp.y >= mp.maxY)) {
                mp.body.velocity.y *= -1;
            }
        });

        const speed = 320;
        const isDownLeft = this.keys.left.isDown || this.keys.leftArrow.isDown || window.touchLeft;
        const isDownRight = this.keys.right.isDown || this.keys.rightArrow.isDown || window.touchRight;
        const isJumpPressed = Phaser.Input.Keyboard.JustDown(this.keys.up) || Phaser.Input.Keyboard.JustDown(this.keys.upArrow) || Phaser.Input.Keyboard.JustDown(this.keys.space) || window.touchJump;
        const isDashPressed = Phaser.Input.Keyboard.JustDown(this.keys.dash) || window.touchDash;
        const isAttackPressed = Phaser.Input.Keyboard.JustDown(this.keys.attack) || window.touchAttack;
        const isShootPressed = Phaser.Input.Keyboard.JustDown(this.keys.shoot) || window.touchShoot;

        window.touchJump = false;
        window.touchDash = false;
        window.touchAttack = false;
        window.touchShoot = false;

        if (this.player.dashCooldown > 0) {
            this.player.dashCooldown -= delta;
        }

        if (this.player.isDashing) {
            this.player.setVelocityX(this.player.facing === 'right' ? 900 : -900);
            this.player.setVelocityY(0);
        } else {
            if (isDownLeft) {
                this.player.setVelocityX(-speed);
                this.player.facing = 'left';
                this.player.setFlipX(true);
            } else if (isDownRight) {
                this.player.setVelocityX(speed);
                this.player.facing = 'right';
                this.player.setFlipX(false);
            } else {
                this.player.setVelocityX(0);
            }

            if (this.player.body.touching.down) {
                this.player.canDoubleJump = true;
            }

            if (isJumpPressed) {
                if (this.player.body.touching.down) {
                    this.player.setVelocityY(-620);
                } else if (this.player.canDoubleJump) {
                    this.player.setVelocityY(-550);
                    this.player.canDoubleJump = false;
                    this.add.particles(this.player.x, this.player.y, 'particle', {
                        speed: 100,
                        lifespan: 300,
                        quantity: 10
                    }).explode();
                }
            }

            if (isDashPressed && this.player.dashCooldown <= 0 && this.playerEnergy >= 25) {
                this.player.isDashing = true;
                this.player.dashCooldown = 1000;
                this.playerEnergy -= 25;
                this.time.delayedCall(200, () => {
                    this.player.isDashing = false;
                });
            }

            if (isAttackPressed) {
                this.performMeleeAttack();
            }

            if (isShootPressed && this.playerEnergy >= 15) {
                this.playerEnergy -= 15;
                let proj = this.playerProjectiles.create(this.player.x, this.player.y, 'projectile');
                proj.setVelocityX(this.player.facing === 'right' ? 800 : -800);
                proj.body.allowGravity = false;
            }
        }

        if (this.playerEnergy < 100) {
            this.playerEnergy = Math.min(100, this.playerEnergy + (delta / 100));
        }

        this.enemies.children.iterate(enemy => {
            if (!enemy) return;
            if (enemy.x <= enemy.patrolMin || enemy.x >= enemy.patrolMax) {
                enemy.body.velocity.x *= -1;
                enemy.setFlipX(enemy.body.velocity.x < 0);
            }
            if (enemy.enemyType === 'drone') {
                let dist = Phaser.Math.Distance.Between(enemy.x, enemy.y, this.player.x, this.player.y);
                if (dist < 400 && Math.random() < 0.02) {
                    let ep = this.enemyProjectiles.create(enemy.x, enemy.y, 'projectile');
                    this.physics.moveToObject(ep, this.player, 350);
                }
            }
        });

        if (this.boss && !this.boss.active === false) {
            if (Math.random() < 0.03) {
                let bp = this.enemyProjectiles.create(this.boss.x, this.boss.y, 'boss_proj');
                this.physics.moveToObject(bp, this.player, 400);
            }
            if (this.boss.health <= 150 && this.boss.phase === 1) {
                this.boss.phase = 2;
                this.boss.setTint(0xff0055);
            }
        }

        if (this.player.x >= 3900) {
            this.completeLevel();
        }

        if (this.player.y > 1250) {
            this.damagePlayer(100);
        }

        updateHUD(this.playerHealth, this.playerEnergy, this.score, this.currentLevel);
    }

    performMeleeAttack() {
        this.player.setTexture('hero_attack');
        let hitBoxX = this.player.facing === 'right' ? this.player.x + 40 : this.player.x - 40;
        
        this.enemies.children.iterate(enemy => {
            if (!enemy) return;
            let dist = Phaser.Math.Distance.Between(hitBoxX, this.player.y, enemy.x, enemy.y);
            if (dist < 60) {
                this.damageEnemy(enemy, 50);
            }
        });

        if (this.boss) {
            let bDist = Phaser.Math.Distance.Between(hitBoxX, this.player.y, this.boss.x, this.boss.y);
            if (bDist < 90) {
                this.damageBoss(40);
            }
        }

        this.time.delayedCall(250, () => {
            this.player.setTexture('hero_idle');
        });
    }

    damageEnemy(enemy, amount) {
        enemy.health -= amount;
        enemy.setTint(0xff0000);
        this.time.delayedCall(150, () => enemy.clearTint());

        if (enemy.health <= 0) {
            enemy.destroy();
            this.score += 150;
        }
    }

    damageBoss(amount) {
        this.boss.health -= amount;
        this.boss.setTint(0xffffff);
        this.time.delayedCall(150, () => this.boss.clearTint());

        if (this.boss.health <= 0) {
            this.boss.destroy();
            this.score += 2000;
            this.triggerVictory();
        }
    }

    damagePlayer(amount) {
        if (this.player.isDashing) return;
        this.playerHealth -= amount;
        this.player.setTint(0xff0000);
        this.time.delayedCall(200, () => this.player.clearTint());

        if (this.playerHealth <= 0) {
            this.triggerGameOver();
        }
    }

    completeLevel() {
        if (this.currentLevel < 3) {
            this.scene.restart({
                level: this.currentLevel + 1,
                score: this.score + 500,
                health: Math.min(100, this.playerHealth + 25)
            });
        } else {
            this.triggerVictory();
        }
    }

    triggerGameOver() {
        this.isGameOver = true;
        updateUIState('gameover');
    }

    triggerVictory() {
        this.isVictory = true;
        document.getElementById('final-score').innerText = this.score;
        updateUIState('victory');
        if (this.score > gameStateData.highScore) {
            gameStateData.highScore = this.score;
            localStorage.setItem('neon_shadows_highscore', this.score);
        }
    }
}

/* ------------------------------------------ */
/* UI & DOM INTERACTION CONTROLLER            */
/* ------------------------------------------ */
function initUIEvents() {
    const $ = id => document.getElementById(id);

    let saved = localStorage.getItem('neon_shadows_save');
    if (saved) {
        try {
            let data = JSON.parse(saved);
            gameStateData = { ...gameStateData, ...data };
            $('continue-btn').removeAttribute('disabled');
        } catch(e) {}
    }

    $('start-btn').addEventListener('click', () => {
        startGame(1, 0, 100);
    });

    $('continue-btn').addEventListener('click', () => {
        startGame(gameStateData.savedLevel, gameStateData.savedScore, gameStateData.savedHealth);
    });

    $('settings-btn').addEventListener('click', () => {
        $('menu-screen').classList.add('hidden');
        $('settings-screen').classList.remove('hidden');
    });

    $('controls-btn').addEventListener('click', () => {
        $('menu-screen').classList.add('hidden');
        $('controls-screen').classList.remove('hidden');
    });

    $('back-settings-btn').addEventListener('click', () => {
        $('settings-screen').classList.add('hidden');
        $('menu-screen').classList.remove('hidden');
    });

    $('back-controls-btn').addEventListener('click', () => {
        $('controls-screen').classList.add('hidden');
        $('menu-screen').classList.remove('hidden');
    });

    $('pause-btn').addEventListener('click', () => {
        if (game && game.scene.keys['GameScene']) {
            game.scene.keys['GameScene'].isPaused = true;
            $('pause-screen').classList.remove('hidden');
            $('mobile-controls').classList.add('hidden');
        }
    });

    $('resume-btn').addEventListener('click', () => {
        if (game && game.scene.keys['GameScene']) {
            game.scene.keys['GameScene'].isPaused = false;
            $('pause-screen').classList.add('hidden');
            $('mobile-controls').classList.remove('hidden');
        }
    });

    $('restart-btn').addEventListener('click', () => {
        $('pause-screen').classList.add('hidden');
        startGame(1, 0, 100);
    });

    $('quit-btn').addEventListener('click', () => {
        $('pause-screen').classList.add('hidden');
        updateUIState('menu');
        game.scene.stop('GameScene');
        game.scene.start('MenuScene');
    });

    $('retry-btn').addEventListener('click', () => {
        $('gameover-screen').classList.add('hidden');
        startGame(1, 0, 100);
    });

    $('gameover-quit-btn').addEventListener('click', () => {
        $('gameover-screen').classList.add('hidden');
        updateUIState('menu');
        game.scene.stop('GameScene');
        game.scene.start('MenuScene');
    });

    $('victory-menu-btn').addEventListener('click', () => {
        $('victory-screen').classList.add('hidden');
        updateUIState('menu');
        game.scene.stop('GameScene');
        game.scene.start('MenuScene');
    });

    const bindTouch = (btnId, flagName) => {
        const btn = $(btnId);
        if (!btn) return;
        btn.addEventListener('touchstart', (e) => { e.preventDefault(); window[flagName] = true; }, { passive: false });
        btn.addEventListener('touchend', (e) => { e.preventDefault(); window[flagName] = false; }, { passive: false });
        btn.addEventListener('touchcancel', (e) => { e.preventDefault(); window[flagName] = false; }, { passive: false });
        
        btn.addEventListener('mousedown', () => { window[flagName] = true; });
        btn.addEventListener('mouseup', () => { window[flagName] = false; });
    };

    bindTouch('touch-left-btn', 'touchLeft');
    bindTouch('touch-right-btn', 'touchRight');
    bindTouch('touch-jump-btn', 'touchJump');
    bindTouch('touch-dash-btn', 'touchDash');
    bindTouch('touch-attack-btn', 'touchAttack');
    bindTouch('touch-shoot-btn', 'touchShoot');
}

function startGame(level, score, health) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById('hud').classList.remove('hidden');
    document.getElementById('mobile-controls').classList.remove('hidden');

    if (game.scene.isActive('MenuScene')) {
        game.scene.stop('MenuScene');
    }
    game.scene.start('GameScene', { level, score, health });

    gameStateData.savedLevel = level;
    gameStateData.savedScore = score;
    gameStateData.savedHealth = health;
    localStorage.setItem('neon_shadows_save', JSON.stringify(gameStateData));
}

function updateUIState(state) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    if (state === 'menu') {
        document.getElementById('menu-screen').classList.remove('hidden');
        document.getElementById('hud').classList.add('hidden');
        document.getElementById('mobile-controls').classList.add('hidden');
    } else if (state === 'gameover') {
        document.getElementById('gameover-screen').classList.remove('hidden');
        document.getElementById('mobile-controls').classList.add('hidden');
    } else if (state === 'victory') {
        document.getElementById('victory-screen').classList.remove('hidden');
        document.getElementById('mobile-controls').classList.add('hidden');
    }
}

function updateHUD(health, energy, score, level) {
    const healthFill = document.getElementById('health-fill');
    const energyFill = document.getElementById('energy-fill');
    const scoreVal = document.getElementById('score-val');
    const levelVal = document.getElementById('level-val');

    if (healthFill) healthFill.style.width = `${Math.max(0, health)}%`;
    if (energyFill) energyFill.style.width = `${Math.max(0, energy)}%`;
    if (scoreVal) scoreVal.innerText = score;
    if (levelVal) levelVal.innerText = `${level}/3`;
}