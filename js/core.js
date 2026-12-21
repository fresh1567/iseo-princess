/* 장면 엔진: 장면이 바뀌면 이전 장면의 흐름은 조용히 멈춤 */
const $ = id => document.getElementById(id);
const NS = 'http://www.w3.org/2000/svg';
class Stop extends Error {}
let token = 0, paused = null, unpause = null;

const Store = (() => {
  const key = 'iseo.v1', base = { done: {}, real: {}, log: [], voice: true, music: true, openAll: false, party: false };
  let d;
  try { d = { ...base, ...JSON.parse(localStorage.getItem(key) || '{}') }; } catch { d = { ...base }; }
  return {
    get d() { return d; },
    save() { try { localStorage.setItem(key, JSON.stringify(d)); } catch { /* 저장이 막혀 있어도 놀이는 계속됨 */ } },
    reset() { d = { ...d, done: {}, real: {}, log: [], party: false }; this.save(); }
  };
})();

function scene(fn) {
  token++; Voice.stop(); setPaused(false);
  for (const l of ['bg', 'props', 'actors', 'fx']) $(l).innerHTML = '';
  $('parentNote').hidden = true;
  fn().catch(e => { if (!(e instanceof Stop)) throw e; });
}
function setPaused(v) {
  if (v && !paused) paused = new Promise(r => unpause = r);
  if (!v && paused) { const r = unpause; paused = null; r(); }
}
async function live(p) {
  const my = token, v = await p;
  if (my !== token) throw new Stop();
  while (paused) { await paused; if (my !== token) throw new Stop(); }
  return v;
}
const wait = ms => tween(ms, () => {});
const say = (t, who) => live(Voice.say(t, who));

function tween(ms, fn) {
  const my = token;
  return live(new Promise(res => {
    let last = performance.now(), el = 0;
    (function f(now) {
      if (my !== token) return res();
      if (!paused) el += Math.min(now - last, 100);
      last = now;
      const k = Math.min(1, Math.max(0, el / ms));
      fn(k < .5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k), k);
      k < 1 ? requestAnimationFrame(f) : res();
    })(last);
  }));
}

function add(layer, svg, x = 0, y = 0, s = 1) {
  const g = document.createElementNS(NS, 'g');
  g.innerHTML = svg; g.setAttribute('transform', `translate(${x} ${y}) scale(${s})`);
  $(layer).appendChild(g); return g;
}
class Actor {
  constructor(svg, x, y, s = 1, layer = 'actors') { this.el = add(layer, svg, x, y, s); this.x = x; this.y = y; this.s = s; this.top = this.el.firstElementChild; }
  put(x, y, s = this.s) { this.x = x; this.y = y; this.s = s; this.el.setAttribute('transform', `translate(${x} ${y}) scale(${s})`); return this; }
  to(x, y, s = this.s, ms = 700, arc = 0) {
    const a = [this.x, this.y, this.s];
    return tween(ms, (e, k) => this.put(a[0] + (x - a[0]) * e, a[1] + (y - a[1]) * e - Math.sin(k * Math.PI) * arc, a[2] + (s - a[2]) * e));
  }
  mood(m) { this.top.classList.remove('mood-happy', 'mood-worry', 'mood-joy'); this.top.classList.add('mood-' + m); return this; }
  cls(c, v = true) { this.top.classList.toggle(c, v); return this; }
}

function onTap(el, label, fn) {
  el.classList.remove('nohit'); el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0'); el.setAttribute('aria-label', label);
  const go = e => { if (paused) return; e.preventDefault(); fn(e); };
  el.addEventListener('pointerdown', go);
  el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') go(e); });
}
function offTap(el) { el.removeAttribute('role'); el.removeAttribute('tabindex'); el.classList.add('nohit'); }
function point(e) {
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform($('world').getScreenCTM().inverse());
  return [p.x, p.y];
}
function wobble(el) { const t = el.firstElementChild || el; t.classList.remove('wob'); void t.getBoundingClientRect(); t.classList.add('wob'); }

let handEl;
function hint(x, y) { unhint(); handEl = add('fx', Art.hand, x, y, .9); handEl.classList.add('nohit'); }
function unhint() { if (handEl) handEl.remove(); handEl = null; }

/* 아이가 할 일을 마칠 때까지 기다림. 한동안 가만히 있으면 말로 다시 알려 줌 */
async function until(setup, prompt) {
  let last = performance.now(); const my = token;
  const touch = () => last = performance.now();
  addEventListener('pointerdown', touch);
  if (prompt) Voice.say(prompt);
  const iv = setInterval(() => {
    if (my !== token) { clearInterval(iv); return; }
    if (paused || document.hidden) { last = performance.now() - 11000; return; }
    if (prompt && performance.now() - last > 13000) { touch(); Voice.say(prompt); }
  }, 1000);
  try { return await live(new Promise(setup)); }
  finally { clearInterval(iv); removeEventListener('pointerdown', touch); if (my === token) unhint(); }
}

function sparkle(x, y, n = 9, cols = ['#ffd34f', '#ff9db4', '#fff', '#8be0cf']) {
  for (let i = 0; i < n; i++) {
    const g = add('fx', `<path d="${Art.starPath(7 + Math.random() * 9, 5)}" fill="${cols[i % cols.length]}"/>`, x, y);
    g.classList.add('nohit');
    const a = Math.random() * 6.28, r = 50 + Math.random() * 90;
    tween(700 + Math.random() * 500, (e, k) => g.setAttribute('transform', `translate(${x + Math.cos(a) * r * e} ${y + Math.sin(a) * r * e + 50 * k * k}) scale(${1 - k}) rotate(${k * 200})`)).then(() => g.remove(), () => {});
  }
}
function drops(x, y, color, n = 10) {
  for (let i = 0; i < n; i++) {
    const g = add('fx', `<circle r="${4 + Math.random() * 8}" fill="${color}"/>`, x, y); g.classList.add('nohit');
    const vx = (Math.random() - .5) * 230, vy = 70 + Math.random() * 130;
    tween(650, (e, k) => g.setAttribute('transform', `translate(${x + vx * k} ${y - vy * 4 * k * (1 - k) + 30 * k}) scale(${1 - k * .6})`)).then(() => g.remove(), () => {});
  }
}
