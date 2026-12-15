/**
 * NEON FALL GUYS — 3D Battle Royale Game Engine
 * Powered by Three.js & WebGL
 */

const CONFIG = {
    gravity: -28,
    playerSpeed: 12,
    playerJump: 10,
    dashSpeed: 22,
    botCount: 31
};

// Game Maps definitions
const MAPS = [
    {
        id: 'sky_run',
        name: 'SKY RUN',
        difficulty: 'ЛЕГКО',
        desc: 'Воздушная трасса с подвесными платформами и батутами.',
        color: 0x00f2fe,
        length: 250
    },
    {
        id: 'spin_city',
        name: 'SPIN CITY',
        difficulty: 'СРЕДНЕ',
        desc: 'Огромные вращающиеся лопасти и лазерные барьеры.',
        color: 0x7f00ff,
        length: 280
    },
    {
        id: 'color_rush',
        name: 'COLOR RUSH',
        difficulty: 'СЛОЖНО',
        desc: 'Исчезающие цветные плитки и провалы в бездну.',
        color: 0xff007f,
        length: 300
    },
    {
        id: 'lava_jump',
        name: 'LAVA JUMP',
        difficulty: 'ЭКСПЕРТ',
        desc: 'Опасные лавовые бассейны и движущиеся платформы.',
        color: 0xf04452,
        length: 320
    },
    {
        id: 'neon_race',
        name: 'NEON RACE',
        difficulty: 'МАСТЕР',
        desc: 'Скоростной автобан с турбо-ускорителями и падающими блоками.',
        color: 0xffd700,
        length: 350
    }
];

// Skins data
const SKINS = [
    { id: 'cyborg', name: 'Неоновый Киборг', icon: '🤖', price: 0, unlocked: true },
    { id: 'ninja', name: 'Кибер Ниндзя', icon: '🥷', price: 500, unlocked: true },
    { id: 'astronaut', name: 'Астронавт', icon: '👨‍🚀', price: 1000, unlocked: true },
    { id: 'alien', name: 'Инопланетянин', icon: '👽', price: 1500, unlocked: false },
    { id: 'demon', name: 'Неоновый Демон', icon: '👹', price: 2000, unlocked: false },
    { id: 'cat', name: 'Кот Киберпанка', icon: '🐱', price: 2500, unlocked: false }
];

class GameEngine {
    constructor() {
        this.state = 'MENU'; // MENU, GARAGE, MAPS, LEADERBOARD, PLAYING, PAUSED, RESULT
        this.currentMap = MAPS[0];
        this.selectedSkin = SKINS[0];
        this.playerColor = 0xff007f;
        
        this.coins = 1250;
        this.trophies = 14;
        this.round = 1;
        this.maxRounds = 3;
        this.roundTimer = 90;
        this.timerInterval = null;
        
        this.participants = [];
        this.player = null;
        this.bots = [];
        this.obstacles = [];
        this.finishLineZ = 250;

        this.input = {
            forward: false,
            backward: false,
            left: false,
            right: false,
            jump: false,
            dash: false,
            joystickX: 0,
            joystickY: 0
        };

        this.initThree();
        this.initUI();
        this.initGarage();
        this.initMaps();
        this.initLeaderboard();
        this.setupEventListeners();
        this.animate = this.animate.bind(this);
        requestAnimationFrame(this.animate);
    }

    initThree() {
        const container = document.getElementById('canvas-container');
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x080b18);
        this.scene.fog = new THREE.FogExp2(0x080b18, 0.008);

        this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(0, 10, -15);

        this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        container.appendChild(this.renderer.domElement);

        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0x00f2fe, 1.2);
        dirLight.position.set(20, 40, -20);
        dirLight.castShadow = true;
        dirLight.shadow.mapSize.width = 2048;
        dirLight.shadow.mapSize.height = 2048;
        this.scene.add(dirLight);

        const pinkLight = new THREE.PointLight(0xff007f, 2, 50);
        pinkLight.position.set(0, 10, 50);
        this.scene.add(pinkLight);

        // Background decorative grid
        const gridHelper = new THREE.GridHelper(600, 100, 0x00f2fe, 0x1b2742);
        gridHelper.position.y = -0.1;
        this.scene.add(gridHelper);

        // Preview scene elements for menu
        this.menuGroup = new THREE.Group();
        this.scene.add(this.menuGroup);
        this.createMenuPreviewScene();

        window.addEventListener('resize', () => this.onWindowResize());
    }

    createMenuPreviewScene() {
        // Decorative rotating platform in menu
        const geo = new THREE.CylinderGeometry(8, 8, 1, 32);
        const mat = new THREE.MeshStandardMaterial({ color: 0x1b2742, emissive: 0x00f2fe, emissiveIntensity: 0.2 });
        const plat = new THREE.Mesh(geo, mat);
        plat.position.set(0, -1, 5);
        this.menuGroup.add(plat);

        // Preview character
        this.previewChar = this.createCharacterMesh(0xff007f);
        this.previewChar.position.set(0, 0.5, 5);
        this.menuGroup.add(this.previewChar);
    }

    createCharacterMesh(colorHex) {
        const group = new THREE.Group();

        // Body (Capsule / Rounded Box)
        const bodyGeo = new THREE.CapsuleGeometry(0.8, 1.2, 8, 16);
        const bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.3, metalness: 0.2 });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.position.y = 1.2;
        body.castShadow = true;
        group.add(body);

        // Visor / Face
        const visorGeo = new THREE.BoxGeometry(1.0, 0.5, 0.6);
        const visorMat = new THREE.MeshStandardMaterial({ color: 0x111318, roughness: 0.1 });
        const visor = new THREE.Mesh(visorGeo, visorMat);
        visor.position.set(0, 1.5, 0.5);
        group.add(visor);

        // Glowing eyes
        const eyeGeo = new THREE.SphereGeometry(0.1, 8, 8);
        const eyeMat = new THREE.MeshBasicMaterial({ color: 0x00f2fe });
        const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
        leftEye.position.set(-0.25, 1.5, 0.8);
        const rightEye = leftEye.clone();
        rightEye.position.x = 0.25;
        group.add(leftEye, rightEye);

        group.scale.set(0.9, 0.9, 0.9);
        return group;
    }

    initUI() {
        // Navigation buttons
        document.getElementById('btn-play').addEventListener('click', () => this.startMatch());
        document.getElementById('btn-garage').addEventListener('click', () => this.switchScreen('screen-garage'));
        document.getElementById('btn-maps').addEventListener('click', () => this.switchScreen('screen-maps'));
        document.getElementById('btn-leaderboard').addEventListener('click', () => this.switchScreen('screen-leaderboard'));
        document.getElementById('btn-start-selected-map').addEventListener('click', () => this.startMatch());
        
        document.querySelectorAll('.btn-back').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const target = e.currentTarget.getAttribute('data-target');
                this.switchScreen(target);
            });
        });

        document.getElementById('btn-pause').addEventListener('click', () => this.pauseGame());
        document.getElementById('btn-resume').addEventListener('click', () => this.resumeGame());
        document.getElementById('btn-restart-match').addEventListener('click', () => this.startMatch());
        document.getElementById('btn-quit-menu').addEventListener('click', () => this.quitToMenu());
        document.getElementById('btn-next-round').addEventListener('click', () => this.nextRound());
        document.getElementById('btn-result-menu').addEventListener('click', () => this.quitToMenu());

        // Keyboard controls
        window.addEventListener('keydown', (e) => this.handleKey(e, true));
        window.addEventListener('keyup', (e) => this.handleKey(e, false));

        // Touch joystick & buttons
        this.initMobileJoystick();
    }

    setupEventListeners() {
        // Additional event listeners hook if needed
    }

    switchScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(screenId).classList.add('active');

        if (screenId === 'screen-menu') {
            this.state = 'MENU';
            this.menuGroup.visible = true;
            if (this.matchGroup) this.matchGroup.visible = false;
            gsap.to(this.camera.position, { x: 0, y: 10, z: -15, duration: 1.5 });
            gsap.to(this.camera.rotation, { x: 0, y: 0, z: 0, duration: 1.5 });
        } else {
            this.menuGroup.visible = false;
        }
    }

    initGarage() {
        const grid = document.getElementById('skins-grid');
        grid.innerHTML = '';

        SKINS.forEach(skin => {
            const card = document.createElement('div');
            card.className = `skin-card ${skin.id === this.selectedSkin.id ? 'active' : ''}`;
            card.innerHTML = `
                <div class="skin-card-icon">${skin.icon}</div>
                <div class="skin-name">${skin.name}</div>
                <button class="btn btn-secondary" style="padding: 8px 12px; font-size: 0.8rem;">${skin.unlocked ? 'ВЫБРАТЬ' : skin.price + ' 🪙'}</button>
            `;
            card.addEventListener('click', () => {
                if (skin.unlocked) {
                    this.selectedSkin = skin;
                    document.getElementById('current-skin-name').innerText = skin.name;
                    document.querySelectorAll('.skin-card').forEach(c => c.classList.remove('active'));
                    card.classList.add('active');
                } else if (this.coins >= skin.price) {
                    this.coins -= skin.price;
                    skin.unlocked = true;
                    this.selectedSkin = skin;
                    document.getElementById('coin-count').innerText = this.coins.toLocaleString();
                    document.getElementById('garage-coins').innerText = this.coins.toLocaleString();
                    this.initGarage();
                }
            });
            grid.appendChild(card);
        });

        // Color swatches
        document.querySelectorAll('.swatch').forEach(swatch => {
            swatch.addEventListener('click', (e) => {
                document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
                e.currentTarget.classList.add('active');
                this.playerColor = parseInt(e.currentTarget.getAttribute('data-color'));
                if (this.previewChar) {
                    this.previewChar.children[0].material.color.setHex(this.playerColor);
                }
            });
        });
    }

    initMaps() {
        const grid = document.getElementById('maps-grid');
        grid.innerHTML = '';

        MAPS.forEach(map => {
            const card = document.createElement('div');
            card.className = `map-card ${map.id === this.currentMap.id ? 'active' : ''}`;
            card.innerHTML = `
                <div class="map-thumb" style="background: linear-gradient(135deg, #11182B, #${map.color.toString(16)})">
                    <span>🗺️</span>
                </div>
                <div class="map-info">
                    <div class="map-name">${map.name}</div>
                    <div class="map-difficulty">Сложность: ${map.difficulty}</div>
                    <p style="font-size: 0.85rem; color: var(--muted);">${map.desc}</p>
                </div>
            `;
            card.addEventListener('click', () => {
                this.currentMap = map;
                document.querySelectorAll('.map-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                document.getElementById('selected-map-badge').innerText = `Выбрано: ${map.name}`;
            });
            grid.appendChild(card);
        });
    }

    initLeaderboard() {
        const list = document.getElementById('leaderboard-list');
        const sampleLeaders = [
            { rank: 1, name: 'CyberKing_99', wins: 42, points: 8400 },
            { rank: 2, name: 'NeonRunner', wins: 38, points: 7600 },
            { rank: 3, name: 'StumblePro', wins: 35, points: 7100 },
            { rank: 4, name: 'GlitchMaster', wins: 29, points: 5900 },
            { rank: 5, name: 'VaporWave', wins: 25, points: 5200 },
            { rank: 6, name: 'Вы (Игрок)', wins: this.trophies, points: this.trophies * 200, isPlayer: true },
            { rank: 7, name: 'Bot_Alpha', wins: 18, points: 3800 },
            { rank: 8, name: 'SpeedyBot', wins: 15, points: 3100 }
        ];

        list.innerHTML = '';
        sampleLeaders.forEach(l => {
            const row = document.createElement('div');
            row.className = `leaderboard-row ${l.isPlayer ? 'player-row' : ''}`;
            row.innerHTML = `
                <span>#${l.rank}</span>
                <span>${l.name}</span>
                <span>${l.wins} 🏆</span>
                <span>${l.points} pts</span>
            `;
            list.appendChild(row);
        });
    }

    startMatch() {
        this.switchScreen('screen-game');
        this.state = 'PLAYING';
        this.round = 1;
        this.roundTimer = 90;
        this.finishLineZ = this.currentMap.length;
        
        if (this.matchGroup) {
            this.scene.remove(this.matchGroup);
        }

        this.matchGroup = new THREE.Group();
        this.scene.add(this.matchGroup);

        this.buildMapGeometry();
        this.spawnParticipants();
        this.startTimer();
    }

    buildMapGeometry() {
        // Track floor
        const floorGeo = new THREE.BoxGeometry(20, 1, this.currentMap.length);
        const floorMat = new THREE.MeshStandardMaterial({ color: 0x161b2e, roughness: 0.8 });
        const floor = new THREE.Mesh(floorGeo, floorMat);
        floor.position.set(0, -0.5, this.currentMap.length / 2);
        floor.receiveShadow = true;
        this.matchGroup.add(floor);

        // Start & Finish lines
        const startGeo = new THREE.BoxGeometry(20, 0.1, 3);
        const startMat = new THREE.MeshBasicMaterial({ color: 0x00f2fe });
        const startLine = new THREE.Mesh(startGeo, startMat);
        startLine.position.set(0, 0.05, 5);
        this.matchGroup.add(startLine);

        const finishGeo = new THREE.BoxGeometry(20, 0.1, 5);
        const finishMat = new THREE.MeshBasicMaterial({ color: 0xffd700 });
        const finishLine = new THREE.Mesh(finishGeo, finishMat);
        finishLine.position.set(0, 0.05, this.finishLineZ);
        this.matchGroup.add(finishLine);

        // Procedural Obstacles based on map
        this.obstacles = [];
        for (let z = 30; z < this.finishLineZ - 20; z += 35) {
            if (this.currentMap.id === 'spin_city' || this.currentMap.id === 'neon_race') {
                // Rotating obstacle
                const spinnerGeo = new THREE.BoxGeometry(14, 0.8, 1.5);
                const spinnerMat = new THREE.MeshStandardMaterial({ color: 0xf04452, emissive: 0xf04452, emissiveIntensity: 0.4 });
                const spinner = new THREE.Mesh(spinnerGeo, spinnerMat);
                spinner.position.set(0, 1, z);
                spinner.castShadow = true;
                this.matchGroup.add(spinner);
                this.obstacles.push({ mesh: spinner, type: 'spinner', speed: 2 + Math.random() * 2 });
            } else if (this.currentMap.id === 'color_rush') {
                // Moving barriers
                const wallGeo = new THREE.BoxGeometry(6, 3, 1);
                const wallMat = new THREE.MeshStandardMaterial({ color: 0x7f00ff, roughness: 0.2 });
                const wall = new THREE.Mesh(wallGeo, wallMat);
                wall.position.set((Math.random() - 0.5) * 10, 1.5, z);
                wall.castShadow = true;
                this.matchGroup.add(wall);
                this.obstacles.push({ mesh: wall, type: 'slider', range: 6, speed: 3, offset: Math.random() * 10 });
            } else {
                // Standard barrier blocks
                const blockGeo = new THREE.BoxGeometry(4, 2, 2);
                const blockMat = new THREE.MeshStandardMaterial({ color: 0x8b5cf6 });
                const block = new THREE.Mesh(blockGeo, blockMat);
                block.position.set((Math.random() - 0.5) * 12, 1, z);
                block.castShadow = true;
                this.matchGroup.add(block);
                this.obstacles.push({ mesh: block, type: 'static' });
            }
        }
    }

    spawnParticipants() {
        this.participants = [];
        const botNames = ['CyberBot', 'Speedy', 'NeonRunner', 'StumbleAI', 'Glitch', 'RunnerX', 'Turbo', 'Apex', 'Pixel', 'Vector', 'Zeta', 'Omega', 'Nitro', 'Bolt', 'Flash', 'Dash', 'Pulse', 'Sonic', 'Rider', 'Ghost', 'Shadow', 'Storm', 'Blaze', 'Spark', 'Comet', 'Meteor', 'Nova', 'Titan', 'Atlas', 'Quantum', 'Matrix'];

        // Spawn Player
        const playerMesh = this.createCharacterMesh(this.playerColor);
        playerMesh.position.set(0, 0, 0);
        this.matchGroup.add(playerMesh);

        this.player = {
            mesh: playerMesh,
            isPlayer: true,
            name: 'Вы',
            x: 0,
            z: 0,
            vy: 0,
            speed: CONFIG.playerSpeed,
            finished: false,
            finishTime: 0
        };
        this.participants.push(this.player);

        // Spawn 31 Bots
        for (let i = 0; i < CONFIG.botCount; i++) {
            const botMesh = this.createCharacterMesh(Math.random() * 0xffffff);
            const startX = (Math.random() - 0.5) * 14;
            const startZ = -Math.random() * 8;
            botMesh.position.set(startX, 0, startZ);
            this.matchGroup.add(botMesh);

            const bot = {
                mesh: botMesh,
                isPlayer: false,
                name: botNames[i % botNames.length] + (i + 1),
                x: startX,
                z: startZ,
                vy: 0,
                speed: 9 + Math.random() * 4,
                targetX: (Math.random() - 0.5) * 12,
                decisionTimer: 0,
                finished: false,
                finishTime: 0
            };
            this.participants.push(bot);
            this.bots.push(bot);
        }
    }

    startTimer() {
        if (this.timerInterval) clearInterval(this.timerInterval);
        this.timerInterval = setInterval(() => {
            if (this.state === 'PLAYING') {
                this.roundTimer--;
                const mins = String(Math.floor(this.roundTimer / 60)).padStart(2, '0');
                const secs = String(this.roundTimer % 60).padStart(2, '0');
                document.getElementById('hud-timer').innerText = `${mins}:${secs}`;

                if (this.roundTimer <= 0 || this.player.finished) {
                    this.finishRound();
                }
            }
        }, 1000);
    }

    handleKey(e, isDown) {
        switch (e.code) {
            case 'KeyW':
            case 'ArrowUp':
                this.input.forward = isDown;
                break;
            case 'KeyS':
            case 'ArrowDown':
                this.input.backward = isDown;
                break;
            case 'KeyA':
            case 'ArrowLeft':
                this.input.left = isDown;
                break;
            case 'KeyD':
            case 'ArrowRight':
                this.input.right = isDown;
                break;
            case 'Space':
                if (isDown && !this.input.jump && this.player && this.player.mesh.position.y <= 0.1) {
                    this.player.vy = CONFIG.playerJump;
                }
                this.input.jump = isDown;
                break;
            case 'ShiftLeft':
            case 'ShiftRight':
                this.input.dash = isDown;
                break;
        }
    }

    initMobileJoystick() {
        const area = document.getElementById('joystick-area');
        const stick = document.getElementById('joystick-stick');
        let active = false;
        let startX = 0, startY = 0;

        area.addEventListener('pointerdown', (e) => {
            active = true;
            startX = e.clientX;
            startY = e.clientY;
        });

        window.addEventListener('pointermove', (e) => {
            if (!active) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            const dist = Math.min(50, Math.sqrt(dx * dx + dy * dy));
            const angle = Math.atan2(dy, dx);

            const sX = Math.cos(angle) * dist;
            const sY = Math.sin(angle) * dist;
            stick.style.transform = `translate(${sX}px, ${sY}px)`;

            this.input.joystickX = sX / 50;
            this.input.joystickY = -sY / 50;
        });

        window.addEventListener('pointerup', () => {
            if (!active) return;
            active = false;
            stick.style.transform = `translate(0px, 0px)`;
            this.input.joystickX = 0;
            this.input.joystickY = 0;
        });

        document.getElementById('btn-touch-jump').addEventListener('click', () => {
            if (this.player && this.player.mesh.position.y <= 0.1) {
                this.player.vy = CONFIG.playerJump;
            }
        });
    }

    updateGame(dt) {
        if (this.state !== 'PLAYING') return;

        // Player movement
        let moveX = 0;
        let moveZ = 0;

        if (this.input.forward || this.input.joystickY > 0) moveZ += 1;
        if (this.input.backward || this.input.joystickY < 0) moveZ -= 1;
        if (this.input.left || this.input.joystickX < 0) moveX -= 1;
        if (this.input.right || this.input.joystickX > 0) moveX += 1;

        const currentSpeed = this.input.dash ? CONFIG.dashSpeed : CONFIG.playerSpeed;

        if (!this.player.finished) {
            this.player.mesh.position.x += moveX * currentSpeed * dt;
            this.player.mesh.position.z += moveZ * currentSpeed * dt;

            // Boundaries
            this.player.mesh.position.x = Math.max(-9, Math.min(9, this.player.mesh.position.x));
            this.player.mesh.position.z = Math.max(0, Math.min(this.finishLineZ, this.player.mesh.position.z));

            // Gravity & Jump
            this.player.vy += CONFIG.gravity * dt;
            this.player.mesh.position.y += this.player.vy * dt;

            if (this.player.mesh.position.y < 0) {
                this.player.mesh.position.y = 0;
                this.player.vy = 0;
            }

            // Check finish
            if (this.player.mesh.position.z >= this.finishLineZ) {
                this.player.finished = true;
                this.player.finishTime = this.roundTimer;
            }
        }

        // Update Bots AI
        this.bots.forEach((bot, index) => {
            if (bot.finished) return;

            bot.decisionTimer += dt;
            if (bot.decisionTimer > 1.5) {
                bot.decisionTimer = 0;
                bot.targetX = (Math.random() - 0.5) * 12;
                if (Math.random() < 0.15) bot.vy = CONFIG.playerJump;
            }

            // Move towards finish
            bot.z += bot.speed * dt;
            if (bot.mesh.position.x < bot.targetX) bot.x += 3 * dt;
            if (bot.mesh.position.x > bot.targetX) bot.x -= 3 * dt;

            bot.mesh.position.x = Math.max(-9, Math.min(9, bot.x));
            bot.mesh.position.z = bot.z;

            // Jump gravity
            bot.vy += CONFIG.gravity * dt;
            bot.mesh.position.y += bot.vy * dt;
            if (bot.mesh.position.y < 0) {
                bot.mesh.position.y = 0;
                bot.vy = 0;
            }

            if (bot.mesh.position.z >= this.finishLineZ) {
                bot.finished = true;
            }
        });

        // Update Obstacles
        this.obstacles.forEach((obs, idx) => {
            if (obs.type === 'spinner') {
                obs.mesh.rotation.y += obs.speed * dt;
            } else if (obs.type === 'slider') {
                obs.mesh.position.x = Math.sin(Date.now() * 0.003 * obs.speed + obs.offset) * obs.range;
            }

            // Simple collision check with player
            const dist = obs.mesh.position.distanceTo(this.player.mesh.position);
            if (dist < 2.0) {
                // Knockback
                this.player.mesh.position.z = Math.max(0, this.player.mesh.position.z - 4);
            }
        });

        // Camera follow player smoothly
        const targetCamPos = new THREE.Vector3(
            this.player.mesh.position.x,
            this.player.mesh.position.y + 6,
            this.player.mesh.position.z - 12
        );
        this.camera.position.lerp(targetCamPos, 0.1);
        this.camera.lookAt(
            this.player.mesh.position.x,
            this.player.mesh.position.y + 1,
            this.player.mesh.position.z + 4
        );

        // Update HUD Progress & Leaderboard
        const progressPercent = Math.min(100, (this.player.mesh.position.z / this.finishLineZ) * 100);
        document.getElementById('progress-fill').style.width = `${progressPercent}%`;
        document.getElementById('progress-icon').style.left = `${progressPercent}%`;

        // Sort participants by Z position
        this.participants.sort((a, b) => b.mesh.position.z - a.mesh.position.z);
        const aliveCount = this.participants.filter(p => !p.finished || p.mesh.position.z >= this.finishLineZ).length;
        document.getElementById('hud-alive').innerText = `${aliveCount} / 32`;

        // Update live leaderboard UI
        const liveList = document.getElementById('live-leaderboard-list');
        liveList.innerHTML = '';
        this.participants.slice(0, 5).forEach((p, idx) => {
            const li = document.createElement('li');
            li.innerHTML = `<span>${idx + 1}. ${p.name}</span> <span>${Math.floor(p.z || p.mesh.position.z)}m</span>`;
            liveList.appendChild(li);
        });

        // Check round end
        if (this.player.finished || this.participants.filter(p => p.finished).length >= 16) {
            this.finishRound();
        }
    }

    finishRound() {
        if (this.state !== 'PLAYING') return;
        this.state = 'RESULT';
        if (this.timerInterval) clearInterval(this.timerInterval);

        // Determine rank
        const playerRank = this.participants.findIndex(p => p === this.player) + 1;
        const isVictory = playerRank <= 16;

        const modal = document.getElementById('modal-result');
        modal.classList.add('active');

        if (isVictory) {
            document.getElementById('result-icon').innerText = '🏆';
            document.getElementById('result-title').innerText = playerRank === 1 ? 'ПОБЕДА!' : 'РАУНД ПРОЙДЕН!';
            document.getElementById('result-desc').innerText = `Вы заняли ${playerRank} место и прошли в следующий раунд!`;
            document.getElementById('res-coins').innerText = `+${(33 - playerRank) * 20} 🪙`;
            document.getElementById('res-trophies').innerText = `+${playerRank === 1 ? 3 : 1} 🏆`;
            
            this.coins += (33 - playerRank) * 20;
            if (playerRank === 1) this.trophies += 3;
            document.getElementById('coin-count').innerText = this.coins.toLocaleString();
        } else {
            document.getElementById('result-icon').innerText = '💀';
            document.getElementById('result-title').innerText = 'ВЫБЫЛ!';
            document.getElementById('result-desc').innerText = `Вы заняли ${playerRank} место. Попробуйте еще раз!`;
            document.getElementById('res-coins').innerText = '+50 🪙';
            document.getElementById('res-trophies').innerText = '0 🏆';
            this.coins += 50;
        }
    }

    nextRound() {
        document.getElementById('modal-result').classList.remove('active');
        if (this.round < this.maxRounds) {
            this.round++;
            document.getElementById('hud-round').innerText = `${this.round} / ${this.maxRounds}`;
            this.startMatch();
        } else {
            this.quitToMenu();
        }
    }

    pauseGame() {
        if (this.state === 'PLAYING') {
            this.state = 'PAUSED';
            document.getElementById('modal-pause').classList.add('active');
        }
    }

    resumeGame() {
        if (this.state === 'PAUSED') {
            this.state = 'PLAYING';
            document.getElementById('modal-pause').classList.remove('active');
        }
    }

    quitToMenu() {
        if (this.timerInterval) clearInterval(this.timerInterval);
        document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
        if (this.matchGroup) {
            this.scene.remove(this.matchGroup);
            this.matchGroup = null;
        }
        this.switchScreen('screen-menu');
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate(time) {
        requestAnimationFrame(this.animate);
        const dt = 0.016;

        if (this.state === 'MENU' && this.previewChar) {
            this.previewChar.rotation.y += 0.01;
        }

        this.updateGame(dt);
        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize game on load
window.addEventListener('DOMContentLoaded', () => {
    window.game = new GameEngine();
});
