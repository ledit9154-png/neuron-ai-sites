document.addEventListener('DOMContentLoaded', () => {
    // Trends Mock Data
    const trendsData = [
        {
            id: 1,
            category: 'music',
            title: 'Cyberpunk Bass Drop',
            description: 'Тренд с быстрой сменой образов под футуристичный бит.',
            views: '45.2M просмотров',
            image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400'
        },
        {
            id: 2,
            category: 'humor',
            title: 'Office Life Realities',
            description: 'Ироничные зарисовки про удаленку и дедлайны.',
            views: '28.9M просмотров',
            image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400'
        },
        {
            id: 3,
            category: 'lifestyle',
            title: 'Morning Routine 5 AM',
            description: 'Эстетичный утренний ритуал успешного креатора.',
            views: '62.4M просмотров',
            image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400'
        },
        {
            id: 4,
            category: 'business',
            title: 'Viral Marketing Hacks',
            description: 'Как за первые 3 секунды удержать внимание зрителя.',
            views: '19.1M просмотров',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400'
        },
        {
            id: 5,
            category: 'music',
            title: 'Neon Dance Remix',
            description: 'Хореография с неоновыми подсветками под новый хит.',
            views: '84.0M просмотров',
            image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400'
        },
        {
            id: 6,
            category: 'lifestyle',
            title: 'Hidden Cafe Gems',
            description: 'Обзор атмосферных и секретных кофейен города.',
            views: '31.5M просмотров',
            image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400'
        }
    ];

    const trendsGrid = document.getElementById('trendsGrid');
    
    function renderTrends(category = 'all') {
        if (!trendsGrid) return;
        trendsGrid.innerHTML = '';
        const filtered = category === 'all' 
            ? trendsData 
            : trendsData.filter(item => item.category === category);

        filtered.forEach(trend => {
            const card = document.createElement('div');
            card.className = 'trend-card';
            card.innerHTML = `
                <div class="trend-image">
                    <img src="${trend.image}" alt="${trend.title}" loading="lazy">
                    <div class="trend-badge">🔥 В тренде</div>
                </div>
                <div class="trend-info">
                    <h3>${trend.title}</h3>
                    <p>${trend.description}</p>
                    <div class="trend-meta">
                        <span><i class="fa-solid fa-eye"></i> ${trend.views}</span>
                        <span>Использовать тренд →</span>
                    </div>
                </div>
            `;
            card.addEventListener('click', () => {
                showToast(`Тренд «${trend.title}» добавлен в ваш кабинет!`);
            });
            trendsGrid.appendChild(card);
        });
    }

    renderTrends();

    // Filter Buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderTrends(e.target.dataset.filter);
        });
    });

    // Mobile Navigation Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (mobileMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });

        document.querySelectorAll('.mobile-nav-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            });
        });
    }

    // FAQ Accordion
    document.querySelectorAll('.faq-question').forEach(q => {
        q.addEventListener('click', () => {
            const item = q.parentElement;
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });

    // Toast Notification
    const toast = document.getElementById('toast');
    function showToast(text) {
        if (!toast) return;
        toast.textContent = text;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Pricing Buttons action
    document.querySelectorAll('.pricing-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const planName = e.target.getAttribute('data-plan') || 'Тариф';
            showToast(`Выбран тариф: «${planName}». Переход к оплате...`);
        });
    });

    // Modal Auth Logic
    const modal = document.getElementById('authModal');
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const closeModal = document.getElementById('closeModal');
    const authSubmitBtn = document.getElementById('authSubmitBtn');
    const heroGetStarted = document.getElementById('heroGetStarted');
    const modalTitle = document.getElementById('modalTitle');

    function openModal(title) {
        if (!modal) return;
        modalTitle.textContent = title;
        modal.classList.add('active');
    }

    if (loginBtn) loginBtn.addEventListener('click', () => openModal('Вход в TikTok Hub'));
    if (registerBtn) registerBtn.addEventListener('click', () => openModal('Создать аккаунт'));
    if (heroGetStarted) {
        heroGetStarted.addEventListener('click', () => {
            const emailInput = document.getElementById('heroEmail');
            const email = emailInput ? emailInput.value : '';
            openModal('Регистрация аккаунта');
            if (email) {
                const authInput = document.getElementById('authInput');
                if (authInput) authInput.value = email;
            }
        });
    }

    if (closeModal && modal) {
        closeModal.addEventListener('click', () => modal.classList.remove('active'));
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('active');
        });
    }

    if (authSubmitBtn && modal) {
        authSubmitBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            showToast('Успешный вход в систему!');
        });
    }

    // Newsletter subscription
    const newsletterBtn = document.getElementById('newsletterBtn');
    if (newsletterBtn) {
        newsletterBtn.addEventListener('click', () => {
            const input = document.getElementById('newsletterEmail');
            if (input && input.value.trim()) {
                showToast('Вы успешно подписались на рассылку трендов!');
                input.value = '';
            } else {
                showToast('Введите корректный email');
            }
        });
    }

    // Animated Numbers Counter using GSAP
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        
        document.querySelectorAll('.stat-num').forEach(el => {
            const target = parseInt(el.getAttribute('data-count'), 10);
            const suffix = el.getAttribute('data-suffix') || '';
            
            gsap.to(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    once: true
                },
                innerHTML: target,
                duration: 2,
                snap: { innerHTML: 1 },
                onUpdate: function() {
                    let val = Math.round(this.targets()[0].innerHTML);
                    if (val >= 1000000) {
                        el.textContent = (val / 1000000).toFixed(1) + 'M' + suffix;
                    } else if (val >= 1000) {
                        el.textContent = (val / 1000).toFixed(0) + 'K' + suffix;
                    } else {
                        el.textContent = val + suffix;
                    }
                }
            });
        });
    }
});