/* 천안본정형외과 병원 앱 공통 모듈 (hospital-common.js)
 * - 접속 PIN(환자정보 잠금), 관리자 PIN 모드, 변경 이력, 되돌리기 알림, 저장 상태 표시(마지막 저장 시각/재시도)
 * - 모든 앱이 <script src="hospital-common.js"></script> 로 불러온다. 이 파일이 없어도 각 앱은 기존대로 동작하도록
 *   앱 쪽에서는 항상 window.HC 존재 여부를 확인하고 사용한다.
 */
(function () {
  'use strict';
  if (window.HC) return;

  /* ===== 설정 ===== */
  // 직원 접속 PIN의 SHA-256 값. 비어 있으면 접속 잠금은 꺼져 있다.
  // 만드는 법: 브라우저 콘솔에서  await HC.sha256('여기에PIN')  → 나온 값을 아래에 붙여넣기
  // 관리자 확인(삭제·초기화·편집 시 PIN) 사용 여부. false = 끔 (누구나 바로 가능, 되돌리기·변경 이력은 계속 동작) / true = 켬
  var ADMIN_GATE = true;
  var STAFF_PIN_HASH = '';
  var STAFF_PIN_SALT = 'cheonan-bone-2026:';
  var STAFF_IDLE_MIN = 60;      // 이 시간 동안 조작이 없으면 다시 잠김
  var ADMIN_MIN = 15;           // 관리자 모드 유지 시간(분)
  // 관리자 PIN 확인(서버에서 확인함 · 비급여 계산 앱의 기존 관리자 PIN과 동일)
  var ADMIN_CHECK_URL = 'https://script.google.com/macros/s/AKfycbwckGyr7yebJHe5QOWsFYgHQ6E8oab4wv5oeU7ppaoOo_v3IyyrxYSeADb0JRdE2c04/exec';
  // 변경 이력 저장소(보조기 카운트 앱의 구글시트 키-값 저장소를 공용으로 사용, 키: changelog)
  var LOG_URL = 'https://script.google.com/macros/s/AKfycbzVvq5_RuAq6k5ArlQ6nJCTvpJrH9vWoNGyXjLFVkoEeEqMV6Z0HtYTRPLXvr5WdlwW/exec';
  var LOG_KEY = 'changelog';
  var LOG_MAX = 300;

  var HC = (window.HC = {});

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function hhmm(d) { return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  HC.esc = esc;

  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) {} return null; }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; }

  /* ===== 스타일 ===== */
  var css = '' +
    '.hc-ov{position:fixed;inset:0;z-index:100000;background:rgba(15,25,40,.55);display:flex;align-items:center;justify-content:center;padding:16px;font-family:"Apple SD Gothic Neo","맑은 고딕",sans-serif}' +
    '.hc-box{background:#fff;color:#1c2733;border-radius:14px;max-width:420px;width:100%;padding:22px;box-shadow:0 12px 40px rgba(0,0,0,.35);max-height:85vh;overflow:auto}' +
    '.hc-box h3{margin:0 0 6px;font-size:18px}.hc-box p{margin:0 0 12px;font-size:13.5px;color:#55616e;line-height:1.5}' +
    '.hc-box input{width:100%;box-sizing:border-box;padding:12px;font-size:17px;border:1.5px solid #c9d1d9;border-radius:8px;margin-bottom:10px}' +
    '.hc-row{display:flex;gap:8px;justify-content:flex-end;margin-top:6px}' +
    '.hc-btn{border:1px solid #c9d1d9;background:#f4f6f8;color:#1c2733;border-radius:8px;padding:10px 16px;font-size:14px;cursor:pointer}' +
    '.hc-btn.pri{background:#1a3a5c;border-color:#1a3a5c;color:#fff;font-weight:700}' +
    '.hc-err{color:#c0392b;font-size:13px;min-height:18px;margin-bottom:4px}' +
    '.hc-lock{position:fixed;inset:0;z-index:100001;background:#1a3a5c;display:flex;align-items:center;justify-content:center;padding:16px;font-family:"Apple SD Gothic Neo","맑은 고딕",sans-serif}' +
    '.hc-lock .hc-box{text-align:center}' +
    '.hc-bar{position:fixed;left:0;right:0;bottom:0;z-index:9990;min-height:40px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:4px 10px;background:#eef1f4;border-top:1px solid #cfd6de;box-sizing:border-box;font-family:"Apple SD Gothic Neo","맑은 고딕",sans-serif}' +
    '.hc-bar #fsBox{position:static!important;box-shadow:none!important;margin:0!important}' +
    'body.hc-has-bar{padding-bottom:56px!important}' +
    '.hc-sync{display:flex;gap:8px;align-items:center;color:#3f4b58;font-size:12.5px;font-weight:500;background:none;padding:0;border:0;cursor:default;user-select:none}' +
    '#cnav .hc-sync{order:8;margin-left:auto!important;color:#fff;font-size:11.5px;white-space:nowrap;flex-shrink:0}#cnav .hc-sync.fail{color:#ffd2cc}#cnav .hc-sync button{min-height:24px;font-size:11px;padding:0 8px}' +
    '#cnav #fsBox,#cnav .fs-ctl{order:9;margin-left:8px!important}' +
    '.hc-sync.fail{color:#b03a2e;font-weight:700}.hc-sync button{background:#fff;color:#b03a2e;border:1.5px solid #b03a2e;border-radius:8px;min-height:32px;padding:2px 12px;font-size:12.5px;font-weight:700;cursor:pointer}' +
    '.hc-toast{position:fixed;left:50%;bottom:56px;transform:translateX(-50%);z-index:100002;background:#222;color:#fff;padding:11px 14px;border-radius:10px;font-size:14px;display:flex;gap:12px;align-items:center;max-width:92vw;font-family:"Apple SD Gothic Neo","맑은 고딕",sans-serif}' +
    '.hc-toast button{background:#ffd54a;color:#222;border:0;border-radius:6px;padding:5px 12px;font-weight:700;cursor:pointer}' +
    'body:not(.hc-admin) .hc-admin-only{display:none!important}' +
    '.hc-clr-wrap{position:relative;display:block;flex:1 1 auto;min-width:0}.hc-clr-wrap>input{padding-right:34px!important}' +
    '.hc-clr{position:absolute;right:6px;top:50%;transform:translateY(-50%);width:26px;height:26px;border:0;border-radius:50%;background:#d6dbe0;color:#334;font-size:15px;line-height:26px;padding:0;cursor:pointer;display:none}' +
    '.hc-clr.on{display:block}' +
    (decodeURIComponent(location.pathname).indexOf('동의서') < 0 ? 'input::placeholder,textarea::placeholder{color:#69727d!important;opacity:1}' : '') +
    '#cnav .cn-steps.hc-more{-webkit-mask-image:linear-gradient(to right,#000 calc(100% - 36px),transparent);mask-image:linear-gradient(to right,#000 calc(100% - 36px),transparent)}' +
    '.hc-adminbtn{background:#fff;color:#1a3a5c;border:1.5px solid #1a3a5c;border-radius:8px;min-height:32px;font-size:12.5px;padding:2px 12px;font-weight:700;cursor:pointer;font-family:inherit}' +
    'body.hc-admin .hc-adminbtn{background:#1a3a5c;color:#fff}' +
    '.hc-log{font-size:13px;border-bottom:1px dashed #ccd3da;padding:7px 2px;line-height:1.45}.hc-log b{color:#1a3a5c}.hc-log small{color:#6b7783}' +
    '@media print{.hc-bar,.hc-sync,.hc-adminbtn,.hc-toast,.hc-ov{display:none!important}}';
  function addCss() {
    if (document.getElementById('hc-css')) return;
    var s = document.createElement('style'); s.id = 'hc-css'; s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
  }
  addCss();

  /* ===== 해시 ===== */
  HC.sha256 = async function (str) {
    var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(STAFF_PIN_SALT + str));
    return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  };

  /* ===== 접속 PIN(환자정보 잠금) ===== */
  function staffUnlocked() {
    if (!STAFF_PIN_HASH) return true;
    var t = parseInt(ss('hc_staff_until') || '0', 10);
    return t > Date.now();
  }
  function touchStaff() { if (STAFF_PIN_HASH && staffUnlocked()) ss('hc_staff_until', String(Date.now() + STAFF_IDLE_MIN * 60000)); }
  HC.lockNow = function () { ss('hc_staff_until', null); location.reload(); };
  function showLock() {
    if (document.getElementById('hc-lock')) return;
    var d = document.createElement('div'); d.id = 'hc-lock'; d.className = 'hc-lock';
    d.innerHTML = '<div class="hc-box"><h3>🔒 천안본정형외과</h3><p>환자 정보가 포함된 화면입니다.<br>직원 PIN을 입력해 주세요.</p>' +
      '<input id="hc-pin" type="password" inputmode="numeric" autocomplete="off" placeholder="PIN">' +
      '<div class="hc-err" id="hc-pin-err"></div><div class="hc-row"><button class="hc-btn pri" id="hc-pin-ok">열기</button></div></div>';
    document.documentElement.appendChild(d);
    var inp = d.querySelector('#hc-pin'), err = d.querySelector('#hc-pin-err');
    var fails = 0;
    async function go() {
      var v = inp.value.trim(); if (!v) return;
      var h = await HC.sha256(v);
      if (h === STAFF_PIN_HASH) { ss('hc_staff_until', String(Date.now() + STAFF_IDLE_MIN * 60000)); d.remove(); document.documentElement.classList.remove('hc-locked'); window.dispatchEvent(new Event('hc-unlocked')); }
      else { fails++; err.textContent = 'PIN이 맞지 않습니다.' + (fails >= 5 ? ' (잠시 후 다시 시도)' : ''); inp.value = ''; if (fails >= 5) { inp.disabled = true; setTimeout(function () { inp.disabled = false; fails = 0; inp.focus(); }, 15000); } }
    }
    d.querySelector('#hc-pin-ok').onclick = go;
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    setTimeout(function () { inp.focus(); }, 50);
  }
  // 환자 정보가 있는 앱에서 호출: HC.requireStaff()
  HC.requireStaff = function () {
    if (!STAFF_PIN_HASH) return;
    var hide = document.createElement('style'); hide.id = 'hc-hide';
    hide.textContent = 'html.hc-locked body>*:not(#hc-lock):not(script):not(style){visibility:hidden!important}';
    (document.head || document.documentElement).appendChild(hide);
    if (!staffUnlocked()) document.documentElement.classList.add('hc-locked');
    function check() { if (!staffUnlocked()) { document.documentElement.classList.add('hc-locked'); showLock(); } }
    if (document.body) check(); else document.addEventListener('DOMContentLoaded', check);
    ['click', 'keydown', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, function () { if (staffUnlocked()) touchStaff(); }, true); });
    setInterval(check, 15000);
    document.addEventListener('visibilitychange', check);
  };

  /* ===== 공용 모달 / 토스트 ===== */
  HC.modal = function (html, onMount) {
    var d = document.createElement('div'); d.className = 'hc-ov';
    d.innerHTML = '<div class="hc-box">' + html + '</div>';
    d.addEventListener('click', function (e) { if (e.target === d) d.remove(); });
    document.body.appendChild(d);
    if (onMount) onMount(d);
    return d;
  };
  HC.toast = function (msg, actionLabel, action, seconds) {
    var old = document.getElementById('hc-toast'); if (old) old.remove();
    var t = document.createElement('div'); t.id = 'hc-toast'; t.className = 'hc-toast';
    t.innerHTML = '<span>' + esc(msg) + '</span>' + (actionLabel ? '<button type="button">' + esc(actionLabel) + '</button>' : '');
    document.body.appendChild(t);
    var tm = setTimeout(function () { t.remove(); }, (seconds || 4) * 1000);
    if (actionLabel) t.querySelector('button').onclick = function () { clearTimeout(tm); t.remove(); try { action && action(); } catch (e) { console.error(e); } };
  };
  // 삭제/초기화 후 "되돌리기" 알림 (10초)
  HC.undoToast = function (msg, undoFn) { HC.toast(msg, '되돌리기', undoFn, 10); };

  /* ===== 하단 고정 바: 저장 상태(글자) + 관리자 버튼을 한 줄로 모아 카드 내용을 가리지 않게 함 ===== */
  function hcBar() {
    var b = document.getElementById('hc-bar');
    if (b) return b;
    if (!document.body) return null;
    b = document.createElement('div'); b.id = 'hc-bar'; b.className = 'hc-bar';
    b.innerHTML = '<div id="hc-bar-l" style="display:flex;align-items:center;gap:8px"></div><div id="hc-bar-r" style="display:flex;align-items:center;gap:8px"></div>';
    document.body.appendChild(b); document.body.classList.add('hc-has-bar');
    return b;
  }
  function barSlot(side) { var b = hcBar(); return b ? b.querySelector(side === 'l' ? '#hc-bar-l' : '#hc-bar-r') : null; }
  // 글씨 크기 상자(#fsBox)가 떠 있는 앱은 하단 바 왼쪽으로 옮김
  function moveFsBox() { var f = document.getElementById('fsBox'), n = document.getElementById('cnav'); if (f && n && f.parentNode !== n) n.appendChild(f); }

  /* ===== 상단 메뉴·하단 바는 글씨 크기(zoom)와 상관없이 같은 크기로 고정 ===== */
  function fitFixed() {
    var z = parseFloat(document.body && document.body.style.zoom) || 1;
    ['cnav', 'hc-bar'].forEach(function (id) { var e = document.getElementById(id); if (!e) return; var zz = (z === 1 ? '' : String(1 / z)); if (e.style.zoom !== zz) e.style.zoom = zz; });
    if (document.body.style.getPropertyValue('--hcz') !== String(z)) document.body.style.setProperty('--hcz', String(z));
    var n = document.getElementById('cnav');
    if (n && getComputedStyle(n).position === 'fixed') { var pt = (36 / z) + 'px'; if (document.body.style.paddingTop !== pt) document.body.style.paddingTop = pt; }
    var st = document.getElementById('cnavSteps');
    if (st) { var more = st.scrollWidth > st.clientWidth + 2 && st.scrollLeft + st.clientWidth < st.scrollWidth - 2; st.classList.toggle('hc-more', more); }
    moveFsBox();
  }
  /* ===== 저장용량 표시 (이 기기 브라우저 저장공간 기준, 약 5MB) — 이미 자체 표시가 있는 앱은 건너뜀 ===== */
  function storageInfo() {
    var used = 0, n = 0;
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); used += (k.length + (localStorage.getItem(k) || '').length) * 2; n++; } } catch (e) { return null; }
    return { used: used, n: n, pct: Math.min(100, Math.round(used / (5 * 1024 * 1024) * 100)) };
  }
  function fmtSize(b) { return b >= 1048576 ? (b / 1048576).toFixed(2) + 'MB' : Math.max(1, Math.round(b / 1024)) + 'KB'; }
  function mountStorage() {
    if (document.getElementById('storageBadge') || document.getElementById('storageInfo') || /surgery-plan/.test(location.pathname)) return;
    var nav = document.getElementById('cnav'), si = storageInfo();
    if (!nav || !si) return;
    var el = document.getElementById('hc-store');
    if (!el) {
      var st = document.createElement('style');
      st.textContent = '#cnav .hc-store{order:7;display:inline-flex;align-items:center;gap:5px;margin-left:auto;flex-shrink:0;white-space:nowrap;font-size:11.5px;font-weight:700;color:#1d4f86;background:#e8f0f8;border:1px solid #2f6fb0;border-radius:100px;padding:1px 9px;cursor:pointer}#cnav .hc-store.warn{color:#7a4a00;background:#fff3cd;border-color:#d9a400}#cnav .hc-store.danger{color:#b3261e;background:#fdecea;border-color:#c0392b}#cnav .hc-store i{width:7px;height:7px;border-radius:50%;background:currentColor;display:inline-block}#cnav .hc-store+.hc-sync{margin-left:8px!important}@media(max-width:560px){#cnav .hc-sl{display:none}#cnav .hc-store{padding:1px 7px;margin-left:6px}}@media print{.hc-store{display:none!important}}';
      document.head.appendChild(st);
      el = document.createElement('span'); el.id = 'hc-store'; el.className = 'hc-store';
      el.onclick = function () { var s = storageInfo(); if (s) HC.toast('이 기기 저장공간 ' + (s.used / 1024).toFixed(0) + 'KB 사용 (약 5MB 중 ' + s.pct + '%) · 보관 항목 ' + s.n + '개'); };
      nav.appendChild(el);
    }
    el.className = 'hc-store' + (si.pct >= 90 ? ' danger' : si.pct >= 70 ? ' warn' : '');
    el.title = '이 기기 브라우저 저장공간 사용량 (눌러서 자세히)';
    el.innerHTML = '<i></i><span class="hc-sl">저장용량 </span>' + fmtSize(si.used) + '<span class="hc-sl"> / 5MB (' + si.pct + '%)</span>';
  }
  HC.mountStorage = mountStorage;
  (function () {
    function go() { mountStorage(); setTimeout(mountStorage, 2500); setInterval(mountStorage, 30000); }
    if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
  })();
  (function () {
    function start() {
      fitFixed();
      new MutationObserver(fitFixed).observe(document.body, { attributes: true, attributeFilter: ['style'] });
      window.addEventListener('resize', fitFixed);
      document.addEventListener('scroll', function (e) { if (e.target && e.target.id === 'cnavSteps') fitFixed(); }, true);
      var n = 0, iv = setInterval(function () { fitFixed(); if (++n > 20) clearInterval(iv); }, 500);
    }
    if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  })();

  /* ===== 관리자 모드 ===== */
  function adminUntil() { return parseInt(ss('hc_admin_until') || '0', 10); }
  HC.isAdmin = function () { return !ADMIN_GATE || adminUntil() > Date.now(); };
  HC.adminName = function () { return ls('hc_admin_name') || ''; };
  function applyAdminClass() {
    var on = HC.isAdmin();
    if (document.body) document.body.classList.toggle('hc-admin', on);
    var b = document.getElementById('hc-adminbtn');
    if (b) b.textContent = on ? '🔓 관리자 모드 (끄기)' : '🔒 관리자';
    window.dispatchEvent(new Event('hc-admin-change'));
  }
  async function checkAdminPin(pin) {
    var u = ADMIN_CHECK_URL + '?action=checkPin&payload=' + encodeURIComponent(JSON.stringify({ pin: pin }));
    var c = new AbortController(), tm = setTimeout(function () { c.abort(); }, 15000);
    try {
      var r = await fetch(u, { signal: c.signal }); var j = await r.json();
      return !!(j && j.ok);
    } finally { clearTimeout(tm); }
  }
  // 관리자 PIN 입력. 성공하면 cb 실행(이미 관리자 모드면 바로 실행)
  HC.requireAdmin = function (cb) {
    if (HC.isAdmin()) { ss('hc_admin_until', String(Date.now() + ADMIN_MIN * 60000)); cb && cb(); return; }
    HC.modal('<h3>🔒 관리자 확인</h3><p>삭제·초기화·품목 수정은 관리자만 할 수 있습니다.</p>' +
      '<input id="hc-aname" type="text" placeholder="작업자 이름 (변경 이력에 기록됩니다)" value="' + esc(HC.adminName()) + '">' +
      '<input id="hc-apin" type="password" autocomplete="off" placeholder="관리자 PIN"><div class="hc-err" id="hc-aerr"></div>' +
      '<div class="hc-row"><button class="hc-btn" id="hc-acancel">취소</button><button class="hc-btn pri" id="hc-aok">확인</button></div>',
      function (d) {
        var ok = d.querySelector('#hc-aok'), er = d.querySelector('#hc-aerr');
        d.querySelector('#hc-acancel').onclick = function () { d.remove(); };
        async function go() {
          var name = d.querySelector('#hc-aname').value.trim(), pin = d.querySelector('#hc-apin').value.trim();
          if (!name) { er.textContent = '작업자 이름을 입력해 주세요.'; return; }
          if (!pin) { er.textContent = 'PIN을 입력해 주세요.'; return; }
          ok.disabled = true; er.textContent = '확인 중...';
          try {
            if (await checkAdminPin(pin)) {
              ls('hc_admin_name', name); ss('hc_admin_until', String(Date.now() + ADMIN_MIN * 60000));
              d.remove(); applyAdminClass(); cb && cb();
            } else { er.textContent = 'PIN이 맞지 않습니다.'; }
          } catch (e) { er.textContent = '확인하지 못했습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.'; }
          ok.disabled = false;
        }
        ok.onclick = go;
        d.querySelector('#hc-apin').addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
        setTimeout(function () { d.querySelector(HC.adminName() ? '#hc-apin' : '#hc-aname').focus(); }, 50);
      });
  };
  // 다른 방법(앱 자체 PIN 확인)으로 관리자 확인이 끝났을 때 관리자 모드를 켠다
  HC.grantAdmin = function (name) { if (name) ls('hc_admin_name', name); ss('hc_admin_until', String(Date.now() + ADMIN_MIN * 60000)); applyAdminClass(); };
  HC.adminOff = function () { ss('hc_admin_until', null); applyAdminClass(); };
  // 화면 구석에 관리자 버튼을 단다(앱마다 한 번 호출).
  HC.mountAdminButton = function (opts) {
    opts = opts || {};
    function mount() {
      if (!ADMIN_GATE) { applyAdminClass(); return; }
      if (document.getElementById('hc-adminbtn')) return;
      var b = document.createElement('button'); b.id = 'hc-adminbtn'; b.type = 'button'; b.className = 'hc-adminbtn';
      b.onclick = function () { if (HC.isAdmin()) HC.adminOff(); else HC.requireAdmin(); };
      var slot = barSlot('r'); (slot || document.body).appendChild(b);
      applyAdminClass();
      setInterval(function () { var on = HC.isAdmin(); if (document.body.classList.contains('hc-admin') !== on) applyAdminClass(); }, 5000);
    }
    if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  };

  /* ===== 변경 이력 (누가·언제) ===== */
  function logQueue() { try { return JSON.parse(ls('hc_log_queue') || '[]'); } catch (e) { return []; } }
  var flushing = false;
  async function flushLog() {
    if (flushing) return; var q = logQueue(); if (!q.length) return;
    flushing = true;
    try {
      var r = await fetch(LOG_URL + '?action=get&key=' + encodeURIComponent(LOG_KEY)); var j = await r.json();
      var cur = []; try { cur = j && j.value ? JSON.parse(j.value) : []; } catch (e) { cur = []; }
      if (!Array.isArray(cur)) cur = [];
      cur = cur.concat(q).slice(-LOG_MAX);
      var r2 = await fetch(LOG_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'set', key: LOG_KEY, value: JSON.stringify(cur) }) });
      var j2 = await r2.json(); if (j2 && j2.error) throw new Error(j2.error);
      ls('hc_log_queue', '[]');
    } catch (e) { console.warn('변경 이력 저장 보류', e); }
    flushing = false;
  }
  HC.log = function (app, action, detail) {
    var q = logQueue(); q.push({ t: new Date().toISOString(), who: HC.adminName() || '(미확인)', app: app, action: action, detail: String(detail || '').slice(0, 200) });
    ls('hc_log_queue', JSON.stringify(q.slice(-100)));
    flushLog();
  };
  HC.showLog = async function () {
    var d = HC.modal('<h3>📜 변경 이력</h3><p>불러오는 중...</p><div class="hc-row"><button class="hc-btn" id="hc-lclose">닫기</button></div>', function (d) { d.querySelector('#hc-lclose').onclick = function () { d.remove(); }; });
    try {
      await flushLog();
      var r = await fetch(LOG_URL + '?action=get&key=' + encodeURIComponent(LOG_KEY)); var j = await r.json();
      var cur = []; try { cur = j && j.value ? JSON.parse(j.value) : []; } catch (e) {}
      cur = cur.concat(logQueue()).reverse().slice(0, 100);
      var body = cur.length ? cur.map(function (e) {
        var dt = new Date(e.t); var ds = isNaN(dt) ? e.t : (dt.getMonth() + 1) + '/' + dt.getDate() + ' ' + hhmm(dt);
        return '<div class="hc-log"><small>' + esc(ds) + '</small> · <b>' + esc(e.who) + '</b> · ' + esc(e.app) + '<br>' + esc(e.action) + (e.detail ? ' — ' + esc(e.detail) : '') + '</div>';
      }).join('') : '<p>아직 기록이 없습니다.</p>';
      d.querySelector('.hc-box').innerHTML = '<h3>📜 변경 이력</h3>' + body + '<div class="hc-row"><button class="hc-btn" id="hc-lclose">닫기</button></div>';
    } catch (e) {
      d.querySelector('.hc-box').innerHTML = '<h3>📜 변경 이력</h3><p>불러오지 못했습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.</p><div class="hc-row"><button class="hc-btn" id="hc-lretry">다시 시도</button><button class="hc-btn" id="hc-lclose">닫기</button></div>';
      d.querySelector('#hc-lretry').onclick = function () { d.remove(); HC.showLog(); };
    }
    var c = d.querySelector('#hc-lclose'); if (c) c.onclick = function () { d.remove(); };
  };
  window.addEventListener('online', flushLog);
  setTimeout(flushLog, 4000);

  /* ===== 저장 상태 표시 (마지막 저장 시각 · 실패 시 재시도) ===== */
  var syncEl = null, lastOk = null, retryFn = null, pendingN = 0;
  function renderSync() {
    if (!syncEl) {
      if (!document.body) return;
      syncEl = document.createElement('div'); syncEl.id = 'hc-sync'; syncEl.className = 'hc-sync'; (document.getElementById('cnav') || barSlot('l') || document.body).appendChild(syncEl);
    }
    if (retryFn && retryFn.failed) {
      syncEl.className = 'hc-sync fail';
      syncEl.innerHTML = '<span>⚠ 저장 실패' + (lastOk ? ' (마지막 저장 ' + hhmm(lastOk) + ')' : '') + '</span><button type="button">다시 시도</button>';
      syncEl.querySelector('button').onclick = function () { var f = retryFn; f.failed = false; renderSync(); try { f.fn && f.fn(); } catch (e) { HC.sync.fail(f.fn); } };
    } else {
      syncEl.className = 'hc-sync';
      syncEl.innerHTML = '<span>' + (pendingN > 0 ? '⏳ 저장 중...' : (lastOk ? '✔ 마지막 저장 ' + hhmm(lastOk) : '저장 대기')) + '</span>';
    }
  }
  HC.sync = {
    pending: function () { pendingN++; renderSync(); },
    ok: function () { pendingN = Math.max(0, pendingN - 1); lastOk = new Date(); if (retryFn) retryFn.failed = false; renderSync(); },
    fail: function (retry) { pendingN = Math.max(0, pendingN - 1); retryFn = { fn: retry, failed: true }; renderSync(); },
    // 읽기(동기화) 성공 시각만 갱신하고 싶을 때
    touch: function () { lastOk = new Date(); renderSync(); }
  };
  HC.mountSync = function () {
    if (document.body) renderSync(); else document.addEventListener('DOMContentLoaded', renderSync);
  };


  /* ===== 표준 수술명 / 표기 통일 ===== */
  HC.SURGERY_STD = ['ACL · 전방십자인대재건술','ATFL · 발목인대재건술','BPHA · 고관절반치환술','CTR · 수근관감압술','HTO · 근위경골절골술','Meniscectomy · 반월상연골절제술','Meniscus Repair · 반월상연골봉합술','Meniscus Root Repair · 후근봉합술','PEN · 경막외신경성형술','PFNA · 대퇴부근위부골절수술','RCT · 회전근개봉합술','TKRA · 무릎 인공관절수술','Trigger Finger · 방아쇠수지수술','ORIF · 발목골절수술','ORIF · 손목골절수술','ORIF · 어깨골절수술','MUA · 오십견 마취하 도수조작술','VP · 척추체성형술','SUTURE 창상봉합술','E & B 절제생검','INGROWING NAIL 내향성 발톱','CORN REMOVAL 티눈제거','CRIF Foot','CRIF Hand','Plate Remover'];
  function skey(s) { return String(s == null ? '' : s).toLowerCase().replace(/[\s·・\-_.,()\/&]+/g, ''); }
  HC.normKey = skey;
  // 표기만 다른 수술명(띄어쓰기·대소문자·"코드 · 한글명" 중 한쪽만 입력 등)을 표준 이름으로 맞춘다. 맞는 것이 없으면 입력값 그대로 돌려준다.
  HC.canonSurgery = function (name, list) {
    if (!name) return name;
    list = list || HC.SURGERY_STD;
    var k = skey(name); if (!k) return name;
    var idx = {}, codeCount = {};
    list.forEach(function (s) { var c = skey(String(s).split('·')[0]); codeCount[c] = (codeCount[c] || 0) + 1; });
    list.forEach(function (s) {
      var parts = String(s).split('·');
      idx[skey(s)] = s;
      if (parts.length > 1) { var ko = skey(parts.slice(1).join('')); if (ko && !idx[ko]) idx[ko] = s; var c = skey(parts[0]); if (codeCount[c] === 1 && !idx[c]) idx[c] = s; }
    });
    return idx[k] || name;
  };


  /* ===== 오타 사전 (확실한 것만 자동 수정 / 확인이 필요한 것은 HC.TYPO_CHECK 로 목록만 보여준다) ===== */
  HC.TYPO_MAP = [
    [/무릅/g, '무릎'], [/갯수/g, '개수'],
    [/Capal\s*Tunnel/gi, 'Carpal Tunnel'], [/Carpaltunnel/gi, 'Carpal Tunnel'],
    [/Sthetohoscope/gi, 'Stethoscope'], [/Extention/gi, 'Extension'], [/Volune/gi, 'Volume'],
    [/Cahte/g, 'Cathe'], [/skin\s*stepler/gi, 'skin stapler'],
    [/Releasa/gi, 'Release'], [/\bcurev\b/gi, 'curve'], [/Kenny\s*Howerd/gi, 'Kenny Howard'],
    [/가아제/g, '가제'], [/배드\s*커버/g, '베드커버'],
    [/(좌|우)\s+(XXL|XL|S|M|L)(?![A-Za-z])/g, '$1$2']
  ];
  // 뜻이 애매해서 자동으로 고치지 않고 "확인 필요"로만 알려주는 표기들
  HC.TYPO_CHECK = [/Hallux\s*Lift/i, /Bon\s*Gips|BonGips/i, /JS-?Tap(?!e)/i];
  HC.fixTypos = function (s) {
    var o = String(s == null ? '' : s);
    HC.TYPO_MAP.forEach(function (p) { o = o.replace(p[0], p[1]); });
    return o;
  };
  HC.needsCheck = function (s) { s = String(s || ''); return HC.TYPO_CHECK.some(function (r) { return r.test(s); }); };

  /* ===== 검색창 지우기(×) 버튼: 선택자에 맞는 입력창에 자동으로 붙임 (다시 그려져도 유지) ===== */
  HC.autoClear = function (selectors) {
    var sel = Array.isArray(selectors) ? selectors.join(',') : selectors;
    function attach() {
      document.querySelectorAll(sel).forEach(function (inp) {
        if (inp.dataset.hcClr || inp.tagName !== 'INPUT') return;
        inp.dataset.hcClr = '1';
        var w = document.createElement('span'); w.className = 'hc-clr-wrap';
        inp.parentNode.insertBefore(w, inp); w.appendChild(inp);
        var b = document.createElement('button'); b.type = 'button'; b.className = 'hc-clr'; b.setAttribute('aria-label', '검색어 지우기'); b.textContent = '×';
        w.appendChild(b);
        var upd = function () { b.classList.toggle('on', !!inp.value); };
        inp.addEventListener('input', upd);
        b.addEventListener('click', function () {
          inp.value = ''; upd();
          inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('compositionend', { bubbles: true }));
          inp.focus();
        });
        upd();
      });
    }
    function start() { attach(); new MutationObserver(attach).observe(document.body, { childList: true, subtree: true }); }
    if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  };

  /* ===== 네트워크 도우미: 시간 제한 + 재시도 ====== */
  HC.fetchJSON = async function (url, opts, cfg) {
    cfg = cfg || {}; var timeout = cfg.timeout || 15000, tries = cfg.tries || 1, last;
    for (var i = 0; i < tries; i++) {
      var c = new AbortController(), tm = setTimeout(function () { c.abort(); }, timeout);
      try {
        var r = await fetch(url, Object.assign({}, opts || {}, { signal: c.signal }));
        if (!r.ok) throw new Error('네트워크 오류: ' + r.status);
        return await r.json();
      } catch (e) { last = e; if (e && e.name === 'AbortError') last = new Error('응답 시간이 초과되었습니다.'); }
      finally { clearTimeout(tm); }
    }
    throw last;
  };

  window.addEventListener('beforeunload', function () { /* 보류 중인 이력은 localStorage에 남아 다음 접속 때 전송됨 */ });
})();
