/* 모든 그림은 이 파일에서 직접 그린 SVG입니다. 외부 캐릭터나 이미지를 쓰지 않습니다. */
const Art = (() => {
  const mirror = s => s + `<g transform="scale(-1 1)">${s}</g>`;

  /* 이서 공주: 발끝이 (0,0), 키 약 345. 머리는 따로 묶어 비율을 맞춤 */
  function iseo() {
    const heart = (x, y, s, f) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 9 C-16 -2 -8 -13 0 -5 C8 -13 16 -2 0 9Z" fill="${f}"/>`;
    const gleam = (x, y, r, f = '#fff') => `<g transform="translate(${x} ${y})"><path class="twinkle" style="animation-delay:${-(Math.abs(x) % 4)}s" d="${starPath(r, 4, .3)}" fill="${f}"/></g>`;
    const wing = `<g class="wing">
      <path d="M-10 -132 C-46 -226 -160 -248 -168 -184 C-172 -138 -84 -112 -10 -122Z" fill="url(#gWing)" stroke="#fff" stroke-width="3"/>
      <path d="M-10 -118 C-66 -118 -140 -92 -122 -50 C-106 -20 -40 -58 -10 -106Z" fill="url(#gWing)" stroke="#fff" stroke-width="3"/>
      <path d="M-26 -136 C-62 -184 -112 -208 -146 -192 M-26 -128 C-66 -148 -110 -160 -144 -160 M-26 -112 C-60 -104 -92 -86 -106 -62" fill="none" stroke="#fff" stroke-width="2.2" opacity=".85" stroke-linecap="round"/>
      ${heart(-126, -178, 1, '#ffc4e0')}${heart(-98, -72, .8, '#ffc4e0')}</g>`;
    /* 허리까지 내려오는 물결 양갈래 */
    const tail = `<g class="tail"><path d="M-58 -288 C-104 -322 -164 -292 -158 -234 C-154 -196 -184 -176 -174 -134 C-168 -104 -138 -84 -108 -94 C-126 -102 -134 -116 -124 -136 C-108 -166 -86 -196 -88 -232 C-89 -250 -78 -260 -58 -258Z" fill="url(#gHair)"/>
      <path d="M-86 -296 C-130 -300 -146 -262 -141 -232 C-137 -200 -164 -176 -158 -140 C-155 -122 -146 -110 -134 -104" fill="none" stroke="#ffe0dc" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      <path d="M-80 -278 C-112 -276 -120 -246 -114 -222 C-108 -194 -140 -172 -142 -142 M-76 -264 C-100 -258 -102 -230 -100 -212 C-99 -194 -112 -178 -122 -160" fill="none" stroke="#a65f7b" stroke-width="2.6" stroke-linecap="round" opacity=".4"/></g>`;
    const bow = `<g transform="translate(-68 -276) rotate(-24) scale(.86)"><path d="M-3 4 C-8 18 -14 28 -20 40 L-7 34 L0 44 C4 30 5 18 4 4Z" fill="#f2689a"/><path d="M0 0 C-8 -26 -40 -24 -35 0 C-40 22 -8 24 0 0 C8 -26 40 -24 35 0 C40 22 8 24 0 0Z" fill="#ff86b6" stroke="#fff" stroke-width="2.5"/><path d="M-8 0 Q-19 -9 -28 -7 M-9 3 Q-18 9 -26 9 M8 0 Q19 -9 28 -7 M9 3 Q18 9 26 9" stroke="#ffd0e4" stroke-width="3" fill="none" stroke-linecap="round"/><circle r="8" fill="#ffe27a" stroke="#fff" stroke-width="2.5"/></g>`;
    const leg = `<path d="M-15 -66 C-17 -46 -15 -32 -15 -16" fill="none" stroke="#ffe3d6" stroke-width="13" stroke-linecap="round"/>
      <path d="M-15 -30 V-14" stroke="#fff" stroke-width="14.5" stroke-linecap="round"/><path d="M-24 -33 q4.5 5 9 0 q4.5 5 9 0" fill="none" stroke="#ffb3d1" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M-33 -3 C-34 -17 -24 -17 -19 -14 C-12 -19 -4 -14 -4 -3 Q-18 1 -33 -3Z" fill="#ff7fb0"/>${heart(-19, -11, .55, '#fff')}`;
    /* 눈: 빛이 두 눈 모두 같은 쪽에서 들어오게 */
    const eye = s => `<g transform="translate(${s * 39} -212) scale(1.12)"><ellipse rx="27" ry="30" fill="#fff" stroke="#c77aa8" stroke-width="1.6"/>
      <ellipse cx="${-s * 1.5}" cy="2" rx="21.5" ry="26" fill="url(#gIris)"/><ellipse cx="${-s * 1.5}" cy="0" rx="11.5" ry="14.5" fill="#43184f"/>
      <path d="M-15 15 Q0 30 13 15 Q9 26 -1 27 Q-11 26 -15 15Z" fill="#ffe0f6" opacity=".9"/>
      <circle cx="-8" cy="-10" r="9.5" fill="#fff"/><circle cx="8" cy="10" r="5" fill="#fff"/><circle cx="-10" cy="10" r="2.4" fill="#fff" opacity=".9"/><path transform="translate(8 -9)" d="${starPath(5, 4, .35)}" fill="#fff"/>
      <path d="M${-s * 25} -12 C${-s * 18} -37 ${s * 17} -39 ${s * 27} -9 L${s * 36} -17 M${s * 20} -23 L${s * 28} -32 M${s * 27.5} -4 L${s * 36} -5" fill="none" stroke="#5b2456" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    const eyeShut = `<path d="M-62 -204 Q-38 -236 -14 -204 M-60 -208 l-9 -4 M-55 -216 l-8 -7" fill="none" stroke="#4a1f4d" stroke-width="6" stroke-linecap="round"/>`;
    const skirt = `M-19 -138 C-46 -124 -88 -92 -98 -54 Q-84 -38 -66 -51 Q-50 -34 -33 -48 Q-17 -31 0 -47 Q17 -31 33 -48 Q50 -34 66 -51 Q84 -38 98 -54 C88 -92 46 -124 19 -138Z`;
    const tier = (k, c, w = k) => `<path d="${skirt}" class="${c}" transform="translate(0 ${-138 * (1 - k)}) scale(${w} ${k})"/>`;
    const lace = (k, w = k) => `<path d="M-90 -62 Q-78 -48 -64 -61 Q-49 -45 -32 -59 Q-16 -42 0 -58 Q16 -42 32 -59 Q49 -45 64 -61 Q78 -48 90 -62" transform="translate(0 ${-138 * (1 - k)}) scale(${w} ${k})" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray=".5 7.5" stroke-linecap="round"/>`;
    const sleeve = `<path d="M-22 -190 C-38 -200 -56 -186 -52 -170 C-48 -160 -30 -162 -22 -172Z" class="d2"/><path d="M-53 -170 q5 6 10 0 q5 6 10 -1 q5 4 9 -2" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`;
    const hand = (x, y, s) => `<circle cx="${x}" cy="${y}" r="8.6" fill="#ffe3d6"/><path d="M${x + s * 4} ${y - 4} l${s * 7} -4" stroke="#ffe3d6" stroke-width="5.5" stroke-linecap="round"/>`;
    return `<g class="iseo mood-happy"><ellipse cx="0" cy="0" rx="58" ry="8" fill="#43264d" opacity=".16"/>
      <g class="is-body"><g transform="scale(.92)">
      <g transform="translate(0 -40)">${mirror(wing)}</g>
      <g transform="translate(0 -44.5) scale(.96)">${mirror(`<g transform="translate(-10 0)">${tail}</g>`)}
        <path d="M-74 -240 C-90 -344 90 -344 74 -240 C84 -204 92 -168 74 -138 C58 -126 40 -130 30 -146 L-30 -146 C-40 -130 -58 -126 -74 -138 C-92 -168 -84 -204 -74 -240Z" fill="url(#gHairB)" transform="scale(1.14 1)"/></g>
      ${mirror(leg)}
      <path d="M-7 -208 V-186 Q0 -180 7 -186 V-208Z" fill="#fbd3c6"/>
      <g class="dress">${tier(1.05, 'd4', 1.03)}${tier(1, 'd2')}${lace(1)}${tier(.8, 'd3', .86)}${lace(.8, .86)}${tier(.58, 'd1', .7)}${lace(.58, .7)}
        <path d="M-22 -190 C-14 -196 -6 -188 0 -183 C6 -188 14 -196 22 -190 C27 -170 22 -152 19 -136 Q0 -129 -19 -136 C-22 -152 -27 -170 -22 -190Z" class="d1"/>
        <path d="M-22 -190 C-14 -196 -6 -188 0 -183 C6 -188 14 -196 22 -190" stroke="#fff" stroke-width="5" stroke-dasharray=".5 6.5" stroke-linecap="round" fill="none"/>
        <path d="M-9 -172 V-140 M9 -172 V-140" stroke="#fff" stroke-width="2" opacity=".55" stroke-linecap="round"/>
        <path d="M-20 -138 Q0 -130 20 -138" stroke="#ffe27a" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M0 -135 C-6 -150 -26 -148 -22 -134 C-26 -121 -6 -121 0 -134 C6 -121 26 -121 22 -134 C26 -148 6 -150 0 -135Z" fill="#fff"/><path d="M-3 -128 q-4 16 -12 24 M3 -128 q4 16 12 24" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round"/>${heart(0, -135, .85, '#ff5f9b')}
        ${gleam(-52, -84, 7)}${gleam(48, -88, 6)}${gleam(-20, -78, 5)}${gleam(24, -74, 6)}${gleam(-78, -64, 5)}${gleam(78, -66, 5)}</g>
      <g class="ov wet" fill="#5cc8ea"><path d="M-28 -34 q-7 10 0 13 q7 -3 0 -13Z"/><path d="M26 -38 q-7 10 0 13 q7 -3 0 -13Z"/><path d="M-60 -66 q-7 10 0 13 q7 -3 0 -13Z"/><path d="M56 -70 q-7 10 0 13 q7 -3 0 -13Z"/></g>
      <g class="head" transform="translate(0 -44.5) scale(.96)">
        <path d="M-83 -232 C-88 -312 88 -312 83 -232 C84 -190 48 -160 0 -158 C-48 -160 -84 -190 -83 -232Z" fill="#ffece2"/>
        ${mirror('<ellipse cx="-60" cy="-174" rx="13" ry="7" fill="#ff8fb3" opacity=".55"/><path d="M-64 -172 l3 -5 M-57 -172 l3 -5" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".9"/>')}
        <g class="eye e-open">${eye(-1)}${eye(1)}</g><g class="e-shut">${mirror(eyeShut)}</g>
        <g class="brow-ok">${mirror('<path d="M-52 -254 Q-41 -260 -29 -256" stroke="#c98090" stroke-width="3.2" fill="none" stroke-linecap="round"/>')}</g>
        <g class="brow-worry">${mirror('<path d="M-56 -252 Q-42 -254 -28 -262" stroke="#b06a7c" stroke-width="3.8" fill="none" stroke-linecap="round"/>')}</g>
        <path d="M-1.5 -187 q1.5 1.8 3 0" stroke="#e59a90" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <g class="m-happy"><g transform="translate(0 40) scale(1.2)"><path d="M-11 -187 Q0 -183 11 -187 Q8 -173 0 -173 Q-8 -173 -11 -187Z" fill="#cc3f74"/><ellipse cx="0" cy="-177" rx="5" ry="3" fill="#ff9fb6"/><path d="M-13 -188 q2 -1 3 1 M13 -188 q-2 -1 -3 1" stroke="#cc3f74" stroke-width="2.2" fill="none" stroke-linecap="round"/></g></g>
        <g class="m-wow"><g transform="translate(0 6) scale(1)"><ellipse cx="0" cy="-180" rx="6.5" ry="8.5" fill="#cc3f74"/><ellipse cx="0" cy="-176" rx="4" ry="3.4" fill="#ff9fb6"/></g></g>
        <g class="m-worry"><g transform="translate(0 6) scale(1)"><path d="M-9 -179 Q-4.5 -185 0 -180 Q4.5 -175 9 -181" stroke="#b03d68" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>
        <g class="ov paint"><circle cx="-62" cy="-177" r="7" fill="#5cc8ea"/><circle cx="60" cy="-179" r="5.5" fill="#ffcf4d"/></g>
        <g class="ov mud"><circle cx="58" cy="-178" r="7" fill="#8a5a44"/><circle cx="68" cy="-186" r="3.5" fill="#8a5a44"/></g>
        <g transform="translate(0 -2) scale(1.17 1.02)">${mirror('<path d="M-64 -264 C-88 -236 -80 -204 -92 -170 C-94 -160 -91 -152 -83 -148 C-75 -160 -72 -188 -73 -214 C-74 -236 -66 -252 -56 -264Z" fill="url(#gHair)"/><path d="M-78 -236 C-83 -212 -76 -196 -83 -168" fill="none" stroke="#ffe0dc" stroke-width="3" stroke-linecap="round" opacity=".7"/>')}
        <path d="M-75 -222 C-92 -336 92 -336 75 -222 C73 -244 64 -260 48 -272 C42 -260 30 -251 16 -248 C20 -257 20 -266 17 -275 C6 -256 -18 -245 -46 -246 C-39 -252 -36 -259 -36 -266 C-54 -258 -69 -244 -75 -222Z" fill="url(#gHair)"/>
        <path d="M-52 -284 Q-30 -302 2 -303 M20 -300 Q36 -296 48 -286" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/>
        <path d="M17 -275 C16 -286 12 -296 6 -304 M-36 -266 C-34 -280 -26 -292 -16 -300" fill="none" stroke="#a65f7b" stroke-width="2.4" stroke-linecap="round" opacity=".35"/></g>
        <g transform="translate(0 -4)">${mirror(`<g transform="translate(-11 0)">${bow}</g>`)}</g>
        <path d="M-37 -296 L-44 -320 L-27 -312 L-18 -334 L-6 -316 L0 -346 L6 -316 L18 -334 L27 -312 L44 -320 L37 -296 Q0 -309 -37 -296Z" fill="#ffd96a" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M-33 -300 Q0 -312 33 -300" fill="none" stroke="#f5b23e" stroke-width="3"/>
        ${heart(0, -345, 1.45, '#fff')}${heart(0, -345, 1.1, '#ff5f9b')}
        <circle cx="-44" cy="-322" r="4" fill="#fff"/><circle cx="44" cy="-322" r="4" fill="#fff"/><circle cx="-18" cy="-336" r="4.5" fill="#fff"/><circle cx="18" cy="-336" r="4.5" fill="#fff"/>
        <circle cx="-21" cy="-309" r="3.6" fill="#6fdcc8"/><circle cx="0" cy="-312" r="4.6" fill="#b18cf0"/><circle cx="21" cy="-309" r="3.6" fill="#6fdcc8"/>
        ${gleam(34, -346, 11, '#fff6c9')}${gleam(-150, -280, 9)}${gleam(156, -210, 9)}</g>
      <g class="arm arm-l"><path d="M-30 -180 Q-54 -160 -66 -122" stroke="#ffe3d6" stroke-width="11.5" fill="none" stroke-linecap="round"/>${hand(-68, -117, 1)}
        <path d="M-70 -131 l11 4" stroke="#ffe27a" stroke-width="4" stroke-linecap="round"/>${sleeve}
        <g class="ov paint"><circle cx="-71" cy="-115" r="7" fill="#5cc8ea"/><circle cx="-63" cy="-111" r="4.5" fill="#ffcf4d"/><circle cx="-62" cy="-131" r="4" fill="#ff7fa8"/></g>
        <g class="ov mud"><path d="M-80 -118 q4 -13 14 -11 q11 4 7 14 q-5 9 -14 6 q-9 -2 -7 -9Z" fill="#8a5a44"/></g></g>
      <g class="arm arm-r"><path d="M30 -180 Q54 -164 70 -136" stroke="#ffe3d6" stroke-width="11.5" fill="none" stroke-linecap="round"/>
        <path d="M62 -122 L108 -164" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${hand(72, -131, -1)}
        <g transform="scale(-1 1)">${sleeve}</g>
        <g transform="translate(116 -171)"><path d="M-4 12 q-6 16 -14 22 M4 12 q2 16 10 24" stroke="#ff9cc4" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="${starPath(24, 5, .56)}" fill="#ffd34f" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>${heart(0, 1, .85, '#ff5f9b')}</g>
        <g class="ov paint"><circle cx="75" cy="-129" r="6.5" fill="#8fdc9d"/><circle cx="67" cy="-136" r="4.5" fill="#c79bff"/></g>
        <g class="ov mud"><circle cx="72" cy="-130" r="9" fill="#8a5a44"/></g></g>
      <g class="ov tag"><g class="tagw"><path d="M20 -190 l24 -10 l10 22 l-24 10Z" fill="#fff" stroke="#8b6aa8" stroke-width="3" stroke-linejoin="round"/><path d="M32 -186 l10 -4 M35 -178 l10 -4" stroke="#ff7fa8" stroke-width="3" stroke-linecap="round"/></g></g>
      </g></g></g>`;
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
    <linearGradient id="gHair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d98593"/><stop offset=".5" stop-color="#f3a9ae"/><stop offset="1" stop-color="#ffc9de"/></linearGradient>
    <linearGradient id="gHairB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9707a"/><stop offset="1" stop-color="#cf8292"/></linearGradient>
    <linearGradient id="gIris" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a2f9e"/><stop offset=".55" stop-color="#d64fb4"/><stop offset="1" stop-color="#ff9ad6"/></linearGradient>
    <linearGradient id="gWing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cdf5ea" stop-opacity=".95"/><stop offset="1" stop-color="#d9c6ff" stop-opacity=".85"/></linearGradient>
    <linearGradient id="gCloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d0f2"/><stop offset="1" stop-color="#a99bd3"/></linearGradient></defs>`;

  return { iseo, cloud, pal, flower, bg, castle, windows, icons, hand, defs, starPath, mirror, scrib, palm, heart, fixes, pot, stickers };
})();
