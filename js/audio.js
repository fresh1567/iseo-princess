/* 모든 소리는 그 자리에서 합성합니다. 사람 말소리는 쓰지 않습니다. */
const Sound = (() => {
  let ac, out, musicBus, noiseBuf, timer, step = 0, nextT = 0, musicOn = true;

  function init() {
    if (ac) { ac.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    ac = new C();
    out = ac.createDynamicsCompressor(); // 갑자기 큰 소리가 나지 않게 눌러 줌
    out.connect(ac.destination);
    musicBus = ac.createGain(); musicBus.gain.value = .5; musicBus.connect(out);
    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    nextT = ac.currentTime + .1;
    timer = setInterval(tick, 150);
  }
  function note(f, t = 0, dur = .5, vol = .14, type = 'sine', to, bus) {
    if (!ac) return;
    const s = ac.currentTime + t, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, s);
    if (to) o.frequency.exponentialRampToValueAtTime(to, s + dur);
    g.gain.setValueAtTime(0.0001, s);
    g.gain.exponentialRampToValueAtTime(vol, s + .015);
    g.gain.exponentialRampToValueAtTime(0.0001, s + dur);
    o.connect(g).connect(bus || out); o.start(s); o.stop(s + dur + .05);
  }
  function bell(f, t = 0, vol = .12, bus) { note(f, t, .9, vol, 'sine', 0, bus); note(f * 3, t, .3, vol * .22, 'sine', 0, bus); }
  function noise(t, dur, vol, f1, f2, q = 1) {
    if (!ac) return;
    const s = ac.currentTime + t, n = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain();
    n.buffer = noiseBuf; n.loop = true; b.type = 'bandpass'; b.Q.value = q;
    b.frequency.setValueAtTime(f1, s); b.frequency.exponentialRampToValueAtTime(f2, s + dur);
    g.gain.setValueAtTime(0.0001, s); g.gain.linearRampToValueAtTime(vol, s + dur * .15); g.gain.exponentialRampToValueAtTime(0.0001, s + dur);
    n.connect(b).connect(g).connect(out); n.start(s); n.stop(s + dur + .05);
  }
  const fx = {
    pop: () => note(420, 0, .14, .16, 'sine', 880),
    chime: () => [784, 988, 1319].forEach((f, i) => bell(f, i * .08)),
    sparkle: () => [1319, 1568, 1976, 2349].forEach((f, i) => bell(f, i * .06, .06)),
    giggle: () => [0, .11, .22, .36].forEach((t, i) => note(760 + i * 60, t, .09, .1, 'triangle', 1020 + i * 60)),
    squish: () => { noise(0, .22, .3, 700, 220, 2); note(210, 0, .2, .12, 'sine', 95); },
    splash: () => { noise(0, .4, .28, 1900, 500, .8); note(520, .05, .12, .07, 'sine', 1040); },
    boing: () => note(260, 0, .3, .13, 'triangle', 620),
    door: () => { note(330, 0, .1, .1, 'triangle'); note(494, .12, .3, .11, 'triangle'); },
    flush: () => { noise(0, 1.8, .22, 1100, 260, .7); },
    water: () => noise(0, 1.4, .12, 2200, 1700, .6),
    tumble: () => [0, .08, .17].forEach((t, i) => note(300 - i * 50, t, .1, .13, 'triangle')),
    bubble: () => [0, .09, .2, .28, .4].forEach((t, i) => note(300 + (i * 137) % 260, t, .11, .1, 'sine', 700 + (i * 91) % 300)),
    up: () => { note(392, 0, .45, .1, 'sine', 1180); bell(1568, .42, .06); },
    down: () => note(620, 0, .5, .08, 'sine', 300),
    heart: () => [0, .2, .75, .95].forEach((t, i) => note(i % 2 ? 165 : 200, t, .16, .16, 'triangle', 105)),
    peek: () => { note(523, 0, .12, .1, 'triangle', 784); note(784, .16, .2, .1, 'triangle', 1047); },
    rattle: () => [0, .1, .2, .34, .44].forEach(t => noise(t, .07, .1, 5200, 4200, 3)),
    in: () => noise(0, 1.6, .06, 500, 1300, .8),
    out: () => noise(0, 1.7, .07, 1200, 380, .8),
    hey: () => [659, 784, 1047].forEach((f, i) => bell(f, i * .1, .08)),
    yay: () => [523, 659, 784, 1047, 1319].forEach((f, i) => bell(f, i * .08, .08)),
    unsure: () => [523, 494, 440].forEach((f, i) => note(f, i * .17, .22, .07, 'triangle')),
    grow: () => note(300, 0, .5, .08, 'sine', 460),
    fanfare: () => [[523, 0], [659, .13], [784, .26], [1047, .42], [784, .62], [1047, .76], [1319, .9]].forEach(([f, t]) => { bell(f, t, .13); note(f / 2, t, .3, .05, 'triangle'); })
  };
  /* 오르골 배경 음악 (직접 만든 가락) */
  const mel = [72, 0, 76, 79, 0, 76, 74, 0, 72, 0, 69, 72, 0, 0, 67, 0, 69, 0, 72, 76, 0, 74, 72, 0, 74, 0, 79, 76, 0, 0, 0, 0];
  const bass = [48, 45, 41, 43];
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function tick() {
    if (ac.state !== 'running') return;
    if (nextT < ac.currentTime) nextT = ac.currentTime + .05;
    while (nextT < ac.currentTime + .4) {
      const t = nextT - ac.currentTime;
      if (musicOn) {
        if (mel[step]) bell(hz(mel[step]), t, .055, musicBus);
        if (step % 8 === 0) note(hz(bass[step / 8]), t, 1.6, .06, 'triangle', 0, musicBus);
        if (step % 8 === 4) note(hz(bass[step >> 3] + 12), t, .9, .03, 'triangle', 0, musicBus);
      }
      nextT += .27; step = (step + 1) % 32;
    }
  }
  return {
    init, get ac() { return ac; }, get out() { return out; }, play: n => fx[n] && fx[n](),
    tap: i => bell([523, 587, 659, 784, 880, 1047, 1175, 1319][i % 8], 0, .11),
    music(v) { musicOn = v; },
    sleep(v) { if (ac) v ? ac.suspend() : ac.resume(); }
  };
})();

/* 말 대신 몸짓: 표정에 맞는 큰 동작과 짧은 소리로 뜻을 전함. 글은 부모님이 자막을 켰을 때만 보임 */
const Mime = (() => {
  const all = ['act-hop', 'act-cheer', 'act-shy', 'act-puff', 'act-bob'];
  let cur = null, caption = false;
  function stop() { if (cur) cur(); }
  function say(text, who = 'iseo') {
    stop();
    const cap = document.getElementById('caption'), els = [...document.querySelectorAll('#actors .' + who)];
    const has = c => els.some(e => e.classList.contains(c));
    const [act, snd] = who === 'cloud' ? (has('calm') ? ['act-bob', 'bubble'] : ['act-puff', 'heart'])
      : has('mood-joy') ? ['act-cheer', 'yay'] : has('mood-worry') ? ['act-shy', 'unsure'] : ['act-hop', 'hey'];
    els.forEach(e => { e.classList.remove(...all); void e.getBoundingClientRect(); e.classList.add(act); });
    Sound.play(snd);
    if (caption) { cap.textContent = text; cap.dataset.who = who; cap.classList.add('show'); }
    return new Promise(res => {
      const fin = () => { if (cur !== fin) return; cur = null; clearTimeout(t); els.forEach(e => e.classList.remove(act)); cap.classList.remove('show'); res(); };
      const t = setTimeout(fin, caption ? Math.max(1600, 700 + text.length * 90) : 1600);
      cur = fin;
    });
  }
  return { say, stop, set(v) { caption = v; if (!v) document.getElementById('caption').classList.remove('show'); } };
})();
