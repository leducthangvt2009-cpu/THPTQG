/* ==========================================================================
   Cổng kiểm tra đăng nhập bắt buộc cho các trang học tập
   --------------------------------------------------------------------------
   - Lần đầu vào web trong tab: hiện lớp phủ #auth-boot và giữ trang kín cho
     tới khi Firebase Auth xác nhận.
   - Chưa đăng nhập → chuyển sang dang-nhap.html?next=<đường dẫn hiện tại>.
   - Đã đăng nhập → gỡ lớp phủ, ghi nhớ tab đã xác minh (sessionStorage).
   - Các trang sau trong cùng tab: không hiện lại lớp kiểm tra, nhưng vẫn kiểm
     tra Firebase ngầm; phiên hết hạn/đăng xuất → quay lại trang đăng nhập.
   ========================================================================== */
(function (g) {
  'use strict';

  var doc = g.document;
  var LOGIN_PAGE = 'dang-nhap.html';
  var VERIFIED_KEY = 'ontap:auth:verified';
  var overlay = doc.getElementById('auth-boot');
  var cloud = g.OntapCloud;
  var redirecting = false;
  var revealed = false;
  var slowTimer = null;
  var bodyObserver = null;
  var verifiedEntry = false;
  try {
    verifiedEntry = !!(g.sessionStorage && g.sessionStorage.getItem(VERIFIED_KEY) === '1');
  } catch (e) { verifiedEntry = false; }

  function isLoginPage() {
    return /(^|\/)dang-nhap\.html$/.test(g.location.pathname);
  }

  function currentTarget() {
    return g.location.pathname + g.location.search + g.location.hash;
  }

  function markVerified() {
    try { if (g.sessionStorage) g.sessionStorage.setItem(VERIFIED_KEY, '1'); } catch (e) { /* bỏ qua */ }
    try { doc.documentElement.classList.add('auth-verified'); } catch (e) { /* bỏ qua */ }
  }

  function clearVerified() {
    try { if (g.sessionStorage) g.sessionStorage.removeItem(VERIFIED_KEY); } catch (e) { /* bỏ qua */ }
  }

  function goLogin() {
    if (redirecting || isLoginPage()) return;
    redirecting = true;
    clearVerified();
    if (slowTimer) { clearTimeout(slowTimer); slowTimer = null; }
    g.location.replace(LOGIN_PAGE + '?next=' + encodeURIComponent(currentTarget()));
  }

  function setInert(on) {
    if (!doc.body || !overlay) return;
    var nodes = doc.body.children;
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n === overlay) continue;
      var tag = n.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK' || tag === 'NOSCRIPT') continue;
      try {
        if (on) n.setAttribute('inert', '');
        else n.removeAttribute('inert');
      } catch (e) { /* trình duyệt cũ bỏ qua */ }
    }
  }

  /* Các script khác (vd. background.js) có thể chèn nút mới sau khi cổng chạy:
     tiếp tục đánh dấu inert cho tới khi trang được mở. */
  function watchBody() {
    if (revealed || bodyObserver || !g.MutationObserver || !doc.body) return;
    try {
      bodyObserver = new g.MutationObserver(function () {
        if (!revealed) setInert(true);
      });
      bodyObserver.observe(doc.body, { childList: true });
    } catch (e) { bodyObserver = null; }
  }

  function stopWatch() {
    if (!bodyObserver) return;
    try { bodyObserver.disconnect(); } catch (e) { /* bỏ qua */ }
    bodyObserver = null;
  }

  function setPendingLock(on) {
    try {
      if (on) doc.documentElement.classList.add('auth-pending');
      else doc.documentElement.classList.remove('auth-pending');
    } catch (e) { /* bỏ qua */ }
  }

  function resetHelp() {
    if (!overlay) return;
    overlay.classList.remove('is-error');
    var t = overlay.querySelector('[data-boot-title]');
    var n = overlay.querySelector('[data-boot-note]');
    var b = overlay.querySelector('.auth-boot-retry');
    if (t) t.textContent = 'Đang kiểm tra đăng nhập…';
    if (n) n.textContent = 'Vui lòng chờ trong giây lát để vào trang.';
    if (b) b.hidden = true;
  }

  function showHelp(title, note) {
    if (revealed || !overlay) return;
    overlay.classList.add('is-error');
    var t = overlay.querySelector('[data-boot-title]');
    var n = overlay.querySelector('[data-boot-note]');
    var b = overlay.querySelector('.auth-boot-retry');
    if (t && title) t.textContent = title;
    if (n && note) n.textContent = note;
    if (b) b.hidden = false;
  }

  function reveal() {
    if (revealed) return;
    revealed = true;
    redirecting = false;
    if (slowTimer) { clearTimeout(slowTimer); slowTimer = null; }
    stopWatch();
    setInert(false);
    setPendingLock(false);
    markVerified();
    if (overlay) overlay.hidden = true;
  }

  /* Dùng khi thiếu js/cloud.js: buộc hiện lớp lỗi kể cả tab đã xác minh trước đó. */
  function blockWithError(title, note) {
    revealed = false;
    clearVerified();
    try { doc.documentElement.classList.remove('auth-verified'); } catch (e) { /* bỏ qua */ }
    setPendingLock(true);
    setInert(true);
    if (overlay) {
      overlay.hidden = false;
      showHelp(title, note);
    }
  }

  function onUser(user) {
    var u = user || (cloud && typeof cloud.currentUser === 'function' ? cloud.currentUser() : null);
    if (u) reveal();
    else goLogin();
  }

  if (verifiedEntry) {
    /* Tab đã xác minh trước đó: vào thẳng, không hiện lại màn hình kiểm tra. */
    revealed = true;
    markVerified();
    if (overlay) overlay.hidden = true;
  } else {
    setPendingLock(true);
    setInert(true);
    watchBody();
  }

  if (overlay) {
    var retryBtn = overlay.querySelector('.auth-boot-retry');
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        resetHelp();
        g.location.reload();
      });
    }
    if (!verifiedEntry) {
      slowTimer = setTimeout(function () {
        showHelp(
          'Chưa xác minh được đăng nhập',
          'Kết nối tới dịch vụ đăng nhập đang chậm hoặc bị chặn. Hãy kiểm tra mạng rồi bấm Thử lại.'
        );
      }, 12000);
    }
  }

  if (!cloud) {
    if (slowTimer) { clearTimeout(slowTimer); slowTimer = null; }
    blockWithError(
      'Không tải được dịch vụ đăng nhập',
      'Không tải được js/cloud.js. Hãy kiểm tra kết nối mạng rồi bấm Thử lại.'
    );
    return;
  }

  if (typeof cloud.onAuthChange === 'function') {
    cloud.onAuthChange(function (user) {
      onUser(user);
    });
  }

  if (cloud.ready && typeof cloud.ready.then === 'function') {
    cloud.ready.then(function () {
      onUser(null);
    }, function () {
      onUser(null);
    });
  } else {
    setTimeout(function () { onUser(null); }, 0);
  }

  /* Khi quay lại tab / trang từ bộ nhớ đệm: chỉ kiểm tra lại nếu Firebase đã xác định
     xong trạng thái đăng nhập (tránh nhầm lúc SDK còn đang khôi phục phiên). */
  function authResolved() {
    try {
      var st = cloud && typeof cloud.status === 'function' ? cloud.status() : null;
      return !!(st && st.ready);
    } catch (e) { return false; }
  }

  g.addEventListener('pageshow', function () {
    if (redirecting || !revealed || !authResolved()) return;
    var u = cloud && typeof cloud.currentUser === 'function' ? cloud.currentUser() : null;
    if (!u) {
      revealed = false;
      goLogin();
    }
  });

  doc.addEventListener('visibilitychange', function () {
    if (doc.visibilityState !== 'visible' || redirecting || !revealed || !authResolved()) return;
    var u = cloud && typeof cloud.currentUser === 'function' ? cloud.currentUser() : null;
    if (!u) {
      revealed = false;
      goLogin();
    }
  });
})(window);
