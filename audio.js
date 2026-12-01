/**
 * Síntese leve de áudio via Web Audio API para feedback tátil sem ficheiros externos.
 */

class QuizAudio {
  constructor() {
    /** @type {AudioContext | null} */
    this.ctx = null;
    this.enabled = true;
  }

  /**
   * @param {boolean} isEnabled
   */
  setEnabled(isEnabled) {
    this.enabled = isEnabled;
  }

  /**
   * @returns {AudioContext | null}
   */
  _getContext() {
    if (!this.enabled || typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window['webkitAudioContext'];
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  /**
   * @param {number} frequency
   * @param {number} duration
   * @param {OscillatorType} type
   * @param {number} delay
   * @param {number} peakGain
   */
  _playTone(frequency, duration, type = 'sine', delay = 0, peakGain = 0.08) {
    const ctx = this._getContext();
    if (!ctx) return;

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  playCorrect() {
    this._playTone(523.25, 0.12, 'triangle', 0, 0.07);
    this._playTone(659.25, 0.16, 'triangle', 0.07, 0.07);
  }

  playWrong() {
    this._playTone(260, 0.14, 'sine', 0, 0.06);
    this._playTone(210, 0.18, 'sine', 0.08, 0.05);
  }

  playTick() {
    this._playTone(880, 0.045, 'sine', 0, 0.03);
  }

  playFinish() {
    this._playTone(523.25, 0.14, 'triangle', 0, 0.07);
    this._playTone(659.25, 0.14, 'triangle', 0.09, 0.07);
    this._playTone(783.99, 0.24, 'triangle', 0.18, 0.08);
  }
}

export const quizAudio = new QuizAudio();
