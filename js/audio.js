/**
 * AUDIO.JS - Clean Background Music Controller
 * 
 * Simplified: No synthetic paper noise generators.
 * Just plays background music reliably.
 */

class SoundController {
  constructor() {
    this.bgAudio = document.getElementById('bgMusic');
    this.musicWidget = document.getElementById('musicWidget');
    this.musicToggleBtn = document.getElementById('musicToggleBtn');
    this.trackStatus = document.getElementById('trackStatus');
    this.isPlaying = false;
    this.hasInteracted = false;

    this.init();
  }

  init() {
    if (this.musicToggleBtn) {
      this.musicToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleMusic();
      });
    }

    // Pre-set volume
    if (this.bgAudio) {
      this.bgAudio.volume = 0;
    }
  }

  // Start background music with gentle fade-in
  playMusic() {
    if (!this.bgAudio || this.isPlaying) return;

    this.bgAudio.volume = 0;
    const playPromise = this.bgAudio.play();

    if (playPromise !== undefined) {
      playPromise.then(() => {
        this.isPlaying = true;
        this.updateUI(true);
        this.fadeVolume(0, 0.4, 2000);
      }).catch(() => {
        // Browser blocked autoplay - will retry on next interaction
        if (this.trackStatus) this.trackStatus.textContent = 'Klik untuk mulai musik';
      });
    }
  }

  // Smooth volume fade
  fadeVolume(from, to, duration) {
    if (!this.bgAudio) return;
    const startTime = performance.now();
    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out curve
      const eased = 1 - Math.pow(1 - progress, 3);
      this.bgAudio.volume = from + (to - from) * eased;
      if (progress < 1 && this.isPlaying) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }

  pauseMusic() {
    if (!this.bgAudio) return;
    // Fade out then pause
    this.isPlaying = false;
    this.fadeVolume(this.bgAudio.volume, 0, 500);
    setTimeout(() => {
      if (!this.isPlaying) {
        this.bgAudio.pause();
      }
    }, 550);
    this.updateUI(false);
  }

  toggleMusic() {
    if (this.isPlaying) {
      this.pauseMusic();
    } else {
      this.playMusic();
    }
  }

  // No-op stubs for compatibility with app.js calls
  playPaperRustle() {}
  playChime() {}

  updateUI(playing) {
    if (this.musicWidget) {
      if (playing) {
        this.musicWidget.classList.add('playing');
        if (this.trackStatus) this.trackStatus.textContent = 'Memutar Musik';
      } else {
        this.musicWidget.classList.remove('playing');
        if (this.trackStatus) this.trackStatus.textContent = 'Musik Dijeda';
      }
    }
  }
}

window.soundController = new SoundController();
