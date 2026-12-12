/* ==========================================================================
   TRẮC NGHIỆM SINH HỌC 12 — luyện tập & thi thử ABCD
   Không phụ thuộc renderer Tiếng Anh/Hóa học.
   - Tự động lưu bài đang làm theo từng đề + chế độ.
   - Đồng bộ tiến trình và điểm xếp hạng lên Firebase khi đăng nhập.
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.SINH_QUIZ;
  if (!DATA || !DATA.exams || !DATA.exams.length) return;

  var LETTERS = ['A', 'B', 'C', 'D'];
  var BEST_KEY = 'ontap:sinh-quiz-best';
  var PROGRESS_PREFIX = 'ontap:sinh-quiz-progress:';
  var MODES = ['exam', 'practice'];
  var MODE = { exam: 'Thi thử', practice: 'Luyện tập' };
  var DESCS = {
    mh: 'Đề minh họa HKI, mã 101: DNA – gene – mã di truyền – đột biến – công nghệ gene – Mendel – tương tác gene.',
    de2: 'Đề cuối HKI, mã 111: di truyền phân tử, điều hòa operon Lac, đột biến, công nghệ gene và các quy luật di truyền.'
  };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function scrollToEl(el) {
    if (!el) return;
    var top = el.getBoundingClientRect().top + (window.pageYOffset || 0) - 76;
    var root = document.documentElement;
    var prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, Math.max(0, top));
    root.style.scrollBehavior = prev;
  }

  function fmtClock(sec) {
    sec = Math.max(0, Math.floor(sec));
    return pad(Math.floor(sec / 60)) + ':' + pad(sec % 60);
  }

  function fmtScore(score) {
    var rounded = Math.round(score * 100) / 100;
    return rounded.toFixed(2).replace('.', ',');
  }

  function fmtDate(ts) {
    if (!ts) return '—';
    var d = new Date(ts);
    return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() +
      ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function findExam(id) {
    for (var i = 0; i < DATA.exams.length; i++) if (DATA.exams[i].id === id) return DATA.exams[i];
    return null;
  }

  function cloudApi() { return window.OntapCloud || null; }
  function progressKey(id, mode) { return PROGRESS_PREFIX + id + ':' + mode; }
  function scoreCategory(id, mode) { return 'sinh:' + id + ':' + mode; }

  /* ---------- Kỷ lục theo đề + chế độ ---------- */
  function normalizeBest(raw) {
    var out = {};
    if (!raw || typeof raw !== 'object') return out;
    Object.keys(raw).forEach(function (id) {
      var b = raw[id];
      if (!b || typeof b !== 'object') return;
      var entry = {};
      if (typeof b.score === 'number') {
        entry.exam = { score: b.score, used: Number(b.used) || 0, at: Number(b.at) || 0 };
      } else {
        MODES.forEach(function (mode) {
          var m = b[mode];
          if (m && typeof m.score === 'number') {
            entry[mode] = { score: m.score, used: Number(m.used) || 0, at: Number(m.at) || 0 };
          }
        });
      }
      if (Object.keys(entry).length) out[id] = entry;
    });
    return out;
  }

  function readBest() {
    try {
      var raw = localStorage.getItem(BEST_KEY);
      return normalizeBest(raw ? JSON.parse(raw) : null);
    } catch (e) { return {}; }
  }

  function writeBest(obj) {
    try { localStorage.setItem(BEST_KEY, JSON.stringify(obj)); } catch (e) { /* bo qua */ }
  }

  function saveBest(examId, mode, result) {
    var best = readBest();
    if (!best[examId]) best[examId] = {};
    var prev = best[examId][mode];
    if (!prev || result.score > prev.score ||
      (result.score === prev.score && result.used < (prev.used || Infinity))) {
      best[examId][mode] = { score: result.score, used: result.used, at: Date.now() };
      writeBest(best);
    }
  }

  /* ---------- Tiến trình đang làm ---------- */
  function loadProgress(examId, mode) {
    try {
      var raw = localStorage.getItem(progressKey(examId, mode));
      var p = raw ? JSON.parse(raw) : null;
      if (!p || typeof p !== 'object' || p.id !== examId || p.mode !== mode) return null;
      if (!Array.isArray(p.answers)) return null;
      return p;
    } catch (e) { return null; }
  }

  function writeLocalProgress(payload) {
    try { localStorage.setItem(progressKey(payload.id, payload.mode), JSON.stringify(payload)); } catch (e) { /* bo qua */ }
  }

  function removeProgress(examId, mode) {
    try { localStorage.removeItem(progressKey(examId, mode)); } catch (e) { /* bo qua */ }
    var c = cloudApi();
    if (c && typeof c.deleteProgress === 'function') c.deleteProgress(scoreCategory(examId, mode));
  }

  var state = {
    exam: null,
    mode: 'practice',
    answers: [],
    current: 0,
    startedAt: 0,
    deadline: 0,
    elapsedBase: 0,
    sessionStart: 0,
    elapsed: 0,
    remaining: 0,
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
  var lbExam = DATA.exams[0].id;
  var lbMode = 'exam';

  function total() { return state.exam ? state.exam.questions.length : 0; }

  function answeredCount() {
    return state.answers.reduce(function (n, a) { return n + (a == null ? 0 : 1); }, 0);
  }

  function currentElapsed() {
    if (!state.exam) return 0;
    if (state.mode === 'exam') {
      var max = state.exam.minutes * 60;
      var left = Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000));
      return Math.max(0, Math.min(max, max - left));
    }
    return Math.max(0, state.elapsedBase + Math.floor((Date.now() - state.sessionStart) / 1000));
  }

  function remainingNow() {
    return Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000));
  }

  function init() {
    els.app = $('#sq-app');
    els.intro = $('#sq-intro');
    els.list = $('#sq-exam-list');
    els.quiz = $('#sq-quiz');
    els.result = $('#sq-result');
    els.examName = $('#sq-exam-name');
    els.modeBadge = $('#sq-mode-badge');
    els.clock = $('#sq-clock');
    els.qTopic = $('#sq-q-topic');
    els.qCount = $('#sq-q-count');
    els.qText = $('#sq-q-text');
    els.figure = $('#sq-figure');
    els.img = $('#sq-img');
    els.caption = $('#sq-caption');
    els.options = $('#sq-options');
    els.explain = $('#sq-explain');
    els.prev = $('#sq-prev');
    els.next = $('#sq-next');
    els.footCount = $('#sq-foot-count');
    els.progressBar = $('#sq-progress-bar');
    els.progressText = $('#sq-progress-text');
    els.palette = $('#sq-palette');
    els.submit = $('#sq-submit');
    els.resultTitle = $('#sq-result-title');
    els.score = $('#sq-score');
    els.resultNote = $('#sq-result-note');
    els.stats = $('#sq-stats');
    els.topics = $('#sq-topics');
    els.reviewList = $('#sq-review-list');
    els.lbPicker = $('#sq-lb-picker');
    els.lbHost = $('#sq-lb');

    if (!els.app || !els.list) return;

    renderLbPicker();
    renderExamList();
    mountIntroLeaderboard();
    bind();
    syncCloudProgress();
    autoOpenFromUrl();
  }

  function renderExamList() {
    var best = readBest();
    els.list.innerHTML = DATA.exams.map(function (exam) {
      var n = exam.questions.length;
      var b = best[exam.id] || {};
      var bestBits = [];
      if (b.exam) bestBits.push('Thi thử ' + fmtScore(b.exam.score));
      if (b.practice) bestBits.push('Luyện tập ' + fmtScore(b.practice.score));
      var bestText = bestBits.length ? ('Kỷ lục: ' + bestBits.join(' · ')) : 'Chưa làm trên thiết bị này';
      var color = exam.id === 'mh' ? '#0f766e' : '#0891b2';
      var desc = DESCS[exam.id] || 'Trắc nghiệm ABCD theo cấu trúc đề kiểm tra học kì I.';
      return ''
        + '<article class="sq-exam-card">'
        + '<div class="sq-exam-band" style="--band:' + color + '">'
        + '<small>' + esc(exam.code) + ' · ' + n + ' CÂU ABCD</small>'
        + '<h3>' + esc(exam.name) + '</h3>'
        + '</div>'
        + '<div class="sq-exam-body">'
        + '<p>' + esc(desc) + '</p>'
        + '<div class="sq-exam-meta"><span>' + n + ' câu</span><span>' + exam.minutes + ' phút</span>'
        + '<span class="sq-best">' + esc(bestText) + '</span></div>'
        + '<div class="btn-row">'
        + '<button type="button" class="btn small" data-start="' + esc(exam.id) + '" data-mode="exam">Thi thử →</button>'
        + '<button type="button" class="btn small ghost" data-start="' + esc(exam.id) + '" data-mode="practice">Luyện tập</button>'
        + '</div>'
        + savedHTML(exam.id)
        + '</div></article>';
    }).join('');
  }

  function savedHTML(examId) {
    var rows = MODES.map(function (mode) {
      var p = loadProgress(examId, mode);
      if (!p) return '';
      var done = p.answers.reduce(function (n, a) { return n + (a == null ? 0 : 1); }, 0);
      return '<div class="sq-saved-row">'
        + '<span><b>' + MODE[mode] + '</b> · ' + done + '/' + findExam(examId).questions.length
        + ' câu · lưu ' + esc(fmtDate(p.updatedAt)) + '</span>'
        + '<span class="sq-saved-actions">'
        + '<button type="button" class="sq-mini" data-resume="' + esc(examId) + '" data-mode="' + mode + '">Tiếp tục</button>'
        + '<button type="button" class="sq-mini is-ghost" data-discard="' + esc(examId) + '" data-mode="' + mode + '">Hủy</button>'
        + '</span></div>';
    }).filter(Boolean);
    if (!rows.length) return '';
    return '<div class="sq-saved"><span class="sq-saved-title">Bài đang làm dở</span>' + rows.join('') + '</div>';
  }

  function bind() {
    document.addEventListener('click', function (e) {
      var startBtn = e.target.closest('[data-start]');
      if (startBtn) {
        beginNew(startBtn.getAttribute('data-start'), startBtn.getAttribute('data-mode'));
        return;
      }
      var resumeBtn = e.target.closest('[data-resume]');
      if (resumeBtn) {
        var rid = resumeBtn.getAttribute('data-resume');
        var rmode = resumeBtn.getAttribute('data-mode');
        var saved = loadProgress(rid, rmode);
        if (saved) start(rid, rmode, { saved: saved });
        return;
      }
      var discardBtn = e.target.closest('[data-discard]');
      if (discardBtn) {
        var did = discardBtn.getAttribute('data-discard');
        var dmode = discardBtn.getAttribute('data-mode');
        if (!window.confirm('Xóa bài ' + MODE[dmode] + ' đang làm dở của đề này trên thiết bị?')) return;
        removeProgress(did, dmode);
        renderExamList();
        return;
      }
      var opt = e.target.closest('.sq-option');
      if (opt && els.options.contains(opt)) {
        choose(Number(opt.getAttribute('data-index')));
        return;
      }
      var pal = e.target.closest('[data-goto]');
      if (pal && els.palette.contains(pal)) {
        go(Number(pal.getAttribute('data-goto')));
        return;
      }
      var filt = e.target.closest('[data-filter]');
      if (filt) {
        state.filter = filt.getAttribute('data-filter');
        $$('.sq-filters button', els.result).forEach(function (b) {
          b.classList.toggle('is-on', b.getAttribute('data-filter') === state.filter);
        });
        renderReview();
        return;
      }
      if (e.target.closest('#sq-prev')) { go(state.current - 1); return; }
      if (e.target.closest('#sq-next')) { go(state.current + 1); return; }
      if (e.target.closest('#sq-submit')) { confirmSubmit(); return; }
      if (e.target.closest('#sq-back')) { exitQuiz(); return; }
      if (e.target.closest('#sq-retry')) { start(state.exam.id, state.mode, { fresh: true }); return; }
      if (e.target.closest('#sq-other')) { showIntro(); return; }
    });

    document.addEventListener('change', function (e) {
      if (e.target && e.target.id === 'sq-lb-exam') {
        lbExam = e.target.value;
        mountIntroLeaderboard();
      } else if (e.target && e.target.id === 'sq-lb-mode') {
        lbMode = e.target.value === 'practice' ? 'practice' : 'exam';
        mountIntroLeaderboard();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (!els.quiz || els.quiz.hidden || state.submitted) return;
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      var k = e.key;
      if (/^[a-dA-D]$/.test(k)) {
        choose(LETTERS.indexOf(k.toUpperCase()));
        e.preventDefault();
      } else if (/^[1-4]$/.test(k)) {
        choose(Number(k) - 1);
        e.preventDefault();
      } else if (k === 'ArrowRight') {
        go(state.current + 1);
        e.preventDefault();
      } else if (k === 'ArrowLeft') {
        go(state.current - 1);
        e.preventDefault();
      }
    });

    window.addEventListener('pagehide', function () {
      if (state.exam && !state.submitted) {
        saveProgress();
        flushCloudProgress();
      }
    });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden' && state.exam && !state.submitted) flushCloudProgress();
    });
  }

  function beginNew(examId, mode) {
    var saved = loadProgress(examId, mode);
    if (saved && !window.confirm('Bạn có bài ' + MODE[mode] + ' đang làm dở cho đề này. Bắt đầu bài mới? ' +
      'Bài cũ sẽ bị xóa; chọn Hủy rồi bấm Tiếp tục nếu muốn làm tiếp.')) return;
    start(examId, mode, { fresh: true });
  }

  function start(examId, mode, opts) {
    var exam = findExam(examId);
    if (!exam) return;
    opts = opts || {};
    mode = mode === 'exam' ? 'exam' : 'practice';
    var saved = opts.saved || (opts.fresh ? null : loadProgress(examId, mode));
    if (saved && (saved.id !== examId || saved.mode !== mode)) saved = null;

    stopTimer();
    state.exam = exam;
    state.mode = mode;
    state.answers = exam.questions.map(function (q, i) {
      var v = saved && saved.answers ? saved.answers[i] : null;
      return (typeof v === 'number' && v >= 0 && v < q.options.length) ? v : null;
    });
    state.current = Math.max(0, Math.min(exam.questions.length - 1,
      saved && typeof saved.current === 'number' ? saved.current : 0));
    state.startedAt = saved && typeof saved.startedAt === 'number' ? saved.startedAt : Date.now();
    state.deadline = mode === 'exam'
      ? (saved && typeof saved.deadline === 'number' ? saved.deadline : Date.now() + exam.minutes * 60 * 1000)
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
    els.quiz.hidden = false;
    els.examName.textContent = exam.name + ' · ' + exam.code;
    els.modeBadge.textContent = MODE[state.mode];
    els.modeBadge.classList.toggle('is-practice', state.mode === 'practice');
    els.submit.textContent = state.mode === 'exam' ? 'Nộp bài & xem điểm' : 'Xem kết quả';
    els.clock.classList.remove('is-low');

    renderQuestion();
    renderPalette();
    updateProgress();
    saveProgress();
    try {
      history.replaceState({ de: examId, mode: mode }, '',
        location.pathname + '?de=' + encodeURIComponent(examId) + '&mode=' + mode);
    } catch (e) { /* bo qua */ }
    startTimer();
    if (!state.submitted) scrollToEl(els.quiz);
  }

  function autoOpenFromUrl() {
    var params;
    try { params = new URLSearchParams(location.search); } catch (e) { return; }
    var de = params.get('de');
    var mode = params.get('mode') === 'practice' ? 'practice' : 'exam';
    if (!de || !findExam(de)) return;
    var saved = loadProgress(de, mode);
    start(de, mode, saved ? { saved: saved } : { fresh: true });
  }

  function startTimer() {
    stopTimer();
    updateClock();
    if (state.mode === 'exam' && state.remaining <= 0) {
      submit(true);
      return;
    }
    state.timerId = setInterval(function () {
      if (state.submitted) return;
      state.tick += 1;
      if (state.mode === 'exam') {
        state.remaining = remainingNow();
        if (state.remaining <= 0) {
          updateClock();
          submit(true);
          return;
        }
      }
      updateClock();
      if (state.tick % 5 === 0) saveProgress();
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateClock() {
    if (!els.clock) return;
    if (state.mode === 'exam') {
      state.remaining = remainingNow();
      els.clock.textContent = fmtClock(state.remaining);
      els.clock.classList.toggle('is-low', state.remaining <= 300);
      els.clock.title = 'Thời gian còn lại';
    } else {
      state.elapsed = currentElapsed();
      els.clock.textContent = fmtClock(state.elapsed);
      els.clock.classList.remove('is-low');
      els.clock.title = 'Thời gian đã làm';
    }
  }

  function renderQuestion() {
    var q = state.exam.questions[state.current];
    var chosen = state.answers[state.current];
    var revealed = state.mode === 'practice' && chosen != null;

    els.qTopic.textContent = q.topic;
    els.qCount.textContent = 'Câu ' + (state.current + 1) + ' / ' + total();
    els.qText.textContent = q.q;

    if (q.image) {
      els.figure.hidden = false;
      els.img.src = q.image;
      els.img.alt = q.imageAlt || 'Hình minh họa câu hỏi';
      els.caption.textContent = q.imageAlt || '';
    } else {
      els.figure.hidden = true;
      els.img.removeAttribute('src');
      els.img.alt = '';
      els.caption.textContent = '';
    }

    els.options.innerHTML = q.options.map(function (text, i) {
      var cls = 'sq-option';
      if (revealed) {
        if (i === q.answer) cls += ' is-correct';
        else if (i === chosen) cls += ' is-wrong';
        else cls += ' is-dim';
      } else if (i === chosen) {
        cls += ' is-selected';
      }
      return '<button type="button" class="' + cls + '" data-index="' + i + '" aria-pressed="' + (i === chosen) + '">'
        + '<span class="sq-letter">' + LETTERS[i] + '</span>'
        + '<span class="sq-option-text">' + esc(text) + '</span>'
        + '</button>';
    }).join('');

    if (revealed) {
      var ok = chosen === q.answer;
      els.explain.hidden = false;
      els.explain.classList.toggle('is-bad', !ok);
      els.explain.innerHTML = '<b>' + (ok ? 'Chính xác! Đáp án ' + LETTERS[q.answer] + '.' : 'Chưa đúng. Đáp án đúng là ' + LETTERS[q.answer] + '.') + '</b> ' + esc(q.explain);
    } else {
      els.explain.hidden = true;
      els.explain.innerHTML = '';
    }

    els.prev.disabled = state.current === 0;
    els.next.disabled = state.current >= total() - 1;
    var done = answeredCount();
    els.footCount.textContent = 'Đã chọn ' + done + '/' + total() + ' câu';
  }

  function choose(index) {
    if (state.submitted || !state.exam) return;
    if (index < 0 || index >= state.exam.questions[state.current].options.length) return;
    state.answers[state.current] = index;
    renderQuestion();
    renderPalette();
    updateProgress();
    saveProgress();
  }

  function go(index) {
    if (state.submitted || !state.exam) return;
    if (index < 0 || index >= total()) return;
    state.current = index;
    renderQuestion();
    renderPalette();
    updateProgress();
    saveProgress();
    var top = els.quiz.getBoundingClientRect().top + (window.pageYOffset || 0) - 76;
    if ((window.pageYOffset || 0) > top + 8) window.scrollTo({ top: top, behavior: 'smooth' });
  }

  function renderPalette() {
    els.palette.innerHTML = state.exam.questions.map(function (q, i) {
      var cls = '';
      if (state.answers[i] != null) cls += ' is-answered';
      if (i === state.current) cls += ' is-current';
      if (state.submitted) {
        if (state.answers[i] === q.answer) cls += ' is-correct';
        else cls += ' is-wrong';
      }
      return '<button type="button" class="' + cls + '" data-goto="' + i + '" aria-label="Câu ' + (i + 1) + '">' + (i + 1) + '</button>';
    }).join('');
  }

  function updateProgress() {
    var done = answeredCount();
    var pct = total() ? Math.round(done * 100 / total()) : 0;
    els.progressBar.style.width = pct + '%';
    els.progressText.textContent = done + '/' + total() + ' câu đã chọn (' + pct + '%)';
  }

  function saveProgress() {
    if (!state.exam || state.submitted) return;
    var payload = {
      v: 1,
      id: state.exam.id,
      mode: state.mode,
      answers: state.answers,
      current: state.current,
      startedAt: state.startedAt,
      deadline: state.mode === 'exam' ? state.deadline : 0,
      elapsed: state.mode === 'practice' ? currentElapsed() : 0,
      updatedAt: Date.now()
    };
    writeLocalProgress(payload);
    var c = cloudApi();
    if (c && typeof c.saveProgress === 'function') c.saveProgress(scoreCategory(state.exam.id, state.mode), payload);
  }

  function flushCloudProgress() {
    var c = cloudApi();
    if (!state.exam || state.submitted || !c || typeof c.flushProgress !== 'function') return;
    Promise.resolve(c.flushProgress(scoreCategory(state.exam.id, state.mode))).catch(function () { /* bo qua */ });
  }

  function syncCloudProgress() {
    var c = cloudApi();
    if (!c || typeof c.pullAllProgress !== 'function') return;
    var busy = !state.submitted || (els.result && !els.result.hidden);
    Promise.resolve(c.pullAllProgress()).then(function (map) {
      if (!map) return;
      var changed = false;
      DATA.exams.forEach(function (exam) {
        MODES.forEach(function (mode) {
          var cat = scoreCategory(exam.id, mode);
          var rec = map[cat];
          var local = loadProgress(exam.id, mode);
          var remoteAt = rec ? Number(rec.updatedAt || (rec.payload && rec.payload.updatedAt) || 0) : 0;
          var localAt = local ? Number(local.updatedAt || 0) : 0;
          if (rec && rec.payload && Array.isArray(rec.payload.answers) && remoteAt > localAt) {
            if (busy) return;
            writeLocalProgress(rec.payload);
            changed = true;
          } else if (local && localAt > remoteAt && typeof c.saveProgress === 'function') {
            c.saveProgress(cat, local);
          }
        });
      });
      if (changed && els.intro && !els.intro.hidden) renderExamList();
    }).catch(function () { /* bo qua loi dong bo */ });
  }

  function restoreCloudProgress() {
    var c = cloudApi();
    if (!c || typeof c.pullProgress !== 'function' || !state.exam || state.submitted || state.freshStart) return;
    if (answeredCount() > 0 || els.quiz.hidden) return;
    var id = state.exam.id, mode = state.mode;
    Promise.resolve(c.pullProgress(scoreCategory(id, mode))).then(function (rec) {
      if (!rec || !rec.payload || !state.exam || state.submitted || state.freshStart) return;
      if (state.exam.id !== id || state.mode !== mode || answeredCount() > 0) return;
      if (rec.payload.id !== id || rec.payload.mode !== mode) return;
      if (Number(rec.updatedAt || 0) <= state.cloudBaseAt) return;
      start(id, mode, { saved: rec.payload });
    }).catch(function () { /* bo qua */ });
  }

  function confirmSubmit() {
    if (state.submitted) return;
    var blank = total() - answeredCount();
    if (blank > 0) {
      var msg = 'Bạn còn ' + blank + ' câu chưa chọn. Vẫn nộp bài?';
      if (!window.confirm(msg)) return;
    }
    submit(false);
  }

  function submit(auto) {
    if (state.submitted || !state.exam) return;
    var used = currentElapsed();
    var examId = state.exam.id;
    var mode = state.mode;
    state.submitted = true;
    state.auto = !!auto;
    stopTimer();

    var correct = 0, wrong = 0, blank = 0;
    state.exam.questions.forEach(function (q, i) {
      if (state.answers[i] == null) blank++;
      else if (state.answers[i] === q.answer) correct++;
      else wrong++;
    });
    var score = total() ? Math.round(correct * 1000 / total()) / 100 : 0;

    state.result = { correct: correct, wrong: wrong, blank: blank, score: score, used: used };
    removeProgress(examId, mode);
    saveBest(examId, mode, state.result);
    renderResult();
    els.quiz.hidden = true;
    els.result.hidden = false;
    clearUrl();
    scrollToEl(els.result);
    submitCloudScore();
  }

  function submitCloudScore() {
    var c = cloudApi();
    if (!state.exam || !state.result || !c || typeof c.submitScore !== 'function') return;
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
    var n = total();
    Promise.resolve(c.submitScore(scoreCategory(state.exam.id, state.mode), {
      score: r.score,
      max: 10,
      percent: n ? Math.round(r.correct * 10000 / n) / 100 : 0,
      correct: r.correct,
      total: n,
      timeSec: r.used,
      mode: state.mode,
      modeLabel: MODE[state.mode],
      examId: state.exam.id,
      title: state.exam.code + ' · ' + state.exam.name
    })).catch(function () { /* khong chan ket qua */ });
  }

  function renderResult() {
    var r = state.result;
    var n = total();
    var title = r.score >= 9 ? 'Xuất sắc!' : r.score >= 8 ? 'Rất tốt!' : r.score >= 6.5 ? 'Khá tốt!' : r.score >= 5 ? 'Đạt yêu cầu' : 'Cần ôn thêm';
    els.resultTitle.textContent = title + ' · ' + state.exam.short + ' · ' + MODE[state.mode];
    els.score.textContent = fmtScore(r.score);
    els.resultNote.textContent = state.auto
      ? 'Hết giờ — bài đã được nộp tự động. Xem lại các câu sai và lời giải bên dưới.'
      : r.blank > 0
        ? 'Bạn còn ' + r.blank + ' câu chưa chọn. Hãy xem lại phần giải thích để nắm chắc kiến thức.'
        : 'Bạn đã hoàn thành đủ ' + n + ' câu. Xem lại lời giải để củng cố kiến thức.';

    els.stats.innerHTML = ''
      + '<span>✅ Đúng ' + r.correct + '/' + n + '</span>'
      + '<span>❌ Sai ' + r.wrong + '</span>'
      + '<span>⬜ Bỏ trống ' + r.blank + '</span>'
      + '<span>⏱️ ' + fmtClock(r.used) + '</span>';

    var topics = {};
    state.exam.questions.forEach(function (q, i) {
      if (!topics[q.topic]) topics[q.topic] = { correct: 0, total: 0 };
      topics[q.topic].total++;
      if (state.answers[i] === q.answer) topics[q.topic].correct++;
    });
    els.topics.innerHTML = Object.keys(topics).map(function (name) {
      var t = topics[name];
      return '<span>' + esc(name) + ': ' + t.correct + '/' + t.total + '</span>';
    }).join('');

    $$('.sq-filters button', els.result).forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-filter') === 'all');
    });
    state.filter = 'all';
    renderReview();
    mountResultLeaderboard();
  }

  function mountResultLeaderboard() {
    var host = $('#sq-result-lb');
    var c = cloudApi();
    if (!host || !state.exam || !c || typeof c.mountLeaderboard !== 'function') return;
    c.mountLeaderboard(host, scoreCategory(state.exam.id, state.mode), {
      title: 'Bảng xếp hạng · ' + state.exam.code + ' · ' + state.exam.name,
      subtitle: MODE[state.mode] + ' · ' + fmtScore(state.result.score) + '/10 điểm',
      limit: 10
    });
  }

  function renderReview() {
    if (!state.result) return;
    var showWrong = state.filter === 'wrong';
    var html = state.exam.questions.map(function (q, i) {
      var chosen = state.answers[i];
      var ok = chosen === q.answer;
      if (showWrong && ok) return '';
      var tag = chosen == null ? '<span class="tag-bad">Chưa chọn</span>' : ok ? '<span class="tag-ok">Đúng</span>' : '<span class="tag-bad">Sai</span>';
      var opts = q.options.map(function (text, j) {
        var cls = '';
        if (j === q.answer) cls = 'is-correct';
        else if (j === chosen) cls = 'is-chosen-bad';
        return '<li class="' + cls + '"><b>' + LETTERS[j] + '.</b> ' + esc(text) + '</li>';
      }).join('');
      var fig = q.image ? '<div class="sq-figure"><img src="' + esc(q.image) + '" alt="' + esc(q.imageAlt || '') + '" loading="lazy"></div>' : '';
      return ''
        + '<article class="sq-review-item">'
        + '<header><span>Câu ' + (i + 1) + ' · ' + esc(q.topic) + '</span>' + tag + '</header>'
        + '<h4>' + esc(q.q) + '</h4>'
        + fig
        + '<ul class="sq-review-opts">' + opts + '</ul>'
        + '<p class="sq-review-explain"><b>Giải thích:</b> ' + esc(q.explain) + '</p>'
        + '</article>';
    }).join('');
    els.reviewList.innerHTML = html || '<p class="sq-note">Không có câu sai hoặc bỏ trống. Tuyệt vời!</p>';
  }

  function renderLbPicker() {
    if (!els.lbPicker) return;
    var examOptions = DATA.exams.map(function (exam) {
      return '<option value="' + esc(exam.id) + '"' + (exam.id === lbExam ? ' selected' : '') + '>'
        + esc(exam.code + ' · ' + exam.name) + '</option>';
    }).join('');
    els.lbPicker.innerHTML = '<label>Chọn đề<select id="sq-lb-exam">' + examOptions + '</select></label>'
      + '<label>Chế độ<select id="sq-lb-mode">'
      + '<option value="exam"' + (lbMode === 'exam' ? ' selected' : '') + '>Thi thử</option>'
      + '<option value="practice"' + (lbMode === 'practice' ? ' selected' : '') + '>Luyện tập</option>'
      + '</select></label>';
  }

  function mountIntroLeaderboard() {
    if (!els.lbHost) return;
    var c = cloudApi();
    var exam = findExam(lbExam);
    if (!c || typeof c.mountLeaderboard !== 'function' || !exam) return;
    c.mountLeaderboard(els.lbHost, scoreCategory(exam.id, lbMode), {
      title: 'Bảng xếp hạng · ' + exam.code + ' · ' + exam.name,
      subtitle: MODE[lbMode] + ' · điểm cao nhất của mỗi tài khoản',
      limit: 10
    });
  }

  function clearUrl() {
    try { history.replaceState({}, '', location.pathname); } catch (e) { /* bo qua */ }
  }

  function exitQuiz() {
    if (!state.exam || state.submitted) { showIntro(); return; }
    var done = answeredCount();
    if (done > 0) {
      saveProgress();
      if (!window.confirm('Thoát bài làm hiện tại và quay lại chọn đề? Bài đã được lưu tự động, bạn có thể bấm Tiếp tục để làm tiếp.')) return;
    } else {
      removeProgress(state.exam.id, state.mode);
    }
    showIntro();
  }

  function showIntro() {
    stopTimer();
    state.submitted = true;
    state.result = null;
    state.exam = null;
    els.quiz.hidden = true;
    els.result.hidden = true;
    els.intro.hidden = false;
    clearUrl();
    renderExamList();
    renderLbPicker();
    mountIntroLeaderboard();
    scrollToEl(els.intro);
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
