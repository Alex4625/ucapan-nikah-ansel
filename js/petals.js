/**
 * PETALS.JS - Gentle Rose Petals
 * 
 * Fewer petals, slower drift, more subtle. 
 * Should feel like a few petals drifting by, not a snowstorm.
 */

class PetalShower {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.petals = [];
    this.maxPetals = 12; // Sparse and elegant
    this.isRunning = true;
    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    for (let i = 0; i < this.maxPetals; i++) {
      this.petals.push(this.createPetal(true));
    }
    this.animate();
  }

  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  createPetal(randomY = false) {
    return {
      x: Math.random() * this.width,
      y: randomY ? Math.random() * this.height : -30,
      size: 10 + Math.random() * 8,
      aspectRatio: 0.8 + Math.random() * 0.35,
      speedX: -0.4 + Math.random() * 0.8,
      speedY: 0.6 + Math.random() * 0.9, // Slower fall
      rotation: Math.random() * 360,
      rotSpeed: -0.6 + Math.random() * 1.2,
      flip: Math.random() * Math.PI,
      flipSpeed: 0.012 + Math.random() * 0.018,
      color: this.getColor(),
      opacity: 0.55 + Math.random() * 0.3 // More transparent
    };
  }

  getColor() {
    const colors = [
      { r: 155, g: 20, b: 40, dR: 100, dG: 10, dB: 22 },
      { r: 170, g: 28, b: 48, dR: 115, dG: 14, dB: 28 },
      { r: 140, g: 15, b: 30, dR: 90, dG: 8, dB: 16 },
      { r: 180, g: 35, b: 55, dR: 125, dG: 18, dB: 32 },
      { r: 130, g: 12, b: 26, dR: 80, dG: 6, dB: 14 }
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  createBurst(originX, originY, count = 20) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const vel = 2 + Math.random() * 4;
      this.petals.push({
        x: originX,
        y: originY,
        size: 12 + Math.random() * 10,
        aspectRatio: 0.8 + Math.random() * 0.3,
        speedX: Math.cos(angle) * vel,
        speedY: Math.sin(angle) * vel - 1.5,
        rotation: Math.random() * 360,
        rotSpeed: -2.5 + Math.random() * 5,
        flip: Math.random() * Math.PI,
        flipSpeed: 0.025 + Math.random() * 0.03,
        color: this.getColor(),
        opacity: 0.8,
        isBurst: true,
        decay: 0.005 + Math.random() * 0.006
      });
    }
  }

  drawPetal(p) {
    this.ctx.save();
    this.ctx.translate(p.x, p.y);
    this.ctx.rotate((p.rotation * Math.PI) / 180);

    const scaleX = Math.cos(p.flip);
    this.ctx.scale(scaleX, 1);
    this.ctx.globalAlpha = p.opacity;

    const w = p.size;
    const h = p.size * p.aspectRatio * 1.2;

    // Organic petal shape
    this.ctx.beginPath();
    this.ctx.moveTo(0, -h * 0.45);
    this.ctx.bezierCurveTo(w * 0.6, -h * 0.3, w * 0.7, h * 0.2, 0, h * 0.5);
    this.ctx.bezierCurveTo(-w * 0.7, h * 0.2, -w * 0.6, -h * 0.3, 0, -h * 0.45);
    this.ctx.closePath();

    const c = p.color;
    const grad = this.ctx.createRadialGradient(0, -h * 0.1, w * 0.08, 0, 0, h * 0.5);
    grad.addColorStop(0, `rgb(${c.r + 15}, ${c.g + 10}, ${c.b + 10})`);
    grad.addColorStop(0.5, `rgb(${c.r}, ${c.g}, ${c.b})`);
    grad.addColorStop(1, `rgb(${c.dR}, ${c.dG}, ${c.dB})`);

    this.ctx.fillStyle = grad;
    this.ctx.fill();

    // Subtle vein
    this.ctx.beginPath();
    this.ctx.moveTo(0, -h * 0.3);
    this.ctx.quadraticCurveTo(w * 0.06, 0, 0, h * 0.4);
    this.ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    this.ctx.lineWidth = 0.6;
    this.ctx.stroke();

    this.ctx.restore();
  }

  update() {
    for (let i = this.petals.length - 1; i >= 0; i--) {
      const p = this.petals[i];
      p.rotation += p.rotSpeed;
      p.flip += p.flipSpeed;

      if (p.isBurst) {
        p.x += p.speedX;
        p.y += p.speedY;
        p.speedX *= 0.97;
        p.speedY += 0.08;
        p.opacity -= p.decay;
        if (p.opacity <= 0 || p.y > this.height + 40) {
          this.petals.splice(i, 1);
          continue;
        }
      } else {
        p.x += p.speedX + Math.sin(p.flip * 1.2) * 0.4;
        p.y += p.speedY;
        if (p.y > this.height + 40 || p.x < -40 || p.x > this.width + 40) {
          this.petals[i] = this.createPetal(false);
        }
      }
    }
  }

  animate() {
    if (!this.isRunning) return;
    this.ctx.clearRect(0, 0, this.width, this.height);
    for (const p of this.petals) {
      this.drawPetal(p);
    }
    this.update();
    requestAnimationFrame(() => this.animate());
  }
}

window.petalShower = new PetalShower('petals-canvas');
