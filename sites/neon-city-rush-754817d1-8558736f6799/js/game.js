/**
 * NEON CITY RUSH 2.0 - 3D Street Racing Game Engine
 * Three.js Implementation with Dynamic City, AI Opponents, and Physics.
 */

class NeonCityGame {
    constructor() {
        this.container = document.getElementById('canvas-container');
        this.radarCanvas = document.getElementById('radar-canvas');
        this.radarCtx = this.radarCanvas ? this.radarCanvas.getContext('2d') : null;
        
        // Game States: 'menu', 'playing', 'paused', 'gameover'
        this.state = 'menu';
        this.quality = 'high';
        this.difficulty = 'normal';

        // Race parameters
        this.lap = 1;
        this.maxLaps = 3;
        this.trackLength = 1500;
        this.raceTime = 0;
        this.bestLap = 9999;
        this.playerRank = 1;
        this.totalRacers = 6;

        // Player car physics
        this.car = {
            x: 0,
            z: 0,
            speed: 0,
            maxSpeed: 2.2,
            maxSpeedNitro: 3.2,
            acceleration: 0.015,
            braking: 0.03,
            friction: 0.008,
            turnSpeed: 0.04,
            angle: 0,
            nitro: 100,
            isNitro: false,
            mesh: null,
            wheels: [],
            bodyTilt: 0
        };

        // Controls state
        this.keys = { left: false, right: false, gas: false, brake: false, nitro: false };
        this.touch = { left: false, right: false, gas: false, brake: false, nitro: false };

        // AI Opponents & Obstacles
        this.opponents = [];
        this.trafficObstacles = [];

        // Three.js core
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.clock = new THREE.Clock();

        // Environment groups
        this.buildingsGroup = new THREE.Group();
        this.propsGroup = new THREE.Group();

        this.initThree();
        this.initUI();
        this.bindEvents();
        this.animate = this.animate.bind(this);
        requestAnimationFrame(this.animate);
    }

    initThree() {
        // Scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x080b18);
        this.scene.fog = new THREE.FogExp2(0x080b18, 0.0035);

        // Camera
        this.camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.5, 2000);

        // Renderer
        this.renderer = new THREE.WebGLRenderer({ antialias: this.quality === 'high', powerPreference: 'high-performance' });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = this.quality === 'high';
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.container.appendChild(this.renderer.domElement);

        // Lights
        const ambientLight = new THREE.AmbientLight(0x223355, 1.2);
        this.scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0x00f5ff, 1.5);
        dirLight.position.set(100, 300, 100);
        dirLight.castShadow = this.quality === 'high';
        this.scene.add(dirLight);

        // Build World
        this.createTrack();
        this.createCityEnvironment();
        this.createPlayerCar();
        this.createOpponents();
        this.createTrafficObstacles();
    }

    createTrack() {
        // Road surface
        const roadGeo = new THREE.PlaneGeometry(36, this.trackLength * 2);
        const roadMat = new THREE.MeshStandardMaterial({ color: 0x141726, roughness: 0.8 });
        const road = new THREE.Mesh(roadGeo, roadMat);
        road.rotation.x = -Math.PI / 2;
        road.position.set(0, 0.05, 0);
        road.receiveShadow = true;
        this.scene.add(road);

        // Glowing center lines
        const lineGeo = new THREE.PlaneGeometry(0.8, this.trackLength * 2);
        const lineMat = new THREE.MeshBasicMaterial({ color: 0x00f5ff });
        const line = new THREE.Mesh(lineGeo, lineMat);
        line.rotation.x = -Math.PI / 2;
        line.position.set(0, 0.08, 0);
        this.scene.add(line);

        // Side neon borders
        const borderMat = new THREE.MeshBasicMaterial({ color: 0xff007f });
        const leftBorder = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.2, this.trackLength * 2), borderMat);
        leftBorder.position.set(-18, 0.1, 0);
        this.scene.add(leftBorder);

        const rightBorder = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.2, this.trackLength * 2), borderMat);
        rightBorder.position.set(18, 0.1, 0);
        this.scene.add(rightBorder);

        // Start / Finish Line arch or gates
        for (let l = -this.trackLength; l <= this.trackLength; l += this.trackLength) {
            const gateMat = new THREE.MeshBasicMaterial({ color: 0xffb800 });
            const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(1, 15, 1), gateMat);
            leftPillar.position.set(-18, 7.5, l);
            this.scene.add(leftPillar);
            const rightPillar = new THREE.Mesh(new THREE.BoxGeometry(1, 15, 1), gateMat);
            rightPillar.position.set(18, 7.5, l);
            this.scene.add(rightPillar);
            const topBeam = new THREE.Mesh(new THREE.BoxGeometry(37, 1, 1), gateMat);
            topBeam.position.set(0, 15, l);
            this.scene.add(topBeam);
        }
    }

    createCityEnvironment() {
        this.scene.add(this.buildingsGroup);
        this.scene.add(this.propsGroup);

        const buildingColors = [0x1b2742, 0x11182b, 0x241b35, 0x0d2137];
        
        // Procedural Skyscrapers along the track
        for (let i = -this.trackLength; i < this.trackLength; i += 60) {
            if (Math.abs(i) < 50) continue; // Keep start area clear

            [-1, 1].forEach(side => {
                const xPos = side * (32 + Math.random() * 25);
                const width = 18 + Math.random() * 22;
                const height = 80 + Math.random() * 180;
                const depth = 18 + Math.random() * 22;

                const bGeo = new THREE.BoxGeometry(width, height, depth);
                const color = buildingColors[Math.floor(Math.random() * buildingColors.length)];
                const bMat = new THREE.MeshStandardMaterial({ color: color, roughness: 0.5 });
                const building = new THREE.Mesh(bGeo, bMat);
                building.position.set(xPos, height / 2, i);
                building.castShadow = true;
                building.receiveShadow = true;
                this.buildingsGroup.add(building);

                // Add glowing windows / neon strip
                if (Math.random() > 0.3) {
                    const neonMat = new THREE.MeshBasicMaterial({ color: Math.random() > 0.5 ? 0x00f5ff : 0xff007f });
                    const strip = new THREE.Mesh(new THREE.BoxGeometry(width + 0.5, 2, depth + 0.5), neonMat);
                    strip.position.set(xPos, height * (0.2 + Math.random() * 0.6), i);
                    this.buildingsGroup.add(strip);
                }
            });

            // Street lamps
            [-18.5, 18.5].forEach(xPos => {
                const poleGeo = new THREE.CylinderGeometry(0.3, 0.3, 12);
                const poleMat = new THREE.MeshStandardMaterial({ color: 0x333b52 });
                const pole = new THREE.Mesh(poleGeo, poleMat);
                pole.position.set(xPos, 6, i);
                this.propsGroup.add(pole);

                const lampLight = new THREE.PointLight(0x00f5ff, 1.5, 30);
                lampLight.position.set(xPos, 11, i);
                this.propsGroup.add(lampLight);
            });
        }
    }

    createPlayerCar() {
        const carGroup = new THREE.Group();

        // Sporty Body
        const bodyGeo = new THREE.BoxGeometry(2.2, 0.8, 4.6);
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0x8b5cf6, metalness: 0.8, roughness: 0.2 });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.position.y = 0.6;
        body.castShadow = true;
        carGroup.add(body);

        // Cabin / Roof
        const cabinGeo = new THREE.BoxGeometry(1.6, 0.6, 2.2);
        const cabinMat = new THREE.MeshStandardMaterial({ color: 0x11182b, metalness: 0.9, roughness: 0.1 });
        const cabin = new THREE.Mesh(cabinGeo, cabinMat);
        cabin.position.set(0, 1.1, -0.2);
        carGroup.add(cabin);

        // Neon underglow strip
        const underglowMat = new THREE.MeshBasicMaterial({ color: 0x00f5ff });
        const underglow = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.1, 4.7), underglowMat);
        underglow.position.y = 0.22;
        carGroup.add(underglow);

        // Wheels
        this.car.wheels = [];
        const wheelGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.4, 24);
        wheelGeo.rotateZ(Math.PI / 2);
        const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.5 });

        const wheelPositions = [
            [-1.2, 0.45, 1.5],   // Front Left
            [1.2, 0.45, 1.5],    // Front Right
            [-1.2, 0.45, -1.5],  // Rear Left
            [1.2, 0.45, -1.5]    // Rear Right
        ];

        wheelPositions.forEach(pos => {
            const wheel = new THREE.Mesh(wheelGeo, wheelMat);
            wheel.position.set(...pos);
            wheel.castShadow = true;
            carGroup.add(wheel);
            this.car.wheels.push(wheel);
        });

        this.car.mesh = carGroup;
        this.scene.add(carGroup);
    }

    createOpponents() {
        this.opponents = [];
        const opColors = [0xff007f, 0xffb800, 0x22d3ee, 0x3b82f6, 0x10b981];

        for (let i = 0; i < 5; i++) {
            const opGroup = new THREE.Group();
            const bodyGeo = new THREE.BoxGeometry(2.2, 0.8, 4.6);
            const bodyMat = new THREE.MeshStandardMaterial({ color: opColors[i], metalness: 0.7, roughness: 0.3 });
            const body = new THREE.Mesh(bodyGeo, bodyMat);
            body.position.y = 0.6;
            body.castShadow = true;
            opGroup.add(body);

            const xOffset = (Math.random() - 0.5) * 26;
            const zPos = -100 - (i * 90);
            opGroup.position.set(xOffset, 0, zPos);
            this.scene.add(opGroup);

            this.opponents.push({
                mesh: opGroup,
                x: xOffset,
                z: zPos,
                speed: 1.3 + Math.random() * 0.4,
                targetLane: xOffset
            });
        }
    }

    createTrafficObstacles() {
        this.trafficObstacles = [];
        const blockGeo = new THREE.BoxGeometry(2.4, 1.2, 2.4);
        const blockMat = new THREE.MeshStandardMaterial({ color: 0xff3366, roughness: 0.4 });

        for (let i = -this.trackLength + 200; i < this.trackLength - 200; i += 180) {
            const xOffset = (Math.random() - 0.5) * 28;
            const obstacle = new THREE.Mesh(blockGeo, blockMat);
            obstacle.position.set(xOffset, 0.6, i);
            obstacle.castShadow = true;
            this.scene.add(obstacle);
            this.trafficObstacles.push(obstacle);
        }
    }

    initUI() {
        document.getElementById('start-btn').addEventListener('click', () => this.startGame());
        document.getElementById('pause-btn').addEventListener('click', () => this.pauseGame());
        document.getElementById('resume-btn').addEventListener('click', () => this.resumeGame());
        document.getElementById('restart-btn').addEventListener('click', () => this.restartGame());
        document.getElementById('menu-btn').addEventListener('click', () => this.returnToMenu());
        document.getElementById('go-restart-btn').addEventListener('click', () => this.restartGame());
        document.getElementById('go-menu-btn').addEventListener('click', () => this.returnToMenu());

        // Quality and Difficulty selectors
        document.querySelectorAll('[data-quality]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('[data-quality]').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.quality = e.target.getAttribute('data-quality');
            });
        });

        document.querySelectorAll('[data-diff]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('[data-diff]').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.difficulty = e.target.getAttribute('data-diff');
            });
        });
    }

    bindEvents() {
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });

        // Keyboard controls
        window.addEventListener('keydown', (e) => this.handleKey(e, true));
        window.addEventListener('keyup', (e) => this.handleKey(e, false));

        // Touch controls for mobile
        const bindTouch = (id, key) => {
            const el = document.getElementById(id);
            if (!el) return;
            el.addEventListener('touchstart', (e) => { e.preventDefault(); this.touch[key] = true; el.classList.add('pressed'); }, { passive: false });
            el.addEventListener('touchend', (e) => { e.preventDefault(); this.touch[key] = false; el.classList.remove('pressed'); }, { passive: false });
            el.addEventListener('mousedown', () => { this.touch[key] = true; el.classList.add('pressed'); });
            el.addEventListener('mouseup', () => { this.touch[key] = false; el.classList.remove('pressed'); });
            el.addEventListener('mouseleave', () => { this.touch[key] = false; el.classList.remove('pressed'); });
        };

        bindTouch('btn-left', 'left');
        bindTouch('btn-right', 'right');
        bindTouch('btn-gas', 'gas');
        bindTouch('btn-brake', 'brake');
        bindTouch('btn-nitro', 'nitro');
    }

    handleKey(e, isDown) {
        switch(e.code) {
            case 'ArrowLeft':
            case 'KeyA':
                this.keys.left = isDown;
                break;
            case 'ArrowRight':
            case 'KeyD':
                this.keys.right = isDown;
                break;
            case 'ArrowUp':
            case 'KeyW':
                this.keys.gas = isDown;
                break;
            case 'ArrowDown':
            case 'KeyS':
            case 'Space':
                this.keys.brake = isDown;
                break;
            case 'ShiftLeft':
            case 'ShiftRight':
                this.keys.nitro = isDown;
                break;
        }
    }

    startGame() {
        document.getElementById('menu-overlay').classList.remove('active');
        document.getElementById('hud-overlay').classList.remove('hud-hidden');
        this.state = 'playing';
        this.resetRaceState();
    }

    pauseGame() {
        if (this.state !== 'playing') return;
        this.state = 'paused';
        document.getElementById('pause-overlay').classList.add('active');
    }

    resumeGame() {
        if (this.state !== 'paused') return;
        this.state = 'playing';
        document.getElementById('pause-overlay').classList.remove('active');
    }

    restartGame() {
        document.getElementById('pause-overlay').classList.remove('active');
        document.getElementById('gameover-overlay').classList.remove('active');
        document.getElementById('hud-overlay').classList.remove('hud-hidden');
        this.state = 'playing';
        this.resetRaceState();
    }

    resetRaceState() {
        this.raceTime = 0;
        this.lap = 1;
        this.car.z = 0;
        this.car.x = 0;
        this.car.speed = 0;
        this.car.nitro = 100;
        this.opponents.forEach((op, index) => {
            op.z = -100 - (index * 90);
            op.x = (Math.random() - 0.5) * 26;
        });
    }

    returnToMenu() {
        document.getElementById('pause-overlay').classList.remove('active');
        document.getElementById('gameover-overlay').classList.remove('active');
        document.getElementById('hud-overlay').classList.add('hud-hidden');
        document.getElementById('menu-overlay').classList.add('active');
        this.state = 'menu';
    }

    endGame(won) {
        this.state = 'gameover';
        document.getElementById('hud-overlay').classList.add('hud-hidden');
        document.getElementById('go-title').innerText = won ? 'ПОБЕДА В ГОНКЕ!' : 'ГОНКА ОКОНЧЕНА';
        document.getElementById('go-subtitle').innerText = won ? 'Вы первый пересекли финишную черту!' : 'Машина получила повреждения от препятствия.';
        document.getElementById('stat-time').innerText = this.formatTime(this.raceTime);
        document.getElementById('stat-lap').innerText = this.formatTime(Math.max(15.2, this.raceTime / this.maxLaps));
        document.getElementById('stat-pos').innerText = won ? '1 место' : '5 место';
        document.getElementById('gameover-overlay').classList.add('active');
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = (seconds % 60).toFixed(1);
        return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    update(dt) {
        if (this.state !== 'playing') return;

        this.raceTime += dt;

        const isGas = this.keys.gas || this.touch.gas;
        const isBrake = this.keys.brake || this.touch.brake;
        const isLeft = this.keys.left || this.touch.left;
        const isRight = this.keys.right || this.touch.right;
        const isNitro = (this.keys.nitro || this.touch.nitro) && this.car.nitro > 0;

        // Nitro logic
        if (isNitro) {
            this.car.nitro = Math.max(0, this.car.nitro - dt * 35);
            this.car.speed = Math.min(this.car.maxSpeedNitro, this.car.speed + this.car.acceleration * 1.8);
        } else {
            this.car.nitro = Math.min(100, this.car.nitro + dt * 10);
            if (isGas) {
                this.car.speed = Math.min(this.car.maxSpeed, this.car.speed + this.car.acceleration);
            } else if (isBrake) {
                this.car.speed = Math.max(0, this.car.speed - this.car.braking);
            } else {
                this.car.speed = Math.max(0, this.car.speed - this.car.friction);
            }
        }

        // Steering & Tilt
        let targetTilt = 0;
        if (isLeft) {
            this.car.x -= this.car.turnSpeed * (this.car.speed / this.car.maxSpeed);
            targetTilt = 0.15;
        } else if (isRight) {
            this.car.x += this.car.turnSpeed * (this.car.speed / this.car.maxSpeed);
            targetTilt = -0.15;
        }

        // Bound road limits
        this.car.x = Math.max(-16.5, Math.min(16.5, this.car.x));

        // Move player forward
        this.car.z -= this.car.speed;

        // Body tilt interpolation
        this.car.bodyTilt += (targetTilt - this.car.bodyTilt) * 0.1;
        if (this.car.mesh) {
            this.car.mesh.rotation.z = this.car.bodyTilt;
            this.car.mesh.position.set(this.car.x, 0, this.car.z);

            // Rotate wheels
            this.car.wheels.forEach(w => {
                w.rotation.x -= this.car.speed * 0.5;
            });
        }

        // Camera follow
        if (this.camera && this.car.mesh) {
            this.camera.position.set(
                this.car.x * 0.5,
                this.car.mesh.position.y + 3.8,
                this.car.mesh.position.z + 10
            );
            const lookAtTarget = new THREE.Vector3(
                this.car.x,
                this.car.mesh.position.y + 1,
                this.car.mesh.position.z - 15
            );
            this.camera.lookAt(lookAtTarget);
        }

        // Opponents AI movement
        this.opponents.forEach((op) => {
            op.z -= op.speed;
            if (Math.random() < 0.01) {
                op.targetLane = (Math.random() - 0.5) * 26;
            }
            op.x += (op.targetLane - op.x) * 0.02;
            op.mesh.position.set(op.x, 0, op.z);

            if (op.z > this.car.z + 60) {
                op.z = this.car.z - 500 - Math.random() * 200;
            }

            // Collision check with player
            const dist = Math.hypot(this.car.x - op.x, this.car.z - op.z);
            if (dist < 2.5) {
                this.car.speed *= 0.5;
                op.speed *= 0.8;
            }
        });

        // Check obstacles collision
        this.trafficObstacles.forEach((obs) => {
            const dist = Math.hypot(this.car.x - obs.position.x, this.car.z - obs.position.z);
            if (dist < 2.2) {
                this.car.speed = 0;
                this.endGame(false);
            }
        });

        // Lap progression & win check
        if (Math.abs(this.car.z) > this.lap * this.trackLength) {
            this.lap++;
            if (this.lap > this.maxLaps) {
                this.endGame(true);
            }
        }

        // Update HUD DOM elements
        document.getElementById('speed-num').innerText = Math.round(this.car.speed * 85);
        document.getElementById('nitro-fill').style.width = `${this.car.nitro}%`;
        document.getElementById('lap-num').innerText = `${Math.min(this.lap, this.maxLaps)}/${this.maxLaps}`;
        document.getElementById('time-num').innerText = this.formatTime(this.raceTime);

        // Render Minimap
        this.renderMinimap();
    }

    renderMinimap() {
        if (!this.radarCtx) return;
        const ctx = this.radarCtx;
        const w = this.radarCanvas.width;
        const h = this.radarCanvas.height;

        ctx.clearRect(0, 0, w, h);

        // Draw track base
        ctx.fillStyle = '#1A1635';
        ctx.fillRect(w / 2 - 4, 0, 8, h);

        // Draw player
        const py = h - 20;
        const px = w / 2 + (this.car.x / 18) * (w / 2 - 10);
        ctx.fillStyle = '#00F5FF';
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fill();

        // Draw opponents
        this.opponents.forEach(op => {
            const relZ = op.z - this.car.z;
            if (Math.abs(relZ) < 300) {
                const oy = py + (relZ / 300) * (h - 20);
                const ox = w / 2 + (op.x / 18) * (w / 2 - 10);
                ctx.fillStyle = '#FF007F';
                ctx.beginPath();
                ctx.arc(ox, oy, 3, 0, Math.PI * 2);
                ctx.fill();
            }
        });
    }

    animate() {
        requestAnimationFrame(this.animate);
        const dt = Math.min(this.clock.getDelta(), 0.1);
        this.update(dt);
        if (this.renderer && this.scene && this.camera) {
            this.renderer.render(this.scene, this.camera);
        }
    }
}

// Initialize game on window load
window.addEventListener('DOMContentLoaded', () => {
    window.game = new NeonCityGame();
});