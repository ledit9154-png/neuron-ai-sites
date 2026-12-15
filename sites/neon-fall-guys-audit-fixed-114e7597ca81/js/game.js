/**
 * NEON FALL GUYS - Full 3D Arcade Game Engine
 * Three.js Implementation with robust UI, Bot AI and Controls
 */

const GameState = {
    MENU: 'MENU',
    PLAYING: 'PLAYING',
    PAUSED: 'PAUSED',
    RESULTS: 'RESULTS'
};

class GameApp {
    constructor() {
        this.state = GameState.MENU;
        this.currentMap = 'sky';
        this.selectedCharacter = 'neon_blue';
        this.coins = 2500;
        this.round = 1;
        this.totalRounds = 3;
        this.timer = 90;
        this.timerInterval = null;
        
        // Player stats
        this.playerScore = 0;
        this.finishTime = 0;
        
        // Three.js core
        this.container = document.getElementById('canvas-container');
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        
        // Entities
        this.player = null;
        this.bots = [];
        this.obstacles = [];
        this.platforms = [];
        this.finishLineZ = -300;
        
        // Input state
        this.keys = { w: false, a: false, s: false, d: false, space: false, shift: false };
        this.joystickVector = { x: 0, y: 0 };
        
        this.initThree();
        this.initUI();
        this.initListeners();
        this.animate = this.animate.bind(this);
        requestAnimationFrame(this.animate);
    }

    initThree() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x080B18);
        this.scene.fog = new THREE.FogExp2(0x080B18, 0.005);

        this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(0, 10, 15);

        this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.container.appendChild(this.renderer.domElement);

        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0x22D3EE, 1.2);
        dirLight.position.set(20, 40, 20);
        dirLight.castShadow = true;
        this.scene.add(dirLight);

        const pointLight = new THREE.PointLight(0xF472B6, 2, 50);
        pointLight.position.set(0, 10, -50);
        this.scene.add(pointLight);

        this.buildMap(this.currentMap);
    }

    buildMap(mapType) {
        // Clear existing map entities
        this.platforms.forEach(p => this.scene.remove(p));
        this.obstacles.forEach(o => this.scene.remove(o));
        if (this.player && this.player.mesh) this.scene.remove(this.player.mesh);
        this.bots.forEach(b => this.scene.remove(b.mesh));
        
        this.platforms = [];
        this.obstacles = [];
        this.bots = [];

        // Ground track
        const trackLength = 350;
        this.finishLineZ = -trackLength;

        let trackColor = 0x11182B;
        if (mapType === 'lava') trackColor = 0x1f1313;
        if (mapType === 'neon') trackColor = 0x18112b;

        const trackGeo = new THREE.BoxGeometry(16, 1, trackLength);
        const trackMat = new THREE.MeshStandardMaterial({ 
            color: trackColor, 
            roughness: 0.3,
            metalness: 0.8
        });
        const track = new THREE.Mesh(trackGeo, trackMat);
        track.position.set(0, -0.5, -trackLength / 2);
        track.receiveShadow = true;
        this.scene.add(track);
        this.platforms.push(track);

        // Neon grid lines on track
        for (let z = 0; z > -trackLength; z -= 20) {
            const lineGeo = new THREE.BoxGeometry(14, 0.1, 1);
            const lineMat = new THREE.MeshBasicMaterial({ color: mapType === 'lava' ? 0xEF4444 : 0x22D3EE });
            const line = new THREE.Mesh(lineGeo, lineMat);
            line.position.set(0, 0.05, z);
            this.scene.add(line);
            this.obstacles.push(line);
        }

        // Procedural Obstacles based on map
        for (let z = -30; z > -trackLength + 20; z -= 35) {
            const obsType = Math.random();
            if (obsType > 0.4 || mapType === 'spin') {
                // Rotating hammer / bar
                const barGeo = new THREE.BoxGeometry(10, 0.8, 1.5);
                const barMat = new THREE.MeshStandardMaterial({ color: 0xF472B6, emissive: 0xF472B6, emissiveIntensity: 0.4 });
                const bar = new THREE.Mesh(barGeo, barMat);
                bar.position.set(0, 1, z);
                bar.userData = { rotating: true, speed: 0.03 + Math.random() * 0.03 };
                this.scene.add(bar);
                this.obstacles.push(bar);
            } else {
                // Jump barriers
                const wallGeo = new THREE.BoxGeometry(14, 2, 1);
                const wallMat = new THREE.MeshStandardMaterial({ color: mapType === 'lava' ? 0xEF4444 : 0x8B5CF6, roughness: 0.2 });
                const wall = new THREE.Mesh(wallGeo, wallMat);
                wall.position.set((Math.random() - 0.5) * 6, 1, z);
                this.scene.add(wall);
                this.obstacles.push(wall);
            }
        }

        // Finish Arch
        const archGeo = new THREE.BoxGeometry(18, 6, 2);
        const archMat = new THREE.MeshStandardMaterial({ color: 0xFFD700, emissive: 0xFFD700, emissiveIntensity: 0.6 });
        const arch = new THREE.Mesh(archGeo, archMat);
        arch.position.set(0, 3, this.finishLineZ);
        this.scene.add(arch);
        this.obstacles.push(arch);

        // Create Player based on selection
        let playerColor = 0x22D3EE;
        if (this.selectedCharacter === 'cyber_pink') playerColor = 0xF472B6;
        if (this.selectedCharacter === 'gold_rush') playerColor = 0xFFD700;
        if (this.selectedCharacter === 'toxic_green') playerColor = 0x10B981;

        this.player = this.createCharacter(playerColor, true, 0, 0, 5);

        // Create 31 Bots
        const botNames = ['CyberBoy', 'NeonRunner', 'Glitch99', 'PixelQueen', 'TurboBot', 'MegaJumper', 'SwiftZX', 'AlphaFall', 'BetaStumble', 'ZetaDash'];
        for (let i = 0; i < 31; i++) {
            const randomColor = Math.random() * 0xffffff;
            const startX = (Math.random() - 0.5) * 12;
            const startZ = 5 + Math.random() * 10;
            const bot = this.createCharacter(randomColor, false, startX, 0, startZ);
            bot.name = botNames[i % botNames.length] + '_' + i;
            bot.speed = 0.12 + Math.random() * 0.08;
            bot.jumpTimer = Math.random() * 100;
            this.bots.push(bot);
        }
    }

    createCharacter(colorHex, isPlayer, x, y, z) {
        const group = new THREE.Group();
        
        // Jelly bean body
        const bodyGeo = new THREE.CapsuleGeometry(0.8, 1.2, 8, 16);
        const bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.2, metalness: 0.1 });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.position.y = 1.2;
        body.castShadow = true;
        group.add(body);

        // Eyesvisor
        const visorGeo = new THREE.BoxGeometry(1, 0.4, 0.8);
        const visorMat = new THREE.MeshStandardMaterial({ color: 0x080B18, roughness: 0.1 });
        const visor = new THREE.Mesh(visorGeo, visorMat);
        visor.position.set(0, 1.6, 0.4);
        group.add(visor);

        group.position.set(x, y, z);
        this.scene.add(group);

        return {
            mesh: group,
            isPlayer: isPlayer,
            velocity: new THREE.Vector3(0, 0, 0),
            speed: 0.18,
            isJumping: false,
            finished: false
        };
    }

    initUI() {
        const showScreen = (screenId) => {
            document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
            document.getElementById('game-hud').classList.remove('active');
            
            if (screenId === 'hud') {
                document.getElementById('game-hud').classList.add('active');
            } else {
                const target = document.getElementById(screenId);
                if (target) target.classList.add('active');
            }
        };

        const bindClick = (id, callback) => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('click', (e) => {
                    e.preventDefault();
                    callback();
                });
            }
        };

        bindClick('btn-play', () => {
            showScreen('hud');
            this.startGame();
        });

        bindClick('btn-map', () => showScreen('map-modal'));
        bindClick('btn-close-map', () => showScreen('main-menu'));
        
        bindClick('btn-character', () => showScreen('character-modal'));
        bindClick('btn-close-char', () => showScreen('main-menu'));

        bindClick('btn-garage', () => showScreen('garage-modal'));
        bindClick('btn-close-garage', () => showScreen('main-menu'));

        bindClick('btn-settings', () => showScreen('settings-modal'));
        bindClick('btn-close-settings', () => showScreen('main-menu'));

        bindClick('btn-pause', () => {
            this.pauseGame();
            showScreen('pause-modal');
        });

        bindClick('btn-resume', () => {
            showScreen('hud');
            this.resumeGame();
        });

        bindClick('btn-restart', () => {
            showScreen('hud');
            this.startGame();
        });

        bindClick('btn-quit', () => {
            showScreen('main-menu');
            this.state = GameState.MENU;
        });

        bindClick('btn-mainmenu', () => {
            showScreen('main-menu');
            this.state = GameState.MENU;
        });

        // Map selection cards
        document.querySelectorAll('.map-card').forEach(card => {
            card.addEventListener('click', () => {
                document.querySelectorAll('.map-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                this.currentMap = card.getAttribute('data-map');
                document.getElementById('current-map-label').innerText = card.querySelector('h3').innerText;
                this.buildMap(this.currentMap);
            });
        });

        // Character selection cards
        document.querySelectorAll('.char-card').forEach(card => {
            card.addEventListener('click', () => {
                document.querySelectorAll('.char-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                this.selectedCharacter = card.getAttribute('data-char');
            });
        });

        // Garage buy buttons
        document.querySelectorAll('.btn-buy').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const price = parseInt(btn.getAttribute('data-price'));
                if (this.coins >= price) {
                    this.coins -= price;
                    document.getElementById('player-coins').innerText = this.coins;
                    btn.outerHTML = '<span class="status-tag">Куплено</span>';
                } else {
                    alert('Недостаточно монет!');
                }
            });
        });

        // Mobile & Touch controls
        const jumpBtn = document.getElementById('btn-jump');
        if (jumpBtn) {
            jumpBtn.addEventListener('touchstart', (e) => { e.preventDefault(); this.playerJump(); });
            jumpBtn.addEventListener('click', (e) => { e.preventDefault(); this.playerJump(); });
        }

        const dashBtn = document.getElementById('btn-dash');
        if (dashBtn) {
            dashBtn.addEventListener('touchstart', (e) => { e.preventDefault(); this.playerDash(); });
            dashBtn.addEventListener('click', (e) => { e.preventDefault(); this.playerDash(); });
        }

        this.initJoystick();
    }

    initJoystick() {
        const base = document.getElementById('joystick-base');
        const stick = document.getElementById('joystick-stick');
        const area = document.getElementById('joystick-area');
        if (!base || !stick || !area) return;

        let active = false;
        let center = { x: 0, y: 0 };

        const startMove = (clientX, clientY) => {
            active = true;
            const rect = base.getBoundingClientRect();
            center.x = rect.left + rect.width / 2;
            center.y = rect.top + rect.height / 2;
        };

        const handleMove = (clientX, clientY) => {
            if (!active) return;
            const dx = clientX - center.x;
            const dy = clientY - center.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const maxRadius = 40;

            const angle = Math.atan2(dy, dx);
            const cappedDist = Math.min(dist, maxRadius);

            const nx = Math.cos(angle) * cappedDist;
            const ny = Math.sin(angle) * cappedDist;

            stick.style.transform = `translate(${nx}px, ${ny}px)`;

            this.joystickVector.x = nx / maxRadius;
            this.joystickVector.y = ny / maxRadius;
        };

        const endMove = () => {
            active = false;
            stick.style.transform = `translate(0px, 0px)`;
            this.joystickVector.x = 0;
            this.joystickVector.y = 0;
        };

        area.addEventListener('touchstart', (e) => { startMove(e.touches[0].clientX, e.touches[0].clientY); });
        window.addEventListener('touchmove', (e) => { if(e.touches.length > 0) handleMove(e.touches[0].clientX, e.touches[0].clientY); });
        window.addEventListener('touchend', endMove);

        area.addEventListener('mousedown', (e) => { startMove(e.clientX, e.clientY); });
        window.addEventListener('mousemove', (e) => { handleMove(e.clientX, e.clientY); });
        window.addEventListener('mouseup', endMove);
    }

    initListeners() {
        window.addEventListener('keydown', (e) => {
            if (e.code === 'KeyW' || e.code === 'ArrowUp') this.keys.w = true;
            if (e.code === 'KeyS' || e.code === 'ArrowDown') this.keys.s = true;
            if (e.code === 'KeyA' || e.code === 'ArrowLeft') this.keys.a = true;
            if (e.code === 'KeyD' || e.code === 'ArrowRight') this.keys.d = true;
            if (e.code === 'Space') { e.preventDefault(); this.playerJump(); }
            if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') this.playerDash();
        });

        window.addEventListener('keyup', (e) => {
            if (e.code === 'KeyW' || e.code === 'ArrowUp') this.keys.w = false;
            if (e.code === 'KeyS' || e.code === 'ArrowDown') this.keys.s = false;
            if (e.code === 'KeyA' || e.code === 'ArrowLeft') this.keys.a = false;
            if (e.code === 'KeyD' || e.code === 'ArrowRight') this.keys.d = false;
        });

        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    playerJump() {
        if (this.state === GameState.PLAYING && !this.player.isJumping) {
            this.player.velocity.y = 0.25;
            this.player.isJumping = true;
        }
    }

    playerDash() {
        if (this.state === GameState.PLAYING) {
            this.player.velocity.z -= 0.6;
        }
    }

    startGame() {
        this.state = GameState.PLAYING;
        this.round = 1;
        this.timer = 90;
        document.getElementById('hud-round').innerText = `${this.round} / ${this.totalRounds}`;
        
        if (this.timerInterval) clearInterval(this.timerInterval);
        this.timerInterval = setInterval(() => {
            if (this.state === GameState.PLAYING) {
                this.timer--;
                const mins = String(Math.floor(this.timer / 60)).padStart(2, '0');
                const secs = String(this.timer % 60).padStart(2, '0');
                document.getElementById('hud-timer').innerText = `${mins}:${secs}`;
                if (this.timer <= 0) {
                    this.endGame(false);
                }
            }
        }, 1000);

        this.buildMap(this.currentMap);
    }

    pauseGame() {
        this.state = GameState.PAUSED;
    }

    resumeGame() {
        this.state = GameState.PLAYING;
    }

    endGame(won) {
        this.state = GameState.RESULTS;
        if (this.timerInterval) clearInterval(this.timerInterval);
        
        const resModal = document.getElementById('results-modal');
        const title = document.getElementById('result-title');
        const subtitle = document.getElementById('result-subtitle');
        const coinsSpan = document.getElementById('earned-coins');

        if (won) {
            title.innerText = 'ПОБЕДА!';
            subtitle.innerText = 'Вы заняли 1 место в финале!';
            coinsSpan.innerText = '+500';
            this.coins += 500;
            document.getElementById('player-highscore').innerText = '1 место';
        } else {
            title.innerText = 'ВЫБЫВАНИЕ';
            subtitle.innerText = 'Вы не успели к финишу!';
            coinsSpan.innerText = '+100';
            this.coins += 100;
        }
        document.getElementById('player-coins').innerText = this.coins;
        resModal.classList.add('active');
    }

    animate() {
        requestAnimationFrame(this.animate);

        if (this.state === GameState.PLAYING) {
            // Rotate obstacles
            this.obstacles.forEach(obs => {
                if (obs.userData && obs.userData.rotating) {
                    obs.rotation.y += obs.userData.speed;
                }
            });

            // Player movement
            let moveX = 0;
            let moveZ = 0;

            if (this.keys.w || this.joystickVector.y < -0.2) moveZ = -1;
            if (this.keys.s || this.joystickVector.y > 0.2) moveZ = 1;
            if (this.keys.a || this.joystickVector.x < -0.2) moveX = -1;
            if (this.keys.d || this.joystickVector.x > 0.2) moveX = 1;

            if (moveX !== 0 || moveZ !== 0) {
                const dir = new THREE.Vector3(moveX, 0, moveZ).normalize();
                this.player.mesh.position.x += dir.x * this.player.speed;
                this.player.mesh.position.z += dir.z * this.player.speed;
                this.player.mesh.rotation.y = Math.atan2(dir.x, dir.z);
            }

            // Gravity & Jumping
            this.player.velocity.y -= 0.012;
            this.player.mesh.position.y += this.player.velocity.y;
            if (this.player.mesh.position.y <= 0) {
                this.player.mesh.position.y = 0;
                this.player.velocity.y = 0;
                this.player.isJumping = false;
            }

            // Bounds
            this.player.mesh.position.x = Math.max(-7, Math.min(7, this.player.mesh.position.x));

            // Camera follow
            this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, this.player.mesh.position.x, 0.1);
            this.camera.position.z = THREE.MathUtils.lerp(this.camera.position.z, this.player.mesh.position.z + 10, 0.1);
            this.camera.position.y = THREE.MathUtils.lerp(this.camera.position.y, this.player.mesh.position.y + 6, 0.1);
            this.camera.lookAt(this.player.mesh.position.x, this.player.mesh.position.y + 1, this.player.mesh.position.z);

            // Bot AI logic
            let playersAhead = 1;
            this.bots.forEach(bot => {
                bot.mesh.position.z -= bot.speed;
                
                // AI dodging obstacles slightly
                if (Math.random() < 0.02) {
                    bot.mesh.position.x += (Math.random() - 0.5) * 0.5;
                    bot.mesh.position.x = Math.max(-7, Math.min(7, bot.mesh.position.x));
                }

                // AI jumping
                bot.jumpTimer--;
                if (bot.jumpTimer <= 0) {
                    bot.velocity.y = 0.2;
                    bot.jumpTimer = 60 + Math.random() * 60;
                }
                bot.velocity.y -= 0.012;
                bot.mesh.position.y += bot.velocity.y;
                if (bot.mesh.position.y <= 0) {
                    bot.mesh.position.y = 0;
                    bot.velocity.y = 0;
                }

                if (bot.mesh.position.z < this.player.mesh.position.z) {
                    playersAhead++;
                }

                // Check bot win
                if (bot.mesh.position.z <= this.finishLineZ) {
                    this.endGame(false);
                }
            });

            // Update HUD Position & Progress
            document.getElementById('hud-pos').innerText = `${playersAhead} / 32`;
            const progress = Math.min(100, Math.max(0, ((5 - this.player.mesh.position.z) / (5 - this.finishLineZ)) * 100));
            document.getElementById('progress-indicator').style.width = `${progress}%`;

            // Check player win
            if (this.player.mesh.position.z <= this.finishLineZ) {
                this.endGame(true);
            }
        }

        this.renderer.render(this.scene, this.camera);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.gameApp = new GameApp();
});