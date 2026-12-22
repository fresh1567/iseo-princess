/* 미션 = 이야기 → 마음 크기 고르기 → 해 보기(작은 노출) → 바로 없애지 않고 기다리기 → 다시 마음 보기 → 별 → 진짜로 해 보기 */
let iseo, cloudA, skippable = false;
const quiet = () => {};
const clearStage = () => { for (const l of ['bg', 'props', 'actors', 'fx']) $(l).innerHTML = ''; };
const card = (inner, w = 120, h = 120) => `<g><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="#fffaf3" stroke="#fff" stroke-width="6"/>${inner}</g>`;

/* 목록을 순서대로 하나씩 누르는 공통 놀이 */
async function inOrder(items, prompt) {
  for (const [i, it] of items.entries()) {
    await until(res => {
      hint(it.hx, it.hy);
      onTap(it.el, it.label, e => { offTap(it.el); unhint(); it.go(e); res(); });
    }, i === 0 ? prompt : null);
    if (it.after) await it.after();
    if (i % 3 === 1) peek().catch(quiet); // 가끔 깜짝 친구
  }
}

const MISSIONS = [
  {
    id: 'hello', bg: 'garden', title: '콩닥구름과 인사하기',
    async play() {
      cloudA = new Actor(Art.cloud(), 1000, 260, .8);
      cloudA.to(570, 260, .8, 600).catch(quiet);
      /* 나오자마자 누를 수 있고, 설명은 누를 때마다 한마디씩 */
      const talk = [['까르르! 간지러워!', 'cloud'], ['나는 콩닥구름이야!', 'cloud'], ['무서운 마음이 들면 뿅 나타나!', 'cloud']];
      let n = 0;
      await until(res => {
        hint(590, 280);
        onTap(cloudA.el, '콩닥구름에게 인사하기', () => {
          unhint(); Sound.play('giggle'); wobble(cloudA.el); sparkle(570, 260, 8); iseo.mood('joy');
          const line = Mime.say(...talk[n]);
          if (++n === 3) { offTap(cloudA.el); line.then(res); }
        });
      }, '안녕, 나는 이서야! 구름을 톡톡 눌러 봐!');
      /* 구름이 커짐 → 꽃과 함께 숨쉬기 → 구름은 작아졌지만 그대로 옆에 있음 */
      cloudA.cls('shiver'); iseo.mood('worry'); Sound.play('grow');
      await cloudA.to(570, 240, 1.25, 900); await act(iseo, 'act-shy', 1500, 'heart');
      cloudA.cls('shiver', false); iseo.mood('happy');
      const f = new Actor(Art.flower('#ff9db4', 2.6), 570, 540, .5, 'props');
      for (let i = 0; i < 2; i++) {
        Sound.play('in'); iseo.to(230, 700, 1.09, 2600).catch(quiet); await f.to(570, 540, 1.3, 2800);
        Sound.play('out'); iseo.to(230, 700, 1, 2900).catch(quiet); cloudA.to(570, 240, 1 - i * .3, 3000).catch(quiet); await f.to(570, 540, .5, 3200);
      }
      cloudA.cls('calm'); iseo.mood('joy'); peek().catch(quiet);
      await say('구름이 옆에 있어도 우리는 재미있게 놀 수 있어!');
    }
  },
  {
    id: 'paint', bg: 'garden', title: '알록달록 손가락 물감',
    story: '나비가 색깔 옷을 입고 싶대!', worry: '으악, 손에 물감이 묻으면 어떡해!',
    waitCloud: '빨리 손 닦아! 빨리!', waitIseo: '닦지 말고 꽃을 기다려 보자!',
    real: '물감·풀·로션을 손가락 끝에 콕 묻히고, 노래 한 곡이 끝날 때까지 닦지 않고 놀아 보세요.',
    fix: 'towel',
    async play() {
      /* 1. 손끝에 콕: 움찔 → 가만히 느껴 보기 → 까르르. 구름은 계속 옆에 있음 */
      const pot = new Actor(Art.pot('#ff9db4'), 480, 740, 1.25, 'props');
      await until(res => { hint(485, 640); onTap(pot.el, '물감에 손가락 콕', () => { offTap(pot.el); unhint(); res(); }); }, '물감 통을 콕 눌러 줘!');
      Sound.play('up'); await iseo.to(300, 700, 1, 600, 70);
      iseo.cls('act-reach'); await wait(450);
      Sound.play('squish'); wobble(pot.el); drops(470, 630, '#ff9db4', 14); iseo.cls('has-paint').mood('worry');
      cloudA.cls('shiver'); cloudA.to(600, 200, .95, 700).catch(quiet); await wait(500);
      iseo.cls('act-reach', false); await act(iseo, 'act-shy', 1700, 'heart');
      iseo.mood('wow'); Sound.play('bubble'); await wait(900);
      iseo.mood('joy'); Sound.play('giggle'); sparkle(300, 560, 12); cloudA.cls('shiver', false); cloudA.to(690, 150, .6, 900).catch(quiet);
      await act(iseo, 'act-cheer', 1400);
      pot.to(480, 1100, 1.25, 600).then(() => pot.el.remove(), quiet); await iseo.to(230, 700, 1, 600, 60);

      /* 2. 하얀 나비 칠하기: 칠할 때마다 한 음씩 노래가 됨 */
      const cols = ['#ff9db4', '#5cc8ea', '#ffcf4d', '#b18cf0', '#8fdc9d', '#ff9d7a', '#5cc8ea', '#ffcf4d'];
      const parts = ['M-12 -40 C-60 -170 -190 -160 -178 -62 C-172 -14 -80 -8 -12 -20Z', 'M12 -40 C60 -170 190 -160 178 -62 C172 -14 80 -8 12 -20Z', 'M-12 -8 C-90 -6 -160 30 -128 92 C-96 142 -30 80 -12 16Z', 'M12 -8 C90 -6 160 30 128 92 C96 142 30 80 12 16Z',
        'M-152 -78 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0Z', 'M108 -78 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0Z', 'M-98 52 a17 17 0 1 0 34 0 a17 17 0 1 0 -34 0Z', 'M64 52 a17 17 0 1 0 34 0 a17 17 0 1 0 -34 0Z'];
      const b = new Actor(`<g class="bfly">${parts.map(d => `<path d="${d}"/>`).join('')}<g class="nohit"><path d="M-4 -58 Q-14 -96 -36 -100 M4 -58 Q14 -96 36 -100" style="fill:none"/><ellipse cx="0" cy="-8" rx="13" ry="52" fill="#8b6aa8"/><circle cx="0" cy="-62" r="17" fill="#8b6aa8"/><circle cx="-6" cy="-65" r="3" fill="#fff"/><circle cx="6" cy="-65" r="3" fill="#fff"/></g></g>`, 1050, 330, .5, 'props');
      Sound.play('up'); await b.to(575, 470, 1.12, 1100, 60); await wait(200);
      const ps = [...b.el.querySelectorAll('.bfly>path')];
      await until(res => {
        hint(470, 400); let left = ps.length;
        const paint = (p, e) => {
          const i = ps.indexOf(p); if (i < 0 || p.dataset.on) return;
          p.dataset.on = 1; p.style.fill = cols[i]; unhint(); iseo.mood('happy');
          Sound.play('squish'); Sound.tap(ps.length - left); wobble(b.el); if (left === 4) peek().catch(quiet);
          if (e.clientX != null) { const [x, y] = point(e); drops(x, y, cols[i], 7); }
          if (!--left) res();
        };
        ps.forEach(p => onTap(p, '나비 칠하기', e => {
          if (e.pointerId != null && p.hasPointerCapture(e.pointerId)) p.releasePointerCapture(e.pointerId); // 손가락을 밀어서도 칠할 수 있게
          paint(p, e);
        }));
        b.el.addEventListener('pointermove', e => { if (e.buttons && !paused) paint(document.elementFromPoint(e.clientX, e.clientY), e); });
      }, '손가락으로 나비를 콕콕 칠해 줘!');
      ps.forEach(offTap);

      /* 3. 색을 얻은 나비가 살아나 크게 날아다님 */
      Sound.play('fanfare'); sparkle(575, 450, 20); iseo.mood('joy').cls('dance'); b.cls('flying'); b.el.classList.add('nohit');
      let puff = 0;
      await tween(5200, (e, k) => {
        const a = k * Math.PI * 4;
        b.put(575 - 175 * (1 - Math.cos(a)), 470 - 60 * k - 190 * Math.sin(a) * (1 - k * .4), 1.12 - .68 * k);
        if (k * 26 > puff) { sparkle(b.x, b.y, 2, [cols[puff++ % 8]]); if (puff % 5 === 0) Sound.tap(puff / 5 | 0); }
      });
      b.to(345, 330, .42, 700).catch(quiet); await wait(500); iseo.cls('dance', false);

      /* 4. 손도장: 물감 묻은 손으로 실컷 놀기 */
      const paper = new Actor(`<g class="bloom"><rect x="-190" y="-215" width="380" height="430" rx="26" fill="#fffaf3" stroke="#fff" stroke-width="10"/><path d="M-150 -215 v-16 M150 -215 v-16" stroke="#b18cf0" stroke-width="12" stroke-linecap="round"/></g>`, 575, 510, 1, 'props');
      cloudA.to(690, 150, .5, 500).catch(quiet); await wait(500);
      await until(res => {
        let n = 0; hint(560, 470);
        onTap(paper.el, '손도장 찍기', e => {
          if (n >= 6) return;
          unhint(); const [x, y] = e.clientX == null ? [470 + n * 40, 450 + (n % 3) * 60] : point(e);
          const px = Math.max(440, Math.min(710, x)), py = Math.max(355, Math.min(665, y));
          add('props', `<g class="stamp"><g transform="rotate(${(n * 47) % 50 - 25})">${Art.palm(cols[n], 1.5)}</g></g>`, px, py).classList.add('nohit');
          Sound.play('squish'); Sound.tap(n); drops(px, py, cols[n], 8); iseo.mood('joy');
          iseo.cls('act-hop', false); void iseo.top.getBoundingClientRect(); iseo.cls('act-hop');
          if (++n === 3) peek().catch(quiet);
          if (n === 6) res();
        });
      }, '종이에 손도장을 쾅쾅!');
      offTap(paper.el); iseo.cls('act-hop', false); await say('예쁘다! 내 손도 알록달록해졌어.');
    }
  },
  {
    id: 'mud', bg: 'garden', title: '조물조물 진흙 컵케이크', need: 'paint',
    story: '진흙 컵케이크를 만들자!', worry: '진흙은 더러워! 만지지 마!',
    fix: 'soap', waitCloud: '손이 끈적끈적해! 당장 씻자!', waitIseo: '끈적한 손 그대로 기다려 보자!',
    real: '모래·밀가루 반죽·점토를 손가락 → 손바닥 → 두 손 순서로 만져 보세요. 씻기는 놀이가 다 끝난 뒤에 한 번만.',
    async play() {
      const bowl = new Actor(`<g><ellipse cx="0" cy="8" rx="150" ry="46" fill="#ffb3c8"/><path d="M-150 8 Q-130 104 0 104 Q130 104 150 8Z" fill="#ff8fb3"/><ellipse cx="0" cy="4" rx="130" ry="35" fill="#8a5a44"/><ellipse cx="-36" cy="-6" rx="42" ry="9" fill="#b98a70" opacity=".6"/></g>`, 580, 590, 1, 'props');
      const steps = [['손가락 하나로 콕!', 1], ['이번엔 손바닥으로 철퍽!', 1], ['두 손으로 조물조물! 세 번 눌러 줘.', 3]];
      let i = 0, c = 0, step = null;
      onTap(bowl.el, '진흙 만지기', () => {
        if (!step) return;
        unhint(); Sound.play('squish'); wobble(bowl.el); drops(580, 570, '#8a5a44', 5 + i * 4);
        if (i) iseo.cls('has-mud'); iseo.mood('happy');
        if (i === 2) add('props', `<g class="bloom">${Art.icons.mud}</g>`, 450 + c * 130, 440, 1.35).classList.add('nohit');
        if (++c === steps[i][1]) step();
      });
      for (; i < 3; i++) {
        c = 0;
        await until(res => { hint(590, 590); step = res; }, steps[i][0]);
        step = null; await wait(700);
      }
      offTap(bowl.el); Sound.play('sparkle'); await say('짠! 세상에 하나뿐인 진흙 컵케이크 완성!');
    }
  },
  {
    id: 'tag', bg: 'dress', title: '간질간질 새 드레스',
    story: '새 드레스다! 어, 꼬리표가 있네.', worry: '간질간질해! 못 입어! 빨리 벗어!',
    fix: 'dress', waitCloud: '아직도 간질간질해! 벗자!', waitIseo: '간질간질해도 조금만 더 입어 보자!',
    real: '조금 불편한 양말이나 옷을 집에서 1분만 입고 춤춰 보세요. 다음에는 2분, 3분으로 늘려요.',
    async play() {
      const d = new Actor(`<g><path d="M0 -92 v-14 q18 -4 12 -18 q-10 -12 -20 2 M0 -92 l-56 26 h112Z" fill="none" stroke="#c98a1b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g transform="scale(2.3)">${Art.icons.tag}</g></g>`, 590, 430, 1, 'fx');
      await until(res => {
        hint(600, 440); let drag = null, moved = 0, done = false;
        const wear = () => { if (done) return; done = true; offTap(d.el); unhint(); d.to(iseo.x, 590, .8, 450).then(res, quiet); };
        onTap(d.el, '드레스 입혀 주기', e => {
          unhint(); if (e.type === 'keydown') return wear();
          try { d.el.setPointerCapture(e.pointerId); } catch { /* 이미 뗀 손가락 */ }
          const [x, y] = point(e); drag = [x - d.x, y - d.y]; moved = 0;
        });
        d.el.addEventListener('pointermove', e => { if (!drag || paused || done) return; const [x, y] = point(e), nx = x - drag[0], ny = y - drag[1]; moved += Math.hypot(nx - d.x, ny - d.y); d.put(nx, ny); });
        const up = () => { if (!drag) return; drag = null; if (moved < 15 || Math.abs(d.x - iseo.x) < 190) wear(); else hint(d.x, d.y + 20); };
        d.el.addEventListener('pointerup', up); d.el.addEventListener('pointercancel', up);
      }, '드레스를 이서에게 입혀 줘!');
      d.el.remove(); iseo.cls('wear-lilac').cls('has-tag').mood('worry'); Sound.play('sparkle'); sparkle(iseo.x, 560, 14);
      await say('앗, 간질간질!');
      let n = 0;
      await until(res => {
        hint(iseo.x + 20, 560); let busy = false;
        onTap(iseo.el, '이서와 폴짝 춤추기', () => {
          if (busy) return; busy = true; unhint(); iseo.mood('joy'); Sound.play('boing'); sparkle(iseo.x, 450, 8);
          iseo.to([330, 470, 560, 400, 230][n], 700, 1, 650, 90).then(() => { busy = false; if (++n === 5) { offTap(iseo.el); res(); } }, quiet);
        });
      }, '나를 콕콕 눌러서 춤추자!');
      await say('간질간질해도 춤은 출 수 있네!');
    }
  },
  {
    id: 'puddle', bg: 'dress', title: '첨벙첨벙 물웅덩이', need: 'tag',
    story: '우와, 반짝반짝 물웅덩이다!', worry: '양말이 젖으면 싫어! 가지 마!',
    fix: 'towel', waitCloud: '축축해! 옷 갈아입어야 해!', waitIseo: '축축해도 이대로 기다려 보자!',
    real: '손등이나 양말에 물 한 방울을 묻히고, 마를 때까지 갈아입지 않고 놀아 보세요.',
    async play() {
      const items = [[400, 735], [560, 690], [710, 735], [600, 610], [430, 625]].map(([x, y], i) => ({
        el: add('props', `<g><ellipse rx="74" ry="26" fill="#5cc8ea"/><ellipse cx="-16" cy="-6" rx="34" ry="8" fill="#c9f1fb"/></g>`, x, y), hx: x, hy: y, label: '물웅덩이로 폴짝',
        go() { Sound.play('boing'); },
        async after() {
          await iseo.to(x, y + 4, i > 2 ? .85 : 1, 750, 150);
          Sound.play('splash'); wobble(this.el); drops(x, y, '#5cc8ea', 14); iseo.cls('has-wet').mood('joy');
          if (i === 1) Mime.say('첨벙! 양말이 젖었어. 시원하다!');
        }
      }));
      await inOrder(items, '물웅덩이를 콕! 폴짝 뛸게!');
      await wait(500); await iseo.to(230, 700, 1, 700, 60);
      await say('첨벙첨벙, 정말 신나!');
    }
  },
  {
    id: 'door', bg: 'town', title: '똑똑, 친구네 문 열기',
    story: '똑똑! 문 뒤에 누가 있을까?', worry: '다른 사람이 만진 손잡이야! 만지지 마!',
    fix: 'soap', waitCloud: '손잡이 만졌잖아! 손 닦아!', waitIseo: '닦지 말고 친구랑 놀자!',
    real: '엘리베이터 버튼이나 문손잡이를 직접 눌러 보고, 바로 닦지 않고 다섯까지 같이 세어 보세요.',
    async play() {
      const D = [[455, 455, '#ff9d7a', 'bunny'], [660, 455, '#8be0cf', 'cat'], [455, 690, '#b18cf0', 'bear'], [660, 690, '#ffb3c8', 'chick']];
      const items = D.map(([x, y, c, k], i) => {
        const inside = add('props', `<path d="M-68 0 V-118 a68 68 0 0 1 136 0 V0Z" fill="#6d5aa8"/>${Art.pal(k)}`, x, y);
        const el = add('props', `<g><path d="M-68 0 V-118 a68 68 0 0 1 136 0 V0Z" fill="${c}" stroke="#fff" stroke-width="7"/><path d="M0 -150 c-9 -16 -32 -9 -25 9 c4 11 16 18 25 25 c9 -7 21 -14 25 -25 c7 -18 -16 -25 -25 -9Z" fill="#fff" opacity=".75"/><circle cx="40" cy="-60" r="19" fill="#ffd34f" stroke="#c98a1b" stroke-width="4"/></g>`, x, y);
        return {
          el, hx: x + 42, hy: y - 58, label: '문손잡이 잡기',
          go() { Sound.play('door'); iseo.mood('happy'); },
          async after() {
            await tween(700, e => el.setAttribute('transform', `translate(${x - 68 * e} ${y}) scale(${1 - .88 * e} 1)`));
            Sound.play('giggle'); inside.querySelector('.pal').classList.add('dance'); sparkle(x, y - 110, 8);
            await say(['토끼 솜이다! 안녕!', '고양이 친구도 있네!', '곰돌이도 안녕!', '삐약! 병아리야, 반가워!'][i]);
          }
        };
      });
      await inOrder(items, '동그란 손잡이를 콕 잡아 줘!');
    }
  },
  {
    id: 'wash', bg: 'town', title: '바깥 화장실, 한 번이면 충분해', need: 'door',
    story: '쉬 마려워! 바깥 화장실에 가 보자.', worry: '우리 집 화장실이 아니야! 무서워!',
    fix: 'soap', waitCloud: '또 씻어! 백 번 씻어야 해!', waitIseo: '한 번 씻었으니 충분해!',
    real: '바깥 화장실에 다녀온 뒤 비누로 한 번만 씻고 나와요. 더 씻고 싶어 하면 “한 번이면 충분해” 하고 함께 밖으로 나가세요.',
    async play() {
      const door = add('props', `<g><path d="M-80 0 V-200 a80 80 0 0 1 160 0 V0Z" fill="#8be0cf" stroke="#fff" stroke-width="8"/><g transform="translate(0 -170) scale(.85)"><circle cy="-32" r="17" fill="#fff"/><path d="M0 -14 L30 40 H-30Z" fill="#fff" stroke="#fff" stroke-width="6" stroke-linejoin="round"/></g><circle cx="48" cy="-80" r="18" fill="#ffd34f" stroke="#c98a1b" stroke-width="4"/></g>`, 575, 690);
      await inOrder([{ el: door, hx: 623, hy: 610, label: '화장실 문 열기', go() { Sound.play('door'); }, after: () => wait(500) }], '화장실 문손잡이를 잡아 줘!');
      door.remove(); $('bg').innerHTML = Art.bg('room');
      const toilet = add('props', `<g><rect x="-58" y="-190" width="116" height="90" rx="16" fill="#fff" stroke="#c5b5dc" stroke-width="5"/><path d="M-66 -92 Q-70 -14 -28 -8 V6 H28 V-8 Q70 -14 66 -92Z" fill="#fff" stroke="#c5b5dc" stroke-width="5"/><ellipse cy="-94" rx="74" ry="19" fill="#ffc4d4" stroke="#fff" stroke-width="4"/><rect x="-24" y="-172" width="48" height="26" rx="13" fill="#5cc8ea" stroke="#fff" stroke-width="4"/></g>`, 470, 690);
      const sink = add('props', `<g><path d="M-80 -112 H80 Q74 -44 26 -40 V4 H-26 V-40 Q-74 -44 -80 -112Z" fill="#fff" stroke="#c5b5dc" stroke-width="5"/><path d="M0 -114 V-160 q0 -20 24 -20 q20 0 20 20 v8" fill="none" stroke="#a9b8d6" stroke-width="15" stroke-linecap="round"/><circle cx="-34" cy="-126" r="15" fill="#ff9db4" stroke="#fff" stroke-width="4"/></g>`, 680, 690);
      await wait(400);
      await inOrder([{
        el: toilet, hx: 480, hy: 535, label: '변기 물 내리기', go() { Sound.play('flush'); wobble(toilet); drops(470, 600, '#5cc8ea', 8); iseo.mood('worry'); },
        async after() { await wait(1600); await say('쏴아! 금방 끝났네!'); iseo.mood('happy'); }
      }], '파란 버튼을 콕! 물을 내리자.');
      await inOrder([{
        el: sink, hx: 690, hy: 560, label: '비누로 손 한 번 씻기', go() { Sound.play('water'); },
        async after() {
          Mime.say('뽀글뽀글, 비누로 손을 한 번 씻자.');
          for (let i = 0; i < 12; i++) {
            const b = add('fx', `<circle r="${10 + Math.random() * 14}" fill="#fff" opacity=".85" stroke="#8fd9ef" stroke-width="3"/>`, 680, 560), dx = (Math.random() - .5) * 200;
            tween(1600, (e, k) => b.setAttribute('transform', `translate(${680 + dx * k} ${560 - 230 * k}) scale(${1 - k * .4})`)).then(() => b.remove(), quiet);
            if (i % 5 === 4) Sound.play('water');
            await wait(330);
          }
          Sound.play('chime'); await say('깨끗해졌다! 한 번이면 충분해.');
        }
      }], '세면대를 콕! 손은 딱 한 번!');
      toilet.remove(); sink.remove(); $('bg').innerHTML = Art.bg('town');
      const pal = new Actor(Art.pal('bunny'), 660, 700, 1.3, 'props');
      await cloudA.to(560, 230, 1, 500);
      await say('잠깐! 또 씻어! 또 씻어!', 'cloud');
      await inOrder([{ el: pal.el, hx: 670, hy: 620, label: '친구에게 가기', go() { Sound.play('giggle'); pal.cls('dance'); sparkle(660, 600, 10); iseo.mood('joy'); } }], '한 번이면 돼! 토끼를 눌러서 놀러 가자!');
      await wait(700);
    }
  },
  {
    id: 'blocks', bg: 'room', title: '삐뚤빼뚤 블록 놀이',
    story: '블록을 와르르 무너뜨려 볼까?', worry: '안 돼! 똑바로 줄 맞춰야 해!',
    fix: 'neat', waitCloud: '삐뚤어졌어! 얼른 정리해!', waitIseo: '삐뚤빼뚤 그대로 두어 보자!',
    real: '장난감 하나를 일부러 삐뚤게 놓고, 저녁 먹을 때까지 그대로 두어 보세요.',
    async play() {
      const cols = ['#ff7fa8', '#5cc8ea', '#ffcf4d', '#8fdc9d', '#b18cf0', '#ff9d7a'];
      const from = [[480, 650], [570, 650], [660, 650], [525, 560], [615, 560], [570, 470]];
      const land = [[395, 690, -14], [520, 690, 22], [735, 690, 38], [455, 600, 66], [650, 640, -28], [575, 590, 17]];
      const items = from.map(([x, y], i) => {
        const el = add('props', `<g><rect x="-42" y="-42" width="84" height="84" rx="14" fill="${cols[i]}" stroke="#fff" stroke-width="6"/><path d="${Art.starPath(20)}" fill="#fff" opacity=".85"/></g>`, x, y);
        const [a, b, r] = land[i];
        return {
          el, hx: x, hy: y, label: '블록 무너뜨리기',
          go() { Sound.play('tumble'); iseo.mood(i > 2 ? 'worry' : 'joy'); },
          after: () => tween(750, (e, k) => el.setAttribute('transform', `translate(${x + (a - x) * k} ${y + (b - y) * k - Math.sin(k * Math.PI) * 110}) rotate(${(r + 360) * k})`))
        };
      }).reverse();
      await inOrder(items, '꼭대기 블록부터 콕콕!');
      await say('와르르! 삐뚤빼뚤 블록 마을이 됐어.');
    }
  },
  {
    id: 'change', bg: 'room', title: '깜짝! 바뀐 계획', need: 'blocks',
    story: '선물이 왔어! 뭐가 나올까?', worry: '다르면 싫어! 원래대로 해야 해!',
    fix: 'cup', waitCloud: '원래 계획이 아니잖아! 다시 해!', waitIseo: '달라도 괜찮아. 꽃을 기다려 보자!',
    real: '하루에 한 번 작은 “깜짝 바꾸기”를 해 보세요. 다른 컵으로 마시기, 다른 길로 가기처럼 아주 작은 것부터.',
    async play() {
      const cup = c => `<g><path d="M19 -14 q24 0 18 18 q-4 12 -21 12" fill="none" stroke="${c}" stroke-width="8"/><path d="M-26 -26 H20 L14 28 H-20Z" fill="${c}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></g>`;
      const sun = `<g><path d="${Art.starPath(40, 10, .72)}" fill="#ffcf4d"/><circle r="22" fill="#ffe59a"/></g>`;
      const umb = `<g><path d="M-38 4 a38 38 0 0 1 76 0 q-13 -12 -25 0 q-13 -12 -26 0 q-12 -12 -25 0Z" fill="#b18cf0"/><path d="M0 0 V28 q0 10 12 8" stroke="#8b6aa8" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
      const cake = `<g><path d="M-32 30 V-2 H32 V30Z" fill="#ffd9e6"/><path d="M-32 0 q8 14 16 2 q8 14 16 0 q8 14 16 0 q8 12 16 -2 v-10 H-32Z" fill="#ff7fa8"/><circle cy="-18" r="10" fill="#e0405f"/></g>`;
      const ban = `<path d="M-32 -12 C-20 34 24 34 36 -18 C40 -26 30 -32 26 -22 C16 6 -10 6 -22 -16 C-28 -24 -36 -20 -32 -12Z" fill="#ffd84f" stroke="#e8a92f" stroke-width="3"/>`;
      const T = [[cup('#ff7fa8'), cup('#5cc8ea'), '분홍 컵일까?', '어? 파란 컵! 파란 컵도 좋아!'],
        [sun, umb, '햇님이 나올까?', '앗, 비다! 우산 놀이 하자!'],
        [cake, ban, '케이크일까?', '바나나다! 냠냠!']];
      for (const [want, got, a, b] of T) {
        iseo.mood('happy');
        const bub = add('fx', `<g class="bloom"><circle cx="-62" cy="78" r="9" fill="#fffaf3"/><circle cx="-46" cy="58" r="14" fill="#fffaf3"/>${card(want)}</g>`, 400, 290);
        await say(a);
        const box = add('props', `<g class="bloom"><g transform="scale(2.3)">${Art.icons.change}</g></g>`, 580, 600);
        await inOrder([{ el: box, hx: 590, hy: 600, label: '선물 상자 열기', go() { Sound.play('pop'); } }], '상자를 콕 열어 봐!');
        box.remove(); bub.remove(); iseo.mood('worry');
        const g = add('props', `<g class="bloom">${card(`<g transform="scale(1.5)">${got}</g>`, 170, 170)}</g>`, 580, 590);
        Sound.play('boing'); await wait(800); iseo.mood('joy'); sparkle(580, 580, 10); await say(b); g.remove();
      }
      await say('생각이랑 달라도 재미있었어!');
    }
  }
];

/* 들어오자마자 누를 거리: 커다란 그림을 세 번 톡톡. 이야기는 누르는 동안 들려줌 */
const TEASE = { paint: ['squish', '#5cc8ea'], mud: ['squish', '#8a5a44'], tag: ['boing', '#b18cf0'], puddle: ['splash', '#5cc8ea'], door: ['door', '#ffd34f'], wash: ['water', '#5cc8ea'], blocks: ['tumble', '#ffcf4d'], change: ['pop', '#8be0cf'] };
async function tease(m) {
  const [snd, col] = TEASE[m.id], big = new Actor(`<g class="bloom"><circle r="62" fill="#fffaf3" stroke="#fff" stroke-width="5"/>${Art.icons[m.id]}</g>`, 570, 470, 2, 'props');
  let n = 0;
  await until(res => {
    hint(600, 510);
    onTap(big.el, '톡톡 누르기', () => {
      if (n === 3) return;
      unhint(); n++; Sound.play(snd); Sound.tap(n * 2); drops(570, 460, col, 14); sparkle(570, 460, 8); wobble(big.el); iseo.mood('joy');
      big.to(570, 470, 2 + n * .22, 180).then(() => { if (n === 3) res(); }, quiet);
    });
  }, m.story);
  offTap(big.el); sparkle(570, 460, 20); Sound.play('sparkle');
  await big.to(570, 470, .05, 260); big.el.remove();
}

/* 걱정이 찾아오는 장면: 움츠리는 몸짓과 생각 풍선으로 보여 줌 */
async function worry(m) {
  iseo.mood('wow'); await iseo.to(300, 700, 1, 550, 50); await wait(250);
  cloudA = new Actor(Art.cloud(), 300, 560, .1); cloudA.cls('shiver'); iseo.mood('worry'); Sound.play('grow');
  iseo.to(195, 700, .96, 500).catch(quiet); await cloudA.to(560, 220, 1.05, 800, 60);
  Sound.play('pop'); const b = think(620, 445, `${m.id === 'paint' ? Art.palm('#ff9db4', 1.15) : `<g transform="scale(1.35)">${Art.icons[m.id]}</g>`}${Art.scrib}`, 1.35);
  iseo.cls('act-shy'); await say(m.worry, 'cloud');
  Sound.play('unsure'); await wait(1300);
  iseo.cls('act-shy', false); b.remove(); iseo.to(230, 700, 1, 400).catch(quiet);
}

/* 마음 온도계: 글자 대신 구름 크기 세 개. 정답은 없음 */
async function feeling(q) {
  const layer = add('fx', '<g><rect x="-1600" y="-1200" width="4000" height="3200" fill="#fff3dc" opacity=".9"/></g>');
  const note = $('parentNote'); note.textContent = '부모님께: 지금 마음이 어느 구름만 한지 함께 골라 주세요. 정답은 없어요.'; note.hidden = false;
  let all, picked = false;
  /* 손가락이 세 구름을 차례로 가리킴. 하나를 권하지 않음 */
  (async () => { await wait(700); for (let i = 0; !picked; i++) { hint([150, 390, 665][i % 3], 440); await wait(1100); } })().catch(quiet);
  const v = await until(res => {
    all = [[140, .38, '작은 콩닥구름'], [380, .75, '중간 콩닥구름'], [655, 1.1, '커다란 콩닥구름']].map(([x, s, l], i) => {
      const g = add('fx', `<g><circle r="${[95, 118, 142][i]}" fill="#fff"/><g transform="translate(0 ${6 * s}) scale(${s * .95})">${Art.cloud()}</g></g>`, x, 400);
      if (i !== 1) g.querySelector('.cloud').classList.add(i ? 'shiver' : 'calm');
      onTap(g, l, () => { picked = true; unhint(); note.hidden = true; all.forEach(o => { offTap(o); if (o !== g) o.remove(); }); Sound.play('pop'); wobble(g); res(i + 1); });
      return g;
    });
  }, q);
  await say(['조그맣구나! 고마워.', '조금 크구나! 고마워.', '아주 크구나. 그래도 괜찮아!'][v - 1]);
  all.forEach(o => o.remove()); layer.remove();
  return v;
}

/* 바로 닦거나 고치지 않고 기다리기: 꽃 다섯 송이가 저절로 핌. 구름은 커졌다가 천천히 작아짐 */
async function waitPhase(m) {
  iseo.mood('worry'); cloudA.cls('calm', false).cls('shiver');
  cloudA.to(560, 230, 1.15, 600).catch(quiet); Sound.play('grow');
  const pad = add('fx', '<g><rect x="-1600" y="-1200" width="4000" height="3200" fill="#fff" fill-opacity="0"/></g>');
  const toys = [Art.flower('#ff9db4', 1.1), '<path transform="scale(2.6)" d="M0 9 C-16 -2 -8 -13 0 -5 C8 -13 16 -2 0 9Z" fill="#ff5f9b"/>', `<path d="${Art.starPath(28)}" fill="#ffd34f"/>`, Art.flower('#b18cf0', 1.1)];
  let taps = 0;
  pad.addEventListener('pointerdown', e => {
    if (paused) return;
    const [x, y] = point(e), g = add('fx', `<g class="bloom">${toys[taps % 4]}</g>`, x, y);
    g.classList.add('nohit'); Sound.tap(taps++); sparkle(x, y, 4);
    tween(1500, (e, k) => g.setAttribute('transform', `translate(${x + Math.sin(k * 7) * 18} ${y - 150 * k}) scale(${k < .7 ? 1 : (1 - k) / .3})`)).then(() => g.remove(), quiet);
  });
  /* 구름이 닦을 것·되돌릴 것을 내밂 → 이서가 도리도리 → 내려놓기 */
  const fix = new Actor(`<g class="bloom">${Art.fixes[m.fix]}</g>`, 560, 330, 1.3, 'fx'); fix.el.classList.add('nohit');
  fix.to(410, 520, 1.5, 1200).catch(quiet); await say(m.waitCloud, 'cloud');
  await act(iseo, 'act-shy', 900); iseo.mood('happy');
  await act(iseo, 'act-no', 1300, 'rattle');
  Sound.play('down'); await fix.to(715, 745, .75, 900, 60); fix.el.style.opacity = .55; cloudA.cls('shiver', false);
  Mime.say(m.waitIseo); hint(400, 420); wait(2600).then(unhint, quiet);
  const sizes = [1.2, 1.05, .9, .75, .6];
  for (let i = 0; i < 5; i++) {
    Sound.play('in'); iseo.to(230, 700, 1.06, 1600).catch(quiet); await cloudA.to(560, 230, sizes[i] + .06, 1700);
    Sound.play('out'); iseo.to(230, 700, 1, 1600).catch(quiet); await cloudA.to(560, 230, sizes[i], 1700);
    add('fx', `<g class="bloom"><path d="M0 0 V-62" stroke="#5aa884" stroke-width="8" stroke-linecap="round"/><path d="M0 -20 q22 -18 28 0 q-14 10 -28 0Z" fill="#5aa884"/><g transform="translate(0 -72)">${Art.flower(['#ff7fa8', '#ffcf4d', '#b18cf0', '#5cc8ea', '#ff9d7a'][i], 1.15)}</g></g>`, 370 + i * 90, 785).classList.add('nohit');
    Sound.play('chime');
  }
  pad.remove(); cloudA.cls('calm'); iseo.mood('joy').cls('dance');
  await say('꽃이 다 폈어! 우리가 기다렸어!');
  iseo.cls('dance', false).mood('happy');
}

async function reward(m) {
  const look = ['has-paint', 'has-mud', 'has-tag', 'has-wet', 'wear-lilac'].filter(c => iseo.top.classList.contains(c));
  clearStage();
  const idx = MISSIONS.indexOf(m), lit = MISSIONS.map(x => x !== m && !!Store.d.done[x.id]);
  Store.d.done[m.id] = (Store.d.done[m.id] || 0) + 1; Store.save();
  $('bg').innerHTML = Art.bg('night');
  add('props', Art.castle(lit), 520, 650, 1.65);
  iseo = new Actor(Art.iseo(), 175, 730, .95); iseo.mood('joy').cls('dance'); look.forEach(c => iseo.cls(c)); // 묻은 그대로 축하받음
  cloudA = new Actor(Art.cloud(), 680, 725, .42); cloudA.cls('calm');
  Sound.play('fanfare');
  const st = new Actor(`<path d="${Art.starPath(46)}" fill="#ffd34f" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>`, 230, 430, .3, 'fx');
  await st.to(260, 260, 1.5, 900); sparkle(260, 260, 18);
  const wx = 520 + Art.windows[idx][0] * 1.65, wy = 650 + Art.windows[idx][1] * 1.65;
  await st.to(wx, wy, .3, 1200, 90);
  st.el.remove(); document.querySelector(`.win[data-i="${idx}"]`).classList.add('on');
  sparkle(wx, wy, 16); Sound.play('sparkle');
  await say('반짝! 용기로 성에 불을 켰어!');
  await gift();
}

/* 해 본 것만으로 받는 스티커. 아직 없는 것부터 나옴 */
async function gift() {
  const have = Store.d.stickers, left = Art.stickers.map((_, i) => i).filter(i => !have.includes(i));
  const id = left.length ? left[0] : Math.floor(Math.random() * 12);
  if (left.length) { Store.d.stickers = [...have, id]; Store.save(); }
  const veil = add('fx', '<g><rect x="-1600" y="-1200" width="4000" height="3200" fill="#54438a" opacity=".55"/></g>');
  const box = new Actor(`<g><g transform="scale(2.6)">${Art.icons.change}</g></g>`, 400, -200, 1, 'fx');
  Sound.play('down'); await box.to(400, 430, 1, 800); Sound.play('boing'); wobble(box.el); await wait(400);
  await until(res => {
    let n = 0; hint(415, 440);
    onTap(box.el, '선물 상자 열기', () => {
      if (n === 3) return;
      unhint(); Sound.play(n < 2 ? 'rattle' : 'pop'); Sound.tap(n * 2 + 1); wobble(box.el); sparkle(400, 400, 8 + n * 5);
      box.to(400, 430, 1 + ++n * .14, 200).then(() => { if (n === 3) res(); }, quiet);
    });
  }, '선물 상자를 톡톡!');
  box.el.remove(); Sound.play('fanfare'); sparkle(400, 420, 26);
  const st = new Actor(`<g class="spin"><circle r="66" fill="#fff"/><circle r="58" fill="#fff3dc"/>${Art.stickers[id]}</g>`, 400, 430, .3, 'fx');
  await st.to(400, 400, 2.6, 900); await wait(1500);
  Sound.play('up'); await st.to(60, 40, .3, 700, 60); st.el.remove(); veil.remove();
}
/* 스티커 책: 모은 그림을 누르면 춤추고 소리가 남 */
async function book() {
  skippable = false;
  $('btnHome').hidden = false; $('btnRest').hidden = $('btnParent').hidden = $('btnBook').hidden = true;
  $('bg').innerHTML = Art.bg('room');
  add('props', '<g><rect x="30" y="70" width="740" height="600" rx="44" fill="#fffaf3" stroke="#fff" stroke-width="10"/></g>');
  Art.stickers.forEach((s, i) => {
    const got = Store.d.stickers.includes(i), x = 130 + (i % 4) * 180, y = 180 + (i / 4 | 0) * 190;
    const g = add('actors', got ? `<g><circle r="76" fill="#ffe6f1"/><g transform="scale(1.35)">${s}</g></g>` : '<g><circle r="70" fill="#f1e9f7" stroke="#d9cbe8" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round"/></g>', x, y);
    onTap(g, got ? '스티커 ' + (i + 1) : '빈 자리', () => { wobble(g); Sound.tap(i % 8); if (got) { sparkle(x, y, 10); Sound.play(['giggle', 'up', 'sparkle', 'peek', 'yay', 'chime', 'bubble', 'heart', 'squish', 'boing', 'bubble', 'fanfare'][i]); } });
  });
  Sound.play('chime');
}

/* 진짜로 해 보기: 화면 속 연습을 생활로 옮기는 부모님 카드 */
async function realLife(m) {
  $('props').innerHTML = $('fx').innerHTML = ''; $('bg').innerHTML = Art.bg(m.bg); cloudA.el.remove();
  iseo.cls('dance', false).mood('happy');
  add('props', `<g class="bloom">${card(`<g transform="scale(2.4)">${Art.icons[m.id]}</g>`, 250, 250)}</g>`, 540, 400);
  const note = $('parentNote'); note.textContent = '부모님께: ' + m.real; note.hidden = false;
  const btn = (x, c, d) => add('fx', `<g><circle r="62" fill="${c}" stroke="#fff" stroke-width="8"/>${d}</g>`, x, 625);
  const did = await until(res => {
    onTap(btn(450, '#ff7fa8', '<path d="M0 32 C-54 -6 -26 -44 0 -18 C26 -44 54 -6 0 32Z" fill="#fff"/>'), '진짜로 해 봤어요', () => res(true));
    onTap(btn(630, '#8b7cc8', '<path d="M12 -32 A34 34 0 1 0 32 16 A28 28 0 0 1 12 -32Z" fill="#ffe59a"/>'), '다음에 할래요', () => res(false));
  }, '엄마 아빠랑 진짜로 해 볼까? 했으면 하트, 나중에 하려면 달님!');
  $('fx').innerHTML = ''; note.hidden = true;
  if (did) {
    Store.d.real[m.id] = (Store.d.real[m.id] || 0) + 1; Store.save();
    iseo.mood('joy').cls('dance'); Sound.play('fanfare'); sparkle(540, 400, 20, ['#ff7fa8', '#ffb3c8', '#fff']);
    await say('진짜로 해 봤구나! 정말 용감해!');
  } else { Sound.play('chime'); await say('괜찮아. 준비되면 그때 해 보자!'); }
}

async function runMission(m) {
  $('btnHome').hidden = $('btnRest').hidden = false; $('btnParent').hidden = $('btnBook').hidden = true;
  $('bg').innerHTML = Art.bg(m.bg);
  iseo = new Actor(Art.iseo(), -160, 700); iseo.to(230, 700, 1, 600, 50).catch(quiet);
  let before = null;
  if (m.id === 'hello') await m.play();
  else {
    await tease(m);
    skippable = true; // 화면을 누르면 몸짓을 짧게 넘어감
    await worry(m);
    skippable = false;
    before = await feeling('네 콩닥구름은 얼마나 커?');
    cloudA.cls('shiver', false).to(690, 150, .5, 700).catch(quiet); iseo.mood('happy');
    await m.play();
    await waitPhase(m);
  }
  const after = await feeling('지금은 콩닥구름이 얼마나 커?');
  Store.d.log.push({ id: m.id, t: Date.now(), b: before, a: after }); Store.d.log = Store.d.log.slice(-200); Store.save();
  await say(after === 3 ? '구름이 커도 해 본 게 진짜 용기야!' : '해냈어! 정말 멋져!');
  await reward(m);
  if (m.real) await realLife(m);
  if (!Store.d.party && MISSIONS.every(x => Store.d.done[x.id])) { Store.d.party = true; Store.save(); scene(party); } else scene(map);
}
