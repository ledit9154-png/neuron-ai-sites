/* Level Designs and Data */
const GAME_LEVELS = [
    {
        id: 1,
        name: "SECTOR 01: SLUMS",
        width: 3200,
        height: 800,
        bgColor: '#080d1a',
        platforms: [
            { x: 0, y: 700, w: 3200, h: 100, type: 'ground' },
            { x: 400, y: 580, w: 220, h: 20, type: 'plat' },
            { x: 750, y: 480, w: 250, h: 20, type: 'plat' },
            { x: 1100, y: 380, w: 200, h: 20, type: 'plat' },
            { x: 1450, y: 500, w: 280, h: 20, type: 'plat' },
            { x: 1850, y: 420, w: 220, h: 20, type: 'plat' },
            { x: 2200, y: 560, w: 300, h: 20, type: 'plat' },
            { x: 2600, y: 440, w: 250, h: 20, type: 'plat' },
        ],
        hazards: [
            { x: 950, y: 670, w: 120, h: 30, type: 'acid' },
            { x: 1600, y: 670, w: 150, h: 30, type: 'acid' },
            { x: 2350, y: 670, w: 180, h: 30, type: 'acid' },
        ],
        coins: [
            { x: 480, y: 530 }, { x: 820, y: 430 }, { x: 1180, y: 330 },
            { x: 1550, y: 450 }, { x: 1940, y: 370 }, { x: 2300, y: 510 },
            { x: 2700, y: 390 }, { x: 3000, y: 650 }
        ],
        enemies: [
            { x: 800, y: 640, type: 'drone', patrolDist: 200 },
            { x: 1500, y: 450, type: 'cyborg', patrolDist: 150 },
            { x: 2300, y: 640, type: 'drone', patrolDist: 250 },
        ],
        checkpoint: { x: 1600, y: 600 },
        exit: { x: 3100, y: 620, w: 50, h: 80 }
    },
    {
        id: 2,
        name: "SECTOR 02: MEGATOWER HEIGHTS",
        width: 3800,
        height: 900,
        bgColor: '#060a17',
        platforms: [
            { x: 0, y: 800, w: 3800, h: 100, type: 'ground' },
            { x: 300, y: 660, w: 200, h: 20, type: 'plat' },
            { x: 650, y: 540, w: 220, h: 20, type: 'plat' },
            { x: 1000, y: 420, w: 200, h: 20, type: 'plat' },
            { x: 1350, y: 560, w: 250, h: 20, type: 'plat' },
            { x: 1750, y: 400, w: 200, h: 20, type: 'plat' },
            { x: 2100, y: 500, w: 220, h: 20, type: 'plat' },
            { x: 2500, y: 360, w: 280, h: 20, type: 'plat' },
            { x: 2950, y: 520, w: 250, h: 20, type: 'plat' },
            { x: 3350, y: 400, w: 220, h: 20, type: 'plat' },
        ],
        hazards: [
            { x: 500, y: 770, w: 150, h: 30, type: 'acid' },
            { x: 1200, y: 770, w: 200, h: 30, type: 'acid' },
            { x: 2000, y: 770, w: 250, h: 30, type: 'acid' },
            { x: 2800, y: 770, w: 180, h: 30, type: 'acid' },
        ],
        coins: [
            { x: 380, y: 610 }, { x: 740, y: 490 }, { x: 1080, y: 370 },
            { x: 1450, y: 510 }, { x: 1840, y: 350 }, { x: 2200, y: 450 },
            { x: 2620, y: 310 }, { x: 3050, y: 470 }, { x: 3450, y: 350 }
        ],
        enemies: [
            { x: 700, y: 500, type: 'cyborg', patrolDist: 180 },
            { x: 1400, y: 510, type: 'drone', patrolDist: 200 },
            { x: 2200, y: 450, type: 'cyborg', patrolDist: 150 },
            { x: 3000, y: 470, type: 'drone', patrolDist: 220 },
        ],
        checkpoint: { x: 1900, y: 700 },
        exit: { x: 3700, y: 720, w: 50, h: 80 }
    },
    {
        id: 3,
        name: "SECTOR 03: NEXUS CORE (BOSS)",
        width: 2500,
        height: 800,
        bgColor: '#090412',
        platforms: [
            { x: 0, y: 700, w: 2500, h: 100, type: 'ground' },
            { x: 400, y: 550, w: 300, h: 20, type: 'plat' },
            { x: 1800, y: 550, w: 300, h: 20, type: 'plat' },
            { x: 1100, y: 420, w: 300, h: 20, type: 'plat' },
        ],
        hazards: [],
        coins: [
            { x: 500, y: 500 }, { x: 1250, y: 370 }, { x: 2000, y: 500 }
        ],
        enemies: [
            { x: 1250, y: 550, type: 'boss', patrolDist: 400 }
        ],
        checkpoint: { x: 300, y: 600 },
        exit: { x: 2400, y: 620, w: 50, h: 80 }
    }
];
