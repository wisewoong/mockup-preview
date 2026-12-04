// 이모지판(2026-12-04): 입력칸 옆 😊 버튼([data-emoji-for="입력칸 선택자"])이 body 의 팝오버 #empop 하나를 같이 연다. 앱은 packages/shared EmojiPicker.vue 가 같은 동작.
// 데이터·이름은 emoji-data.js(emoji.ts 에서 생성). 최근 사용은 이 기기 localStorage mw.emoji.recent 에만 둔다(서버 저장 없음).
// 글자 수 한도는 입력칸의 data-max(목업 샘플 값). 앱은 서버 응답(채팅)을 쓰고, 댓글·후원 한도는 아직 서버에 없다.
(function () {
  var D = window.MW_EMOJI, KEY = 'mw.emoji.recent', N = 16, COLS = 8;
  if (!D) return;
  var bare = function (s) { return s.replace(/️/g, ''); };
  var nameOf = function (c) { return D.names[bare(c)] || c; };
  var count = function (s) { return Array.from(s).length; };
  var mem = [];
  try { var v = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(v)) mem = v.slice(0, N); } catch (e) { /* 저장소 없음 */ }
  function remember(c) { mem = [c].concat(mem.filter(function (x) { return x !== c; })).slice(0, N); try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { /* 메모리만 */ } }

  var pop = null, opener = null, target = null, cur = 0, poll = 0, rov = { r: 0, m: 0 };
  function cell(c, k, i) { return '<button type="button" class="em-c" data-c="' + c + '" aria-label="' + nameOf(c) + '" tabindex="' + (rov[k] === i ? 0 : -1) + '">' + c + '</button>'; }
  function paint(focusTab) {
    var g = D.groups[cur], recent = pop.recent;
    pop.querySelector('.em-recent').hidden = !recent.length;
    pop.querySelector('.em-recent .em-grid').innerHTML = recent.map(function (c, i) { return cell(c, 'r', i); }).join('');
    pop.querySelector('.em-tabs').innerHTML = D.groups.map(function (x, i) { return '<button type="button" class="chip" role="tab" aria-selected="' + (i === cur) + '" tabindex="' + (i === cur ? 0 : -1) + '" data-emtab="' + i + '">' + x.label + '</button>'; }).join('');
    var m = pop.querySelector('.em-main'); m.setAttribute('aria-label', g.label); m.innerHTML = g.items.map(function (c, i) { return cell(c, 'm', i); }).join('');
    if (focusTab) pop.querySelector('[data-emtab="' + cur + '"]').focus();
  }
  function build() {
    pop = document.createElement('dialog'); pop.id = 'empop'; pop.className = 'empop'; pop.setAttribute('aria-label', '이모지 선택');
    pop.innerHTML = '<div class="em-recent" hidden><p class="em-h muted small">최근</p><div class="em-grid" role="group" aria-label="최근 사용"></div></div><div class="em-tabs" role="tablist" aria-label="이모지 묶음"></div><div class="em-grid em-main" role="group"></div><p class="em-msg small" role="status"></p><span class="sr" role="status" aria-live="polite" id="em-say"></span>';
    document.body.appendChild(pop);
    // 칸·탭을 눌러도 입력칸의 포커스(모바일 키보드)를 뺏지 않는다
    ['pointerdown', 'mousedown'].forEach(function (ev) { pop.addEventListener(ev, function (e) { if (e.target.closest('button')) e.preventDefault(); }); });
    pop.addEventListener('click', function (e) {
      var c = e.target.closest('.em-c'), t = e.target.closest('[data-emtab]');
      if (c) insert(c.dataset.c); else if (t) { cur = +t.dataset.emtab; rov.m = 0; paint(e.detail === 0); }
    });
    pop.addEventListener('keydown', onKey);
    pop.addEventListener('close', function () { clearInterval(poll); if (opener) opener.setAttribute('aria-expanded', 'false'); });
  }
  function insert(c) {
    var t = target, msg = pop.querySelector('.em-msg'); if (!t || t.disabled) return;
    var s = t.selectionStart == null ? t.value.length : t.selectionStart, e = t.selectionEnd == null ? s : t.selectionEnd;
    var next = t.value.slice(0, s) + c + t.value.slice(e), max = +t.dataset.max || 0;
    if (max && count(next) > max) { msg.textContent = '더 이상 입력할 수 없어요(최대 ' + max + '자)'; return; }
    msg.textContent = ''; t.value = next; var p = s + c.length; t.setSelectionRange(p, p);
    t.dispatchEvent(new Event('input', { bubbles: true }));
    remember(c); document.getElementById('em-say').textContent = nameOf(c) + ' 입력됨'; // 최근 줄은 다음에 열 때 갱신한다(누르는 중 격자가 움직이지 않게)
  }
  function place() {
    if (!pop || !pop.open) return;
    var r = opener.getBoundingClientRect(), vv = window.visualViewport, vh = vv ? vv.height : innerHeight, top = vv ? vv.offsetTop : 0;
    pop.style.bottom = (innerHeight - r.top + 8) + 'px';
    pop.style.maxHeight = Math.max(120, Math.min(vh * 0.6, r.top - top - 16)) + 'px';
    pop.style.left = Math.max(12, Math.min(r.left, innerWidth - pop.offsetWidth - 12)) + 'px';
  }
  function close(back) {
    if (!pop || !pop.open) return;
    pop.close(); if (back && target && !target.disabled) target.focus();
  }
  function open(btn, byKey) {
    target = document.querySelector(btn.dataset.emojiFor); if (!target || target.disabled) return;
    if (!pop) build();
    var fe = document.fullscreenElement || document.webkitFullscreenElement; (fe && fe !== document.documentElement ? fe : document.body).appendChild(pop); // 전체화면 중에는 그 안에 둬야 보인다
    opener = btn; cur = 0; rov = { r: 0, m: 0 }; pop.recent = mem.slice();
    pop.querySelector('.em-msg').textContent = ''; document.getElementById('em-say').textContent = '';
    var had = document.activeElement; paint(); btn.setAttribute('aria-expanded', 'true'); pop.show(); place();
    if (!byKey && had && had !== document.body) had.focus({ preventScroll: true }); // show() 가 첫 버튼으로 옮긴 포커스를 되돌린다(키보드 유지)
    if (byKey) (pop.querySelector('.em-recent:not([hidden]) .em-c') || pop.querySelector('.em-main .em-c')).focus();
    clearInterval(poll); poll = setInterval(function () { // 입력칸이 사라지거나(채팅 접기·상태 전환) 잠기면 닫는다
      if (!opener.offsetParent || getComputedStyle(opener).visibility === 'hidden' || opener.disabled || target.disabled) close(false);
    }, 250);
  }
  function onKey(e) {
    var k = e.key, c = e.target.closest('.em-c'), t = e.target.closest('[data-emtab]');
    if (t && (k === 'ArrowLeft' || k === 'ArrowRight')) {
      e.preventDefault(); cur = (cur + (k === 'ArrowRight' ? 1 : D.groups.length - 1)) % D.groups.length; rov.m = 0; paint(true); return;
    }
    if (!c || k.indexOf('Arrow') !== 0) return;
    e.preventDefault();
    var grid = c.parentNode, cells = Array.prototype.slice.call(grid.children), i = cells.indexOf(c), key = grid.classList.contains('em-main') ? 'm' : 'r';
    var j = i + (k === 'ArrowLeft' ? -1 : k === 'ArrowRight' ? 1 : k === 'ArrowUp' ? -COLS : COLS);
    if (j < 0 || j >= cells.length) return;
    cells[i].tabIndex = -1; cells[j].tabIndex = 0; rov[key] = j; cells[j].focus();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-emoji-for]'); if (!b) return;
    if (b.disabled) return;
    if (pop && pop.open && opener === b) close(true); else { close(false); open(b, e.detail === 0); }
  });
  document.addEventListener('mousedown', function (e) { if (e.target.closest('[data-emoji-for]')) e.preventDefault(); });
  document.addEventListener('pointerdown', function (e) {
    var b = e.target.closest('[data-emoji-for]');
    if (b) { e.preventDefault(); return; } // 😊 를 눌러도 입력칸 포커스 유지
    if (pop && pop.open && !pop.contains(e.target)) close(!e.target.closest('a,button,input,textarea,select,label'));
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && pop && pop.open) { e.preventDefault(); close(true); } });
  addEventListener('resize', place); document.addEventListener('scroll', place, true);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', place);

  // 글자 수 표시: [data-count-for="입력칸 name"] (data-late 면 한도의 80%를 넘을 때만 보임)
  function counts(t) {
    document.querySelectorAll('[data-count-for="' + t.name + '"]').forEach(function (o) {
      var n = count(t.value), max = +t.dataset.max || 0;
      o.textContent = n + '/' + max; o.classList.toggle('over', n > max); o.hidden = o.hasAttribute('data-late') && n <= max * 0.8;
    });
  }
  document.addEventListener('input', function (e) { if (e.target.dataset && e.target.dataset.max) counts(e.target); });
  document.querySelectorAll('[data-max]').forEach(counts);

  // 캡처용 쿼리: ?em=open(보이는 첫 😊 로 열기) &emt=탭 번호 &emr=1(최근 샘플)
  var q = new URLSearchParams(location.search);
  if (q.get('em') === 'open') addEventListener('load', function () {
    var tries = 0, t = setInterval(function () {
      var b = Array.prototype.find.call(document.querySelectorAll('[data-emoji-for]'), function (x) { return x.offsetParent; });
      if (!b && ++tries < 20) return; clearInterval(t); if (!b) return;
      if (q.get('emr')) mem = ['🙏', '❤️', '😊', '🕊️', '✝️', '👏', '🙌', '🔥', '🌿', '🎶', '😭', '✨'];
      b.scrollIntoView({ block: 'center' }); open(b, false);
      if (q.get('emt')) { cur = +q.get('emt'); paint(); place(); }
    }, 300);
  });
})();
