class Controls {
    constructor() {
        this.forward = false;
        this.brake = false;
        this.left = false;
        this.right = false;

        this.initKeyboard();
        this.initTouch();
    }

    initKeyboard() {
        window.addEventListener('keydown', (e) => this.onKey(e, true));
        window.addEventListener('keyup', (e) => this.onKey(e, false));
    }

    onKey(e, isDown) {
        switch (e.code) {
            case 'ArrowUp':
            case 'KeyW':
                this.forward = isDown;
                break;
            case 'ArrowDown':
            case 'KeyS':
                this.brake = isDown;
                break;
            case 'ArrowLeft':
            case 'KeyA':
                this.left = isDown;
                break;
            case 'ArrowRight':
            case 'KeyD':
                this.right = isDown;
                break;
        }
    }

    initTouch() {
        const bindTouch = (id, prop) => {
            const btn = document.getElementById(id);
            if (!btn) return;

            btn.addEventListener('touchstart', (e) => {
                e.preventDefault();
                this[prop] = true;
                btn.classList.add('pressed');
            });
            btn.addEventListener('touchend', (e) => {
                e.preventDefault();
                this[prop] = false;
                btn.classList.remove('pressed');
            });
            btn.addEventListener('mousedown', (e) => {
                this[prop] = true;
                btn.classList.add('pressed');
            });
            btn.addEventListener('mouseup', (e) => {
                this[prop] = false;
                btn.classList.remove('pressed');
            });
        };

        bindTouch('btn-accel', 'forward');
        bindTouch('btn-brake', 'brake');
        bindTouch('btn-left', 'left');
        bindTouch('btn-right', 'right');
    }
}