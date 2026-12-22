/* Particle System for Rain, Neon Sparks, and Cyber Dust */
class ParticleSystem {
    constructor() {
        this.particles = [];
        this.rainDrops = [];
        this.maxRain = 150;
        this.enabled = true;
        
        for (let i = 0; i < this.maxRain; i++) {
            this.rainDrops.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                length: Math.random() * 25 + 15,
                speed: Math.random() * 12 + 10,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }

    addSpark(x, y, color = '#00D4FF', count = 10) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 6 + 2;
            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 1.0,
                decay: Math.random() * 0.03 + 0.02,
                color: color,
                size: Math.random() * 3 + 1
            });
        }
    }

    update(dt) {
        if (!this.enabled) return;
        
        for (let drop of this.rainDrops) {
            drop.y += drop.speed * (dt * 60);
            drop.x -= drop.speed * 0.3 * (dt * 60);
            if (drop.y > window.innerHeight) {
                drop.y = -20;
                drop.x = Math.random() * window.innerWidth;
            }
        }

        for (let i = this.particles.length - 1; i >= 0; i--) {
            let p = this.particles[i];
            p.x += p.vx * (dt * 60);
            p.y += p.vy * (dt * 60);
            p.vy += 0.2;
            p.life -= p.decay;
            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        }
    }

    draw(ctx) {
        if (!this.enabled) return;
        
        ctx.lineWidth = 1;
        for (let drop of this.rainDrops) {
            ctx.strokeStyle = `rgba(0, 212, 255, ${drop.opacity})`;
            ctx.beginPath();
            ctx.moveTo(drop.x, drop.y);
            ctx.lineTo(drop.x - 4, drop.y + drop.length);
            ctx.stroke();
        }

        for (let p of this.particles) {
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.life;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 8;
            ctx.fillRect(p.x, p.y, p.size, p.size);
        }
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1.0;
    }
}
