class Game {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.car = null;
        this.city = null;
        this.traffic = null;
        this.audio = null;

        this.currentCarIndex = 0;
        this.playerCash = 25000;
        this.playerLevelStats = { engine: 1, brakes: 1, handling: 1 };
        
        this.cameraMode = 0; // 0: сзади, 1: салон, 2: тактический вид сверху
        this.gameState = 'menu'; // menu, garage, missions, playing, paused

        this.input = {
            forward: false,
            backward: false,
            left: false,
            right: false,
            handbrake: false
        };

        // Состояние активной миссии
        this.activeMission = null;
        this.missionProgress = 0;

        this.initLoader();
        this.initEngine();
        this.initUIEvents();
    }

    initLoader() {
        const fill = document.getElementById('progress-fill');
        let p = 0;
        const interval = setInterval(() => {
            p += 25;
            fill.style.width = p + '%';
            if (p >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    const loader = document.getElementById('loader');
                    if (loader) {
                        loader.style.opacity = '0';
                        setTimeout(() => loader.remove(), 600);
                    }
                }, 400);
            }
        }, 120);
    }

    initEngine() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x030308);
        this.scene.fog = new THREE.FogExp2(0x030308, 0.010);

        this.camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1000);

        this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        document.body.appendChild(this.renderer.domElement);

        // Освещение
        const ambientLight = new THREE.AmbientLight(0x15152c, 1.6);
        this.scene.add(ambientLight);

        const moon = new THREE.DirectionalLight(0x3355cc, 1.0);
        moon.position.set(120, 180, 60);
        moon.castShadow = true;
        this.scene.add(moon);

        this.audio = new AudioManager();
        this.city = new City(this.scene);
        this.traffic = new TrafficManager(this.scene);
        this.spawnCar(0);

        this.initInputListeners();
        window.addEventListener('resize', () => this.onWindowResize());
        
        this.animate();
    }

    spawnCar(index) {
        if (this.car && this.car.mesh) {
            this.scene.remove(this.car.mesh);
        }
        this.currentCarIndex = index;
        const config = CAR_MODELS[index];
        this.car = new Car(this.scene, config);
        this.car.applyUpgrades(this.playerLevelStats);
        
        // Обновляем текст в меню
        document.getElementById('menu-car-name').textContent = config.name;
    }

    initInputListeners() {
        window.addEventListener('keydown', (e) => this.handleKey(e, true));
        window.addEventListener('keyup', (e) => this.handleKey(e, false));

        const bindTouch = (id, key) => {
            const btn = document.getElementById(id);
            if (!btn) return;
            btn.addEventListener('touchstart', (e) => { e.preventDefault(); this.input[key] = true; btn.classList.add('pressed'); });
            btn.addEventListener('touchend', (e) => { e.preventDefault(); this.input[key] = false; btn.classList.remove('pressed'); });
            btn.addEventListener('mousedown', () => this.input[key] = true);
            btn.addEventListener('mouseup', () => this.input[key] = false);
        };

        bindTouch('t-left', 'left');
        bindTouch('t-right', 'right');
        bindTouch('t-gas', 'forward');
        bindTouch('t-brake', 'backward');
        bindTouch('t-handbrake', 'handbrake');
    }

    handleKey(e, isDown) {
        if (this.gameState !== 'playing') return;
        switch (e.code) {
            case 'KeyW': case 'ArrowUp': this.input.forward = isDown; break;
            case 'KeyS': case 'ArrowDown': this.input.backward = isDown; break;
            case 'KeyA': case 'ArrowLeft': this.input.left = isDown; break;
            case 'KeyD': case 'ArrowRight': this.input.right = isDown; break;
            case 'Space': this.input.handbrake = isDown; break;
            case 'KeyC':
                if (isDown) this.switchCamera();
                break;
            case 'Escape':
                if (isDown) this.pauseGame();
                break;
        }
    }

    initUIEvents() {
        document.getElementById('btn-play').addEventListener('click', () => {
            this.audio.init();
            document.getElementById('main-menu').classList.add('hidden');
            document.getElementById('hud').classList.remove('hidden');
            document.getElementById('touch-controls').classList.remove('hidden');
            this.gameState = 'playing';
        });

        document.getElementById('btn-garage').addEventListener('click', () => {
            this.audio.init();
            document.getElementById('main-menu').classList.add('hidden');
            document.getElementById('garage-screen').classList.remove('hidden');
            this.renderGarageList();
            this.gameState = 'garage';
        });

        document.getElementById('btn-close-garage').addEventListener('click', () => {
            document.getElementById('garage-screen').classList.add('hidden');
            document.getElementById('main-menu').classList.remove('hidden');
            this.gameState = 'menu';
        });

        document.getElementById('btn-missions').addEventListener('click', () => {
            this.audio.init();
            document.getElementById('main-menu').classList.add('hidden');
            document.getElementById('missions-screen').classList.remove('hidden');
            this.renderMissionsList();
            this.gameState = 'missions';
        });

        document.getElementById('btn-close-missions').addEventListener('click', () => {
            document.getElementById('missions-screen').classList.add('hidden');
            document.getElementById('main-menu').classList.remove('hidden');
            this.gameState = 'menu';
        });

        document.getElementById('car-color-picker').addEventListener('input', (e) => {
            if (this.car) this.car.setColor(e.target.value);
        });

        // Апгрейды
        document.getElementById('btn-upgrade-engine').addEventListener('click', () => this.upgradeStat('engine', 5000));
        document.getElementById('btn-upgrade-brakes').addEventListener('click', () => this.upgradeStat('brakes', 3000));
        document.getElementById('btn-upgrade-handling').addEventListener('click', () => this.upgradeStat('handling', 4000));

        document.getElementById('btn-change-cam').addEventListener('click', () => this.switchCamera());
        document.getElementById('btn-pause').addEventListener('click', () => this.pauseGame());
        document.getElementById('btn-resume').addEventListener('click', () => this.resumeGame());
        
        document.getElementById('btn-to-garage').addEventListener('click', () => {
            document.getElementById('pause-screen').classList.add('hidden');
            document.getElementById('garage-screen').classList.remove('hidden');
            this.renderGarageList();
            this.gameState = 'garage';
        });

        document.getElementById('btn-to-menu').addEventListener('click', () => {
            document.getElementById('pause-screen').classList.add('hidden');
            document.getElementById('hud').classList.add('hidden');
            document.getElementById('touch-controls').classList.add('hidden');
            document.getElementById('main-menu').classList.remove('hidden');
            this.gameState = 'menu';
        });

        document.getElementById('btn-modal-ok').addEventListener('click', () => {
            document.getElementById('modal-notification').classList.add('hidden');
            document.getElementById('hud').classList.remove('hidden');
            document.getElementById('touch-controls').classList.remove('hidden');
            this.gameState = 'playing';
        });
    }

    upgradeStat(statName, cost) {
        if (this.playerCash >= cost) {
            this.playerCash -= cost;
            this.playerLevelStats[statName]++;
            document.getElementById('lvl-' + statName).textContent = this.playerLevelStats[statName];
            document.getElementById('hud-cash').textContent = '$' + this.playerCash.toLocaleString();
            document.getElementById('menu-cash').textContent = '$' + this.playerCash.toLocaleString();
            if (this.car) {
                this.car.applyUpgrades(this.playerLevelStats);
            }
            this.audio.playUpgrade();
        } else {
            alert('Недостаточно средств для апгрейда!');
        }
    }

    renderGarageList() {
        const container = document.getElementById('car-list');
        container.innerHTML = '';
        CAR_MODELS.forEach((c, idx) => {
            const item = document.createElement('div');
            item.className = `car-item ${idx === this.currentCarIndex ? 'active' : ''}`;
            item.innerHTML = `<div><strong>${c.name}</strong><br><small>${c.unlocked ? 'В наличии' : '$' + c.price.toLocaleString()}</small></div>`;
            item.addEventListener('click', () => {
                if (c.unlocked || this.playerCash >= c.price) {
                    if (!c.unlocked) {
                        this.playerCash -= c.price;
                        c.unlocked = true;
                        document.getElementById('menu-cash').textContent = '$' + this.playerCash.toLocaleString();
                        document.getElementById('hud-cash').textContent = '$' + this.playerCash.toLocaleString();
                    }
                    this.spawnCar(idx);
                    this.renderGarageList();
                } else {
                    alert('Недостаточно средств для покупки автомобиля!');
                }
            });
            container.appendChild(item);
        });
    }

    renderMissionsList() {
        const container = document.getElementById('missions-container');
        container.innerHTML = `
            <div class="mission-card">
                <div class="mission-info">
                    <h4>НОЧНОЙ СПРИНТ ПО ПРОСПЕКТУ</h4>
                    <p>Разогнаться до 180 км/ч и удержать скорость. Награда: $15,000</p>
                </div>
                <button class="cyber-btn small" id="btn-start-sprint">СТАРТ</button>
            </div>
            <div class="mission-card">
                <div class="mission-info">
                    <h4>ДРИФТ-БАТТЛ В ПОРТУ</h4>
                    <p>Совершить 5 заносов с ручным тормозом. Награда: $25,000</p>
                </div>
                <button class="cyber-btn small" id="btn-start-drift">СТАРТ</button>
            </div>
        `;

        document.getElementById('btn-start-sprint').addEventListener('click', () => this.startMission('Sprint', 15000));
        document.getElementById('btn-start-drift').addEventListener('click', () => this.startMission('Drift', 25000));
    }

    startMission(type, reward) {
        document.getElementById('missions-screen').classList.add('hidden');
        document.getElementById('hud').classList.remove('hidden');
        document.getElementById('touch-controls').classList.remove('hidden');
        
        this.activeMission = { type, reward, target: 5, current: 0 };
        const text = type === 'Sprint' ? 'Разгонитесь до 180 км/ч!' : 'Выполните заносы с дрифтом (0/5)';
        document.getElementById('hud-mission-text').textContent = text;
        this.gameState = 'playing';
    }

    completeMission() {
        if (!this.activeMission) return;
        const reward = this.activeMission.reward;
        this.playerCash += reward;
        document.getElementById('hud-cash').textContent = '$' + this.playerCash.toLocaleString();
        document.getElementById('menu-cash').textContent = '$' + this.playerCash.toLocaleString();

        document.getElementById('modal-title').textContent = 'МИССИЯ ВЫПОЛНЕНА!';
        document.getElementById('modal-text').textContent = `Вы заработали $${reward.toLocaleString()}!`;
        document.getElementById('hud').classList.add('hidden');
        document.getElementById('touch-controls').classList.add('hidden');
        document.getElementById('modal-notification').classList.remove('hidden');
        
        this.activeMission = null;
        document.getElementById('hud-mission-text').textContent = 'Свободная езда по мегаполису';
        this.gameState = 'modal';
    }

    switchCamera() {
        this.cameraMode = (this.cameraMode + 1) % 3;
    }

    pauseGame() {
        if (this.gameState !== 'playing') return;
        this.gameState = 'paused';
        document.getElementById('pause-screen').classList.remove('hidden');
    }

    resumeGame() {
        document.getElementById('pause-screen').classList.add('hidden');
        this.gameState = 'playing';
    }

    updateCamera() {
        if (!this.car || !this.car.mesh) return;
        const pos = this.car.position;
        const rot = this.car.rotation;

        if (this.cameraMode === 0) {
            // Сзади
            const dist = 7.5, h = 2.8;
            this.camera.position.set(
                pos.x - Math.sin(rot) * dist,
                pos.y + h,
                pos.z - Math.cos(rot) * dist
            );
            this.camera.lookAt(pos.x + Math.sin(rot) * 2, pos.y + 0.8, pos.z + Math.cos(rot) * 2);
        } else if (this.cameraMode === 1) {
            // Салон / Капот
            this.camera.position.set(pos.x, pos.y + 1.2, pos.z + 0.3);
            this.camera.lookAt(pos.x + Math.sin(rot) * 25, pos.y + 1.0, pos.z + Math.cos(rot) * 25);
        } else {
            // Тактический вид сверху
            this.camera.position.set(pos.x, pos.y + 15, pos.z - 12);
            this.camera.lookAt(pos);
        }
    }

    updateHUD() {
        if (!this.car) return;
        const kmh = this.car.getSpeedKmh();
        document.getElementById('speed-value').textContent = kmh;
        document.getElementById('gear-val').textContent = this.car.gear;

        // Проверка миссий
        if (this.activeMission) {
            if (this.activeMission.type === 'Sprint' && kmh >= 180) {
                this.completeMission();
            } else if (this.activeMission.type === 'Drift' && this.input.handbrake && kmh > 50) {
                this.activeMission.current++;
                document.getElementById('hud-mission-text').textContent = `Выполните заносы с дрифтом (${this.activeMission.current}/5)`;
                if (this.activeMission.current >= 5) {
                    this.completeMission();
                }
            }
        }
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        if (this.gameState === 'playing' && this.car && this.city) {
            this.car.update(this.input, this.city, () => {
                if (this.audio) this.audio.playCrash();
            });
            this.traffic.update();
            this.updateCamera();
            this.updateHUD();

            if (this.audio) {
                this.audio.updateEngineSound(Math.abs(this.car.speed) / this.car.maxSpeed);
            }
        }

        this.renderer.render(this.scene, this.camera);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.game = new Game();
});