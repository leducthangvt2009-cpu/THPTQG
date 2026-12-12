/* ==========================================================================
   TRẮC NGHIỆM LỊCH SỬ 12 — thi thử & luyện tập ABCD
   Không phụ thuộc renderer Tiếng Anh/Hóa học.
   - Thi thử: đếm ngược 45 phút, nộp bài mới lộ đáp án.
   - Luyện tập: chấm và giải thích ngay sau mỗi câu, không giới hạn thời gian.
   - Tự động lưu bài đang làm và đồng bộ tiến trình/điểm lên Firebase.
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.LS_QUIZ;
  if (!DATA || !DATA.questions || !DATA.questions.length) return;

  var TOTAL = DATA.questions.length;
  var DURATION = DATA.meta && DATA.meta.duration ? DATA.meta.duration : 45 * 60;
  var BEST_KEY = 'ontap:ls-quiz-best';
  var PROGRESS_PREFIX = 'ontap:ls-quiz-progress:';
  var EXAM_ID = 'hk1';
  var MODES = ['exam', 'practice'];
  var MODE = { exam: 'Thi thử', practice: 'Luyện tập' };
  var LETTERS = ['A', 'B', 'C', 'D'];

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
    var rounded = Math.round(score * 100) / 100;
    return rounded.toFixed(2).replace('.', ',').replace(/,?0+$/, '');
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

  /* ---------- Xáo thứ tự lựa chọn và dựng lại đề ---------- */
  function shuffledOrder(n) {
    var order = [];
    for (var i = 0; i < n; i++) order.push(i);
    for (var j = n - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1));
      var tmp = order[j];
      order[j] = order[k];
      order[k] = tmp;
    }
    return order;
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

  function makeOrders() {
    return DATA.questions.map(function (q) {
      return shuffledOrder(q.options.length);
    });
  }

  function buildQuestions(orders) {
    return DATA.questions.map(function (q, qi) {
      var order = orders && orders[qi];
      if (!validOrder(order, q.options.length)) order = shuffledOrder(q.options.length);
      return {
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
    if (typeof raw.correct === 'number') {
      out.exam = raw;
      return out;
    }
    MODES.forEach(function (mode) {
      if (raw[mode] && typeof raw[mode].correct === 'number') out[mode] = raw[mode];
    });
    return out;
  }

  function saveBest(mode, result) {
    var best = readBestMap();
    var prev = best[mode];
    if (!prev || result.correct > prev.correct ||
      (result.correct === prev.correct && result.elapsed < (prev.elapsed || Infinity))) {
      best[mode] = {
        correct: result.correct,
        total: TOTAL,
        score: result.score,
        elapsed: result.elapsed,
        ts: Date.now()
      };
      writeJSON(BEST_KEY, best);
    }
  }

  /* ---------- Tiến trình đang làm ---------- */
  function loadProgress(mode) {
    var p = readJSON(progressKey(mode), null);
    if (!p || typeof p !== 'object' || p.mode !== mode) return null;
    if (!Array.isArray(p.answers) || p.answers.length !== TOTAL) return null;
    return p;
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

  function countAnswered() {
    return state.answers.reduce(function (n, a) { return n + (a == null ? 0 : 1); }, 0);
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
    els.palette = $('#lsq-palette');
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
    DATA.questions.forEach(function (q) {
      groups[q.topic] = groups[q.topic] || { total: 0 };
      groups[q.topic].total++;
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
      return '<b>' + MODE[mode] + ':</b> ' + formatScore(b.score) + '/10 (' + b.correct + '/' + TOTAL + ' câu)';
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
      var done = p.answers.reduce(function (n, a) { return n + (a == null ? 0 : 1); }, 0);
      return '<div class="lsq-saved-row">' +
        '<span class="lsq-saved-meta"><b>' + MODE[mode] + '</b> · Đã làm ' + done + '/' + TOTAL +
        ' câu · Lưu lúc ' + esc(formatDate(p.updatedAt)) + '</span>' +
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
      var btn = e.target.closest('[data-opt]');
      if (!btn || state.submitted) return;
      selectOption(Number(btn.getAttribute('data-opt')));
    });

    els.prev.addEventListener('click', function () { goTo(state.current - 1); });
    els.next.addEventListener('click', function () { goTo(state.current + 1); });
    els.clear.addEventListener('click', function () {
      if (state.submitted) return;
      state.answers[state.current] = null;
      updateOptionSelection();
      renderPalette();
      updateProgress();
      saveProgress();
    });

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

    var key = String(e.key || '').toLowerCase();
    var map = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
    if (Object.prototype.hasOwnProperty.call(map, key)) {
      e.preventDefault();
      selectOption(map[key]);
      return;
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

    clearInterval(state.timerId);
    state.mode = mode;
    var rawOrders = saved && Array.isArray(saved.orders) ? saved.orders : makeOrders();
    state.orders = DATA.questions.map(function (q, i) {
      return validOrder(rawOrders[i], q.options.length) ? rawOrders[i].slice() : shuffledOrder(q.options.length);
    });
    QUESTIONS = buildQuestions(state.orders);
    state.answers = QUESTIONS.map(function (q, i) {
      var v = saved && saved.answers ? saved.answers[i] : null;
      return (typeof v === 'number' && v >= 0 && v < q.options.length) ? v : null;
    });
    state.current = Math.max(0, Math.min(TOTAL - 1, saved && typeof saved.current === 'number' ? saved.current : 0));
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
      v: 1,
      mode: state.mode,
      orders: state.orders,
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
    if (answeredCount() > 0 || !els.exam || els.exam.hidden) return;
    var mode = state.mode;
    Promise.resolve(c.pullProgress(scoreCategory(mode))).then(function (rec) {
      if (!rec || !rec.payload || state.submitted || state.freshStart || state.mode !== mode) return;
      if (answeredCount() > 0 || !els.exam || els.exam.hidden) return;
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
        var remoteAt = rec ? Number(rec.updatedAt || (rec.payload && rec.payload.updatedAt) || 0) : 0;
        var localAt = local ? Number(local.updatedAt || 0) : 0;
        if (rec && rec.payload && remoteAt > localAt) {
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

  function renderQuestion() {
    var q = QUESTIONS[state.current];
    if (!q) return;

    els.qTopic.textContent = q.topic;
    els.qCount.textContent = 'Câu ' + (state.current + 1) + '/' + TOTAL;
    els.qText.textContent = q.question;

    els.options.innerHTML = q.options.map(function (opt, idx) {
      return '<button type="button" class="lsq-option" data-opt="' + idx + '" aria-pressed="false">' +
        '<span class="lsq-option-letter">' + LETTERS[idx] + '</span>' +
        '<span class="lsq-option-text">' + esc(opt) + '</span>' +
        '</button>';
    }).join('');

    els.prev.disabled = state.current === 0;
    els.next.disabled = state.current === TOTAL - 1;
    updateOptionSelection();
    updateProgress();
  }

  function updateOptionSelection() {
    var q = QUESTIONS[state.current];
    if (!q) return;
    var chosen = state.answers[state.current];
    var reveal = state.mode === 'practice' && chosen != null;

    $$('.lsq-option', els.options).forEach(function (btn) {
      var idx = Number(btn.getAttribute('data-opt'));
      var selected = chosen === idx;
      btn.classList.toggle('is-selected', selected && !reveal);
      btn.classList.toggle('is-correct', reveal && idx === q.answer);
      btn.classList.toggle('is-wrong', reveal && idx === chosen && idx !== q.answer);
      btn.classList.toggle('is-dim', reveal && idx !== q.answer && idx !== chosen);
      btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    if (els.clear) els.clear.disabled = chosen == null;

    if (els.explain) {
      if (reveal) {
        var ok = chosen === q.answer;
        els.explain.hidden = false;
        els.explain.classList.toggle('is-bad', !ok);
        els.explain.innerHTML = '<b>' + (ok
          ? 'Chính xác! Đáp án ' + LETTERS[q.answer] + '.'
          : 'Chưa đúng. Đáp án đúng là ' + LETTERS[q.answer] + '.') + '</b> ' + esc(q.explain) +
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
    state.answers[state.current] = idx;
    updateOptionSelection();
    renderPalette();
    updateProgress();
    saveProgress();
  }

  function goTo(index) {
    if (index < 0 || index >= TOTAL) return;
    state.current = index;
    renderQuestion();
    renderPalette();
    saveProgress();
    if (els.qText) els.qText.focus({ preventScroll: true });
    var card = $('.lsq-question-card');
    if (card) card.scrollIntoView({ block: 'nearest' });
  }

  function renderPalette() {
    els.palette.innerHTML = QUESTIONS.map(function (q, idx) {
      var classes = ['lsq-pal-btn'];
      if (state.answers[idx] != null) classes.push('is-answered');
      if (idx === state.current) classes.push('is-current');
      return '<button type="button" class="' + classes.join(' ') + '" data-jump="' + idx +
        '" aria-label="Đi tới câu ' + (idx + 1) + '" aria-current="' +
        (idx === state.current ? 'true' : 'false') + '">' + (idx + 1) + '</button>';
    }).join('');
  }

  function updateProgress() {
    var answered = countAnswered();
    if (els.answered) els.answered.textContent = answered;
    if (els.progressText) els.progressText.textContent = answered + '/' + TOTAL;
    if (els.progress) els.progress.style.width = (answered / TOTAL * 100) + '%';
    if (els.submit && state.mode === 'exam') {
      els.submit.textContent = answered === TOTAL ? 'Nộp bài →' : 'Nộp bài';
    }
  }

  function openConfirm() {
    if (state.submitted) return;
    var unanswered = TOTAL - countAnswered();
    var text = state.mode === 'practice'
      ? (unanswered > 0
        ? 'Bạn còn ' + unanswered + ' câu chưa trả lời. Các câu bỏ trống sẽ được tính là sai. Xem kết quả ngay?'
        : 'Bạn đã trả lời đủ ' + TOTAL + ' câu. Xem kết quả và lời giải chi tiết?')
      : (unanswered > 0
        ? 'Bạn còn ' + unanswered + ' câu chưa trả lời. Các câu bỏ trống sẽ được tính là sai. Nộp bài ngay?'
        : 'Bạn đã trả lời đủ ' + TOTAL + ' câu. Nộp bài để xem kết quả và lời giải chi tiết?');
    if (els.confirmText) els.confirmText.textContent = text;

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

    var correct = 0;
    var wrong = 0;
    var blank = 0;
    var byTopic = {};

    QUESTIONS.forEach(function (q, idx) {
      var chosen = state.answers[idx];
      var topic = byTopic[q.topic] || (byTopic[q.topic] = { correct: 0, total: 0 });
      topic.total++;
      if (chosen == null) {
        blank++;
      } else if (chosen === q.answer) {
        correct++;
        topic.correct++;
      } else {
        wrong++;
      }
    });

    var elapsed;
    if (state.mode === 'exam') {
      elapsed = auto ? DURATION : Math.min(DURATION, Math.max(0, DURATION - remainingNow()));
      state.remaining = auto ? 0 : remainingNow();
    } else {
      elapsed = practiceElapsed();
    }

    state.result = {
      correct: correct,
      wrong: wrong,
      blank: blank,
      elapsed: elapsed,
      byTopic: byTopic,
      score: correct * 10 / TOTAL,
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
      score: Math.round(r.score * 100) / 100,
      max: 10,
      percent: Math.round(r.correct * 10000 / TOTAL) / 100,
      correct: r.correct,
      total: TOTAL,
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

  function statusOf(q, idx) {
    var chosen = state.answers[idx];
    if (chosen == null) return 'blank';
    return chosen === q.answer ? 'correct' : 'wrong';
  }

  function renderResult() {
    var r = state.result;
    if (!r) return;
    var rank = rankFor(r.score);

    var statsHtml =
      '<div class="lsq-stat"><b>' + formatScore(r.score) + '</b><span>điểm / 10</span></div>' +
      '<div class="lsq-stat"><b class="is-ok">' + r.correct + '</b><span>câu đúng</span></div>' +
      '<div class="lsq-stat"><b class="is-bad">' + r.wrong + '</b><span>câu sai</span></div>' +
      '<div class="lsq-stat"><b>' + r.blank + '</b><span>câu bỏ trống</span></div>' +
      '<div class="lsq-stat"><b>' + esc(formatDuration(r.elapsed)) + '</b><span>thời gian làm bài</span></div>';

    var topicRows = Object.keys(r.byTopic).map(function (name) {
      var t = r.byTopic[name];
      return '<tr><td>' + esc(name) + '</td><td>' + t.correct + '/' + t.total + '</td><td>' +
        Math.round(t.correct / t.total * 100) + '%</td></tr>';
    }).join('');

    var filters = [
      { key: 'all', label: 'Tất cả', count: TOTAL },
      { key: 'wrong', label: 'Câu sai', count: r.wrong },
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
          '<div class="lsq-score-pair"><strong>' + r.correct + '</strong><span>/ ' + TOTAL + ' câu đúng</span></div>' +
          '<div class="lsq-rank ' + rank.cls + '">' + rank.label + '</div>' +
          '<p>' + rank.msg + '</p>' +
          (r.auto ? '<p class="lsq-auto-note">⏰ Hết giờ — bài làm đã được nộp tự động.</p>' : '') +
        '</header>' +
        '<div class="lsq-result-body">' +
          '<div class="lsq-result-stats">' + statsHtml + '</div>' +
          '<div id="lsq-result-lb" class="result-lb-wrap"></div>' +
          '<section class="lsq-breakdown">' +
            '<h2>Kết quả theo chủ đề</h2>' +
            '<table><thead><tr><th>Chủ đề</th><th>Đúng</th><th>Tỉ lệ</th></tr></thead><tbody>' + topicRows + '</tbody></table>' +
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
    QUESTIONS.forEach(function (q, idx) {
      var status = statusOf(q, idx);
      if (state.filter !== 'all' && state.filter !== status) return;
      var chosen = state.answers[idx];
      var statusLabel = status === 'correct' ? 'Đúng' : (status === 'wrong' ? 'Sai' : 'Bỏ trống');
      var isOpen = status !== 'correct';

      var optionsHtml = q.options.map(function (opt, oi) {
        var classes = ['lsq-review-option'];
        var mark = '';
        if (oi === q.answer) {
          classes.push('is-correct');
          mark = '<span class="lsq-mark">Đáp án đúng</span>';
        }
        if (oi === chosen && oi !== q.answer) {
          classes.push('is-wrong');
          mark = '<span class="lsq-mark">Bạn chọn</span>';
        }
        if (oi === chosen && oi === q.answer) {
          mark = '<span class="lsq-mark">Bạn chọn · Đáp án đúng</span>';
        }
        return '<div class="' + classes.join(' ') + '">' +
          '<span class="lsq-option-letter">' + LETTERS[oi] + '</span>' +
          '<span class="lsq-option-text">' + esc(opt) + '</span>' + mark + '</div>';
      }).join('');

      html += '<details class="lsq-review-item ' + (status === 'correct' ? 'is-correct' : 'is-other') + '"' +
        (isOpen ? ' open' : '') + '>' +
        '<summary>' +
          '<span class="lsq-review-q"><b>Câu ' + (idx + 1) + '</b> ' + esc(q.question) + '</span>' +
          '<span class="lsq-review-status ' + status + '">' + statusLabel + '</span>' +
        '</summary>' +
        '<div class="lsq-review-body">' +
          '<div class="lsq-review-options">' + optionsHtml + '</div>' +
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
