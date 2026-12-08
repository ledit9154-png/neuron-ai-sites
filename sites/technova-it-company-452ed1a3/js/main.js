document.addEventListener('DOMContentLoaded', () => {
    // Мобильное меню
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            const isActive = hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', isActive);
            document.body.style.overflow = isActive ? 'hidden' : '';
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    // Валидация и отправка формы
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const nameInput = document.getElementById('name');
        const contactField = document.getElementById('contactField');
        const messageInput = document.getElementById('message');

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            [nameInput, contactField, messageInput].forEach(input => {
                if (!input.value.trim()) {
                    input.closest('.form-group').classList.add('error');
                    isValid = false;
                } else {
                    input.closest('.form-group').classList.remove('error');
                }
            });

            if (!isValid) return;

            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalHTML = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Отправка...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Заявка отправлена!';
                submitBtn.style.background = '#10B981';
                contactForm.reset();
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalHTML;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                }, 3000);
            }, 1200);
        });

        [nameInput, contactField, messageInput].forEach(input => {
            input.addEventListener('input', () => {
                input.closest('.form-group').classList.remove('error');
            });
        });
    }

    // Эффект хедера при скролле
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (header) {
            if (window.scrollY > 40) {
                header.style.background = 'rgba(7, 11, 25, 0.95)';
                header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.6)';
            } else {
                header.style.background = 'rgba(7, 11, 25, 0.85)';
                header.style.boxShadow = 'none';
            }
        }
    });
});