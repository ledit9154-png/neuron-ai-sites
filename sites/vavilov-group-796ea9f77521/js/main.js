document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });
    }

    // Modal functionality
    const modalOverlay = document.getElementById('consultationModal');
    const triggers = document.querySelectorAll('[data-modal-target="consultationModal"]');
    const modalClose = document.getElementById('modalClose');

    triggers.forEach(t => {
        t.addEventListener('click', (e) => {
            e.preventDefault();
            if (modalOverlay) modalOverlay.classList.add('active');
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
        });
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
            }
        });
    }

    // Forms submission handling (Demo mode with local feedback)
    const consultationForm = document.getElementById('consultationForm');
    if (consultationForm) {
        consultationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const feedback = document.getElementById('formFeedback');
            if (feedback) {
                feedback.textContent = 'Заявка успешно отправлена! Мы свяжемся с вами в течение 15 минут.';
            }
            setTimeout(() => {
                modalOverlay.classList.remove('active');
                consultationForm.reset();
                if (feedback) feedback.textContent = '';
            }, 2500);
        });
    }

    const quickContactForm = document.getElementById('quickContactForm');
    if (quickContactForm) {
        quickContactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const feedback = document.getElementById('quickFormFeedback');
            if (feedback) {
                feedback.textContent = 'Сообщение отправлено! Спасибо за обращение в Vavilov Group.';
            }
            setTimeout(() => {
                quickContactForm.reset();
                if (feedback) feedback.textContent = '';
            }, 3000);
        });
    }

    // Catalog Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Calculator logic
    const calcType = document.getElementById('calcType');
    const calcArea = document.getElementById('calcArea');
    const calcFloors = document.getElementById('calcFloors');
    const areaValue = document.getElementById('areaValue');
    const calcTotal = document.getElementById('calcTotal');

    function updateCalculator() {
        if (!calcType || !calcArea || !calcFloors || !calcTotal) return;
        const basePricePerSqm = parseFloat(calcType.value);
        const area = parseInt(calcArea.value);
        const floorCoef = parseFloat(calcFloors.value);

        if (areaValue) areaValue.textContent = area;

        const total = Math.round(basePricePerSqm * area * floorCoef);
        calcTotal.textContent = total.toLocaleString('ru-RU') + ' ₽';
    }

    if (calcType) calcType.addEventListener('change', updateCalculator);
    if (calcArea) calcArea.addEventListener('input', updateCalculator);
    if (calcFloors) calcFloors.addEventListener('change', updateCalculator);

    updateCalculator();
});