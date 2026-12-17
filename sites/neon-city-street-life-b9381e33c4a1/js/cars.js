const CAR_MODELS = [
    {
        id: 'apex',
        name: 'Apex Predator V8',
        price: 0,
        color: '#ff0055',
        maxSpeed: 2.2,
        acceleration: 0.018,
        braking: 0.045,
        handling: 0.038,
        unlocked: true
    },
    {
        id: 'phantom',
        name: 'Cyber Phantom GT',
        price: 50000,
        color: '#00ffcc',
        maxSpeed: 2.6,
        acceleration: 0.022,
        braking: 0.05,
        handling: 0.042,
        unlocked: false
    },
    {
        id: 'titan',
        name: 'Titanium Beast SUV',
        price: 90000,
        color: '#ffaa00',
        maxSpeed: 1.9,
        acceleration: 0.025,
        braking: 0.06,
        handling: 0.030,
        unlocked: false
    },
    {
        id: 'hyperion',
        name: 'Hyperion Hypercar',
        price: 200000,
        color: '#8800ff',
        maxSpeed: 3.2,
        acceleration: 0.030,
        braking: 0.07,
        handling: 0.048,
        unlocked: false
    }
];

class Car {
    constructor(scene, carConfig) {
        this.scene = scene;
        this.config = carConfig;
        this.mesh = null;
        this.bodyMesh = null;
        
        this.position = new THREE.Vector3(0, 0.4, 0);
        this.rotation = 0;
        this.speed = 0;
        this.gear = 1;
        
        // Базовые характеристики
        this.maxSpeed = carConfig.maxSpeed;
        this.acceleration = carConfig.acceleration;
        this.braking = carConfig.braking;
        this.turnSpeed = carConfig.handling;
        this.driftFactor = 1.0;
        
        this.width = 2.2;
        this.length = 4.6;
        
        this.buildCar();
    }

    applyUpgrades(levels) {
        // levels: { engine, brakes, handling }
        const engineBonus = 1 + (levels.engine - 1) * 0.15;
        const brakeBonus = 1 + (levels.brakes - 1) * 0.2;
        const handlingBonus = 1 + (levels.handling - 1) * 0.15;

        this.maxSpeed = this.config.maxSpeed * engineBonus;
        this.acceleration = this.config.acceleration * engineBonus;
        this.braking = this.config.braking * brakeBonus;
        this.turnSpeed = this.config.handling * handlingBonus;
    }

    buildCar() {
        this.mesh = new THREE.Group();

        // Основной кузов спорткара
        const bodyGeo = new THREE.BoxGeometry(2.0, 0.6, 4.4);
        const bodyMat = new THREE.MeshStandardMaterial({
            color: this.config.color,
            metalness: 0.85,
            roughness: 0.15
        });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.position.y = 0.5;
        body.castShadow = true;
        body.receiveShadow = true;
        this.mesh.add(body);
        this.bodyMesh = body;

        // Кабина
        const cabinGeo = new THREE.BoxGeometry(1.5, 0.5, 2.2);
        const cabinMat = new THREE.MeshStandardMaterial({
            color: 0x111122,
            metalness: 0.9,
            roughness: 0.1
        });
        const cabin = new THREE.Mesh(cabinGeo, cabinMat);
        cabin.position.set(0, 0.95, -0.2);
        cabin.castShadow = true;
        this.mesh.add(cabin);

        // Спойлер
        const spoilerGeo = new THREE.BoxGeometry(1.8, 0.1, 0.6);
        const spoilerMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.6, roughness: 0.4 });
        const spoiler = new THREE.Mesh(spoilerGeo, spoilerMat);
        spoiler.position.set(0, 1.0, -2.0);
        this.mesh.add(spoiler);

        // Стойки спойлера
        const sp1 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.4, 0.1), spoilerMat);
        sp1.position.set(0.7, 0.7, -2.0);
        this.mesh.add(sp1);
        const sp2 = sp1.clone();
        sp2.position.x = -0.7;
        this.mesh.add(sp2);

        // Колеса
        const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.35, 16);
        wheelGeo.rotateZ(Math.PI / 2);
        const wheelMat = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.8 });

        const wheelPositions = [
            { x: 1.0, y: 0.4, z: 1.4 },
            { x: -1.0, y: 0.4, z: 1.4 },
            { x: 1.0, y: 0.4, z: -1.4 },
            { x: -1.0, y: 0.4, z: -1.4 }
        ];

        this.wheels = [];
        wheelPositions.forEach(pos => {
            const wheel = new THREE.Mesh(wheelGeo, wheelMat);
            wheel.position.set(pos.x, pos.y, pos.z);
            wheel.castShadow = true;
            this.mesh.add(wheel);
            this.wheels.push(wheel);
        });

        // Неоновые фары
        const lightGeo = new THREE.BoxGeometry(0.3, 0.1, 0.1);
        const lightMat = new THREE.MeshBasicMaterial({ color: 0x00ffff });
        
        const hL1 = new THREE.Mesh(lightGeo, lightMat);
        hL1.position.set(0.8, 0.5, 2.25);
        this.mesh.add(hL1);
        const hL2 = hL1.clone();
        hL2.position.x = -0.8;
        this.mesh.add(hL2);

        // Подсветка фар
        const spotLight = new THREE.SpotLight(0x00ffff, 3.5, 35, Math.PI / 4, 0.4, 1);
        spotLight.position.set(0, 0.6, 2);
        spotLight.target.position.set(0, 0, 15);
        this.mesh.add(spotLight);
        this.mesh.add(spotLight.target);

        this.scene.add(this.mesh);
    }

    setColor(hex) {
        if (this.bodyMesh) {
            this.bodyMesh.material.color.set(hex);
        }
    }

    update(input, city, onCrash) {
        // Ускорение / Торможение
        if (input.forward) {
            this.speed += this.acceleration;
            if (this.speed > this.maxSpeed) this.speed = this.maxSpeed;
        } else if (input.backward) {
            this.speed -= this.braking;
            if (this.speed < -this.maxSpeed * 0.4) this.speed = -this.maxSpeed * 0.4;
        } else {
            if (this.speed > 0) {
                this.speed -= 0.012;
                if (this.speed < 0) this.speed = 0;
            } else if (this.speed < 0) {
                this.speed += 0.012;
                if (this.speed > 0) this.speed = 0;
            }
        }

        // Ручной тормоз / Дрифт
        if (input.handbrake) {
            this.driftFactor = 1.9;
            this.speed *= 0.975;
        } else {
            this.driftFactor = 1.0;
        }

        // Повороты
        if (Math.abs(this.speed) > 0.05) {
            const turnMult = Math.sign(this.speed) * (Math.abs(this.speed) / this.maxSpeed) * this.turnSpeed * this.driftFactor;
            if (input.left) this.rotation += turnMult;
            if (input.right) this.rotation -= turnMult;
        }

        // Расчет нового положения
        const newX = this.position.x + Math.sin(this.rotation) * this.speed;
        const newZ = this.position.z + Math.cos(this.rotation) * this.speed;

        // Проверка столкновений с объектами города
        if (city && city.checkCollision(newX, newZ, this.width, this.length)) {
            const impactSpeed = Math.abs(this.speed);
            this.speed = -this.speed * 0.3;
            if (impactSpeed > 0.5 && onCrash) {
                onCrash();
            }
        } else {
            this.position.x = newX;
            this.position.z = newZ;
        }

        // Обновление меша
        this.mesh.position.copy(this.position);
        this.mesh.rotation.y = this.rotation;

        // Вращение колес
        if (this.wheels) {
            this.wheels.forEach(w => w.rotation.x += this.speed * 2.5);
        }

        // Определение текущей передачи для HUD
        const absKmh = this.getSpeedKmh();
        if (absKmh < 45) this.gear = 1;
        else if (absKmh < 95) this.gear = 2;
        else if (absKmh < 155) this.gear = 3;
        else if (absKmh < 215) this.gear = 4;
        else this.gear = 5;
    }

    getSpeedKmh() {
        return Math.round(Math.abs(this.speed) * 110);
    }
}