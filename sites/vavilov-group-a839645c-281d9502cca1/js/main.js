document.addEventListener('DOMContentLoaded', () => {
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');

    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            burgerBtn.classList.toggle('active');
        });

        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                burgerBtn.classList.remove('active');
            });
        });
    }

    // FAQ accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-q');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(i => i.classList.remove('active'));
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Interactive Cost Calculator
    const calcArea = document.getElementById('calcArea');
    const calcAreaVal = document.getElementById('calcAreaVal');
    const calcTech = document.getElementById('calcTech');
    const calcTotal = document.getElementById('calcTotal');

    function updateCalculator() {
        if (!calcArea || !calcTech || !calcTotal) return;
        const area = parseInt(calcArea.value, 10);
        const pricePerM2 = parseInt(calcTech.value, 10);
        if (calcAreaVal) calcAreaVal.textContent = area;
        const total = area * pricePerM2;
        calcTotal.textContent = total.toLocaleString('ru-RU') + ' ₽';
    }

    if (calcArea && calcTech) {
        calcArea.addEventListener('input', updateCalculator);
        calcTech.addEventListener('change', updateCalculator);
        updateCalculator();
    }

    // Modal logic
    const consultModal = document.getElementById('consultModal');
    const openConsultModal = document.getElementById('openConsultModal');
    const closeModal = document.getElementById('closeModal');
    const consultForm = document.getElementById('consultForm');
    const formSuccess = document.getElementById('formSuccess');

    function openModal() {
        if (consultModal) {
            consultModal.classList.add('active');
            consultModal.setAttribute('aria-hidden', 'false');
        }
    }

    function hideModal() {
        if (consultModal) {
            consultModal.classList.remove('active');
            consultModal.setAttribute('aria-hidden', 'true');
        }
    }

    if (openConsultModal) {
        openConsultModal.addEventListener('click', openModal);
    }

    if (closeModal) {
        closeModal.addEventListener('click', hideModal);
    }

    if (consultModal) {
        consultModal.addEventListener('click', (e) => {
            if (e.target === consultModal) hideModal();
        });
    }

    if (consultForm) {
        consultForm.addEventListener('submit', (e) => {
            e.preventDefault();
            consultForm.style.display = 'none';
            if (formSuccess) formSuccess.style.display = 'block';
        });
    }
});