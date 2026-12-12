/* ==========================================================================
   TRẮC NGHIỆM SINH HỌC 12 — luyện tập & thi thử ABCD
   Không phụ thuộc renderer Tiếng Anh/Hóa học. Kết quả lưu cục bộ trên máy.
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.SINH_QUIZ;
  if (!DATA || !DATA.exams || !DATA.exams.length) return;

  var LETTERS = ['A', 'B', 'C', 'D'];
  var BEST_KEY = 'ontap:sinh-quiz-best';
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

  function readBest() {
    try {
      var raw = localStorage.getItem(BEST_KEY);
      var obj = raw ? JSON.parse(raw) : null;
      return obj && typeof obj === 'object' ? obj : {};
    } catch (e) { return {}; }
  }

  function writeBest(obj) {
    try { localStorage.setItem(BEST_KEY, JSON.stringify(obj)); } catch (e) { /* bo qua */ }
  }

  function findExam(id) {
    for (var i = 0; i < DATA.exams.length; i++) if (DATA.exams[i].id === id) return DATA.exams[i];
    return null;
  }

  var state = {
    exam: null,
    mode: 'practice',
    answers: [],
    current: 0,
    startedAt: 0,
    remaining: 0,
    elapsed: 0,
    timerId: null,
    submitted: false,
    auto: false,
    filter: 'all',
    result: null
  };

  var els = {};

  function total() { return state.exam ? state.exam.questions.length : 0; }

  function answeredCount() {
    return state.answers.reduce(function (n, a) { return n + (a == null ? 0 : 1); }, 0);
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

    if (!els.app || !els.list) return;

    renderExamList();
    bind();
  }

  function renderExamList() {
    var best = readBest();
    els.list.innerHTML = DATA.exams.map(function (exam) {
      var n = exam.questions.length;
      var b = best[exam.id];
      var bestText = b ? ('Kỷ lục: ' + fmtScore(b.score) + '/10') : 'Chưa làm trên thiết bị này';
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
        + '</div></div></article>';
    }).join('');
  }

  function bind() {
    document.addEventListener('click', function (e) {
      var startBtn = e.target.closest('[data-start]');
      if (startBtn) {
        start(startBtn.getAttribute('data-start'), startBtn.getAttribute('data-mode'));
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
      if (e.target.closest('#sq-retry')) { start(state.exam.id, state.mode); return; }
      if (e.target.closest('#sq-other')) { showIntro(); return; }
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
  }

  function start(examId, mode) {
    var exam = findExam(examId);
    if (!exam) return;
    stopTimer();
    state.exam = exam;
    state.mode = mode === 'exam' ? 'exam' : 'practice';
    state.answers = exam.questions.map(function () { return null; });
    state.current = 0;
    state.startedAt = Date.now();
    state.remaining = state.mode === 'exam' ? exam.minutes * 60 : 0;
    state.elapsed = 0;
    state.submitted = false;
    state.auto = false;
    state.filter = 'all';
    state.result = null;

    els.intro.hidden = true;
    els.result.hidden = true;
    els.quiz.hidden = false;
    els.examName.textContent = exam.name + ' · ' + exam.code;
    els.modeBadge.textContent = state.mode === 'exam' ? 'Thi thử' : 'Luyện tập';
    els.modeBadge.classList.toggle('is-practice', state.mode === 'practice');
    els.submit.textContent = state.mode === 'exam' ? 'Nộp bài & xem điểm' : 'Xem kết quả';
    els.clock.classList.remove('is-low');

    renderQuestion();
    renderPalette();
    updateProgress();
    startTimer();
    scrollToEl(els.quiz);
  }

  function startTimer() {
    stopTimer();
    updateClock();
    state.timerId = setInterval(function () {
      if (state.mode === 'exam') {
        state.remaining -= 1;
        if (state.remaining <= 0) {
          state.remaining = 0;
          updateClock();
          submit(true);
          return;
        }
      } else {
        state.elapsed += 1;
      }
      updateClock();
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
      els.clock.textContent = fmtClock(state.remaining);
      els.clock.classList.toggle('is-low', state.remaining <= 300);
      els.clock.title = 'Thời gian còn lại';
    } else {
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
  }

  function go(index) {
    if (state.submitted || !state.exam) return;
    if (index < 0 || index >= total()) return;
    state.current = index;
    renderQuestion();
    renderPalette();
    updateProgress();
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
    var used = state.mode === 'exam' ? state.exam.minutes * 60 - state.remaining : state.elapsed;

    state.result = { correct: correct, wrong: wrong, blank: blank, score: score, used: used };
    saveBest(state.exam.id, score);
    renderResult();
    els.quiz.hidden = true;
    els.result.hidden = false;
    scrollToEl(els.result);
  }

  function saveBest(examId, score) {
    var best = readBest();
    if (!best[examId] || score > best[examId].score) {
      best[examId] = { score: score, at: Date.now() };
      writeBest(best);
    }
  }

  function renderResult() {
    var r = state.result;
    var n = total();
    var title = r.score >= 9 ? 'Xuất sắc!' : r.score >= 8 ? 'Rất tốt!' : r.score >= 6.5 ? 'Khá tốt!' : r.score >= 5 ? 'Đạt yêu cầu' : 'Cần ôn thêm';
    els.resultTitle.textContent = title + ' · ' + state.exam.short;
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

  function exitQuiz() {
    if (!state.submitted && answeredCount() > 0 && !window.confirm('Thoát bài làm hiện tại và quay lại chọn đề?')) return;
    stopTimer();
    showIntro();
  }

  function showIntro() {
    stopTimer();
    state.submitted = true;
    els.quiz.hidden = true;
    els.result.hidden = true;
    els.intro.hidden = false;
    renderExamList();
    scrollToEl(els.intro);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
