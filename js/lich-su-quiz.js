/* ==========================================================================
   TRẮC NGHIỆM LỊCH SỬ 12 — thi thử 24 ABCD + 4 đúng/sai bốc ngẫu nhiên;
   luyện tập đầy đủ 48 ABCD + 8 đúng/sai.
   Không phụ thuộc renderer Tiếng Anh/Hóa học/Sinh học.
   - Thi thử: bốc ngẫu nhiên 24/48 ABCD + 4/8 đúng/sai mỗi lượt, đếm ngược
     45 phút, nộp bài mới lộ đáp án.
   - Luyện tập: đủ 48 ABCD + 8 đúng/sai, chấm và giải thích ngay sau mỗi câu/ý.
   - Tự động lưu bài đang làm và đồng bộ tiến trình/điểm lên Firebase.
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.LS_QUIZ;
  if (!DATA || !DATA.questions || !DATA.questions.length) return;

  var BEST_KEY = 'ontap:ls-quiz-best';
  var PROGRESS_PREFIX = 'ontap:ls-quiz-progress:';
  var LAST_SHUFFLE_KEY = 'ontap:ls-quiz-last-shuffle';
  var EXAM_ID = 'hk1';
  var MODES = ['exam', 'practice'];
  var MODE = { exam: 'Thi thử', practice: 'Luyện tập' };
  var LETTERS = ['A', 'B', 'C', 'D'];
  var TF_LABELS = ['a', 'b', 'c', 'd'];

  /* ---------- Ngân hàng 48 ABCD (raw 0–47) rồi 8 đúng/sai (raw 48–55) ---------- */
  var RAW_ITEMS = [];
  (DATA.questions || []).forEach(function (q) {
    RAW_ITEMS.push({ type: 'mcq', part: 1, data: q });
  });
  (DATA.trueFalse || []).forEach(function (q) {
    RAW_ITEMS.push({ type: 'tf', part: 2, data: q });
  });

  var RAW_MCQ_COUNT = (DATA.questions || []).length;
  var RAW_TF_COUNT = (DATA.trueFalse || []).length;
  var TOTAL = RAW_ITEMS.length;
  var EXAM_MCQ = 24;
  var EXAM_TF = 4;
  var EXAM_TOTAL = EXAM_MCQ + EXAM_TF;
  var DURATION = DATA.meta && DATA.meta.duration ? DATA.meta.duration : 45 * 60;

  function totalFor(mode) { return mode === 'exam' ? EXAM_TOTAL : TOTAL; }
  function totalUnitsFor(mode) {
    if (mode === 'exam') return EXAM_MCQ + EXAM_TF * 4;
    return RAW_ITEMS.reduce(function (sum, item) { return sum + itemUnitMax(item); }, 0);
  }
  function unitPointFor(mode) {
    var units = totalUnitsFor(mode);
    return units ? 10 / units : 0;
  }

  function emptyTfAnswer(item) {
    var n = item && item.data && item.data.statements ? item.data.statements.length : 4;
    var out = [];
    for (var i = 0; i < n; i++) out.push(null);
    return out;
  }

  function tfComplete(ans, n) {
    if (!Array.isArray(ans) || ans.length !== n) return false;
    for (var i = 0; i < n; i++) {
      if (ans[i] !== true && ans[i] !== false) return false;
    }
    return true;
  }

  function tfTouched(ans) {
    if (!Array.isArray(ans)) return false;
    for (var i = 0; i < ans.length; i++) {
      if (ans[i] === true || ans[i] === false) return true;
    }
    return false;
  }

  function itemUnitMax(item) {
    if (item.type === 'tf') {
      return item.data.statements ? item.data.statements.length : 4;
    }
    return 1;
  }

  function itemQuestion(item) {
    return item && item.type === 'mcq' ? item : (item && item.data);
  }

  function itemUnits(item, ans) {
    if (item.type === 'mcq') return ans === item.answer ? 1 : 0;
    var n = itemUnitMax(item);
    var c = 0;
    for (var i = 0; i < n; i++) {
      if (Array.isArray(ans) && ans[i] === item.data.statements[i].answer) c++;
    }
    return c;
  }

  function pointsForUnits(units, mode) { return units * unitPointFor(mode); }

  function normalizeAnswer(item, v) {
    if (item.type === 'mcq') {
      var src = item.options ? item : (item.data || item);
      var count = src && Array.isArray(src.options) ? src.options.length : 0;
      return (typeof v === 'number' && v >= 0 && v < count) ? v : null;
    }
    var out = emptyTfAnswer(item);
    var n = out.length;
    if (Array.isArray(v)) {
      for (var i = 0; i < n; i++) {
        out[i] = (v[i] === true || v[i] === false) ? v[i] : null;
      }
    }
    return out;
  }

  function itemTouched(item, ans) {
    if (item.type === 'mcq') return ans != null;
    return tfTouched(ans);
  }

  function itemCompleted(item, ans) {
    if (item.type === 'mcq') return ans != null;
    return tfComplete(ans, itemUnitMax(item));
  }

  function itemState(item, ans) {
    if (!itemTouched(item, ans)) return 'blank';
    var u = itemUnits(item, ans);
    var max = itemUnitMax(item);
    if (u >= max) return 'correct';
    if (u > 0) return 'partial';
    return 'wrong';
  }

  var QUESTIONS = [];

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function formatClock(sec) {
    sec = Math.max(0, Math.floor(sec));
    return pad(Math.floor(sec / 60)) + ':' + pad(sec % 60);
  }

  function formatDuration(sec) {
    sec = Math.max(0, Math.floor(sec));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    if (m <= 0) return s + ' giây';
    return m + ' phút ' + pad(s) + ' giây';
  }

  function formatDate(ts) {
    if (!ts) return '—';
    var d = new Date(ts);
    return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() +
      ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function formatScore(score) {
    var rounded = Math.round(score * 1000) / 1000;
    return String(rounded).replace('.', ',');
  }

  function formatPoint(value) {
    var rounded = Math.round(value * 1000) / 1000;
    return String(rounded).replace('.', ',');
  }

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }

  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* bo qua */ }
  }

  function removeJSON(key) {
    try { localStorage.removeItem(key); } catch (e) { /* bo qua */ }
  }

  function cloudApi() { return window.OntapCloud || null; }

  function progressKey(mode) { return PROGRESS_PREFIX + mode; }
  function scoreCategory(mode) { return 'ls:' + EXAM_ID + ':' + mode; }

  /* ---------- Xáo thứ tự câu hỏi & lựa chọn ABCD theo lượt làm ---------- */
  function identityOrder(n) {
    var order = [];
    for (var i = 0; i < n; i++) order.push(i);
    return order;
  }

  function sameOrder(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }

  function validOrder(order, n) {
    if (!Array.isArray(order) || order.length !== n) return false;
    var seen = {};
    for (var i = 0; i < order.length; i++) {
      var v = order[i];
      if (typeof v !== 'number' || v % 1 !== 0 || v < 0 || v >= n || seen[v]) return false;
      seen[v] = true;
    }
    return true;
  }

  function validQOrder(order, mode) {
    if (mode === 'exam') {
      if (!Array.isArray(order) || order.length !== EXAM_TOTAL) return false;
      var seenM = {}, seenT = {};
      for (var i = 0; i < EXAM_MCQ; i++) {
        var mv = order[i];
        if (typeof mv !== 'number' || mv % 1 !== 0 || mv < 0 || mv >= RAW_MCQ_COUNT || seenM[mv]) return false;
        seenM[mv] = true;
      }
      for (var j = EXAM_MCQ; j < EXAM_TOTAL; j++) {
        var tv = order[j];
        if (typeof tv !== 'number' || tv % 1 !== 0 || tv < RAW_MCQ_COUNT || tv >= RAW_MCQ_COUNT + RAW_TF_COUNT || seenT[tv]) return false;
        seenT[tv] = true;
      }
      return true;
    }
    if (!Array.isArray(order) || order.length !== TOTAL) return false;
    var seen = {};
    for (var a = 0; a < RAW_MCQ_COUNT; a++) {
      var v1 = order[a];
      if (typeof v1 !== 'number' || v1 % 1 !== 0 || v1 < 0 || v1 >= RAW_MCQ_COUNT || seen[v1]) return false;
      seen[v1] = true;
    }
    seen = {};
    for (var b = RAW_MCQ_COUNT; b < TOTAL; b++) {
      var v2 = order[b];
      if (typeof v2 !== 'number' || v2 % 1 !== 0 || v2 < RAW_MCQ_COUNT || v2 >= TOTAL || seen[v2]) return false;
      seen[v2] = true;
    }
    return true;
  }

  function canonicalQOrder(mode) {
    if (mode === 'exam') {
      var out = [];
      for (var i = 0; i < EXAM_MCQ; i++) out.push(i);
      for (var t = 0; t < EXAM_TF; t++) out.push(RAW_MCQ_COUNT + t);
      return out;
    }
    return identityOrder(TOTAL);
  }

  function sameSet(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    var sa = a.slice().sort(function (x, y) { return x - y; });
    var sb = b.slice().sort(function (x, y) { return x - y; });
    for (var i = 0; i < sa.length; i++) if (sa[i] !== sb[i]) return false;
    return true;
  }

  function pickSubset(baseList, take, avoidSets) {
    var base = baseList.slice();
    var n = base.length;
    if (take >= n) return base;
    var avoids = (avoidSets || []).filter(function (a) { return Array.isArray(a) && a.length === take; });
    function allowed(cand) {
      for (var i = 0; i < avoids.length; i++) if (sameSet(cand, avoids[i])) return false;
      return true;
    }
    for (var t = 0; t < 80; t++) {
      var arr = base.slice();
      for (var i = 0; i < take; i++) {
        var k = i + Math.floor(Math.random() * (n - i));
        var tmp = arr[i]; arr[i] = arr[k]; arr[k] = tmp;
      }
      var cand = arr.slice(0, take);
      if (allowed(cand)) return cand;
    }
    for (var s = 1; s < n; s++) {
      var win = [];
      for (var j = 0; j < take; j++) win.push(base[(s + j) % n]);
      if (allowed(win)) return win;
    }
    return base.slice(0, take);
  }

  function shuffledValues(baseList, avoids) {
    var base = baseList.slice();
    var n = base.length;
    if (n <= 1) return base;
    var avoidPerms = [];
    (avoids || [base]).forEach(function (a) {
      if (!Array.isArray(a) || a.length !== n) return;
      var idx = {};
      base.forEach(function (v, i) { idx[v] = i; });
      var perm = [];
      for (var i = 0; i < n; i++) {
        var v = a[i];
        if (!Object.prototype.hasOwnProperty.call(idx, v)) return;
        perm.push(idx[v]);
      }
      if (!validOrder(perm, n)) return;
      for (var j = 0; j < avoidPerms.length; j++) if (sameOrder(avoidPerms[j], perm)) return;
      avoidPerms.push(perm);
    });
    if (!avoidPerms.length) avoidPerms.push(identityOrder(n));

    function randomPerm() {
      var perm = identityOrder(n);
      for (var j = n - 1; j > 0; j--) {
        var k = Math.floor(Math.random() * (j + 1));
        var tmp = perm[j]; perm[j] = perm[k]; perm[k] = tmp;
      }
      return perm;
    }
    function allowed(p, arr) {
      for (var i = 0; i < arr.length; i++) if (sameOrder(p, arr[i])) return false;
      return true;
    }
    function mapBase(p) {
      return p.map(function (idx) { return base[idx]; });
    }
    for (var t = 0; t < 60; t++) {
      var p = randomPerm();
      if (allowed(p, avoidPerms)) return mapBase(p);
    }
    for (var i2 = 0; i2 < n - 1; i2++) {
      var cand = identityOrder(n);
      var swap = cand[i2]; cand[i2] = cand[i2 + 1]; cand[i2 + 1] = swap;
      if (allowed(cand, avoidPerms)) return mapBase(cand);
    }
    for (var shift = 1; shift < n; shift++) {
      var rot = [];
      for (var r = 0; r < n; r++) rot.push((r + shift) % n);
      if (allowed(rot, avoidPerms)) return mapBase(rot);
    }
    return mapBase(randomPerm());
  }

  function shuffledOrder(n, avoids) {
    return shuffledValues(identityOrder(n), avoids === undefined ? [identityOrder(n)] : avoids);
  }

  function makeAttemptShuffle(mode, prev) {
    mode = mode === 'practice' ? 'practice' : 'exam';
    prev = prev && typeof prev === 'object' ? prev : {};
    var mcqBase = identityOrder(RAW_MCQ_COUNT);
    var tfBase = [];
    for (var t = 0; t < RAW_TF_COUNT; t++) tfBase.push(RAW_MCQ_COUNT + t);
    var prevValid = prev.mode === mode && validQOrder(prev.qorder, mode);
    var qorder;

    if (mode === 'exam') {
      var mcqAvoid = [mcqBase.slice(0, EXAM_MCQ)];
      var tfAvoid = [tfBase.slice(0, EXAM_TF)];
      if (prevValid) {
        mcqAvoid.push(prev.qorder.slice(0, EXAM_MCQ));
        tfAvoid.push(prev.qorder.slice(EXAM_MCQ, EXAM_TOTAL));
      }
      qorder = pickSubset(mcqBase, EXAM_MCQ, mcqAvoid).concat(pickSubset(tfBase, EXAM_TF, tfAvoid));
    } else {
      var mcqAvoids = [];
      var tfAvoids = [];
      if (prevValid) {
        mcqAvoids.push(prev.qorder.slice(0, RAW_MCQ_COUNT));
        tfAvoids.push(prev.qorder.slice(RAW_MCQ_COUNT));
      }
      mcqAvoids.push(mcqBase);
      tfAvoids.push(tfBase);
      qorder = shuffledValues(mcqBase, mcqAvoids).concat(shuffledValues(tfBase, tfAvoids));
    }

    var prevOrders = Array.isArray(prev.orders) ? prev.orders : [];
    var orders = RAW_ITEMS.map(function (item, i) {
      if (item.type !== 'mcq') return null;
      var n = item.data.options.length;
      var base = identityOrder(n);
      var avoids = [];
      if (validOrder(prevOrders[i], n)) avoids.push(prevOrders[i].slice());
      avoids.push(base);
      return shuffledOrder(n, avoids);
    });
    return { mode: mode, qorder: qorder, orders: orders };
  }

  function normalizeOrders(rawOrders) {
    var source = Array.isArray(rawOrders) ? rawOrders : [];
    return RAW_ITEMS.map(function (item, i) {
      if (item.type === 'mcq') {
        var order = source[i];
        return validOrder(order, item.data.options.length) ? order.slice() : identityOrder(item.data.options.length);
      }
      return null;
    });
  }

  function normalizeQOrder(rawOrder, mode) {
    return validQOrder(rawOrder, mode) ? rawOrder.slice() : canonicalQOrder(mode);
  }

  function buildQuestions(orders, qorder, mode) {
    var qord = validQOrder(qorder, mode) ? qorder : canonicalQOrder(mode);
    return qord.map(function (rawIdx) {
      var item = RAW_ITEMS[rawIdx];
      if (item.type === 'tf') {
        return { type: 'tf', part: 2, data: item.data };
      }
      var q = item.data;
      var order = orders && orders[rawIdx];
      if (!validOrder(order, q.options.length)) order = identityOrder(q.options.length);
      return {
        type: 'mcq',
        part: 1,
        id: q.id,
        topic: q.topic,
        question: q.question,
        options: order.map(function (oi) { return q.options[oi]; }),
        answer: order.indexOf(q.answer),
        explain: q.explain,
        source: q.source
      };
    });
  }

  /* ---------- Kỷ lục trên thiết bị ---------- */
  function readBestMap() {
    var raw = readJSON(BEST_KEY, null);
    var out = {};
    if (!raw || typeof raw !== 'object') return out;
    MODES.forEach(function (mode) {
      var b = raw[mode];
      if (b && typeof b === 'object' && b.v === 2 && Number(b.total) === totalFor(mode) &&
        typeof b.score === 'number') {
        out[mode] = b;
      }
    });
    return out;
  }

  function saveBest(mode, result) {
    var best = readBestMap();
    var prev = best[mode];
    var better = !prev || result.score > prev.score + 1e-9 ||
      (Math.abs(result.score - prev.score) < 1e-9 && result.elapsed < (prev.elapsed == null ? Infinity : prev.elapsed));
    if (better) {
      best[mode] = {
        v: 2,
        score: result.score,
        correct: result.correct,
        partial: result.partial,
        total: totalFor(mode),
        elapsed: result.elapsed,
        ts: Date.now()
      };
      writeJSON(BEST_KEY, best);
    }
  }

  /* ---------- Tiến trình đang làm ---------- */
  function isValidProgress(p, mode) {
    if (!p || typeof p !== 'object' || p.mode !== mode || p.v !== 2) return false;
    if (!Array.isArray(p.answers) || p.answers.length !== totalFor(mode)) return false;
    if (p.orders !== undefined && p.orders !== null &&
      (!Array.isArray(p.orders) || p.orders.length !== TOTAL)) return false;
    if (p.qorder !== undefined && p.qorder !== null && !validQOrder(p.qorder, mode)) return false;
    return true;
  }

  function loadProgress(mode) {
    var p = readJSON(progressKey(mode), null);
    if (!isValidProgress(p, mode)) return null;
    return p;
  }

  function progressCounts(p) {
    var done = 0;
    var touched = 0;
    var partial = 0;
    var mode = p && p.mode === 'exam' ? 'exam' : 'practice';
    var view = buildQuestions(normalizeOrders(p && p.orders), normalizeQOrder(p && p.qorder, mode), mode);
    var n = totalFor(mode);
    for (var i = 0; i < n; i++) {
      var item = view[i];
      var ans = normalizeAnswer(item, p && p.answers ? p.answers[i] : null);
      if (itemCompleted(item, ans)) done++;
      if (itemTouched(item, ans)) touched++;
      if (itemTouched(item, ans) && !itemCompleted(item, ans)) partial++;
    }
    return { done: done, partial: partial, touched: touched };
  }

  function removeProgress(mode) {
    removeJSON(progressKey(mode));
    var c = cloudApi();
    if (c && typeof c.deleteProgress === 'function') c.deleteProgress(scoreCategory(mode));
  }

  /* ---------- Trạng thái ---------- */
  var state = {
    mode: 'exam',
    orders: null,
    qorder: null,
    answers: [],
    current: 0,
    startedAt: 0,
    deadline: 0,
    elapsedBase: 0,
    sessionStart: 0,
    elapsed: 0,
    remaining: DURATION,
    timerId: null,
    tick: 0,
    submitted: true,
    auto: false,
    filter: 'all',
    result: null,
    freshStart: false,
    scoreKey: '',
    cloudBaseAt: 0
  };

  var els = {};
  var lbMode = 'exam';

  function countCompleted() {
    return QUESTIONS.reduce(function (n, item, i) {
      return n + (itemCompleted(item, state.answers[i]) ? 1 : 0);
    }, 0);
  }

  function countPartial() {
    return QUESTIONS.reduce(function (n, item, i) {
      var ans = state.answers[i];
      return n + (itemTouched(item, ans) && !itemCompleted(item, ans) ? 1 : 0);
    }, 0);
  }

  function countTouched() {
    return QUESTIONS.reduce(function (n, item, i) {
      return n + (itemTouched(item, state.answers[i]) ? 1 : 0);
    }, 0);
  }

  function practiceElapsed() {
    if (state.mode !== 'practice') return 0;
    return Math.max(0, state.elapsedBase + Math.floor((Date.now() - state.sessionStart) / 1000));
  }

  function remainingNow() {
    return Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000));
  }

  function init() {
    els.app = $('#lsq-app');
    els.intro = $('#lsq-intro');
    els.exam = $('#lsq-exam');
    els.result = $('#lsq-result');
    els.start = $('#lsq-start');
    els.practice = $('#lsq-practice');
    els.best = $('#lsq-best');
    els.saved = $('#lsq-saved');
    els.topicList = $('#lsq-topic-list');
    els.qTopic = $('#lsq-q-topic');
    els.qCount = $('#lsq-q-count');
    els.qText = $('#lsq-q-text');
    els.stimulus = $('#lsq-stimulus');
    els.options = $('#lsq-options');
    els.explain = $('#lsq-explain');
    els.prev = $('#lsq-prev');
    els.next = $('#lsq-next');
    els.clear = $('#lsq-clear');
    els.submit = $('#lsq-submit');
    els.timer = $('#lsq-timer');
    els.timerKicker = $('#lsq-timer-kicker');
    els.modeBadge = $('#lsq-mode-badge');
    els.progress = $('#lsq-progress');
    els.progressText = $('#lsq-progress-text');
    els.answered = $('#lsq-answered');
    els.answeredTotal = $('#lsq-answered-total');
    els.palette = $('#lsq-palette');
    els.paletteNote = $('#lsq-palette-note');
    els.confirm = $('#lsq-confirm');
    els.confirmText = $('#lsq-confirm-text');
    els.confirmYes = $('#lsq-confirm-yes');
    els.lbSection = $('#lsq-lb-section');
    els.lbMode = $('#lsq-lb-mode');
    els.lbHost = $('#lsq-lb');

    if (!els.app || !els.start || !els.practice) return;

    renderIntroMeta();
    renderBest();
    renderSaved();
    renderLbPicker();
    bindEvents();
    mountIntroLeaderboard();
    syncCloudProgress();
    autoResumeFromUrl();
  }

  function renderIntroMeta() {
    var groups = {};
    RAW_ITEMS.forEach(function (item) {
      var topic = item.data.topic || 'Khác';
      groups[topic] = groups[topic] || { total: 0 };
      groups[topic].total++;
    });

    if (els.topicList) {
      els.topicList.innerHTML = Object.keys(groups).map(function (name) {
        return '<li><span>' + esc(name) + '</span><b>' + groups[name].total + ' câu</b></li>';
      }).join('');
    }
  }

  function renderBest() {
    if (!els.best) return;
    var best = readBestMap();
    var parts = MODES.filter(function (mode) { return best[mode]; }).map(function (mode) {
      var b = best[mode];
      return '<b>' + MODE[mode] + ':</b> ' + formatScore(b.score) + '/10 (' + b.correct + '/' + totalFor(mode) + ' câu đúng' +
        (b.partial ? ' · ' + b.partial + ' câu một phần' : '') + ')';
    });
    if (parts.length) {
      els.best.innerHTML = '🏅 Kỷ lục trên thiết bị — ' + parts.join(' · ');
    } else {
      els.best.textContent = 'Chưa có kết quả trên thiết bị này. Làm bài đầu tiên để lập kỷ lục!';
    }
  }

  function renderSaved() {
    if (!els.saved) return;
    var rows = MODES.map(function (mode) {
      var p = loadProgress(mode);
      if (!p) return '';
      var counts = progressCounts(p);
      return '<div class="lsq-saved-row">' +
        '<span class="lsq-saved-meta"><b>' + MODE[mode] + '</b> · Đã làm xong ' + counts.done + '/' + totalFor(mode) +
        ' câu' + (counts.partial ? ' · ' + counts.partial + ' câu làm dở' : '') +
        ' · Lưu lúc ' + esc(formatDate(p.updatedAt)) + '</span>' +
        '<span class="lsq-saved-actions">' +
        '<button type="button" class="btn small" data-resume="' + mode + '">Tiếp tục</button>' +
        '<button type="button" class="btn small ghost" data-discard="' + mode + '">Bỏ</button>' +
        '</span></div>';
    }).filter(Boolean);

    if (!rows.length) {
      els.saved.hidden = true;
      els.saved.innerHTML = '';
      return;
    }
    els.saved.hidden = false;
    els.saved.innerHTML = '<h3>Bài đang làm dở</h3>' + rows.join('');
  }

  function bindEvents() {
    els.start.addEventListener('click', function () { requestStart('exam'); });
    els.practice.addEventListener('click', function () { requestStart('practice'); });

    if (els.saved) {
      els.saved.addEventListener('click', function (e) {
        var resume = e.target.closest('[data-resume]');
        if (resume) {
          var mode = resume.getAttribute('data-resume');
          var saved = loadProgress(mode);
          if (saved) startQuiz(mode, { saved: saved });
          return;
        }
        var discard = e.target.closest('[data-discard]');
        if (discard) {
          var dmode = discard.getAttribute('data-discard');
          if (!window.confirm('Xóa bài ' + MODE[dmode] + ' đang làm dở trên thiết bị này?')) return;
          removeProgress(dmode);
          renderSaved();
          renderBest();
        }
      });
    }

    els.options.addEventListener('click', function (e) {
      if (state.submitted) return;
      var tfBtn = e.target.closest('[data-tf]');
      if (tfBtn) {
        chooseTf(Number(tfBtn.getAttribute('data-tf')), tfBtn.getAttribute('data-val') === 'true');
        return;
      }
      var optBtn = e.target.closest('[data-opt]');
      if (!optBtn) return;
      selectOption(Number(optBtn.getAttribute('data-opt')));
    });

    els.prev.addEventListener('click', function () { goTo(state.current - 1); });
    els.next.addEventListener('click', function () { goTo(state.current + 1); });
    els.clear.addEventListener('click', clearCurrent);
    els.submit.addEventListener('click', openConfirm);

    els.palette.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-jump]');
      if (!btn) return;
      goTo(Number(btn.getAttribute('data-jump')));
    });

    els.confirmYes.addEventListener('click', function () {
      closeDialog(els.confirm);
      finishQuiz(false);
    });

    $$('[data-close]', els.confirm).forEach(function (btn) {
      btn.addEventListener('click', function () { closeDialog(els.confirm); });
    });

    els.confirm.addEventListener('click', function (e) {
      if (e.target === els.confirm) closeDialog(els.confirm);
    });

    if (els.lbMode) {
      els.lbMode.addEventListener('change', function () {
        lbMode = els.lbMode.value === 'practice' ? 'practice' : 'exam';
        mountIntroLeaderboard();
      });
    }

    els.result.addEventListener('click', function (e) {
      var retry = e.target.closest('#lsq-retry');
      if (retry) {
        startQuiz(state.mode, { fresh: true });
        return;
      }
      var back = e.target.closest('#lsq-back');
      if (back) {
        showIntro();
        return;
      }
      var filter = e.target.closest('[data-filter]');
      if (filter) {
        state.filter = filter.getAttribute('data-filter');
        $$('[data-filter]', els.result).forEach(function (b) {
          b.classList.toggle('is-active', b === filter);
        });
        renderReview();
      }
    });

    document.addEventListener('keydown', onKeydown);
    window.addEventListener('pagehide', function () {
      if (!state.submitted && els.exam && !els.exam.hidden) {
        saveProgress();
        flushCloudProgress();
      }
    });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden' && !state.submitted && els.exam && !els.exam.hidden) {
        flushCloudProgress();
      }
    });
  }

  function onKeydown(e) {
    if (!els.exam || els.exam.hidden || state.submitted) return;
    if (els.confirm && els.confirm.open) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    var item = QUESTIONS[state.current];
    if (item && item.type === 'mcq') {
      var key = String(e.key || '').toLowerCase();
      var map = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
      if (Object.prototype.hasOwnProperty.call(map, key)) {
        e.preventDefault();
        selectOption(map[key]);
        return;
      }
    }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(state.current - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(state.current + 1); }
  }

  function requestStart(mode) {
    var saved = loadProgress(mode);
    if (saved && !window.confirm('Bạn có bài ' + MODE[mode] + ' đang làm dở. Bắt đầu bài mới? ' +
      'Bài cũ sẽ bị xóa; chọn Hủy rồi bấm Tiếp tục nếu muốn làm tiếp.')) return;
    startQuiz(mode, { fresh: true });
  }

  function startQuiz(mode, opts) {
    opts = opts || {};
    mode = mode === 'practice' ? 'practice' : 'exam';
    var saved = opts.saved || (opts.fresh ? null : loadProgress(mode));
    if (saved && !isValidProgress(saved, mode)) saved = null;

    clearInterval(state.timerId);
    state.mode = mode;
    var attemptTotal = totalFor(mode);
    if (saved) {
      state.orders = normalizeOrders(saved.orders);
      state.qorder = normalizeQOrder(saved.qorder, mode);
    } else {
      var sh = makeAttemptShuffle(mode, readJSON(LAST_SHUFFLE_KEY, null));
      state.orders = sh.orders;
      state.qorder = sh.qorder;
      writeJSON(LAST_SHUFFLE_KEY, { v: 1, mode: mode, qorder: sh.qorder, orders: sh.orders });
    }
    QUESTIONS = buildQuestions(state.orders, state.qorder, mode);
    state.answers = QUESTIONS.map(function (item, i) {
      var v = saved && saved.answers ? saved.answers[i] : null;
      return normalizeAnswer(item, v);
    });
    state.current = Math.max(0, Math.min(attemptTotal - 1, saved && typeof saved.current === 'number' ? saved.current : 0));
    state.startedAt = saved && typeof saved.startedAt === 'number' ? saved.startedAt : Date.now();
    state.deadline = mode === 'exam'
      ? (saved && typeof saved.deadline === 'number' ? saved.deadline : Date.now() + DURATION * 1000)
      : 0;
    state.elapsedBase = mode === 'practice' ? Math.max(0, Number(saved && saved.elapsed) || 0) : 0;
    state.sessionStart = Date.now();
    state.elapsed = state.elapsedBase;
    state.remaining = mode === 'exam' ? remainingNow() : 0;
    state.submitted = false;
    state.auto = false;
    state.filter = 'all';
    state.result = null;
    state.tick = 0;
    state.freshStart = !saved;
    state.scoreKey = '';
    state.cloudBaseAt = saved ? Number(saved.updatedAt) || 0 : 0;

    els.intro.hidden = true;
    els.result.hidden = true;
    els.result.innerHTML = '';
    if (els.lbSection) els.lbSection.hidden = true;
    els.exam.hidden = false;

    updateModeUI();
    renderQuestion();
    renderPalette();
    updateProgress();
    startTimer();
    saveProgress();
    window.addEventListener('beforeunload', warnUnload);
    if (els.app) els.app.scrollIntoView({ block: 'start' });
    if (els.qText) els.qText.focus({ preventScroll: true });

    try {
      history.replaceState({ mode: mode }, '', location.pathname + '?mode=' + mode);
    } catch (e) { /* bo qua */ }

    if (mode === 'exam' && remainingNow() <= 0) finishQuiz(true);
  }

  function updateModeUI() {
    var practice = state.mode === 'practice';
    if (els.modeBadge) {
      els.modeBadge.textContent = MODE[state.mode];
      els.modeBadge.classList.toggle('is-practice', practice);
    }
    if (els.timerKicker) els.timerKicker.textContent = practice ? 'Thời gian đã làm' : 'Thời gian còn lại';
    if (els.submit) els.submit.textContent = practice ? 'Xem kết quả' : 'Nộp bài';
    if (els.answeredTotal) els.answeredTotal.textContent = totalFor(state.mode);
    if (els.paletteNote) {
      els.paletteNote.textContent = practice
        ? 'Câu 1–48: ABCD · Câu 49–56: Đúng/Sai (mỗi câu 4 ý a–d)'
        : 'Câu 1–24: ABCD · Câu 25–28: Đúng/Sai (mỗi câu 4 ý a–d)';
    }
  }

  function autoResumeFromUrl() {
    var want = '';
    try { want = new URLSearchParams(location.search).get('mode') || ''; } catch (e) { want = ''; }
    if (want !== 'exam' && want !== 'practice') return;
    var saved = loadProgress(want);
    if (saved) startQuiz(want, { saved: saved });
  }

  function warnUnload(e) {
    if (state.submitted || !els.exam || els.exam.hidden) return;
    e.preventDefault();
    e.returnValue = '';
    return '';
  }

  function startTimer() {
    clearInterval(state.timerId);
    updateTimer();
    state.timerId = setInterval(function () {
      if (state.submitted) return;
      state.tick += 1;
      updateTimer();
      if (state.tick % 5 === 0) saveProgress();
    }, 1000);
  }

  function updateTimer() {
    if (state.submitted) return;
    if (state.mode === 'exam') {
      state.remaining = remainingNow();
      if (els.timer) {
        els.timer.textContent = formatClock(state.remaining);
        els.timer.classList.toggle('is-urgent', state.remaining <= 300);
      }
      if (state.remaining <= 0) finishQuiz(true);
    } else {
      state.elapsed = practiceElapsed();
      if (els.timer) {
        els.timer.textContent = formatClock(state.elapsed);
        els.timer.classList.remove('is-urgent');
      }
    }
  }

  function saveProgress() {
    if (state.submitted || !state.orders || !QUESTIONS.length) return;
    var payload = {
      v: 2,
      mode: state.mode,
      orders: state.orders,
      qorder: state.qorder,
      answers: state.answers,
      current: state.current,
      startedAt: state.startedAt,
      deadline: state.mode === 'exam' ? state.deadline : 0,
      elapsed: state.mode === 'practice' ? practiceElapsed() : 0,
      updatedAt: Date.now()
    };
    writeJSON(progressKey(state.mode), payload);
    var c = cloudApi();
    if (c && typeof c.saveProgress === 'function') c.saveProgress(scoreCategory(state.mode), payload);
  }

  function flushCloudProgress() {
    var c = cloudApi();
    if (!c || typeof c.flushProgress !== 'function' || state.submitted) return;
    Promise.resolve(c.flushProgress(scoreCategory(state.mode))).catch(function () { /* bo qua */ });
  }

  function restoreCloudProgress() {
    var c = cloudApi();
    if (!c || typeof c.pullProgress !== 'function' || state.submitted || state.freshStart) return;
    if (countTouched() > 0 || !els.exam || els.exam.hidden) return;
    var mode = state.mode;
    Promise.resolve(c.pullProgress(scoreCategory(mode))).then(function (rec) {
      if (!rec || !rec.payload || !isValidProgress(rec.payload, mode)) return;
      if (state.submitted || state.freshStart || state.mode !== mode) return;
      if (countTouched() > 0 || !els.exam || els.exam.hidden) return;
      if (Number(rec.updatedAt || 0) <= state.cloudBaseAt) return;
      startQuiz(mode, { saved: rec.payload });
    }).catch(function () { /* bo qua */ });
  }

  function syncCloudProgress() {
    var c = cloudApi();
    if (!c || typeof c.pullAllProgress !== 'function') return;
    var active = !state.submitted || (els.result && !els.result.hidden);
    Promise.resolve(c.pullAllProgress()).then(function (map) {
      if (!map) return;
      var changed = false;
      MODES.forEach(function (mode) {
        var cat = scoreCategory(mode);
        var rec = map[cat];
        var local = loadProgress(mode);
        var remoteValid = rec && rec.payload && isValidProgress(rec.payload, mode);
        var remoteAt = remoteValid ? Number(rec.updatedAt || rec.payload.updatedAt || 0) : 0;
        var localAt = local ? Number(local.updatedAt || 0) : 0;
        if (remoteValid && remoteAt > localAt) {
          if (active) return;
          writeJSON(progressKey(mode), rec.payload);
          changed = true;
        } else if (local && localAt > remoteAt && typeof c.saveProgress === 'function') {
          c.saveProgress(cat, local);
        }
      });
      if (changed && (!els.exam || els.exam.hidden)) {
        renderSaved();
        renderBest();
      }
    }).catch(function () { /* bo qua loi dong bo */ });
  }

  /* ---------- Hiển thị tư liệu / bảng dữ liệu ---------- */
  function tableHTML(table) {
    if (!table) return '';
    var html = '<div class="lsq-table-wrap"><table class="lsq-table">';
    if (table.caption) html += '<caption>' + esc(table.caption) + '</caption>';
    if (table.head && table.head.length) {
      html += '<thead><tr>' + table.head.map(function (h) {
        return '<th>' + esc(h) + '</th>';
      }).join('') + '</tr></thead>';
    }
    if (table.rows && table.rows.length) {
      html += '<tbody>' + table.rows.map(function (row) {
        return '<tr>' + row.map(function (cell) {
          return '<td>' + esc(cell) + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody>';
    }
    html += '</table></div>';
    return html;
  }

  function stimulusHTML(q) {
    var html = '';
    if (q.excerpt) {
      html += '<blockquote class="lsq-excerpt"><p>' + esc(q.excerpt) + '</p>' +
        (q.excerptSource ? '<cite>' + esc(q.excerptSource) + '</cite>' : '') +
        '</blockquote>';
    }
    if (q.table) html += tableHTML(q.table);
    return html;
  }

  function renderQuestion() {
    var item = QUESTIONS[state.current];
    if (!item) return;
    var q = itemQuestion(item);

    if (els.qTopic) {
      els.qTopic.textContent = (item.type === 'tf' ? 'Đúng/Sai · ' : '') + (q.topic || '');
    }
    if (els.qCount) els.qCount.textContent = 'Câu ' + (state.current + 1) + '/' + QUESTIONS.length;
    if (els.qText) els.qText.textContent = q.question || '';

    if (els.stimulus) {
      var stim = stimulusHTML(q);
      els.stimulus.innerHTML = stim;
      els.stimulus.hidden = !stim;
    }

    if (item.type === 'mcq') renderMcq(item);
    else renderTf(item);

    els.prev.disabled = state.current === 0;
    els.next.disabled = state.current === QUESTIONS.length - 1;
  }

  function renderMcq(item) {
    var q = item;
    var chosen = state.answers[state.current];
    var reveal = state.mode === 'practice' && chosen != null;

    els.options.innerHTML = q.options.map(function (opt, idx) {
      var cls = 'lsq-option';
      if (reveal) {
        if (idx === item.answer) cls += ' is-correct';
        else if (idx === chosen) cls += ' is-wrong';
        else cls += ' is-dim';
      } else if (idx === chosen) {
        cls += ' is-selected';
      }
      return '<button type="button" class="' + cls + '" data-opt="' + idx + '" aria-pressed="' +
        (idx === chosen ? 'true' : 'false') + '">' +
        '<span class="lsq-option-letter">' + LETTERS[idx] + '</span>' +
        '<span class="lsq-option-text">' + esc(opt) + '</span>' +
        '</button>';
    }).join('');

    if (els.clear) els.clear.disabled = chosen == null;

    if (els.explain) {
      if (reveal) {
        var ok = chosen === item.answer;
        els.explain.hidden = false;
        els.explain.classList.toggle('is-bad', !ok);
        els.explain.innerHTML = '<b>' + (ok
          ? 'Chính xác! Đáp án ' + LETTERS[item.answer] + '.'
          : 'Chưa đúng. Đáp án đúng là ' + LETTERS[item.answer] + '.') + '</b> ' +
          esc(q.explain) +
          '<div class="lsq-review-src">' + esc(q.source) + '</div>';
      } else {
        els.explain.hidden = true;
        els.explain.classList.remove('is-bad');
        els.explain.innerHTML = '';
      }
    }
  }

  function renderTf(item) {
    var q = item.data;
    var n = itemUnitMax(item);
    var ans = Array.isArray(state.answers[state.current]) ? state.answers[state.current] : emptyTfAnswer(item);
    var revealed = state.mode === 'practice';

    var rows = q.statements.map(function (st, i) {
      var v = ans[i];
      var answered = v === true || v === false;
      var rowCls = 'lsq-tf-row';
      if (answered && revealed) rowCls += (v === st.answer) ? ' is-correct' : ' is-wrong';

      function tfBtn(val, label) {
        var cls = 'lsq-tf-btn';
        if (answered && v === val) cls += ' is-selected';
        if (answered && revealed) {
          if (st.answer === val) cls += ' is-correct';
          else if (v === val) cls += ' is-wrong';
        }
        return '<button type="button" class="' + cls + '" data-tf="' + i + '" data-val="' + val +
          '" aria-pressed="' + (answered && v === val ? 'true' : 'false') + '">' + label + '</button>';
      }

      var explain = '';
      if (answered && revealed) {
        explain = '<p class="lsq-tf-explain' + (v === st.answer ? ' is-ok' : ' is-bad') + '">' +
          '<b>' + (v === st.answer ? 'Chính xác. ' : 'Chưa đúng. ') + '</b>' +
          esc(st.explain || '') + '</p>';
      }

      return '<div class="' + rowCls + '">' +
        '<span class="lsq-tf-label">' + (TF_LABELS[i] || (i + 1)) + ')</span>' +
        '<p class="lsq-tf-text">' + esc(st.text) + '</p>' +
        '<div class="lsq-tf-btns">' + tfBtn(true, 'Đúng') + tfBtn(false, 'Sai') + '</div>' +
        explain +
        '</div>';
    }).join('');

    els.options.innerHTML = '<div class="lsq-tf-list">' + rows + '</div>';

    var touched = tfTouched(ans);
    if (els.clear) els.clear.disabled = !touched;

    if (els.explain) {
      var allDone = tfComplete(ans, n);
      if (revealed && allDone) {
        var correctCount = 0;
        for (var i = 0; i < n; i++) if (ans[i] === q.statements[i].answer) correctCount++;
        var got = pointsForUnits(correctCount, state.mode);
        var max = pointsForUnits(n, state.mode);
        var allOk = correctCount === n;
        els.explain.hidden = false;
        els.explain.classList.toggle('is-bad', !allOk);
        els.explain.innerHTML = '<b>' + (allOk
          ? 'Chính xác cả ' + n + ' ý!'
          : 'Đã trả lời đủ ' + n + ' ý — đúng ' + correctCount + '/' + n + ' ý (' +
            formatPoint(got) + '/' + formatPoint(max) + ' điểm).') + '</b> ' +
          esc(q.explain) +
          '<div class="lsq-review-src">' + esc(q.source) + '</div>';
      } else {
        els.explain.hidden = true;
        els.explain.classList.remove('is-bad');
        els.explain.innerHTML = '';
      }
    }
  }

  function selectOption(idx) {
    if (state.submitted) return;
    var item = QUESTIONS[state.current];
    if (!item || item.type !== 'mcq') return;
    if (idx < 0 || idx >= item.options.length) return;
    state.answers[state.current] = idx;
    renderQuestion();
    renderPalette();
    updateProgress();
    saveProgress();
  }

  function chooseTf(statementIndex, val) {
    if (state.submitted) return;
    var item = QUESTIONS[state.current];
    if (!item || item.type !== 'tf') return;
    var n = itemUnitMax(item);
    if (statementIndex < 0 || statementIndex >= n) return;
    var ans = Array.isArray(state.answers[state.current])
      ? state.answers[state.current].slice()
      : emptyTfAnswer(item);
    ans[statementIndex] = val === true;
    state.answers[state.current] = ans;
    renderQuestion();
    renderPalette();
    updateProgress();
    saveProgress();
  }

  function clearCurrent() {
    if (state.submitted) return;
    var item = QUESTIONS[state.current];
    if (!item) return;
    state.answers[state.current] = item.type === 'tf' ? emptyTfAnswer(item) : null;
    renderQuestion();
    renderPalette();
    updateProgress();
    saveProgress();
  }

  function goTo(index) {
    if (index < 0 || index >= QUESTIONS.length) return;
    state.current = index;
    renderQuestion();
    renderPalette();
    updateProgress();
    saveProgress();
    if (els.qText) els.qText.focus({ preventScroll: true });
    var card = $('.lsq-question-card');
    if (card) card.scrollIntoView({ block: 'nearest' });
  }

  function renderPalette() {
    els.palette.innerHTML = QUESTIONS.map(function (item, idx) {
      var ans = state.answers[idx];
      var classes = ['lsq-pal-btn'];
      if (itemCompleted(item, ans)) classes.push('is-answered');
      else if (itemTouched(item, ans)) classes.push('is-partial');
      if (idx === state.current) classes.push('is-current');
      var kind = item.type === 'tf' ? 'Đúng/Sai' : 'ABCD';
      return '<button type="button" class="' + classes.join(' ') + '" data-jump="' + idx +
        '" data-part="' + item.part + '" title="Câu ' + (idx + 1) + ' · ' + kind +
        '" aria-label="Đi tới câu ' + (idx + 1) + ' · ' + kind + '" aria-current="' +
        (idx === state.current ? 'true' : 'false') + '">' + (idx + 1) + '</button>';
    }).join('');
  }

  function updateProgress() {
    var done = countCompleted();
    var n = totalFor(state.mode);
    if (els.answered) els.answered.textContent = done;
    if (els.progressText) els.progressText.textContent = done + '/' + n;
    if (els.progress) els.progress.style.width = (n ? done / n * 100 : 0) + '%';
    if (els.submit && state.mode === 'exam' && !state.submitted) {
      els.submit.textContent = done === n ? 'Nộp bài →' : 'Nộp bài';
    }
  }

  function openConfirm() {
    if (state.submitted) return;
    var n = totalFor(state.mode);
    var unanswered = n - countCompleted();
    var partial = countPartial();
    var extra = partial > 0 ? ' (' + partial + ' câu đúng/sai đang làm dở)' : '';
    var text;
    if (state.mode === 'practice') {
      text = unanswered > 0
        ? 'Bạn còn ' + unanswered + ' câu chưa hoàn thành' + extra +
          '. Các câu/ý bỏ trống sẽ không được điểm. Xem kết quả ngay?'
        : 'Bạn đã hoàn thành đủ ' + n + ' câu. Xem kết quả và lời giải chi tiết?';
    } else {
      text = unanswered > 0
        ? 'Bạn còn ' + unanswered + ' câu chưa hoàn thành' + extra +
          '. Các câu/ý bỏ trống sẽ không được điểm. Nộp bài ngay?'
        : 'Bạn đã hoàn thành đủ ' + n + ' câu. Nộp bài để xem kết quả và lời giải chi tiết?';
    }
    if (els.confirmText) els.confirmText.textContent = text;
    if (els.confirmYes) els.confirmYes.textContent = state.mode === 'practice' ? 'Xem kết quả' : 'Nộp bài';

    if (els.confirm && typeof els.confirm.showModal === 'function') {
      els.confirm.showModal();
    } else if (window.confirm(text)) {
      finishQuiz(false);
    }
  }

  function closeDialog(dlg) {
    if (!dlg) return;
    if (typeof dlg.close === 'function') dlg.close();
    else dlg.removeAttribute('open');
  }

  function finishQuiz(auto) {
    if (state.submitted) return;
    state.submitted = true;
    state.auto = !!auto;
    clearInterval(state.timerId);
    window.removeEventListener('beforeunload', warnUnload);

    var full = 0;
    var partial = 0;
    var wrong = 0;
    var blank = 0;
    var units = 0;
    var byTopic = {};

    QUESTIONS.forEach(function (item, idx) {
      var q = itemQuestion(item);
      var topic = byTopic[q.topic] || (byTopic[q.topic] = {
        units: 0, maxUnits: 0, correct: 0, partial: 0, wrong: 0, blank: 0, total: 0
      });
      topic.total++;
      topic.maxUnits += itemUnitMax(item);
      var ans = state.answers[idx];
      var st = itemState(item, ans);
      var u = itemUnits(item, ans);
      units += u;
      topic.units += u;
      if (st === 'correct') { full++; topic.correct++; }
      else if (st === 'partial') { partial++; topic.partial++; }
      else if (st === 'blank') { blank++; topic.blank++; }
      else { wrong++; topic.wrong++; }
    });

    var elapsed;
    if (state.mode === 'exam') {
      elapsed = auto ? DURATION : Math.min(DURATION, Math.max(0, DURATION - remainingNow()));
      state.remaining = auto ? 0 : remainingNow();
    } else {
      elapsed = practiceElapsed();
    }

    state.result = {
      correct: full,
      partial: partial,
      wrong: wrong,
      blank: blank,
      units: units,
      totalUnits: totalUnitsFor(state.mode),
      elapsed: elapsed,
      byTopic: byTopic,
      score: pointsForUnits(units, state.mode),
      auto: !!auto
    };

    if (els.confirm && els.confirm.open) closeDialog(els.confirm);
    removeProgress(state.mode);
    saveBest(state.mode, state.result);
    submitCloudScore();
    renderResult();
    els.exam.hidden = true;
    els.intro.hidden = true;
    els.result.hidden = false;
    if (els.lbSection) els.lbSection.hidden = true;
    els.result.scrollIntoView({ block: 'start' });
  }

  function submitCloudScore() {
    var c = cloudApi();
    if (!state.result || !c || typeof c.submitScore !== 'function') return;
    var identityKey;
    if (c.status && c.status().mode === 'firebase') {
      var u = c.currentUser && c.currentUser();
      identityKey = u ? u.uid : 'signed-out';
    } else {
      var localId = c.localIdentity && c.localIdentity();
      identityKey = localId ? localId.uid : 'local';
    }
    if (state.scoreKey === identityKey) return;
    state.scoreKey = identityKey;

    var r = state.result;
    Promise.resolve(c.submitScore(scoreCategory(state.mode), {
      score: Math.round(r.score * 1000) / 1000,
      max: 10,
      percent: r.totalUnits ? Math.round(r.units * 10000 / r.totalUnits) / 100 : 0,
      correct: r.correct,
      partial: r.partial,
      total: totalFor(state.mode),
      timeSec: r.elapsed,
      mode: state.mode,
      modeLabel: MODE[state.mode],
      examId: EXAM_ID,
      title: 'Lịch sử 12 · HK1'
    })).catch(function () { /* khong chan ket qua */ });
  }

  function rankFor(score) {
    if (score >= 9) return { label: 'NHÀ SỬ HỌC XUẤT SẮC', cls: 'is-gold', msg: 'Gần như hoàn hảo! Kiến thức của bạn rất chắc.' };
    if (score >= 8) return { label: 'RẤT TỐT', cls: 'is-green', msg: 'Bạn nắm rất tốt các mốc và nội dung trọng tâm. Chỉ cần rà lại vài câu sai.' };
    if (score >= 6.5) return { label: 'KHÁ', cls: 'is-blue', msg: 'Nền tảng khá ổn. Hãy đọc lại phần giải thích của các câu sai để chắc kiến thức.' };
    if (score >= 5) return { label: 'TRUNG BÌNH', cls: 'is-orange', msg: 'Bạn đã đạt mức đạt. Nên ôn lại các chủ đề còn yếu và làm lại bài.' };
    return { label: 'CẦN ÔN LẠI', cls: 'is-red', msg: 'Đừng lo — mở sổ tay trong game và ôn theo từng chủ đề, rồi làm lại bài nhé.' };
  }

  function renderResult() {
    var r = state.result;
    if (!r) return;
    var rank = rankFor(r.score);

    var statsHtml =
      '<div class="lsq-stat"><b>' + formatScore(r.score) + '</b><span>điểm / 10</span></div>' +
      '<div class="lsq-stat"><b class="is-ok">' + r.correct + '</b><span>câu đúng</span></div>' +
      '<div class="lsq-stat"><b class="is-mid">' + r.partial + '</b><span>đúng một phần</span></div>' +
      '<div class="lsq-stat"><b class="is-bad">' + r.wrong + '</b><span>câu sai</span></div>' +
      '<div class="lsq-stat"><b>' + r.blank + '</b><span>bỏ trống</span></div>' +
      '<div class="lsq-stat"><b>' + esc(formatDuration(r.elapsed)) + '</b><span>thời gian làm bài</span></div>';

    var shownTotal = totalFor(state.mode);
    var topicRows = Object.keys(r.byTopic).map(function (name) {
      var t = r.byTopic[name];
      var pct = t.maxUnits ? Math.round(t.units * 100 / t.maxUnits) : 0;
      var unitPt = unitPointFor(state.mode);
      return '<tr><td>' + esc(name) + '</td><td>' +
        formatPoint(t.units * unitPt) + '/' + formatPoint(t.maxUnits * unitPt) +
        '</td><td>' + pct + '%</td></tr>';
    }).join('');

    var filters = [
      { key: 'all', label: 'Tất cả', count: shownTotal },
      { key: 'wrong', label: 'Câu sai', count: r.wrong },
      { key: 'partial', label: 'Đúng một phần', count: r.partial },
      { key: 'blank', label: 'Bỏ trống', count: r.blank },
      { key: 'correct', label: 'Câu đúng', count: r.correct }
    ].map(function (f) {
      return '<button type="button" class="lsq-filter' + (state.filter === f.key ? ' is-active' : '') +
        '" data-filter="' + f.key + '">' + f.label + ' (' + f.count + ')</button>';
    }).join('');

    els.result.innerHTML =
      '<div class="lsq-result-card">' +
        '<header class="lsq-result-hero">' +
          '<span class="lsq-kicker">KẾT QUẢ · ' + MODE[state.mode].toUpperCase() + '</span>' +
          '<div class="lsq-score-pair"><strong>' + r.correct + '</strong><span>/ ' + shownTotal + ' câu đúng trọn' +
            (r.partial > 0 ? ' · ' + r.partial + ' câu đúng một phần' : '') + '</span></div>' +
          '<div class="lsq-rank ' + rank.cls + '">' + rank.label + '</div>' +
          '<p>' + rank.msg + '</p>' +
          (r.auto ? '<p class="lsq-auto-note">⏰ Hết giờ — bài làm đã được nộp tự động.</p>' : '') +
        '</header>' +
        '<div class="lsq-result-body">' +
          '<div class="lsq-result-stats">' + statsHtml + '</div>' +
          '<div id="lsq-result-lb" class="result-lb-wrap"></div>' +
          '<section class="lsq-breakdown">' +
            '<h2>Kết quả theo chủ đề</h2>' +
            '<table><thead><tr><th>Chủ đề</th><th>Điểm</th><th>Tỉ lệ</th></tr></thead><tbody>' + topicRows + '</tbody></table>' +
          '</section>' +
          '<section class="lsq-review">' +
            '<div class="lsq-review-top">' +
              '<h2>Xem lại bài</h2>' +
              '<div class="lsq-filters">' + filters + '</div>' +
            '</div>' +
            '<div class="lsq-review-list" id="lsq-review-list"></div>' +
          '</section>' +
          '<div class="lsq-result-actions">' +
            '<button type="button" class="btn" id="lsq-retry">↺ Làm lại ' + MODE[state.mode].toLowerCase() + '</button>' +
            '<button type="button" class="btn ghost" id="lsq-back">← Chọn chế độ</button>' +
            '<a class="btn ghost" href="lich-su-game.html">🎲 Chơi game bàn cờ</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    mountResultLeaderboard();
    renderReview();
  }

  function mountResultLeaderboard() {
    var host = $('#lsq-result-lb');
    var c = cloudApi();
    if (!host || !c || typeof c.mountLeaderboard !== 'function') return;
    c.mountLeaderboard(host, scoreCategory(state.mode), {
      title: 'Bảng xếp hạng · Lịch sử 12 · HK1',
      subtitle: MODE[state.mode] + ' · ' + formatScore(state.result.score) + '/10 điểm',
      limit: 10
    });
  }

  function renderLbPicker() {
    if (!els.lbMode) return;
    els.lbMode.innerHTML = MODES.map(function (mode) {
      return '<option value="' + mode + '"' + (mode === lbMode ? ' selected' : '') + '>' + MODE[mode] + '</option>';
    }).join('');
  }

  function mountIntroLeaderboard() {
    if (!els.lbHost) return;
    var c = cloudApi();
    if (!c || typeof c.mountLeaderboard !== 'function') return;
    c.mountLeaderboard(els.lbHost, scoreCategory(lbMode), {
      title: 'Bảng xếp hạng · Lịch sử 12 · HK1',
      subtitle: MODE[lbMode] + ' · điểm cao nhất của mỗi tài khoản',
      limit: 10
    });
  }

  function renderReview() {
    var list = $('#lsq-review-list');
    if (!list) return;

    var html = '';
    QUESTIONS.forEach(function (item, idx) {
      var q = itemQuestion(item);
      var ans = state.answers[idx];
      var status = itemState(item, ans);
      if (state.filter !== 'all' && state.filter !== status) return;
      var isOpen = status !== 'correct';

      var bodyHtml = '';
      if (item.type === 'mcq') {
        var chosen = ans;
        bodyHtml = '<div class="lsq-review-options">' + item.options.map(function (opt, oi) {
          var classes = ['lsq-review-option'];
          var mark = '';
          if (oi === item.answer) {
            classes.push('is-correct');
            mark = '<span class="lsq-mark">Đáp án đúng</span>';
          }
          if (oi === chosen && oi !== item.answer) {
            classes.push('is-wrong');
            mark = '<span class="lsq-mark">Bạn chọn</span>';
          }
          if (oi === chosen && oi === item.answer) {
            mark = '<span class="lsq-mark">Bạn chọn · Đáp án đúng</span>';
          }
          return '<div class="' + classes.join(' ') + '">' +
            '<span class="lsq-option-letter">' + LETTERS[oi] + '</span>' +
            '<span class="lsq-option-text">' + esc(opt) + '</span>' + mark + '</div>';
        }).join('') + '</div>';
      } else {
        bodyHtml = '<ul class="lsq-review-tf">' + q.statements.map(function (st, i) {
          var v = Array.isArray(ans) ? ans[i] : null;
          var rowCls = v == null ? 'is-blank' : (v === st.answer ? 'is-correct' : 'is-wrong');
          return '<li class="' + rowCls + '">' +
            '<div class="lsq-review-tf-head"><b>' + (TF_LABELS[i] || (i + 1)) + ')</b><span>' + esc(st.text) + '</span></div>' +
            '<span class="lsq-review-ans">Bạn chọn: ' + (v == null ? '—' : (v ? 'Đúng' : 'Sai')) +
            ' · Đáp án: ' + (st.answer ? 'Đúng' : 'Sai') + '</span>' +
            (st.explain ? '<em>' + esc(st.explain) + '</em>' : '') +
            '</li>';
        }).join('') + '</ul>';
      }

      var statusText;
      if (status === 'correct') statusText = 'Đúng';
      else if (status === 'partial') statusText = 'Một phần · ' + itemUnits(item, ans) + '/' + itemUnitMax(item) + ' ý';
      else if (status === 'blank') statusText = 'Bỏ trống';
      else statusText = 'Sai';

      html += '<details class="lsq-review-item ' + (status === 'correct' ? 'is-correct' : 'is-other') + '"' +
        (isOpen ? ' open' : '') + '>' +
        '<summary>' +
          '<span class="lsq-review-q"><b>Câu ' + (idx + 1) + '</b> ' +
            (item.type === 'tf' ? '<span class="lsq-review-kind">Đúng/Sai</span> ' : '') +
            esc(q.question) + '</span>' +
          '<span class="lsq-review-status ' + status + '">' + statusText + '</span>' +
        '</summary>' +
        '<div class="lsq-review-body">' +
          stimulusHTML(q) +
          bodyHtml +
          '<div class="lsq-review-explain"><b>Giải thích:</b> ' + esc(q.explain) +
            '<div class="lsq-review-src">' + esc(q.source) + '</div>' +
          '</div>' +
        '</div>' +
      '</details>';
    });

    list.innerHTML = html || '<p class="lsq-empty">Không có câu nào trong nhóm này.</p>';
  }

  function showIntro() {
    clearInterval(state.timerId);
    window.removeEventListener('beforeunload', warnUnload);
    state.submitted = true;
    state.result = null;
    els.exam.hidden = true;
    els.result.hidden = true;
    els.result.innerHTML = '';
    els.intro.hidden = false;
    if (els.lbSection) els.lbSection.hidden = false;
    try { history.replaceState({}, '', location.pathname); } catch (e) { /* bo qua */ }
    renderBest();
    renderSaved();
    mountIntroLeaderboard();
    els.intro.scrollIntoView({ block: 'start' });
  }

  function onAuthChange() {
    if (state.result && state.submitted) submitCloudScore();
    syncCloudProgress();
    if (!state.submitted && !state.freshStart) restoreCloudProgress();
  }

  var c = cloudApi();
  if (c) {
    if (typeof c.onAuthChange === 'function') c.onAuthChange(onAuthChange);
    window.addEventListener('ontap:authchange', onAuthChange);
    if (c.ready && typeof c.ready.then === 'function') {
      c.ready.then(function () {
        syncCloudProgress();
        if (!state.submitted && !state.freshStart) restoreCloudProgress();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
