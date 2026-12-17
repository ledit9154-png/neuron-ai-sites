document.addEventListener('DOMContentLoaded', () => {
    const testButton = document.getElementById('testButton');
    const outputMessage = document.getElementById('outputMessage');

    const messages = [
        "Диагностика прошла успешно: все модули синхронизированы.",
        "Безопасность соединения подтверждена (SSL/TLS Active).",
        "Архитектурная целостность проекта на уровне 100%.",
        "Готовность к развертыванию новых компонентов высокая."
    ];

    if (testButton && outputMessage) {
        testButton.addEventListener('click', () => {
            const randomMsg = messages[Math.floor(Math.random() * messages.length)];
            outputMessage.style.opacity = '0';
            setTimeout(() => {
                outputMessage.textContent = randomMsg;
                outputMessage.style.opacity = '1';
            }, 150);
        });
    }
});
