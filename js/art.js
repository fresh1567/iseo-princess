/* 모든 그림은 이 파일에서 직접 그린 SVG입니다. 외부 캐릭터나 이미지를 쓰지 않습니다. */
const Art = (() => {
  const mirror = s => s + `<g transform="scale(-1 1)">${s}</g>`;

  /* 이서 공주: 발끝이 (0,0), 키 약 340 */
  function iseo() {
    const heart = (x, y, s, f) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 9 C-16 -2 -8 -13 0 -5 C8 -13 16 -2 0 9Z" fill="${f}"/>`;
    const gleam = (x, y, r, f = '#fff') => `<g transform="translate(${x} ${y})"><path class="twinkle" style="animation-delay:${-(Math.abs(x) % 4)}s" d="${starPath(r, 4, .3)}" fill="${f}"/></g>`;
    const wing = `<g class="wing">
      <path d="M-14 -134 C-58 -222 -176 -226 -174 -160 C-172 -114 -84 -104 -14 -122Z" fill="url(#gWing)" stroke="#fff" stroke-width="3.5"/>
      <path d="M-14 -116 C-74 -112 -144 -78 -120 -40 C-100 -14 -38 -58 -14 -104Z" fill="url(#gWing)" stroke="#fff" stroke-width="3.5"/>
      <path d="M-30 -134 C-72 -174 -118 -186 -150 -168 M-30 -126 C-70 -140 -110 -142 -140 -136 M-30 -110 C-64 -98 -90 -78 -102 -54" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85" stroke-linecap="round"/>
      ${heart(-128, -156, 1, '#ffc4e0')}${heart(-98, -60, .8, '#ffc4e0')}</g>`;
    /* 풍성한 웨이브 양갈래 */
    const tail = `<g class="tail"><path d="M-56 -292 C-104 -334 -172 -300 -163 -244 C-160 -216 -180 -200 -173 -172 C-168 -150 -142 -142 -128 -156 C-141 -160 -143 -174 -132 -183 C-108 -200 -97 -222 -95 -242 C-91 -256 -80 -259 -62 -256Z" fill="url(#gHair)"/>
      <path d="M-92 -296 C-134 -298 -146 -262 -141 -236 C-138 -212 -156 -200 -157 -178" fill="none" stroke="#ffd3c4" stroke-width="6" stroke-linecap="round" opacity=".75"/>
      <path d="M-84 -278 C-116 -274 -122 -244 -117 -222 C-115 -208 -124 -200 -134 -192" fill="none" stroke="#a65f6b" stroke-width="3.5" stroke-linecap="round" opacity=".45"/></g>`;
    const bow = `<g transform="translate(-71 -277) rotate(-26)"><path d="M-3 4 L-15 30 L-4 25 L2 33 L4 4Z" fill="#f2689a"/><path d="M0 0 C-8 -24 -36 -22 -32 0 C-36 20 -8 22 0 0 C8 -24 36 -22 32 0 C36 20 8 22 0 0Z" fill="#ff7fb0" stroke="#fff" stroke-width="2.5"/><path d="M-8 0 Q-18 -7 -25 -5 M8 0 Q18 -7 25 -5" stroke="#ffc4dc" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle r="8" fill="#ffe27a" stroke="#fff" stroke-width="2.5"/></g>`;
    const leg = `<path d="M-19 -62 V-20" stroke="#ffe3d6" stroke-width="17" stroke-linecap="round"/>
      <path d="M-19 -30 V-16" stroke="#fff" stroke-width="19" stroke-linecap="round"/><path d="M-30 -32 q5 6 10 0 q6 6 12 0" fill="none" stroke="#ffb3d1" stroke-width="4" stroke-linecap="round"/>
      <path d="M-42 -3 C-44 -21 -8 -23 -5 -3Z" fill="#ff7fb0"/>${heart(-23, -13, .7, '#fff')}`;
    const eye = `<g class="eye"><ellipse cx="-33" cy="-223" rx="17" ry="22" fill="#3b2050"/>
      <ellipse cx="-33" cy="-217" rx="14" ry="15.5" fill="url(#gIris)"/><ellipse cx="-33" cy="-222" rx="6.5" ry="8.5" fill="#3b2050"/>
      <circle cx="-39" cy="-232" r="7" fill="#fff"/><circle cx="-26" cy="-212" r="3.6" fill="#fff"/><path transform="translate(-39 -211)" d="${starPath(5, 4, .35)}" fill="#fff"/>
      <path d="M-52 -230 C-49 -249 -22 -253 -16 -234 M-51 -233 l-10 -4 M-48 -241 l-8 -8 M-41 -246 l-4 -9" fill="none" stroke="#3b2050" stroke-width="4" stroke-linecap="round"/></g>`;
    const eyeShut = `<path d="M-49 -219 Q-33 -240 -17 -219 M-49 -221 l-8 -3 M-45 -227 l-7 -6" fill="none" stroke="#3b2050" stroke-width="4.5" stroke-linecap="round"/>`;
    const skirt = `M-34 -116 C-66 -102 -98 -70 -103 -42 Q-88 -24 -70 -40 Q-52 -20 -35 -37 Q-17 -18 0 -36 Q17 -18 35 -37 Q52 -20 70 -40 Q88 -24 103 -42 C98 -70 66 -102 34 -116Z`;
    const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="11.5" fill="#ffe3d6"/>`;
    const sleeve = `<ellipse cx="-41" cy="-147" rx="19" ry="16" class="d2"/><path d="M-56 -137 q4 8 9 2 q5 8 11 1" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
    return `<g class="iseo mood-happy"><ellipse cx="0" cy="0" rx="68" ry="9" fill="#43264d" opacity=".16"/>
      <g class="is-body">
      ${mirror(wing)}${mirror(tail)}
      <path d="M-82 -240 C-100 -350 100 -350 82 -240 C90 -206 100 -184 88 -160 C80 -140 58 -142 52 -154 L-52 -154 C-58 -142 -80 -140 -88 -160 C-100 -184 -90 -206 -82 -240Z" fill="url(#gHair)"/>
      ${mirror(leg)}
      <g class="dress"><path d="${skirt}" fill="#fff" transform="translate(0 5) scale(1.03 1)"/><path d="${skirt}" class="d2"/>
      <path d="${skirt}" class="d3" transform="translate(0 -13) scale(.93 .89)"/><path d="${skirt}" class="d1" transform="translate(0 -33) scale(.76 .72)"/>
      <path d="M-70 -57 Q-52 -40 -34 -55 Q-17 -38 0 -54 Q17 -38 34 -55 Q52 -40 70 -57" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray=".5 8" stroke-linecap="round"/>
      <path d="M-31 -162 Q0 -150 31 -162 L36 -111 Q0 -100 -36 -111Z" class="d1"/>
      <path d="M-29 -160 Q0 -147 29 -160" stroke="#fff" stroke-width="7" stroke-dasharray=".5 8.5" stroke-linecap="round" fill="none"/>
      <path d="M-36 -114 Q0 -103 36 -114" stroke="#ffe27a" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M0 -108 C-6 -124 -28 -122 -24 -107 C-28 -93 -6 -93 0 -107 C6 -93 28 -93 24 -107 C28 -122 6 -124 0 -108Z" fill="#fff"/>${heart(0, -108, .95, '#ff5f9b')}
      ${heart(0, -134, 1.05, '#fff')}${gleam(-58, -76, 8)}${gleam(52, -80, 7)}${gleam(-14, -74, 6)}${gleam(24, -66, 7)}${gleam(-82, -48, 6)}${gleam(83, -50, 6)}</g>
      <g class="arm arm-l"><path d="M-37 -146 Q-60 -134 -70 -110" stroke="#ffe3d6" stroke-width="16" fill="none" stroke-linecap="round"/>${hand(-71, -108)}
        <path d="M-73 -124 l15 7" stroke="#ffe27a" stroke-width="5" stroke-linecap="round"/>${sleeve}
        <g class="ov paint"><circle cx="-74" cy="-106" r="8" fill="#5cc8ea"/><circle cx="-65" cy="-101" r="5" fill="#ffcf4d"/><circle cx="-66" cy="-120" r="4" fill="#ff7fa8"/></g>
        <g class="ov mud"><path d="M-84 -108 q4 -14 16 -12 q12 4 8 16 q-6 10 -16 7 q-10 -3 -8 -11Z" fill="#8a5a44"/></g></g>
      <g class="arm arm-r"><path d="M37 -146 Q60 -136 72 -122" stroke="#ffe3d6" stroke-width="16" fill="none" stroke-linecap="round"/>
        <path d="M66 -112 L116 -140" stroke="#fff" stroke-width="6" stroke-linecap="round"/>${hand(74, -118)}
        <g transform="scale(-1 1)">${sleeve}</g>
        <g transform="translate(126 -146)"><path d="M-4 12 q-6 16 -14 22 M4 12 q2 16 10 24" stroke="#ff9cc4" stroke-width="4" fill="none" stroke-linecap="round"/><path d="${starPath(27, 5, .56)}" fill="#ffd34f" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>${heart(0, 1, .95, '#ff5f9b')}</g>
        <g class="ov paint"><circle cx="76" cy="-116" r="7" fill="#8fdc9d"/><circle cx="69" cy="-124" r="5" fill="#c79bff"/></g>
        <g class="ov mud"><circle cx="74" cy="-117" r="10" fill="#8a5a44"/></g></g>
      <path d="M-77 -238 C-80 -306 80 -306 77 -238 C77 -194 45 -163 0 -163 C-45 -163 -77 -194 -77 -238Z" fill="#ffeadf"/>
      ${mirror('<ellipse cx="-56" cy="-195" rx="14" ry="9" fill="#ff8fb3" opacity=".55"/><path d="M-60 -193 l3 -5 M-53 -193 l3 -5" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".9"/>')}
      <g class="e-open">${mirror(eye)}</g><g class="e-shut">${mirror(eyeShut)}</g>
      <g class="brow-worry">${mirror('<path d="M-46 -254 Q-35 -260 -22 -267" stroke="#9a5a66" stroke-width="4" fill="none" stroke-linecap="round"/>')}</g>
      <path d="M-2 -203 q2 2 4 0" stroke="#e59a90" stroke-width="3" fill="none" stroke-linecap="round"/>
      <g class="m-happy"><path d="M-12 -194 Q0 -197 12 -194 Q10 -176 0 -176 Q-10 -176 -12 -194Z" fill="#cc3f74"/><ellipse cx="0" cy="-181" rx="6" ry="3.6" fill="#ff9fb6"/></g>
      <g class="m-wow"><ellipse cx="0" cy="-184" rx="8" ry="10" fill="#cc3f74"/><ellipse cx="0" cy="-179" rx="5" ry="4" fill="#ff9fb6"/></g>
      <g class="m-worry"><path d="M-10 -184 Q-5 -191 0 -185 Q5 -179 10 -186" stroke="#b03d68" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>
      <g class="ov paint"><circle cx="-60" cy="-190" r="7" fill="#5cc8ea"/><circle cx="56" cy="-188" r="5" fill="#ffcf4d"/></g>
      <g class="ov mud"><circle cx="54" cy="-190" r="7" fill="#8a5a44"/><circle cx="62" cy="-198" r="3.5" fill="#8a5a44"/></g>
      <path d="M-80 -214 C-100 -340 100 -340 80 -214 C79 -240 71 -258 56 -270 C50 -258 40 -252 30 -250 C33 -260 32 -268 29 -275 C16 -256 -4 -249 -24 -249 C-18 -257 -16 -264 -16 -271 C-28 -256 -44 -250 -56 -250 C-70 -244 -77 -232 -80 -214Z" fill="url(#gHair)"/>
      <path d="M-56 -280 Q-32 -304 4 -305 M22 -302 Q38 -298 50 -288" fill="none" stroke="#ffd3c4" stroke-width="7" stroke-linecap="round" opacity=".8"/>
      ${mirror(bow)}
      <path d="M-40 -296 L-47 -326 L-27 -314 L-18 -340 L0 -318 L18 -340 L27 -314 L47 -326 L40 -296 Q0 -309 -40 -296Z" fill="#ffd34f" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/>
      ${heart(0, -331, 1.75, '#fff')}${heart(0, -331, 1.35, '#ff5f9b')}
      <circle cx="-47" cy="-329" r="5" fill="#fff"/><circle cx="47" cy="-329" r="5" fill="#fff"/><circle cx="-18" cy="-343" r="5.5" fill="#fff"/><circle cx="18" cy="-343" r="5.5" fill="#fff"/>
      <circle cx="-24" cy="-307" r="4.5" fill="#6fdcc8"/><circle cx="0" cy="-310" r="5" fill="#b18cf0"/><circle cx="24" cy="-307" r="4.5" fill="#6fdcc8"/>
      ${gleam(34, -340, 11, '#fff6c9')}${gleam(-150, -270, 9)}${gleam(152, -210, 9)}
      <g class="ov tag"><g class="tagw"><path d="M24 -164 l24 -10 l10 22 l-24 10Z" fill="#fff" stroke="#8b6aa8" stroke-width="3" stroke-linejoin="round"/><path d="M36 -160 l10 -4 M39 -152 l10 -4" stroke="#ff7fa8" stroke-width="3" stroke-linecap="round"/></g></g>
      <g class="ov wet" fill="#5cc8ea"><path d="M-34 -30 q-7 10 0 13 q7 -3 0 -13Z"/><path d="M30 -34 q-7 10 0 13 q7 -3 0 -13Z"/><path d="M-60 -52 q-7 10 0 13 q7 -3 0 -13Z"/><path d="M58 -56 q-7 10 0 13 q7 -3 0 -13Z"/></g>
      </g></g>`;
  }

  function starPath(r, n = 5, k = .5) {
    let d = '';
    for (let i = 0; i < n * 2; i++) {
      const a = Math.PI * i / n - Math.PI / 2, q = i % 2 ? r * k : r;
      d += (i ? 'L' : 'M') + (Math.cos(a) * q).toFixed(1) + ' ' + (Math.sin(a) * q).toFixed(1);
    }
    return d + 'Z';
  }

  /* 콩닥구름: 무섭지 않게, 물리칠 대상이 아니라 같이 다니는 마음 */
  const cloud = () => `<g class="cloud"><g class="cl-body">
    <path d="M-88 48 C-138 48 -140 -14 -96 -20 C-98 -72 -34 -88 -10 -56 C16 -92 82 -78 80 -28 C132 -28 136 48 86 48Z" fill="url(#gCloud)" stroke="#fff" stroke-width="5"/>
    <path d="M-88 -4 C-84 -36 -50 -52 -28 -40" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>
    ${mirror('<ellipse cx="-30" cy="-4" rx="9" ry="12" fill="#43264d"/><circle cx="-33" cy="-9" r="3.8" fill="#fff"/><ellipse cx="-52" cy="14" rx="11" ry="7" fill="#ff9db4" opacity=".6"/><path d="M-44 -23 Q-32 -30 -20 -34" stroke="#43264d" stroke-width="4" fill="none" stroke-linecap="round" class="cl-brow"/>')}
    <ellipse class="cl-mouth" cx="0" cy="17" rx="8" ry="9" fill="#7a3d72"/>
    <path class="cl-smile" d="M-10 13 Q0 24 10 13" fill="none" stroke="#7a3d72" stroke-width="4.5" stroke-linecap="round"/>
  </g></g>`;

  /* 친구들: 발끝이 (0,0), 키 약 130 */
  function pal(kind = 'bunny') {
    const c = { bunny: ['#fff', '#ffc4d4'], bear: ['#d9a57f', '#f6dcc5'], cat: ['#ffcf7d', '#fff0cf'], chick: ['#ffe066', '#fff3b8'] }[kind];
    const ears = {
      bunny: mirror(`<path d="M-26 -92 C-48 -160 -14 -168 -8 -98Z" fill="${c[0]}" stroke="#e7cfe4" stroke-width="3"/><path d="M-22 -100 C-32 -146 -18 -148 -14 -104Z" fill="${c[1]}"/>`),
      bear: mirror(`<circle cx="-32" cy="-102" r="15" fill="${c[0]}"/><circle cx="-32" cy="-102" r="8" fill="${c[1]}"/>`),
      cat: mirror(`<path d="M-43 -80 L-40 -120 L-10 -102Z" fill="${c[0]}" stroke="${c[0]}" stroke-width="6" stroke-linejoin="round"/><path d="M-36 -92 L-35 -110 L-20 -100Z" fill="#ff9db4"/>`),
      chick: `<path d="M0 -106 Q-12 -128 4 -132 Q0 -120 12 -124 Q10 -110 0 -106Z" fill="#ff9d5c"/>`
    }[kind];
    return `<g class="pal"><ellipse cx="0" cy="0" rx="34" ry="6" fill="#43264d" opacity=".15"/><g class="pal-body">${ears}
      <ellipse cx="0" cy="-26" rx="32" ry="28" fill="${c[0]}" stroke="#e7cfe4" stroke-width="2"/><ellipse cx="0" cy="-21" rx="18" ry="18" fill="${c[1]}"/>
      ${mirror(`<ellipse cx="-17" cy="-3" rx="13" ry="7" fill="${kind === 'chick' ? '#ff9d5c' : c[0]}" stroke="#e7cfe4" stroke-width="2"/>`)}
      <ellipse cx="0" cy="-74" rx="46" ry="38" fill="${c[0]}" stroke="#e7cfe4" stroke-width="2"/>
      ${mirror('<circle cx="-18" cy="-75" r="6" fill="#43264d"/><circle cx="-20" cy="-77" r="2.2" fill="#fff"/><ellipse cx="-31" cy="-63" rx="8" ry="5" fill="#ff9db4" opacity=".7"/>')}
      ${kind === 'chick' ? '<path d="M-8 -66 L8 -66 L0 -56Z" fill="#ff9d5c" stroke="#ff9d5c" stroke-width="3" stroke-linejoin="round"/>'
      : '<path d="M-4 -67 h8 l-4 4Z" fill="#c13f6c" stroke="#c13f6c" stroke-width="2" stroke-linejoin="round"/><path d="M-8 -60 Q-4 -55 0 -60 Q4 -55 8 -60" fill="none" stroke="#7a3d72" stroke-width="2.5" stroke-linecap="round"/>'}
      ${kind === 'bunny' ? '<g transform="translate(22 -104) rotate(18) scale(.55)"><path d="M0 0 C-8 -18 -28 -16 -26 0 C-28 16 -8 18 0 0 C8 -18 28 -16 26 0 C28 16 8 18 0 0Z" fill="#ff7fa8"/><circle r="6" fill="#ffe59a"/></g>' : ''}
    </g></g>`;
  }

  const flower = (color = '#ff9db4', s = 1) => {
    let p = '';
    for (let i = 0; i < 5; i++) p += `<ellipse cx="0" cy="-17" rx="11" ry="15" transform="rotate(${i * 72})" fill="${color}"/>`;
    return `<g transform="scale(${s})">${p}<circle r="9" fill="#ffe59a"/></g>`;
  };

  /* 배경: 정사각형 놀이판 바깥(가로·세로 화면)까지 이어서 그림 */
  const themes = {
    garden: ['#ffd9d2', '#fff3dc', '#a8dfbf', '#82caa4'],
    dress: ['#d9c6ff', '#ffe6f1', '#f7bcd2', '#eb9dbd'],
    town: ['#ffd6a8', '#fff2d2', '#b9d9a4', '#98c388'],
    room: ['#c5e4f7', '#eaf6ff', '#f3cfa6', '#e2b684'],
    night: ['#5a3a86', '#f3a6c0', '#6d5aa8', '#54438a']
  };
  function bg(name) {
    const [a, b, g1, g2] = themes[name], night = name === 'night', room = name === 'room';
    let s = `<defs><linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/></linearGradient></defs>
      <rect x="-1600" y="-1200" width="4000" height="3200" fill="url(#gSky)"/>`;
    const rnd = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647)(7 + name.length * 91);
    if (room) {
      for (let x = -1500; x < 2300; x += 120) s += `<rect x="${x}" y="-1200" width="50" height="1840" fill="#fff" opacity=".28"/>`;
      s += `<rect x="-1600" y="622" width="4000" height="24" fill="#fff"/><rect x="-1600" y="646" width="4000" height="1500" fill="${g1}"/>`;
      for (let y = 700; y < 2000; y += 70) s += `<path d="M-1600 ${y} H2400" stroke="${g2}" stroke-width="4" opacity=".55"/>`;
      s += `<ellipse cx="400" cy="735" rx="430" ry="70" fill="#ffc4d4"/><ellipse cx="400" cy="735" rx="380" ry="54" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="2 18" stroke-linecap="round"/>`;
      return s;
    }
    for (let i = 0; i < 46; i++) {
      const x = -900 + rnd() * 2600, y = -700 + rnd() * 1150, r = 3 + rnd() * 7;
      s += `<g transform="translate(${x | 0} ${y | 0})"><path class="twinkle" style="animation-delay:${(-rnd() * 4).toFixed(1)}s" d="${starPath(r * (night ? 1.4 : 1), 4, .34)}" fill="${night ? '#ffe9a8' : '#fff'}"/></g>`;
    }
    if (!night) for (const [x, y, k] of [[-420, 120, 1.2], [90, 70, .7], [1080, 170, 1.3], [420, -240, 1]])
      s += `<path transform="translate(${x} ${y}) scale(${k})" d="M-88 48 C-138 48 -140 -14 -96 -20 C-98 -72 -34 -88 -10 -56 C16 -92 82 -78 80 -28 C132 -28 136 48 86 48Z" fill="#fff" opacity=".6"/>`;
    s += `<ellipse cx="60" cy="820" rx="760" ry="240" fill="${g1}" opacity=".75"/><ellipse cx="1050" cy="830" rx="780" ry="270" fill="${g1}" opacity=".75"/><ellipse cx="-900" cy="830" rx="700" ry="250" fill="${g1}" opacity=".75"/>
      <path d="M-1600 670 Q-600 600 400 652 T2400 660 V2200 H-1600Z" fill="${g2}"/>`;
    const cols = night ? ['#cdb8ff', '#ff9db4'] : ['#fff', '#ffe59a', '#ffb3c8', '#cdb8ff'];
    for (let i = 0; i < 44; i++) {
      const x = -900 + rnd() * 2600, y = 730 + rnd() * 480;
      s += `<g transform="translate(${x | 0} ${y | 0})">${flower(cols[i % cols.length], .35 + rnd() * .3)}</g>`;
    }
    return s;
  }

  /* 성: 창문 9개가 미션 하나마다 켜짐. 바닥 중심이 (0,0) */
  const windows = [[0, -34], [-92, -52], [92, -52], [-46, -86], [46, -86], [-92, -112], [92, -112], [0, -128], [0, -186]];
  function castle(lit) {
    const tower = (x, w, h, c) => `<rect x="${x - w / 2}" y="${-h}" width="${w}" height="${h}" rx="8" fill="${c}"/><path d="M${x - w / 2 - 9} ${-h + 4} Q${x - 6} ${-h - 34} ${x} ${-h - w * 1.1} Q${x + 6} ${-h - 34} ${x + w / 2 + 9} ${-h + 4}Z" fill="#ff7fa8"/><path d="M${x} ${-h - w * 1.1} v-24 l22 8 l-22 9" fill="#ffd34f" stroke="#ffd34f" stroke-width="3" stroke-linejoin="round"/>`;
    return `<g class="castle">${tower(0, 74, 216, '#ffe6ef')}<rect x="-72" y="-112" width="144" height="112" fill="#fff3f7"/><path d="M-72 -110 v-16 h20 v14 h20 v-14 h20 v14 h24 v-14 h20 v14 h20 v-14 h20 v16Z" fill="#fff3f7"/>${tower(-92, 62, 142, '#ffe6ef')}${tower(92, 62, 142, '#ffe6ef')}
      ${windows.map(([x, y], i) => `<path class="win${i < lit.length && lit[i] ? ' on' : ''}" data-i="${i}" d="M${x - 11} ${y + 15} v-19 a11 11 0 0 1 22 0 v19Z"/>`).join('')}</g>`;
  }

  /* 미션 그림 기호: 중심 (0,0), 약 80×80 */
  const icons = {
    hello: `<g transform="scale(.33) translate(0 8)">${cloud()}</g>`,
    paint: `<g><path d="M-22 30 C-34 8 -36 -6 -28 -6 C-22 -6 -20 4 -16 8 L-18 -26 C-18 -36 -8 -36 -7 -26 L-5 -4 L-2 -32 C-1 -41 9 -40 9 -31 L8 -3 L14 -26 C17 -35 26 -31 24 -22 L18 14 C16 28 8 36 -4 36 C-12 36 -18 35 -22 30Z" fill="#ffe0cf" stroke="#e2a78e" stroke-width="3"/><circle cx="-12" cy="-26" r="7" fill="#5cc8ea"/><circle cx="4" cy="-31" r="7" fill="#ff7fa8"/><circle cx="20" cy="-23" r="7" fill="#ffcf4d"/><path d="M-12 14 q8 -14 18 -3 q6 14 -8 16 q-14 0 -10 -13Z" fill="#8fdc9d"/></g>`,
    mud: `<g><path d="M-26 4 L-19 34 H19 L26 4Z" fill="#ff9db4"/><path d="M-14 8 l3 24 M0 8 v24 M14 8 l-3 24" stroke="#fff" stroke-width="3"/><path d="M-32 6 C-38 -12 -18 -18 -14 -18 C-14 -34 14 -34 14 -18 C24 -18 38 -10 32 6Z" fill="#8a5a44"/><path d="M-16 -8 q8 -8 16 -4" stroke="#b98a70" stroke-width="4" fill="none" stroke-linecap="round"/><path transform="translate(0 -32)" d="${starPath(9)}" fill="#ffd34f"/></g>`,
    tag: `<g><path d="M-14 -30 Q0 -22 14 -30 L17 -4 C28 6 34 20 34 32 Q17 40 0 32 Q-17 40 -34 32 C-34 20 -28 6 -17 -4Z" fill="#b18cf0"/><path d="M-17 -4 Q0 3 17 -4" stroke="#ffe59a" stroke-width="5" fill="none"/><path d="M12 -34 l17 -7 l7 16 l-17 7Z" fill="#fff" stroke="#8b6aa8" stroke-width="3" stroke-linejoin="round"/></g>`,
    puddle: `<g><ellipse cx="0" cy="24" rx="36" ry="11" fill="#5cc8ea"/><path d="M-20 -28 h18 v28 q18 0 20 20 h-38Z" fill="#ffcf4d" stroke="#e8a92f" stroke-width="3" stroke-linejoin="round"/><path d="M-20 -20 h18" stroke="#fff" stroke-width="5"/><path d="M24 -14 q-10 14 0 18 q10 -4 0 -18Z M-32 -4 q-7 10 0 13 q7 -3 0 -13Z" fill="#5cc8ea"/></g>`,
    door: `<g><path d="M-25 35 V-10 a25 25 0 0 1 50 0 V35Z" fill="#ff9d7a" stroke="#fff" stroke-width="4"/><path d="M-13 25 V-8 a13 13 0 0 1 26 0" fill="none" stroke="#ffd2bd" stroke-width="4"/><circle cx="14" cy="8" r="7" fill="#ffd34f" stroke="#c98a1b" stroke-width="2.5"/></g>`,
    wash: `<g><path d="M-30 -20 H6 q16 0 16 18 v6 h-14 v-4 q0 -6 -6 -6 H-30Z" fill="#a9b8d6" stroke="#fff" stroke-width="3"/><path d="M-14 -20 v-10 M-24 -31 h20" stroke="#ff7fa8" stroke-width="7" stroke-linecap="round"/><path d="M15 10 q-11 16 0 21 q11 -5 0 -21Z" fill="#5cc8ea"/><circle cx="-14" cy="18" r="9" fill="#fff" opacity=".9"/><circle cx="-2" cy="28" r="6" fill="#fff" opacity=".9"/></g>`,
    blocks: `<g stroke="#fff" stroke-width="3" stroke-linejoin="round"><rect x="-34" y="6" width="28" height="28" rx="5" fill="#ff7fa8" transform="rotate(-8 -20 20)"/><rect x="4" y="6" width="28" height="28" rx="5" fill="#5cc8ea" transform="rotate(14 18 20)"/><rect x="-18" y="-28" width="28" height="28" rx="5" fill="#ffcf4d" transform="rotate(24 -4 -14)"/></g>`,
    change: `<g><rect x="-28" y="-6" width="56" height="40" rx="6" fill="#8be0cf"/><rect x="-33" y="-18" width="66" height="16" rx="6" fill="#5fcdb7"/><rect x="-6" y="-18" width="12" height="52" fill="#ffe59a"/><path d="M0 -18 C-8 -36 -28 -34 -26 -18 M0 -18 C8 -36 28 -34 26 -18" fill="none" stroke="#ffe59a" stroke-width="8" stroke-linecap="round"/></g>`
  };

  const hand = `<g class="hand"><path d="M-7 4 C-8 -8 8 -8 8 4 L9 28 C20 24 34 30 34 42 C34 64 26 78 8 78 C-8 78 -14 68 -26 50 C-32 40 -22 34 -14 42 L-7 48Z" fill="#fff" stroke="#8b6aa8" stroke-width="4.5" stroke-linejoin="round"/></g>`;

  /* 말 대신 보여 주는 그림들 */
  const scrib = '<path class="scrib" d="M-52 -40 q22 -26 34 0 t34 0 t34 -4 M-56 44 q20 -24 32 0 t32 0 t40 -6" fill="none" stroke="#8b7cc8" stroke-width="7" stroke-linecap="round"/>';
  const palm = (c, s = 1) => `<g transform="scale(${s})"><ellipse cy="16" rx="23" ry="21" fill="${c}"/><path d="M-17 4 L-23 -20 M-6 -2 L-8 -32 M6 -2 L9 -31 M17 4 L24 -18 M-19 22 L-38 6" stroke="${c}" stroke-width="12" stroke-linecap="round"/></g>`;
  const bfly = (cols, s = 1) => `<g transform="scale(${s})" stroke="#8b6aa8" stroke-width="3">${mirror(`<path d="M-3 -6 C-14 -40 -48 -36 -42 -12 C-38 0 -14 2 -3 -4Z" fill="${cols[0]}"/><path d="M-3 0 C-20 0 -36 10 -28 24 C-20 34 -6 18 -3 6Z" fill="${cols[1]}"/>`)}<ellipse rx="4" ry="16" fill="#8b6aa8"/></g>`;
  const heart = (s, c = '#ff5f9b') => `<path transform="scale(${s})" d="M0 9 C-16 -2 -8 -13 0 -5 C8 -13 16 -2 0 9Z" fill="${c}"/>`;
  const fixes = {
    towel: '<g><path d="M-40 -34 H40 V30 q-10 8 -20 0 t-20 0 t-20 0 t-20 0Z" fill="#fff" stroke="#8fd9ef" stroke-width="5" stroke-linejoin="round"/><path d="M-40 -16 H40 M-40 10 H40" stroke="#8fd9ef" stroke-width="7"/></g>',
    soap: `<g transform="scale(1.25)">${icons.wash}</g>`,
    dress: '<g><path d="M-14 -34 Q0 -26 14 -34 L17 -6 C28 6 34 20 34 32 Q17 40 0 32 Q-17 40 -34 32 C-34 20 -28 6 -17 -6Z" fill="#ff7fb0" stroke="#fff" stroke-width="4"/><path d="M-17 -6 Q0 2 17 -6" stroke="#ffe27a" stroke-width="6" fill="none"/></g>',
    neat: '<g stroke="#fff" stroke-width="3"><rect x="-16" y="6" width="32" height="32" rx="5" fill="#ff7fa8"/><rect x="-16" y="-27" width="32" height="32" rx="5" fill="#ffcf4d"/><rect x="-16" y="-60" width="32" height="32" rx="5" fill="#5cc8ea"/></g>',
    cup: '<g transform="scale(1.4)"><path d="M19 -14 q24 0 18 18 q-4 12 -21 12" fill="none" stroke="#ff7fa8" stroke-width="8"/><path d="M-26 -26 H20 L14 28 H-20Z" fill="#ff7fa8" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></g>'
  };
  const pot = c => `<g><path d="M-72 -76 q72 -104 144 0" fill="none" stroke="#a9b8d6" stroke-width="8"/><path d="M-78 -80 L-64 0 Q0 22 64 0 L78 -80Z" fill="#fff" stroke="#c5b5dc" stroke-width="5"/><path d="M-50 -34 q50 18 100 0" fill="none" stroke="${c}" stroke-width="16" stroke-linecap="round"/><ellipse cy="-80" rx="78" ry="24" fill="${c}" stroke="#fff" stroke-width="6"/><ellipse cx="-24" cy="-86" rx="24" ry="6" fill="#fff" opacity=".6"/></g>`;
  const palSt = k => `<g transform="translate(0 32) scale(.56)">${pal(k)}</g>`;
  /* 모으는 스티커 12장 */
  const stickers = [palSt('bunny'), bfly(['#ff9db4', '#ffcf4d'], .95), `<path d="${starPath(42)}" fill="#ffd34f" stroke="#ffb52e" stroke-width="3" stroke-linejoin="round"/>`,
    palSt('chick'), `<g fill="none" stroke-width="9">${['#ff7fa8', '#ffb04d', '#ffdf5a', '#7fd6a0', '#6cc4f0'].map((c, i) => `<path d="M${-42 + i * 8} 22 a${42 - i * 8} ${42 - i * 8} 0 0 1 ${84 - i * 16} 0" stroke="${c}"/>`).join('')}</g>`, flower('#ff7fa8', 1.35),
    palSt('cat'), heart(3.6), icons.mud, palSt('bear'), `<g transform="translate(0 4) scale(.34)">${cloud().replace('class="cloud"', 'class="cloud calm"')}</g>`,
    '<g><path d="M-40 26 L-44 -22 L-20 0 L0 -36 L20 0 L44 -22 L40 26Z" fill="#ffd34f" stroke="#ffb52e" stroke-width="3" stroke-linejoin="round"/><circle cx="0" cy="10" r="7" fill="#ff5f9b"/><circle cx="-22" cy="12" r="5" fill="#6fdcc8"/><circle cx="22" cy="12" r="5" fill="#b18cf0"/></g>'];

  const defs = `<defs>
    <linearGradient id="gHair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9707a"/><stop offset=".55" stop-color="#e59a9a"/><stop offset="1" stop-color="#ffb9d2"/></linearGradient>
    <linearGradient id="gIris" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a3fa8"/><stop offset=".6" stop-color="#c46be0"/><stop offset="1" stop-color="#ffa8dc"/></linearGradient>
    <linearGradient id="gWing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cdf5ea" stop-opacity=".95"/><stop offset="1" stop-color="#d9c6ff" stop-opacity=".85"/></linearGradient>
    <linearGradient id="gCloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d0f2"/><stop offset="1" stop-color="#a99bd3"/></linearGradient></defs>`;

  return { iseo, cloud, pal, flower, bg, castle, windows, icons, hand, defs, starPath, mirror, scrib, palm, heart, fixes, pot, stickers };
})();
