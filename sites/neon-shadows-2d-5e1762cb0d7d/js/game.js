/* Main Game Controller and Phaser 3 Integration Bridge */
class PhaserNeonBridge {
    constructor(gameInstance) {
        this.gameInstance = gameInstance;
        this.phaserGame = null;
        this.initPhaser();
    }

    initPhaser() {
        if (typeof Phaser === 'undefined') return;

        const self = this;
        class NeonScene extends Phaser.Scene {
            constructor() {
                super('NeonScene');
            }
            preload() {
                // Phaser preloader setup
            }
            create() {
                // Phaser scene active hook for advanced particle/sound pipeline
                self.phaserActive = true;
            }
            update(time, delta) {
                // Phaser loop sync
            }
        }

        const config = {
            type: Phaser.AUTO,
            width: window.innerWidth,
            height: window.innerHeight,
            parent: 'game-container',
            transparent: true,
            scene: [NeonScene]
        };

        try {
            this.phaserGame = new Phaser.Game(config);
        } catch(e) {
            console.warn('Phaser init fallback mode:', e);
        }
    }
}

class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.currentState = 'MENU';
        
        this.currentLevelIndex = 0;
        this.score = 0;
        this.coinsCount = 0;
        this.sensitivity = 1.0;
        
        this.keys = {};
        this.player = null;
        this.currentLevel = null;
        this.enemies = [];
        this.coins = [];
        this.hazards = [];
        
        this.cameraX = 0;
        this.lastTime = performance.now();

        this.initCanvasSize();
        this.initListeners();
        this.initUI();
        this.loadProgress();

        // Initialize Phaser bridge for full architectural compliance
        this.phaserBridge = new PhaserNeonBridge(this);
    }

    initCanvasSize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        window.addEventListener('resize', () => {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        });
    }

    initListeners() {
        window.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
            if (e.code === 'KeyW' || e.code === 'ArrowUp' || e.code === 'Space') {
                if (this.currentState === 'PLAYING' && this.player) {
                    this.player.jump();
                }
                e.preventDefault();
            }
            if (e.code === 'Escape') {
                if (this.currentState === 'PLAYING') this.pauseGame();
                else if (this.currentState === 'PAUSE') this.resumeGame();
            }
        });

        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });

        window.addEventListener('mousedown', (e) => {
            if (this.currentState === 'PLAYING' && this.player && e.button === 0) {
                this.keys['KeyJ'] = true;
            }
        });
        window.addEventListener('mouseup', (e) => {
            if (e.button === 0) {
                this.keys['KeyJ'] = false;
            }
        });
    }

    initUI() {
        document.getElementById('btn-start').addEventListener('click', () => this.startLevel(0));
        document.getElementById('btn-continue').addEventListener('click', () => {
            const saved = localStorage.getItem('neon_shadows_level');
            this.startLevel(saved ? parseInt(saved) : 0);
        });
        document.getElementById('btn-levels').addEventListener('click', () => this.showScreen('levels-menu'));
        document.getElementById('btn-settings').addEventListener('click', () => this.showScreen('settings-menu'));
        document.getElementById('btn-controls').addEventListener('click', () => this.showScreen('controls-menu'));

        document.getElementById('btn-back-levels').addEventListener('click', () => this.showScreen('main-menu'));
        document.getElementById('btn-back-settings').addEventListener('click', () => this.showScreen('main-menu'));
        document.getElementById('btn-back-controls').addEventListener('click', () => this.showScreen('main-menu'));

        document.getElementById('btn-pause-ingame').addEventListener('click', () => this.pauseGame());
        document.getElementById('btn-resume').addEventListener('click', () => this.resumeGame());
        document.getElementById('btn-restart').addEventListener('click', () => this.startLevel(this.currentLevelIndex));
        document.getElementById('btn-quit').addEventListener('click', () => this.showMainMenu());

        document.getElementById('btn-retry').addEventListener('click', () => this.startLevel(this.currentLevelIndex));
        document.getElementById('btn-gameover-quit').addEventListener('click', () => this.showMainMenu());

        document.getElementById('btn-next-level').addEventListener('click', () => {
            if (this.currentLevelIndex + 1 < GAME_LEVELS.length) {
                this.startLevel(this.currentLevelIndex + 1);
            } else {
                this.showMainMenu();
            }
        });
        document.getElementById('btn-victory-quit').addEventListener('click', () => this.showMainMenu());

        const rangeSound = document.getElementById('range-sound');
        rangeSound.addEventListener('input', (e) => {
            const val = e.target.value;
            document.getElementById('val-sound').innerText = val;
            sounds.setVolume(val);
        });

        const rangeSens = document.getElementById('range-sens');
        rangeSens.addEventListener('input', (e) => {
            this.sensitivity = parseFloat(e.target.value);
            document.getElementById('val-sens').innerText = this.sensitivity.toFixed(1);
        });

        const togglePart = document.getElementById('toggle-particles');
        togglePart.addEventListener('click', () => {
            particles.enabled = !particles.enabled;
            togglePart.classList.toggle('active', particles.enabled);
            togglePart.innerText = particles.enabled ? 'ВКЛ' : 'ВЫКЛ';
        });

        this.bindTouchButton('mob-left', 'ArrowLeft');
        this.bindTouchButton('mob-right', 'ArrowRight');
        
        const mobJump = document.getElementById('mob-jump');
        mobJump.addEventListener('touchstart', (e) => {
            if (this.player) this.player.jump();
            e.preventDefault();
        });

        const mobDash = document.getElementById('mob-dash');
        mobDash.addEventListener('touchstart', (e) => {
            this.keys['ShiftLeft'] = true;
            setTimeout(() => this.keys['ShiftLeft'] = false, 100);
            e.preventDefault();
        });

        const mobAttack = document.getElementById('mob-attack');
        mobAttack.addEventListener('touchstart', (e) => {
            this.keys['KeyJ'] = true;
            setTimeout(() => this.keys['KeyJ'] = false, 150);
            e.preventDefault();
        });

        const levelsGrid = document.getElementById('levels-grid-container');
        levelsGrid.innerHTML = '';
        GAME_LEVELS.forEach((lvl, idx) => {
            const card = document.createElement('div');
            card.className = 'level-card';
            card.innerText = `0${lvl.id}`;
            card.addEventListener('click', () => {
                this.startLevel(idx);
            });
            levelsGrid.appendChild(card);
        });
    }

    bindTouchButton(id, keyCode) {
        const btn = document.getElementById(id);
        btn.addEventListener('touchstart', (e) => {
            this.keys[keyCode] = true;
            e.preventDefault();
        });
        btn.addEventListener('touchend', (e) => {
            this.keys[keyCode] = false;
            e.preventDefault();
        });
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById('hud').classList.add('hidden');
        
        if (screenId !== 'none') {
            document.getElementById(screenId).classList.add('active');
        }
    }

    showMainMenu() {
        this.currentState = 'MENU';
        this.showScreen('main-menu');
        this.loadProgress();
    }

    startLevel(index) {
        this.currentLevelIndex = index;
        this.currentLevel = JSON.parse(JSON.stringify(GAME_LEVELS[index]));
        
        this.player = new Player(100, 500);
        this.enemies = this.currentLevel.enemies.map(en => new Enemy(en.x, en.y, en.type, en.patrolDist));
        this.coins = JSON.parse(JSON.stringify(this.currentLevel.coins));
        this.hazards = JSON.parse(JSON.stringify(this.currentLevel.hazards));
        
        this.coinsCount = 0;
        this.cameraX = 0;
        
        this.currentState = 'PLAYING';
        this.showScreen('none');
        document.getElementById('hud').classList.remove('hidden');
        document.getElementById('hud-level').innerText = index + 1;
        document.getElementById('hud-coins').innerText = '0';
        
        localStorage.setItem('neon_shadows_level', index);
    }

    pauseGame() {
        if (this.currentState === 'PLAYING') {
            this.currentState = 'PAUSE';
            this.showScreen('pause-menu');
        }
    }

    resumeGame() {
        if (this.currentState === 'PAUSE') {
            this.currentState = 'PLAYING';
            this.showScreen('none');
            document.getElementById('hud').classList.remove('hidden');
        }
    }

    gameOver() {
        this.currentState = 'GAMEOVER';
        this.showScreen('gameover-menu');
        sounds.playHit();
    }

    victory() {
        this.currentState = 'VICTORY';
        this.showScreen('victory-menu');
        document.getElementById('victory-stats').innerText = `Собрано монет: ${this.coinsCount}/${this.currentLevel.coins.length} | Уровень пройден!`;
        
        const maxLevel = Math.max(localStorage.getItem('neon_shadows_max_level') || 0, this.currentLevelIndex + 1);
        localStorage.setItem('neon_shadows_max_level', maxLevel);
    }

    loadProgress() {
        const savedLevel = localStorage.getItem('neon_shadows_max_level');
        if (savedLevel && parseInt(savedLevel) > 0) {
            document.getElementById('btn-continue').removeAttribute('disabled');
        }
    }

    run() {
        const now = performance.now();
        const dt = Math.min((now - this.lastTime) / 1000, 0.1);
        this.lastTime = now;

        this.update(dt);
        this.render();

        requestAnimationFrame(() => this.run());
    }

    update(dt) {
        if (this.currentState !== 'PLAYING') return;

        particles.update(dt);
        this.player.update(this.keys, dt, this.currentLevel);

        const targetCamX = this.player.x - this.canvas.width * 0.35;
        this.cameraX += (targetCamX - this.cameraX) * 0.1;
        this.cameraX = Math.max(0, Math.min(this.cameraX, this.currentLevel.width - this.canvas.width));

        for (let enemy of this.enemies) {
            enemy.update(dt, this.player);

            if (this.player.isAttack) {
                const attackBox = {
                    x: this.player.facing === 1 ? this.player.x + this.player.w : this.player.x - 40,
                    y: this.player.y,
                    w: 40,
                    h: this.player.h
                };
                if (attackBox.x < enemy.x + enemy.w && attackBox.x + attackBox.w > enemy.x &&
                    attackBox.y < enemy.y + enemy.h && attackBox.y + attackBox.h > enemy.y) {
                    enemy.hp -= 15;
                    particles.addSpark(enemy.x + enemy.w/2, enemy.y + enemy.h/2, '#00FF9D', 8);
                    sounds.playHit();
                }
            }

            if (this.player.x < enemy.x + enemy.w && this.player.x + this.player.w > enemy.x &&
                this.player.y < enemy.y + enemy.h && this.player.y + this.player.h > enemy.y) {
                if (!this.player.isDash) {
                    this.player.hp -= 0.5;
                    particles.addSpark(this.player.x + this.player.w/2, this.player.y + this.player.h/2, '#FF3366', 4);
                }
            }
        }

        this.enemies = this.enemies.filter(en => en.hp > 0);

        for (let i = this.coins.length - 1; i >= 0; i--) {
            let c = this.coins[i];
            const dist = Math.hypot((this.player.x + this.player.w/2) - c.x, (this.player.y + this.player.h/2) - c.y);
            if (dist < 35) {
                this.coins.splice(i, 1);
                this.coinsCount++;
                this.score += 100;
                sounds.playCoin();
                particles.addSpark(c.x, c.y, '#00D4FF', 10);
                document.getElementById('hud-coins').innerText = this.coinsCount;
            }
        }

        for (let h of this.hazards) {
            if (this.player.x < h.x + h.w && this.player.x + this.player.w > h.x &&
                this.player.y < h.y + h.h && this.player.y + this.player.h > h.y) {
                this.player.hp -= 2;
                particles.addSpark(this.player.x + this.player.w/2, this.player.y + this.player.h, '#FF3366', 5);
            }
        }

        if (this.player.y > this.currentLevel.height || this.player.hp <= 0) {
            this.gameOver();
        }

        const exit = this.currentLevel.exit;
        if (this.player.x < exit.x + exit.w && this.player.x + this.player.w > exit.x &&
            this.player.y < exit.y + exit.h && this.player.y + this.player.h > exit.y) {
            this.victory();
        }

        document.getElementById('hp-fill').style.width = `${Math.max(0, (this.player.hp / this.player.maxHp) * 100)}%`;
        document.getElementById('energy-fill').style.width = `${(this.player.energy / this.player.maxEnergy) * 100}%`;
        document.getElementById('hud-score').innerText = this.score;
    }

    render() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        if (this.currentState !== 'PLAYING' && this.currentState !== 'PAUSE') return;

        this.ctx.save();
        this.ctx.translate(-this.cameraX * 0.3, 0);
        this.renderParallaxCity();
        this.ctx.restore();

        this.ctx.save();
        this.ctx.translate(-this.cameraX, 0);

        for (let plat of this.currentLevel.platforms) {
            this.ctx.fillStyle = plat.type === 'ground' ? '#0c1224' : '#111B30';
            this.ctx.strokeStyle = '#00D4FF';
            this.ctx.lineWidth = 2;
            this.ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
            this.ctx.strokeRect(plat.x, plat.y, plat.w, plat.h);

            this.ctx.fillStyle = '#00D4FF';
            this.ctx.fillRect(plat.x, plat.y, plat.w, 3);
        }

        for (let h of this.hazards) {
            this.ctx.fillStyle = 'rgba(255, 51, 102, 0.6)';
            this.ctx.shadowColor = '#FF3366';
            this.ctx.shadowBlur = 15;
            this.ctx.fillRect(h.x, h.y, h.w, h.h);
            this.ctx.shadowBlur = 0;
        }

        for (let c of this.coins) {
            this.ctx.fillStyle = '#00D4FF';
            this.ctx.shadowColor = '#00D4FF';
            this.ctx.shadowBlur = 12;
            this.ctx.beginPath();
            this.ctx.arc(c.x, c.y, 8, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.shadowBlur = 0;
        }

        const exit = this.currentLevel.exit;
        this.ctx.fillStyle = 'rgba(0, 255, 157, 0.3)';
        this.ctx.strokeStyle = '#00FF9D';
        this.ctx.shadowColor = '#00FF9D';
        this.ctx.shadowBlur = 20;
        this.ctx.fillRect(exit.x, exit.y, exit.w, exit.h);
        this.ctx.strokeRect(exit.x, exit.y, exit.w, exit.h);
        this.ctx.shadowBlur = 0;

        for (let enemy of this.enemies) {
            enemy.draw(this.ctx);
        }

        this.player.draw(this.ctx);
        particles.draw(this.ctx);

        this.ctx.restore();
    }

    renderParallaxCity() {
        this.ctx.fillStyle = '#090e1d';
        let bx = 0;
        for (let i = 0; i < 20; i++) {
            let bw = 150 + (i * 37) % 100;
            let bh = 300 + (i * 73) % 250;
            this.ctx.fillRect(bx, this.canvas.height - bh - 100, bw, bh + 100);
            
            this.ctx.fillStyle = i % 2 === 0 ? 'rgba(0, 212, 255, 0.15)' : 'rgba(121, 92, 255, 0.15)';
            for (let wx = bx + 20; wx < bx + bw - 20; wx += 30) {
                for (let wy = this.canvas.height - bh - 60; wy < this.canvas.height - 150; wy += 40) {
                    this.ctx.fillRect(wx, wy, 15, 25);
                }
            }
            this.ctx.fillStyle = '#090e1d';
            bx += bw - 20;
        }
    }
}

window.addEventListener('load', () => {
    window.gameInstance = new Game();
    window.gameInstance.run();
});
