/**
 * SHADOW RUNNER: NEON CITY
 * Phaser 3 Platformer Game
 */

class NeonArtGenerator {
    static createNeonTextures(scene) {
        const pGraphics = scene.make.graphics({ x: 0, y: 0, add: false });
        pGraphics.fillStyle(0x00d4ff, 1);
        pGraphics.fillRect(10, 10, 12, 22);
        pGraphics.fillStyle(0xff007f, 1);
        pGraphics.fillRect(8, 2, 16, 10);
        pGraphics.fillStyle(0x00ffff, 1);
        pGraphics.fillRect(14, 5, 8, 3);
        pGraphics.fillStyle(0x795cff, 1);
        pGraphics.fillRect(6, 14, 20, 4);
        pGraphics.generateTexture('player_idle', 32, 32);
        pGraphics.destroy();

        const r1Graphics = scene.make.graphics({ x: 0, y: 0, add: false });
        r1Graphics.fillStyle(0x00d4ff, 1);
        r1Graphics.fillRect(9, 10, 12, 22);
        r1Graphics.fillStyle(0xff007f, 1);
        r1Graphics.fillRect(7, 2, 16, 10);
        r1Graphics.fillStyle(0x00ffff, 1);
        r1Graphics.fillRect(13, 5, 8, 3);
        r1Graphics.fillStyle(0x795cff, 1);
        r1Graphics.fillRect(4, 14, 20, 4);
        r1Graphics.fillStyle(0x00d4ff, 1);
        r1Graphics.fillRect(6, 28, 6, 4);
        r1Graphics.generateTexture('player_run_1', 32, 32);
        r1Graphics.destroy();

        const r2Graphics = scene.make.graphics({ x: 0, y: 0, add: false });
        r2Graphics.fillStyle(0x00d4ff, 1);
        r2Graphics.fillRect(11, 10, 12, 22);
        r2Graphics.fillStyle(0xff007f, 1);
        r2Graphics.fillRect(9, 2, 16, 10);
        r2Graphics.fillStyle(0x00ffff, 1);
        r2Graphics.fillRect(15, 5, 8, 3);
        r2Graphics.fillStyle(0x795cff, 1);
        r2Graphics.fillRect(8, 14, 20, 4);
        r2Graphics.fillStyle(0x00d4ff, 1);
        r2Graphics.fillRect(20, 28, 6, 4);
        r2Graphics.generateTexture('player_run_2', 32, 32);
        r2Graphics.destroy();

        const jGraphics = scene.make.graphics({ x: 0, y: 0, add: false });
        jGraphics.fillStyle(0x00d4ff, 1);
        jGraphics.fillRect(10, 8, 12, 20);
        jGraphics.fillStyle(0xff007f, 1);
        jGraphics.fillRect(8, 0, 16, 10);
        jGraphics.fillStyle(0x00ffff, 1);
        jGraphics.fillRect(14, 3, 8, 3);
        jGraphics.fillStyle(0x795cff, 1);
        jGraphics.fillRect(4, 12, 24, 4);
        jGraphics.generateTexture('player_jump', 32, 32);
        jGraphics.destroy();

        const cGraphics = scene.make.graphics({ x: 0, y: 0, add: false });
        cGraphics.fillStyle(0xffff00, 1);
        cGraphics.fillCircle(12, 12, 10);
        cGraphics.fillStyle(0xffffff, 1);
        cGraphics.fillCircle(12, 12, 5);
        cGraphics.generateTexture('coin', 24, 24);
        cGraphics.destroy();

        const eGraphics = scene.make.graphics({ x: 0, y: 0, add: false });
        eGraphics.fillStyle(0xff0055, 1);
        eGraphics.fillTriangle(16, 2, 2, 26, 30, 26);
        eGraphics.fillStyle(0x00ffff, 1);
        eGraphics.fillCircle(16, 16, 5);
        eGraphics.generateTexture('drone', 32, 32);
        eGraphics.destroy();

        const tGraphics = scene.make.graphics({ x: 0, y: 0, add: false });
        tGraphics.fillStyle(0x111b30, 1);
        tGraphics.fillRect(0, 0, 32, 32);
        tGraphics.lineStyle(2, 0x00d4ff, 1);
        tGraphics.strokeRect(0, 0, 32, 32);
        tGraphics.fillStyle(0x795cff, 1);
        tGraphics.fillRect(4, 4, 24, 4);
        tGraphics.generateTexture('platform_tile', 32, 32);
        tGraphics.destroy();

        const gGraphics = scene.make.graphics({ x: 0, y: 0, add: false });
        gGraphics.lineStyle(4, 0x00ffcc, 1);
        gGraphics.strokeCircle(24, 24, 20);
        gGraphics.fillStyle(0xff00ff, 0.4);
        gGraphics.fillCircle(24, 24, 16);
        gGraphics.generateTexture('portal', 48, 48);
        gGraphics.destroy();

        const partGraphics = scene.make.graphics({ x: 0, y: 0, add: false });
        partGraphics.fillStyle(0x00d4ff, 1);
        partGraphics.fillRect(0, 0, 4, 4);
        partGraphics.generateTexture('particle', 4, 4);
        partGraphics.destroy();
    }
}

class BootScene extends Phaser.Scene {
    constructor() {
        super('BootScene');
    }

    preload() {
        const width = this.scale.width;
        const height = this.scale.height;
        this.add.text(width / 2, height / 2, 'ЗАГРУЗКА НЕОНОВОГО МИРА...', {
            fontFamily: 'Orbitron',
            fontSize: '20px',
            color: '#00d4ff'
        }).setOrigin(0.5);
    }

    create() {
        NeonArtGenerator.createNeonTextures(this);
        
        this.anims.create({
            key: 'run',
            frames: [
                { key: 'player_run_1' },
                { key: 'player_run_2' }
            ],
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'idle',
            frames: [{ key: 'player_idle' }],
            frameRate: 10
        });

        this.anims.create({
            key: 'jump',
            frames: [{ key: 'player_jump' }],
            frameRate: 10
        });

        this.scene.start('GameScene');
    }
}

class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
    }

    init(data) {
        this.currentLevel = data.level || 1;
        this.score = data.score || 0;
        this.coins = data.coins || 0;
        this.health = 3;
        this.isPaused = false;
        this.isGameOver = false;
    }

    create() {
        const mapWidth = 3200;
        const mapHeight = 600;
        this.physics.world.setBounds(0, 0, mapWidth, mapHeight);

        this.createParallaxBackground(mapWidth, mapHeight);

        this.platforms = this.physics.add.staticGroup();
        this.coinsGroup = this.physics.add.group();
        this.enemiesGroup = this.physics.add.group();
        this.hazardsGroup = this.physics.add.staticGroup();

        this.buildLevel(this.currentLevel);

        this.player = this.physics.add.sprite(100, 400, 'player_idle');
        this.player.setBounce(0.1);
        this.player.setCollideWorldBounds(true);
        this.player.body.setGravityY(900);

        this.physics.add.collider(this.player, this.platforms);
        this.physics.add.collider(this.enemiesGroup, this.platforms);
        this.physics.add.overlap(this.player, this.coinsGroup, this.collectCoin, null, this);
        this.physics.add.overlap(this.player, this.enemiesGroup, this.hitEnemy, null, this);
        this.physics.add.overlap(this.player, this.hazardsGroup, this.hitHazard, null, this);
        this.physics.add.overlap(this.player, this.goalPortal, this.reachGoal, null, this);

        this.cameras.main.setBounds(0, 0, mapWidth, mapHeight);
        this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
        this.cameras.main.setDeadzone(100, 100);

        this.cursors = this.input.keyboard.createCursorKeys();
        this.keyW = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        this.keySpace = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

        this.particles = this.add.particles(0, 0, 'particle', {
            speed: { min: -50, max: 50 },
            angle: { min: 0, max: 360 },
            scale: { start: 1, end: 0 },
            blendMode: 'ADD',
            lifespan: 300,
            emitting: false
        });

        updateHUD(this.currentLevel, this.score, this.coins, this.health);
        showUI(true);

        setupMobileControls(this);
    }

    update(time, delta) {
        if (this.isPaused || this.isGameOver) return;

        const speed = 230;
        const isLeft = this.cursors.left.isDown || this.keyA.isDown || window.mobileInputLeft;
        const isRight = this.cursors.right.isDown || this.keyD.isDown || window.mobileInputRight;
        const isJump = this.cursors.up.isDown || this.keyW.isDown || this.keySpace.isDown || window.mobileInputJump;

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
            this.particles.emitParticleAt(this.player.x, this.player.y + 16, 15);
        } else if (!this.player.body.touching.down) {
            this.player.anims.play('jump', true);
        }

        if (this.player.y > 650) {
            this.playerTakeDamage();
            if (!this.isGameOver) {
                this.player.setPosition(100, 300);
                this.player.setVelocity(0, 0);
            }
        }

        this.enemiesGroup.children.iterate((enemy) => {
            if (enemy && enemy.active) {
                if (enemy.body.blocked.left) enemy.setData('dir', 1);
                if (enemy.body.blocked.right) enemy.setData('dir', -1);
                const dir = enemy.getData('dir') || 1;
                enemy.setVelocityX(70 * dir);
                enemy.setFlipX(dir < 0);
            }
        });
    }

    createParallaxBackground(width, height) {
        const bgGfx = this.add.graphics();
        bgGfx.fillGradientStyle(0x050510, 0x050510, 0x0a1128, 0x0a1128, 1);
        bgGfx.fillRect(0, 0, width, height);
        bgGfx.setScrollFactor(0);

        for (let i = 0; i < 30; i++) {
            const bw = Phaser.Math.Between(80, 200);
            const bh = Phaser.Math.Between(200, 450);
            const bx = i * 120;
            const by = height - bh;
            const bldg = this.add.rectangle(bx, by + bh / 2, bw, bh, 0x0b1026);
            bldg.setScrollFactor(0.2);
            
            if (i % 2 === 0) {
                const win = this.add.rectangle(bx, by + 40, bw - 20, bh - 80, 0x00d4ff, 0.15);
                win.setScrollFactor(0.2);
            }
        }

        for (let i = 0; i < 40; i++) {
            const bw = Phaser.Math.Between(50, 120);
            const bh = Phaser.Math.Between(100, 300);
            const bx = i * 90;
            const by = height - bh;
            const bldg = this.add.rectangle(bx, by + bh / 2, bw, bh, 0x111c3a);
            bldg.setScrollFactor(0.5);
        }
    }

    buildLevel(levelNum) {
        const mapWidth = 3200;
        const height = 600;

        for (let x = 0; x < mapWidth; x += 32) {
            this.platforms.create(x, height - 16, 'platform_tile');
        }

        if (levelNum === 1) {
            const platPositions = [
                {x: 400, y: 480, w: 6},
                {x: 700, y: 380, w: 5},
                {x: 1050, y: 300, w: 8},
                {x: 1450, y: 420, w: 6},
                {x: 1800, y: 320, w: 7},
                {x: 2200, y: 240, w: 6},
                {x: 2600, y: 360, w: 8}
            ];
            platPositions.forEach(p => {
                for (let i = 0; i < p.w; i++) {
                    this.platforms.create(p.x + (i * 32), p.y, 'platform_tile');
                }
                for (let i = 0; i < p.w - 1; i++) {
                    if (i % 2 === 0) {
                        this.coinsGroup.create(p.x + (i * 32), p.y - 40, 'coin');
                    }
                }
            });

            const enemyX = [600, 1100, 1850, 2650];
            enemyX.forEach(x => {
                const enemy = this.physics.add.sprite(x, 450, 'drone');
                enemy.body.setGravityY(900);
                enemy.setData('dir', 1);
                this.enemiesGroup.add(enemy);
            });

        } else if (levelNum === 2) {
            const platPositions = [
                {x: 300, y: 460, w: 5},
                {x: 600, y: 350, w: 4},
                {x: 950, y: 260, w: 6},
                {x: 1350, y: 380, w: 5},
                {x: 1700, y: 280, w: 7},
                {x: 2150, y: 400, w: 6},
                {x: 2550, y: 300, w: 6}
            ];
            platPositions.forEach(p => {
                for (let i = 0; i < p.w; i++) {
                    this.platforms.create(p.x + (i * 32), p.y, 'platform_tile');
                }
                for (let i = 0; i < p.w; i++) {
                    this.coinsGroup.create(p.x + (i * 32), p.y - 40, 'coin');
                }
            });

            const enemyX = [500, 1000, 1750, 2200, 2600];
            enemyX.forEach(x => {
                const enemy = this.physics.add.sprite(x, 300, 'drone');
                enemy.body.setGravityY(900);
                enemy.setData('dir', -1);
                this.enemiesGroup.add(enemy);
            });

        } else {
            const platPositions = [
                {x: 250, y: 440, w: 4},
                {x: 550, y: 340, w: 4},
                {x: 850, y: 240, w: 5},
                {x: 1250, y: 360, w: 4},
                {x: 1550, y: 260, w: 6},
                {x: 2000, y: 400, w: 5},
                {x: 2400, y: 300, w: 6},
                {x: 2800, y: 200, w: 5}
            ];
            platPositions.forEach(p => {
                for (let i = 0; i < p.w; i++) {
                    this.platforms.create(p.x + (i * 32), p.y, 'platform_tile');
                }
                for (let i = 0; i < p.w; i++) {
                    this.coinsGroup.create(p.x + (i * 32), p.y - 40, 'coin');
                }
            });

            const enemyX = [450, 900, 1600, 2050, 2450, 2850];
            enemyX.forEach(x => {
                const enemy = this.physics.add.sprite(x, 200, 'drone');
                enemy.body.setGravityY(900);
                enemy.setData('dir', 1);
                this.enemiesGroup.add(enemy);
            });
        }

        this.goalPortal = this.physics.add.sprite(mapWidth - 120, height - 100, 'portal');
        this.goalPortal.body.allowGravity = false;
    }

    collectCoin(player, coin) {
        coin.disableBody(true, true);
        this.coins += 1;
        this.score += 100;
        updateHUD(this.currentLevel, this.score, this.coins, this.health);
        this.particles.emitParticleAt(coin.x, coin.y, 8);
    }

    hitEnemy(player, enemy) {
        if (player.body.velocity.y > 0 && player.y < enemy.y - 10) {
            enemy.disableBody(true, true);
            player.setVelocityY(-380);
            this.score += 250;
            updateHUD(this.currentLevel, this.score, this.coins, this.health);
            this.particles.emitParticleAt(enemy.x, enemy.y, 15);
        } else {
            this.playerTakeDamage();
        }
    }

    hitHazard(player, hazard) {
        this.playerTakeDamage();
    }

    playerTakeDamage() {
        this.health -= 1;
        updateHUD(this.currentLevel, this.score, this.coins, this.health);
        this.cameras.main.shake(200, 0.02);

        if (this.health <= 0) {
            this.triggerGameOver(false);
        } else {
            this.player.setVelocity(-200, -200);
        }
    }

    reachGoal(player, portal) {
        if (this.isGameOver) return;
        this.isGameOver = true;

        if (this.currentLevel < 3) {
            const nextLvl = this.currentLevel + 1;
            showEndMenu(true, `УРОВЕНЬ ${this.currentLevel} ПРОЙДЕН!`, this.score, this.coins, () => {
                this.scene.restart({ level: nextLvl, score: this.score, coins: this.coins });
            });
        } else {
            saveHighScore(this.score);
            showEndMenu(true, `ПОБЕДА В ИГРЕ!`, this.score, this.coins, () => {
                showMainMenu();
            }, true);
        }
    }

    triggerGameOver(isWin) {
        if (this.isGameOver) return;
        this.isGameOver = true;
        saveHighScore(this.score);
        showEndMenu(false, `МИССИЯ ПРОВАЛЕНА`, this.score, this.coins, () => {
            this.scene.restart({ level: this.currentLevel, score: 0, coins: 0 });
        });
    }

    pauseGame() {
        if (this.isGameOver) return;
        this.isPaused = true;
        this.physics.pause();
        showPauseMenu(true);
    }

    resumeGame() {
        this.isPaused = false;
        this.physics.resume();
        showPauseMenu(false);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'game-container',
    scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 1024,
        height: 576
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

let game;

document.addEventListener('DOMContentLoaded', () => {
    game = new Phaser.Game(config);

    window.addEventListener('resize', () => {
        if (game && game.scale) {
            game.scale.resize(window.innerWidth, window.innerHeight);
        }
    });

    const startBtn = document.getElementById('start-btn');
    const levelsBtn = document.getElementById('levels-btn');
    const backToMenuBtn = document.getElementById('back-to-menu');
    const pauseBtn = document.getElementById('pause-btn');
    const resumeBtn = document.getElementById('resume-btn');
    const restartBtn = document.getElementById('restart-btn');
    const quitBtn = document.getElementById('quit-btn');
    const retryBtn = document.getElementById('retry-btn');
    const menuReturnBtn = document.getElementById('menu-return-btn');

    const mainMenu = document.getElementById('main-menu');
    const levelMenu = document.getElementById('level-menu');
    const pauseMenu = document.getElementById('pause-menu');
    const endMenu = document.getElementById('end-menu');
    const hud = document.getElementById('hud');

    const savedHS = localStorage.getItem('shadow_runner_highscore') || '0';
    document.getElementById('menu-highscore').innerText = savedHS;

    startBtn.addEventListener('click', () => {
        mainMenu.classList.add('hidden');
        hud.classList.remove('hidden');
        startLevel(1, 0, 0);
    });

    levelsBtn.addEventListener('click', () => {
        mainMenu.classList.add('hidden');
        levelMenu.classList.remove('hidden');
    });

    backToMenuBtn.addEventListener('click', () => {
        levelMenu.classList.add('hidden');
        mainMenu.classList.remove('hidden');
    });

    document.querySelectorAll('.level-select-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const lvl = parseInt(e.currentTarget.getAttribute('data-level'));
            levelMenu.classList.add('hidden');
            hud.classList.remove('hidden');
            startLevel(lvl, 0, 0);
        });
    });

    pauseBtn.addEventListener('click', () => {
        const scene = game.scene.getScene('GameScene');
        if (scene) scene.pauseGame();
    });

    resumeBtn.addEventListener('click', () => {
        const scene = game.scene.getScene('GameScene');
        if (scene) scene.resumeGame();
    });

    restartBtn.addEventListener('click', () => {
        pauseMenu.classList.add('hidden');
        const scene = game.scene.getScene('GameScene');
        if (scene) {
            scene.scene.restart({ level: scene.currentLevel, score: 0, coins: 0 });
        }
    });

    quitBtn.addEventListener('click', () => {
        pauseMenu.classList.add('hidden');
        hud.classList.add('hidden');
        mainMenu.classList.remove('hidden');
        const scene = game.scene.getScene('GameScene');
        if (scene) scene.scene.stop();
    });

    retryBtn.addEventListener('click', () => {
        endMenu.classList.add('hidden');
    });

    menuReturnBtn.addEventListener('click', () => {
        endMenu.classList.add('hidden');
        hud.classList.add('hidden');
        mainMenu.classList.remove('hidden');
    });
});

function showMainMenu() {
    document.getElementById('end-menu').classList.add('hidden');
    document.getElementById('hud').classList.add('hidden');
    document.getElementById('main-menu').classList.remove('hidden');
    const scene = game.scene.getScene('GameScene');
    if (scene) scene.scene.stop();
}

function startLevel(level, score, coins) {
    const scene = game.scene.getScene('GameScene');
    if (scene) {
        scene.scene.restart({ level: level, score: score, coins: coins });
    }
}

function updateHUD(level, score, coins, health) {
    document.getElementById('ui-level').innerText = level;
    document.getElementById('ui-score').innerText = score;
    document.getElementById('ui-coins').innerText = coins;
    
    let hearts = '';
    for (let i = 0; i < health; i++) hearts += '♥';
    document.getElementById('ui-health').innerText = hearts;
}

function showUI(show) {
    const hud = document.getElementById('hud');
    if (show) hud.classList.remove('hidden');
    else hud.classList.add('hidden');
}

function showPauseMenu(show) {
    const pauseMenu = document.getElementById('pause-menu');
    if (show) pauseMenu.classList.remove('hidden');
    else pauseMenu.classList.add('hidden');
}

function showEndMenu(isWin, title, score, coins, onRetry, isFinalVictory = false) {
    const endMenu = document.getElementById('end-menu');
    const endTitle = document.getElementById('end-title');
    const endStats = document.getElementById('end-stats');
    const retryBtn = document.getElementById('retry-btn');

    endTitle.innerText = title;
    endTitle.style.color = isWin ? '#00d4ff' : '#ff0055';
    endStats.innerText = `Итоговые очки: ${score} | Собрано монеток: ${coins}`;
    
    if (isFinalVictory) {
        retryBtn.innerText = 'В ГЛАВНОЕ МЕНЮ';
        retryBtn.onclick = () => {
            endMenu.classList.add('hidden');
            document.getElementById('hud').classList.add('hidden');
            document.getElementById('main-menu').classList.remove('hidden');
        };
    } else {
        retryBtn.innerText = 'ПОВТОРИТЬ';
        retryBtn.onclick = () => {
            endMenu.classList.add('hidden');
            onRetry();
        };
    }

    endMenu.classList.remove('hidden');
}

function saveHighScore(score) {
    const currentHS = parseInt(localStorage.getItem('shadow_runner_highscore') || '0');
    if (score > currentHS) {
        localStorage.setItem('shadow_runner_highscore', score);
        const hsEl = document.getElementById('menu-highscore');
        if (hsEl) hsEl.innerText = score;
    }
}

window.mobileInputLeft = false;
window.mobileInputRight = false;
window.mobileInputJump = false;

function setupMobileControls(scene) {
    const btnLeft = document.getElementById('btn-left');
    const btnRight = document.getElementById('btn-right');
    const btnJump = document.getElementById('btn-jump');

    const bindTouch = (btn, prop) => {
        if (!btn) return;
        btn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            window[prop] = true;
            btn.classList.add('pressed');
        }, { passive: false });

        btn.addEventListener('touchend', (e) => {
            e.preventDefault();
            window[prop] = false;
            btn.classList.remove('pressed');
        }, { passive: false });

        btn.addEventListener('touchcancel', (e) => {
            window[prop] = false;
            btn.classList.remove('pressed');
        });

        btn.addEventListener('mousedown', () => { window[prop] = true; btn.classList.add('pressed'); });
        btn.addEventListener('mouseup', () => { window[prop] = false; btn.classList.remove('pressed'); });
        btn.addEventListener('mouseleave', () => { window[prop] = false; btn.classList.remove('pressed'); });
    };

    bindTouch(btnLeft, 'mobileInputLeft');
    bindTouch(btnRight, 'mobileInputRight');
    bindTouch(btnJump, 'mobileInputJump');
}

window.__NEURON_GAME_TEST__ = {
    ready: () => {
        return !!game && !!game.scene.getScene('GameScene');
    },
    getState: () => {
        const scene = game.scene.getScene('GameScene');
        if (!scene) return { status: 'no_scene' };
        return {
            level: scene.currentLevel,
            score: scene.score,
            coins: scene.coins,
            health: scene.health,
            isGameOver: scene.isGameOver,
            isPaused: scene.isPaused
        };
    },
    getPlayerPosition: () => {
        const scene = game.scene.getScene('GameScene');
        if (!scene || !scene.player) return { x: 0, y: 0 };
        return { x: scene.player.x, y: scene.player.y };
    }
};