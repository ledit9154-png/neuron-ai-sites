document.addEventListener('DOMContentLoaded', () => {
    // Мобильное меню
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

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

    // Интерактивная валидация и отправка формы
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const userName = document.getElementById('userName');
        const userContact = document.getElementById('userContact');
        const userMessage = document.getElementById('userMessage');

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Валидация Имени
            if (!userName.value.trim()) {
                userName.closest('.form-group').classList.add('error');
                isValid = false;
            } else {
                userName.closest('.form-group').classList.remove('error');
            }

            // Валидация Контакта (простая проверка наличия текста)
            if (!userContact.value.trim()) {
                userContact.closest('.form-group').classList.add('error');
                isValid = false;
            } else {
                userContact.closest('.form-group').classList.remove('error');
            }

            // Валидация Сообщения
            if (!userMessage.value.trim()) {
                userMessage.closest('.form-group').classList.add('error');
                isValid = false;
            } else {
                userMessage.closest('.form-group').classList.remove('error');
            }

            if (!isValid) return;

            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Отправка...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = '<i class="fa-solid fa-check"></i> Заявка отправлена!';
                btn.style.background = '#27C93F';
                contactForm.reset();
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3000);
            }, 1200);
        });

        // Сброс ошибок при вводе
        [userName, userContact, userMessage].forEach(input => {
            input.addEventListener('input', () => {
                input.closest('.form-group').classList.remove('error');
            });
        });
    }

    // Изменение хедера при прокрутке
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 40) {
            header.style.background = 'rgba(10, 11, 16, 0.95)';
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
        } else {
            header.style.background = 'rgba(10, 11, 16, 0.75)';
            header.style.boxShadow = 'none';
        }
    });
});