# AGENTS.md

Compact operating notes for OpenCode. In the full checkout, read `agent.md` for the long handoff and `SETUP.md` for Firebase/GitHub Pages setup; keep them in sync when structure changes.

## Workspace check (read first)

- If this checkout is missing `anh.html`, `anh-de-thi.html`, `admin.html`, `js/cloud.js`, `content/`, or `lich-su.html`, it is an older partial snapshot. Do not develop or push from that partial tree; locate the current full working copy first. The History split also expects `lich-su-game.html` and `lich-su-trac-nghiem.html`.
- Canonical deployed repo: `leducthangvt2009-cpu/THPTQG`, branch `main`, live at `https://leducthangvt2009-cpu.github.io/THPTQG/`.

## Project shape

- Static HTML/CSS/JS site for THPT review. No framework, bundler, package.json, lockfile, lint/typecheck/test config, CI, or generated assets. Do not run `npm install`/`npm run build`; there is nothing to build.
- Main entrypoints: `index.html`, `anh.html`, `anh-de-thi.html`, `anh-bai-tap.html`, `hoa.html`, `hoa-de-thi.html`, `hoa-bai-tap.html`, `tu-vung.html`, `tu-vung-hoc.html`, `lich-su.html`, `lich-su-game.html`, `lich-su-trac-nghiem.html`, `carbohydrate.html`, `ester-lipid.html`, `admin.html`.
- Vocabulary is split in two: `tu-vung.html` is the landing (2 cards), `tu-vung-hoc.html?type=vocab|idiom` is the study page. Data is `js/vocab-data.js` (302 idioms + 20 exam words + `VOCAB_FORUM_META`), `js/vocab-forum-data.js` (2,200 items in 11 ForumFlash topics, ids 10001–12200, study page only), logic `js/vocab.js`, styles `css/vocab.css`; every item carries `type` (`vocab`/`idiom`) and gets its appendix list from its `topic`.
- `js/app.js` owns the whole English flow plus site auth UI: `initEnglishApp`, `renderEnglish`, `startAttempt`, `renderRunner`, `finish`, `renderResult`, hash routing (`#lam-bai`, `#ket-qua`), query launch (`?test=<id>&mode=exam|practice`).
- English data lives in `js/data-anh.js` as `window.TESTS` (6 exams, 290 questions). `js/content.js` merges optional `content/english.json` over the static data; do not edit static data casually.
- Chemistry is separate: `js/hoa-exam.js` + `js/exams-hoa/*`; never route Chemistry through the English renderer.
- History is split in two: `lich-su.html` is the landing (2 cards); `lich-su-game.html` is the unchanged 24-tile chronological board game (timeline order, matching, true/false, lucky tiles) with data/logic/styles `js/lich-su-data.js` + `js/lich-su.js` + `css/lich-su.css`; `lich-su-trac-nghiem.html` is the separate 40-question ABCD quiz (45 min, 10-point scale, review + explanations) with `js/lich-su-quiz-data.js` + `js/lich-su-quiz.js` + `css/lich-su-quiz.css`. Neither mode uses Firestore; best scores are local (`ontap:ls-best`, `ontap:ls-quiz-best`).
- `js/cloud.js` handles Firebase Auth, progress sync and leaderboards; `js/admin.js` is the admin dashboard and GitHub publishing. `firestore.rules` is manual deploy, not applied automatically.
- `README.md` = features; `SETUP.md` = Firebase/GitHub Pages setup. Trust the code over prose when they disagree.

## Run / verify

- No dev server or scripts in-repo. Serve the repo root over HTTP (Live Server or any static server); opening via `file://` can break `fetch` of `content/*.json`. If writing a server, set MIME types for `.pdf` and `.docx`.
- Minimum English check: open `anh.html` → `anh-de-thi.html`; must show exactly 6 cards under one **Giữa HKI** heading, no `.part-list` or per-part practice. Then test `?test=anh-test-02&mode=practice`, start/resume, submit, result, leaderboard select, and `anh-bai-tap.html` links.
- Verify all 12 files in `bai-tap/anh/` (6 PDF + 6 DOCX) return HTTP 200 with correct MIME. DOCX must open in Word and end with **ĐÁP ÁN THAM KHẢO**.
- Vocabulary check: `tu-vung.html` must show exactly 2 cards (2,220 vocab + 302 idioms); each opens `tu-vung-hoc.html?type=vocab|idiom` with a left appendix column scoped to that type (12 vocab appendix entries, 6 idiom entries), working flashcard flip/next/prev/shuffle/mastered/unmastered, and no `.quiz-box`. Admin vocab editor must offer existing-topic select plus "+ Tạo chủ đề mới", and the 11 ForumFlash topics must appear under Từ vựng.
- History check: `lich-su.html` must show exactly 2 cards linking to `lich-su-game.html` and `lich-su-trac-nghiem.html`. Game: 24 tiles in chronological order (7×7 board on desktop, 3 columns on mobile); roll once; exercise timeline, matching, true/false, a lucky tile, notebook/help, result and restart; verify the local best score (`ontap:ls-best`). Quiz: 40 ABCD questions, 45-minute timer, palette, submit dialog, 10-point result, topic breakdown, review filters, retry and local best (`ontap:ls-quiz-best`). No console errors and no horizontal overflow at 390 px; content must match the HK1 outline and official answer key.
- Index/nav check: 4 subject cards on `index.html`; **Lịch sử** link on every public page; no admin link on public pages; 390 px width has no horizontal overflow.
- Check browser console; check 390 px width for horizontal overflow. Shared mobile breakpoint is `max-width: 959px`.
- Admin smoke test: public pages must not link `admin.html`; admin only works for Google `leducthangvt2009@gmail.com`, and the email/password account with the same email must be blocked. Users tab may only show public leaderboard data; no emails, private progress, lock, or delete.

## Editing rules

- Preserve Firebase Auth/Firestore, saved progress, history, leaderboards, animated background, responsive mobile UI, and the Monopoly theme.
- English must stay a single **Giữa HKI** section with 6 exam cards (`anh-midterm-hk1-2627`, `anh-test-01`…`anh-test-05`). Do not reintroduce part tabs or per-part practice.
- Vocabulary must stay split into **Từ vựng** and **Idioms**; do not reintroduce the "Thử thách phản xạ nhanh" quiz box. Keep `type` on every item so admin-created topics land in the right section. The 11 ForumFlash topics belong to **Từ vựng**; keep their ids stable, keep their labels in English exactly as the CSV `Topic` values, and keep their items in `js/vocab-forum-data.js`.
- History must stay two modes: keep `lich-su.html` as the 2-card landing; the game keeps the 24 chronological tiles, the 3 challenge types (timeline/match/true-false), lucky tiles, notebook, 3 hearts and local best score; the quiz stays a separate 40-question ABCD page with its own data/logic/CSS and must not share the board-game state. Do not route either mode through the English/Chemistry renderers or write Firestore leaderboards. Answers must follow the HK1 outline and official answer key.
- Keep PDFs as original source files; DOCX is generated from `window.TESTS` and includes the answer key. If changing questions, update data, PDF/DOCX, docs, and counts together.
- Content JSON is published by admin through GitHub API. GitHub token stays in the admin browser only; never hard-code or commit secrets.
- `firestore.rules` intentionally allows public reads of `leaderboards/{category}/entries/{uid}` but blocks `collectionGroup('entries')`; Users management must query known categories, not dump private user data.
- Bump `?v=YYYYMMDDx` on changed CSS/JS references in every affected HTML file. The site is cache-sensitive and GitHub Pages serves from the repo root.
- Files are UTF-8. Windows PowerShell 5.1 needs UTF-8 with BOM for scripts containing Vietnamese, or strings will be mangled. Use `[IO.File]::ReadAllText/WriteAllText` with `UTF8Encoding` for generated files.
- No `git`/`node`/`python` dependency in this environment. Deployment is a GitHub REST API tree/commit/ref update (see the existing push helper pattern), not `git push`. Upload new binary files explicitly; GitHub Pages build can take several minutes.
- Do not add a public admin link, extra admin emails, or client-side secrets. Do not change live URLs; query/hash extensions are fine.
