class Vehicle {
    constructor(scene) {
        this.scene = scene;
        this.speed = 0;
        this.maxSpeed = 60; // m/s (~216 km/h)
        this.acceleration = 15;
        this.braking = 25;
        this.steering = 0;
        this.maxSteering = 0.04;
        this.gear = 1;
        
        this.mesh = new THREE.Group();
        this.scene.add(this.mesh);

        this.loadModel();
    }

    loadModel() {
        // Fallback procedural detailed sporty car in case GLB fails
        this.createFallbackCar();

        const loader = new THREE.GLTFLoader();
        // Try loading a realistic car model or fallback cleanly
        loader.load(
            'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/ferrari.glb',
            (gltf) => {
                this.scene.remove(this.mesh);
                this.mesh = gltf.scene;
                this.mesh.scale.set(1.2, 1.2, 1.2);
                this.mesh.rotation.y = Math.PI;
                
                this.mesh.traverse((child) => {
                    if (child.isMesh) {
                        child.castShadow = true;
                        child.receiveShadow = true;
                        if (child.material) {
                            child.material.metalness = 0.8;
                            child.material.roughness = 0.2;
                        }
                    }
                });

                this.scene.add(this.mesh);
                this.reset();
            },
            (xhr) => {},
            (error) => {
                console.warn('GLB load failed, using high-detail fallback car mesh.', error);
            }
        );
    }

    createFallbackCar() {
        const carGroup = new THREE.Group();

        // Body
        const bodyGeo = new THREE.BoxGeometry(2, 0.8, 4.5);
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0x00f3ff, metalness: 0.9, roughness: 0.1 });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.position.y = 0.6;
        body.castShadow = true;
        carGroup.add(body);

        // Cabin
        const cabinGeo = new THREE.BoxGeometry(1.6, 0.6, 2.2);
        const cabinMat = new THREE.MeshStandardMaterial({ color: 0x111122, metalness: 0.9, roughness: 0.1, transparent: true, opacity: 0.8 });
        const cabin = new THREE.Mesh(cabinGeo, cabinMat);
        cabin.position.set(0, 1.2, -0.2);
        carGroup.add(cabin);

        // Wheels
        const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 24);
        wheelGeo.rotateZ(Math.PI / 2);
        const wheelMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.8 });
        
        const wheelPositions = [
            [-1, 0.4, 1.5], [1, 0.4, 1.5],
            [-1, 0.4, -1.5], [1, 0.4, -1.5]
        ];

        this.wheels = [];
        wheelPositions.forEach(pos => {
            const wheel = new THREE.Mesh(wheelGeo, wheelMat);
            wheel.position.set(...pos);
            wheel.castShadow = true;
            carGroup.add(wheel);
            this.wheels.push(wheel);
        });

        // Headlights
        const lightGeo = new THREE.BoxGeometry(0.4, 0.1, 0.1);
        const lightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const hl1 = new THREE.Mesh(lightGeo, lightMat);
        hl1.position.set(-0.7, 0.6, 2.26);
        const hl2 = hl1.clone();
        hl2.position.set(0.7, 0.6, 2.26);
        carGroup.add(hl1, hl2);

        this.mesh = carGroup;
        this.scene.add(this.mesh);
    }

    reset() {
        this.speed = 0;
        this.mesh.position.set(0, 0, 0);
        this.mesh.rotation.set(0, 0, 0);
    }

    update(dt, controls) {
        // Acceleration / Braking
        if (controls.forward) {
            this.speed += this.acceleration * dt;
        } else if (controls.brake) {
            this.speed -= this.braking * dt;
        } else {
            this.speed *= 0.98; // Natural friction
        }

        this.speed = Math.max(-15, Math.min(this.speed, this.maxSpeed));

        // Steering
        let steerDirection = 0;
        if (Math.abs(this.speed) > 0.5) {
            if (controls.left) steerDirection = 1;
            if (controls.right) steerDirection = -1;
            
            const turnFactor = this.speed / this.maxSpeed;
            this.mesh.rotation.y += steerDirection * this.maxSteering * (0.5 + 0.5 * Math.abs(turnFactor));
        }

        // Move forward along car's heading
        const moveVector = new THREE.Vector3(0, 0, 1);
        moveVector.applyQuaternion(this.mesh.quaternion);
        moveVector.multiplyScalar(this.speed * dt);
        this.mesh.position.add(moveVector);

        // Keep within road bounds (-14 to 14)
        this.mesh.position.x = Math.max(-14, Math.min(14, this.mesh.position.x));

        // Gear calculation
        const spdKmH = Math.abs(this.speed * 3.6);
        if (spdKmH < 40) this.gear = 1;
        else if (spdKmH < 90) this.gear = 2;
        else if (spdKmH < 140) this.gear = 3;
        else if (spdKmH < 180) this.gear = 4;
        else this.gear = 5;
    }

    getBoundingBox() {
        const box = new THREE.Box3().setFromObject(this.mesh);
        return box;
    }
}