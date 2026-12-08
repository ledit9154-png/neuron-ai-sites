document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const burgerBtn = document.getElementById('burgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta');

    burgerBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Calculator Logic
    const calcForm = document.getElementById('calcForm');
    const totalPriceEl = document.getElementById('totalPrice');
    const calcGroups = document.querySelectorAll('.calc-options');

    const state = {
        zoneBase: 5000,
        sizeMult: 1.0,
        styleMult: 1.1,
        zoneName: 'Предплечье / Плечо',
        sizeName: 'Маленькая (до 15 см)',
        styleName: 'Blackwork'
    };

    calcGroups.forEach(group => {
        const options = group.querySelectorAll('.calc-opt');
        const groupType = group.getAttribute('data-group');

        options.forEach(opt => {
            opt.addEventListener('click', () => {
                options.forEach(o => o.classList.remove('active'));
                opt.classList.add('active');

                const val = parseFloat(opt.getAttribute('data-value'));
                const name = opt.getAttribute('data-name');

                if (groupType === 'zone') {
                    state.zoneBase = val;
                    state.zoneName = name;
                } else if (groupType === 'size') {
                    state.sizeMult = val;
                    state.sizeName = name;
                } else if (groupType === 'style') {
                    state.styleMult = val;
                    state.styleName = name;
                }

                updatePrice();
            });
        });
    });

    function updatePrice() {
        const total = Math.round(state.zoneBase * state.sizeMult * state.styleMult);
        totalPriceEl.textContent = total.toLocaleString('ru-RU') + ' ₽';
    }

    // Gallery Filter Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    const masonryItems = document.querySelectorAll('.masonry-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            masonryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    // Booking Modal Logic
    const bookingModal = document.getElementById('bookingModal');
    const modalClose = document.getElementById('modalClose');
    const modalBtn = document.getElementById('modalBtn');
    const modalText = document.getElementById('modalText');

    calcForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const total = totalPriceEl.textContent;
        modalText.innerHTML = `Вы выбрали: <b>${state.zoneName}</b>, размер: <b>${state.sizeName}</b>, стиль: <b>${state.styleName}</b>.<br>Предварительный расчет: <span style="color: #FF2A40; font-weight: 700;">${total}</span>.<br><br>Мы свяжемся с вами в ближайшее время!`;
        bookingModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    function closeModal() {
        bookingModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modalBtn.addEventListener('click', closeModal);

    window.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            closeModal();
        }
    });
});