/**
 * NEON CITY RUSH v2.1 — Performance Update Engine
 * Three.js 3D Arcade Street Racing with InstancedMesh, Dynamic Chunks, & Adaptive Performance
 */

const CONFIG = {
    trackLength: 1500,
    roadWidth: 24,
    maxSpeed: 180,
    acceleration: 60,
    braking: 90,
    friction: 25,
    nitroMultiplier: 1.6
};

class GameApp {
    constructor() {
        this.state = 'MENU'; // MENU, PLAYING, PAUSED, GAMEOVER
        this.graphicsQuality = 'medium'; // low, medium, high
        
        // Performance & Stats
        this.fps = 60;
        this.frameCount = 0;
        this.lastTime = performance.now();
        this.fpsTimer = 0;
        this.dynamicPixelRatio = 1.0;

        // Game variables
        this.speed = 0;
        this.maxSpeed = CONFIG.maxSpeed;
        this.nitro = 100;
        this.isNitroActive = false;
        this.lap = 1;
        this.maxLaps = 3;
        this.raceTime = 0;
        this.distanceTravelled = 0;
        this.playerX = 0;
        this.targetPlayerX = 0;
        this.leanAngle = 0;

        // Input states
        this.keys = { left: false, right: false, gas: false, brake: false, nitro: false };
        this.touch = { left: false, right: false, gas: false, brake: false, nitro: false };

        // Three.js core
        this.canvas = document.getElementById('game-canvas');
        this.renderer = null;
        this.scene = null;
        this.camera = null;

        // Reusable vectors/matrices for optimization (GC reduction)
        this._vec3 = new THREE.Vector3();
        this._matrix = new THREE.Matrix4();

        // Game objects collections
        this.opponents = [];
        this.instancedBuildings = null;

        this.initUI();
        this.initThree();
        this.initEvents();
        this.loop(0);
    }

    initUI() {
        document.getElementById('start-btn').addEventListener('click', () => {
            const select = document.getElementById('graphics-select');
            this.setQuality(select.value);
            this.startGame();
        });

        document.getElementById('pause-btn').addEventListener('click', () => this.pauseGame());
        document.getElementById('resume-btn').addEventListener('click', () => this.resumeGame());
        document.getElementById('restart-from-pause-btn').addEventListener('click', () => this.startGame());
        document.getElementById('quit-btn').addEventListener('click', () => this.showMenu());
        document.getElementById('restart-btn').addEventListener('click', () => this.startGame());
        document.getElementById('menu-return-btn').addEventListener('click', () => this.showMenu());

        // Touch bindings
        const bindTouch = (id, keyName) => {
            const btn = document.getElementById(id);
            if (!btn) return;
            btn.addEventListener('touchstart', (e) => { e.preventDefault(); this.touch[keyName] = true; }, {passive: false});
            btn.addEventListener('touchend', (e) => { e.preventDefault(); this.touch[keyName] = false; }, {passive: false});
            btn.addEventListener('mousedown', (e) => { e.preventDefault(); this.touch[keyName] = true; });
            btn.addEventListener('mouseup', (e) => { e.preventDefault(); this.touch[keyName] = false; });
            btn.addEventListener('mouseleave', (e) => { e.preventDefault(); this.touch[keyName] = false; });
        };

        bindTouch('btn-left', 'left');
        bindTouch('btn-right', 'right');
        bindTouch('btn-gas', 'gas');
        bindTouch('btn-brake', 'brake');
        bindTouch('btn-nitro', 'nitro');
    }

    setQuality(level) {
        this.graphicsQuality = level;
        const qEl = document.getElementById('quality-val');
        if (qEl) qEl.innerText = level.toUpperCase();
        
        if (!this.renderer) return;
        
        if (level === 'low') {
            this.dynamicPixelRatio = Math.min(window.devicePixelRatio, 0.75);
            this.renderer.shadowMap.enabled = false;
        } else if (level === 'medium') {
            this.dynamicPixelRatio = Math.min(window.devicePixelRatio, 1.25);
            this.renderer.shadowMap.enabled = false;
        } else {
            this.dynamicPixelRatio = Math.min(window.devicePixelRatio, 2.0);
            this.renderer.shadowMap.enabled = true;
            this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        }
        this.renderer.setPixelRatio(this.dynamicPixelRatio);
        this.onWindowResize();
    }

    initThree() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x080B18);
        this.scene.fog = new THREE.FogExp2(0x080B18, 0.012);

        this.camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.5, 600);
        this.camera.position.set(0, 5, -10);

        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            powerPreference: 'high-performance'
        });
        this.renderer.outputEncoding = THREE.sRGBEncoding;
        this.setQuality(this.graphicsQuality);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0x222244, 1.5);
        this.scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0x00F5FF, 1.2);
        dirLight.position.set(50, 100, 50);
        if (this.graphicsQuality === 'high') {
            dirLight.castShadow = true;
            dirLight.shadow.mapSize.width = 1024;
            dirLight.shadow.mapSize.height = 1024;
        }
        this.scene.add(dirLight);

        this.buildRoadBase();
        this.buildPlayerCar();
        this.buildCityInstanced();
        this.spawnOpponents();
    }

    buildRoadBase() {
        const roadGeo = new THREE.PlaneGeometry(CONFIG.roadWidth, CONFIG.trackLength);
        const roadMat = new THREE.MeshStandardMaterial({
            color: 0x111625,
            roughness: 0.8,
            metalness: 0.2
        });
        const road = new THREE.Mesh(roadGeo, roadMat);
        road.rotation.x = -Math.PI / 2;
        road.position.set(0, 0, CONFIG.trackLength / 2);
        road.receiveShadow = true;
        this.scene.add(road);

        const lineGeo = new THREE.PlaneGeometry(0.5, CONFIG.trackLength);
        const lineMat = new THREE.MeshBasicMaterial({ color: 0x00F5FF });
        const line = new THREE.Mesh(lineGeo, lineMat);
        line.rotation.x = -Math.PI / 2;
        line.position.set(0, 0.05, CONFIG.trackLength / 2);
        this.scene.add(line);
    }

    buildCityInstanced() {
        const countPerSide = 60;
        const totalCount = countPerSide * 2;
        
        const boxGeo = new THREE.BoxGeometry(8, 1, 8);
        const mat = new THREE.MeshStandardMaterial({
            color: 0x151B2E,
            roughness: 0.5,
            metalness: 0.8
        });

        this.instancedBuildings = new THREE.InstancedMesh(boxGeo, mat, totalCount);
        
        let index = 0;
        for (let i = 0; i < countPerSide; i++) {
            const zPos = i * 45 - 50;
            
            const h1 = 30 + Math.sin(i) * 25;
            this._matrix.makeScale(1, h1, 1);
            this._matrix.setPosition(-24, h1 / 2, zPos);
            this.instancedBuildings.setMatrixAt(index++, this._matrix);

            const h2 = 30 + Math.cos(i) * 25;
            this._matrix.makeScale(1, h2, 1);
            this._matrix.setPosition(24, h2 / 2, zPos);
            this.instancedBuildings.setMatrixAt(index++, this._matrix);
        }
        this.instancedBuildings.instanceMatrix.needsUpdate = true;
        this.scene.add(this.instancedBuildings);
    }

    buildPlayerCar() {
        this.carGroup = new THREE.Group();
        
        const bodyGeo = new THREE.BoxGeometry(2.0, 0.7, 4.2);
        const bodyMat = new THREE.MeshStandardMaterial({
            color: 0xFF007F,
            metalness: 0.9,
            roughness: 0.1
        });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.position.y = 0.5;
        body.castShadow = true;
        this.carGroup.add(body);

        const cabinGeo = new THREE.BoxGeometry(1.5, 0.5, 2.0);
        const cabinMat = new THREE.MeshStandardMaterial({
            color: 0x0B0B16,
            metalness: 0.9,
            roughness: 0.1
        });
        const cabin = new THREE.Mesh(cabinGeo, cabinMat);
        cabin.position.set(0, 1.0, -0.2);
        this.carGroup.add(cabin);

        const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 16);
        wheelGeo.rotateZ(Math.PI / 2);
        const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111 });
        
        this.wheels = [];
        const wheelPositions = [
            [-1.1, 0.4, 1.3], [1.1, 0.4, 1.3],
            [-1.1, 0.4, -1.3], [1.1, 0.4, -1.3]
        ];
        wheelPositions.forEach(pos => {
            const w = new THREE.Mesh(wheelGeo, wheelMat);
            w.position.set(...pos);
            this.carGroup.add(w);
            this.wheels.push(w);
        });

        const underglowGeo = new THREE.PlaneGeometry(2.2, 4.4);
        const underglowMat = new THREE.MeshBasicMaterial({ color: 0x00F5FF, side: THREE.DoubleSide });
        const underglow = new THREE.Mesh(underglowGeo, underglowMat);
        underglow.rotation.x = -Math.PI / 2;
        underglow.position.y = 0.05;
        this.carGroup.add(underglow);

        this.scene.add(this.carGroup);
    }

    spawnOpponents() {
        this.opponents = [];
        const colors = [0x00F5FF, 0xFFB800, 0x8B5CF6, 0x22D3EE, 0xFF007F];
        
        for (let i = 0; i < 5; i++) {
            const group = new THREE.Group();
            const bodyGeo = new THREE.BoxGeometry(1.9, 0.7, 4.0);
            const bodyMat = new THREE.MeshStandardMaterial({
                color: colors[i % colors.length],
                metalness: 0.8,
                roughness: 0.2
            });
            const body = new THREE.Mesh(bodyGeo, bodyMat);
            body.position.y = 0.5;
            group.add(body);

            const x = (Math.random() - 0.5) * 16;
            const z = 100 + i * 150 + Math.random() * 50;
            group.position.set(x, 0, z);
            this.scene.add(group);

            this.opponents.push({
                mesh: group,
                speed: 100 + Math.random() * 30,
                laneOffset: x
            });
        }
    }

    initEvents() {
        window.addEventListener('resize', () => this.onWindowResize());

        window.addEventListener('keydown', (e) => {
            if (e.code === 'ArrowLeft' || e.code === 'KeyA') this.keys.left = true;
            if (e.code === 'ArrowRight' || e.code === 'KeyD') this.keys.right = true;
            if (e.code === 'ArrowUp' || e.code === 'KeyW') this.keys.gas = true;
            if (e.code === 'ArrowDown' || e.code === 'KeyS') this.keys.brake = true;
            if (e.code === 'Space') this.keys.brake = true;
            if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') this.keys.nitro = true;
        });

        window.addEventListener('keyup', (e) => {
            if (e.code === 'ArrowLeft' || e.code === 'KeyA') this.keys.left = false;
            if (e.code === 'ArrowRight' || e.code === 'KeyD') this.keys.right = false;
            if (e.code === 'ArrowUp' || e.code === 'KeyW') this.keys.gas = false;
            if (e.code === 'ArrowDown' || e.code === 'KeyS') this.keys.brake = false;
            if (e.code === 'Space') this.keys.brake = false;
            if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') this.keys.nitro = false;
        });
    }

    onWindowResize() {
        if (!this.camera || !this.renderer) return;
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    startGame() {
        this.state = 'PLAYING';
        this.speed = 0;
        this.nitro = 100;
        this.lap = 1;
        this.raceTime = 0;
        this.distanceTravelled = 0;
        this.playerX = 0;
        this.targetPlayerX = 0;
        this.carGroup.position.set(0, 0, 0);

        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById('hud').classList.add('active');
    }

    pauseGame() {
        if (this.state !== 'PLAYING') return;
        this.state = 'PAUSED';
        document.getElementById('pause-menu').classList.add('active');
    }

    resumeGame() {
        if (this.state !== 'PAUSED') return;
        document.getElementById('pause-menu').classList.remove('active');
        this.state = 'PLAYING';
    }

    gameOver(isWin, finalTimeStr) {
        this.state = 'GAMEOVER';
        document.getElementById('hud').classList.remove('active');
        const goMenu = document.getElementById('gameover-menu');
        goMenu.classList.add('active');
        
        document.getElementById('go-title').innerText = isWin ? 'ПОБЕДА В ГОНКЕ!' : 'ГОНКА ОКОНЧЕНА';
        document.getElementById('go-subtitle').innerText = `Время: ${finalTimeStr}`;
    }

    showMenu() {
        this.state = 'MENU';
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById('main-menu').classList.add('active');
    }

    update(dt) {
        if (this.state !== 'PLAYING') return;

        this.raceTime += dt;
        const timeEl = document.getElementById('time-val');
        if (timeEl) timeEl.innerText = this.raceTime.toFixed(1);

        // Input logic
        const moveLeft = this.keys.left || this.touch.left;
        const moveRight = this.keys.right || this.touch.right;
        const isGas = this.keys.gas || this.touch.gas;
        const isBrake = this.keys.brake || this.touch.brake;
        const isNitro = (this.keys.nitro || this.touch.nitro) && this.nitro > 0;

        // Steering
        const steerSpeed = 16;
        if (moveLeft) this.targetPlayerX -= steerSpeed * dt;
        if (moveRight) this.targetPlayerX += steerSpeed * dt;
        
        const halfRoad = CONFIG.roadWidth / 2 - 2;
        this.targetPlayerX = Math.max(-halfRoad, Math.min(halfRoad, this.targetPlayerX));
        this.playerX += (this.targetPlayerX - this.playerX) * (10 * dt);

        // Acceleration / Speed
        let currentMaxSpeed = this.maxSpeed;
        if (isNitro) {
            currentMaxSpeed *= CONFIG.nitroMultiplier;
            this.nitro = Math.max(0, this.nitro - 35 * dt);
            this.isNitroActive = true;
        } else {
            this.isNitroActive = false;
            this.nitro = Math.min(100, this.nitro + 10 * dt);
        }
        const nitroFill = document.getElementById('nitro-fill');
        if (nitroFill) nitroFill.style.width = `${this.nitro}%`;

        if (isGas) {
            this.speed += CONFIG.acceleration * dt;
        } else if (isBrake) {
            this.speed -= CONFIG.braking * dt;
        } else {
            this.speed -= CONFIG.friction * dt;
        }
        this.speed = Math.max(0, Math.min(currentMaxSpeed, this.speed));

        // Distance & Laps
        const moveDist = this.speed * dt;
        this.distanceTravelled += moveDist;
        this.carGroup.position.z = this.distanceTravelled;
        this.carGroup.position.x = this.playerX;

        // Car lean / tilt effect
        const leanTarget = (this.targetPlayerX - this.playerX) * 0.05;
        this.leanAngle += (leanTarget - this.leanAngle) * (15 * dt);
        this.carGroup.rotation.z = this.leanAngle;
        this.carGroup.rotation.y = -leanTarget * 0.5;

        // Rotate wheels
        if (this.wheels) {
            this.wheels.forEach(w => w.rotation.x += this.speed * dt * 0.2);
        }

        // Check laps
        if (this.distanceTravelled >= CONFIG.trackLength) {
            this.lap++;
            if (this.lap > this.maxLaps) {
                this.gameOver(true, this.raceTime.toFixed(2));
                return;
            }
            this.distanceTravelled = 0;
            const lapVal = document.getElementById('lap-val');
            if (lapVal) lapVal.innerText = this.lap;
        }

        const speedVal = document.getElementById('speed-val');
        if (speedVal) speedVal.innerText = Math.round(this.speed);

        // Update Camera to follow player smoothly
        const targetCamPos = this._vec3.set(
            this.playerX * 0.5,
            4.5,
            this.carGroup.position.z - 9
        );
        this.camera.position.lerp(targetCamPos, 10 * dt);
        this.camera.lookAt(
            this.playerX,
            1.5,
            this.carGroup.position.z + 10
        );

        // Update Opponents & Collisions
        this.opponents.forEach(opp => {
            opp.mesh.position.z += (opp.speed - this.speed * 0.2) * dt;
            if (opp.mesh.position.z < this.carGroup.position.z - 40) {
                opp.mesh.position.z = this.carGroup.position.z + 300 + Math.random() * 100;
                opp.mesh.position.x = (Math.random() - 0.5) * 16;
            }

            // Simple collision check with player
            const dz = Math.abs(opp.mesh.position.z - this.carGroup.position.z);
            const dx = Math.abs(opp.mesh.position.x - this.carGroup.position.x);
            if (dz < 3.5 && dx < 2.0) {
                this.speed = Math.max(20, this.speed * 0.5);
                opp.mesh.position.z += 25;
            }
        });

        this.updateRadar();
    }

    updateRadar() {
        const canvas = document.getElementById('radar-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const cx = canvas.width / 2;
        const cy = canvas.height / 2;

        // Draw player dot
        ctx.fillStyle = '#00F5FF';
        ctx.beginPath();
        ctx.arc(cx, cy, 4, 0, Math.PI * 2);
        ctx.fill();

        // Draw opponents on radar
        ctx.fillStyle = '#FF007F';
        this.opponents.forEach(opp => {
            const dz = opp.mesh.position.z - this.carGroup.position.z;
            const dx = opp.mesh.position.x - this.playerX;
            if (Math.abs(dz) < 100) {
                const rx = cx + dx * 2;
                const ry = cy - dz * 0.8;
                ctx.beginPath();
                ctx.arc(rx, ry, 3, 0, Math.PI * 2);
                ctx.fill();
            }
        });
    }

    monitorPerformance(dt) {
        this.frameCount++;
        this.fpsTimer += dt;
        if (this.fpsTimer >= 1.0) {
            this.fps = Math.round(this.frameCount / this.fpsTimer);
            const fpsEl = document.getElementById('fps-val');
            if (fpsEl) fpsEl.innerText = this.fps;
            
            // Adaptive performance downscaling if FPS drops below 40
            if (this.fps < 40 && this.dynamicPixelRatio > 0.6) {
                this.dynamicPixelRatio = Math.max(0.6, this.dynamicPixelRatio - 0.15);
                this.renderer.setPixelRatio(this.dynamicPixelRatio);
                this.onWindowResize();
            } else if (this.fps > 55 && this.dynamicPixelRatio < (this.graphicsQuality === 'high' ? 2.0 : 1.25)) {
                this.dynamicPixelRatio = Math.min(2.0, this.dynamicPixelRatio + 0.1);
                this.renderer.setPixelRatio(this.dynamicPixelRatio);
                this.onWindowResize();
            }

            this.frameCount = 0;
            this.fpsTimer = 0;
        }
    }

    loop(timestamp) {
        requestAnimationFrame((t) => this.loop(t));

        const dt = Math.min((timestamp - this.lastTime) / 1000, 0.1);
        this.lastTime = timestamp;

        this.monitorPerformance(dt);
        this.update(dt);

        if (this.renderer && this.scene && this.camera) {
            this.renderer.render(this.scene, this.camera);
        }
    }
}

// Initialize game on window load
window.addEventListener('DOMContentLoaded', () => {
    window.gameApp = new GameApp();
});
