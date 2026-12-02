// 모니터링 목업 공통: 조치 대화상자 1개를 조치별로 쓴다(목록·상세 공용). 실제 저장 없음.
(function () {
  var $ = function (i) { return document.getElementById(i); };
  var d = document.createElement('dialog'); d.id = 'mon-dlg'; d.className = 'wide'; d.setAttribute('aria-labelledby', 'md-t');
  // 사유 분류는 API 1.1.9 의 임시 목록(앱은 GET /admin/moderation/reasons 로 받는다)
  var REASONS = window.MON_REASONS = ['외부 후원 유도', '저작권 관련', '사칭', '욕설·혐오·괴롭힘', '허위 정보', '스팸·도배', '기타']; // 신고 사유와 같은 7종
  d.innerHTML = '<h2 id="md-t"></h2><dl class="kv" style="margin-top:12px"><dt>대상</dt><dd id="md-what"></dd><dt>방송국</dt><dd id="md-ch"></dd></dl>' +
    '<div class="stack" style="margin-top:12px">' +
    '<p id="md-effect"></p><div class="notice danger" id="md-force"><strong>되돌릴 수 없어요</strong><p>방송이 바로 끝나고 이 방송은 다시 송출할 수 없어요. 녹화본이 있으면 비공개로 남아요. 공개를 막으려면 다시보기에서 블라인드하세요. 새 방송 시작은 막지 않아요(막으려면 방송국 제한).</p></div>' +
    '<div class="notice danger" id="md-fail" role="alert"><strong>저장하지 못했어요</strong><p>입력한 내용은 그대로 두었어요. 잠시 뒤 다시 해 주세요.</p></div>' +
    '<div class="notice danger" id="md-conf" role="alert"><strong>상태가 바뀌었어요</strong><p>이미 처리됐거나 다른 운영자가 먼저 조치했어요.</p><p style="margin-top:8px"><button class="btn" type="button" id="md-reload">새로 불러오기</button></p></div>' +
    '<p class="notice" id="md-re" role="status">새로 불러왔어요. 입력한 내용은 그대로예요. 조치 이력을 확인한 뒤 다시 저장해 주세요.</p>' +
    '<fieldset class="radios" id="md-rs" aria-describedby="md-rs-e"><legend>사유 분류 <span class="muted">필수</span></legend>' + REASONS.map(function (r) { return '<label><input type="radio" name="md-r" value="' + r + '"> ' + r + '</label>'; }).join('') + '<span class="err" id="md-rs-e" hidden>사유 분류를 선택해 주세요.</span></fieldset>' +
    '<label class="field" id="md-own-f"><span class="label">소유자에게 보일 설명 <span class="muted">필수</span></span><textarea class="textarea" id="md-own" rows="3" maxlength="500" aria-describedby="md-own-h md-own-e"></textarea><span class="help" id="md-own-h">소유자와 방송국 구성원에게 그대로 보여요. 신고자 등 제3자 정보는 적지 마세요. (500자까지)</span><span class="err" id="md-own-e" hidden>설명을 입력해 주세요.</span></label>' +
    '<label class="field"><span class="label">내부 메모 <span class="muted" id="md-memo-req">선택</span></span><textarea class="textarea" id="md-memo" rows="3" maxlength="1000" aria-describedby="md-memo-h md-memo-e"></textarea><span class="help" id="md-memo-h">운영사만 봐요.</span><span class="err" id="md-memo-e" hidden>내부 메모를 입력해 주세요.</span></label>' +
    '<label class="field" id="md-ev"><span class="label">증거 메모 <span class="muted">선택</span></span><textarea class="textarea" id="md-evi" rows="2" maxlength="5000" aria-describedby="md-ev-h"></textarea><span class="help" id="md-ev-h">조치 시점의 제목·상태·공개 범위·시청자 수는 자동으로 함께 남아요. 파일 첨부는 곧 지원돼요.</span></label>' +
    '<label class="check" id="md-chk-f"><input type="checkbox" id="md-chk" aria-describedby="md-why"><span>대상을 확인했고 되돌릴 수 없다는 점을 알아요</span></label>' +
    '<p class="help" id="md-why">확인에 체크해야 강제 종료할 수 있어요.</p></div>' +
    '<div class="row" style="margin-top:20px;justify-content:flex-end"><button class="btn" type="button" data-close autofocus>취소</button><button class="btn danger" type="button" id="md-go"></button></div>';
  document.body.appendChild(d);
  var T = {
    blind: ['블라인드할까요?', '블라인드', '시청자는 영상을 볼 수 없고 사유 분류만 보여요. 목록에서도 빠져요. 해제할 수 있어요.'],
    unblind: ['블라인드를 해제할까요?', '블라인드 해제', '원래 공개 범위로 다시 보여요.'],
    force: ['방송을 강제 종료할까요?', '강제 종료', '']
  };
  var cur = null;
  function show(id, on) { $(id).hidden = !on; }
  window.monOpen = function (act, target, opener, done) {
    cur = { act: act, done: done };
    var t = T[act], live = target.live;
    $('md-t').textContent = t[0]; $('md-what').textContent = target.title; $('md-ch').textContent = target.channel;
    $('md-effect').textContent = t[2] + (act === 'blind' && live ? ' 송출은 계속되고 채팅은 닫혀요.' : ''); show('md-effect', !!t[2]);
    show('md-force', act === 'force'); show('md-rs', act !== 'unblind'); show('md-own-f', act !== 'unblind'); show('md-ev', act !== 'unblind');
    show('md-chk-f', act === 'force'); show('md-why', act === 'force'); show('md-fail', false); show('md-conf', false); show('md-re', false);
    $('md-memo-req').textContent = act === 'unblind' ? '필수' : '선택'; $('md-memo').maxLength = act === 'unblind' ? 500 : 1000;
    d.querySelectorAll('input').forEach(function (i) { i.checked = false; }); d.querySelectorAll('textarea').forEach(function (i) { i.value = ''; i.removeAttribute('aria-invalid'); }); d.querySelectorAll('.err').forEach(function (e) { e.hidden = true; });
    $('md-go').textContent = t[1]; $('md-go').disabled = act === 'force'; $('md-go').className = 'btn ' + (act === 'unblind' ? 'primary' : 'danger');
    d._opener = opener; d.showModal();
  };
  $('md-chk').addEventListener('change', function () { $('md-go').disabled = !this.checked; show('md-why', !this.checked); });
  // 새로 불러오기: 입력은 남기고 다시 저장하게 한다(강제 종료 확인은 다시 받는다)
  $('md-reload').addEventListener('click', function () { show('md-conf', false); show('md-re', true); if (cur.act === 'force') { $('md-chk').checked = false; $('md-chk').dispatchEvent(new Event('change')); } $('md-go').focus(); });
  d.addEventListener('close', function () { if (d._opener && document.contains(d._opener) && !d._done) d._opener.focus(); d._done = false; });
  $('md-go').addEventListener('click', function () {
    var act = cur.act, sv = document.body.dataset.sv, bad = [];
    function need(id, miss, el) { $(id + '-e').hidden = !miss; if (el.setAttribute) el.setAttribute('aria-invalid', String(miss)); if (miss) bad.push(el); }
    var r = d.querySelector('input[name=md-r]:checked');
    if (act !== 'unblind') { need('md-rs', !r, $('md-rs').querySelector('input')); need('md-own', !$('md-own').value.trim(), $('md-own')); } else need('md-memo', !$('md-memo').value.trim(), $('md-memo'));
    if (bad.length) { bad[0].focus(); return; }
    show('md-fail', sv === 'fail'); show('md-conf', sv === 'conflict'); if (sv === 'fail' || sv === 'conflict') return;
    var b = this, label = b.textContent; b.disabled = true; b.textContent = '저장 중…';
    if (sv === 'saving') return;
    setTimeout(function () { b.textContent = label; d._done = true; d.close(); cur.done(act, r ? r.value : '', $('md-own').value.trim(), $('md-memo').value.trim()); }, 300);
  });
})();
