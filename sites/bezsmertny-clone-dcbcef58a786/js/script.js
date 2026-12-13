document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor
    const dot = document.getElementById('cursor-dot');
    const circle = document.getElementById('cursor-circle');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (dot && circle && window.innerWidth > 768 && !prefersReducedMotion) {
        let mouseX = 0, mouseY = 0;
        let circleX = 0, circleY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        });

        const renderCursor = () => {
            circleX += (mouseX - circleX) * 0.15;
            circleY += (mouseY - circleY) * 0.15;
            circle.style.transform = `translate(${circleX}px, ${circleY}px)`;
            requestAnimationFrame(renderCursor);
        };
        renderCursor();

        // Hover effect for interactive elements
        const interactives = document.querySelectorAll('a, button, .project-card, input, textarea');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                circle.style.width = '60px';
                circle.style.height = '60px';
                circle.style.borderColor = 'rgba(243, 243, 243, 0.8)';
            });
            el.addEventListener('mouseleave', () => {
                circle.style.width = '36px';
                circle.style.height = '36px';
                circle.style.borderColor = 'rgba(243, 243, 243, 0.4)';
            });
        });
    } else if (dot && circle) {
        dot.style.display = 'none';
        circle.style.display = 'none';
    }

    // Mobile Navigation Toggle
    const burger = document.getElementById('burger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (burger && navMenu) {
        burger.addEventListener('click', () => {
            const isOpen = burger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = isOpen ? 'hidden' : '';
            burger.setAttribute('aria-expanded', isOpen);
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                burger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
                burger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Contact Form Handler with basic validation simulation
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');

    if (contactForm && formSuccess) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');

            if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
                alert('Пожалуйста, заполните все поля формы.');
                return;
            }

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            setTimeout(() => {
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                formSuccess.classList.remove('hidden');

                setTimeout(() => {
                    formSuccess.classList.add('hidden');
                }, 5000);
            }, 1000);
        });
    }

    // Active Link Highlighting on Scroll
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});