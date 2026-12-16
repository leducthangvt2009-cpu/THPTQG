/* ==========================================================================
   HÀNH TRÌNH LỊCH SỬ 12 — logic trò chơi
   Không phụ thuộc thư viện ngoài. Dữ liệu ở js/lich-su-data.js.
   ========================================================================== */
(function () {
  'use strict';

  var D = window.LS_DATA;
  if (!D) return;

  var BEST_KEY = 'ontap:ls-best';
  var SOUND_KEY = 'ontap:ls-sound';
  var AVATAR_KEY = 'ontap:ls-avatar';
  var TILE_COUNT = D.board.length; // 24 ô, đi vòng lặp vô tận
  var LAP_BONUS = (D.meta && typeof D.meta.lapBonus === 'number') ? D.meta.lapBonus : 300;

  var AVATARS = [
    { id: 'top-hat', emoji: '🎩', name: 'Mũ chóp', color: '#f5b800' },
    { id: 'car', emoji: '🚗', name: 'Xe hơi', color: '#d9232a' },
    { id: 'dog', emoji: '🐕', name: 'Cún con', color: '#c98a00' },
    { id: 'ship', emoji: '🚢', name: 'Tàu thủy', color: '#1b4aa5' },
    { id: 'boot', emoji: '👢', name: 'Chiếc ủng', color: '#6d28d9' },
    { id: 'cat', emoji: '🐈', name: 'Mèo mun', color: '#2f3e46' },
    { id: 'dino', emoji: '🦖', name: 'Khủng long', color: '#1f8a3b' },
    { id: 'rocket', emoji: '🚀', name: 'Tên lửa', color: '#c2410c' },
    { id: 'compass', emoji: '🧭', name: 'La bàn', color: '#0e7490' },
    { id: 'lantern', emoji: '🏮', name: 'Đèn lồng', color: '#e11d48' },
    { id: 'dragon', emoji: '🐉', name: 'Rồng vàng', color: '#a16207' },
    { id: 'eagle', emoji: '🦅', name: 'Đại bàng', color: '#475569' }
  ];

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var sleep = function (ms) { return new Promise(function (resolve) { setTimeout(resolve, ms); }); };

  var challengeDialog, resultDialog, notebookDialog, helpDialog, confirmDialog, appearanceDialog;
  var activeChallenge = null;
  var audioCtx = null;
  var avatar = null;
  var tokenEl = null;
  var spinX = 0;
  var spinY = 0;

  /* ------------------------------------------------------------------
     Tiện ích
     ------------------------------------------------------------------ */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function setText(sel, text) {
    var el = $(sel);
    if (el) el.textContent = text;
  }

  function formatScore(n) {
    return String(Math.max(0, Math.round(n || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) { return fallback; }
  }

  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* bo qua */ }
  }

  function loadAvatar() {
    var id = null;
    try { id = localStorage.getItem(AVATAR_KEY); } catch (e) { id = null; }
    if (!id) return null;
    for (var i = 0; i < AVATARS.length; i++) {
      if (AVATARS[i].id === id) return AVATARS[i];
    }
    return null;
  }

  function saveAvatar(id) {
    try { localStorage.setItem(AVATAR_KEY, id); } catch (e) { /* bo qua */ }
  }

  function loadBest() {
    var b = readJSON(BEST_KEY, null);
    if (typeof b === 'number') b = { score: b };
    if (!b || typeof b.score !== 'number' || !isFinite(b.score)) b = { score: 0 };
    return b;
  }

  var best = loadBest();
  var soundOn = readJSON(SOUND_KEY, true) !== false;

  function newState() {
    return {
      pos: 0,
      lap: 1,
      laps: 0,
      score: 0,
      streak: 0,
      bestStreak: 0,
      hearts: 3,
      rolls: 0,
      correct: 0,
      challenges: 0,
      shield: false,
      doubleNext: false,
      missed: [],
      log: [],
      moving: false,
      over: false,
      used: { timeline: [], match: [], tf: [], lucky: [] },
      lastPick: { timeline: null, match: null, tf: null, lucky: null }
    };
  }

  var state = newState();

  /* ------------------------------------------------------------------
     Âm thanh nhỏ (WebAudio, không cần file)
     ------------------------------------------------------------------ */
  function ensureAudio() {
    if (!soundOn) return null;
    try {
      if (!audioCtx) {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (e) { return null; }
  }

  function beep(freq, dur, delay, type, vol) {
    var ctx = ensureAudio();
    if (!ctx) return;
    try {
      var t0 = ctx.currentTime + (delay || 0);
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = type || 'square';
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(vol || 0.035, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    } catch (e) { /* bo qua */ }
  }

  function sfx(name) {
    if (!soundOn) return;
    if (name === 'roll') {
      beep(220, 0.045, 0, 'square', 0.028);
      beep(330, 0.045, 0.05, 'square', 0.028);
      beep(180, 0.05, 0.1, 'square', 0.028);
    } else if (name === 'step') {
      beep(520, 0.03, 0, 'square', 0.016);
    } else if (name === 'ok') {
      beep(660, 0.09, 0, 'triangle', 0.04);
      beep(880, 0.12, 0.09, 'triangle', 0.04);
    } else if (name === 'bad') {
      beep(220, 0.16, 0, 'sawtooth', 0.032);
      beep(160, 0.18, 0.12, 'sawtooth', 0.03);
    } else if (name === 'lucky') {
      beep(740, 0.08, 0, 'triangle', 0.038);
      beep(988, 0.1, 0.08, 'triangle', 0.038);
      beep(1245, 0.14, 0.16, 'triangle', 0.038);
    } else if (name === 'win') {
      [523, 659, 784, 1047].forEach(function (f, i) {
        beep(f, 0.16, i * 0.13, 'triangle', 0.045);
      });
    }
  }

  function renderSound() {
    var btn = $('#ls-sound');
    if (!btn) return;
    btn.textContent = soundOn ? '🔊' : '🔇';
    btn.setAttribute('aria-pressed', String(soundOn));
    btn.setAttribute('aria-label', soundOn ? 'Tắt âm thanh' : 'Bật âm thanh');
    btn.title = soundOn ? 'Tắt âm thanh' : 'Bật âm thanh';
  }

  /* ------------------------------------------------------------------
     Xúc xắc 3D
     ------------------------------------------------------------------ */
  var PIPS = {
    1: [4],
    2: [0, 8],
    3: [0, 4, 8],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8]
  };

  // Góc xoay để đưa từng mặt ra trước.
  var FACE_ROT = {
    1: [0, 0],
    2: [0, -90],
    3: [0, 90],
    4: [-90, 0],
    5: [90, 0],
    6: [0, 180]
  };

  function buildDie() {
    var cube = $('#ls-die-cube');
    if (!cube) return;
    var html = '';
    for (var n = 1; n <= 6; n++) {
      html += '<span class="ls-face ls-face--' + n + '" aria-hidden="true">';
      for (var i = 0; i < 9; i++) {
        html += '<i' + (PIPS[n].indexOf(i) !== -1 ? ' class="on"' : '') + '></i>';
      }
      html += '</span>';
    }
    cube.innerHTML = html;
  }

  var TILT_X = -15;
  var TILT_Y = -20;

  function setDie(n, animate) {
    var cube = $('#ls-die-cube');
    if (cube) {
      var rot = FACE_ROT[n] || [0, 0];
      if (animate) { spinX += 1080; spinY += 720; }
      cube.style.transform = 'rotateX(' + (spinX + rot[0] + TILT_X) + 'deg) rotateY(' + (spinY + rot[1] + TILT_Y) + 'deg)';
    }
    var btn = $('#ls-roll');
    if (btn) btn.setAttribute('aria-label', n ? 'Xúc xắc ' + n + ' — tung lại' : 'Tung xúc xắc');
  }

  /* ------------------------------------------------------------------
     Bàn cờ
     ------------------------------------------------------------------ */
  function gridArea(i) {
    if (i === 0) return '7 / 1';
    if (i <= 6) return (7 - i) + ' / 1';
    if (i <= 12) return '1 / ' + (i - 5);
    if (i <= 18) return (i - 11) + ' / 7';
    return '7 / ' + (25 - i);
  }

  function renderBoard() {
    var board = $('#ls-board');
    if (!board) return;
    tokenEl = null;
    $$('.ls-tile', board).forEach(function (el) { el.remove(); });

    D.board.forEach(function (t, i) {
      var el = document.createElement('div');
      el.className = 'ls-tile ls-tile--' + t.era + ' ls-tile--' + t.kind;
      el.setAttribute('data-index', String(i));
      el.style.gridArea = gridArea(i);
      el.title = t.name + ' · ' + t.year + ' — ' + t.hint;
      el.innerHTML =
        '<span class="ls-tile-band" aria-hidden="true"></span>' +
        '<span class="ls-tile-no">' + (i + 1) + '</span>' +
        '<span class="ls-tile-year">' + esc(t.year) + '</span>' +
        '<span class="ls-tile-icon" aria-hidden="true">' + t.icon + '</span>' +
        '<span class="ls-tile-name">' + esc(t.name) + '</span>';
      board.appendChild(el);
    });

    updateBoardState();
    paintToken(state.pos);
  }

  function updateBoardState() {
    $$('.ls-tile').forEach(function (el) {
      var i = parseInt(el.getAttribute('data-index'), 10);
      el.classList.toggle('is-current', i === state.pos);
      el.classList.toggle('is-visited', i < state.pos);
    });
  }

  /* ------------------------------------------------------------------
     Quân cờ (appearance)
     ------------------------------------------------------------------ */
  function tileEl(index) {
    return document.querySelector('.ls-tile[data-index="' + index + '"]');
  }

  function paintToken(index, hop) {
    var tile = tileEl(index);
    if (!tile) return;
    if (!tokenEl) {
      tokenEl = document.createElement('span');
      tokenEl.className = 'ls-token';
      tokenEl.setAttribute('aria-hidden', 'true');
    }
    tokenEl.textContent = avatar ? avatar.emoji : '🚩';
    tile.appendChild(tokenEl);
    if (hop) {
      tokenEl.classList.remove('is-hop');
      void tokenEl.offsetWidth;
      tokenEl.classList.add('is-hop');
    }
  }

  function markTrail(index) {
    var tile = tileEl(index);
    if (!tile || !avatar) return;
    if (tile.querySelector('.ls-token--trail')) return;
    var mark = document.createElement('span');
    mark.className = 'ls-token ls-token--trail';
    mark.textContent = avatar.emoji;
    mark.setAttribute('aria-hidden', 'true');
    tile.appendChild(mark);
  }

  function applyAvatar() {
    if (!avatar) return;
    var board = $('#ls-board');
    if (board) board.style.setProperty('--ls-token-color', avatar.color);
    var emoji = $('#ls-avatar-emoji');
    if (emoji) emoji.textContent = avatar.emoji;
    var btn = $('#ls-avatar-btn');
    if (btn) {
      btn.setAttribute('aria-label', 'Đổi appearance — ' + avatar.name);
      btn.title = 'Appearance: ' + avatar.name;
    }
    if (tokenEl) tokenEl.textContent = avatar.emoji;
    $$('.ls-token--trail').forEach(function (mark) { mark.textContent = avatar.emoji; });
  }

  /* ------------------------------------------------------------------
     Bảng điểm, trái tim, nhật ký
     ------------------------------------------------------------------ */
  function heartsText() {
    var full = Math.max(0, Math.min(3, state.hearts));
    return new Array(full + 1).join('❤') + new Array(3 - full + 1).join('♡');
  }

  function renderHearts() {
    var text = heartsText();
    var el = $('#ls-hearts');
    if (el) {
      el.textContent = text;
      el.setAttribute('aria-label', state.hearts + '/3 trái tim');
    }
    var mobile = $('#ls-m-hearts');
    if (mobile) {
      mobile.textContent = text;
      mobile.setAttribute('aria-label', state.hearts + '/3 trái tim');
    }
  }

  function renderBuffs() {
    var host = $('#ls-buffs');
    if (!host) return;
    var items = [];
    if (state.shield) items.push('<span class="ls-buff">🛡️ Lá chắn</span>');
    if (state.doubleNext) items.push('<span class="ls-buff">×2 Thưởng</span>');
    host.hidden = items.length === 0;
    host.innerHTML = items.join('');
  }

  function renderLog() {
    var host = $('#ls-log');
    if (!host) return;
    if (!state.log.length) {
      host.innerHTML = '<li class="ls-log-empty">Chưa có gì. Tung xúc xắc để bắt đầu!</li>';
      return;
    }
    host.innerHTML = state.log.map(function (item) {
      return '<li class="' + (item.tone ? 'ls-log-' + item.tone : '') + '">' + item.text + '</li>';
    }).join('');
  }

  function addLog(text, tone) {
    state.log.unshift({ text: text, tone: tone || '' });
    if (state.log.length > 14) state.log.pop();
    renderLog();
  }

  function renderState() {
    setText('#ls-score', formatScore(state.score));
    setText('#ls-streak', String(state.streak));
    renderHearts();

    var pct = TILE_COUNT > 1 ? Math.round((state.pos / (TILE_COUNT - 1)) * 100) : 0;
    var bar = $('#ls-progress');
    if (bar) bar.style.width = Math.max(0, Math.min(100, pct)) + '%';
    var here = D.board[state.pos];
    var posText = 'Vòng ' + state.lap + ' · Ô ' + (state.pos + 1) + '/' + TILE_COUNT + (here ? ' · ' + here.name : '');
    setText('#ls-pos', posText);
    var posEl = $('#ls-pos');
    if (posEl) posEl.title = posText;
    setText('#ls-best', formatScore(best.score));
    setText('#ls-m-score', formatScore(state.score));
    renderBuffs();
    renderLog();
    updateControls();
  }

  function updateControls() {
    var btn = $('#ls-roll');
    var label;
    if (state.over) label = 'Hành trình đã kết thúc';
    else if (state.moving) label = 'Đang di chuyển';
    else if (state.pos === 0) label = 'Bắt đầu hành trình — tung xúc xắc';
    else label = 'Tung xúc xắc';

    if (btn) {
      btn.setAttribute('aria-label', label);
      btn.title = label;
      btn.disabled = state.moving || state.over;
      btn.classList.toggle('is-busy', state.moving);
      btn.classList.toggle('is-over', state.over);
    }
    var mobile = $('#ls-m-roll');
    if (mobile) {
      mobile.textContent = state.over ? 'Hết' : (state.moving ? '…' : '🎲 Tung');
      mobile.disabled = state.moving || state.over;
    }
  }

  function live(message) {
    var el = $('#ls-live');
    if (el) el.textContent = message;
  }

  /* ------------------------------------------------------------------
     Điểm, trái tim, bảo hiểm
     ------------------------------------------------------------------ */
  function award(base) {
    var bonus = Math.min(state.streak * 15, 75);
    var pts = base + bonus;
    var doubled = false;
    if (state.doubleNext) {
      pts *= 2;
      state.doubleNext = false;
      doubled = true;
    }
    state.score += pts;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.correct += 1;
    renderState();
    if (doubled) addLog('✨ Nhân đôi phần thưởng đã dùng', 'lucky');
    return pts;
  }

  function loseHeart() {
    if (state.shield) {
      state.shield = false;
      addLog('🛡️ Lá chắn đã chặn mất 1 trái tim', 'lucky');
      renderState();
      return false;
    }
    state.hearts = Math.max(0, state.hearts - 1);
    renderState();
    return true;
  }

  function addMissed(item) {
    var label = item.label || item.title || 'Thử thách';
    var exists = state.missed.some(function (x) { return x.label === label; });
    if (exists) return;
    state.missed.push({ label: label, text: item.explain });
  }

  /* ------------------------------------------------------------------
     Chọn câu ngẫu nhiên không lặp (túi xáo trộn theo từng loại)
     Mỗi câu chỉ được rút một lần cho tới khi cả kho của loại đó đã dùng hết;
     khi xáo lại túi mới, câu vừa rút cuối cùng không được lên đầu ngay.
     ------------------------------------------------------------------ */
  function pickItem(kind) {
    var pool = D[kind];
    if (!pool || !pool.length) return null;
    if (!state.used[kind]) state.used[kind] = [];
    if (!state.lastPick) state.lastPick = {};
    var used = state.used[kind];
    if (used.length >= pool.length) used.length = 0;

    var lastId = state.lastPick[kind];
    var avail = [];
    for (var i = 0; i < pool.length; i++) {
      if (used.indexOf(i) !== -1) continue;
      if (used.length === 0 && pool.length > 1 && pool[i].id === lastId) continue;
      avail.push(i);
    }
    if (!avail.length) {
      for (var j = 0; j < pool.length; j++) {
        if (used.indexOf(j) === -1) avail.push(j);
      }
    }
    if (!avail.length) return null;

    var idx = avail[Math.floor(Math.random() * avail.length)];
    used.push(idx);
    state.lastPick[kind] = pool[idx].id;
    return pool[idx];
  }

  function challengeKindFor(tile) {
    if (!tile) return '';
    return tile.challenge || tile.kind;
  }

  /* ------------------------------------------------------------------
     Dialog helpers
     ------------------------------------------------------------------ */
  function openDialog(dlg) {
    if (!dlg || dlg.open) return;
    try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); }
  }

  function closeDialog(dlg) {
    if (dlg && dlg.open) {
      try { dlg.close(); } catch (e) { dlg.removeAttribute('open'); }
    }
  }

  /* ------------------------------------------------------------------
     Phản hồi
     ------------------------------------------------------------------ */
  function showFeedback(ok, headline, explain, source) {
    var fb = $('#ls-ch-feedback');
    if (!fb) return;
    fb.hidden = false;
    fb.className = 'ls-feedback ' + (ok ? 'ok' : 'bad');
    fb.innerHTML =
      '<strong>' + esc(headline) + '</strong>' +
      '<p>' + esc(explain || '') + '</p>' +
      (source ? '<small>Nguồn: ' + esc(source) + '</small>' : '');
    if (ok) sfx('ok'); else sfx('bad');
  }

  function finishChallenge() {
    if (activeChallenge) activeChallenge.finished = true;
    var btn = $('#ls-ch-continue');
    if (btn) btn.hidden = false;
    setText('#ls-ch-foot-note', state.hearts <= 0 ? 'Bạn đã hết trái tim' : 'Đọc lời giải rồi đi tiếp');
  }

  /* ------------------------------------------------------------------
     Mở ô
     ------------------------------------------------------------------ */
  async function roll() {
    if (state.moving || state.over) return;
    state.moving = true;
    updateControls();
    sfx('roll');

    var value = 1 + Math.floor(Math.random() * 6);
    setDie(value, true);
    await sleep(960);
    await sleep(90);

    state.rolls += 1;
    var from = state.pos;
    if (from > 0) markTrail(from);

    var target = from;
    var lapsGained = 0;
    addLog('🎲 Xúc xắc ra <b>' + value + '</b> · tiến ' + value + ' ô');
    live('Xúc xắc ra ' + value + '. Tiến ' + value + ' ô.');

    for (var step = 1; step <= value; step++) {
      var raw = from + step;
      target = raw % TILE_COUNT;
      if (raw >= TILE_COUNT * (state.laps + 1)) {
        state.laps += 1;
        state.lap = state.laps + 1;
        lapsGained += 1;
      }
      state.pos = target;
      updateBoardState();
      paintToken(target, true);
      if (step < value) sfx('step');
      await sleep(step === value ? 0 : 125);
    }

    var lapBonus = lapsGained * LAP_BONUS;
    if (lapsGained > 0) {
      state.score += lapBonus;
      $$('.ls-token--trail').forEach(function (mark) { mark.remove(); });
      addLog('🔁 Hoàn thành vòng ' + state.laps + ' · +' + formatScore(lapBonus) + ' điểm', 'ok');
      sfx('lucky');
    }

    renderState();

    var landed = D.board[target];
    var lapLive = lapsGained > 0
      ? ' Hoàn thành vòng ' + state.laps + ', nhận ' + formatScore(lapBonus) + ' điểm thưởng!'
      : '';
    live('Bạn đang ở ô ' + (target + 1) + ': ' + landed.name + '.' + lapLive);
    addLog('📍 Dừng ở ô ' + (target + 1) + ' · ' + esc(landed.name) + (state.lap > 1 ? ' · Vòng ' + state.lap : ''));

    if (window.matchMedia('(max-width: 700px)').matches) {
      var current = $('.ls-tile[data-index="' + target + '"]');
      if (current) current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      await sleep(480);
    }

    state.moving = false;
    updateControls();
    openTile(target);
  }

  function openTile(index) {
    var tile = D.board[index];
    if (!tile) return;
    var kind = challengeKindFor(tile);
    if (kind === 'lucky') {
      openLucky();
      return;
    }
    if (CHALLENGE_META[kind]) openChallenge(tile, kind);
  }

  /* ------------------------------------------------------------------
     Mở thử thách
     ------------------------------------------------------------------ */
  var CHALLENGE_META = {
    timeline: { kicker: 'SẮP XẾP MỐC', label: 'Sắp xếp mốc thời gian', color: '#5b21b6' },
    match: { kicker: 'GHÉP CẶP', label: 'Ghép cặp', color: '#1b4aa5' },
    tf: { kicker: 'ĐÚNG / SAI', label: 'Phán đoán', color: '#146c32' }
  };

  function openChallenge(tile, kind) {
    kind = kind || challengeKindFor(tile);
    var meta = CHALLENGE_META[kind];
    if (!meta) return;
    var item = pickItem(kind);
    if (!item) return;

    state.challenges += 1;
    activeChallenge = {
      kind: kind,
      item: item,
      tile: state.pos,
      done: false,
      finished: false,
      heartLost: false
    };

    if (challengeDialog) challengeDialog.style.setProperty('--ch-color', meta.color);
    setText('#ls-ch-kicker', 'THỬ THÁCH · ' + meta.kicker + ' · Ô ' + (state.pos + 1) + (state.lap > 1 ? ' · Vòng ' + state.lap : ''));
    setText('#ls-ch-title', item.title || item.label || meta.label);
    setText('#ls-ch-prompt', item.prompt || (kind === 'tf' ? 'Đọc kỹ câu khẳng định rồi chọn ĐÚNG hoặc SAI.' : ''));

    var fb = $('#ls-ch-feedback');
    if (fb) { fb.hidden = true; fb.className = 'ls-feedback'; fb.innerHTML = ''; }
    var cont = $('#ls-ch-continue');
    if (cont) cont.hidden = true;
    setText('#ls-ch-foot-note', 'Chọn đáp án để tiếp tục');

    var stage = $('#ls-ch-stage');
    if (stage) {
      stage.innerHTML = '';
      stage.onclick = null;
    }

    if (kind === 'timeline') renderTimeline(item);
    else if (kind === 'match') renderMatch(item);
    else renderTF(item);

    openDialog(challengeDialog);
    sfx('step');
  }

  /* ------------------------------------------------------------------
     Thử thách 1: sắp xếp thời gian
     ------------------------------------------------------------------ */
  function renderTimeline(item) {
    var stage = $('#ls-ch-stage');
    if (!stage) return;
    var events = item.events.map(function (e, i) {
      return { label: e.label, year: e.year, key: i };
    });
    var shuffled = shuffle(events.slice());
    var order = [];

    stage.innerHTML =
      '<p class="ls-instruction">Chạm từng mốc theo thứ tự <b>từ sớm đến muộn</b>. Chạm lại vào ô đã xếp để bỏ ra.</p>' +
      '<div class="ls-order" id="ls-order"></div>' +
      '<div class="ls-chips" id="ls-chips"></div>' +
      '<button type="button" class="ls-btn ls-check" id="ls-check" disabled>Kiểm tra thứ tự</button>';

    function paint() {
      var orderHost = $('#ls-order');
      var chipsHost = $('#ls-chips');
      if (!orderHost || !chipsHost) return;

      orderHost.innerHTML = order.length
        ? order.map(function (e, i) {
            return '<button type="button" class="ls-slot" data-key="' + e.key + '" data-pos="' + i + '">' +
              '<b>' + (i + 1) + '</b><span>' + esc(e.label) + '</span></button>';
          }).join('')
        : '<div class="ls-order-empty">Thứ tự của bạn sẽ hiện ở đây</div>';

      var remaining = shuffled.filter(function (e) { return order.indexOf(e) === -1; });
      chipsHost.innerHTML = remaining.length
        ? remaining.map(function (e) {
            return '<button type="button" class="ls-chip" data-key="' + e.key + '">' + esc(e.label) + '</button>';
          }).join('')
        : '<span class="ls-instruction">Đã xếp đủ ' + order.length + ' mốc. Bấm “Kiểm tra thứ tự”.</span>';

      var check = $('#ls-check');
      if (check) check.disabled = order.length !== item.events.length;
    }

    stage.onclick = function (e) {
      if (activeChallenge && activeChallenge.done) return;

      var chip = e.target.closest('#ls-chips .ls-chip');
      if (chip) {
        var key = parseInt(chip.getAttribute('data-key'), 10);
        var found = null;
        shuffled.forEach(function (x) { if (x.key === key) found = x; });
        if (found && order.indexOf(found) === -1) {
          order.push(found);
          sfx('step');
          paint();
        }
        return;
      }

      var slot = e.target.closest('#ls-order .ls-slot');
      if (slot) {
        var pos = parseInt(slot.getAttribute('data-pos'), 10);
        order.splice(pos, 1);
        paint();
        return;
      }

      if (e.target.closest('#ls-check')) checkTimeline(item, order);
    };

    paint();
  }

  function checkTimeline(item, order) {
    if (!activeChallenge || activeChallenge.done) return;
    activeChallenge.done = true;

    var ok = order.every(function (e, i) { return e.key === i; });

    $$('#ls-order .ls-slot').forEach(function (el) {
      var key = parseInt(el.getAttribute('data-key'), 10);
      var pos = parseInt(el.getAttribute('data-pos'), 10);
      el.disabled = true;
      el.classList.add(key === pos ? 'ok' : 'bad');
    });

    var chips = $('#ls-chips');
    if (chips) chips.innerHTML = '';
    var check = $('#ls-check');
    if (check) check.remove();

    var list = '<div class="ls-answer-list"><b>Thứ tự đúng</b><ol>' +
      item.events.map(function (e) {
        return '<li>' + esc(e.label) + ' <span>(' + esc(e.year) + ')</span></li>';
      }).join('') + '</ol></div>';
    var stage = $('#ls-ch-stage');
    if (stage) stage.insertAdjacentHTML('beforeend', list);

    if (ok) {
      var pts = award(130);
      showFeedback(true, 'Chính xác! +' + pts + ' điểm', item.explain, item.source);
      addLog('✅ Sắp xếp đúng · ' + esc(item.title) + ' · +' + pts + ' điểm', 'ok');
      live('Chính xác! Bạn được ' + pts + ' điểm.');
    } else {
      var lost = loseHeart();
      state.streak = 0;
      addMissed(item);
      renderState();
      showFeedback(false, lost ? 'Chưa đúng thứ tự — mất 1 trái tim' : 'Chưa đúng thứ tự — lá chắn đã bảo vệ bạn', item.explain, item.source);
      addLog(lost ? '❌ Sắp xếp sai · ' + esc(item.title) : '🛡️ Sắp xếp sai nhưng lá chắn đã chặn · ' + esc(item.title), lost ? 'bad' : 'lucky');
      live(lost ? 'Chưa đúng thứ tự. Đã trừ 1 trái tim.' : 'Chưa đúng thứ tự. Lá chắn đã bảo vệ bạn.');
    }
    finishChallenge();
  }

  /* ------------------------------------------------------------------
     Thử thách 2: ghép cặp
     ------------------------------------------------------------------ */
  function renderMatch(item) {
    var stage = $('#ls-ch-stage');
    if (!stage) return;

    var lefts = shuffle(item.pairs.map(function (p, i) { return { label: p.left, key: i }; }));
    var rights = shuffle(item.pairs.map(function (p, i) { return { label: p.right, key: i }; }));
    var matched = {};
    var selectedL = null;
    var selectedR = null;
    var doneCount = 0;
    var attempts = 0;
    var lock = false;
    var startDouble = state.doubleNext;

    stage.innerHTML =
      '<p class="ls-instruction">Chạm một ô bên trái rồi một ô bên phải để ghép. Ghép đúng sẽ được giữ lại.</p>' +
      '<div class="ls-match">' +
        '<div class="ls-match-col"><span class="ls-match-label">Sự kiện / khái niệm</span><div id="ls-left"></div></div>' +
        '<div class="ls-match-col"><span class="ls-match-label">Nội dung / mốc</span><div id="ls-right"></div></div>' +
      '</div>' +
      '<div class="ls-match-status" id="ls-match-status">Đã ghép 0/' + item.pairs.length + ' cặp</div>';

    var leftHost = $('#ls-left');
    var rightHost = $('#ls-right');

    function paint() {
      if (!leftHost || !rightHost) return;
      leftHost.innerHTML = lefts.map(function (p) {
        return '<button type="button" class="ls-pair' +
          (matched[p.key] ? ' is-matched' : '') +
          (selectedL === p.key ? ' is-selected' : '') +
          '" data-side="l" data-key="' + p.key + '">' + esc(p.label) + (matched[p.key] ? ' ✓' : '') + '</button>';
      }).join('');
      rightHost.innerHTML = rights.map(function (p) {
        return '<button type="button" class="ls-pair' +
          (matched[p.key] ? ' is-matched' : '') +
          (selectedR === p.key ? ' is-selected' : '') +
          '" data-side="r" data-key="' + p.key + '">' + esc(p.label) + (matched[p.key] ? ' ✓' : '') + '</button>';
      }).join('');
      var status = $('#ls-match-status');
      if (status) status.textContent = 'Đã ghép ' + doneCount + '/' + item.pairs.length + ' cặp';
    }

    stage.onclick = function (e) {
      if (!activeChallenge || activeChallenge.done || lock) return;
      var btn = e.target.closest('.ls-pair');
      if (!btn || btn.classList.contains('is-matched')) return;

      var side = btn.getAttribute('data-side');
      var key = parseInt(btn.getAttribute('data-key'), 10);

      if (side === 'l') selectedL = selectedL === key ? null : key;
      else selectedR = selectedR === key ? null : key;
      paint();

      if (selectedL === null || selectedR === null) return;

      if (selectedL === selectedR) {
        matched[selectedL] = true;
        doneCount += 1;
        state.score += startDouble ? 60 : 30;
        sfx('ok');
        selectedL = null;
        selectedR = null;
        paint();
        renderState();
        if (doneCount === item.pairs.length) completeMatch();
        return;
      }

      attempts += 1;
      activeChallenge.wrongAttempts = attempts;
      var lb = leftHost ? leftHost.querySelector('[data-key="' + selectedL + '"]') : null;
      var rb = rightHost ? rightHost.querySelector('[data-key="' + selectedR + '"]') : null;
      if (lb) lb.classList.add('is-wrong');
      if (rb) rb.classList.add('is-wrong');
      sfx('bad');
      lock = true;

      if (attempts === 1) {
        var lost = loseHeart();
        state.streak = 0;
        addMissed(item);
        renderState();
        setText('#ls-match-status', lost ? 'Chưa khớp — mất 1 trái tim. Thử lại nhé!' : 'Chưa khớp — lá chắn đã bảo vệ bạn. Thử lại nhé!');
      } else {
        setText('#ls-match-status', 'Chưa khớp — thử lại nhé!');
      }

      setTimeout(function () {
        if (lb) lb.classList.remove('is-wrong');
        if (rb) rb.classList.remove('is-wrong');
        selectedL = null;
        selectedR = null;
        lock = false;
        paint();
      }, 420);
    };

    function completeMatch() {
      activeChallenge.done = true;
      var bonus = 0;
      if (attempts === 0) {
        bonus = award(40);
      } else {
        if (startDouble) state.doubleNext = false;
        state.correct += 1;
        state.streak = 0;
        renderState();
      }
      var pairsPoints = item.pairs.length * (startDouble ? 60 : 30);
      var total = pairsPoints + bonus;
      var headline = 'Đã ghép xong! +' + total + ' điểm' + (attempts === 0 ? ' · chuỗi hoàn hảo' : '');
      showFeedback(true, headline, item.explain, item.source);
      addLog('🧩 Ghép cặp · ' + esc(item.title) + ' · +' + total + ' điểm', attempts === 0 ? 'ok' : '');
      live('Đã ghép xong ' + item.pairs.length + ' cặp.');
      finishChallenge();
    }

    paint();
  }

  /* ------------------------------------------------------------------
     Thử thách 3: đúng / sai
     ------------------------------------------------------------------ */
  function renderTF(item) {
    var stage = $('#ls-ch-stage');
    if (!stage) return;

    stage.innerHTML =
      '<div class="ls-tf-card"><p class="ls-tf-statement">' + esc(item.statement) + '</p></div>' +
      '<div class="ls-tf-btns">' +
        '<button type="button" class="ls-tf-btn" data-v="true">✓ ĐÚNG</button>' +
        '<button type="button" class="ls-tf-btn" data-v="false">✕ SAI</button>' +
      '</div>';

    stage.onclick = function (e) {
      var btn = e.target.closest('.ls-tf-btn');
      if (!btn || !activeChallenge || activeChallenge.done) return;

      var picked = btn.getAttribute('data-v') === 'true';
      var ok = picked === item.answer;
      activeChallenge.done = true;

      $$('.ls-tf-btn', stage).forEach(function (b) {
        b.disabled = true;
        var value = b.getAttribute('data-v') === 'true';
        if (value === item.answer) b.classList.add('is-ok');
        if (value === picked && !ok) b.classList.add('is-bad');
      });

      if (ok) {
        var pts = award(110);
        showFeedback(true, 'Chính xác! +' + pts + ' điểm', item.explain, item.source);
        addLog('✅ Đúng/Sai · ' + esc(item.label) + ' · +' + pts + ' điểm', 'ok');
        live('Chính xác! Bạn được ' + pts + ' điểm.');
      } else {
        var lost = loseHeart();
        state.streak = 0;
        addMissed(item);
        renderState();
        showFeedback(false, (lost ? 'Chưa đúng — mất 1 trái tim' : 'Chưa đúng — lá chắn đã bảo vệ bạn') + ' · đáp án là ' + (item.answer ? 'ĐÚNG' : 'SAI'), item.explain, item.source);
        addLog(lost ? '❌ Đúng/Sai · ' + esc(item.label) : '🛡️ Đúng/Sai sai nhưng lá chắn đã chặn · ' + esc(item.label), lost ? 'bad' : 'lucky');
        live('Chưa đúng. Đáp án là ' + (item.answer ? 'Đúng' : 'Sai') + (lost ? '.' : '. Lá chắn đã bảo vệ bạn.'));
      }
      finishChallenge();
    };
  }

  /* ------------------------------------------------------------------
     Ô may mắn
     ------------------------------------------------------------------ */
  function openLucky() {
    // Rút 3 lá từ túi may mắn: không lá nào lặp lại cho tới khi hết 6 lá.
    var picks = [];
    for (var c = 0; c < 3; c++) {
      var drawn = pickItem('lucky');
      if (drawn) picks.push(drawn);
    }
    if (!picks.length) return;
    picks = shuffle(picks);
    activeChallenge = {
      kind: 'lucky',
      tile: state.pos,
      done: false,
      finished: false,
      picks: picks.map(function (p) { return p.id; })
    };

    if (challengeDialog) challengeDialog.style.setProperty('--ch-color', '#b88600');
    setText('#ls-ch-kicker', 'Ô ĐẶC BIỆT · Ô ' + (state.pos + 1) + (state.lap > 1 ? ' · Vòng ' + state.lap : ''));
    setText('#ls-ch-title', 'Lá bài may mắn');
    setText('#ls-ch-prompt', 'Chọn một lá bài úp. Phần thưởng sẽ hiện ra sau khi lật.');

    var fb = $('#ls-ch-feedback');
    if (fb) { fb.hidden = true; fb.className = 'ls-feedback'; fb.innerHTML = ''; }
    var cont = $('#ls-ch-continue');
    if (cont) cont.hidden = true;
    setText('#ls-ch-foot-note', 'Chọn 1 trong 3 lá bài');

    var stage = $('#ls-ch-stage');
    if (!stage) return;
    stage.innerHTML =
      '<div class="ls-lucky-grid">' +
        picks.map(function (card, i) {
          return '<button type="button" class="ls-lucky-card" data-i="' + i + '">' +
            '<span class="q">?</span><small>Lá ' + (i + 1) + '</small></button>';
        }).join('') +
      '</div>';

    stage.onclick = function (e) {
      var card = e.target.closest('.ls-lucky-card');
      if (!card || !activeChallenge || activeChallenge.done) return;
      activeChallenge.done = true;

      var pick = picks[parseInt(card.getAttribute('data-i'), 10)];
      var effectLabel = applyLucky(pick);
      sfx('lucky');

      stage.innerHTML =
        '<div class="ls-lucky-reveal">' +
          '<span class="icon" aria-hidden="true">' + pick.icon + '</span>' +
          '<h3>' + esc(pick.title) + '</h3>' +
          '<p>' + esc(pick.text) + '</p>' +
          '<span class="ls-lucky-effect">' + esc(effectLabel) + '</span>' +
        '</div>';

      addLog('🎁 ' + esc(pick.title) + ' · ' + esc(effectLabel), 'lucky');
      live(pick.title + ': ' + effectLabel);
      renderState();
      finishChallenge();
    };

    openDialog(challengeDialog);
  }

  function applyLucky(card) {
    if (card.effect === 'points') {
      state.score += card.points;
      return '+' + card.points + ' điểm';
    }
    if (card.effect === 'double') {
      if (state.doubleNext) {
        state.score += 100;
        return 'Nhận +100 điểm (đã có ×2)';
      }
      state.doubleNext = true;
      return 'Phần thưởng ×2';
    }
    if (card.effect === 'shield') {
      if (state.shield) {
        state.score += 100;
        return 'Nhận +100 điểm (đã có lá chắn)';
      }
      state.shield = true;
      return 'Lá chắn 1 lần';
    }
    if (card.effect === 'heal') {
      if (state.hearts < 3) {
        state.hearts += 1;
        return '+1 trái tim';
      }
      state.score += 80;
      return '+80 điểm';
    }
    return 'May mắn';
  }

  /* ------------------------------------------------------------------
     Kết thúc
     ------------------------------------------------------------------ */
  function rankFor(score) {
    if (score >= 3200) return 'BẬC THẦY LỊCH SỬ';
    if (score >= 2400) return 'NHÀ SỬ HỌC';
    if (score >= 1500) return 'NHÀ NGHIÊN CỨU TRẺ';
    return 'TẬP SỰ LỊCH SỬ';
  }

  function finishGame() {
    if (state.over) return;
    state.over = true;
    state.moving = false;
    closeDialog(challengeDialog);

    var newRecord = false;
    if (state.score > (best.score || 0)) {
      best = {
        score: state.score,
        date: new Date().toISOString(),
        correct: state.correct,
        challenges: state.challenges,
        laps: state.laps
      };
      writeJSON(BEST_KEY, best);
      newRecord = true;
    }

    renderState();

    var total = state.challenges;
    var accuracy = total ? Math.round((state.correct / total) * 100) : 0;
    var tile = D.board[state.pos] || D.board[0];
    var lapText = state.laps > 0
      ? 'Bạn đã hoàn thành ' + state.laps + ' vòng và dừng'
      : 'Bạn dừng';

    setText('#ls-result-kicker', 'HÀNH TRÌNH KẾT THÚC');
    setText('#ls-result-title', 'Dừng chân tại ô ' + (state.pos + 1));
    setText('#ls-result-sub', lapText + ' ở ' + tile.name + '. Hết trái tim — mở sổ tay, đọc lời giải và thử lại nhé.');
    setText('#ls-result-score', formatScore(state.score));
    setText('#ls-result-rank', rankFor(state.score) + (newRecord ? ' · KỶ LỤC MỚI' : ''));

    var stats = [
      { value: state.correct + '/' + total, label: 'Thử thách đúng' },
      { value: accuracy + '%', label: 'Tỉ lệ chính xác' },
      { value: String(state.bestStreak), label: 'Chuỗi dài nhất' },
      { value: String(state.laps), label: 'Vòng hoàn thành' }
    ];
    var statsHost = $('#ls-result-stats');
    if (statsHost) {
      statsHost.innerHTML = stats.map(function (s) {
        return '<div><b>' + esc(s.value) + '</b><span>' + esc(s.label) + '</span></div>';
      }).join('');
    }

    var missedHost = $('#ls-result-missed');
    var missedList = $('#ls-result-missed-list');
    if (missedHost && missedList) {
      if (state.missed.length) {
        missedHost.hidden = false;
        missedList.innerHTML = state.missed.slice(0, 6).map(function (m) {
          return '<li><b>' + esc(m.label) + '</b>' + esc(m.text) + '</li>';
        }).join('');
      } else {
        missedHost.hidden = true;
        missedList.innerHTML = '';
      }
    }

    addLog('💔 Hết trái tim — hành trình dừng sau ' + state.laps + ' vòng', 'bad');
    openDialog(resultDialog);
    sfx('bad');
    if (newRecord) confetti();
    live('Hành trình dừng lại sau ' + state.laps + ' vòng. Bạn được ' + state.score + ' điểm.');
  }

  function confetti() {
    var host = $('#ls-confetti');
    if (!host) return;
    host.innerHTML = '';
    var colors = ['#f5b800', '#d9232a', '#1b4aa5', '#1f8a3b', '#ffffff'];
    for (var i = 0; i < 30; i++) {
      var piece = document.createElement('i');
      piece.style.left = (Math.random() * 100) + '%';
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.55) + 's';
      piece.style.animationDuration = (1.7 + Math.random() * 1.1) + 's';
      piece.style.transform = 'rotate(' + Math.floor(Math.random() * 360) + 'deg)';
      host.appendChild(piece);
    }
  }

  /* ------------------------------------------------------------------
     Sổ tay
     ------------------------------------------------------------------ */
  function renderNotebook() {
    var tabs = $('#ls-nb-tabs');
    var panels = $('#ls-nb-panels');
    if (!tabs || !panels) return;

    tabs.innerHTML = D.notebook.map(function (sec, i) {
      return '<button type="button" role="tab" class="ls-nb-tab" id="ls-nb-tab-' + sec.id + '" ' +
        'aria-controls="ls-nb-panel-' + sec.id + '" aria-selected="' + (i === 0 ? 'true' : 'false') + '" ' +
        'data-i="' + i + '" tabindex="' + (i === 0 ? '0' : '-1') + '">' +
        '<span aria-hidden="true">' + sec.icon + '</span>' + esc(sec.title) + '</button>';
    }).join('');

    panels.innerHTML = D.notebook.map(function (sec, i) {
      return '<section role="tabpanel" class="ls-nb-panel" id="ls-nb-panel-' + sec.id + '" ' +
        'aria-labelledby="ls-nb-tab-' + sec.id + '"' + (i === 0 ? '' : ' hidden') + '>' +
        '<h3>' + esc(sec.title) + '</h3>' +
        '<ul class="ls-nb-list">' + sec.items.map(function (item) {
          return '<li>' + esc(item) + '</li>';
        }).join('') + '</ul>' +
        (sec.tip ? '<div class="ls-nb-tip"><b>Mẹo nhớ:</b> ' + esc(sec.tip) + '</div>' : '') +
        '</section>';
    }).join('');

    tabs.addEventListener('click', function (e) {
      var btn = e.target.closest('.ls-nb-tab');
      if (!btn) return;
      selectNotebookTab(parseInt(btn.getAttribute('data-i'), 10));
    });

    tabs.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var current = tabs.querySelector('[aria-selected="true"]');
      var idx = current ? parseInt(current.getAttribute('data-i'), 10) : 0;
      var next = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? idx + 1 : idx - 1;
      if (next < 0) next = D.notebook.length - 1;
      if (next >= D.notebook.length) next = 0;
      selectNotebookTab(next);
      var btn = tabs.querySelector('[data-i="' + next + '"]');
      if (btn) btn.focus();
    });
  }

  function selectNotebookTab(index) {
    var tabs = $$('#ls-nb-tabs .ls-nb-tab');
    var panels = $$('#ls-nb-panels .ls-nb-panel');
    tabs.forEach(function (tab, i) {
      var selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.setAttribute('tabindex', selected ? '0' : '-1');
    });
    panels.forEach(function (panel, i) {
      if (i === index) panel.removeAttribute('hidden');
      else panel.setAttribute('hidden', '');
    });
  }

  function openNotebook() {
    openDialog(notebookDialog);
    var active = $('#ls-nb-tabs [aria-selected="true"]');
    if (active) active.focus();
  }

  /* ------------------------------------------------------------------
     Chọn appearance
     ------------------------------------------------------------------ */
  function selectAvatar(id) {
    var found = null;
    for (var i = 0; i < AVATARS.length; i++) {
      if (AVATARS[i].id === id) found = AVATARS[i];
    }
    if (!found) return;
    avatar = found;
    $$('.ls-ap-option').forEach(function (btn) {
      var on = btn.getAttribute('data-id') === id;
      btn.setAttribute('aria-checked', on ? 'true' : 'false');
      btn.tabIndex = on ? 0 : -1;
    });
    setText('#ls-ap-name', found.name);
    var confirm = $('#ls-ap-confirm');
    if (confirm) confirm.disabled = false;
  }

  function initAppearance() {
    var grid = $('#ls-ap-grid');
    if (!grid) return;

    grid.innerHTML = AVATARS.map(function (a) {
      return '<button type="button" class="ls-ap-option" role="radio" aria-checked="false" tabindex="-1" data-id="' + a.id + '" style="--ap-color:' + a.color + '">' +
        '<span class="ls-ap-emoji" aria-hidden="true">' + a.emoji + '</span>' +
        '<span class="ls-ap-label">' + esc(a.name) + '</span>' +
        '<span class="ls-ap-check" aria-hidden="true">✓</span>' +
        '</button>';
    }).join('');

    grid.addEventListener('click', function (e) {
      var btn = e.target.closest('.ls-ap-option');
      if (!btn) return;
      selectAvatar(btn.getAttribute('data-id'));
    });

    grid.addEventListener('keydown', function (e) {
      var step = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1
        : (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      var opts = $$('.ls-ap-option', grid);
      var idx = opts.indexOf(document.activeElement);
      if (idx === -1) idx = 0;
      var next = (idx + step + opts.length) % opts.length;
      opts[next].focus();
    });

    var saved = loadAvatar();
    if (saved) {
      selectAvatar(saved.id);
      applyAvatar();
    }

    var confirm = $('#ls-ap-confirm');
    if (confirm) {
      confirm.addEventListener('click', function () {
        if (!avatar) return;
        saveAvatar(avatar.id);
        applyAvatar();
        closeDialog(appearanceDialog);
        live('Appearance ' + avatar.name + ' đã sẵn sàng. Tung xúc xắc để bắt đầu!');
        var rollBtn = $('#ls-roll');
        if (rollBtn) rollBtn.focus();
      });
    }

    var opener = $('#ls-avatar-btn');
    if (opener) {
      opener.addEventListener('click', function () {
        if (avatar) selectAvatar(avatar.id);
        openDialog(appearanceDialog);
        var current = $('.ls-ap-option[aria-checked="true"]');
        if (current) current.focus();
      });
    }
  }

  /* ------------------------------------------------------------------
     Chơi lại
     ------------------------------------------------------------------ */
  function restartGame() {
    closeDialog(resultDialog);
    closeDialog(challengeDialog);
    closeDialog(confirmDialog);
    activeChallenge = null;

    state = newState();
    setDie(1);
    renderBoard();
    renderState();
    setText('#ls-live', 'Hành trình mới bắt đầu. Tung xúc xắc!');

    if (window.matchMedia('(max-width: 700px)').matches) {
      var score = $('.ls-score-panel');
      if (score) score.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      var wrap = $('.ls-board-wrap');
      if (wrap) wrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function requestRestart() {
    if (state.pos === 0 && state.score === 0 && !state.over) {
      restartGame();
      return;
    }
    openDialog(confirmDialog);
  }

  function continueChallenge() {
    if (!activeChallenge || !activeChallenge.finished) return;
    closeDialog(challengeDialog);
    activeChallenge = null;
    renderState();
    if (state.hearts <= 0) finishGame();
  }

  /* ------------------------------------------------------------------
     Khởi tạo
     ------------------------------------------------------------------ */
  function init() {
    challengeDialog = $('#ls-challenge');
    resultDialog = $('#ls-result');
    notebookDialog = $('#ls-notebook');
    helpDialog = $('#ls-help');
    confirmDialog = $('#ls-confirm');
    appearanceDialog = $('#ls-appearance');

    buildDie();
    initAppearance();
    renderBoard();
    renderNotebook();
    setDie(1);
    renderState();
    renderSound();

    if (challengeDialog) {
      challengeDialog.addEventListener('cancel', function (e) { e.preventDefault(); });
    }
    if (resultDialog) {
      resultDialog.addEventListener('cancel', function (e) { e.preventDefault(); });
    }
    if (appearanceDialog) {
      appearanceDialog.addEventListener('cancel', function (e) { e.preventDefault(); });
      openDialog(appearanceDialog);
      var picked = $('.ls-ap-option[aria-checked="true"]');
      if (picked) picked.focus();
    }

    var rollBtn = $('#ls-roll');
    if (rollBtn) rollBtn.addEventListener('click', roll);
    var mobileRoll = $('#ls-m-roll');
    if (mobileRoll) mobileRoll.addEventListener('click', roll);

    var notebookBtns = ['#ls-hub-notebook', '#ls-side-notebook', '#ls-m-note', '#ls-ch-note', '#ls-result-note'];
    notebookBtns.forEach(function (sel) {
      var btn = $(sel);
      if (btn) btn.addEventListener('click', openNotebook);
    });

    var helpBtns = ['#ls-hub-help', '#ls-side-help'];
    helpBtns.forEach(function (sel) {
      var btn = $(sel);
      if (btn) btn.addEventListener('click', function () { openDialog(helpDialog); });
    });

    ['#ls-restart', '#ls-m-restart'].forEach(function (sel) {
      var btn = $(sel);
      if (btn) btn.addEventListener('click', requestRestart);
    });

    var confirmYes = $('#ls-confirm-yes');
    if (confirmYes) confirmYes.addEventListener('click', restartGame);

    var resultRestart = $('#ls-result-restart');
    if (resultRestart) resultRestart.addEventListener('click', restartGame);

    var continueBtn = $('#ls-ch-continue');
    if (continueBtn) continueBtn.addEventListener('click', continueChallenge);

    var soundBtn = $('#ls-sound');
    if (soundBtn) {
      soundBtn.addEventListener('click', function () {
        soundOn = !soundOn;
        writeJSON(SOUND_KEY, soundOn);
        renderSound();
        if (soundOn) sfx('ok');
      });
    }

    $$('[data-close]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-close');
        var dlg = id ? document.getElementById(id) : null;
        closeDialog(dlg);
      });
    });

    if (/[?&]debug=1/.test(window.location.search)) {
      window.__lsDebug = {
        open: function (kind) { openChallenge({ kind: kind }, kind); },
        lucky: openLucky,
        finish: finishGame,
        restart: restartGame,
        draw: function (kind) { return pickItem(kind); },
        active: function () { return activeChallenge; },
        state: function () { return state; }
      };
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
