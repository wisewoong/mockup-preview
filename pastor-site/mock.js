// 시안 B 글꼴(Sora + Noto Sans KR). 오프라인이면 시스템 글꼴로 대체된다.
(function () {
  if (document.querySelector('link[data-bfont]')) return;
  var l = document.createElement('link'); l.rel = 'stylesheet'; l.setAttribute('data-bfont', '');
  l.href = 'https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&family=Noto+Sans+KR:wght@400;500;700&display=swap';
  document.head.appendChild(l);
})();

// 공통 더보기 메뉴: <span class="more-w"><button class="btn ib more" aria-haspopup="menu" aria-expanded="false">⋯</button><div class="menu" role="menu" hidden><button class="mi" role="menuitem">…</button></div></span>
// 바깥 클릭·Esc 닫기, ↑↓ Home End 이동, aria-expanded 갱신. 행이 다시 그려져도 동작하도록 문서 위임.
(function () {
  function menuOf(b) { return b.nextElementSibling; }
  function items(m) { return [].slice.call(m.querySelectorAll('[role="menuitem"]:not(:disabled)')); }
  function closeAll(except) {
    document.querySelectorAll('.more[aria-expanded="true"]').forEach(function (b) {
      if (b === except) return;
      b.setAttribute('aria-expanded', 'false'); var m = menuOf(b); if (m) m.hidden = true;
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.more');
    if (b) {
      var m = menuOf(b), was = b.getAttribute('aria-expanded') === 'true';
      closeAll(b); b.setAttribute('aria-expanded', String(!was)); m.hidden = was;
      if (!was && e.detail === 0) { var f = items(m)[0]; if (f) f.focus(); } // 키보드로 열면 첫 항목으로
      return;
    }
    closeAll(null);
  });
  document.addEventListener('keydown', function (e) {
    var open = document.querySelector('.more[aria-expanded="true"]'); if (!open) return;
    var m = menuOf(open), it = items(m), i = it.indexOf(document.activeElement);
    if (e.key === 'Escape') { e.preventDefault(); closeAll(null); open.focus(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); (it[i + 1] || it[0]).focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); (it[i - 1] || it[it.length - 1]).focus(); }
    else if (e.key === 'Home') { e.preventDefault(); it[0].focus(); }
    else if (e.key === 'End') { e.preventDefault(); it[it.length - 1].focus(); }
    else if (e.key === 'Tab') closeAll(null);
  });
  window.moreMenu = function (label, list) { // list: [[글자, 'bad'|'' , 'data-속성 문자열']]
    return '<span class="more-w"><button class="btn ib more" type="button" aria-haspopup="menu" aria-expanded="false" aria-label="' + label + '">⋯</button><div class="menu" role="menu" hidden>' +
      list.map(function (x) { return '<button class="mi' + (x[1] ? ' bad' : '') + '" type="button" role="menuitem" ' + (x[2] || '') + '>' + x[0] + '</button>'; }).join('') + '</div></span>';
  };
})();

// 닉네임 색 해시(앱 packages/shared nickTone 과 같은 규칙, 사용자 사이트 mock.js 와 같음): 같은 사람은 늘 같은 색 0~5
window.nickTone = function (k) { var h = 0; for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) >>> 0; return h % 6; };

// 목회자 사이트 목업 공통 스크립트(검토용). 시청자 mock.js에서 필요한 것만 가져왔다.
// 아이콘: data-icon="이름" data-label="접근성 이름", data-keep 이면 글자도 남긴다.
(function () {
  function S(d) { return '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">' + d + '</svg>'; }
  function P(d) { return '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'; }
  var I = {
    x: S(P('M6 6l12 12M18 6L6 18')),
    retry: S(P('M20 12a8 8 0 11-2.5-5.8M20 4v5h-5')),
    user: S('<circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/>' + P('M4 21a8 8 0 0116 0')),
    site: S(P('M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5')),
    copy: S(P('M9 9h11v11H9zM5 15V4h11')),
    bell: S(P('M6 17v-6a6 6 0 0112 0v6l2 2H4z') + P('M10 21h4')),
    // 왼쪽 레일 아이콘(키는 nav() 의 메뉴 키와 같다)
    dashboard: S(P('M4 4h7v7H4zM13 4h7v4h-7zM13 11h7v9h-7zM4 14h7v6H4z')),
    live: S('<circle cx="12" cy="12" r="2.2" fill="currentColor"/>' + P('M7.8 16.2a6 6 0 010-8.4M16.2 7.8a6 6 0 010 8.4M5 19a10 10 0 010-14M19 5a10 10 0 010 14')),
    videos: S(P('M4 5h16v14H4zM10 9l5 3-5 3z')),
    donation: S(P('M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z')),
    stats: S(P('M4 20h16M7 17v-6M12 17V5M17 17v-9')),
    settlements: S(P('M6 3.5h12v17l-3-2-3 2-3-2-3 2zM9 9h6M9 13h6')),
    chat: S(P('M4 5h16v11H10l-5 4v-4H4z')),
    schedule: S(P('M4 6h16v14H4zM4 10h16M8 3.5V7M16 3.5V7')),
    notices: S(P('M4 10v4h4l9 5V5l-9 5zM20 9v6')),
    members: S('<circle cx="9" cy="8" r="3.5" fill="none" stroke="currentColor" stroke-width="2.2"/>' + P('M3 20a6 6 0 0112 0M16 5a3.5 3.5 0 010 6.5M18 14.5a6 6 0 013 5.5'))
  };
  window.mockIcons = function (root) {
    (root || document).querySelectorAll('[data-icon]:not([data-iconed])').forEach(function (el) {
      var l = el.dataset.label || el.textContent.trim();
      el.setAttribute('data-iconed', '');
      el.insertAdjacentHTML('afterbegin', I[el.dataset.icon]);
      if (el.hasAttribute('data-keep')) { el.classList.add('ik'); return; }
      Array.prototype.slice.call(el.childNodes).forEach(function (n) { if (n.nodeType === 3) el.removeChild(n); });
      el.classList.add('ib'); el.setAttribute('aria-label', l); el.title = l;
    });
  };
  window.mockIcons(); // 본문(복사 버튼 등)에도 적용
})();

// 상태 전환(data-set="키:값"), 표시 조건(data-show="키=a|b 키=c"), 쿼리(?theme=dark&role=mgr&s=empty), 역할별 헤더
(function () {
  var b = document.body, q = new URLSearchParams(location.search), H = document.getElementById('site-header');
  var ROLE = { owner: '소유자', adm0: '관리자', admall: '관리자', mgr: '매니저' };
  var D = { dashboard: ['dashboard', 'dashboard.html', '대시보드'], live: ['live', 'live-start.html', '라이브 시작'], videos: ['videos', 'videos.html', '영상'], donation: ['donation', 'donation-settings.html', '후원 설정'], stats: ['stats', 'stats.html', '현황'], settlements: ['settlements', 'settlements.html', '정산'], chat: ['chat', 'live-control.html', '채팅 관리'], members: ['members', 'members.html', '구성원'], notices: ['notices', 'notices.html', '공지'], schedule: ['schedule', 'schedule.html', '예약'] };
  var ST = '샘플 방송국'; // 방송국명은 샘플
  // 알림 샘플(알림함·헤더 배지 공용): [id, 점 색, 유형 글자, 제목, 요약, 이동, 볼 수 있는 역할(O 소유자·A 관리자·M 매니저), 안 읽음]
  var PN = window.PN = [
    ['v1', 'ok', '인증 결과', '목사 인증이 승인됐어요', '인증 배지가 방송국에 표시돼요', 'verification.html', 'OA', 1],
    ['v2', 'wait', '인증 결과', '목사 인증에 보완이 필요해요', '안내된 서류를 다시 올려 주세요', 'verification.html', 'OA', 1],
    ['v3', 'bad', '인증 결과', '목사 인증이 반려됐어요', '사유와 다시 신청하는 방법을 확인해 보세요', 'verification.html', 'OA', 0],
    ['v4', 'wip', '인증 결과', '인증 취소 여부를 검토하고 있어요', '검토 결과는 알림으로 다시 알려 드려요', 'verification.html', 'OA', 0],
    ['s1', 'wait', '제재·이의', '방송국에 제한 조치가 적용됐어요', '사유와 이의제기 방법을 확인해 보세요', 'sanctions.html', 'OA', 1],
    ['s3', 'wait', '제재·이의', '방송국 폐쇄가 예고됐어요', '기타 · 폐쇄 안내 문구(샘플)', 'sanctions.html', 'OA', 0],
    ['s2', 'ok', '제재·이의', '이의제기 결과가 나왔어요', '결과와 이후 안내를 확인해 보세요', 'sanctions.html', 'OA', 0],
    ['r1', 'ok', '영상 재처리', '영상 재처리가 끝났어요', '영상 목록에서 상태를 확인해 보세요', 'videos.html', 'OA', 1],
    ['p1', 'ok', '정산', '정산 지급이 완료됐어요', '정산 내역에서 확인해 보세요', 'settlements.html', 'O', 1],
    ['p2', 'bad', '정산', '정산 지급에 실패했어요', '수령 정보를 확인하고 운영팀에 문의해 주세요', 'settlements.html', 'O', 0],
    ['p3', 'wait', '정산', '정산이 보류됐어요', '보류 사유는 정산 내역에서 볼 수 있어요', 'settlements.html', 'O', 0],
    ['p4', 'bad', '정산', '수령 정보가 반려됐어요', '반려 사유를 확인하고 다시 제출해 주세요', 'payout-info.html', 'O', 0],
    ['d1', 'wip', '정책 안내', '후원 한도가 조정됐어요', '조정된 범위 안으로 설정이 바뀌었어요', 'donation-settings.html', 'O', 0],
    ['d2', 'wip', '정책 안내', '수수료 정책이 바뀔 예정이에요', '적용 시작일 전에 내용을 확인해 보세요', 'donation-settings.html', 'O', 0],
    ['t1', 'ok', '파트너', '파트너로 지정됐어요', '적용되는 수수료는 정산 화면에서 볼 수 있어요', 'settlements.html', 'O', 0],
    ['t2', 'off', '파트너', '파트너 지정이 해제됐어요', '해제 이후 정산부터 기본 수수료가 적용돼요', 'settlements.html', 'O', 0],
    ['q1', 'ok', '문의 답변', '문의에 답변이 달렸어요', '운영팀 문의에서 답변을 확인해 보세요', 'inquiry.html', 'OA', 0],
    ['m1', 'wip', '구성원', '방송국 구성원으로 초대받았어요', '수락 또는 거절할 수 있어요', 'members.html', 'OAM', 1],
    ['m1b', 'off', '구성원', '방송국 구성원으로 초대받았어요', '수락한 초대예요', 'members.html', 'OAM', 0],
    ['m2', 'off', '구성원', '구성원 역할이 해제됐어요', '해제된 역할의 화면은 더 이상 볼 수 없어요', 'members.html', 'OAM', 0],
    ['m3', 'wip', '구성원', '관리자가 구성원을 초대했어요', '초대받은 사람과 역할, 초대한 사람을 보여 드려요', 'members.html', 'O', 0],
    ['m4', 'ok', '구성원', '구성원 초대가 수락됐어요', '구성원 화면에서 확인해 보세요', 'members.html', 'O', 0],
    ['m4b', 'ok', '구성원', '내가 보낸 초대가 수락됐어요', '초대받은 사람과 역할을 보여 드려요', 'members.html', 'A', 0],
    ['m5', 'off', '구성원', '관리자가 구성원을 해제했어요', '해제된 사람과 해제한 사람을 보여 드려요', 'members.html', 'O', 0],
    ['m6', 'off', '구성원', '구성원이 탈퇴했어요', '구성원 화면에서 확인해 보세요', 'members.html', 'O', 0],
    ['m7', 'off', '구성원', '초대가 거절됐어요', '초대받은 사람과 역할을 보여 드려요', 'members.html', 'O', 0],
    ['m8', 'wip', '구성원', '내 구성원 역할이 바뀌었어요', '바뀐 역할에 맞춰 보이는 메뉴가 달라져요', 'members.html', 'AM', 0],
    ['m9', 'ok', '구성원', '관리 권한이 부여됐어요', '부여된 권한은 구성원 화면에서 확인할 수 있어요', 'members.html', 'A', 0],
    ['m10', 'off', '구성원', '관리 권한이 회수됐어요', '회수된 권한의 기능은 더 이상 쓸 수 없어요', 'members.html', 'A', 0],
    ['c1', 'wip', '약관 개정', '이용약관이 바뀔 예정이에요', '시행일 전에 변경 내용을 확인해 보세요', 'consent.html', 'OA', 0],
    ['n1', 'off', '운영 공지', '말씀ON 운영 공지가 올라왔어요', '공지에서 전체 내용을 볼 수 있어요', 'notices.html', 'OAM', 0, '운영사가 올린 전체 공지예요. 매니저는 방송국 공지 화면을 볼 수 없어서 이 알림에서 바로 내용을 보여 드려요. 공지 내용은 샘플이에요.']
  ];
  var PR = window.pnRead = {};
  window.pnItems = function (role) { var k = role === 'owner' ? 'O' : role === 'mgr' ? 'M' : 'A'; return PN.filter(function (n) { return n[6].indexOf(k) > -1; }); };
  window.pnUnread = function (role) { return window.pnItems(role).filter(function (n) { return n[7] && !PR[n[0]]; }).length; };
  function nav(role, a, tab, icons) {
    // PC: 소유자 전체(정산은 소유자만), 관리자(전체 부여)는 정산 제외, 부여 없는 관리자는 라이브 시작·후원 설정도 숨김, 매니저는 채팅 관리만
    // 하단 탭은 4항목 이내(대시보드·라이브·영상·현황), 나머지는 내 정보 메뉴
    var K = role === 'mgr' ? ['chat'] : role === 'adm0' ? ['dashboard', 'videos', 'chat', 'stats'] : tab ? ['dashboard', 'live', 'videos', 'stats'] : ['dashboard', 'live', 'videos', 'donation', 'stats'].concat(role === 'owner' ? ['settlements'] : []);
    if (!tab && role !== 'mgr') K.push('schedule', 'notices', 'members'); // 방송국 공지: 소유자·관리자만(매니저 숨김), 하단 4칸에는 못 넣어 '내 정보' 대화상자로
    var G = { donation: 1, stats: 1, settlements: 1, schedule: 2, notices: 2, members: 2 }; // 레일 묶음(없으면 0). 보이는 항목끼리 비교해 선이 겹치거나 끝에 남지 않는다
    return K.map(function (k, i) { var n = D[k]; return (icons && i && (G[k] || 0) !== (G[K[i - 1]] || 0) ? '<hr>' : '') + '<a href="' + n[1] + '"' + (a === n[0] || (a === 'live' && n[0] === 'chat') ? ' aria-current="page"' : '') + '>' + (icons ? '<span data-icon="' + k + '" data-keep></span><span class="t">' + n[2] + '</span>' : n[2]) + '</a>'; }).join('');
  }
  if (q.get('theme')) document.documentElement.dataset.theme = q.get('theme');
  document.querySelectorAll('[data-default]').forEach(function (el) {
    el.dataset.default.split(' ').forEach(function (c) { var p = c.split(':'); b.dataset[p[0]] = p[1]; });
  });
  if (!b.dataset.role) b.dataset.role = 'owner';
  q.forEach(function (v, k) { if (k !== 'theme') b.dataset[k] = v; });

  var meDlg, rail, multi = (b.dataset.stations || '3') !== '1';
  if (H) {
    H.className = 'topbar';
    H.innerHTML = '<div class="wrap"><button class="btn ib hbtn railtoggle" type="button" aria-label="왼쪽 메뉴" aria-controls="rail"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button><a class="brand" href="dashboard.html">말씀ON 목회자</a><nav class="nav" aria-label="주 메뉴"></nav>' +
      (multi ? '<button class="btn who" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="st-dlg" data-open="st-dlg"><strong>' + ST + '</strong><span class="tag role"></span><span class="caret" aria-hidden="true">▾</span></button>'
        : '<span class="who"><strong>' + ST + '</strong> <span class="tag role"></span></span>') +
      '<div class="htools"><a class="btn ib hbtn bellbtn" href="notifications.html" data-icon="bell" data-label="알림">알림</a><a class="btn ib hbtn hide-m" href="../user-site/main.html" data-icon="site" data-label="시청자 사이트로 이동">사이트 이동</a>' +
      '<button class="btn hbtn" type="button" data-open="me-dlg" data-icon="user" data-label="내 정보">내 정보</button></div></div>';
    window.mockIcons(H);
    // 왼쪽 레일(1024px 이상, 표시는 CSS): 상단 내비와 같은 항목·같은 권한 규칙. 점검·재동의 화면도 상단 내비를 보이므로 같이 둔다
    var RK = 'mw.rail.pastor', mini = false; try { mini = localStorage.getItem(RK) === 'mini'; } catch (e) {}
    var rt = H.querySelector('.railtoggle'), paintMini = function () { b.classList.toggle('rail-mini', mini); rt.setAttribute('aria-expanded', String(!mini)); rt.title = mini ? '메뉴 펼치기' : '메뉴 접기'; };
    paintMini(); rt.addEventListener('click', function () { mini = !mini; try { localStorage.setItem(RK, mini ? 'mini' : 'full'); } catch (e) {} paintMini(); });
    rail = document.createElement('nav'); rail.id = 'rail'; rail.className = 'rail'; rail.setAttribute('aria-label', '사이드 메뉴'); H.insertAdjacentElement('afterend', rail); b.classList.add('has-rail');
    var T = document.createElement('nav'); T.className = 'bottombar four'; T.setAttribute('aria-label', '하단 메뉴'); document.body.appendChild(T);
    meDlg = document.createElement('dialog'); meDlg.id = 'me-dlg'; meDlg.setAttribute('aria-labelledby', 'me-t');
    meDlg.innerHTML = '<h2 id="me-t">내 정보</h2><p class="muted small" style="margin-top:4px">' + ST + ' · <span class="role"></span></p>' +
      '<ul class="plain" style="margin-top:12px"><li id="me-notifications"><a href="notifications.html">알림 <span class="muted small me-cnt"></span></a></li><li id="me-donation"><a href="donation-settings.html">후원 설정</a></li><li id="me-settle"><a href="settlements.html">정산 내역</a></li><li id="me-schedule"><a href="schedule.html">방송 예약</a></li><li id="me-payout"><a href="payout-info.html">수령 정보</a></li><li id="me-notices"><a href="notices.html">방송국 공지</a></li><li id="me-members"><a href="members.html">구성원</a></li><li id="me-station"><a href="station-settings.html">방송국 설정</a></li><li id="me-sanc"><a href="sanctions.html">제재 안내</a></li><li id="me-verify"><a href="verification.html">목사 인증</a></li><li id="me-inquiry"><a href="inquiry.html">운영팀 문의</a></li><li id="me-stations"><a href="stations.html">방송국 선택</a></li><li><a href="create-station.html">새 방송국 만들기</a></li><li><a href="../user-site/main.html">사이트 이동 (시청자 사이트)</a></li><li><a href="../user-site/notification-settings.html">알림 설정 (시청자 사이트)</a></li><li><a href="../user-site/account.html">계정 (시청자 사이트)</a></li><li><a href="../user-site/history.html">내 정보 (시청자 사이트)</a></li></ul>' +
      '<div class="row" style="margin-top:20px;justify-content:flex-end"><button class="btn" type="button" data-close>닫기</button></div>';
    document.body.appendChild(meDlg);
    // Esc·닫기 어느 쪽으로 닫아도 열었던 버튼으로 포커스 복귀(close 이벤트 한 곳에서만)
    function back(d) { return function () { var o = d._opener; if (o) o.setAttribute('aria-expanded', 'false'); if (o && document.contains(o) && o.offsetParent !== null) o.focus(); }; }
    meDlg.addEventListener('close', back(meDlg));
    // 방송국 전환 메뉴(샘플 3개: 현재 / 일부 제한 / 운영 중지는 맨 아래). 행을 누르면 대시보드로 가서 알림 1회
    var stDlg = document.createElement('dialog'); stDlg.id = 'st-dlg'; stDlg.className = 'sheet'; stDlg.setAttribute('aria-labelledby', 'st-t');
    function row(n, cur, tag, st) { return '<li><a href="dashboard.html?sw=' + encodeURIComponent(n) + '"' + (cur ? ' aria-current="true" autofocus' : '') + '><strong>' + n + '</strong>' + tag + (st || '') + (cur ? '<span class="muted small">현재</span>' : '') + '</a></li>'; }
    stDlg.innerHTML = '<h2 id="st-t">방송국 전환</h2><ul class="plain st-list" style="margin-top:8px">' +
      row(ST, true, '<span class="tag role"></span>') + row('은혜 방송국', false, '<span class="tag adm">관리자</span>', '<span class="tag">일부 제한</span>') + row('소망 방송국', false, '<span class="tag mgr">매니저</span>', '<span class="tag bad">운영 중지</span>') +
      '</ul><ul class="plain" style="margin-top:8px"><li><a href="stations.html">모든 방송국 보기</a></li><li><a href="create-station.html">새 방송국 만들기</a></li></ul>' +
      '<div class="row" style="margin-top:20px;justify-content:flex-end"><button class="btn" type="button" data-close>닫기</button></div>';
    document.body.appendChild(stDlg);
    stDlg.addEventListener('close', back(stDlg));
  }
  // 역할 그룹(mockbar의 [data-rolebar] 안에 주입)
  document.querySelectorAll('[data-rolebar]').forEach(function (g) {
    g.className = 'group'; g.setAttribute('role', 'group'); g.setAttribute('aria-label', '내 역할');
    g.innerHTML = '<b>내 역할</b><button data-set="role:owner">소유자</button><button data-set="role:adm0">관리자(부여 없음)</button><button data-set="role:admall">관리자(전체 부여)</button><button data-set="role:mgr">매니저</button>';
  });

  function render() {
    var role = b.dataset.role, a = H ? H.dataset.active || '' : '';
    if (H) {
      H.querySelector('.nav').innerHTML = nav(role, a);
      document.querySelector('.bottombar').innerHTML = nav(role, a, true);
      if (rail) { rail.innerHTML = nav(role, a, false, true); window.mockIcons(rail); rail.querySelectorAll('a').forEach(function (l) { l.title = l.textContent.trim(); }); }
      [['me-schedule', role === 'mgr' || role === 'adm0'], ['me-payout', role !== 'owner'], ['me-notices', role === 'mgr'], ['me-members', role === 'mgr'], ['me-station', role === 'mgr'], ['me-sanc', role === 'mgr'], ['me-verify', role === 'mgr'], ['me-inquiry', role === 'mgr'], ['me-stations', !multi], ['me-donation', role === 'mgr' || role === 'adm0'], ['me-settle', role !== 'owner']].forEach(function (x) { var l = document.getElementById(x[0]); if (l) l.hidden = x[1]; });
      var un = a === 'notifications' && b.dataset.s === 'empty' ? 0 : window.pnUnread(role), bell = H.querySelector('.bellbtn'), bt = un > 0 ? '알림, 안 읽음 ' + un + '개' : '알림', cn = bell.querySelector('.cnt');
      if (!cn) { cn = document.createElement('span'); cn.className = 'cnt'; cn.setAttribute('aria-hidden', 'true'); bell.appendChild(cn); }
      cn.textContent = un > 0 ? un : ''; bell.setAttribute('aria-label', bt); bell.title = bt;
      var mc = document.querySelector('.me-cnt'); if (mc) mc.textContent = un > 0 ? '안 읽음 ' + un + '개' : '';
      document.querySelector('.bottombar').style.gridTemplateColumns = 'repeat(' + (role === 'mgr' ? 1 : 4) + ',1fr)';
      document.querySelectorAll('.role').forEach(function (r) { r.textContent = ROLE[role] || role; r.classList.remove('host', 'adm', 'mgr'); r.classList.add(role === 'owner' ? 'host' : role === 'mgr' ? 'mgr' : 'adm'); });
    }
    document.querySelectorAll('[data-show]').forEach(function (el) {
      el.hidden = !el.dataset.show.split(' ').every(function (c) {
        var p = c.split('='); return p[1].split('|').indexOf(b.dataset[p[0]] || '') > -1;
      });
    });
    document.querySelectorAll('[data-set]').forEach(function (btn) {
      var p = btn.dataset.set.split(':'); btn.setAttribute('aria-pressed', String(b.dataset[p[0]] === p[1]));
    });
    if (window.mockAfter) window.mockAfter(b);
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-set]');
    if (t) { var p = t.dataset.set.split(':'); b.dataset[p[0]] = p[1]; render(); }
    var o = e.target.closest('[data-open]');
    if (o) { var d = document.getElementById(o.dataset.open); if (d) { d._opener = o; d.showModal(); if (o.hasAttribute('aria-expanded')) o.setAttribute('aria-expanded', 'true'); var f = d.querySelector('[autofocus]') || d.querySelector('h2'); if (f) { f.tabIndex = -1; if (!d.querySelector('[autofocus]')) f.focus(); } } }
    var c = e.target.closest('[data-close]');
    if (c) { var dd = c.closest('dialog'); if (dd) { dd.close(); if (dd._opener && dd !== meDlg) dd._opener.focus(); } }
  });
  if (q.get('sw')) { var col = document.querySelector('main .col'); if (col) col.insertAdjacentHTML('afterbegin', '<div class="notice" role="status"><strong></strong></div>'); col.firstChild.firstChild.textContent = q.get('sw') + '으로 바꿨어요'; }
  render();
  window.mockRender = render;
})();
