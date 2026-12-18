/* ==========================================================================
   Trang đăng nhập / đăng ký bắt buộc (dang-nhap.html)
   --------------------------------------------------------------------------
   - Chờ Firebase Auth khởi động (OntapCloud.ready) rồi mới mở khóa biểu mẫu.
   - Nếu đã đăng nhập sẵn → quay lại trang được yêu cầu (tham số next).
   - Nếu Firebase không kết nối được → khóa biểu mẫu, báo lỗi và cho Thử lại.
   - Hỗ trợ: đăng nhập email/mật khẩu, đăng ký, Google, quên mật khẩu.
   ========================================================================== */
(function (g) {
  'use strict';

  var doc = g.document;
  var cloud = g.OntapCloud;
  var overlay = doc.getElementById('auth-boot');
  var card = doc.getElementById('auth-card');
  var msgEl = doc.getElementById('auth-page-msg');
  var retryBtn = doc.getElementById('auth-retry');
  var titleEl = doc.getElementById('auth-page-title');
  var tabLogin = doc.getElementById('tab-login');
  var tabRegister = doc.getElementById('tab-register');
  var loginForm = doc.getElementById('login-form');
  var registerForm = doc.getElementById('register-form');
  var loginEmail = doc.getElementById('login-email');
  var loginPass = doc.getElementById('login-pass');
  var regNick = doc.getElementById('reg-nick');
  var regEmail = doc.getElementById('reg-email');
  var regPass = doc.getElementById('reg-pass');
  var forgotBtn = doc.getElementById('auth-forgot');
  var googleBtn = doc.getElementById('auth-google');

  var pageReady = false;
  var busy = false;
  var redirecting = false;
  var slowTimer = null;
  var target = 'index.html';
  var VERIFIED_KEY = 'ontap:auth:verified';

  function trim(v) { return String(v === undefined || v === null ? '' : v).trim(); }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
  }

  /* Chỉ chấp nhận đường dẫn nội bộ cùng miền cho tham số next. */
  function parseNext() {
    var fallback = 'index.html';
    var raw = '';
    try {
      raw = new URLSearchParams(g.location.search || '').get('next') || '';
    } catch (e) { raw = ''; }
    raw = trim(raw);
    if (!raw || raw.length > 1200) return fallback;
    if (/[\u0000-\u001f\u007f\\]/.test(raw)) return fallback;
    if (raw.charAt(0) !== '/' || raw.charAt(1) === '/') return fallback;
    try {
      var origin = g.location.origin;
      var base = origin && origin !== 'null' ? origin : (g.location.protocol + '//' + g.location.host);
      var u = new URL(raw, base + '/');
      if (u.origin !== base) return fallback;
      if (/(^|\/)dang-nhap\.html$/i.test(u.pathname)) return fallback;
      return u.pathname + u.search + u.hash;
    } catch (e) {
      return fallback;
    }
  }

  function showMsg(text, ok) {
    if (!msgEl) return;
    msgEl.textContent = text;
    msgEl.className = 'auth-page-msg auth-msg ' + (ok ? 'ok' : 'err');
    msgEl.hidden = false;
  }

  function clearMsg() {
    if (!msgEl) return;
    msgEl.hidden = true;
    msgEl.textContent = '';
  }

  function controls() {
    if (!card) return [];
    return Array.prototype.slice.call(card.querySelectorAll('input, button'));
  }

  function syncControls() {
    var list = controls();
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el === retryBtn) continue;
      el.disabled = !pageReady || busy;
    }
    if (retryBtn) retryBtn.disabled = busy;
  }

  function hideBoot() {
    if (slowTimer) { clearTimeout(slowTimer); slowTimer = null; }
    if (overlay) overlay.hidden = true;
  }

  /* Đánh dấu tab đã xác minh để các trang sau vào thẳng, không hiện lại lớp kiểm tra. */
  function markVerified() {
    try { if (g.sessionStorage) g.sessionStorage.setItem(VERIFIED_KEY, '1'); } catch (e) { /* bỏ qua */ }
  }

  function clearVerified() {
    try { if (g.sessionStorage) g.sessionStorage.removeItem(VERIFIED_KEY); } catch (e) { /* bỏ qua */ }
  }

  function bootSlowHelp() {
    if (pageReady || redirecting) return;
    if (!overlay) return;
    overlay.classList.add('is-error');
    var t = overlay.querySelector('[data-boot-title]');
    var n = overlay.querySelector('[data-boot-note]');
    var b = overlay.querySelector('.auth-boot-retry');
    if (t) t.textContent = 'Kết nối đăng nhập đang chậm…';
    if (n) n.textContent = 'Kiểm tra kết nối mạng rồi bấm Thử lại để tải lại trang.';
    if (b) b.hidden = false;
  }

  function fatal(message) {
    pageReady = false;
    busy = false;
    clearVerified();
    syncControls();
    showMsg(message, false);
    if (retryBtn) retryBtn.hidden = false;
    hideBoot();
  }

  function redirectNext() {
    if (redirecting) return;
    redirecting = true;
    busy = true;
    markVerified();
    syncControls();
    g.location.replace(target);
  }

  function setBusy(on) {
    busy = !!on;
    syncControls();
  }

  function setTab(tab) {
    if (busy) return;
    var isLogin = tab !== 'register';
    if (tabLogin) {
      tabLogin.classList.toggle('active', isLogin);
      tabLogin.setAttribute('aria-selected', isLogin ? 'true' : 'false');
    }
    if (tabRegister) {
      tabRegister.classList.toggle('active', !isLogin);
      tabRegister.setAttribute('aria-selected', !isLogin ? 'true' : 'false');
    }
    if (loginForm) loginForm.hidden = !isLogin;
    if (registerForm) registerForm.hidden = isLogin;
    if (titleEl) titleEl.textContent = isLogin ? 'Đăng nhập để tiếp tục' : 'Tạo tài khoản mới';
    clearMsg();
    var focusEl = isLogin ? loginEmail : regNick;
    if (focusEl) {
      try { focusEl.focus({ preventScroll: true }); } catch (e) { /* bỏ qua */ }
    }
  }

  function errorText(err, fallback) {
    if (cloud && typeof cloud.errorMessage === 'function') {
      var m = cloud.errorMessage(err);
      if (m) return m;
    }
    return fallback;
  }

  function onAuthChange(user) {
    /* Trong lúc đăng nhập/đăng ký/Google, chờ thao tác hiện tại hoàn tất rồi mới chuyển trang. */
    if (user && pageReady && !busy) redirectNext();
    else if (!user && !busy) clearVerified();
  }

  if (tabLogin) tabLogin.addEventListener('click', function () { setTab('login'); });
  if (tabRegister) tabRegister.addEventListener('click', function () { setTab('register'); });

  if (retryBtn) {
    retryBtn.addEventListener('click', function () {
      retryBtn.disabled = true;
      g.location.reload();
    });
  }

  var bootRetry = overlay ? overlay.querySelector('.auth-boot-retry') : null;
  if (bootRetry) {
    bootRetry.addEventListener('click', function () {
      bootRetry.disabled = true;
      g.location.reload();
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', async function (ev) {
      ev.preventDefault();
      if (!pageReady || busy) return;
      var email = trim(loginEmail && loginEmail.value).toLowerCase();
      var pass = String((loginPass && loginPass.value) || '');
      if (!email) { showMsg('Vui lòng nhập email.', false); if (loginEmail) loginEmail.focus(); return; }
      if (!isValidEmail(email)) { showMsg('Email không hợp lệ.', false); if (loginEmail) loginEmail.focus(); return; }
      if (!pass) { showMsg('Vui lòng nhập mật khẩu.', false); if (loginPass) loginPass.focus(); return; }
      if (pass.length < 6) { showMsg('Mật khẩu cần ít nhất 6 ký tự.', false); if (loginPass) loginPass.focus(); return; }
      clearMsg();
      setBusy(true);
      try {
        await cloud.signIn(email, pass);
        redirectNext();
      } catch (err) {
        setBusy(false);
        showMsg(errorText(err, 'Đăng nhập thất bại. Vui lòng thử lại.'), false);
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', async function (ev) {
      ev.preventDefault();
      if (!pageReady || busy) return;
      var nick = trim(regNick && regNick.value);
      var email = trim(regEmail && regEmail.value).toLowerCase();
      var pass = String((regPass && regPass.value) || '');
      if (nick.length < 2) { showMsg('Biệt danh cần ít nhất 2 ký tự.', false); if (regNick) regNick.focus(); return; }
      if (nick.length > 28) { showMsg('Biệt danh tối đa 28 ký tự.', false); if (regNick) regNick.focus(); return; }
      if (!email) { showMsg('Vui lòng nhập email.', false); if (regEmail) regEmail.focus(); return; }
      if (!isValidEmail(email)) { showMsg('Email không hợp lệ.', false); if (regEmail) regEmail.focus(); return; }
      if (pass.length < 6) { showMsg('Mật khẩu cần ít nhất 6 ký tự.', false); if (regPass) regPass.focus(); return; }
      clearMsg();
      setBusy(true);
      try {
        await cloud.signUp(email, pass, nick);
        redirectNext();
      } catch (err) {
        setBusy(false);
        showMsg(errorText(err, 'Đăng ký thất bại. Vui lòng thử lại.'), false);
      }
    });
  }

  if (googleBtn) {
    googleBtn.addEventListener('click', async function () {
      if (!pageReady || busy) return;
      clearMsg();
      setBusy(true);
      try {
        await cloud.signInWithGoogle();
        redirectNext();
      } catch (err) {
        setBusy(false);
        var code = err && err.code ? String(err.code) : '';
        if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
          showMsg('Bạn đã đóng cửa sổ đăng nhập Google. Hãy thử lại nếu muốn tiếp tục.', false);
        } else {
          showMsg(errorText(err, 'Không đăng nhập được bằng Google. Vui lòng thử lại.'), false);
        }
      }
    });
  }

  if (forgotBtn) {
    forgotBtn.addEventListener('click', async function () {
      if (!pageReady || busy) return;
      var email = trim(loginEmail && loginEmail.value).toLowerCase();
      if (!isValidEmail(email)) {
        showMsg('Nhập email tài khoản ở ô Email rồi bấm “Quên mật khẩu?” để nhận liên kết đặt lại.', false);
        if (loginEmail) loginEmail.focus();
        return;
      }
      clearMsg();
      setBusy(true);
      try {
        await cloud.resetPassword(email);
        setBusy(false);
        showMsg('Đã gửi email đặt lại mật khẩu tới ' + email + '. Hãy kiểm tra hộp thư (cả thư rác) rồi làm theo hướng dẫn.', true);
      } catch (err) {
        setBusy(false);
        showMsg(errorText(err, 'Không gửi được email đặt lại mật khẩu. Vui lòng thử lại.'), false);
      }
    });
  }

  function start() {
    target = parseNext();
    syncControls();
    slowTimer = setTimeout(bootSlowHelp, 12000);

    if (!cloud || typeof cloud.signIn !== 'function' || typeof cloud.signUp !== 'function') {
      fatal('Không tải được dịch vụ đăng nhập. Hãy kiểm tra kết nối mạng rồi bấm Thử lại.');
      return;
    }

    if (typeof cloud.onAuthChange === 'function') cloud.onAuthChange(onAuthChange);

    var ready = cloud.ready && typeof cloud.ready.then === 'function' ? cloud.ready : Promise.resolve();
    ready.then(function () {
      var st = {};
      try { st = typeof cloud.status === 'function' ? (cloud.status() || {}) : {}; } catch (e) { st = {}; }
      if (st.mode !== 'firebase' || st.sdkError) {
        fatal('Không kết nối được Firebase Authentication. Kiểm tra kết nối mạng (hoặc trình chặn quảng cáo) rồi bấm Thử lại.');
        return;
      }
      if (typeof cloud.currentUser === 'function' && cloud.currentUser()) {
        redirectNext();
        return;
      }
      clearVerified();
      pageReady = true;
      hideBoot();
      syncControls();
    }, function () {
      fatal('Không khởi động được dịch vụ đăng nhập. Hãy kiểm tra kết nối mạng rồi bấm Thử lại.');
    });
  }

  start();
})(window);
