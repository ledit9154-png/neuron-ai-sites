document.addEventListener('DOMContentLoaded', () => {
    // FAQ Accordion functionality
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');
            
            faqItems.forEach(i => {
                i.classList.remove('active');
                const btn = i.querySelector('.faq-question');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            });
            
            if (!isOpen) {
                item.classList.add('active');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const nav = document.getElementById('mainNav');

    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', () => {
            nav.classList.toggle('open');
            mobileMenuBtn.classList.toggle('active');
        });

        nav.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('open');
                mobileMenuBtn.classList.remove('active');
            });
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Interactive Calculator
    const calcTech = document.getElementById('calcTech');
    const calcArea = document.getElementById('calcArea');
    const areaVal = document.getElementById('areaVal');
    const calcFinish = document.getElementById('calcFinish');
    const calcTotal = document.getElementById('calcTotal');

    function updateCalculator() {
        if (!calcTech || !calcArea || !calcFinish || !calcTotal) return;
        const basePrice = parseInt(calcTech.value);
        const area = parseInt(calcArea.value);
        const finishAdd = parseInt(calcFinish.value);
        areaVal.textContent = area;

        const total = (basePrice + finishAdd) * area;
        calcTotal.textContent = total.toLocaleString('ru-RU') + ' ₽';
    }

    if (calcTech && calcArea && calcFinish) {
        calcTech.addEventListener('change', updateCalculator);
        calcArea.addEventListener('input', updateCalculator);
        calcFinish.addEventListener('change', updateCalculator);
        updateCalculator();
    }

    // Modal functionality
    const consultModal = document.getElementById('consultModal');
    const openConsultModal = document.getElementById('openConsultModal');
    const calcOrderBtnElem = document.getElementById('calcOrderBtn');
    const closeModal = document.getElementById('closeModal');
    const consultForm = document.getElementById('consultForm');
    const formSuccess = document.getElementById('formSuccess');
    const resetFormBtn = document.getElementById('resetFormBtn');

    function openModal() {
        if (consultModal) {
            consultModal.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeModalFunc() {
        if (consultModal) {
            consultModal.classList.remove('open');
            document.body.style.overflow = '';
        }
    }

    if (openConsultModal) openConsultModal.addEventListener('click', openModal);
    if (calcOrderBtnElem) calcOrderBtnElem.addEventListener('click', openModal);
    if (closeModal) closeModal.addEventListener('click', closeModalFunc);

    if (consultModal) {
        consultModal.addEventListener('click', (e) => {
            if (e.target === consultModal) closeModalFunc();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModalFunc();
    });

    if (consultForm && formSuccess) {
        consultForm.addEventListener('submit', (e) => {
            e.preventDefault();
            consultForm.style.display = 'none';
            formSuccess.style.display = 'block';
        });
    }

    if (resetFormBtn && consultForm && formSuccess) {
        resetFormBtn.addEventListener('click', () => {
            consultForm.reset();
            consultForm.style.display = 'flex';
            formSuccess.style.display = 'none';
        });
    }

    // Intersection Observer for scroll reveal animations
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!reducedMotion) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.service-card, .tech-card, .re-card, .team-card, .step-card, .trust-item, .calc-wrapper').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(25px)';
            card.style.transition = 'opacity 0.7s cubic-bezier(0.2, 0.7, 0.2, 1), transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1)';
            observer.observe(card);
        });
    }
});