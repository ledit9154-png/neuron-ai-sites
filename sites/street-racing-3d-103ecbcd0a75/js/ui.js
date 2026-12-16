class UI {
    constructor(game) {
        this.game = game;
        this.screens = {
            start: document.getElementById('screen-start'),
            hud: document.getElementById('screen-hud'),
            pause: document.getElementById('screen-pause'),
            gameover: document.getElementById('screen-gameover')
        };

        this.speedVal = document.getElementById('speed-val');
        this.gearVal = document.getElementById('gear-val');
        this.distVal = document.getElementById('dist-val');
        this.scoreVal = document.getElementById('score-val');

        this.initListeners();
    }

    initListeners() {
        document.getElementById('btn-start').addEventListener('click', () => {
            gsap.to('#screen-start', {
                opacity: 0, duration: 0.3, onComplete: () => {
                    this.game.start();
                }
            });
        });

        document.getElementById('btn-pause').addEventListener('click', () => {
            this.game.pause();
        });

        document.getElementById('btn-resume').addEventListener('click', () => {
            this.game.resume();
        });

        document.getElementById('btn-restart').addEventListener('click', () => {
            this.game.restart();
        });

        document.getElementById('btn-restart-pause').addEventListener('click', () => {
            this.game.restart();
        });

        document.getElementById('btn-menu').addEventListener('click', () => {
            this.game.toMenu();
        });

        document.getElementById('btn-menu-pause').addEventListener('click', () => {
            this.game.toMenu();
        });

        // Car selection buttons
        document.querySelectorAll('.btn-select').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.btn-select').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
            });
        });
    }

    showScreen(name) {
        Object.keys(this.screens).forEach(key => {
            const screen = this.screens[key];
            if (key === name) {
                screen.classList.add('active');
                gsap.to(screen, { opacity: 1, duration: 0.3 });
            } else {
                screen.classList.remove('active');
                screen.style.opacity = 0;
            }
        });
    }

    updateHUD(speed, gear, distance, score) {
        if (this.speedVal) this.speedVal.innerText = Math.floor(speed);
        if (this.gearVal) this.gearVal.innerText = gear;
        if (this.distVal) this.distVal.innerText = distance;
        if (this.scoreVal) this.scoreVal.innerText = score;
    }

    showGameOver(score, distance) {
        document.getElementById('final-score').innerText = score;
        document.getElementById('final-dist').innerText = distance;
        this.showScreen('gameover');
    }
}