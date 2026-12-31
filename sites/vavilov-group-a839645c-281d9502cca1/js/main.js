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

    // Интерактивный калькулятор сметы строительства
    const calcTech = document.getElementById('calcTech');
    const calcArea = document.getElementById('calcArea');
    const areaVal = document.getElementById('areaVal');
    const totalPrice = document.getElementById('totalPrice');

    function updateCalculator() {
        if (!calcTech || !calcArea || !areaVal || !totalPrice) return;
        const pricePerMeter = parseInt(calcTech.value, 10);
        const area = parseInt(calcArea.value, 10);
        areaVal.textContent = area;
        const total = pricePerMeter * area;
        totalPrice.textContent = total.toLocaleString('ru-RU') + ' ₽';
    }

    if (calcTech && calcArea) {
        calcTech.addEventListener('change', updateCalculator);
        calcArea.addEventListener('input', updateCalculator);
        updateCalculator();
    }
});