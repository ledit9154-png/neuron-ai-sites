/* ========================================== */
/* FUTURE MOTORS — APPLICATION RUNTIME        */
/* ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Lenis Smooth Scrolling (with reduced motion check)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    let lenis = null;
    if (!prefersReducedMotion && typeof Lenis !== 'undefined') {
        try {
            lenis = new Lenis({
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                direction: 'vertical',
                smooth: true
            });

            function raf(time) {
                lenis.raf(time);
                requestAnimationFrame(raf);
            }
            requestAnimationFrame(raf);
        } catch (e) {
            console.warn('Lenis failed to initialize:', e);
        }
    }

    // 2. Ambient Canvas Particle & Light Grid Background Animation
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];

        function resizeCanvas() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.size = Math.random() * 2 + 1;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0) this.x = width;
                if (this.x > width) this.x = 0;
                if (this.y < 0) this.y = height;
                if (this.y > height) this.y = 0;
            }

            draw() {
                ctx.fillStyle = 'rgba(0, 242, 254, 0.3)';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const particleCount = prefersReducedMotion ? 15 : 60;
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function animateCanvas() {
            ctx.clearRect(0, 0, width, height);
            
            // Draw cyber grid lines
            ctx.strokeStyle = 'rgba(42, 46, 61, 0.15)';
            ctx.lineWidth = 1;
            let gridSize = 80;
            for (let x = 0; x < width; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
            }
            for (let y = 0; y < height; y += gridSize) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            requestAnimationFrame(animateCanvas);
        }
        animateCanvas();
    }

    // 3. Mobile Navigation Drawer
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link, #mobile-testdrive-btn');

    if (mobileToggle && mobileMenu) {
        function toggleMobileMenu() {
            mobileMenu.classList.toggle('open');
            const isOpen = mobileMenu.classList.contains('open');
            mobileToggle.setAttribute('aria-expanded', isOpen);
        }

        mobileToggle.addEventListener('click', toggleMobileMenu);
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('open');
                mobileToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 4. Interactive Car Collection Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const carCards = document.querySelectorAll('.car-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const targetCar = btn.getAttribute('data-car');
            carCards.forEach(card => {
                card.classList.remove('active');
                if (card.id === `card-${targetCar}`) {
                    card.classList.add('active');
                }
            });
        });
    });

    // 5. Specification detail buttons handler
    const specDetailBtns = document.querySelectorAll('.spec-detail-btn');
    specDetailBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const model = btn.getAttribute('data-model');
            const activeTab = document.querySelector(`.tab-btn[data-car="${model}"]`);
            if (activeTab) activeTab.click();
            document.getElementById('specs').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // 6. GSAP Counter Animation & Scroll Animations
    if (!prefersReducedMotion && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Counters animation
        const counters = document.querySelectorAll('.metric-value');
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-count'));
            const suffix = counter.getAttribute('data-suffix') || '';
            
            ScrollTrigger.create({
                trigger: counter,
                start: 'top 85%',
                once: true,
                onEnter: () => {
                    gsap.to({ val: 0 }, {
                        val: target,
                        duration: 2.2,
                        ease: 'power2.out',
                        onUpdate: function() {
                            let currentVal = this.targets()[0].val;
                            if (target >= 100) {
                                counter.innerText = Math.round(currentVal) + suffix;
                            } else {
                                counter.innerText = currentVal.toFixed(1) + suffix;
                            }
                        }
                    });
                }
            });
        });

        // Section reveals
        gsap.utils.toArray('.tech-card, .gallery-item, .car-card').forEach(element => {
            gsap.from(element, {
                scrollTrigger: {
                    trigger: element,
                    start: 'top 88%',
                    toggleActions: 'play none none none'
                },
                y: 40,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out'
            });
        });
    }

    // 7. Three.js Interactive 3D Showroom
    const container = document.getElementById('canvas-container');
    const loadingEl = document.getElementById('showroom-loading');

    if (container && typeof THREE !== 'undefined') {
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x0a0c10);

        const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
        camera.position.set(6, 3, 7);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
        container.appendChild(renderer.domElement);

        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
        scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0x00f2fe, 3);
        dirLight.position.set(10, 20, 10);
        dirLight.castShadow = true;
        scene.add(dirLight);

        const pointLight = new THREE.PointLight(0x4facfe, 4, 50);
        pointLight.position.set(-10, 5, -10);
        scene.add(pointLight);

        // Procedural High-End Hypercar Assembly
        const carGroup = new THREE.Group();

        // Car Body Material
        const carMaterial = new THREE.MeshPhysicalMaterial({
            color: 0x00f2fe,
            metalness: 0.9,
            roughness: 0.1,
            clearcoat: 1.0,
            clearcoatRoughness: 0.05
        });

        const glassMaterial = new THREE.MeshPhysicalMaterial({
            color: 0x111111,
            metalness: 0.1,
            roughness: 0.1,
            transmission: 0.9,
            transparent: true,
            opacity: 0.7
        });

        const wheelMaterial = new THREE.MeshStandardMaterial({
            color: 0x1a1a1a,
            metalness: 0.8,
            roughness: 0.3
        });

        // Main Chassis
        const chassisGeo = new THREE.BoxGeometry(2.2, 0.5, 4.4);
        const chassis = new THREE.Mesh(chassisGeo, carMaterial);
        chassis.position.y = 0.5;
        carGroup.add(chassis);

        // Cabin / Canopy
        const cabinGeo = new THREE.BoxGeometry(1.5, 0.55, 2.2);
        const cabin = new THREE.Mesh(cabinGeo, glassMaterial);
        cabin.position.set(0, 0.95, -0.1);
        carGroup.add(cabin);

        // Wheels
        const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 32);
        wheelGeo.rotateZ(Math.PI / 2);

        const wheelPositions = [
            [-1.2, 0.4, 1.4],
            [1.2, 0.4, 1.4],
            [-1.2, 0.4, -1.4],
            [1.2, 0.4, -1.4]
        ];

        wheelPositions.forEach(pos => {
            const wheel = new THREE.Mesh(wheelGeo, wheelMaterial);
            wheel.position.set(...pos);
            carGroup.add(wheel);
        });

        // Ground Platform
        const platformGeo = new THREE.CylinderGeometry(5, 5, 0.2, 64);
        const platformMat = new THREE.MeshStandardMaterial({ color: 0x151720, metalness: 0.5, roughness: 0.8 });
        const platform = new THREE.Mesh(platformGeo, platformMat);
        platform.position.y = -0.1;
        scene.add(platform);

        scene.add(carGroup);

        // Hide loading indicator
        setTimeout(() => {
            if (loadingEl) {
                loadingEl.style.opacity = '0';
                setTimeout(() => loadingEl.remove(), 500);
            }
        }, 800);

        // Interaction (Orbit rotation with mouse/touch)
        let isDragging = false;
        let previousMousePosition = { x: 0, y: 0 };
        let autoRotate = true;

        container.addEventListener('mousedown', (e) => {
            isDragging = true;
            previousMousePosition = { x: e.clientX, y: e.clientY };
            autoRotate = false;
            const rotBtn = document.getElementById('toggle-rotation-btn');
            if (rotBtn) rotBtn.innerText = 'Возобновить вращение';
        });

        container.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            const deltaX = e.clientX - previousMousePosition.x;
            carGroup.rotation.y += deltaX * 0.008;
            previousMousePosition = { x: e.clientX, y: e.clientY };
        });

        window.addEventListener('mouseup', () => {
            isDragging = false;
        });

        // Touch support
        container.addEventListener('touchstart', (e) => {
            isDragging = true;
            previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
            autoRotate = false;
            const rotBtn = document.getElementById('toggle-rotation-btn');
            if (rotBtn) rotBtn.innerText = 'Возобновить вращение';
        });

        container.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            const deltaX = e.touches[0].clientX - previousMousePosition.x;
            carGroup.rotation.y += deltaX * 0.008;
            previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        });

        container.addEventListener('touchend', () => {
            isDragging = false;
        });

        // Toggle rotation button
        const toggleRotationBtn = document.getElementById('toggle-rotation-btn');
        if (toggleRotationBtn) {
            toggleRotationBtn.addEventListener('click', () => {
                autoRotate = !autoRotate;
                toggleRotationBtn.innerText = autoRotate ? 'Остановить вращение' : 'Возобновить вращение';
            });
        }

        // Color Picker
        const colorBtns = document.querySelectorAll('.color-btn');
        colorBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                colorBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const hexColor = btn.getAttribute('data-color');
                carMaterial.color.set(hexColor);
            });
        });

        // Environment Picker
        const envBtns = document.querySelectorAll('.env-btn');
        envBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                envBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const envType = btn.getAttribute('data-env');
                if (envType === 'cyber') {
                    scene.background.set(0x0a0c10);
                    dirLight.color.set(0x00f2fe);
                } else if (envType === 'night') {
                    scene.background.set(0x020205);
                    dirLight.color.set(0xa855f7);
                } else if (envType === 'sunset') {
                    scene.background.set(0x150805);
                    dirLight.color.set(0xff6b6b);
                }
            });
        });

        // Resize handler
        window.addEventListener('resize', () => {
            if (!container) return;
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        });

        // Render Loop
        function animate3D() {
            requestAnimationFrame(animate3D);
            if (autoRotate) {
                carGroup.rotation.y += 0.004;
            }
            renderer.render(scene, camera);
        }
        animate3D();
    }

    // 8. Lightbox Gallery
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.getAttribute('data-lightbox');
            if (lightboxImg && lightboxModal) {
                lightboxImg.src = imgSrc;
                lightboxModal.classList.add('open');
            }
        });
    });

    function closeLightbox() {
        if (lightboxModal && lightboxImg) {
            lightboxModal.classList.remove('open');
            lightboxImg.src = '';
        }
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxModal) {
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) closeLightbox();
        });
    }

    // 9. Modals & Form Submissions
    const testdriveModalBtn = document.getElementById('open-testdrive-modal');
    const mobileTestdriveBtn = document.getElementById('mobile-testdrive-btn');
    const orderCustomBtn = document.getElementById('order-custom-car');
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const testdriveForm = document.getElementById('testdrive-form');

    function openModalHandler() {
        if (successModal) successModal.classList.add('open');
    }

    if (testdriveModalBtn) testdriveModalBtn.addEventListener('click', () => {
        const contactSec = document.getElementById('contact');
        if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
    });
    if (mobileTestdriveBtn) mobileTestdriveBtn.addEventListener('click', () => {
        const contactSec = document.getElementById('contact');
        if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
    });
    if (orderCustomBtn) orderCustomBtn.addEventListener('click', openModalHandler);

    if (testdriveForm) {
        testdriveForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (successModal) successModal.classList.add('open');
            testdriveForm.reset();
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            if (successModal) successModal.classList.remove('open');
        });
    }

    if (successModal) {
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('open');
            }
        });
    }

    // Configure buttons sync with showroom
    const configureBtns = document.querySelectorAll('.configure-btn');
    configureBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const modelName = btn.getAttribute('data-model');
            const activeModelNameEl = document.getElementById('active-model-name');
            if (activeModelNameEl) {
                activeModelNameEl.innerText = modelName + ' Hypersport';
            }
            const showroomSec = document.getElementById('showroom');
            if (showroomSec) {
                showroomSec.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

});