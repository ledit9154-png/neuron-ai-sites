/* Game Entities: Player, Enemies, Projectiles */
class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.w = 36;
        this.h = 60;
        this.vx = 0;
        this.vy = 0;
        this.speed = 5.5;
        this.jumpForce = -13;
        this.doubleJumpForce = -11;
        this.hasDoubleJump = true;
        this.isGrounded = false;
        this.facing = 1;
        
        this.hp = 100;
        this.maxHp = 100;
        this.energy = 100;
        this.maxEnergy = 100;
        
        this.isDash = false;
        this.dashTimer = 0;
        this.dashCooldown = 0;
        this.dashSpeed = 16;

        this.isAttack = false;
        this.attackTimer = 0;
        this.attackCooldown = 0;
        
        this.animFrame = 0;
        this.animTimer = 0;
    }

    update(keys, dt, level) {
        if (this.dashCooldown > 0) this.dashCooldown -= dt;
        if (this.attackCooldown > 0) this.attackCooldown -= dt;
        if (this.energy < this.maxEnergy) {
            this.energy = Math.min(this.maxEnergy, this.energy + dt * 25);
        }

        if (this.isDash) {
            this.vx = this.facing * this.dashSpeed;
            this.dashTimer -= dt;
            if (this.dashTimer <= 0) {
                this.isDash = false;
            }
            this.x += this.vx * (dt * 60);
            return;
        }

        let moveDir = 0;
        if (keys['KeyA'] || keys['ArrowLeft']) moveDir = -1;
        if (keys['KeyD'] || keys['ArrowRight']) moveDir = 1;

        this.vx = moveDir * this.speed;
        if (moveDir !== 0) this.facing = moveDir;

        this.vy += 0.65 * (dt * 60);
        if (this.vy > 14) this.vy = 14;

        this.x += this.vx * (dt * 60);
        this.resolveCollisionsX(level);

        this.y += this.vy * (dt * 60);
        this.isGrounded = false;
        this.resolveCollisionsY(level);

        if (keys['ShiftLeft'] || keys['ShiftRight']) {
            if (this.dashCooldown <= 0 && this.energy >= 35) {
                this.isDash = true;
                this.dashTimer = 0.2;
                this.dashCooldown = 0.8;
                this.energy -= 35;
                sounds.playDash();
                particles.addSpark(this.x + this.w/2, this.y + this.h/2, '#00D4FF', 15);
            }
        }

        if (keys['KeyJ'] && this.attackCooldown <= 0) {
            this.isAttack = true;
            this.attackTimer = 0.25;
            this.attackCooldown = 0.35;
            sounds.playAttack();
        }

        if (this.isAttack) {
            this.attackTimer -= dt;
            if (this.attackTimer <= 0) this.isAttack = false;
        }

        if (moveDir !== 0 && this.isGrounded) {
            this.animTimer += dt;
            if (this.animTimer > 0.1) {
                this.animFrame = (this.animFrame + 1) % 4;
                this.animTimer = 0;
            }
        } else {
            this.animFrame = 0;
        }
    }

    jump() {
        if (this.isGrounded) {
            this.vy = this.jumpForce;
            this.isGrounded = false;
            this.hasDoubleJump = true;
            sounds.playJump();
            particles.addSpark(this.x + this.w/2, this.y + this.h, '#795CFF', 8);
        } else if (this.hasDoubleJump) {
            this.vy = this.doubleJumpForce;
            this.hasDoubleJump = false;
            sounds.playJump();
            particles.addSpark(this.x + this.w/2, this.y + this.h/2, '#00D4FF', 12);
        }
    }

    resolveCollisionsX(level) {
        for (let plat of level.platforms) {
            if (this.x < plat.x + plat.w &&
                this.x + this.w > plat.x &&
                this.y < plat.y + plat.h &&
                this.y + this.h > plat.y) {
                if (this.vx > 0) {
                    this.x = plat.x - this.w;
                } else if (this.vx < 0) {
                    this.x = plat.x + plat.w;
                }
            }
        }
    }

    resolveCollisionsY(level) {
        for (let plat of level.platforms) {
            if (this.x < plat.x + plat.w &&
                this.x + this.w > plat.x &&
                this.y < plat.y + plat.h &&
                this.y + this.h > plat.y) {
                if (this.vy > 0) {
                    this.y = plat.y - this.h;
                    this.vy = 0;
                    this.isGrounded = true;
                    this.hasDoubleJump = true;
                } else if (this.vy < 0) {
                    this.y = plat.y + plat.h;
                    this.vy = 0;
                }
            }
        }
    }

    draw(ctx) {
        ctx.save();
        ctx.shadowColor = '#00D4FF';
        ctx.shadowBlur = 12;

        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#00D4FF';
        ctx.lineWidth = 2;
        ctx.fillRect(this.x, this.y, this.w, this.h);
        ctx.strokeRect(this.x, this.y, this.w, this.h);

        ctx.fillStyle = '#FF3366';
        ctx.shadowColor = '#FF3366';
        const visorX = this.facing === 1 ? this.x + 18 : this.x + 6;
        ctx.fillRect(visorX, this.y + 10, 12, 6);

        if (this.isAttack) {
            ctx.strokeStyle = '#00FF9D';
            ctx.lineWidth = 4;
            ctx.shadowColor = '#00FF9D';
            ctx.beginPath();
            if (this.facing === 1) {
                ctx.arc(this.x + this.w + 10, this.y + 30, 30, -Math.PI/2, Math.PI/2);
            } else {
                ctx.arc(this.x - 10, this.y + 30, 30, Math.PI/2, Math.PI * 1.5);
            }
            ctx.stroke();
        }

        ctx.restore();
    }
}

class Enemy {
    constructor(x, y, type, patrolDist) {
        this.x = x;
        this.y = y;
        this.startX = x;
        this.type = type;
        this.patrolDist = patrolDist;
        this.dir = 1;
        this.speed = type === 'boss' ? 2.5 : 1.5;
        this.w = type === 'boss' ? 60 : 40;
        this.h = type === 'boss' ? 80 : 50;
        this.hp = type === 'boss' ? 150 : 30;
        this.maxHp = this.hp;
        this.attackTimer = 0;
    }

    update(dt, player) {
        if (this.type === 'boss') {
            if (player.x < this.x) this.x -= this.speed * (dt * 60);
            else this.x += this.speed * (dt * 60);
        } else {
            this.x += this.dir * this.speed * (dt * 60);
            if (Math.abs(this.x - this.startX) > this.patrolDist) {
                this.dir *= -1;
            }
        }
    }

    draw(ctx) {
        ctx.save();
        ctx.shadowColor = this.type === 'boss' ? '#FF3366' : '#795CFF';
        ctx.shadowBlur = 10;

        ctx.fillStyle = this.type === 'boss' ? '#2a0a12' : '#1a102f';
        ctx.strokeStyle = this.type === 'boss' ? '#FF3366' : '#795CFF';
        ctx.lineWidth = 2;
        
        ctx.fillRect(this.x, this.y, this.w, this.h);
        ctx.strokeRect(this.x, this.y, this.w, this.h);

        ctx.fillStyle = this.type === 'boss' ? '#FF3366' : '#00D4FF';
        ctx.fillRect(this.x + 10, this.y + 12, this.w - 20, 8);

        if (this.type === 'boss') {
            ctx.fillStyle = 'rgba(0,0,0,0.7)';
            ctx.fillRect(this.x - 20, this.y - 20, 100, 10);
            ctx.fillStyle = '#FF3366';
            ctx.fillRect(this.x - 20, this.y - 20, (this.hp / this.maxHp) * 100, 10);
        }

        ctx.restore();
    }
}
