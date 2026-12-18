/* ==========================================================================
   Cổng kiểm tra đăng nhập bắt buộc cho các trang học tập
   --------------------------------------------------------------------------
   - Lớp phủ #auth-boot giữ trang kín cho tới khi Firebase Auth xác nhận.
   - Chưa đăng nhập → chuyển sang dang-nhap.html?next=<đường dẫn hiện tại>.
   - Đã đăng nhập → gỡ lớp phủ và cho phép sử dụng trang.
   - Đăng xuất → quay lại trang đăng nhập.
   ========================================================================== */
(function (g) {
  'use strict';

  var doc = g.document;
  var LOGIN_PAGE = 'dang-nhap.html';
  var overlay = doc.getElementById('auth-boot');
  var cloud = g.OntapCloud;
  var redirecting = false;
  var revealed = false;
  var slowTimer = null;
  var bodyObserver = null;

  function isLoginPage() {
    return /(^|\/)dang-nhap\.html$/.test(g.location.pathname);
  }

  function currentTarget() {
    return g.location.pathname + g.location.search + g.location.hash;
  }

  function goLogin() {
    if (redirecting || isLoginPage()) return;
    redirecting = true;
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
    if (overlay) overlay.hidden = true;
  }

  function onUser(user) {
    var u = user || (cloud && typeof cloud.currentUser === 'function' ? cloud.currentUser() : null);
    if (u) reveal();
    else goLogin();
  }

  setPendingLock(true);
  setInert(true);
  watchBody();

  if (overlay) {
    var retryBtn = overlay.querySelector('.auth-boot-retry');
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        resetHelp();
        g.location.reload();
      });
    }
    slowTimer = setTimeout(function () {
      showHelp(
        'Chưa xác minh được đăng nhập',
        'Kết nối tới dịch vụ đăng nhập đang chậm hoặc bị chặn. Hãy kiểm tra mạng rồi bấm Thử lại.'
      );
    }, 12000);
  }

  if (!cloud) {
    if (slowTimer) { clearTimeout(slowTimer); slowTimer = null; }
    showHelp(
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

  /* Khi quay lại tab / trang từ bộ nhớ đệm: kiểm tra lại trạng thái. */
  g.addEventListener('pageshow', function () {
    if (redirecting) return;
    var u = cloud && typeof cloud.currentUser === 'function' ? cloud.currentUser() : null;
    if (!u && revealed) {
      revealed = false;
      goLogin();
    }
  });

  doc.addEventListener('visibilitychange', function () {
    if (doc.visibilityState !== 'visible' || redirecting) return;
    var u = cloud && typeof cloud.currentUser === 'function' ? cloud.currentUser() : null;
    if (!u && revealed) {
      revealed = false;
      goLogin();
    }
  });
})(window);
