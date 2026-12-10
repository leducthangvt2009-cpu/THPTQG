/* ==========================================================================
   TRẮC NGHIỆM LỊCH SỬ 12 — logic làm bài ABCD
   Không phụ thuộc renderer Tiếng Anh/Hóa học. Kết quả lưu cục bộ trên máy.
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.LS_QUIZ;
  if (!DATA || !DATA.questions || !DATA.questions.length) return;

  var QUESTIONS = DATA.questions.slice();
  var TOTAL = QUESTIONS.length;
  var DURATION = DATA.meta && DATA.meta.duration ? DATA.meta.duration : 45 * 60;
  var BEST_KEY = 'ontap:ls-quiz-best';
  var LETTERS = ['A', 'B', 'C', 'D'];

  function prepareQuestions() {
    return DATA.questions.map(function (q) {
      var options = q.options.map(function (text, idx) {
        return { text: text, correct: idx === q.answer };
      });
      for (var i = options.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = options[i];
        options[i] = options[j];
        options[j] = tmp;
      }
      var answer = 0;
      var texts = options.map(function (opt, idx) {
        if (opt.correct) answer = idx;
        return opt.text;
      });
      return {
        id: q.id,
        topic: q.topic,
        question: q.question,
        options: texts,
        answer: answer,
        explain: q.explain,
        source: q.source
      };
    });
  }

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

  var state = {
    answers: [],
    current: 0,
    startedAt: 0,
    remaining: DURATION,
    timerId: null,
    submitted: false,
    auto: false,
    filter: 'all',
    result: null
  };

  var els = {};

  function countAnswered() {
    return state.answers.reduce(function (n, a) { return n + (a == null ? 0 : 1); }, 0);
  }

  function init() {
    els.app = $('#lsq-app');
    els.intro = $('#lsq-intro');
    els.exam = $('#lsq-exam');
    els.result = $('#lsq-result');
    els.start = $('#lsq-start');
    els.best = $('#lsq-best');
    els.topicList = $('#lsq-topic-list');
    els.qTopic = $('#lsq-q-topic');
    els.qCount = $('#lsq-q-count');
    els.qText = $('#lsq-q-text');
    els.options = $('#lsq-options');
    els.prev = $('#lsq-prev');
    els.next = $('#lsq-next');
    els.clear = $('#lsq-clear');
    els.submit = $('#lsq-submit');
    els.timer = $('#lsq-timer');
    els.progress = $('#lsq-progress');
    els.progressText = $('#lsq-progress-text');
    els.answered = $('#lsq-answered');
    els.palette = $('#lsq-palette');
    els.confirm = $('#lsq-confirm');
    els.confirmText = $('#lsq-confirm-text');
    els.confirmYes = $('#lsq-confirm-yes');

    if (!els.app || !els.start) return;

    renderIntroMeta();
    bindEvents();
  }

  function renderIntroMeta() {
    var groups = {};
    QUESTIONS.forEach(function (q) {
      groups[q.topic] = groups[q.topic] || { total: 0 };
      groups[q.topic].total++;
    });

    if (els.topicList) {
      els.topicList.innerHTML = Object.keys(groups).map(function (name) {
        return '<li><span>' + esc(name) + '</span><b>' + groups[name].total + ' câu</b></li>';
      }).join('');
    }

    var best = readJSON(BEST_KEY, null);
    if (els.best) {
      if (best && typeof best.correct === 'number') {
        els.best.innerHTML = '🏅 Kỷ lục trên thiết bị: <b>' + best.correct + '/' + TOTAL +
          '</b> câu đúng · <b>' + formatScore(best.correct * 10 / TOTAL) + '/10</b> điểm';
      } else {
        els.best.textContent = 'Chưa có kết quả trên thiết bị này. Làm bài đầu tiên để lập kỷ lục!';
      }
    }
  }

  function bindEvents() {
    els.start.addEventListener('click', startQuiz);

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

    els.result.addEventListener('click', function (e) {
      var retry = e.target.closest('#lsq-retry');
      if (retry) {
        startQuiz();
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

  function startQuiz() {
    clearInterval(state.timerId);
    QUESTIONS = prepareQuestions();
    state.answers = new Array(TOTAL).fill(null);
    state.current = 0;
    state.startedAt = Date.now();
    state.remaining = DURATION;
    state.submitted = false;
    state.auto = false;
    state.filter = 'all';
    state.result = null;

    els.intro.hidden = true;
    els.result.hidden = true;
    els.result.innerHTML = '';
    els.exam.hidden = false;

    renderQuestion();
    renderPalette();
    updateProgress();
    startTimer();
    window.addEventListener('beforeunload', warnUnload);
    if (els.app) els.app.scrollIntoView({ block: 'start' });
    if (els.qText) els.qText.focus({ preventScroll: true });
  }

  function warnUnload(e) {
    if (state.submitted || !els.exam || els.exam.hidden) return;
    e.preventDefault();
    e.returnValue = '';
    return '';
  }

  function startTimer() {
    updateTimer();
    state.timerId = setInterval(updateTimer, 1000);
  }

  function updateTimer() {
    var elapsed = Math.floor((Date.now() - state.startedAt) / 1000);
    state.remaining = Math.max(0, DURATION - elapsed);
    if (els.timer) {
      els.timer.textContent = formatClock(state.remaining);
      els.timer.classList.toggle('is-urgent', state.remaining <= 300);
    }
    if (state.remaining <= 0) {
      finishQuiz(true);
    }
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
    var chosen = state.answers[state.current];
    $$('.lsq-option', els.options).forEach(function (btn) {
      var idx = Number(btn.getAttribute('data-opt'));
      var selected = chosen === idx;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    if (els.clear) els.clear.disabled = chosen == null;
  }

  function selectOption(idx) {
    if (state.submitted) return;
    state.answers[state.current] = idx;
    updateOptionSelection();
    renderPalette();
    updateProgress();
  }

  function goTo(index) {
    if (index < 0 || index >= TOTAL) return;
    state.current = index;
    renderQuestion();
    renderPalette();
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
    if (els.submit) {
      els.submit.textContent = answered === TOTAL ? 'Nộp bài →' : 'Nộp bài';
    }
  }

  function openConfirm() {
    if (state.submitted) return;
    var unanswered = TOTAL - countAnswered();
    var text = unanswered > 0
      ? 'Bạn còn ' + unanswered + ' câu chưa trả lời. Các câu bỏ trống sẽ được tính là sai. Nộp bài ngay?'
      : 'Bạn đã trả lời đủ ' + TOTAL + ' câu. Nộp bài để xem kết quả và lời giải chi tiết?';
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

    var elapsed = auto ? DURATION : Math.min(DURATION, Math.round((Date.now() - state.startedAt) / 1000));
    if (auto) state.remaining = 0;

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
    saveBest(state.result);
    renderResult();
    els.exam.hidden = true;
    els.intro.hidden = true;
    els.result.hidden = false;
    els.result.scrollIntoView({ block: 'start' });
  }

  function saveBest(result) {
    var prev = readJSON(BEST_KEY, null);
    if (!prev || result.correct > prev.correct ||
      (result.correct === prev.correct && result.elapsed < (prev.elapsed || Infinity))) {
      writeJSON(BEST_KEY, {
        correct: result.correct,
        total: TOTAL,
        score: result.score,
        elapsed: result.elapsed,
        ts: Date.now()
      });
    }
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
          '<span class="lsq-kicker">KẾT QUẢ BÀI LÀM</span>' +
          '<div class="lsq-score-pair"><strong>' + r.correct + '</strong><span>/ ' + TOTAL + ' câu đúng</span></div>' +
          '<div class="lsq-rank ' + rank.cls + '">' + rank.label + '</div>' +
          '<p>' + rank.msg + '</p>' +
          (r.auto ? '<p class="lsq-auto-note">⏰ Hết giờ — bài làm đã được nộp tự động.</p>' : '') +
        '</header>' +
        '<div class="lsq-result-body">' +
          '<div class="lsq-result-stats">' + statsHtml + '</div>' +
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
            '<button type="button" class="btn" id="lsq-retry">↺ Làm lại</button>' +
            '<a class="btn ghost" href="lich-su-game.html">🎲 Chơi game bàn cờ</a>' +
            '<a class="btn ghost" href="lich-su.html">← Chọn chế độ</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    renderReview();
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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
