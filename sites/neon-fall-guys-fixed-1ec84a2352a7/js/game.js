/* NEON FALL GUYS - Игровой движок (Three.js + Полный игровой процесс + 31 Бот) */

const State = {
    MENU: 'MENU',
    MAPS: 'MAPS',
    GARAGE: 'GARAGE',
    SETTINGS: 'SETTINGS',
    PLAYING: 'PLAYING',
    GAMEOVER: 'GAMEOVER'
};

class GameApp {
    constructor() {
        this.currentState = State.MENU;
        this.canvas = document.getElementById('game-canvas');
        
        // Игровые параметры
        this.selectedMap = 'sky_run';
        this.playerColor = 0x00f0ff;
        this.coins = 2500;
        this.wins = 12;
        
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.clock = new THREE.Clock();
        
        this.player = null;
        this.bots = [];
        this.obstacles = [];
        this.platforms = [];
        
        this.matchTime = 90;
        this.timerInterval = null;
        this.totalPlayers = 32;
        this.activePlayersCount = 32;
        this.finishLineZ = -300;
        
        // Управление
        this.keys = { w: false, a: false, s: false, d: false, shift: false, space: false };
        this.joystickData = { active: false, x: 0, y: 0 };
        
        this.initDOM();
        this.initThreeBackground();
        this.initEvents();
        this.switchScreen(State.MENU);
    }

    initDOM() {
        this.screens = {
            [State.MENU]: document.getElementById('menu-screen'),
            [State.MAPS]: document.getElementById('maps-screen'),
            [State.GARAGE]: document.getElementById('garage-screen'),
            [State.SETTINGS]: document.getElementById('settings-screen'),
            [State.PLAYING]: document.getElementById('hud-screen'),
            [State.GAMEOVER]: document.getElementById('gameover-screen')
        };

        // Кнопки меню
        document.getElementById('btn-play').addEventListener('click', () => this.startMatch());
        document.getElementById('btn-maps').addEventListener('click', () => this.switchScreen(State.MAPS));
        document.getElementById('btn-garage').addEventListener('click', () => this.switchScreen(State.GARAGE));
        document.getElementById('btn-settings').addEventListener('click', () => this.switchScreen(State.SETTINGS));

        // Кнопки возврата
        document.getElementById('btn-maps-back').addEventListener('click', () => this.switchScreen(State.MENU));
        document.getElementById('btn-garage-back').addEventListener('click', () => this.switchScreen(State.MENU));
        document.getElementById('btn-settings-back').addEventListener('click', () => this.switchScreen(State.MENU));

        // Кнопки конца игры
        document.getElementById('btn-restart').addEventListener('click', () => this.startMatch());
        document.getElementById('btn-menu').addEventListener('click', () => this.switchScreen(State.MENU));

        // Карты
        document.querySelectorAll('.map-card').forEach(card => {
            card.addEventListener('click', (e) => {
                document.querySelectorAll('.map-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.selectedMap = card.dataset.map;
            });
        });

        // Костюмы
        document.querySelectorAll('.costume-card').forEach(card => {
            card.addEventListener('click', (e) => {
                document.querySelectorAll('.costume-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.playerColor = parseInt(card.dataset.color);
                if (this.player && this.player.mesh) {
                    this.player.mesh.children[0].material.color.setHex(this.playerColor);
                }
            });
        });

        // Клавиатура
        window.addEventListener('keydown', (e) => this.handleKey(e, true));
        window.addEventListener('keyup', (e) => this.handleKey(e, false));

        // Мобильный джойстик
        this.initJoystick();
        document.getElementById('btn-mobile-jump').addEventListener('click', () => {
            if (this.player) this.player.jump();
        });
        document.getElementById('btn-mobile-dash').addEventListener('click', () => {
            if (this.player) this.player.dash();
        });

        // Resize
        window.addEventListener('resize', () => this.onWindowResize());
    }

    switchScreen(state) {
        this.currentState = state;
        Object.keys(this.screens).forEach(s => {
            if (this.screens[s]) {
                this.screens[s].classList.remove('active');
            }
        });
        if (this.screens[state]) {
            this.screens[state].classList.add('active');
        }

        if (state === State.MENU) {
            document.getElementById('menu-coins').innerText = this.coins;
            document.getElementById('menu-wins').innerText = this.wins;
            this.setupBackgroundScene();
        }
    }

    initThreeBackground() {
        try {
            this.scene = new THREE.Scene();
            this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
            this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: false });
            this.renderer.setSize(window.innerWidth, window.innerHeight);
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            this.renderer.shadowMap.enabled = true;

            // Освещение
            const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
            this.scene.add(ambientLight);

            const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
            dirLight.position.set(20, 40, 20);
            dirLight.castShadow = true;
            this.scene.add(dirLight);

            this.setupBackgroundScene();

            // Запуск главного цикла
            this.animate();
        } catch (e) {
            console.error('WebGL Init Error:', e);
        }
    }

    setupBackgroundScene() {
        // Очистка старых объектов
        while(this.scene.children.length > 2){ 
            this.scene.remove(this.scene.children[2]); 
        }

        this.camera.position.set(0, 5, 15);
        this.camera.lookAt(0, 0, 0);

        // Создаем декоративную платформу для меню
        const geo = new THREE.CylinderGeometry(8, 8, 1, 32);
        const mat = new THREE.MeshStandardMaterial({ color: 0x1b2742, roughness: 0.3, metalness: 0.8 });
        const cyl = new THREE.Mesh(geo, mat);
        cyl.position.y = -0.5;
        this.scene.add(cyl);

        // Добавим крутящийся неоновый элемент
        const ringGeo = new THREE.TorusGeometry(5, 0.2, 16, 100);
        const ringMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x22d3ee, emissiveIntensity: 0.5 });
        this.menuRing = new THREE.Mesh(ringGeo, ringMat);
        this.menuRing.rotation.x = Math.PI / 2;
        this.menuRing.position.y = 0.1;
        this.scene.add(this.menuRing);
    }

    startMatch() {
        this.switchScreen(State.PLAYING);
        this.matchTime = 90;
        this.activePlayersCount = 32;
        document.getElementById('hud-players').innerText = `${this.activePlayersCount} / 32`;

        if (this.timerInterval) clearInterval(this.timerInterval);
        this.timerInterval = setInterval(() => {
            this.matchTime--;
            let mins = Math.floor(this.matchTime / 60);
            let secs = this.matchTime % 60;
            document.getElementById('hud-timer').innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
            if (this.matchTime <= 0) {
                this.endMatch(false, "Время вышло!");
            }
        }, 1000);

        this.buildMapAndPlayers();
    }

    buildMapAndPlayers() {
        while(this.scene.children.length > 2){ 
            this.scene.remove(this.scene.children[2]); 
        }

        this.obstacles = [];
        this.platforms = [];

        // Создаем трассу в зависимости от выбранной карты
        this.buildLevelGeometry(this.selectedMap);

        // Создаем игрока
        this.player = new Character(this.scene, true, this.playerColor, "Вы");
        this.player.mesh.position.set(0, 1, 10);

        // Создаем 31 бота
        this.bots = [];
        const botNames = ["CyberNinja", "NeonRider", "GlitchMaster", "PixelKing", "TurboSnail", "BitRunner", "QuantumJumper", "PlasmaBoy", "VaporWave", "ZeroCool", "ByteDance", "MatrixX", "SyncError", "AlphaBot", "BetaTester", "OmegaStumble", "HyperDrive", "CosmicDrift", "LaserBeak", "StellarFall", "PulsarFlash", "AstroBoy", "CometTail", "SolarFlare", "SuperNova", "OrbitGhost", "GalaxyQuest", "VoidWalker", "Eclipse99", "PhotonSpeed", "ZenithPro"];
        const botColors = [0xff007f, 0x7000ff, 0xffb700, 0x10b981, 0x22d3ee, 0xf472b6];

        for (let i = 0; i < 31; i++) {
            let color = botColors[i % botColors.length];
            let bot = new Character(this.scene, false, color, botNames[i]);
            let startX = (Math.random() - 0.5) * 8;
            let startZ = 10 + Math.random() * 15;
            bot.mesh.position.set(startX, 1, startZ);
            bot.speed = 0.08 + Math.random() * 0.04;
            bot.reactionDelay = Math.random() * 0.5;
            this.bots.push(bot);
        }
    }

    buildLevelGeometry(mapType) {
        // Длинная полоса препятствий
        const trackLength = Math.abs(this.finishLineZ);
        
        // Главная дорога
        const roadGeo = new THREE.BoxGeometry(12, 1, trackLength + 50);
        const roadMat = new THREE.MeshStandardMaterial({ color: 0x11182B, roughness: 0.8 });
        const road = new THREE.Mesh(roadGeo, roadMat);
        road.position.set(0, -0.5, this.finishLineZ / 2);
        road.receiveShadow = true;
        this.scene.add(road);
        this.platforms.push(road);

        // Финишная черта
        const finishGeo = new THREE.BoxGeometry(14, 0.2, 5);
        const finishMat = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 0.6 });
        const finish = new THREE.Mesh(finishGeo, finishMat);
        finish.position.set(0, 0.05, this.finishLineZ);
        this.scene.add(finish);

        // Препятствия по карте
        for (let z = -20; z > this.finishLineZ + 20; z -= 35) {
            if (mapType === 'spin_city' || mapType === 'neon_race') {
                // Вращающиеся молоты
                const hammerGroup = new THREE.Group();
                const barGeo = new THREE.BoxGeometry(10, 0.8, 0.8);
                const barMat = new THREE.MeshStandardMaterial({ color: 0xff007f, emissive: 0xff007f, emissiveIntensity: 0.4 });
                const bar = new THREE.Mesh(barGeo, barMat);
                bar.castShadow = true;
                hammerGroup.add(bar);
                hammerGroup.position.set(0, 1.5, z);
                this.scene.add(hammerGroup);
                this.obstacles.push({ type: 'spinner', mesh: hammerGroup, speed: 0.03 + Math.random() * 0.03 });
            } else {
                // Барьеры с прыжками
                const wallGeo = new THREE.BoxGeometry(10, 2, 1);
                const wallMat = new THREE.MeshStandardMaterial({ color: 0xffb700, emissive: 0xffb700, emissiveIntensity: 0.3 });
                const wall = new THREE.Mesh(wallGeo, wallMat);
                wall.position.set(0, 1, z);
                wall.castShadow = true;
                this.scene.add(wall);
                this.obstacles.push({ type: 'wall', mesh: wall, z: z });
            }
        }
    }

    initEvents() {
        this.initJoystickEvents();
    }

    initJoystickEvents() {
        const joystick = document.getElementById('virtual-joystick');
        const thumb = document.getElementById('joystick-thumb');
        let maxDist = 40;

        const onStart = (e) => {
            this.joystickData.active = true;
            updateJoystick(e.clientX || e.touches[0].clientX, e.clientY || e.touches[0].clientY);
        };

        const onMove = (e) => {
            if (!this.joystickData.active) return;
            updateJoystick(e.clientX || e.touches[0].clientX, e.clientY || e.touches[0].clientY);
        };

        const onEnd = () => {
            this.joystickData.active = false;
            this.joystickData.x = 0;
            this.joystickData.y = 0;
            thumb.style.transform = `translate(0px, 0px)`;
        };

        const updateJoystick = (clientX, clientY) => {
            const rect = joystick.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            let dx = clientX - centerX;
            let dy = clientY - centerY;
            let dist = Math.sqrt(dx * dx + dy * dy);

            if (dist > maxDist) {
                dx = (dx / dist) * maxDist;
                dy = (dy / dist) * maxDist;
            }

            thumb.style.transform = `translate(${dx}px, ${dy}px)`;
            this.joystickData.x = dx / maxDist;
            this.joystickData.y = dy / maxDist;
        };

        joystick.addEventListener('mousedown', onStart);
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onEnd);

        joystick.addEventListener('touchstart', onStart);
        window.addEventListener('touchmove', onMove);
        window.addEventListener('touchend', onEnd);
    }

    handleKey(e, isDown) {
        switch(e.code) {
            case 'KeyW':
            case 'ArrowUp':
                this.keys.w = isDown;
                break;
            case 'KeyS':
            case 'ArrowDown':
                this.keys.s = isDown;
                break;
            case 'KeyA':
            case 'ArrowLeft':
                this.keys.a = isDown;
                break;
            case 'KeyD':
            case 'ArrowRight':
                this.keys.d = isDown;
                break;
            case 'ShiftLeft':
            case 'ShiftRight':
                this.keys.shift = isDown;
                break;
            case 'Space':
                if (isDown && this.player && this.currentState === State.PLAYING) {
                    this.player.jump();
                }
                this.keys.space = isDown;
                break;
        }
    }

    update(delta) {
        if (this.currentState === State.MENU && this.menuRing) {
            this.menuRing.rotation.z += delta;
        }

        if (this.currentState === State.PLAYING) {
            // Обновление препятствий
            this.obstacles.forEach(obs => {
                if (obs.type === 'spinner') {
                    obs.mesh.rotation.y += obs.speed;
                }
            });

            // Управление игроком
            if (this.player) {
                let moveX = 0;
                let moveZ = 0;

                if (this.keys.w) moveZ -= 1;
                if (this.keys.s) moveZ += 1;
                if (this.keys.a) moveX -= 1;
                if (this.keys.d) moveX += 1;

                if (this.joystickData.active) {
                    moveX = this.joystickData.x;
                    moveZ = this.joystickData.y;
                }

                let speed = this.keys.shift ? 0.22 : 0.14;
                this.player.update(delta, moveX, moveZ, speed);

                // Проверка финиша игрока
                if (this.player.mesh.position.z <= this.finishLineZ) {
                    this.endMatch(true, "Вы победили в квалификации! 🏆");
                }

                // Обновление прогресс-бара
                let progress = Math.max(0, Math.min(1, (10 - this.player.mesh.position.z) / (10 - this.finishLineZ)));
                document.getElementById('progress-fill').style.width = `${progress * 100}%`;
                document.getElementById('progress-player-icon').style.left = `${progress * 100}%`;
            }

            // Обновление ботов
            let activeCount = 1; // игрок
            this.bots.forEach(bot => {
                bot.updateAI(delta, this.finishLineZ, this.obstacles);
                if (bot.mesh.position.z > this.finishLineZ - 5) {
                    activeCount++;
                }
            });

            this.activePlayersCount = activeCount;
            document.getElementById('hud-players').innerText = `${this.activePlayersCount} / 32`;

            // Плавное следование камеры за игроком
            if (this.player && this.camera) {
                let targetCamPos = new THREE.Vector3(
                    this.player.mesh.position.x,
                    this.player.mesh.position.y + 6,
                    this.player.mesh.position.z + 10
                );
                this.camera.position.lerp(targetCamPos, 0.1);
                this.camera.lookAt(
                    this.player.mesh.position.x,
                    this.player.mesh.position.y + 1,
                    this.player.mesh.position.z - 5
                );
            }
        }

        if (this.renderer && this.scene && this.camera) {
            this.renderer.render(this.scene, this.camera);
        }
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        const delta = this.clock.getDelta();
        this.update(delta);
    }

    endMatch(isWin, message) {
        if (this.timerInterval) clearInterval(this.timerInterval);
        this.currentState = State.GAMEOVER;
        
        document.getElementById('gameover-title').innerText = isWin ? "ПОБЕДА! 🏆" : "РАУНД ОКОНЧЕН";
        document.getElementById('gameover-subtitle').innerText = message;
        
        let earned = isWin ? 500 : 150;
        this.coins += earned;
        if (isWin) this.wins++;
        
        document.getElementById('reward-coins').innerText = `+${earned} 🪙`;
        this.switchScreen(State.GAMEOVER);
    }

    onWindowResize() {
        if (this.camera && this.renderer) {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        }
    }
}

/* Класс персонажа (Игрок и Боты) с процедурными анимациями рук и ног */
class Character {
    constructor(scene, isPlayer, colorHex, name) {
        this.scene = scene;
        this.isPlayer = isPlayer;
        this.name = name;
        this.speed = 0.15;
        this.vy = 0;
        this.isGrounded = true;

        this.mesh = new THREE.Group();

        // Туловище (Капсула / Сфера)
        const bodyGeo = new THREE.CapsuleGeometry(0.6, 0.8, 8, 16);
        const bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.3, metalness: 0.2 });
        this.body = new THREE.Mesh(bodyGeo, bodyMat);
        this.body.position.y = 1;
        this.body.castShadow = true;
        this.mesh.add(this.body);

        // Глаза / Лицо
        const eyeGeo = new THREE.SphereGeometry(0.12, 8, 8);
        const eyeMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
        
        this.leftEye = new THREE.Mesh(eyeGeo, eyeMat);
        this.leftEye.position.set(-0.2, 1.3, 0.5);
        this.mesh.add(this.leftEye);

        this.rightEye = new THREE.Mesh(eyeGeo, eyeMat);
        this.rightEye.position.set(0.2, 1.3, 0.5);
        this.mesh.add(this.rightEye);

        // Конечности для анимации бега
        const limbGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.7);
        const limbMat = new THREE.MeshStandardMaterial({ color: 0x11182B });

        this.leftLeg = new THREE.Mesh(limbGeo, limbMat);
        this.leftLeg.position.set(-0.25, 0.35, 0);
        this.mesh.add(this.leftLeg);

        this.rightLeg = new THREE.Mesh(limbGeo, limbMat);
        this.rightLeg.position.set(0.25, 0.35, 0);
        this.mesh.add(this.rightLeg);

        this.scene.add(this.mesh);
        this.animTimer = Math.random() * 10;
    }

    update(delta, moveX, moveZ, speedOverride) {
        let currentSpeed = speedOverride !== undefined ? speedOverride : this.speed;
        
        if (moveX !== 0 || moveZ !== 0) {
            this.mesh.position.x += moveX * currentSpeed;
            this.mesh.position.z += moveZ * currentSpeed;

            // Ограничение по краям трассы
            this.mesh.position.x = Math.max(-5.5, Math.min(5.5, this.mesh.position.x));

            // Поворот в сторону движения
            let targetAngle = Math.atan2(moveX, moveZ);
            this.mesh.rotation.y = targetAngle;

            // Анимация бега (синусоидальное раскачивание ног)
            this.animTimer += delta * 15;
            this.leftLeg.rotation.x = Math.sin(this.animTimer) * 0.8;
            this.rightLeg.rotation.x = -Math.sin(this.animTimer) * 0.8;
            this.body.position.y = 1 + Math.abs(Math.sin(this.animTimer)) * 0.1;
        } else {
            this.leftLeg.rotation.x = 0;
            this.rightLeg.rotation.x = 0;
            this.body.position.y = 1;
        }

        // Гравитация и прыжок
        this.vy -= 0.015;
        this.mesh.position.y += this.vy;
        if (this.mesh.position.y <= 0) {
            this.mesh.position.y = 0;
            this.vy = 0;
            this.isGrounded = true;
        }
    }

    updateAI(delta, finishZ, obstacles) {
        // ИИ ботов: бегут вперед к финишу, немного виляют и перепрыгивают препятствия
        let moveZ = -1;
        let moveX = Math.sin(Date.now() * 0.002 + this.mesh.position.z) * 0.3;

        // Проверка препятствий впереди
        obstacles.forEach(obs => {
            let distZ = this.mesh.position.z - obs.mesh.position.z;
            if (distZ > 0 && distZ < 4 && Math.abs(this.mesh.position.x - obs.mesh.position.x) < 3) {
                if (this.isGrounded) {
                    this.jump();
                }
            }
        });

        this.update(delta, moveX, moveZ, this.speed);

        // Если бот добежал до финиша
        if (this.mesh.position.z <= finishZ) {
            this.speed = 0;
        }
    }

    jump() {
        if (this.isGrounded) {
            this.vy = 0.32;
            this.isGrounded = false;
        }
    }

    dash() {
        if (this.isGrounded) {
            this.vy = 0.2;
            // Рывок вперед
            this.mesh.position.z -= 1.5;
        }
    }
}

// Инициализация игры при загрузке DOM
window.addEventListener('DOMContentLoaded', () => {
    window.gameApp = new GameApp();
});