document.addEventListener('DOMContentLoaded', () => {
    // 1. Мобильное меню с улучшенным UX и закрытием по клику на ссылку
    const burgerBtn = document.getElementById('burgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function toggleMobileMenu() {
        const isOpen = mobileMenu.classList.toggle('open');
        burgerBtn.classList.toggle('active', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    if (burgerBtn && mobileMenu) {
        burgerBtn.addEventListener('click', toggleMobileMenu);
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('open');
                burgerBtn.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // 2. Анимированные счетчики в Hero через GSAP ScrollTrigger
    const statNums = document.querySelectorAll('.stat-num');
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        statNums.forEach(el => {
            const target = parseFloat(el.getAttribute('data-count'));
            const suffix = el.getAttribute('data-suffix') || '';
            const decimals = parseInt(el.getAttribute('data-decimals')) || 0;

            gsap.fromTo(el, {
                innerText: 0
            }, {
                innerText: target,
                duration: 2,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    once: true
                },
                snap: { innerText: decimals === 0 ? 1 : 0.1 },
                onUpdate: function() {
                    const currentVal = parseFloat(el.innerText);
                    el.innerText = decimals > 0 ? currentVal.toFixed(decimals) + suffix : Math.round(currentVal) + suffix;
                }
            });
        });
    }

    // 3. THREE.JS 3D МОДЕЛЬ АВТОМОБИЛЯ
    let scene, camera, renderer, carMesh, wheels = [], currentCarType = 'gt';
    let isDragging = false, previousMousePosition = { x: 0, y: 0 };
    let targetRotationX = 0, targetRotationY = 0;
    let currentCarColor = 0x1e40af;

    const canvasContainer = document.getElementById('canvasContainer');
    const canvas = document.getElementById('carCanvas');
    const canvasLoader = document.getElementById('canvasLoader');

    function init3D() {
        if (!canvas || !canvasContainer) return;

        scene = new THREE.Scene();
        scene.background = new THREE.Color(0x131620);

        camera = new THREE.PerspectiveCamera(45, canvasContainer.clientWidth / canvasContainer.clientHeight, 0.1, 1000);
        camera.position.set(6, 3, 6);
        camera.lookAt(0, 0, 0);

        renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
        renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;

        // Освещение студии
        const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
        scene.add(ambientLight);

        const dirLight1 = new THREE.DirectionalLight(0x3b82f6, 2.5);
        dirLight1.position.set(10, 20, 10);
        scene.add(dirLight1);

        const dirLight2 = new THREE.DirectionalLight(0x8b5cf6, 2.0);
        dirLight2.position.set(-10, -10, -10);
        scene.add(dirLight2);

        const pointLight = new THREE.PointLight(0xffffff, 2, 50);
        pointLight.position.set(0, 10, 0);
        scene.add(pointLight);

        // Создание процедурной 3D модели автомобиля
        buildCarModel(currentCarType);

        // Обработчики мыши / тач для вращения
        canvas.addEventListener('mousedown', (e) => {
            isDragging = true;
            previousMousePosition = { x: e.clientX, y: e.clientY };
        });

        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            const deltaX = e.clientX - previousMousePosition.x;
            const deltaY = e.clientY - previousMousePosition.y;

            targetRotationY += deltaX * 0.008;
            targetRotationX += deltaY * 0.005;
            targetRotationX = Math.max(-Math.PI / 4, Math.min(Math.PI / 4, targetRotationX));

            previousMousePosition = { x: e.clientX, y: e.clientY };
        });

        window.addEventListener('mouseup', () => {
            isDragging = false;
        });

        // Touch support
        canvas.addEventListener('touchstart', (e) => {
            if (e.touches.length === 1) {
                isDragging = true;
                previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
            }
        });

        window.addEventListener('touchmove', (e) => {
            if (!isDragging || e.touches.length !== 1) return;
            const deltaX = e.touches[0].clientX - previousMousePosition.x;
            const deltaY = e.touches[0].clientY - previousMousePosition.y;

            targetRotationY += deltaX * 0.008;
            targetRotationX += deltaY * 0.005;
            targetRotationX = Math.max(-Math.PI / 4, Math.min(Math.PI / 4, targetRotationX));

            previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        });

        window.addEventListener('touchend', () => {
            isDragging = false;
        });

        window.addEventListener('resize', onWindowResize);

        // Скрываем лоадер
        setTimeout(() => {
            if (canvasLoader) canvasLoader.style.opacity = '0';
            setTimeout(() => { if(canvasLoader) canvasLoader.style.display = 'none'; }, 400);
        }, 600);

        animate3D();
    }

    function buildCarModel(type) {
        if (carMesh) scene.remove(carMesh);
        wheels = [];

        carMesh = new THREE.Group();

        const bodyMaterial = new THREE.MeshPhysicalMaterial({
            color: currentCarColor,
            metalness: 0.9,
            roughness: 0.15,
            clearcoat: 1.0,
            clearcoatRoughness: 0.1
        });

        const glassMaterial = new THREE.MeshPhysicalMaterial({
            color: 0x090a0f,
            metalness: 0.1,
            roughness: 0.1,
            transmission: 0.8,
            transparent: true,
            opacity: 0.7
        });

        const tireMaterial = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.9 });
        const rimMaterial = new THREE.MeshStandardMaterial({ color: 0xd4d4d8, metalness: 0.9, roughness: 0.2 });
        const lightsMaterial = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

        if (type === 'gt') {
            const bodyGeo = new THREE.BoxGeometry(2.2, 0.6, 4.6);
            const body = new THREE.Mesh(bodyGeo, bodyMaterial);
            body.position.y = 0.5;
            body.castShadow = true;
            carMesh.add(body);

            const cabinGeo = new THREE.BoxGeometry(1.6, 0.5, 2.2);
            const cabin = new THREE.Mesh(cabinGeo, glassMaterial);
            cabin.position.set(0, 0.95, -0.2);
            carMesh.add(cabin);

            const spoilerGeo = new THREE.BoxGeometry(2.0, 0.1, 0.4);
            const spoiler = new THREE.Mesh(spoilerGeo, bodyMaterial);
            spoiler.position.set(0, 0.85, -2.1);
            carMesh.add(spoiler);

        } else if (type === 'suv') {
            const bodyGeo = new THREE.BoxGeometry(2.4, 1.0, 5.0);
            const body = new THREE.Mesh(bodyGeo, bodyMaterial);
            body.position.y = 0.7;
            carMesh.add(body);

            const cabinGeo = new THREE.BoxGeometry(2.1, 0.7, 3.2);
            const cabin = new THREE.Mesh(cabinGeo, glassMaterial);
            cabin.position.set(0, 1.4, -0.3);
            carMesh.add(cabin);

        } else if (type === 'roadster') {
            const bodyGeo = new THREE.BoxGeometry(2.1, 0.5, 4.2);
            const body = new THREE.Mesh(bodyGeo, bodyMaterial);
            body.position.y = 0.45;
            carMesh.add(body);

            const windshieldGeo = new THREE.BoxGeometry(1.8, 0.4, 0.1);
            const windshield = new THREE.Mesh(windshieldGeo, glassMaterial);
            windshield.position.set(0, 0.85, 0.5);
            windshield.rotation.x = -0.3;
            carMesh.add(windshield);
        }

        const wheelGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.3, 32);
        wheelGeo.rotateZ(Math.PI / 2);

        const wheelPositions = [
            [-1.1, 0.35, 1.4],
            [1.1, 0.35, 1.4],
            [-1.1, 0.35, -1.4],
            [1.1, 0.35, -1.4]
        ];

        wheelPositions.forEach(pos => {
            const wheelGroup = new THREE.Group();
            const tire = new THREE.Mesh(wheelGeo, tireMaterial);
            const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.32, 16), rimMaterial);
            rim.rotateZ(Math.PI / 2);
            
            wheelGroup.add(tire);
            wheelGroup.add(rim);
            wheelGroup.position.set(...pos);
            carMesh.add(wheelGroup);
            wheels.push(wheelGroup);
        });

        const lightGeo = new THREE.BoxGeometry(0.4, 0.1, 0.1);
        const leftLight = new THREE.Mesh(lightGeo, lightsMaterial);
        leftLight.position.set(-0.8, 0.5, 2.3);
        carMesh.add(leftLight);

        const rightLight = new THREE.Mesh(lightGeo, lightsMaterial);
        rightLight.position.set(0.8, 0.5, 2.3);
        carMesh.add(rightLight);

        carMesh.position.y = -0.2;
        scene.add(carMesh);
    }

    function updateCarColor(hexColor, name) {
        currentCarColor = parseInt(hexColor.replace('#', '0x'));
        if (carMesh) {
            carMesh.traverse((child) => {
                if (child.isMesh && child.material && child.material.isMeshPhysicalMaterial && child.material.clearcoat) {
                    child.material.color.setHex(currentCarColor);
                }
            });
        }
        const colorNameEl = document.getElementById('currentColorName');
        if (colorNameEl) colorNameEl.textContent = name;
    }

    function animate3D() {
        requestAnimationFrame(animate3D);

        if (carMesh) {
            if (!isDragging) {
                targetRotationY += 0.003;
            }
            carMesh.rotation.y += (targetRotationY - carMesh.rotation.y) * 0.1;
            carMesh.rotation.x += (targetRotationX - carMesh.rotation.x) * 0.1;
            wheels.forEach(w => w.rotation.x += 0.01);
        }

        if (renderer && scene && camera) {
            renderer.render(scene, camera);
        }
    }

    function onWindowResize() {
        if (!canvasContainer || !renderer) return;
        camera.aspect = canvasContainer.clientWidth / canvasContainer.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
    }

    init3D();

    // 4. ЛОГИКА КОНФИГУРАТОРА
    const configTabs = document.querySelectorAll('.config-tab');
    const configPanes = document.querySelectorAll('.config-pane');
    let basePrice = 18500000;
    let wheelPrice = 0;
    let interiorPrice = 0;

    configTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');
            configTabs.forEach(t => t.classList.remove('active'));
            configPanes.forEach(p => p.classList.remove('active'));

            tab.classList.add('active');
            const targetPane = document.getElementById(`pane-${targetTab}`);
            if (targetPane) targetPane.classList.add('active');
        });
    });

    const modelOptions = document.querySelectorAll('.option-card');
    modelOptions.forEach(card => {
        card.addEventListener('click', () => {
            modelOptions.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            currentCarType = card.getAttribute('data-model');
            basePrice = parseInt(card.getAttribute('data-price'));
            updateTotalPrice();
            buildCarModel(currentCarType);
            const colorNameEl = document.getElementById('currentColorName');
            updateCarColor('#' + currentCarColor.toString(16), colorNameEl ? colorNameEl.textContent : 'Custom');
        });
    });

    const colorChips = document.querySelectorAll('.color-chip');
    colorChips.forEach(chip => {
        chip.addEventListener('click', () => {
            colorChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            const hex = chip.getAttribute('data-color');
            const name = chip.getAttribute('data-name');
            updateCarColor(hex, name);
        });
    });

    const wheelCards = document.querySelectorAll('.wheel-card');
    wheelCards.forEach(card => {
        card.addEventListener('click', () => {
            wheelCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            wheelPrice = parseInt(card.getAttribute('data-price'));
            updateTotalPrice();
        });
    });

    const interiorCards = document.querySelectorAll('.interior-card');
    interiorCards.forEach(card => {
        card.addEventListener('click', () => {
            interiorCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            interiorPrice = parseInt(card.getAttribute('data-price'));
            updateTotalPrice();
        });
    });

    function updateTotalPrice() {
        const total = basePrice + wheelPrice + interiorPrice;
        const formatted = total.toLocaleString('ru-RU') + ' ₽';
        const totalPriceEl = document.getElementById('totalPrice');
        if (totalPriceEl) totalPriceEl.textContent = formatted;
    }

    // 5. ФИЛЬТРАЦИЯ КАТАЛОГА
    const filterChips = document.querySelectorAll('.filter-chip');
    const carCards = document.querySelectorAll('.car-card');

    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            const filter = chip.getAttribute('data-filter');

            carCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category.includes(filter)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 6. МОДАЛЬНОЕ ОКНО, ТОСТЫ И ВАЛИДАЦИЯ
    const orderModal = document.getElementById('orderModal');
    const modalClose = document.getElementById('modalClose');
    const modalCarTitle = document.getElementById('modalCarTitle');
    const btnsOrderModal = document.querySelectorAll('.btn-order-modal');
    const btnReserveConfig = document.getElementById('btnReserveConfig');
    const toast = document.getElementById('toastNotification');
    const toastMessage = document.getElementById('toastMessage');

    function showToast(msg) {
        if (!toast || !toastMessage) return;
        toastMessage.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }

    btnsOrderModal.forEach(btn => {
        btn.addEventListener('click', () => {
            const carName = btn.getAttribute('data-car');
            if (modalCarTitle) modalCarTitle.textContent = `Модель: ${carName}`;
            if (orderModal) orderModal.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    });

    if (btnReserveConfig) {
        btnReserveConfig.addEventListener('click', () => {
            const totalPriceEl = document.getElementById('totalPrice');
            const colorNameEl = document.getElementById('currentColorName');
            const totalPrice = totalPriceEl ? totalPriceEl.textContent : '';
            const colorName = colorNameEl ? colorNameEl.textContent : '';
            if (modalCarTitle) modalCarTitle.textContent = `Конфигурация (${colorName}) • ${totalPrice}`;
            if (orderModal) orderModal.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    }

    function closeModal() {
        if (orderModal) orderModal.classList.remove('open');
        document.body.style.overflow = '';
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    window.addEventListener('click', (e) => {
        if (e.target === orderModal) {
            closeModal();
        }
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });

    // Валидация телефона
    function validatePhone(phone) {
        const cleanPhone = phone.replace(/[^\d]/g, '');
        return cleanPhone.length >= 10;
    }

    const testDriveForm = document.getElementById('testDriveForm');
    if (testDriveForm) {
        testDriveForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('userName');
            const phoneInput = document.getElementById('userPhone');
            let isValid = true;

            if (!nameInput.value.trim()) {
                nameInput.classList.add('error');
                isValid = false;
            } else {
                nameInput.classList.remove('error');
            }

            if (!validatePhone(phoneInput.value)) {
                phoneInput.classList.add('error');
                isValid = false;
            } else {
                phoneInput.classList.remove('error');
            }

            if (isValid) {
                showToast('Заявка на тест-драйв успешно отправлена! Менеджер свяжется с вами.');
                testDriveForm.reset();
            }
        });
    }

    const modalForm = document.getElementById('modalForm');
    if (modalForm) {
        modalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('modalName');
            const phoneInput = document.getElementById('modalPhone');
            let isValid = true;

            if (!nameInput.value.trim() || !validatePhone(phoneInput.value)) {
                isValid = false;
            }

            if (isValid) {
                closeModal();
                showToast('Заявка на автомобиль успешно принята!');
                modalForm.reset();
            } else {
                alert('Пожалуйста, заполните имя и корректный телефон.');
            }
        });
    }

    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = document.getElementById('newsletterEmail');
            if (input && input.value.includes('@')) {
                showToast('Спасибо за подписку на новинки!');
                newsletterForm.reset();
            } else {
                alert('Введите корректный Email адрес.');
            }
        });
    }
});
