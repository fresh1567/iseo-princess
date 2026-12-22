const NODES = { hello: [400, 712], paint: [100, 600], mud: [100, 440], tag: [300, 600], puddle: [300, 440], door: [500, 600], wash: [500, 440], blocks: [700, 600], change: [700, 440] };
const LAND = { hello: '#ff7fa8', paint: '#6cc48a', mud: '#6cc48a', tag: '#b18cf0', puddle: '#b18cf0', door: '#ffa64d', wash: '#ffa64d', blocks: '#5cc8ea', change: '#5cc8ea' };
const isOpen = m => Store.d.openAll || m.id === 'hello' || (!!Store.d.done.hello && (!m.need || !!Store.d.done[m.need]));

async function title() {
  $('bg').innerHTML = Art.bg('garden');
  iseo = new Actor(Art.iseo(), 400, 600, 1.35); iseo.cls('dance').mood('joy');
  const bun = new Actor(Art.pal('bunny'), 165, 640, 1.25), cl = new Actor(Art.cloud(), 730, 130, .6);
  bun.cls('dance'); cl.cls('calm');
  let k = 0;
  for (const [who, label] of [[iseo, '이서 공주'], [bun, '토끼 솜이'], [cl, '콩닥구름']]) onTap(who.el, label, e => {
    Sound.init(); Sound.play('giggle'); Sound.tap(k++);
    const [x, y] = e.clientX == null ? [who.x, who.y - 80] : point(e); sparkle(x, y, 14);
    if (!who.busy) { who.busy = true; const { x: ox, y: oy, s } = who; who.to(ox, oy, s, 450, 45).then(() => who.busy = false, quiet); }
  });
}

async function map() {
  skippable = false;
  $('btnHome').hidden = $('btnRest').hidden = true; $('btnParent').hidden = $('btnBook').hidden = false;
  $('bg').innerHTML = Art.bg('garden');
  const all = MISSIONS.every(m => Store.d.done[m.id]);
  add('props', `<g fill="none" stroke="#fff6df" stroke-width="26" stroke-linecap="round">${[100, 300, 500, 700].map(x => `<path d="M400 712 Q${x} 712 ${x} 600 V440 Q${x} 345 400 330"/>`).join('')}</g>`);
  const cs = add('props', Art.castle(MISSIONS.map(m => !!Store.d.done[m.id])), 400, 345, 1);
  if (all) onTap(cs, '성에서 잔치하기', () => scene(party));
  const next = MISSIONS.find(m => isOpen(m) && !Store.d.done[m.id]);
  for (const m of MISSIONS) {
    const [x, y] = NODES[m.id], open = isOpen(m), n = Math.min(3, Store.d.done[m.id] || 0);
    const g = add('actors', `<g class="${m === next ? 'pulse' : ''}"><ellipse cy="54" rx="52" ry="12" fill="#43264d" opacity=".14"/><circle r="60" fill="${open ? LAND[m.id] : '#d8d2e4'}" stroke="#fff" stroke-width="8"/>
      ${open ? `<circle r="47" fill="#fffaf3"/>${Art.icons[m.id]}` : `<g><path d="M0 34 V0" stroke="#7fa58d" stroke-width="7" stroke-linecap="round"/><path d="M0 6 C-26 -4 -18 -34 0 -40 C18 -34 26 -4 0 6Z" fill="#f7f1fc"/><path d="M0 24 q18 -16 24 -2 q-12 10 -24 2Z" fill="#7fa58d"/></g>`}
      ${Array.from({ length: n }, (_, i) => `<g transform="translate(${(i - (n - 1) / 2) * 32} 56)"><path d="${Art.starPath(18)}" fill="#ffd34f" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></g>`).join('')}</g>`, x, y);
    onTap(g, m.title + (open ? '' : ' (아직 잠자는 꽃봉오리)'), () => {
      if (open) { Sound.play('chime'); scene(() => runMission(m)); }
      else { Sound.play('boing'); wobble(g); Mime.say(Store.d.done.hello ? '여기는 아직 꽃봉오리야. 바로 아래 놀이를 먼저 해 볼까?' : '여기는 아직 꽃봉오리야. 콩닥구름을 먼저 만나 보자!'); }
    });
  }
  iseo = new Actor(Art.iseo(), 245, 795, .42); iseo.el.classList.add('nohit');
  new Actor(Art.pal('bunny'), 550, 795, .75).el.classList.add('nohit');
  if (next) hint(NODES[next.id][0] + 14, NODES[next.id][1] + 12);
  await say(all ? '성에 불이 모두 켜졌어! 성을 눌러서 잔치하자. 좋아하는 놀이를 또 해도 좋아.'
    : !next ? '좋아하는 놀이를 골라 봐!'
      : next.id === 'hello' ? '반짝이는 동그라미를 콕 눌러 봐!' : '오늘은 어떤 용기 놀이를 해 볼까? 하고 싶은 걸 눌러 봐!');
}

async function party() {
  $('btnHome').hidden = false; $('btnRest').hidden = $('btnParent').hidden = $('btnBook').hidden = true;
  $('bg').innerHTML = Art.bg('night'); add('props', Art.castle(Array(9).fill(true)), 400, 560, 1.65);
  iseo = new Actor(Art.iseo(), 400, 740, 1); iseo.mood('joy').cls('dance');
  [['bunny', 100], ['cat', 225], ['bear', 575], ['chick', 700]].forEach(([k, x]) => new Actor(Art.pal(k), x, 745, .95).cls('dance'));
  cloudA = new Actor(Art.cloud(), 680, 170, .6); cloudA.cls('calm');
  Sound.play('fanfare'); let run = true;
  (async () => { while (run) { sparkle(100 + Math.random() * 600, 60 + Math.random() * 300, 14); Sound.play('sparkle'); await wait(1500); } })().catch(quiet);
  await say('우와! 성에 불이 모두 켜졌어!');
  await say('나도 초대해 줘서 고마워!', 'cloud');
  await say('콩닥구름은 또 올 수 있어. 그래도 이제 우리는 같이 놀 수 있지!');
  await say('너는 세상에서 하나뿐인 용기 요정이야!');
  await wait(4000); run = false; scene(map);
}

/* 쉬기: 언제든 멈출 수 있음. 놀이는 그 자리에서 기다림 */
let resting = 0;
async function rest() {
  const my = ++resting, svg = $('restFlower');
  setPaused(true); Mime.stop(); $('rest').hidden = false; $('btnBack').focus({ preventScroll: true });
  svg.innerHTML = `<g id="rf" transform="scale(.55)">${Art.flower('#ff9db4', 4)}</g>`;
  const f = $('rf');
  const grow = (a, b, ms) => new Promise(done => {
    const t0 = performance.now();
    (function s(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / ms)), e = k * k * (3 - 2 * k);
      f.setAttribute('transform', `scale(${a + (b - a) * e})`);
      k < 1 && my === resting ? requestAnimationFrame(s) : done();
    })(t0);
  });
  for (let i = 0; my === resting; i++) {
    Sound.play('in');
    await grow(.55, 1.2, 3600); if (my !== resting) return;
    Sound.play('out');
    await grow(1.2, .55, 4400);
  }
}
function endRest() { resting++; Mime.stop(); $('rest').hidden = true; setPaused(false); }

$('defs').innerHTML = Art.defs;
$('restIcon').innerHTML = Art.flower('#ff9db4', 1);
$('btnStart').onclick = () => {
  Sound.init(); Sound.play('sparkle'); $('btnStart').hidden = true;
  scene(() => Store.d.done.hello ? map() : runMission(MISSIONS[0])); // 처음이면 지도 없이 바로 놀이로
};
$('world').addEventListener('pointerdown', () => { if (skippable && !paused) Mime.stop(); });
$('btnHome').onclick = () => { Sound.play('pop'); scene(map); };
$('btnBook').onclick = () => { Sound.init(); Sound.play('pop'); scene(book); };
$('btnRest').onclick = rest;
$('btnBack').onclick = endRest;
$('btnParent').onclick = () => Parent.open();
addEventListener('pointerup', () => Sound.init()); // 터치 기기는 손을 뗄 때 소리가 풀림
Mime.set(Store.d.caption); Sound.music(Store.d.music);
addEventListener('unhandledrejection', e => { if (e.reason instanceof Stop) e.preventDefault(); });
document.addEventListener('visibilitychange', () => { Sound.sleep(document.hidden); if (document.hidden) Mime.stop(); });
document.addEventListener('contextmenu', e => { if (e.target.closest('#game')) e.preventDefault(); });
scene(title);
