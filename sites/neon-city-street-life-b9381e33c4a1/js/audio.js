class AudioManager {
    constructor() {
        this.ctx = null;
        this.isInitialized = false;
        this.engineOsc = null;
        this.engineGain = null;
    }

    init() {
        if (this.isInitialized) return;
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContext();
            this.isInitialized = true;
            
            // Создаем простой синтезатор шума/гула мотора
            this.engineGain = this.ctx.createGain();
            this.engineGain.gain.setValueAtTime(0.02, this.ctx.currentTime);
            this.engineGain.connect(this.ctx.destination);

            this.engineOsc = this.ctx.createOscillator();
            this.engineOsc.type = 'sawtooth';
            this.engineOsc.frequency.setValueAtTime(60, this.ctx.currentTime);
            this.engineOsc.connect(this.engineGain);
            this.engineOsc.start();
        } catch (e) {
            console.warn('Web Audio API не поддерживается или заблокирован браузером', e);
        }
    }

    updateEngineSound(speedRatio) {
        if (!this.isInitialized || !this.ctx || !this.engineOsc) return;
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        // Частота мотора зависит от скорости
        const freq = 60 + speedRatio * 180;
        this.engineOsc.frequency.setTargetAtTime(freq, this.ctx.currentTime, 0.1);
    }

    playCrash() {
        if (!this.isInitialized || !this.ctx) return;
        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(80, this.ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(20, this.ctx.currentTime + 0.3);
            
            gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + 0.3);
        } catch (e) {
            // Игнорируем ошибки аудио
        }
    }

    playUpgrade() {
        if (!this.isInitialized || !this.ctx) return;
        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(440, this.ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.2);
            
            gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.2);
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + 0.2);
        } catch (e) {}
    }
}