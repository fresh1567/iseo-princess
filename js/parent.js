const Parent = (() => {
  const el = $('parent'), size = ['', '작음', '중간', '큼'];
  function close() { Mime.stop(); el.hidden = true; el.innerHTML = ''; scene(map); }

  function open() {
    Mime.stop(); setPaused(true); el.hidden = false;
    const a = 3 + Math.floor(Math.random() * 6), b = 4 + Math.floor(Math.random() * 5), ans = a * b;
    const opts = [ans, ans + a, ans - b].sort(() => Math.random() - .5);
    el.innerHTML = `<div class="gate"><h1>부모님 공간</h1><p>${a} × ${b} = ?</p><div class="row">${opts.map(o => `<button class="btn" data-v="${o}">${o}</button>`).join('')}</div><button class="btn" data-x>놀이로 돌아가기</button></div>`;
    el.querySelector('[data-x]').onclick = close;
    el.querySelectorAll('[data-v]').forEach(x => x.onclick = () => +x.dataset.v === ans ? render() : close());
    el.querySelector('button').focus();
  }

  const ladder = {
    paint: ['로션을 손등에 콕 찍고 열까지 세기', '물감이나 풀을 손가락에 묻히고 노래 한 곡 듣기', '손바닥 전체에 묻히고 5분 놀기'],
    mud: ['점토를 손가락 하나로 눌러 보기', '밀가루 반죽을 손바닥으로 만지기', '놀이터 모래를 두 손으로 가지고 놀기'],
    tag: ['새 옷을 팔에 대고 문질러 보기', '조금 불편한 옷을 입고 1분 춤추기', '그 옷을 입고 집 앞 산책하기'],
    puddle: ['손등에 물 한 방울 묻히고 마를 때까지 두기', '소매 끝을 조금 적시고 5분 놀기', '장화를 신고 물웅덩이 밟기'],
    door: ['집 문손잡이를 손바닥으로 잡기', '엘리베이터 버튼 누르고 다섯까지 세기', '마트 카트를 밀고 한 바퀴 돌기'],
    wash: ['바깥 화장실에 들어가 구경만 하고 나오기', '물 내리는 소리 함께 듣기', '이용한 뒤 비누로 한 번만 씻고 나오기'],
    blocks: ['인형 하나를 거꾸로 놓기', '블록을 섞어 둔 채 간식 먹기', '장난감 한 칸을 하룻밤 흐트러진 채 두기'],
    change: ['평소와 다른 컵으로 마시기', '잠자리 책 순서 바꾸기', '집에 가는 길을 바꿔 보기']
  };

  function render() {
    const d = Store.d, name = id => (MISSIONS.find(m => m.id === id) || { title: '' }).title;
    el.innerHTML = `<div class="wrap">
    <div class="bar"><span>부모님 공간</span><button class="btn main" data-x>놀이로 돌아가기</button></div>
    <h1>싫은 느낌이 있어도 해 볼 수 있게</h1>
    <p>깨끗함, 촉감, 순서에 예민한 아이를 위한 놀이 연습입니다. 인지행동치료에서 쓰는 세 가지 방법을 놀이로 옮겼습니다. 걱정에 이름 붙이기(콩닥구름), 쉬운 것부터 조금씩 해 보기, 바로 닦거나 고치지 않고 기다려 보기입니다.</p>
    <p class="note">이 사이트는 진단이나 치료를 대신하지 않으며, 효과가 검증된 의료 프로그램이 아닙니다. 상담이나 치료를 받고 있다면 담당 선생님께 먼저 보여 주세요.</p>

    <h2>이렇게 써 주세요</h2>
    <p>하루에 놀이 한두 개, 10분 정도로 짧게 해 주세요. 옆에 앉아 함께 하고, 새 놀이로 빨리 넘어가기보다 같은 놀이를 여러 날 되풀이하세요. 놀이가 끝나면 나오는 생활 연습을 그날 한 번 해 보세요. 화면 밖에서 해 보는 것이 가장 중요합니다.</p>
    <p>놀이에는 말소리가 없습니다. 이서의 몸짓과 표정을 보며 “지금 어떤 마음일까?” 하고 짧게 물어봐 주세요. 무슨 장면인지 궁금하면 아래 설정에서 부모님용 자막을 켤 수 있습니다.</p>
    <p>구름 크기에는 정답이 없습니다. 연습 뒤에 구름이 그대로거나 더 커도 실패가 아닙니다. 아이가 싫다고 하면 멈추고, 다음에는 더 쉬운 단계로 내려가세요.</p>

    <h2>아이에게 건네는 말</h2>
    <div class="say"><div><h3>도움이 되는 말</h3><p>“콩닥구름이 왔구나. 같이 해 보자.”</p><p>“찝찝한데도 해 봤네. 용감하다.”</p><p>“한 번 씻었으니 충분해.”</p></div>
    <div><h3>줄이면 좋은 말</h3><p>“이건 깨끗해, 절대 안 더러워.”</p><p>“이게 뭐가 무서워?”</p><p>“알았어, 엄마가 대신 닦아 줄게.”</p></div></div>
    <p>거듭 안심시키거나 대신 닦아 주면 그 순간은 편해지지만, 걱정이 다음에 더 자주 찾아올 수 있습니다. 한꺼번에 끊지 말고 조금씩 줄여 주세요.</p>
    <p>평소 위생은 그대로 지킵니다. 화장실을 쓴 뒤와 밥 먹기 전에는 비누로 한 번 씻으면 됩니다. 연습은 물감, 모래, 물처럼 안전한 것으로만 하고, 피부에 상처나 아토피가 있으면 자극이 없는 재료를 쓰세요.</p>

    <h2>생활 연습 계단</h2>
    <p>지금 단계가 심심해질 때쯤 다음 단계로 올라가세요.</p>
    ${Object.entries(ladder).map(([id, s]) => `<details><summary>${name(id)}</summary><ol>${s.map(x => `<li>${x}</li>`).join('')}</ol></details>`).join('')}

    <h2>스티커</h2>
    <p>놀이를 마치면 한 장씩, 모두 12장을 모읍니다. 구름이 작아졌는지와 상관없이 해 본 것만으로 받습니다. 지금 <strong>${d.stickers.length}장</strong> 모았습니다.</p>

    <h2>기록</h2>
    ${d.log.length ? `<div class="scroll"><table><thead><tr><th>날짜</th><th>놀이</th><th>하기 전 구름</th><th>하고 나서</th></tr></thead><tbody>${d.log.slice(-20).reverse().map(l => `<tr><td>${new Date(l.t).toLocaleDateString('ko-KR', { month: 'numeric', day: 'numeric' })}</td><td>${name(l.id)}</td><td>${size[l.b] || '–'}</td><td>${size[l.a] || '–'}</td></tr>`).join('')}</tbody></table></div><p>생활 연습을 한 횟수: ${Object.values(d.real).reduce((a, b) => a + b, 0)}번. 놀이 기록은 최근 20개까지 보입니다.</p>` : '<p>아직 기록이 없습니다. 첫 놀이를 마치면 여기에 구름 크기가 남습니다.</p>'}
    <p>기록은 이 기기의 브라우저에만 저장되고 어디로도 보내지 않습니다. 브라우저 데이터를 지우면 함께 사라집니다.</p>

    <h2>설정</h2>
    <label><input type="checkbox" data-s="caption" ${d.caption ? 'checked' : ''}>부모님용 자막 보기</label>
    <label><input type="checkbox" data-s="music" ${d.music ? 'checked' : ''}>배경 음악</label>
    <label><input type="checkbox" data-s="openAll" ${d.openAll ? 'checked' : ''}>모든 놀이 열어 두기</label>
    <div class="row"><button class="btn" data-t>소리 들어 보기</button><button class="btn" data-r>기록 지우고 처음부터</button></div>
    <p data-m role="status"></p>

    <h2>전문가와 상의할 때</h2>
    <p>씻기나 정리에 하루 한 시간 넘게 매달릴 때, 유치원·식사·잠·화장실이 어려워졌을 때, 손이 트고 갈라질 때, 연습할수록 더 힘들어할 때는 소아청소년정신과나 아동상담센터에 문의하세요. 옷이나 소리 같은 감각이 주된 어려움이면 감각통합 평가도 물어보세요.</p>
    <p>며칠 사이 갑자기 심해졌거나 열, 목 아픔, 틱, 먹기 거부가 함께 나타나면 미루지 말고 소아청소년과 진료를 받으세요.</p>
    <div class="row"><button class="btn main" data-x>놀이로 돌아가기</button></div></div>`;
    el.scrollTop = 0;
    el.querySelectorAll('[data-x]').forEach(b => b.onclick = close);
    const msg = el.querySelector('[data-m]');
    el.querySelectorAll('[data-s]').forEach(c => c.onchange = () => { d[c.dataset.s] = c.checked; Store.save(); Mime.set(d.caption); Sound.music(d.music); });
    el.querySelector('[data-t]').onclick = () => {
      Sound.init(); Sound.play('fanfare');
      msg.textContent = '소리가 안 들리면 기기의 무음 모드를 끄고 음량을 올려 주세요.';
    };
    let armed = false;
    el.querySelector('[data-r]').onclick = e => {
      if (!armed) { armed = true; e.target.textContent = '한 번 더 누르면 기록이 지워집니다'; return; }
      Store.reset(); render(); el.querySelector('[data-m]').textContent = '기록을 모두 지웠습니다.';
    };
  }
  return { open };
})();
