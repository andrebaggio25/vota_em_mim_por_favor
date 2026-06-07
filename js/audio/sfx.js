const SFX = {
    ctx: null,
    enabled: true,

    init() {
        if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const saved = localStorage.getItem('vempf_sfx');
        if (saved !== null) this.enabled = saved === '1';
    },

    toggle() {
        this.enabled = !this.enabled;
        localStorage.setItem('vempf_sfx', this.enabled ? '1' : '0');
        return this.enabled;
    },

    play(type) {
        if (!this.ctx || !this.enabled) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const now = this.ctx.currentTime;
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        if (type === 'blip') {
            osc.type = 'square';
            osc.frequency.setValueAtTime(1200, now);
            gain.gain.setValueAtTime(0.1, now);
            osc.start();
            osc.stop(now + 0.03);
        } else if (type === 'select') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(800, now);
            osc.frequency.exponentialRampToValueAtTime(1000, now + 0.1);
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.linearRampToValueAtTime(0, now + 0.15);
            osc.start();
            osc.stop(now + 0.15);
        } else if (type === 'error') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(200, now);
            osc.frequency.linearRampToValueAtTime(150, now + 0.2);
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.linearRampToValueAtTime(0, now + 0.2);
            osc.start();
            osc.stop(now + 0.2);
        } else if (type === 'type') {
            osc.type = 'square';
            osc.frequency.setValueAtTime(2000 + Math.random() * 500, now);
            gain.gain.setValueAtTime(0.05, now);
            osc.start();
            osc.stop(now + 0.01);
        } else if (type === 'tick') {
            osc.type = 'square';
            osc.frequency.setValueAtTime(600 + Math.random() * 200, now);
            gain.gain.setValueAtTime(0.06, now);
            osc.start();
            osc.stop(now + 0.02);
        } else if (type === 'win') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(400, now);
            osc.frequency.exponentialRampToValueAtTime(1200, now + 0.4);
            gain.gain.setValueAtTime(0.15, now);
            gain.gain.linearRampToValueAtTime(0, now + 0.5);
            osc.start();
            osc.stop(now + 0.5);
        }
    },
};

export default SFX;
