// 글꼴(시안 B): Sora + Noto Sans KR. 오프라인이면 시스템 글꼴로 대체된다.
(function () {
  var h = document.head;
  if (h.querySelector('link[data-fonts]')) return;
  var a = document.createElement('link'); a.rel = 'preconnect'; a.href = 'https://fonts.googleapis.com'; h.appendChild(a);
  var l = document.createElement('link'); l.rel = 'stylesheet'; l.setAttribute('data-fonts', ''); l.href = 'https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&family=Noto+Sans+KR:wght@400;500;700&display=swap'; h.appendChild(l);
})();
// 아이콘(인라인 SVG, 24px, stroke 2.2, round). data-icon="이름" data-label="접근성 이름" 이 붙은 버튼에 주입한다. data-keep 이면 글자도 남긴다.
// 토글(data-toggle)은 aria-pressed만 바꾸고, 모양은 CSS(.i-off/.i-on, .fillable)가 전환한다. data-lon/data-loff 가 있으면 라벨도 바꾼다.
(function () {
  function S(d, c) { return '<svg' + (c ? ' class="' + c + '"' : '') + ' viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">' + d + '</svg>'; }
  function P(d, f) { return '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"' + (f ? ' class="fillable"' : '') + '/>'; }
  var spk = 'M4 9.5v5h4l5 4v-13l-5 4z';
  var I = {
    search: S('<circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/>' + P('M16 16l5 5')),
    x: S(P('M6 6l12 12M18 6L6 18')),
    play: S(P('M7 5l12 7-12 7z'), 'i-off') + S(P('M8 5v14M16 5v14'), 'i-on'),
    mute: S(P(spk + 'M17 9.5a4 4 0 010 5'), 'i-off') + S(P(spk + 'M16 9.5l5 5M21 9.5l-5 5'), 'i-on'),
    fs: S(P('M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5')),
    share: S(P('M12 15V4M8 8l4-4 4 4M5 12v8h14v-8')),
    flag: S(P('M6 21V4M6 4h11l-2 4 2 4H6')),
    send: S(P('M21 3L10 14M21 3l-7 18-4-7-7-4z')),
    smile: S('<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.2"/>' + P('M8.5 14a4 4 0 007 0M9 9.5v.2M15 9.5v.2')),
    heart: S(P('M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z')),
    retry: S(P('M20 12a8 8 0 11-2.5-5.8M20 4v5h-5')),
    bookmark: S(P('M7 4h10v17l-5-4-5 4z', 1)),
    down: S(P('M6 9l6 6 6-6')),
    bell: S(P('M6 17v-6a6 6 0 0112 0v6l2 2H4z') + P('M10 21h4')),
    user: S('<circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/>' + P('M4 21a8 8 0 0116 0')),
    clock: S('<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.2"/>' + P('M12 7.5V12l3 2')),
    menu: S(P('M4 7h16M4 12h16M4 17h16')),
    star: S(P('M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z')),
    mail: S('<rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/>' + P('M4 7l8 6 8-6')),
    external: S(P('M14 4h6v6M20 4l-9 9M18 14v5H5V6h5')),
    more: S('<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>'),
    doc: S(P('M7 3.5h7l4 4v13H7zM14 3.5v4h4M9.5 12h5M9.5 16h5')),
    live: S('<circle cx="12" cy="12" r="2.2" fill="currentColor"/>' + P('M7.8 16.2a6 6 0 010-8.4M16.2 7.8a6 6 0 010 8.4M5 19a10 10 0 010-14M19 5a10 10 0 010 14')),
    video: S(P('M4 5h16v14H4zM10 9l5 3-5 3z')),
    subs: S(P('M7 3.5h10M5 7h14M4 10.5h16v10H4zM10.5 13l4 2.5-4 2.5z')),
    cal: S(P('M4 6h16v14H4zM4 10h16M8 3.5V7M16 3.5V7')),
    help: S('<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.2"/>' + P('M9.5 9.5a2.5 2.5 0 114 2c-1 .7-1.5 1.2-1.5 2.3M12 17v.2')),
    'panel-close': S(P('M5 5v14M10 12h10M16 8l4 4-4 4')),
    'panel-open': S(P('M19 5v14M14 12H4M8 8l-4 4 4 4')),
    ttsmute: S(P(spk + 'M17 9.5a4 4 0 010 5'), 'i-off') + S(P(spk + 'M16 9.5l5 5M21 9.5l-5 5'), 'i-on')
  };
  function label(el) {
    var on = el.getAttribute('aria-pressed') === 'true', t = on ? el.dataset.lon : el.dataset.loff;
    if (t) { el.setAttribute('aria-label', t); el.title = t; }
  }
  window.mockLabel = label;
  window.mockIcons = function (root) {
    (root || document).querySelectorAll('[data-icon]:not([data-iconed])').forEach(function (el) {
      var txt = el.textContent.trim(), l = el.dataset.label || txt;
      el.setAttribute('data-iconed', '');
      el.insertAdjacentHTML('afterbegin', I[el.dataset.icon]);
      if (el.hasAttribute('data-keep')) { el.classList.add('ik'); return; }
      Array.prototype.slice.call(el.childNodes).forEach(function (n) { if (n.nodeType === 3) el.removeChild(n); });
      el.classList.add('ib'); el.setAttribute('aria-label', l); el.title = l; label(el);
    });
  };
  window.mockIcons();
})();

// 목업 전용: 상태 전환(data-set="key:value"), 표시 조건(data-show="key=a|b"), 쿼리로 초기화(?theme=dark&state=empty)
(function () {
  var b = document.body, q = new URLSearchParams(location.search);
  var H = document.getElementById('site-header');
  var FILE = location.pathname.split('/').pop() || 'main.html';
  var mq = window.matchMedia('(min-width: 768px)');
  // 알림 팝오버(헤더 종): 더보기 드로어와 같은 dialog 방식. 768+는 헤더 아래 오른쪽 패널, 모바일은 위에서 내려오는 전폭 시트. 앱은 App.vue 의 #nfpop
  var NF = [['unread', '새벽빛교회가 라이브를 시작했어요', '수요 찬양의 밤', '5분 전', 'live.html?variant=general'], ['unread', '곧 시작해요', '청년부 모임 나눔 · 오늘 저녁 8시', '1시간 전', 'live.html?variant=general'], ['unread', '새 다시보기가 올라왔어요', '로마서 8장 강해 12회', '어제', 'videos.html?v=detail'], ['', '은혜교회 공지', '이번 주일 예배는 오전 11시에 시작해요', '어제', 'channel.html?tab=notice&id=n1'], ['', '말씀ON 운영 공지가 올라왔어요', '', '2일 전', 'help.html?t=notice']];
  var nf = null, nfOpener = null;
  function openNf(btn) {
    if (!nf) {
      nf = document.createElement('dialog'); nf.id = 'nfpop'; nf.className = 'nfpop'; nf.setAttribute('aria-labelledby', 'nf-h');
      nf.innerHTML = '<div class="nf-top"><h2 id="nf-h">알림</h2><button class="btn ib" type="button" data-icon="x" data-label="알림 닫기" data-nf-close>닫기</button></div><ul>' + NF.map(function (r) {
        return '<li><a href="' + r[4] + '"' + (r[0] ? ' class="unread"' : '') + '>' + (r[0] ? '<span class="sr">안 읽음, </span>' : '') + '<span class="t">' + r[1] + '</span>' + (r[2] ? '<span class="muted small">' + r[2] + '</span>' : '') + '<time class="muted small">' + r[3] + '</time></a></li>';
      }).join('') + '</ul><div class="nf-f"><button class="btn" type="button" data-nf-read>모두 읽음</button><a class="btn" href="notifications.html">모두 보기</a></div>';
      document.body.appendChild(nf); if (window.mockIcons) window.mockIcons(nf);
      nf.querySelector('[data-nf-close]').classList.add('ib');
      nf.addEventListener('click', function (e) {
        if (e.target === nf || e.target.closest('[data-nf-close]')) return nf.close();
        if (e.target.closest('[data-nf-read]')) { nf.querySelectorAll('.unread').forEach(function (a) { a.classList.remove('unread'); var s = a.querySelector('.sr'); if (s) s.remove(); }); var c = document.querySelector('.bellbtn .cnt'); if (c) c.textContent = ''; }
      });
      nf.addEventListener('close', function () { if (nfOpener) { nfOpener.setAttribute('aria-expanded', 'false'); nfOpener.focus(); } });
    }
    nfOpener = btn; btn.setAttribute('aria-expanded', 'true'); nf.showModal(); nf.querySelector(mq.matches ? 'a[href]' : '[data-nf-close]').focus();
  }
  // 아이콘 span은 글자 없이 아이콘만 쓰므로 접근성 이름 제거(옆 글자가 이름)
  function plainIcons(root) {
    if (window.mockIcons) window.mockIcons(root);
    root.querySelectorAll('span[data-icon]').forEach(function (e) { e.removeAttribute('aria-label'); e.removeAttribute('title'); e.classList.remove('ik', 'ib'); e.classList.add('dri'); });
  }
  // 로그인이 필요한 링크(레일)
  function needPaint(root, g) {
    root.querySelectorAll('[data-dr-need]').forEach(function (a) {
      var to = a.dataset.to; a.href = g ? 'login.html?next=' + encodeURIComponent(to) : to;
      a.querySelector('[data-dr-hint]').hidden = !g;
      if (to === FILE) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }
  // 왼쪽 레일(설계: NAV-DESIGN.md 2026-11-28·2026-12-03). 1280 이상은 늘 보이고, 1279 이하는 헤더 ≡ 로 여는 왼쪽 사이드바(같은 마크업 한 벌)다.
  var rail = null;
  var ST = { // [방송국명, 카테고리, 사진, 시청자 수(0 = 방송 안 함)]. 모두 샘플, 방송 중이 먼저
    sub: ['구독 중', 'subscriptions.html', [['은혜교회', '예배', 'men/75', 1284], ['샘물교회', '강해', 'men/65', 312], ['새벽빛교회', '찬양', 'women/65', 187], ['푸른숲교회', '성경공부', 'men/52', 0]]],
    pop: ['인기 LIVE', 'live-all.html', [['은혜교회', '예배', 'men/75', 1284], ['샘물교회', '강해', 'men/65', 312], ['새벽빛교회', '찬양', 'women/65', 187], ['푸른숲교회', '간증', 'men/52', 58], ['열방교회', '선교', 'women/44', 41]]]
  };
  function buildRail() {
    var live = '<span aria-hidden="true">LIVE</span><span class="sr">라이브</span>';
    function item(href, icon, text, attr) { return '<li' + (attr && attr.li || '') + '><a href="' + href + '" ' + (attr && attr.a || '') + '><span data-icon="' + icon + '" data-keep></span><span class="t">' + text + '</span>' + (attr && attr.hint ? '<span class="hint" data-dr-hint hidden>로그인 필요</span>' : '') + '</a></li>'; }
    function menu(href, icon, text, key) { return item(href, icon, text, { a: 'data-key="' + key + '"', li: key === 'act' ? ' data-rail-act' : '' }); }
    function need(href, icon, text) { return item(href, icon, text, { a: 'data-dr-need data-to="' + href + '"', hint: 1 }); }
    function pub(href, icon, text) { return item(href, icon, text, { a: 'data-pub="' + href + '"' }); }
    var r = document.createElement('nav'); r.className = 'rail'; r.id = 'rail'; r.setAttribute('aria-label', '사이드 메뉴');
    r.innerHTML = '<div class="rail-top"><button class="btn ib hbtn" type="button" data-icon="x" data-label="메뉴 닫기" data-rail-close>닫기</button><a class="brand" href="main.html">말씀ON</a></div><ul>' + menu('main.html', 'live', live, 'live') + menu('videos.html', 'video', '다시보기', 'videos') + menu('subscriptions.html', 'subs', '구독', 'subs') + menu('upcoming.html', 'cal', '방송 예정', 'up') + menu('activity.html', 'clock', '내 활동', 'act') + need('favorites.html', 'star', '즐겨찾기') + '</ul>' +
      '<div class="rail-st"></div>' +
      '<ul>' + need('reports.html', 'flag', '내 신고') + need('inquiry.html', 'mail', '문의하기') + pub('help.html', 'help', '도움말·공지') + pub('terms.html', 'doc', '약관·정책') + '</ul>' +
      '<div><ul>' + item('../pastor-site/index.html', 'external', '목회자 사이트로 가기<span class="sr"> (새 창)</span>', { a: 'target="_blank" rel="noopener"' }) + '</ul>' +
      '<p class="sub">목회자 사이트는 로그인을 따로 해요. <span class="slot">주소 [배포 주소 확정 전]</span></p></div>';
    H.insertAdjacentElement('afterend', r); plainIcons(r); b.classList.add('has-rail');
    r.addEventListener('click', function (e) {
      if (!e.target.closest('[data-rail-retry]')) return;
      b.dataset.rail = 'sub'; render(); var h = r.querySelector('.rail-st h2'); if (h) { h.tabIndex = -1; h.focus(); }
    });
    var mb = document.querySelector('.mockbar .wrap');
    if (mb) mb.insertAdjacentHTML('afterbegin', '<div class="group rail-demo"><b>왼쪽 레일</b><button data-set="rail:sub">구독 있음</button><button data-set="rail:zero">구독 0</button><button data-set="rail:loading">레일 로딩</button><button data-set="rail:error">레일 실패</button></div>');
    return r;
  }
  // ≡ 왼쪽 사이드바(1279 이하): 레일과 같은 <nav> 한 벌을 옆에서 밀어 연다. 열린 동안 나머지는 inert(포커스 가둠), Esc·닫기·바깥·새 창 링크로 닫는다. 1280 이상이 되면 닫는다.
  function wireNav() {
    var mb = document.getElementById('menubtn'), scrim = document.createElement('div'), wide = window.matchMedia('(min-width: 1280px)');
    scrim.className = 'rail-scrim'; scrim.hidden = true; scrim.setAttribute('aria-hidden', 'true'); rail.insertAdjacentElement('afterend', scrim);
    function isOpen() { return rail.classList.contains('is-open'); }
    function set(on, focus) {
      if (isOpen() === on) return;
      rail.classList.toggle('is-open', on); b.classList.toggle('nav-open', on); scrim.hidden = !on;
      Array.prototype.forEach.call(document.body.children, function (e) { if (e !== rail && e !== scrim && !/^(SCRIPT|STYLE|DIALOG)$/.test(e.tagName)) e.inert = on; });
      if (mb) mb.setAttribute('aria-expanded', String(on));
      if (on) rail.querySelector('[data-rail-close]').focus(); else if (focus && mb && mb.offsetParent) mb.focus();
    }
    if (mb) mb.addEventListener('click', function () { set(!isOpen(), true); });
    scrim.addEventListener('click', function () { set(false, true); });
    rail.addEventListener('click', function (e) {
      if (e.target.closest('[data-rail-close]')) set(false, true);
      else if (e.target.closest('a[target="_blank"]')) setTimeout(function () { set(false, true); }, 0);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) set(false, true); });
    var chg = function () { if (wide.matches) set(false, false); };
    if (wide.addEventListener) wide.addEventListener('change', chg); else wide.addListener(chg);
    window.mockCloseNav = function () { set(false, false); };
  }
  function railList(mode) {
    if (mode === 'loading') return '<div aria-busy="true"><p class="sr" role="status">방송국 목록을 불러오는 중</p>' + new Array(6).join('<div class="sk" aria-hidden="true"><span class="skeleton av28"></span><span class="skeleton line"></span></div>') + '</div>';
    if (mode === 'error') return '<div class="fail" role="alert"><p class="small">방송국 목록을 불러오지 못했어요</p><button class="btn flush" type="button" data-rail-retry>다시 시도</button></div>';
    var s = ST[mode];
    return '<div class="rail-head"><h2 id="rail-h">' + s[0] + '</h2><a href="' + s[1] + '" aria-label="' + s[0] + ' 전체보기">전체보기</a></div><ul aria-labelledby="rail-h">' + s[2].map(function (x) {
      return '<li><a class="st" href="channel.html"><img src="https://randomuser.me/api/portraits/' + x[2] + '.jpg" alt="" loading="lazy"><span class="n"><b>' + x[0] + '</b><small>' + x[1] + '</small></span>' +
        (x[3] ? '<span class="lv"><span class="badge">LIVE</span><small><span class="sr">시청 </span>' + x[3].toLocaleString('ko-KR') + '명</small></span>' : '') + '</a></li>';
    }).join('') + '</ul>';
  }
  function railPaint() {
    if (!rail) return;
    var g = isGuest(), s = b.dataset.rail, mode = s === 'loading' || s === 'error' ? s : (g || s === 'zero' ? 'pop' : 'sub');
    needPaint(rail, g);
    rail.querySelector('[data-rail-act]').hidden = g;
    var a = H.dataset.active || '';
    rail.querySelectorAll('[data-key], [data-pub]').forEach(function (l) { if (l.dataset.key === a || l.dataset.pub === FILE) l.setAttribute('aria-current', 'page'); });
    var box = rail.querySelector('.rail-st');
    if (box.dataset.mode !== mode) { box.dataset.mode = mode; box.innerHTML = railList(mode); }
    // 접힌 레일은 아이콘만이라 모든 링크에 이름을 title 로 단다
    rail.querySelectorAll('a').forEach(function (l) { var t = l.querySelector('.n b') || l.querySelector('.t > [aria-hidden]') || l.querySelector('.t') || l, h = l.querySelector('.hint'); l.title = t.textContent.trim() + (h && !h.hidden ? ', ' + h.textContent : ''); });
  }
  // 약관 개정 예고 배너(상태 n=upcoming에서만): 헤더 아래 한 줄, 닫으면 이 탭 세션 동안 숨김. 약관·동의·로그인 화면에는 띄우지 않는다.
  function revBar() {
    var o = document.getElementById('revbar'), gone = false;
    try { gone = sessionStorage.getItem('mw.rev.x') === '1'; } catch (e) {}
    var on = H && b.dataset.n === 'upcoming' && !gone && ['terms.html', 'consent.html', 'login.html'].indexOf(FILE) < 0;
    if (!on) { if (o) o.remove(); return; }
    if (o) return;
    o = document.createElement('div'); o.id = 'revbar'; o.className = 'notice revbar'; o.setAttribute('role', 'status');
    o.innerHTML = '<div class="wrap"><p class="small">약관이 곧 바뀌어요. 시행일 <span class="slot">날짜</span> <a href="terms.html?k=terms&v=new">자세히 보기</a></p><button class="btn ib" type="button" data-icon="x" data-label="개정 안내 닫기" data-revx>닫기</button></div>';
    H.insertAdjacentElement('afterend', o); if (window.mockIcons) window.mockIcons(o);
    o.querySelector('[data-revx]').addEventListener('click', function () { try { sessionStorage.setItem('mw.rev.x', '1'); } catch (e) {} o.remove(); });
  }
  function isGuest() { return ['state', 'auth', 's'].some(function (k) { return b.dataset[k] === 'guest'; }); }
  if (H) {
    var a = H.dataset.active || '', c = function (k) { return a === k ? ' aria-current="page"' : ''; };
    var live = '<span aria-hidden="true">LIVE</span><span class="sr">라이브</span>';
    var tabsOn = !document.body.hasAttribute('data-notabs') && (a === 'live' || a === 'videos');
    var hasRail = ['maintenance.html', 'consent.html'].indexOf(FILE) < 0; // 점검·재동의 게이트 화면에는 레일도 ≡ 도 두지 않는다
    H.innerHTML = '<div class="wrap">' + (hasRail ? '<button class="btn ib hbtn" id="menubtn" type="button" data-icon="menu" data-label="메뉴 열기" aria-expanded="false" aria-controls="rail">메뉴</button>' : '') +
      '<button class="btn ib hbtn railtoggle" type="button" data-icon="menu" data-label="왼쪽 메뉴" aria-controls="rail">왼쪽 메뉴</button>' +
      '<a class="brand" href="main.html">말씀ON</a>' +
      '<nav class="nav" aria-label="주 메뉴"><a href="main.html"' + c('live') + '>' + live + '</a><a href="videos.html"' + c('videos') + '>다시보기</a><a href="subscriptions.html"' + c('subs') + '>구독</a><a href="upcoming.html"' + c('up') + '>방송 예정</a></nav>' +
      '<form class="hsearch" role="search" action="search.html"><label class="sr" for="hq">검색</label><span class="hs-box"><button class="hs-go" type="submit" data-icon="search" data-label="검색"></button><input class="input" id="hq" type="search" name="q" autocomplete="off" placeholder="방송·목회자 검색"></span></form>' +
      '<div class="htools"><a class="btn ib hbtn hide-d srch" href="search.html" data-icon="search" data-label="검색">검색</a><button class="btn ib hbtn bellbtn" type="button" data-icon="bell" data-label="알림" aria-haspopup="dialog" aria-expanded="false" aria-controls="nfpop">알림</button>' +
      '<a class="btn hbtn actbtn" href="activity.html" data-icon="clock" data-label="내 활동" data-keep' + c('act') + '><span class="lbl">내 활동</span></a>' +
      '<a class="btn loginbtn" href="login.html" hidden>로그인</a>' +
      '<a class="btn hbtn hide-m me" href="my.html" data-icon="user" data-label="MY" data-keep' + c('my') + '><span class="lbl">MY</span></a></div></div>' +
      (tabsOn ? '<nav class="subtabs" aria-label="화면 구분"><a href="main.html"' + c('live') + '>' + live + '</a><a href="videos.html"' + c('videos') + '>다시보기</a></nav>' : '');
    H.className = 'topbar'; if (window.mockIcons) window.mockIcons(H);
    if (hasRail) { rail = buildRail(); wireNav(); }
    // 왼쪽 메뉴 접기: 이 기기에만 저장. 시청 화면은 들어오면 자동으로 접고 그 방문의 변경은 저장하지 않는다
    var RK = 'mw.rail.user', auto = FILE === 'live.html' || (FILE === 'videos.html' && q.get('v') === 'detail'), mini = auto;
    if (!auto) try { mini = localStorage.getItem(RK) === 'mini'; } catch (e) {}
    var rt = H.querySelector('.railtoggle'), paintMini = function () { b.classList.toggle('rail-mini', mini); rt.setAttribute('aria-expanded', String(!mini)); rt.title = mini ? '메뉴 펼치기' : '메뉴 접기'; };
    paintMini();
    rt.addEventListener('click', function () { mini = !mini; if (!auto) try { localStorage.setItem(RK, mini ? 'mini' : 'full'); } catch (e) {} paintMini(); });
    H.querySelectorAll('[data-keep]:not(.me)').forEach(function (e) { e.setAttribute('aria-label', e.dataset.label); });
    H.addEventListener('click', function (e) { var t = e.target.closest('.bellbtn'); if (t) openNf(t); });
    if (!document.body.hasAttribute('data-notabs')) {
      var T = document.createElement('nav'); T.className = 'bottombar'; T.setAttribute('aria-label', '하단 메뉴');
      var home = a === 'live' || a === 'videos' ? ' aria-current="page"' : '';
      T.innerHTML = '<a href="main.html"' + home + '>홈</a><a href="subscriptions.html"' + c('subs') + '>구독</a><a href="upcoming.html"' + c('up') + '>방송 예정</a><a href="my.html"' + c('my') + '>MY</a>';
      document.body.appendChild(T);
    }
  }
  if (q.get('theme')) document.documentElement.dataset.theme = q.get('theme');
  function render() {
    if (window.mockDerive) window.mockDerive(b);
    var guest = isGuest(), file = FILE, lg = file === 'login.html' ? 'login.html' : 'login.html?next=' + encodeURIComponent(file);
    var lb = document.querySelector('.loginbtn'), ab = document.querySelector('.actbtn');
    if (lb) { lb.hidden = !guest; lb.href = lg; }
    if (ab) ab.hidden = guest;
    railPaint(); revBar();
    var bell = document.querySelector('.bellbtn');
    if (bell) {
      bell.hidden = guest;
      var n = window.mockUnread ? window.mockUnread(b) : 3, cnt = bell.querySelector('.cnt'), t = n > 0 ? '알림, 안 읽음 ' + n + '개' : '알림';
      if (!cnt) { cnt = document.createElement('span'); cnt.className = 'cnt'; cnt.setAttribute('aria-hidden', 'true'); bell.appendChild(cnt); }
      cnt.textContent = n > 99 ? '99+' : (n > 0 ? String(n) : '');
      bell.setAttribute('aria-label', t); bell.title = t;
    }
    document.querySelectorAll('[data-show]').forEach(function (el) {
      var ok = el.dataset.show.split(' ').every(function (c) {
        var p = c.split('='), vals = p[1].split('|');
        return vals.indexOf(b.dataset[p[0]] || '') > -1;
      });
      el.hidden = !ok;
    });
    document.querySelectorAll('[data-set]').forEach(function (btn) {
      var on = String(btn.dataset.set.split(' ').every(function (c) { var p = c.split(':'); return b.dataset[p[0]] === p[1]; }));
      btn.setAttribute(btn.getAttribute('role') === 'tab' ? 'aria-selected' : 'aria-pressed', on);
    });
  }
  document.querySelectorAll('[data-default]').forEach(function (el) {
    el.dataset.default.split(' ').forEach(function (c) { var p = c.split(':'); b.dataset[p[0]] = p[1]; });
  });
  q.forEach(function (v, k) { if (k !== 'theme') b.dataset[k] = v; });
  if (!b.dataset.rail) b.dataset.rail = 'sub';
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-set]');
    if (t) { t.dataset.set.split(' ').forEach(function (c) { var p = c.split(':'); b.dataset[p[0]] = p[1]; }); render(); }
    var f = e.target.closest('[data-toggle]');
    if (f) { var on = f.getAttribute('aria-pressed') !== 'true'; f.setAttribute('aria-pressed', on); var o = f.dataset.on, off = f.dataset.off; if (o) { if (!f.dataset.icon) f.textContent = on ? o : off; else if (f.hasAttribute('data-keep')) f.lastChild.textContent = on ? o : off; } if (window.mockLabel) window.mockLabel(f); }
  });
  render();
  window.mockRender = render;
  if (q.get('nf') === 'open') { var bb = document.querySelector('.bellbtn'); if (bb && !bb.hidden) openNf(bb); } // 캡처용: 알림 팝오버를 연 채로 시작
})();

// 전체화면 보기(목업). 시청 화면(.live-grid)은 클래스 .is-fs 로 화면을 채우고 네이티브 전체화면은 있으면 얹는다(아이폰 Safari는 요소 전체화면 미지원).
// 앱은 뒤로가기로도 닫힌다(frontend/apps/user/src/fullscreen.ts). 실기기 동작은 검증 필요. 그 밖의 .stage/.pstage 는 네이티브 전체화면만 쓴다.
(function () {
  function nativeEl() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function exitNative() { if (nativeEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
  function label(on) { document.querySelectorAll('[data-fs]').forEach(function (b) { b.setAttribute('aria-label', on ? '전체화면 종료' : '전체화면으로 보기'); }); }
  function live(on) {
    var g = document.querySelector('.live-grid'); if (!g) return;
    g.classList.toggle('is-fs', on); document.body.style.overflow = on ? 'hidden' : ''; label(on);
    if (!on) exitNative();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-fs]'); if (!b) return;
    var box = b.closest('[data-fs-box]') || b.closest('.stage, .pstage'); if (!box) return;
    var isLive = box.classList.contains('live-grid');
    if (isLive && box.classList.contains('is-fs')) { live(false); return; }
    if (!isLive && nativeEl()) { exitNative(); return; }
    if (isLive) { if (window.mockCloseNav) window.mockCloseNav(); live(true); } // 열린 ≡ 사이드바가 있으면 먼저 닫는다
    var req = box.requestFullscreen || box.webkitRequestFullscreen;
    if (req) { var p = req.call(box); if (p && p.catch) p.catch(function () {}); }
    else if (!isLive) alert('이 브라우저는 요소 전체화면을 지원하지 않아요. (목업 안내)');
  });
  function changed() { if (document.querySelector('.live-grid')) { if (!nativeEl()) live(false); } else label(!!nativeEl()); }
  document.addEventListener('fullscreenchange', changed);
  document.addEventListener('webkitfullscreenchange', changed);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !document.querySelector('dialog[open]') && document.querySelector('.live-grid.is-fs')) live(false); });

  // 시청 화면: 보이는 높이(키보드 제외)와 상단 바 높이를 CSS 변수로. 채팅 입력 중에는 .kb
  function fit() {
    var g = document.querySelector('.live-grid'); if (!g) return;
    var bar = document.querySelector('.topbar'), vv = window.visualViewport;
    if (bar) g.style.setProperty('--tbh', bar.offsetHeight + 'px');
    if (!vv || Math.abs(vv.scale - 1) > 0.01) return;
    g.style.setProperty('--vvh', vv.height + 'px'); g.style.setProperty('--vvt', vv.offsetTop + 'px');
  }
  window.addEventListener('resize', fit); window.addEventListener('load', fit); fit();
  if (window.visualViewport) { window.visualViewport.addEventListener('resize', fit); window.visualViewport.addEventListener('scroll', fit); }
  function kb(e, on) { var i = e.target.closest('.live-grid .composer input'); if (i) i.closest('.live-grid').classList.toggle('kb', on); }
  document.addEventListener('focusin', function (e) { kb(e, true); });
  document.addEventListener('focusout', function (e) { kb(e, false); });
  document.addEventListener('pointerdown', function (e) { if (e.target.closest('.live-grid .composer .r button')) e.preventDefault(); });
})();

// 채팅 보기 방식(목업, 앱 LiveView.vue와 같은 규칙). 전체화면: over=영상 위 글자(SOOP식 외곽선, 입력 없음) → side=오른쪽 어두운 패널 → off=숨김 → over.
// 일반 화면은 채팅을 숨기지 않는다(늘 나란히, 사용자 지시 2026-11-30, 옛 일반 화면 키 mw.chat.view는 지운다). 전체화면 선택만 mw.chat.view.fs에 기억한다. 전체화면 기본은 영상 위 글자, 세로 폰(767 이하)만 나란히(위아래)
(function () {
  var NAME = { side: '나란히', over: '영상 위 글자', off: '숨김' }, FS_NEXT = { over: 'side', side: 'off', off: 'over' }, fsView = null;
  var portrait = window.matchMedia('(orientation: portrait) and (max-width: 767px)');
  try { localStorage.removeItem('mw.chat.view'); var f = localStorage.getItem('mw.chat.view.fs'); if (/^(side|over|off)$/.test(f)) fsView = f; } catch (e) { /* 저장소 없음 */ }
  function apply() {
    var g = document.querySelector('.live-grid'), b = g && g.querySelector('[data-chat-toggle]'); if (!b) return;
    var fs = g.classList.contains('is-fs'), shown = fs ? fsView || (portrait.matches ? 'side' : 'over') : 'side';
    var next = fs ? FS_NEXT[shown] : 'side';
    g.classList.toggle('chat-off', shown === 'off'); g.classList.toggle('chat-over', shown === 'over');
    b.dataset.view = shown; b.dataset.next = next;
    b.setAttribute('aria-label', '채팅 보기: ' + NAME[shown] + '. 누르면 ' + NAME[next]);
    b.title = '채팅 ' + NAME[shown] + ' (누르면 ' + NAME[next] + ')';
    var p = b.querySelectorAll('path'); p[0].setAttribute('fill', shown === 'over' ? 'currentColor' : 'none'); p[1].style.display = shown === 'off' ? '' : 'none';
    var l = g.querySelector('#p-chat .list[role="log"]'); if (l) l.tabIndex = shown === 'over' ? -1 : 0; // 영상 위 글자는 스크롤 포커스 없음
  }
  function set(v) { // 전체화면에서만 불린다(일반 화면에는 채팅 버튼·× 가 없다)
    fsView = v; try { localStorage.setItem('mw.chat.view.fs', v); } catch (er) { /* 저장 못 해도 동작 */ }
    apply();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-chat-toggle]'), x = e.target.closest('[data-chat-close]');
    if (b) set(b.dataset.next || 'off');
    // 패널의 × 는 숨김으로(영상 위 글자 아님). 포커스는 영상 위 채팅 버튼으로
    if (x) { set('off'); x.closest('.live-grid').querySelector('[data-chat-toggle]').focus(); }
  });
  // 전체화면이 바뀌면(.is-fs) 보기를 다시 계산한다
  var g = document.querySelector('.live-grid'); if (g) new MutationObserver(apply).observe(g, { attributes: true, attributeFilter: ['class'] });
  portrait.addEventListener('change', apply);
  // 전체화면 위 정보 줄·아래 막대 보였다 사라지기: 3초 입력이 없으면 .idle. 일시정지·방송 중 아님·키보드 포커스가 영상 안에 있으면 숨기지 않는다. 터치는 영상을 탭해 전환
  if (g) {
    var idleT, play = g.querySelector('.pbar [data-toggle]');
    var canIdle = function () {
      var a = document.activeElement;
      return g.classList.contains('is-fs') && document.body.dataset.stage === 'ok' && play && play.getAttribute('aria-pressed') === 'true' && !(a && a.closest('.stage') && a.matches(':focus-visible'));
    };
    var wake = function () { clearTimeout(idleT); g.classList.remove('idle'); idleT = setTimeout(function () { if (canIdle()) g.classList.add('idle'); }, 3000); };
    g.addEventListener('pointermove', function (e) { if (e.pointerType !== 'touch') wake(); });
    g.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch' && g.classList.contains('is-fs') && e.target.closest('.stage') && !e.target.closest('button, a')) { if (g.classList.contains('idle')) wake(); else if (canIdle()) { clearTimeout(idleT); g.classList.add('idle'); } return; }
      wake();
    });
    g.addEventListener('keydown', wake); g.addEventListener('focusin', wake);
    new MutationObserver(function () { if (!g.classList.contains('is-fs')) { clearTimeout(idleT); idleT = 0; if (g.classList.contains('idle')) g.classList.remove('idle'); /* remove 는 없어도 변경으로 쳐져 관찰자가 무한 반복한다 */ } else if (!idleT) wake(); }).observe(g, { attributes: true, attributeFilter: ['class'] });
  }
  // 새 메시지 띠(목업): 누르면 맨 아래로(움직임 줄이기 설정이면 즉시), 띠를 숨기고 포커스는 목록으로. 알림(#nb-say)은 띠가 나타날 때 한 번, 숨으면 비운다
  var nb = document.querySelector('[data-newbar]'), say = document.getElementById('nb-say');
  if (nb) {
    nb.addEventListener('click', function () {
      var l = document.querySelector('#p-chat .list[role="log"]');
      l.scrollTo({ top: l.scrollHeight, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      nb.hidden = true; l.focus();
    });
    var vis = false, sync = function () { if (vis === !nb.hidden) return; vis = !nb.hidden; say.textContent = vis ? '새 메시지가 있어요' : ''; };
    new MutationObserver(sync).observe(nb, { attributes: true, attributeFilter: ['hidden'] }); sync();
  }
  // 닉네임 색: 같은 사람은 늘 같은 색(앱은 senderKey, 목업은 닉네임으로 같은 해시 % 6)
  document.querySelectorAll('#p-chat .msg').forEach(function (m) {
    var w = m.querySelector('.who'); if (!w) return;
    var k = w.firstChild.textContent.trim(), h = 0;
    for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) >>> 0;
    m.setAttribute('data-nc', h % 6);
  });
  apply();
})();

// 채팅 접기(2026-12-03): 일반 화면에서 오른쪽 채팅 열을 접고 영상 오른쪽 가장자리의 "채팅 열기" 탭으로 연다. 전체화면(.is-fs)은 위 3모드가 우선이라 접힘 규칙을 무시한다(CSS).
// 저장: localStorage mw.chat.collapse=1(열면 키 삭제), 전체화면 선택 mw.chat.view.fs와 독립. 앱은 LiveView.vue 가 같은 규칙. 새 메시지 수(채팅+후원)는 목업 막대의 fn·fd 로 만든다.
(function () {
  var g = document.querySelector('.live-grid'), side = document.getElementById('chat-side'), body = document.body; if (!g || !side) return;
  var KEY = 'mw.chat.collapse', fb = g.querySelector('[data-chat-fold]'), ob = g.querySelector('[data-chat-open]'), pill = ob.querySelector('.co-n'), say = document.getElementById('co-say'), prev = 0, fold = false;
  try { fold = localStorage.getItem(KEY) === '1'; } catch (e) { /* 저장소 없음 */ }
  if (body.dataset.fold === '1') fold = true; // 캡처용 쿼리 ?fold=1
  function count() { return fold ? (+body.dataset.fn || 0) + (+body.dataset.fd || 0) : 0; }
  function paint() {
    var n = count(), d = fold ? +body.dataset.fd || 0 : 0, t = n > 99 ? '99+' : String(n);
    g.classList.toggle('chat-fold', fold); fb.setAttribute('aria-expanded', String(!fold));
    pill.textContent = n ? t : '';
    var l = n ? '채팅 열기, 새 메시지 ' + (n > 99 ? '99개 이상' : n + '개') + (d ? '(후원 ' + d + '개 포함)' : '') : '채팅 열기';
    ob.setAttribute('aria-label', l); ob.title = l;
    // 접힌 동안 숨은 알림: 0→1이면 "새 메시지가 있어요", 이후 10건 단위
    if (!fold || !n) say.textContent = ''; else if (!prev) say.textContent = '새 메시지가 있어요'; else if (Math.floor(n / 10) > Math.floor(prev / 10)) say.textContent = '새 메시지 ' + (n > 99 ? '99개 이상' : n + '개');
    prev = n;
  }
  function set(on) { // 사용자가 누를 때만
    fold = on; try { if (on) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch (e) { /* 저장 못 해도 동작 */ }
    if (!on) { body.dataset.fn = '0'; body.dataset.fd = '0'; if (window.mockRender) window.mockRender(); }
    paint(); var t = on ? ob : document.getElementById('h-chat'); if (t) t.focus();
  }
  fb.addEventListener('click', function () { set(true); });
  ob.addEventListener('click', function () { set(false); });
  new MutationObserver(paint).observe(body, { attributes: true, attributeFilter: ['data-fn', 'data-fd'] });
  paint();
})();

// 공유 시트(목업): [data-share="제목 · 방송국"] 버튼이 <dialog>를 연다. 상태는 body data-sh = ok|copyfail|linkfail|restricted (쿼리 ?sh=). OS 공유 지원 기기는 이 화면 대신 OS 시트가 열린다.
(function () {
  var dlg, opener, timer;
  function build() {
    dlg = document.createElement('dialog'); dlg.setAttribute('aria-labelledby', 'sh-t');
    dlg.innerHTML = '<h2 id="sh-t" tabindex="-1">공유하기</h2><p class="muted small" id="sh-m" style="margin-top:4px"></p>' +
      '<label class="field" id="sh-f" style="margin-top:12px"><span class="label">링크</span><input class="input" id="sh-u" readonly value="https://malsseumon.example/s/샘플"></label>' +
      '<p class="err" id="sh-e" role="alert" hidden>복사하지 못했어요. 링크를 길게 눌러 직접 복사해 주세요</p>' +
      '<div class="notice danger" id="sh-x" role="alert" hidden style="margin-top:12px"><strong>링크를 만들지 못했어요</strong><p style="margin-top:8px"><button class="btn" type="button" id="sh-r">다시 시도</button></p></div>' +
      '<button class="btn primary block" type="button" id="sh-c" style="margin-top:12px">링크 복사</button><p class="sr" role="status" id="sh-s"></p>' +
      '<p class="help" id="sh-h">링크를 받은 사람이 볼 수 있는지는 방송의 공개 범위와 로그인 상태에 따라 달라요.</p>' +
      '<div class="notice" id="sh-n" hidden style="margin-top:12px"><p>이 방송은 권한이 있는 사람만 볼 수 있어요. 링크를 받아도 권한이 없으면 볼 수 없어요.</p></div>' +
      '<div class="row" style="margin-top:20px;justify-content:flex-end"><button class="btn" type="button" id="sh-k">닫기</button></div>';
    document.body.appendChild(dlg);
    dlg.querySelector('#sh-k').onclick = function () { dlg.close(); };
    dlg.addEventListener('close', function () { clearTimeout(timer); if (opener) opener.focus(); });
    dlg.querySelector('#sh-r').onclick = function () { document.body.dataset.sh = 'ok'; if (window.mockRender) window.mockRender(); paint(); };
    dlg.querySelector('#sh-c').onclick = function () {
      var c = dlg.querySelector('#sh-c'), s = document.body.dataset.sh, u = dlg.querySelector('#sh-u');
      if (s === 'copyfail') { dlg.querySelector('#sh-e').hidden = false; u.focus(); u.select(); return; }
      c.textContent = '복사했어요'; dlg.querySelector('#sh-s').textContent = '복사했어요';
      clearTimeout(timer); timer = setTimeout(function () { c.textContent = '링크 복사'; dlg.querySelector('#sh-s').textContent = ''; }, 3000);
    };
  }
  function paint() {
    var s = document.body.dataset.sh || 'ok', q = function (i) { return dlg.querySelector(i); };
    q('#sh-f').hidden = s === 'linkfail'; q('#sh-x').hidden = s !== 'linkfail'; q('#sh-c').disabled = s === 'linkfail';
    q('#sh-e').hidden = true; q('#sh-n').hidden = s !== 'restricted'; q('#sh-h').hidden = s === 'restricted';
    q('#sh-c').textContent = '링크 복사'; q('#sh-s').textContent = '';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-share]'); if (!b) return;
    if (!dlg) build(); opener = b; dlg.querySelector('#sh-m').textContent = b.dataset.share; paint(); dlg.showModal(); dlg.querySelector('#sh-t').focus();
  });
})();

// 신고 접수 대화상자(목업): [data-report="대상 문구"] 버튼 또는 채팅 ⋯ 메뉴([data-msg-menu])의 '신고'가 <dialog>를 연다. 상태는 body data-rp = ok|sending|done|dup|nokind|fail|gone|guest|limited (쿼리 ?rp=). 비회원 채팅(chat=guest)은 항상 guest.
(function () {
  var dlg, mdlg, opener, forced, going;
  var R = ['외부 후원 유도(계좌·연락처·링크)', '저작권 침해', '사칭', '욕설·혐오·괴롭힘', '허위 정보', '기타'];
  var RD = ['외부 후원 유도(계좌·연락처·링크)', '사칭', '욕설·혐오·괴롭힘', '기타']; // 후원 메시지: 저작권·스팸·도배 뺌, TTS 별도 항목 없음. 전체가 사용자 결정 전
  var RC = ['외부 후원 유도(계좌·연락처·링크)', '사칭', '욕설·혐오·괴롭힘', '스팸·도배', '기타']; // 채팅 기본안: 저작권 침해 뺌. 목록 전체가 사용자 결정 전
  function q(i) { return dlg.querySelector(i); }
  function back(b) { var t = b && b.isConnected && b.offsetParent ? b : document.getElementById('h-chat'); if (t) t.focus(); }
  function backdrop(d) { d.addEventListener('click', function (e) { if (e.target !== d) return; var r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); }); }
  function build() {
    dlg = document.createElement('dialog'); dlg.className = 'sheet'; dlg.setAttribute('aria-labelledby', 'rp-t');
    dlg.innerHTML = '<h2 id="rp-t" tabindex="-1">신고하기</h2><div class="muted small" id="rp-m" style="margin-top:4px"></div>' +
      '<div id="rp-res" role="status"></div>' +
      '<form id="rp-f" onsubmit="return false"><fieldset style="border:0;padding:0;margin:12px 0 0" aria-describedby="rp-e"><legend style="font-weight:700;color:var(--strong)">신고 사유 <span class="slot">사유 목록 사용자 결정 전</span></legend>' +
      '<div id="rp-rs"></div><p class="err" id="rp-e" hidden>신고 사유를 선택해 주세요.</p></fieldset>' +
      '<div class="field" id="rp-o" hidden style="margin-top:8px"><label class="label" for="rp-x">자세한 내용</label><textarea class="textarea" id="rp-x" aria-describedby="rp-xh"></textarea><p class="help" id="rp-xh">계좌번호 등 개인정보는 쓰지 마세요.</p></div>' +
      '<div id="rp-chat" hidden style="margin-top:12px"><p class="help" id="rp-ch"></p><p class="help">신고한 메시지와 신고 내용의 보관 기간: <span class="slot">보존 기간</span></p></div>' +
      '<div class="field" id="ev" style="margin-top:12px"><span class="label" id="ev-l">내가 올린 증빙 (선택)</span>' +
      '<p class="help">화면 캡처 등 신고 내용을 보여 주는 파일이에요. 형식 <span class="slot">형식</span>, 최대 <span class="slot">개수</span>개, 한 개당 <span class="slot">크기</span></p>' +
      '<label class="btn block ev-pick" id="ev-pick" style="margin-top:8px">파일 선택<input class="sr" type="file" multiple id="ev-in" aria-label="파일 선택, 내가 올린 증빙"></label>' +
      '<p class="help" id="ev-full" hidden>더 올릴 수 없어요(<span class="slot">개수</span>개). 삭제한 뒤 추가할 수 있어요.</p>' +
      '<p class="help">신고 내용과 관계없는 다른 사람의 얼굴, 연락처, 계좌번호, 주소가 보이면 가려서 올려 주세요. <span class="slot">보관 기간·열람 범위 안내 문구 법무 확인 전</span> <span class="slot">수집 동의 문구 법무 확인 전</span></p>' +
      '<ul class="plain ev-list" id="ev-list" aria-label="첨부한 증빙 목록" hidden></ul><p class="sr" id="ev-live" role="status"></p>' +
      '<div class="mockbar" style="margin-top:8px"><div class="group"><b>증빙 목업</b><button type="button" data-ev-add="up">올리는 중</button><button type="button" data-ev-add="ok">첨부됨</button><button type="button" data-ev-add="bad1">형식 거절</button><button type="button" data-ev-add="bad2">크기 거절</button><button type="button" data-ev-add="fail">실패</button><button type="button" id="ev-lim" aria-pressed="false">개수 한도</button></div></div></div>' +
      '<p class="help" style="margin-top:12px"><span class="slot">신고자 공개 여부 안내</span></p>' +
      '<p class="help" style="margin-top:4px">접수된 신고는 운영자가 검토해요. 바로 처리되지 않을 수 있고, 결과와 시점은 달라질 수 있어요.</p><p class="help" id="rp-h">신고 사유를 선택해 주세요.</p>' +
      '<div class="notice" id="ev-esc" role="alert" hidden style="margin-top:12px"><strong>올리는 중인 파일이 있어요</strong><p>지금 닫으면 신고가 접수되지 않아요.</p><p class="row" style="margin-top:8px"><button class="btn" type="button" id="ev-stay">계속 올리기</button><button class="btn" type="button" id="ev-quit">그만두고 닫기</button></p></div>' +
      '<div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn" type="button" id="rp-c">취소</button><button class="btn primary" type="submit" id="rp-s" disabled>신고 접수</button></div></form>';
    document.body.appendChild(dlg);
    backdrop(dlg);
    dlg.addEventListener('close', function () { back(opener); });
    q('#rp-c').onclick = evClose;
    dlg.addEventListener('cancel', function (e) { if (evBusy()) { e.preventDefault(); evClose(); } });
    q('#ev-stay').onclick = function () { q('#ev-esc').hidden = true; q('#rp-c').focus(); };
    q('#ev-quit').onclick = function () { dlg.close(); };
    evBind();
    dlg.addEventListener('change', function (e) {
      if (e.target.name !== 'rpk') return;
      q('#rp-o').hidden = e.target.value !== 'etc'; q('#rp-s').disabled = false; q('#rp-h').hidden = true; q('#rp-e').hidden = true; evSync();
    });
    q('#rp-f').addEventListener('submit', function () {
      if (q('#rp-s').getAttribute('aria-disabled') === 'true') return;
      if (!q('input[name=rpk]:checked')) { q('#rp-e').hidden = false; return; }
      if ((forced || document.body.dataset.rp || 'ok') === 'ok') document.body.dataset.rp = 'done';
      paint();
    });
  }
  // 증빙(목업): 행 상태 li[data-ev] = up|ok|bad|fail. 실제 업로드는 없다. 파일 선택은 잠시 뒤 첨부됨으로 바뀌고, 목업 버튼은 그 상태에 머문다.
  var EV_MAX = 3, EV_MS = 1500, evN = 0, evLim = false; // 목업 내부 값. 화면에는 .slot으로만 보인다
  function evSay(t) { q('#ev-live').textContent = t; }
  function evBusy() { return !q('#rp-f').hidden && !!q('#ev-list [data-ev="up"]'); }
  function evClose() { if (!evBusy()) return dlg.close(); q('#ev-esc').hidden = false; q('#ev-stay').focus(); }
  function evSync() {
    var L = q('#ev-list'), n = function (s) { return L.querySelectorAll('[data-ev="' + s + '"]').length; };
    var up = n('up'), fail = n('fail'), full = evLim || up + n('ok') + fail >= EV_MAX; // 거절(bad) 행은 개수에 넣지 않는다
    var kind = !!q('input[name=rpk]:checked'), h = q('#rp-h'), b = q('#rp-s'), pick = q('#ev-pick');
    L.hidden = !L.children.length;
    q('#ev-in').disabled = full; q('#ev-full').hidden = !full;
    if (full) pick.setAttribute('aria-disabled', 'true'); else pick.removeAttribute('aria-disabled');
    b.disabled = !kind;
    if (up) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled');
    h.textContent = up ? '파일을 올리는 중이에요. 다 올라가면 접수할 수 있어요.' : !kind ? '신고 사유를 선택해 주세요.' : fail ? '올리지 못한 파일 ' + fail + '개는 빼고 접수돼요.' : '';
    h.hidden = !h.textContent;
    if (!up) q('#ev-esc').hidden = true;
  }
  function evAdd(name, k, auto) {
    if (q('#ev-in').disabled) return evSay('더 올릴 수 없어요');
    var li = document.createElement('li'); li.className = 'item ev-row'; li.dataset.name = name;
    if (k.indexOf('bad') === 0) { li.dataset.why = k; k = 'bad'; }
    q('#ev-list').appendChild(li); evSet(li, k, auto);
  }
  function evSet(li, s, auto) {
    var n = li.dataset.name, had = li.contains(document.activeElement), size = '<span class="muted small"><span class="slot">파일 크기</span></span>';
    var B = function (d, t, al, ic) { return '<button class="btn" type="button" data-ev-do="' + d + '" data-al="' + al + '"' + (ic ? ' data-icon="x"' : '') + '>' + t + '</button>'; };
    li.dataset.ev = s;
    li.innerHTML = '<span class="ev-name"></span><span class="ev-meta">' + {
      up: size + '<span class="ev-st">올리는 중</span><progress></progress>', ok: size + '<span class="ev-st">첨부됨</span>',
      bad: '<span class="err">이 파일은 올릴 수 없어요: ' + (li.dataset.why === 'bad2' ? '크기 <span class="slot">크기</span> 초과' : '형식이 <span class="slot">형식</span> 아님') + '</span>',
      fail: size + '<span class="err" role="alert">올리지 못했어요</span>' }[s] + '</span><span class="ev-act">' + {
      up: B('rm', '취소', '올리기 취소'), ok: B('rm', '삭제', '삭제'), bad: B('rm', '닫기', '안내 닫기', 1),
      fail: B('retry', '다시 시도', '다시 올리기') + B('rm', '삭제', '삭제') }[s] + '</span>' +
      (s === 'fail' ? '<span class="help ev-wide">증빙 없이도 접수할 수 있어요.</span>' : '');
    var nm = li.firstChild, p = li.querySelector('progress'); nm.textContent = n; nm.title = n; if (p) p.setAttribute('aria-label', n);
    if (window.mockIcons) window.mockIcons(li);
    li.querySelectorAll('[data-al]').forEach(function (b) { b.setAttribute('aria-label', n + ' ' + b.dataset.al); if (b.title) b.title = b.dataset.al; });
    if (had) li.querySelector('.ev-act .btn:last-child').focus();
    var say = { up: ' 올리는 중', ok: ' 올렸어요', bad: ' 올릴 수 없는 파일이에요' }[s]; if (say) evSay(n + say); // 실패는 행의 role=alert가 읽는다
    if (auto) setTimeout(function () { if (li.isConnected && li.dataset.ev === 'up') evSet(li, 'ok'); }, EV_MS);
    evSync();
  }
  function evBind() {
    q('#ev-in').addEventListener('change', function (e) {
      Array.prototype.forEach.call(e.target.files, function (f) { evAdd(f.name, 'up', 1); }); // 형식·크기 검사는 정책 값이 없어 하지 않는다(거절은 목업 버튼으로 본다)
      e.target.value = '';
    });
    dlg.addEventListener('click', function (e) {
      var a = e.target.closest('[data-ev-add]'), r = e.target.closest('[data-ev-do]');
      if (e.target.closest('#ev-lim')) { evLim = !evLim; q('#ev-lim').setAttribute('aria-pressed', evLim); evSync(); }
      if (a) evAdd('증빙 파일 (샘플) ' + (++evN), a.dataset.evAdd);
      if (!r) return;
      var li = r.closest('li'), nx = li.nextElementSibling, n = li.dataset.name, was = li.dataset.ev;
      if (r.dataset.evDo === 'retry') return evSet(li, 'up', 1);
      li.remove(); evSync();
      evSay(n + (was === 'up' ? ' 올리기를 취소했어요' : was === 'bad' ? ' 안내를 닫았어요' : ' 삭제했어요'));
      // 포커스: 다음 행의 삭제 버튼, 없으면 파일 선택(한도로 꺼져 있으면 제목)
      ((nx && nx.querySelector('.ev-act .btn:last-child')) || (!q('#ev-in').disabled && q('#ev-in')) || q('#rp-t')).focus();
    });
  }
  function paint() {
    var s = forced || document.body.dataset.rp || 'ok', res = q('#rp-res'), f = q('#rp-f'), btn = q('#rp-s');
    var link = '<p style="margin-top:8px"><a href="reports.html">내 신고 보기</a></p>', evn = dlg.querySelectorAll('#ev-list [data-ev="ok"]').length;
    var msg = { done: '<strong>신고를 접수했어요</strong><p>' + (evn ? '첨부 ' + evn + '개 포함. ' : '') + '처리 상태는 내 신고에서 볼 수 있어요.</p>' + link,
      dup: '<strong>이미 신고한 내용이에요</strong>' + link, limited: '<strong>지금은 신고할 수 없어요</strong><p>신고하려면 <span class="slot">제한 조건</span>이 필요해요.</p>', gone: '<strong>이미 사라진 내용이에요</strong>',
      guest: '<strong>로그인하면 신고할 수 있어요</strong><p style="margin-top:8px"><a class="btn primary" href="login.html?next=' + encodeURIComponent(location.pathname.split('/').pop() || 'main.html') + '">로그인</a></p>',
      fail: '<strong>신고를 접수하지 못했어요</strong><p style="margin-top:8px"><button class="btn" type="button" id="rp-r">다시 시도</button></p>' }[s];
    res.className = msg ? (s === 'fail' ? 'notice danger' : 'notice') : ''; res.style.marginTop = msg ? '12px' : ''; res.innerHTML = msg || '';
    res.setAttribute('role', s === 'fail' ? 'alert' : 'status');
    f.hidden = ['done', 'dup', 'gone', 'guest', 'limited'].indexOf(s) > -1;
    btn.textContent = s === 'sending' ? '접수하는 중' : '신고 접수'; btn.setAttribute('aria-busy', s === 'sending');
    if (s === 'sending') btn.disabled = true;
    q('#rp-e').hidden = s !== 'nokind'; if (s === 'nokind') q('#rp-h').hidden = true;
    var r = q('#rp-r'); if (r) r.onclick = function () { document.body.dataset.rp = 'ok'; paint(); };
    if (f.hidden && !q('#rp-k')) { var k = document.createElement('div'); k.id = 'rp-k'; k.className = 'row'; k.style.cssText = 'margin-top:16px;justify-content:flex-end'; k.innerHTML = '<button class="btn" type="button">닫기</button>'; k.firstChild.onclick = function () { dlg.close(); }; res.after(k); }
    var k2 = q('#rp-k'); if (k2) k2.hidden = !f.hidden;
  }
  function openReport(b, chat) {
    if (!dlg) build(); opener = b;
    forced = chat && document.body.dataset.chat === 'guest' ? 'guest' : null;
    var m = q('#rp-m'); m.textContent = '';
    if (chat) {
      var h = document.createElement('div'); h.append((chat.kind === 'don' ? '후원 메시지 · ' : '채팅 메시지 · ') + chat.nick + ' · '); var sl = document.createElement('span'); sl.className = 'slot'; sl.textContent = '보낸 시각'; h.append(sl);
      var bq = document.createElement('blockquote'); bq.className = 'rp-q'; bq.textContent = chat.text; m.append(h, bq);
    } else m.textContent = b.dataset.report;
    q('#rp-chat').hidden = !chat;
    if (chat) q('#rp-ch').textContent = chat.kind === 'don' ? '신고하는 후원 메시지의 작성자, 내용, 보낸 시각과 해당 후원 기록이 신고와 함께 접수돼요.' : '신고하는 메시지의 작성자, 내용, 보낸 시각이 신고와 함께 접수돼요.';
    var L = chat ? (chat.kind === 'don' ? RD : RC) : R;
    q('#rp-rs').innerHTML = L.map(function (r, i) { return '<label class="check"><input type="radio" name="rpk" value="' + (i === L.length - 1 ? 'etc' : i) + '"><span>' + r + '</span></label>'; }).join('');
    q('#rp-o').hidden = true; q('#rp-s').disabled = true; q('#rp-h').hidden = false;
    q('#ev-list').innerHTML = ''; evLim = false; q('#ev-lim').setAttribute('aria-pressed', 'false'); q('#ev-live').textContent = ''; evSync();
    paint(); dlg.showModal(); q('#rp-t').focus();
  }
  function openMenu(b) {
    var nick = b.dataset.nick, text = b.dataset.text;
    if (!mdlg) {
      mdlg = document.createElement('dialog'); mdlg.className = 'sheet'; mdlg.setAttribute('aria-labelledby', 'mn-t');
      mdlg.innerHTML = '<p id="mn-t" style="font-weight:700;color:var(--strong)"><span id="mn-n"></span> <span id="mn-k">메시지</span></p><p class="muted small ellipsis" id="mn-b"></p>' +
        '<p style="margin-top:8px"><button class="btn mn-bad block" type="button" id="mn-r" data-icon="flag" data-keep>신고</button></p><p><button class="btn block" type="button" id="mn-x">닫기</button></p>';
      document.body.appendChild(mdlg); if (window.mockIcons) window.mockIcons(mdlg); backdrop(mdlg);
      mdlg.querySelector('#mn-x').onclick = function () { mdlg.close(); };
      mdlg.querySelector('#mn-r').onclick = function () { going = true; mdlg.close(); going = false; openReport(opener, { nick: opener.dataset.nick, text: opener.dataset.text, kind: opener.dataset.kind }); };
      mdlg.addEventListener('close', function () { if (!going) back(opener); });
    }
    opener = b; mdlg.querySelector('#mn-n').textContent = nick; mdlg.querySelector('#mn-k').textContent = b.dataset.kind === 'don' ? '후원 메시지' : '메시지'; mdlg.querySelector('#mn-b').textContent = text;
    mdlg.showModal(); mdlg.querySelector('#mn-r').focus();
  }
  document.addEventListener('click', function (e) {
    var m = e.target.closest('[data-msg-menu]'); if (m) return openMenu(m);
    var b = e.target.closest('[data-report]'); if (!b) return;
    openReport(b, null);
  });
})();
