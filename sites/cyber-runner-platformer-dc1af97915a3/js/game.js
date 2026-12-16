/* Cyber Runner Game Engine */

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Игровые состояния
const STATES = {
    MENU: 'menu',
    LEVELS: 'levels',
    PLAYING: 'playing',
    PAUSED: 'paused',
    VICTORY: 'victory',
    GAMEOVER: 'gameover'
};

let gameState = STATES.MENU;
let currentLevelIndex = 0;
let unlockedLevel = 1;

// Конфигурация мира и физики
const GRAVITY = 0.6;
const FRICTION = 0.8;

let score = 0;
let totalCoinsInLevel = 0;

// Игрок
let player = {
    x: 50,
    y: 100,
    width: 32,
    height: 48,
    vx: 0,
    vy: 0,
    speed: 4.5,
    jumpForce: -12,
    grounded: false,
    color: '#00ffcc'
};

// Ввод с клавиатуры
let keys = {
    left: false,
    right: false,
    jump: false
};

// Мобильный ввод
let mobileInputs = {
    left: false,
    right: false,
    jump: false
};

// Данные уровней (платформы, шипы, монеты, портал)
let levels = [
    {
        id: 1,
        name: "Уровень 1: Инициализация",
        bgColor: '#0b0f19',
        spawn: { x: 50, y: 300 },
        platforms: [
            { x: 0, y: 500, width: 800, height: 50, type: 'ground' },
            { x: 300, y: 400, width: 200, height: 20, type: 'platform' },
            { x: 600, y: 300, width: 200, height: 20, type: 'platform' },
            { x: 900, y: 400, width: 250, height: 20, type: 'platform' },
            { x: 1250, y: 500, width: 800, height: 50, type: 'ground' }
        ],
        hazards: [
            { x: 750, y: 470, width: 40, height: 30, type: 'spike' },
            { x: 1000, y: 470, width: 40, height: 30, type: 'spike' }
        ],
        coins: [
            { x: 380, y: 350, width: 20, height: 20, collected: false },
            { x: 680, y: 250, width: 20, height: 20, collected: false },
            { x: 1000, y: 350, width: 20, height: 20, collected: false },
            { x: 1400, y: 450, width: 20, height: 20, collected: false }
        ],
        portal: { x: 1900, y: 420, width: 40, height: 80 }
    },
    {
        id: 2,
        name: "Уровень 2: Неоновые прыжки",
        bgColor: '#0d081f',
        spawn: { x: 50, y: 300 },
        platforms: [
            { x: 0, y: 500, width: 500, height: 50, type: 'ground' },
            { x: 600, y: 400, width: 150, height: 20, type: 'platform' },
            { x: 850, y: 320, width: 150, height: 20, type: 'platform' },
            { x: 1150, y: 400, width: 150, height: 20, type: 'platform' },
            { x: 1450, y: 500, width: 800, height: 50, type: 'ground' }
        ],
        hazards: [
            { x: 450, y: 470, width: 40, height: 30, type: 'spike' },
            { x: 1450, y: 470, width: 40, height: 30, type: 'spike' }
        ],
        coins: [
            { x: 650, y: 350, width: 20, height: 20, collected: false },
            { x: 910, y: 270, width: 20, height: 20, collected: false },
            { x: 1200, y: 350, width: 20, height: 20, collected: false },
            { x: 1600, y: 450, width: 20, height: 20, collected: false },
            { x: 1800, y: 450, width: 20, height: 20, collected: false }
        ],
        portal: { x: 2100, y: 420, width: 40, height: 80 }
    },
    {
        id: 3,
        name: "Уровень 3: Синтетическая бездна",
        bgColor: '#140812',
        spawn: { x: 50, y: 300 },
        platforms: [
            { x: 0, y: 500, width: 400, height: 50, type: 'ground' },
            { x: 500, y: 420, width: 120, height: 20, type: 'platform' },
            { x: 720, y: 340, width: 120, height: 20, type: 'platform' },
            { x: 940, y: 260, width: 120, height: 20, type: 'platform' },
            { x: 1200, y: 360, width: 150, height: 20, type: 'platform' },
            { x: 1500, y: 500, width: 1000, height: 50, type: 'ground' }
        ],
        hazards: [
            { x: 350, y: 470, width: 40, height: 30, type: 'spike' },
            { x: 750, y: 310, width: 40, height: 30, type: 'spike' },
            { x: 1550, y: 470, width: 40, height: 30, type: 'spike' },
            { x: 1800, y: 470, width: 40, height: 30, type: 'spike' }
        ],
        coins: [
            { x: 540, y: 370, width: 20, height: 20, collected: false },
            { x: 760, y: 290, width: 20, height: 20, collected: false },
            { x: 980, y: 210, width: 20, height: 20, collected: false },
            { x: 1260, y: 310, width: 20, height: 20, collected: false },
            { x: 1700, y: 450, width: 20, height: 20, collected: false },
            { x: 2000, y: 450, width: 20, height: 20, collected: false }
        ],
        portal: { x: 2350, y: 420, width: 40, height: 80 }
    }
];

let camera = {
    x: 0,
    y: 0
};

let currentLevelData = null;

// Инициализация размеров холста
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Загрузка уровня
function loadLevel(levelIndex) {
    currentLevelIndex = levelIndex;
    const template = levels[levelIndex];
    
    // Создаем глубокую копию уровня, чтобы сохранять состояние монет
    currentLevelData = JSON.parse(JSON.stringify(template));
    
    player.x = currentLevelData.spawn.x;
    player.y = currentLevelData.spawn.y;
    player.vx = 0;
    player.vy = 0;
    player.grounded = false;
    
    score = 0;
    totalCoinsInLevel = currentLevelData.coins.length;
    
    updateHUD();
}

// Обновление интерфейса HUD
function updateHUD() {
    document.getElementById('hud-level').innerText = `УРОВЕНЬ: ${currentLevelIndex + 1}`;
    document.getElementById('hud-score').innerText = `МОНЕТЫ: ${score}/${totalCoinsInLevel}`;
}

// Переключение экранов
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(screenId);
    if (target) target.classList.add('active');
    
    const hud = document.getElementById('hud');
    const mobileControls = document.getElementById('mobile-controls');
    
    if (screenId === 'pause-screen' || screenId === 'victory-screen' || screenId === 'gameover-screen' || screenId === 'menu-screen' || screenId === 'levels-screen') {
        hud.classList.add('hidden');
        mobileControls.classList.add('hidden');
    } else if (screenId === '') {
        // Игра запущена
    }
}

// Создание сетки уровней в меню выбора
function buildLevelGrid() {
    const grid = document.getElementById('level-grid');
    grid.innerHTML = '';
    
    levels.forEach((lvl, index) => {
        const btn = document.createElement('button');
        btn.className = `level-btn ${index < unlockedLevel ? 'unlocked' : 'locked'}`;
        btn.innerText = index + 1;
        if (index < unlockedLevel) {
            btn.addEventListener('click', () => {
                loadLevel(index);
                gameState = STATES.PLAYING;
                showScreen('');
                document.getElementById('hud').classList.remove('hidden');
                if (isTouchDevice()) {
                    document.getElementById('mobile-controls').classList.remove('hidden');
                }
            });
        }
        grid.appendChild(btn);
    });
}

function isTouchDevice() {
    return ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
}

// Обработчики событий ввода
window.addEventListener('keydown', (e) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = true;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = true;
    if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
        if (!keys.jump && player.grounded && gameState === STATES.PLAYING) {
            player.vy = player.jumpForce;
            player.grounded = false;
        }
        keys.jump = true;
        e.preventDefault();
    }
    if (e.code === 'Escape') {
        if (gameState === STATES.PLAYING) {
            gameState = STATES.PAUSED;
            showScreen('pause-screen');
        } else if (gameState === STATES.PAUSED) {
            gameState = STATES.PLAYING;
            showScreen('');
            document.getElementById('hud').classList.remove('hidden');
            if (isTouchDevice()) document.getElementById('mobile-controls').classList.remove('hidden');
        }
    }
});

window.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
    if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') keys.jump = false;
});

// Мобильные кнопки
function setupMobileControls() {
    const bindTouch = (id, keyName) => {
        const el = document.getElementById(id);
        if (!el) return;
        
        el.addEventListener('touchstart', (e) => {
            e.preventDefault();
            if (keyName === 'jump') {
                if (player.grounded && gameState === STATES.PLAYING) {
                    player.vy = player.jumpForce;
                    player.grounded = false;
                }
            } else {
                mobileInputs[keyName] = true;
            }
        });
        
        el.addEventListener('touchend', (e) => {
            e.preventDefault();
            if (keyName !== 'jump') {
                mobileInputs[keyName] = false;
            }
        });
    };
    
    bindTouch('btn-left', 'left');
    bindTouch('btn-right', 'right');
    bindTouch('btn-jump', 'jump');
}

setupMobileControls();

// Кнопки интерфейса
document.getElementById('start-btn').addEventListener('click', () => {
    loadLevel(0);
    gameState = STATES.PLAYING;
    showScreen('');
    document.getElementById('hud').classList.remove('hidden');
    if (isTouchDevice()) document.getElementById('mobile-controls').classList.remove('hidden');
});

document.getElementById('levels-btn').addEventListener('click', () => {
    buildLevelGrid();
    gameState = STATES.LEVELS;
    showScreen('levels-screen');
});

document.getElementById('back-to-menu-btn').addEventListener('click', () => {
    gameState = STATES.MENU;
    showScreen('menu-screen');
});

document.getElementById('pause-btn').addEventListener('click', () => {
    gameState = STATES.PAUSED;
    showScreen('pause-screen');
});

document.getElementById('resume-btn').addEventListener('click', () => {
    gameState = STATES.PLAYING;
    showScreen('');
    document.getElementById('hud').classList.remove('hidden');
    if (isTouchDevice()) document.getElementById('mobile-controls').classList.remove('hidden');
});

document.getElementById('restart-level-btn').addEventListener('click', () => {
    loadLevel(currentLevelIndex);
    gameState = STATES.PLAYING;
    showScreen('');
    document.getElementById('hud').classList.remove('hidden');
    if (isTouchDevice()) document.getElementById('mobile-controls').classList.remove('hidden');
});

document.getElementById('quit-btn').addEventListener('click', () => {
    gameState = STATES.MENU;
    showScreen('menu-screen');
});

document.getElementById('next-level-btn').addEventListener('click', () => {
    if (currentLevelIndex + 1 < levels.length) {
        loadLevel(currentLevelIndex + 1);
        gameState = STATES.PLAYING;
        showScreen('');
        document.getElementById('hud').classList.remove('hidden');
        if (isTouchDevice()) document.getElementById('mobile-controls').classList.remove('hidden');
    } else {
        gameState = STATES.MENU;
        showScreen('menu-screen');
    }
});

document.getElementById('victory-menu-btn').addEventListener('click', () => {
    gameState = STATES.MENU;
    showScreen('menu-screen');
});

document.getElementById('retry-btn').addEventListener('click', () => {
    loadLevel(currentLevelIndex);
    gameState = STATES.PLAYING;
    showScreen('');
    document.getElementById('hud').classList.remove('hidden');
    if (isTouchDevice()) document.getElementById('mobile-controls').classList.remove('hidden');
});

document.getElementById('gameover-menu-btn').addEventListener('click', () => {
    gameState = STATES.MENU;
    showScreen('menu-screen');
});

// Проверка пересечения AABB
function checkCollision(rect1, rect2) {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
}

// Физика и логика обновления
function update() {
    if (gameState !== STATES.PLAYING) return;
    
    // Управление
    let moveLeft = keys.left || mobileInputs.left;
    let moveRight = keys.right || mobileInputs.right;
    
    if (moveLeft) {
        player.vx = -player.speed;
    } else if (moveRight) {
        player.vx = player.speed;
    } else {
        player.vx *= FRICTION;
    }
    
    // Гравитация
    player.vy += GRAVITY;
    
    // Движение по X и коллизии с платформами
    player.x += player.vx;
    currentLevelData.platforms.forEach(plat => {
        if (checkCollision(player, plat)) {
            if (player.vx > 0) {
                player.x = plat.x - player.width;
            } else if (player.vx < 0) {
                player.x = plat.x + plat.width;
            }
            player.vx = 0;
        }
    });
    
    // Движение по Y и коллизии с платформами
    player.grounded = false;
    player.y += player.vy;
    currentLevelData.platforms.forEach(plat => {
        if (checkCollision(player, plat)) {
            if (player.vy > 0) {
                // Падение на платформу
                player.y = plat.y - player.height;
                player.vy = 0;
                player.grounded = true;
            } else if (player.vy < 0) {
                // Удар головой снизу
                player.y = plat.y + plat.height;
                player.vy = 0;
            }
        }
    });
    
    // Сбор монет
    currentLevelData.coins.forEach(coin => {
        if (!coin.collected && checkCollision(player, coin)) {
            coin.collected = true;
            score++;
            updateHUD();
        }
    });
    
    // Столкновение с шипами (смерть)
    currentLevelData.hazards.forEach(hazard => {
        if (checkCollision(player, hazard)) {
            gameState = STATES.GAMEOVER;
            showScreen('gameover-screen');
        }
    });
    
    // Проверка падения в пропасть
    if (player.y > canvas.height + 200) {
        gameState = STATES.GAMEOVER;
        showScreen('gameover-screen');
    }
    
    // Проверка достижения портала
    if (checkCollision(player, currentLevelData.portal)) {
        gameState = STATES.VICTORY;
        document.getElementById('final-coins').innerText = `${score}/${totalCoinsInLevel}`;
        
        if (currentLevelIndex + 1 >= unlockedLevel && currentLevelIndex + 1 < levels.length) {
            unlockedLevel = currentLevelIndex + 1;
        }
        
        if (currentLevelIndex + 1 >= levels.length) {
            document.getElementById('victory-title').innerText = 'ИГРА ПРОЙДЕНА!';
            document.getElementById('next-level-btn').innerText = 'В МЕНЮ';
        } else {
            document.getElementById('victory-title').innerText = 'УРОВЕНЬ ПРОЙДЕН!';
            document.getElementById('next-level-btn').innerText = 'СЛЕДУЮЩИЙ УРОВЕНЬ';
        }
        
        showScreen('victory-screen');
    }
    
    // Плавное следование камеры за игроком
    let targetCameraX = player.x - canvas.width / 3;
    if (targetCameraX < 0) targetCameraX = 0;
    camera.x += (targetCameraX - camera.x) * 0.1;
}

// Рендеринг графики
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (gameState !== STATES.PLAYING && gameState !== STATES.PAUSED) return;
    
    ctx.save();
    ctx.translate(-Math.floor(camera.x), 0);
    
    // Рисуем фон (неоновая сетка)
    ctx.strokeStyle = 'rgba(0, 255, 204, 0.03)';
    ctx.lineWidth = 1;
    let gridSize = 40;
    let startX = Math.floor(camera.x / gridSize) * gridSize;
    for (let x = startX; x < startX + canvas.width + gridSize; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    
    // Рисуем платформы
    currentLevelData.platforms.forEach(plat => {
        ctx.fillStyle = plat.type === 'ground' ? '#161f33' : '#1f293d';
        ctx.fillRect(plat.x, plat.y, plat.width, plat.height);
        
        // Неоновая подсветка платформ
        ctx.strokeStyle = '#00ffcc';
        ctx.shadowColor = '#00ffcc';
        ctx.shadowBlur = 8;
        ctx.lineWidth = 2;
        ctx.strokeRect(plat.x, plat.y, plat.width, plat.height);
        ctx.shadowBlur = 0; // Сброс теней
    });
    
    // Рисуем шипы
    currentLevelData.hazards.forEach(hz => {
        ctx.fillStyle = '#ff0055';
        ctx.shadowColor = '#ff0055';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(hz.x, hz.y + hz.height);
        ctx.lineTo(hz.x + hz.width / 2, hz.y);
        ctx.lineTo(hz.x + hz.width, hz.y + hz.height);
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
    });
    
    // Рисуем монеты
    currentLevelData.coins.forEach(coin => {
        if (!coin.collected) {
            ctx.fillStyle = '#ffd700';
            ctx.shadowColor = '#ffd700';
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.arc(coin.x + coin.width / 2, coin.y + coin.height / 2, coin.width / 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    });
    
    // Рисуем портал
    let p = currentLevelData.portal;
    ctx.fillStyle = 'rgba(112, 0, 255, 0.4)';
    ctx.shadowColor = '#7000ff';
    ctx.shadowBlur = 20;
    ctx.fillRect(p.x, p.y, p.width, p.height);
    ctx.strokeStyle = '#b886ff';
    ctx.lineWidth = 3;
    ctx.strokeRect(p.x, p.y, p.width, p.height);
    ctx.shadowBlur = 0;
    
    // Рисуем игрока
    ctx.fillStyle = player.color;
    ctx.shadowColor = player.color;
    ctx.shadowBlur = 15;
    ctx.fillRect(player.x, player.y, player.width, player.height);
    
    // Глаза персонажа (кибер-визор)
    ctx.fillStyle = '#ffffff';
    let eyeOffset = player.vx < 0 ? 4 : 16;
    ctx.fillRect(player.x + eyeOffset, player.y + 10, 8, 4);
    
    ctx.shadowBlur = 0;
    ctx.restore();
}

// Главный игровой цикл
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Запуск цикла
requestAnimationFrame(gameLoop);
