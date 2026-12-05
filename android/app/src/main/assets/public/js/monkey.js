/* -----------------------------------------------------------
 * میمون بازیگوش - کامپوننت شخصیت میمون
 * ----------------------------------------------------------- */
import { monkeySVG } from './art/index.js';

/** حالت‌های میمون: idle | happy | sad | wow */
export class Monkey {
  constructor(host, { size = 160, buddy = false } = {}) {
    this.host = typeof host === 'string' ? document.querySelector(host) : host;
    this.buddy = buddy;
    this.root = document.createElement('div');
    this.root.className = 'monkey-wrap' + (buddy ? ' monkey-buddy' : '');
    this.root.style.width = `${size}px`;
    this.root.innerHTML = monkeySVG('idle');
    this.host.appendChild(this.root);
    // پلک‌زدن خودکار
    this.blinkTimer = setInterval(() => this.blink(), 2600 + Math.random() * 2400);
  }

  setExpression(expr) {
    const svg = this.root.querySelector('svg.monkey');
    if (!svg) return;
    svg.classList.remove('m-idle', 'm-happy', 'm-sad', 'm-wow');
    svg.classList.add(`m-${expr}`);
  }

  blink() {
    const svg = this.root.querySelector('svg.monkey');
    if (!svg) return;
    svg.classList.add('blinking');
    setTimeout(() => svg.classList.remove('blinking'), 180);
  }

  /** پرش شادی */
  jump() {
    this.setExpression('happy');
    const svg = this.root.querySelector('svg.monkey');
    svg.classList.remove('jumping');
    void svg.offsetWidth; // ریست انیمیشن
    svg.classList.add('jumping');
    clearTimeout(this._jt);
    this._jt = setTimeout(() => {
      svg.classList.remove('jumping');
      this.setExpression('idle');
    }, 1100);
  }

  /** تکان سر ناراحتی */
  shake() {
    this.setExpression('sad');
    const svg = this.root.querySelector('svg.monkey');
    svg.classList.remove('shaking');
    void svg.offsetWidth;
    svg.classList.add('shaking');
    clearTimeout(this._st);
    this._st = setTimeout(() => {
      svg.classList.remove('shaking');
      this.setExpression('idle');
    }, 1200);
  }

  /** حرف زدن با حباب */
  say(text, dur = 2600) {
    const bubble = document.getElementById('speech-bubble');
    if (bubble) {
      bubble.textContent = text;
      bubble.classList.add('visible');
      clearTimeout(this._bt);
      this._bt = setTimeout(() => bubble.classList.remove('visible'), dur);
    }
  }

  hideBubble() {
    const bubble = document.getElementById('speech-bubble');
    if (bubble) bubble.classList.remove('visible');
  }

  destroy() {
    clearInterval(this.blinkTimer);
    clearTimeout(this._jt);
    clearTimeout(this._st);
    clearTimeout(this._bt);
    this.root.remove();
  }
}
