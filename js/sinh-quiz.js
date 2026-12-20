/* ==========================================================================
   TRẮC NGHIỆM SINH HỌC 12 — luyện tập & thi thử 3 phần
   Phần I: ABCD · Phần II: đúng/sai · Phần III: trả lời ngắn.
   Không phụ thuộc renderer Tiếng Anh/Hóa học.
   - Tự động lưu bài đang làm theo từng đề + chế độ.
   - Đồng bộ tiến trình và điểm xếp hạng lên Firebase khi đăng nhập.
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.SINH_QUIZ;
  if (!DATA || !DATA.exams || !DATA.exams.length) return;

  var LETTERS = ['A', 'B', 'C', 'D'];
  var TF_LABELS = ['a', 'b', 'c', 'd'];
  var BEST_KEY = 'ontap:sinh-quiz-best';
  var PROGRESS_PREFIX = 'ontap:sinh-quiz-progress:';
  var LAST_SHUFFLE_PREFIX = 'ontap:sinh-quiz-last-shuffle:';
  var MODES = ['exam', 'practice'];
  var MODE = { exam: 'Thi thử', practice: 'Luyện tập' };
  var PART_LABEL = {
    1: 'Phần I · ABCD',
    2: 'Phần II · Đúng/Sai',
    3: 'Phần III · Trả lời ngắn'
  };
  var PART_SHORT = { 1: 'Phần I', 2: 'Phần II', 3: 'Phần III' };
  var DESCS = {
    mh: 'Đề minh họa HKI, mã 101: 18 câu ABCD, 4 câu đúng/sai và 6 câu trả lời ngắn về DNA – gene – mã di truyền – đột biến – công nghệ gene – Mendel – tương tác gene.',
    de2: 'Đề cuối HKI, mã 111: 17 câu ABCD, 4 câu đúng/sai và 6 câu trả lời ngắn về di truyền phân tử, điều hòa operon Lac, đột biến, công nghệ gene và các quy luật di truyền.',
    mh2: 'Đề minh họa cuối HKI – Đề 2, mã 111: 18 câu ABCD, 4 câu đúng/sai và 6 câu trả lời ngắn, cấu trúc 45 phút; bổ sung câu hỏi về đột biến, công nghệ gene, tương tác gene và di truyền Mendel.'
  };
  var MIX_DRAW = { mcq: 18, tf: 4, short: 6 };
  var MIXED_EXAM = {
    id: 'mix',
    code: 'Đề trộn',
    name: 'Bốc ngẫu nhiên từ 3 đề HKI',
    short: 'Đề trộn',
    minutes: 45,
    mixed: true
  };
  DESCS.mix = 'Mỗi lượt bốc ngẫu nhiên 18 câu ABCD, 4 câu đúng/sai và 6 câu trả lời ngắn từ cả 3 đề HKI (mã 101, 111 và đề minh họa cuối HKI – Đề 2), xáo thứ tự câu và đáp án; 45 phút, thang điểm 10.';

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

  function fmtPoint(n) {
    var rounded = Math.round((Number(n) || 0) * 100) / 100;
    return String(rounded).replace('.', ',');
  }

  function fmtDate(ts) {
    if (!ts) return '—';
    var d = new Date(ts);
    return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() +
      ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function allExams() { return [MIXED_EXAM].concat(DATA.exams || []); }

  function findExam(id) {
    var list = allExams();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function cloudApi() { return window.OntapCloud || null; }
  function progressKey(id, mode) { return PROGRESS_PREFIX + id + ':' + mode; }
  function scoreCategory(id, mode) { return 'sinh:' + id + ':' + mode; }

  /* ---------- Danh sách câu hỏi 3 phần ---------- */
  var itemCache = {};
  var mixedPoolCache = null;

  function mixedPool() {
    if (mixedPoolCache) return mixedPoolCache;
    var pool = { mcq: [], tf: [], short: [] };
    (DATA.exams || []).forEach(function (exam) {
      (exam.questions || []).forEach(function (q) { pool.mcq.push(q); });
      (exam.trueFalse || []).forEach(function (q) { pool.tf.push(q); });
      (exam.shortAnswer || []).forEach(function (q) { pool.short.push(q); });
    });
    mixedPoolCache = pool;
    return pool;
  }

  function examItems(exam) {
    if (!exam) return [];
    if (exam.mixed) return applyExamShuffle(exam, canonicalShuffle(exam));
    if (itemCache[exam.id]) return itemCache[exam.id];
    var list = [];
    (exam.questions || []).forEach(function (q) {
      list.push({ type: 'mcq', part: 1, data: q });
    });
    (exam.trueFalse || []).forEach(function (q) {
      list.push({ type: 'tf', part: 2, data: q });
    });
    (exam.shortAnswer || []).forEach(function (q) {
      list.push({ type: 'short', part: 3, data: q });
    });
    itemCache[exam.id] = list;
    return list;
  }

  function items() { return (state.itemsView && state.itemsView.length) ? state.itemsView : examItems(state.exam); }
  function total() { return state.exam ? items().length : 0; }

  /* ---------- Xáo trộn câu hỏi & phương án theo từng lượt làm ---------- */
  function identityPerm(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  function sameOrder(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }
  function validPerm(p, n) {
    if (!Array.isArray(p) || p.length !== n) return false;
    var seen = {};
    for (var i = 0; i < n; i++) {
      var v = p[i];
      if (typeof v !== 'number' || v % 1 !== 0 || v < 0 || v >= n || seen[v]) return false;
      seen[v] = true;
    }
    return true;
  }
  function shuffledPerm(n, avoids) {
    var base = identityPerm(n);
    if (n <= 1) return base;
    var list = [];
    (avoids || []).forEach(function (a) {
      if (!validPerm(a, n)) return;
      for (var i = 0; i < list.length; i++) if (sameOrder(list[i], a)) return;
      list.push(a.slice());
    });
    if (!list.length) list.push(base.slice());
    function randomPerm() {
      var p = base.slice();
      for (var j = n - 1; j > 0; j--) {
        var k = Math.floor(Math.random() * (j + 1));
        var tmp = p[j]; p[j] = p[k]; p[k] = tmp;
      }
      return p;
    }
    function allowed(p, arr) {
      for (var i = 0; i < arr.length; i++) if (sameOrder(p, arr[i])) return false;
      return true;
    }
    for (var t = 0; t < 60; t++) {
      var p = randomPerm();
      if (allowed(p, list)) return p;
    }
    for (var t2 = 0; t2 < 20; t2++) {
      var q = randomPerm();
      if (!sameOrder(q, list[0])) return q;
    }
    return base;
  }
  function lastShuffleKey(examId) { return LAST_SHUFFLE_PREFIX + examId; }
  function readLastShuffle(examId) {
    try { var raw = localStorage.getItem(lastShuffleKey(examId)); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }
  function writeLastShuffle(examId, sh) {
    try { localStorage.setItem(lastShuffleKey(examId), JSON.stringify(sh)); } catch (e) { /* bo qua */ }
  }
  function validDraw(list, n, take) {
    if (!Array.isArray(list) || list.length !== take) return false;
    var seen = {};
    for (var i = 0; i < list.length; i++) {
      var v = list[i];
      if (typeof v !== 'number' || v % 1 !== 0 || v < 0 || v >= n || seen[v]) return false;
      seen[v] = true;
    }
    return true;
  }
  function mixedCanonicalShuffle() {
    var pool = mixedPool();
    var draw = { mcq: [], tf: [], short: [] };
    var opt = {};
    for (var i = 0; i < MIX_DRAW.mcq; i++) draw.mcq.push(i);
    for (var j = 0; j < MIX_DRAW.tf; j++) draw.tf.push(j);
    for (var k = 0; k < MIX_DRAW.short; k++) draw.short.push(k);
    draw.mcq.forEach(function (pi) { opt[pi] = identityPerm(pool.mcq[pi].options.length); });
    return { v: 2, mix: true, draw: draw, opt: opt };
  }
  function mixedShuffleValid(sh) {
    if (!sh || typeof sh !== 'object' || sh.v !== 2 || sh.mix !== true) return false;
    if (!sh.draw || typeof sh.draw !== 'object' || !sh.opt || typeof sh.opt !== 'object') return false;
    var pool = mixedPool();
    if (!validDraw(sh.draw.mcq, pool.mcq.length, MIX_DRAW.mcq)) return false;
    if (!validDraw(sh.draw.tf, pool.tf.length, MIX_DRAW.tf)) return false;
    if (!validDraw(sh.draw.short, pool.short.length, MIX_DRAW.short)) return false;
    for (var i = 0; i < sh.draw.mcq.length; i++) {
      var pi = sh.draw.mcq[i];
      if (!validPerm(sh.opt[pi], pool.mcq[pi].options.length)) return false;
    }
    return true;
  }
  function sameIntSet(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    var sa = a.slice().sort(function (x, y) { return x - y; });
    var sb = b.slice().sort(function (x, y) { return x - y; });
    for (var i = 0; i < sa.length; i++) if (sa[i] !== sb[i]) return false;
    return true;
  }
  function pickSubsetIndices(n, take, avoidSets) {
    var base = identityPerm(n);
    if (take >= n) return base;
    var avoids = (avoidSets || []).filter(function (a) { return Array.isArray(a) && a.length === take; });
    function allowed(cand) {
      for (var i = 0; i < avoids.length; i++) if (sameIntSet(cand, avoids[i])) return false;
      return true;
    }
    for (var t = 0; t < 100; t++) {
      var arr = base.slice();
      for (var i = 0; i < n - 1; i++) {
        var k = i + Math.floor(Math.random() * (n - i));
        var tmp = arr[i]; arr[i] = arr[k]; arr[k] = tmp;
      }
      var cand = arr.slice(0, take);
      if (allowed(cand)) return cand;
    }
    for (var s = 1; s < n; s++) {
      var win = [];
      for (var j = 0; j < take; j++) win.push((s + j) % n);
      if (allowed(win)) return win;
    }
    return base.slice(0, take);
  }
  function canonicalShuffle(exam) {
    if (exam.mixed) return mixedCanonicalShuffle();
    var opt = {};
    (exam.questions || []).forEach(function (q, i) { opt[i] = identityPerm(q.options.length); });
    return {
      v: 1,
      order: {
        mcq: identityPerm((exam.questions || []).length),
        tf: identityPerm((exam.trueFalse || []).length),
        short: identityPerm((exam.shortAnswer || []).length)
      },
      opt: opt
    };
  }
  function shuffleValid(exam, sh) {
    if (exam.mixed) return mixedShuffleValid(sh);
    if (!sh || typeof sh !== 'object' || !sh.order || typeof sh.order !== 'object') return false;
    var qs = exam.questions || [], tfs = exam.trueFalse || [], shorts = exam.shortAnswer || [];
    if (!validPerm(sh.order.mcq, qs.length) || !validPerm(sh.order.tf, tfs.length) || !validPerm(sh.order.short, shorts.length)) return false;
    if (!sh.opt || typeof sh.opt !== 'object') return false;
    for (var i = 0; i < qs.length; i++) {
      if (!validPerm(sh.opt[i], qs[i].options.length)) return false;
    }
    return true;
  }
  function makeNewShuffle(exam) {
    if (exam.mixed) {
      var pool = mixedPool();
      var prevMix = readLastShuffle(exam.id) || {};
      var prevOk = mixedShuffleValid(prevMix);
      var canon = mixedCanonicalShuffle();
      var draw = {};
      ['mcq', 'tf', 'short'].forEach(function (type) {
        var avoids = [canon.draw[type]];
        if (prevOk) avoids.push(prevMix.draw[type]);
        draw[type] = pickSubsetIndices(pool[type].length, MIX_DRAW[type], avoids);
      });
      var optMix = {};
      draw.mcq.forEach(function (pi) {
        var n = pool.mcq[pi].options.length;
        var avoids = [identityPerm(n)];
        if (prevOk && prevMix.opt && validPerm(prevMix.opt[pi], n)) avoids.push(prevMix.opt[pi].slice());
        optMix[pi] = shuffledPerm(n, avoids);
      });
      var shMix = { v: 2, mix: true, draw: draw, opt: optMix };
      writeLastShuffle(exam.id, shMix);
      return shMix;
    }
    var prev = readLastShuffle(exam.id) || {};
    var sh = { v: 1, order: {}, opt: {} };
    [['mcq', exam.questions || []], ['tf', exam.trueFalse || []], ['short', exam.shortAnswer || []]].forEach(function (pair) {
      var type = pair[0], len = pair[1].length;
      var avoids = [];
      if (prev.order && validPerm(prev.order[type], len)) avoids.push(prev.order[type].slice());
      avoids.push(identityPerm(len));
      sh.order[type] = shuffledPerm(len, avoids);
    });
    (exam.questions || []).forEach(function (q, i) {
      var n = q.options.length;
      var avoids = [];
      var prevOpt = prev.opt && prev.opt[i];
      if (validPerm(prevOpt, n)) avoids.push(prevOpt.slice());
      avoids.push(identityPerm(n));
      sh.opt[i] = shuffledPerm(n, avoids);
    });
    writeLastShuffle(exam.id, sh);
    return sh;
  }
  function applyExamShuffle(exam, sh) {
    var view = [];
    if (exam.mixed) {
      var pool = mixedPool();
      sh.draw.mcq.forEach(function (pi) {
        var q = pool.mcq[pi];
        var perm = (sh.opt && validPerm(sh.opt[pi], q.options.length)) ? sh.opt[pi] : identityPerm(q.options.length);
        var nq = {};
        for (var k in q) if (Object.prototype.hasOwnProperty.call(q, k)) nq[k] = q[k];
        nq.options = perm.map(function (oi) { return q.options[oi]; });
        nq.answer = perm.indexOf(q.answer);
        view.push({ type: 'mcq', part: 1, rawIndex: pi, data: nq });
      });
      sh.draw.tf.forEach(function (pi) {
        view.push({ type: 'tf', part: 2, rawIndex: pi, data: pool.tf[pi] });
      });
      sh.draw.short.forEach(function (pi) {
        view.push({ type: 'short', part: 3, rawIndex: pi, data: pool.short[pi] });
      });
      return view;
    }
    var qs = exam.questions || [], tfs = exam.trueFalse || [], shorts = exam.shortAnswer || [];
    sh.order.mcq.forEach(function (origIdx) {
      var q = qs[origIdx];
      var perm = (sh.opt && sh.opt[origIdx]) || identityPerm(q.options.length);
      var nq = {};
      for (var k in q) if (Object.prototype.hasOwnProperty.call(q, k)) nq[k] = q[k];
      nq.options = perm.map(function (oi) { return q.options[oi]; });
      nq.answer = perm.indexOf(q.answer);
      view.push({ type: 'mcq', part: 1, rawIndex: origIdx, data: nq });
    });
    sh.order.tf.forEach(function (origIdx) {
      view.push({ type: 'tf', part: 2, rawIndex: origIdx, data: tfs[origIdx] });
    });
    sh.order.short.forEach(function (origIdx) {
      view.push({ type: 'short', part: 3, rawIndex: origIdx, data: shorts[origIdx] });
    });
    return view;
  }
  function resolveShuffle(exam, saved) {
    if (!saved) return makeNewShuffle(exam);
    if (shuffleValid(exam, saved.shuffle)) return saved.shuffle;
    return canonicalShuffle(exam);
  }

  function emptyAnswer(item) {
    if (item.type === 'tf') return [null, null, null, null];
    if (item.type === 'short') return '';
    return null;
  }

  function normalizeAnswer(item, v) {
    if (item.type === 'mcq') {
      return (typeof v === 'number' && v >= 0 && v < item.data.options.length) ? v : null;
    }
    if (item.type === 'tf') {
      var out = [null, null, null, null];
      if (Array.isArray(v)) {
        for (var i = 0; i < 4; i++) out[i] = (v[i] === true || v[i] === false) ? v[i] : null;
      }
      return out;
    }
    return typeof v === 'string' ? v : '';
  }

  function tfComplete(ans) {
    return Array.isArray(ans) && ans.length === 4 && ans.every(function (v) {
      return v === true || v === false;
    });
  }

  function tfTouched(ans) {
    return Array.isArray(ans) && ans.some(function (v) {
      return v === true || v === false;
    });
  }

  function isAnswered(item, ans) {
    if (item.type === 'mcq') return ans != null;
    if (item.type === 'tf') return tfComplete(ans);
    return String(ans == null ? '' : ans).trim() !== '';
  }

  function isTouched(item, ans) {
    if (item.type === 'mcq') return ans != null;
    if (item.type === 'tf') return tfTouched(ans);
    return String(ans == null ? '' : ans).trim() !== '';
  }

  function answeredCount() {
    var list = items();
    return state.answers.reduce(function (n, a, i) {
      return n + (list[i] && isAnswered(list[i], a) ? 1 : 0);
    }, 0);
  }

  function blankCount() {
    var list = items();
    return state.answers.reduce(function (n, a, i) {
      return n + (list[i] && isTouched(list[i], a) ? 0 : 1);
    }, 0);
  }

  /* ---------- Chấm điểm: P1 4,5 · P2 4,0 · P3 1,5 ---------- */
  function part1Count() {
    return items().filter(function (item) { return item.part === 1; }).length;
  }

  function itemMax(item) {
    if (item.type === 'mcq') return part1Count() ? 4.5 / part1Count() : 0;
    if (item.type === 'tf') return 1;
    return 0.25;
  }

  function tfPoints(correctCount) {
    var table = [0, 0.1, 0.25, 0.5, 1];
    var i = Math.max(0, Math.min(4, correctCount));
    return table[i];
  }

  function normalizeShort(v) {
    return String(v == null ? '' : v).trim().toLowerCase()
      .replace(/\s+/g, '')
      .replace(/[−–—]/g, '-')
      .replace(/,/g, '.');
  }

  function shortMatches(input, q) {
    var raw = normalizeShort(input);
    if (!raw) return false;
    var target = normalizeShort(q.answer);
    var accepts = [target];
    (q.accept || []).forEach(function (a) { accepts.push(normalizeShort(a)); });

    var cands = [raw];
    if (raw.charAt(raw.length - 1) === '%') cands.push(raw.slice(0, -1));
    cands.push(raw.replace(/[^0-9.\-]/g, ''));
    cands.push(raw.replace(/[^0-9]/g, ''));

    for (var i = 0; i < cands.length; i++) {
      if (cands[i] && accepts.indexOf(cands[i]) >= 0) return true;
    }

    var targetNum = parseFloat(target);
    if (!isNaN(targetNum)) {
      for (var j = 0; j < cands.length; j++) {
        var n = parseFloat(cands[j]);
        if (!isNaN(n) && Math.abs(n - targetNum) < 1e-9) return true;
      }
      if (raw.charAt(raw.length - 1) === '%') {
        var p = parseFloat(raw);
        if (!isNaN(p) && Math.abs(p / 100 - targetNum) < 1e-9) return true;
      }
    }
    return false;
  }

  function itemPoints(item, ans) {
    if (item.type === 'mcq') return ans === item.data.answer ? itemMax(item) : 0;
    if (item.type === 'tf') {
      var c = 0;
      for (var i = 0; i < 4; i++) {
        if (Array.isArray(ans) && ans[i] === item.data.statements[i].answer) c++;
      }
      return tfPoints(c);
    }
    return shortMatches(ans, item.data) ? 0.25 : 0;
  }

  function itemState(item, ans) {
    var max = itemMax(item);
    var pts = itemPoints(item, ans);
    if (pts >= max - 1e-9) return 'full';
    if (pts > 0) return 'partial';
    return 'zero';
  }

  function partPoints(part) {
    var sum = 0, max = 0;
    var list = items();
    list.forEach(function (item, i) {
      if (item.part !== part) return;
      sum += itemPoints(item, state.answers[i]);
      max += itemMax(item);
    });
    return { points: sum, max: max };
  }

  function totalPoints() {
    var sum = 0;
    var list = items();
    list.forEach(function (item, i) { sum += itemPoints(item, state.answers[i]); });
    return Math.round(sum * 100) / 100;
  }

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
    itemsView: [],
    shuffle: null,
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
    cloudBaseAt: 0,
    checked: {},
    inputTimer: null
  };

  var els = {};
  var lbExam = 'mix';
  var lbMode = 'exam';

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
    els.qPart = $('#sq-q-part');
    els.qCount = $('#sq-q-count');
    els.qText = $('#sq-q-text');
    els.figure = $('#sq-figure');
    els.img = $('#sq-img');
    els.caption = $('#sq-caption');
    els.qList = $('#sq-q-list');
    els.tableWrap = $('#sq-table-wrap');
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
    els.parts = $('#sq-parts');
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
    els.list.innerHTML = allExams().map(function (exam) {
      var list = examItems(exam);
      var n = list.length;
      var n1 = 0, n2 = 0, n3 = 0;
      list.forEach(function (item) {
        if (item.part === 1) n1++;
        else if (item.part === 2) n2++;
        else if (item.part === 3) n3++;
      });
      var b = best[exam.id] || {};
      var bestBits = [];
      if (b.exam) bestBits.push('Thi thử ' + fmtScore(b.exam.score));
      if (b.practice) bestBits.push('Luyện tập ' + fmtScore(b.practice.score));
      var bestText = bestBits.length ? ('Kỷ lục: ' + bestBits.join(' · ')) : 'Chưa làm trên thiết bị này';
      var color = exam.mixed ? '#b45309' : (exam.id === 'mh' ? '#0f766e' : '#0891b2');
      var desc = DESCS[exam.id] || 'Bài kiểm tra 3 phần theo cấu trúc đề học kì I.';
      var kicker = (exam.mixed ? '🎲 ' : '') + exam.code + ' · ' + n + ' CÂU · ' +
        (exam.mixed ? 'BỐC NGẪU NHIÊN' : '3 PHẦN');
      return ''
        + '<article class="sq-exam-card' + (exam.mixed ? ' is-mixed' : '') + '">'
        + '<div class="sq-exam-band" style="--band:' + color + '">'
        + '<small>' + esc(kicker) + '</small>'
        + '<h3>' + (exam.mixed ? '🎲 ' : '') + esc(exam.name) + '</h3>'
        + '</div>'
        + '<div class="sq-exam-body">'
        + (exam.mixed ? '<div class="sq-mixed-line">Mỗi lượt: 18 ABCD + 4 đúng/sai + 6 trả lời ngắn · bốc từ 3 đề HKI · xáo câu &amp; đáp án</div>' : '')
        + '<p>' + esc(desc) + '</p>'
        + '<div class="sq-exam-meta"><span>' + n1 + ' ABCD</span><span>' + n2 + ' đúng/sai</span>'
        + '<span>' + n3 + ' trả lời ngắn</span><span>' + exam.minutes + ' phút</span>'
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
    var exam = findExam(examId);
    if (!exam) return '';
    var rows = MODES.map(function (mode) {
      var p = loadProgress(examId, mode);
      if (!p) return '';
      var view = applyExamShuffle(exam, resolveShuffle(exam, p));
      var examTotal = view.length;
      var done = view.reduce(function (n, item, i) {
        return n + (isAnswered(item, p.answers[i]) ? 1 : 0);
      }, 0);
      return '<div class="sq-saved-row">'
        + '<span><b>' + MODE[mode] + '</b> · ' + done + '/' + examTotal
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
      var tfBtn = e.target.closest('[data-tf]');
      if (tfBtn && els.options.contains(tfBtn)) {
        chooseTf(Number(tfBtn.getAttribute('data-tf')), tfBtn.getAttribute('data-val') === 'true');
        return;
      }
      if (e.target.closest('#sq-short-check')) { checkShort(); return; }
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

    document.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'sq-short-input') {
        onShortInput(e.target.value);
      }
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
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) {
        if (e.key === 'Enter' && e.target.id === 'sq-short-input') {
          e.preventDefault();
          checkShort();
        }
        return;
      }
      var item = items()[state.current];
      if (!item) return;
      var k = e.key;
      if (item.type === 'mcq' && /^[a-dA-D]$/.test(k)) {
        choose(LETTERS.indexOf(k.toUpperCase()));
        e.preventDefault();
      } else if (item.type === 'mcq' && /^[1-4]$/.test(k)) {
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
    state.shuffle = resolveShuffle(exam, saved);
    state.itemsView = applyExamShuffle(exam, state.shuffle);
    var view = state.itemsView;
    state.answers = view.map(function (item, i) {
      var v = saved && saved.answers ? saved.answers[i] : null;
      return normalizeAnswer(item, v);
    });
    state.current = Math.max(0, Math.min(view.length - 1,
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
    state.checked = {};
    if (state.inputTimer) { clearTimeout(state.inputTimer); state.inputTimer = null; }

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

  function figureHTML(q) {
    if (!q || !q.image) return '';
    return '<figure class="sq-figure">'
      + '<img src="' + esc(q.image) + '" alt="' + esc(q.imageAlt || 'Hình minh họa câu hỏi') + '" loading="lazy">'
      + (q.imageAlt ? '<figcaption>' + esc(q.imageAlt) + '</figcaption>' : '')
      + '</figure>';
  }

  function listHTML(q) {
    if (!q || !q.list || !q.list.length) return '';
    return '<ol class="sq-q-list">' + q.list.map(function (t) {
      return '<li>' + esc(t) + '</li>';
    }).join('') + '</ol>';
  }

  function tableHTML(q) {
    if (!q || !q.table) return '';
    var t = q.table;
    var head = '<tr>' + (t.head || []).map(function (h) {
      return '<th>' + esc(h) + '</th>';
    }).join('') + '</tr>';
    var rows = (t.rows || []).map(function (row) {
      return '<tr>' + row.map(function (c) {
        return '<td>' + esc(c) + '</td>';
      }).join('') + '</tr>';
    }).join('');
    return '<table class="sq-table">'
      + (t.caption ? '<caption>' + esc(t.caption) + '</caption>' : '')
      + '<thead>' + head + '</thead><tbody>' + rows + '</tbody></table>';
  }

  function renderQuestion() {
    var item = items()[state.current];
    if (!item) return;
    var q = item.data;
    var ans = state.answers[state.current];

    els.qTopic.textContent = q.topic || '';
    els.qPart.textContent = PART_LABEL[item.part];
    els.qPart.setAttribute('data-part', item.part);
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

    els.qList.innerHTML = listHTML(q);
    els.qList.hidden = !els.qList.innerHTML;
    els.tableWrap.innerHTML = tableHTML(q);
    els.tableWrap.hidden = !els.tableWrap.innerHTML;

    if (item.type === 'mcq') renderMcq(item, ans);
    else if (item.type === 'tf') renderTf(item, ans);
    else renderShort(item, ans);

    els.prev.disabled = state.current === 0;
    els.next.disabled = state.current >= total() - 1;
    var done = answeredCount();
    els.footCount.textContent = 'Đã hoàn thành ' + done + '/' + total() + ' câu';
  }

  function renderMcq(item, chosen) {
    var q = item.data;
    var revealed = state.mode === 'practice' && chosen != null;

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
  }

  function renderTf(item, ans) {
    var q = item.data;
    var revealed = state.mode === 'practice';

    els.options.innerHTML = '<div class="sq-tf-list">' + q.statements.map(function (st, i) {
      var v = Array.isArray(ans) ? ans[i] : null;
      var answered = v === true || v === false;
      var rowCls = 'sq-tf-row';
      if (answered && revealed) rowCls += (v === st.answer) ? ' is-correct' : ' is-wrong';

      function btn(val, label) {
        var cls = 'sq-tf-btn';
        if (answered && v === val) cls += ' is-selected';
        if (answered && revealed) {
          if (st.answer === val) cls += ' is-correct';
          else if (v === val) cls += ' is-wrong';
        }
        return '<button type="button" class="' + cls + '" data-tf="' + i + '" data-val="' + val + '" '
          + 'aria-pressed="' + (answered && v === val) + '">' + label + '</button>';
      }

      return '<div class="' + rowCls + '">'
        + '<span class="sq-tf-label">' + TF_LABELS[i] + ')</span>'
        + '<p class="sq-tf-text">' + esc(st.text) + '</p>'
        + '<div class="sq-tf-btns">'
        + btn(true, 'Đúng')
        + btn(false, 'Sai')
        + '</div>'
        + (answered && revealed
          ? '<p class="sq-tf-explain">' + (v === st.answer ? 'Chính xác. ' : 'Chưa đúng. ') + esc(st.explain || '') + '</p>'
          : '')
        + '</div>';
    }).join('') + '</div>';

    if (revealed && tfComplete(ans)) {
      els.explain.hidden = false;
      els.explain.classList.remove('is-bad');
      els.explain.innerHTML = '<b>Đã trả lời đủ 4 ý.</b> ' + esc(q.explain);
    } else {
      els.explain.hidden = true;
      els.explain.innerHTML = '';
    }
  }

  function renderShort(item, ans) {
    var q = item.data;
    var value = ans == null ? '' : String(ans);
    var checked = !!state.checked[state.current];
    var ok = checked && shortMatches(value, q);

    els.options.innerHTML = '<div class="sq-short">'
      + '<label for="sq-short-input">Nhập đáp án của bạn</label>'
      + '<div class="sq-short-row">'
      + '<input id="sq-short-input" type="text" inputmode="text" autocomplete="off" spellcheck="false" '
      + 'value="' + esc(value) + '" placeholder="Nhập số hoặc thứ tự...">'
      + (state.mode === 'practice'
        ? '<button type="button" class="btn small" id="sq-short-check">Xem đáp án</button>'
        : '')
      + '</div>'
      + '</div>';

    if (checked) {
      els.explain.hidden = false;
      els.explain.classList.toggle('is-bad', !ok);
      els.explain.innerHTML = '<b>' + (ok ? 'Chính xác!' : 'Chưa đúng.') +
        ' Đáp án: ' + esc(q.answerLabel || q.answer) + '.</b> ' + esc(q.explain || '');
    } else {
      els.explain.hidden = true;
      els.explain.innerHTML = '';
    }
  }

  function choose(index) {
    if (state.submitted || !state.exam) return;
    var item = items()[state.current];
    if (!item || item.type !== 'mcq') return;
    if (index < 0 || index >= item.data.options.length) return;
    state.answers[state.current] = index;
    renderQuestion();
    renderPalette();
    updateProgress();
    saveProgress();
  }

  function chooseTf(statementIndex, val) {
    if (state.submitted || !state.exam) return;
    var item = items()[state.current];
    if (!item || item.type !== 'tf') return;
    if (statementIndex < 0 || statementIndex >= item.data.statements.length) return;
    var ans = state.answers[state.current];
    if (!Array.isArray(ans)) ans = [null, null, null, null];
    ans[statementIndex] = val;
    state.answers[state.current] = ans;
    renderQuestion();
    renderPalette();
    updateProgress();
    saveProgress();
  }

  function onShortInput(value) {
    if (state.submitted || !state.exam) return;
    var item = items()[state.current];
    if (!item || item.type !== 'short') return;
    state.answers[state.current] = value;
    if (state.checked[state.current]) {
      state.checked[state.current] = false;
      els.explain.hidden = true;
      els.explain.innerHTML = '';
    }
    renderPalette();
    updateProgress();
    if (state.inputTimer) clearTimeout(state.inputTimer);
    state.inputTimer = setTimeout(function () {
      state.inputTimer = null;
      saveProgress();
    }, 450);
  }

  function checkShort() {
    if (state.mode !== 'practice' || state.submitted || !state.exam) return;
    var item = items()[state.current];
    if (!item || item.type !== 'short') return;
    var input = $('#sq-short-input');
    if (input) state.answers[state.current] = input.value;
    state.checked[state.current] = true;
    renderQuestion();
    renderPalette();
    updateProgress();
    saveProgress();
  }

  function go(index) {
    if (state.submitted || !state.exam) return;
    if (index < 0 || index >= total()) return;
    if (state.inputTimer) { clearTimeout(state.inputTimer); state.inputTimer = null; }
    state.current = index;
    renderQuestion();
    renderPalette();
    updateProgress();
    saveProgress();
    var top = els.quiz.getBoundingClientRect().top + (window.pageYOffset || 0) - 76;
    if ((window.pageYOffset || 0) > top + 8) window.scrollTo({ top: top, behavior: 'smooth' });
  }

  function renderPalette() {
    var list = items();
    els.palette.innerHTML = list.map(function (item, i) {
      var ans = state.answers[i];
      var cls = '';
      if (isAnswered(item, ans)) cls += ' is-answered';
      else if (isTouched(item, ans)) cls += ' is-partial';
      if (i === state.current) cls += ' is-current';
      if (state.submitted) {
        var st = itemState(item, ans);
        if (st === 'full') cls += ' is-correct';
        else if (st === 'partial') cls += ' is-partial-score';
        else cls += ' is-wrong';
      }
      return '<button type="button" class="' + cls + '" data-goto="' + i + '" data-part="' + item.part + '" '
        + 'title="Câu ' + (i + 1) + ' · ' + PART_LABEL[item.part] + '" aria-label="Câu ' + (i + 1) + '">'
        + (i + 1) + '</button>';
    }).join('');
  }

  function updateProgress() {
    var done = answeredCount();
    var pct = total() ? Math.round(done * 100 / total()) : 0;
    els.progressBar.style.width = pct + '%';
    els.progressText.textContent = done + '/' + total() + ' câu đã hoàn thành (' + pct + '%)';
  }

  function saveProgress() {
    if (!state.exam || state.submitted) return;
    var payload = {
      v: 2,
      id: state.exam.id,
      mode: state.mode,
      shuffle: state.shuffle,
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
      allExams().forEach(function (exam) {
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
    var missing = total() - answeredCount();
    if (missing > 0) {
      var msg = 'Bạn còn ' + missing + ' câu chưa hoàn thành (có thể còn ý chưa chọn). Vẫn nộp bài?';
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
    if (state.inputTimer) { clearTimeout(state.inputTimer); state.inputTimer = null; }

    var full = 0, partial = 0, zero = 0;
    var list = items();
    list.forEach(function (item, i) {
      var st = itemState(item, state.answers[i]);
      if (st === 'full') full++;
      else if (st === 'partial') partial++;
      else zero++;
    });
    var score = totalPoints();

    state.result = {
      correct: full,
      partial: partial,
      zero: zero,
      blank: blankCount(),
      score: score,
      used: used
    };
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
      percent: Math.round(r.score * 10 * 100) / 100,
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
        ? 'Bạn còn ' + r.blank + ' câu chưa trả lời. Hãy xem lại phần giải thích để nắm chắc kiến thức.'
        : r.partial > 0
          ? 'Một số câu đúng/sai hoặc trả lời ngắn mới đạt điểm một phần. Xem lại lời giải để bổ sung.'
          : 'Bạn đã hoàn thành đủ ' + n + ' câu. Xem lại lời giải để củng cố kiến thức.';

    els.stats.innerHTML = ''
      + '<span>✅ Trọn điểm ' + r.correct + '/' + n + '</span>'
      + '<span>◐ Một phần ' + r.partial + '</span>'
      + '<span>❌ Chưa đạt ' + r.zero + '</span>'
      + '<span>⏱️ ' + fmtClock(r.used) + '</span>';

    var p1 = partPoints(1), p2 = partPoints(2), p3 = partPoints(3);
    els.parts.innerHTML = ''
      + '<span>Phần I: ' + fmtPoint(p1.points) + '/' + fmtPoint(p1.max) + ' đ</span>'
      + '<span>Phần II: ' + fmtPoint(p2.points) + '/' + fmtPoint(p2.max) + ' đ</span>'
      + '<span>Phần III: ' + fmtPoint(p3.points) + '/' + fmtPoint(p3.max) + ' đ</span>';

    var topics = {};
    items().forEach(function (item, i) {
      var name = item.data.topic || 'Khác';
      if (!topics[name]) topics[name] = { points: 0, max: 0 };
      topics[name].points += itemPoints(item, state.answers[i]);
      topics[name].max += itemMax(item);
    });
    els.topics.innerHTML = Object.keys(topics).map(function (name) {
      var t = topics[name];
      return '<span>' + esc(name) + ': ' + fmtPoint(t.points) + '/' + fmtPoint(t.max) + ' đ</span>';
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

  function reviewTag(item, ans) {
    var st = itemState(item, ans);
    if (st === 'full') return '<span class="tag-ok">Đúng</span>';
    if (st === 'partial') {
      return '<span class="tag-mid">Một phần · ' + fmtPoint(itemPoints(item, ans)) + '/' + fmtPoint(itemMax(item)) + ' đ</span>';
    }
    return '<span class="tag-bad">Chưa đạt</span>';
  }

  function renderReview() {
    if (!state.result) return;
    var showWrong = state.filter === 'wrong';
    var html = items().map(function (item, i) {
      var q = item.data;
      var chosen = state.answers[i];
      var st = itemState(item, chosen);
      if (showWrong && st === 'full') return '';

      var body = '';
      if (item.type === 'mcq') {
        body = '<ul class="sq-review-opts">' + q.options.map(function (text, j) {
          var cls = '';
          if (j === q.answer) cls = 'is-correct';
          else if (j === chosen) cls = 'is-chosen-bad';
          return '<li class="' + cls + '"><b>' + LETTERS[j] + '.</b> ' + esc(text) + '</li>';
        }).join('') + '</ul>';
      } else if (item.type === 'tf') {
        body = '<ul class="sq-review-tf">' + q.statements.map(function (s, j) {
          var v = Array.isArray(chosen) ? chosen[j] : null;
          var cls = v == null ? 'is-blank' : (v === s.answer ? 'is-correct' : 'is-wrong');
          return '<li class="' + cls + '"><b>' + TF_LABELS[j] + ')</b> ' + esc(s.text)
            + '<span class="sq-review-ans">Bạn chọn: ' + (v == null ? '—' : (v ? 'Đúng' : 'Sai'))
            + ' · Đáp án: ' + (s.answer ? 'Đúng' : 'Sai') + '</span>'
            + (s.explain ? '<em>' + esc(s.explain) + '</em>' : '')
            + '</li>';
        }).join('') + '</ul>';
      } else {
        body = '<p class="sq-review-short"><b>Bạn trả lời:</b> ' + esc(chosen || '—')
          + ' · <b>Đáp án:</b> ' + esc(q.answerLabel || q.answer) + '</p>';
      }

      return ''
        + '<article class="sq-review-item">'
        + '<header><span>Câu ' + (i + 1) + ' · ' + PART_SHORT[item.part] + ' · ' + esc(q.topic || '') + '</span>' + reviewTag(item, chosen) + '</header>'
        + '<h4>' + esc(q.q) + '</h4>'
        + figureHTML(q)
        + listHTML(q)
        + (q.table ? '<div class="sq-table-wrap">' + tableHTML(q) + '</div>' : '')
        + body
        + '<p class="sq-review-explain"><b>Giải thích:</b> ' + esc(q.explain) + '</p>'
        + '</article>';
    }).join('');
    els.reviewList.innerHTML = html || '<p class="sq-note">Không có câu sai hoặc bỏ trống. Tuyệt vời!</p>';
  }

  function renderLbPicker() {
    if (!els.lbPicker) return;
    var examOptions = allExams().map(function (exam) {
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
    state.itemsView = [];
    state.shuffle = null;
    state.checked = {};
    if (state.inputTimer) { clearTimeout(state.inputTimer); state.inputTimer = null; }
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
