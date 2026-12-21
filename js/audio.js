/* 효과음과 음악은 모두 그 자리에서 합성하고, 말소리는 미리 녹음한 파일(voice/)을 틉니다. 파일이 없을 때만 기기 음성을 씁니다. */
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
    Voice.preload();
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
    duck(v) { if (ac) musicBus.gain.setTargetAtTime(v ? .22 : .5, ac.currentTime, .15); },
    sleep(v) { if (ac) v ? ac.suspend() : ac.resume(); }
  };
})();

const Voice = (() => {
  const syn = window.speechSynthesis;
  let on = true, voice = null, any = false, cur = null;
  function load() {
    if (!syn) return;
    const all = syn.getVoices(); any = all.length > 0;
    const ko = all.filter(v => /^ko/i.test(v.lang));
    const rank = v => (/natural|neural|premium|enhanced/i.test(v.name) ? 4 : 0) + (/google|yuna|유나|sunhi|선희|sora|소라/i.test(v.name) ? 2 : 0) + (/InJoon|인준|male|남성/i.test(v.name) ? -5 : 0);
    voice = ko.sort((a, b) => rank(b) - rank(a))[0] || null;
  }
  if (syn) { load(); syn.addEventListener && syn.addEventListener('voiceschanged', load); }

  const cast = { iseo: { pitch: 1.15, rate: 1 }, cloud: { pitch: .9, rate: .95 } };
  /* 녹음 파일: 한 번 받은 것은 다시 받지 않음 */
  const map = window.VOICE_MAP || {}, clips = {};
  function clip(id) {
    return clips[id] ||= fetch(`voice/${id}.mp3`).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); })
      .then(b => new Promise((ok, no) => Sound.ac.decodeAudioData(b, ok, no))).catch(() => { delete clips[id]; return null; });
  }
  async function preload() { for (const id of Object.values(map)) await clip(id); }

  function stop() { if (syn) syn.cancel(); if (cur) cur(); }

  /* 말이 끝나면 끝나는 약속. 음성이 없거나 멈춰도 자막 시간만큼 지나면 반드시 진행됨 */
  function say(text, who = 'iseo') {
    stop();
    const cap = document.getElementById('caption');
    cap.textContent = text; cap.dataset.who = who; cap.classList.add('show');
    const el = document.querySelectorAll('#actors .' + who);
    el.forEach(e => e.classList.add('talk'));
    Sound.duck(true);
    return new Promise(res => {
      let t, src, ended = false;
      const fin = () => {
        if (ended) return; ended = true; clearTimeout(t); if (src) { src.onended = null; try { src.stop(); } catch { /* 이미 끝남 */ } } if (cur === fin) cur = null;
        el.forEach(e => e.classList.remove('talk')); cap.classList.remove('show'); Sound.duck(false); res();
      };
      cur = fin;
      const readMs = 900 + text.length * 120;
      const id = map[who + '|' + text];
      if (on && id && Sound.ac) {
        t = setTimeout(fin, readMs + 6000);
        clip(id).then(buf => {
          if (ended) return;
          clearTimeout(t);
          if (!buf) return speak();
          src = Sound.ac.createBufferSource(); src.buffer = buf; src.connect(Sound.out); src.onended = fin; src.start();
          t = setTimeout(fin, buf.duration * 1000 + 1500);
        });
        return;
      }
      speak();
      function speak() {
      if (!on || !syn || (any && !voice)) { t = setTimeout(fin, readMs); return; }
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ko-KR'; if (voice) u.voice = voice;
      u.pitch = cast[who].pitch; u.rate = cast[who].rate;
      u.onend = fin;
      u.onerror = () => { if (!ended) { clearTimeout(t); t = setTimeout(fin, readMs); } };
      t = setTimeout(fin, 3500 + text.length * 260);
      Voice._keep = u; // 일부 브라우저가 재생 중에 지워 버리는 문제 방지
      syn.speak(u);
      }
    });
  }
  return { say, stop, preload, set(v) { on = v; if (!v) stop(); }, status: () => { load(); return voice ? voice.name : null; } };
})();
