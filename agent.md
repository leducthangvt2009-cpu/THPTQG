# agent.md

Tài liệu bàn giao cho model AI/người tiếp nhận dự án **Ôn tập THPT (Cờ Tỷ Phú Edition)**.

- Cập nhật lần cuối: **2026-12-20**
- Ngôn ngữ giao diện: Tiếng Việt; nội dung đề Tiếng Anh dùng tiếng Anh.
- Trạng thái: website tĩnh, chạy trực tiếp trên GitHub Pages, không có bước build; bắt buộc đăng nhập/đăng ký trước khi vào 18 trang học tập công khai.

---

## 1. Project

**Tên dự án:** Ôn tập THPT — Cờ Tỷ Phú Edition.

**Mục đích:** website hỗ trợ học sinh lớp 12 ôn thi THPT môn **Tiếng Anh**, **Từ vựng**, **Hóa học**, **Lịch sử** và **Sinh học**, kết hợp lý thuyết, luyện đề tương tác, game ôn tập, lưu tiến trình, bảng xếp hạng và tài liệu PDF/DOCX.

**Thông tin vận hành:**

| Hạng mục | Giá trị |
|---|---|
| Repository | `leducthangvt2009-cpu/THPTQG` |
| Nhánh chính | `main` |
| Website live | `https://leducthangvt2009-cpu.github.io/THPTQG/` |
| Trang quản trị | `https://leducthangvt2009-cpu.github.io/THPTQG/admin.html` |
| Hosting | GitHub Pages, thư mục gốc repo, có `.nojekyll` |
| Công nghệ | HTML, CSS, JavaScript thuần; Firebase Auth + Firestore; GitHub REST API |
| Build tool | Không có. Không cần `npm`, `node`, bundler hay framework |
| Giao diện | Monopoly/Cờ Tỷ Phú: xanh bàn cờ, đỏ Monopoly, vàng kim, viền đen, bóng khối |

**Điểm nhấn:**

- Landing `index.html` dạng bàn cờ với 5 thẻ môn: Đề Tiếng Anh, Từ vựng & Idioms, Hóa học, Lịch sử 12, Sinh học 12.
- Nền tương tác "Bàn cờ sống": aurora, hạt sáng, token pixel; có nút bật/tắt, lưu lựa chọn trong `localStorage`, tự giảm tải trên mobile và tôn trọng `prefers-reduced-motion`.
- Tiếng Anh: 6 đề **Giữa HKI** (290 câu) gộp trong một mục duy nhất, thi thử/luyện tập, bảng xếp hạng riêng từng đề/chế độ, kèm PDF + DOCX; mỗi lượt làm mới/làm lại xáo câu trong từng khối và đáp án ABCD, lưu cách xáo vào tiến trình để resume đúng. Riêng câu điền/đục lỗ vào đoạn văn (`GAPQ` / `stem` rỗng) **không xáo câu** — giữ đúng thứ tự gốc; trong khối trộn câu điền và câu thường, câu điền giữ nguyên vị trí còn câu thường xáo trong các vị trí còn lại.
- Hóa học: lý thuyết Ester–Lipid, Carbohydrate; 16 đề nguồn tương tác (450 câu) + 1 **Đề trộn cuối HKI** dùng chung (`mixck`: mỗi lượt bốc 18 ABCD + 4 đúng/sai + 6 trả lời ngắn từ 5 đề cuối HKI, 45 phút, thang 4,5 + 4,0 + 1,5 = 10), tổng 17 thẻ đề; mỗi lượt làm mới/làm lại xáo câu trong từng phần và đáp án ABCD; 10 bộ tài liệu PDF/DOCX (280 câu); mô phỏng phản ứng.
- Từ vựng: tách 2 bộ **Từ vựng** và **Idioms**; mỗi bộ có flashcard, phát âm, cột phụ lục riêng và đánh dấu tiến trình; đã bỏ khung quiz "Thử thách phản xạ nhanh".
- Lịch sử: hai chế độ trong `lich-su.html` — **Hành trình Lịch sử 12** (`lich-su-game.html`) là game bàn cờ 24 ô từ 1945 đến nay theo **vòng lặp vô tận** (hết ô 24 quay về ô 1, mỗi vòng +300 điểm), mỗi lần dừng chân rút ngẫu nhiên câu hỏi không trùng theo túi xáo trộn của 3 kiểu thử thách (sắp xếp mốc, ghép cặp, đúng – sai), ô may mắn (3 lá khác nhau), sổ tay tra cứu, 3 trái tim và kỷ lục cục bộ; **Trắc nghiệm ABCD + Đúng/Sai** (`lich-su-trac-nghiem.html`) có **Thi thử** bốc ngẫu nhiên mỗi lượt 24 câu ABCD + 4 câu đúng/sai (45 phút, 0,25 điểm/câu ABCD + 0,25/ý = 10 điểm) và **Luyện tập** đủ 48 câu ABCD + 8 câu đúng/sai (0,125/đơn vị = 10 điểm), mỗi câu đúng/sai có 4 ý a–d kèm tư liệu/bảng; mỗi lượt xáo câu/đáp án ABCD và thứ tự câu đúng/sai, lưu tiến trình, đồng bộ Firestore, bảng xếp hạng riêng từng chế độ `ls:hk1:exam`/`ls:hk1:practice` và kỷ lục `ontap:ls-quiz-best`. Nội dung bám đề cương HK1 và đáp án chính thức.
- Sinh học 12: `sinh.html` là cổng 2 thẻ; `sinh-de-thi.html` gồm 3 đề nguồn 3 phần (18/17/18 ABCD + 4 đúng/sai × 4 ý + 6 trả lời ngắn, tổng 83 câu) và 1 **Đề trộn** dùng chung (`mix`: mỗi lượt bốc 18 ABCD + 4 đúng/sai + 6 trả lời ngắn từ cả 3 đề, 45 phút) theo thang điểm 4,5 + 4,0 + 1,5 = 10, luyện tập/thi thử, lưu tiến trình, đồng bộ Firestore và bảng xếp hạng riêng từng đề/chế độ (gồm `sinh:mix:exam|practice`); mỗi lượt làm mới/làm lại xáo câu trong từng phần và đáp án ABCD; `sinh-pdf.html` là kho PDF/DOCX.
- Quản trị: dashboard riêng, soạn nội dung động, đăng lên GitHub, Quản lí Users chỉ đọc từ dữ liệu công khai của bảng xếp hạng.

---

## 2. Context

### 2.1. Người dùng và phạm vi

- Học sinh THPT, chủ yếu lớp 12, tự ôn thi giữa học kì 1 và thi THPT.
- Giáo viên/quản trị viên dùng `admin.html` để cập nhật đề, từ vựng và xem thống kê người học.
- Website không có backend riêng; dữ liệu người dùng nằm ở Firebase (`nham-19561`). Cổng đăng nhập bắt buộc cần Firebase Auth hoạt động; khi Firebase lỗi/chưa cấu hình, trang đăng nhập khóa biểu mẫu, báo lỗi và cho **Thử lại** (không có lối tắt vào trang khi chưa đăng nhập).

### 2.2. Tiếng Anh — cấu trúc mới

Tiếng Anh được chuyển sang mô hình giống Hóa: **một cổng môn học + một trang luyện đề + một trang tài liệu**.

| Trang | Vai trò |
|---|---|
| `anh.html` | Landing tĩnh kiểu Hóa, 2 thẻ: **Đề thi tương tác** và **6 đề Giữa HKI – PDF + DOCX** |
| `anh-de-thi.html` | Trang luyện đề tương tác; toàn bộ 6 đề nằm trong mục **Giữa HKI** |
| `anh-bai-tap.html` | Tải/xem PDF gốc và DOCX của 6 đề |

**6 đề Tiếng Anh:**

| STT | ID trong `window.TESTS` | Tên hiển thị | Số câu | Thời lượng | File PDF/DOCX |
|---|---|---|---|---|---|
| Minh họa | `anh-midterm-hk1-2627` | Đề GK1 Lê Quý Đôn 26–27 (Mã đề 121) | 40 | 45 phút | `gk1-anh-12-minh-hoa-le-quy-don.*` |
| 01 | `anh-test-01` | Test 01 | 50 | 60 phút | `gk1-anh-12-de-01.*` |
| 02 | `anh-test-02` | Test 02 | 50 | 60 phút | `gk1-anh-12-de-02.*` |
| 03 | `anh-test-03` | Test 03 | 50 | 60 phút | `gk1-anh-12-de-03.*` |
| 04 | `anh-test-04` | Test 04 | 50 | 60 phút | `gk1-anh-12-de-04.*` |
| 05 | `anh-test-05` | Test 05 | 50 | 60 phút | `gk1-anh-12-de-05.*` |

Tổng: **290 câu**. Không còn giao diện luyện riêng từng phần; mỗi đề có 3 hành động: **Thi thử**, **Luyện tập**, **Tiếp tục** (nếu có tiến trình đang làm dở).

**Hành vi trang luyện đề:**

- Hero thống kê số đề, số câu, thang điểm 10 và khoảng thời lượng.
- Một tiêu đề duy nhất **Giữa HKI**, bên dưới là 6 `exam-card`.
- Chọn đề/chế độ cho bảng xếp hạng bằng `#enLbTest` và `#enLbMode`; đổi lựa chọn sẽ mount lại leaderboard.
- Hỗ trợ mở nhanh qua query string:
  - `anh-de-thi.html?test=anh-test-02&mode=exam`
  - `anh-de-thi.html?test=anh-midterm-hk1-2627&mode=practice`
  - `mode` không hợp lệ sẽ mặc định là `exam`.
- Hash nội bộ: `#lam-bai` (phòng thi) và `#ket-qua` (kết quả).
- Kết quả có điểm thang 10, số đúng/sai/bỏ trống, thời gian, thống kê từng phần, xem lại bài, làm lại câu sai, làm lại từ đầu và bảng xếp hạng của đề/chế độ tương ứng.
- **Xáo trộn mỗi lượt**: mỗi lần bắt đầu/làm lại, thứ tự câu được xáo trong từng khối (giữ nguyên đoạn văn/bối cảnh và `n` gốc của câu) và thứ tự đáp án ABCD được xáo. **Riêng câu đục lỗ/điền vào đoạn văn** (`GAPQ` hoặc `stem` rỗng: leaflet/announcement gap-fill, reading cloze, điền câu) **không bao giờ xáo câu** — luôn giữ thứ tự gốc để khớp số ô trống trong bài; khối chỉ có câu đục lỗ giữ nguyên thứ tự gốc, khối trộn (ví dụ sắp xếp + điền câu) giữ câu đục lỗ đúng vị trí gốc và chỉ xáo các câu không đục lỗ trong những vị trí còn lại. Đáp án ABCD của câu đục lỗ vẫn được xáo bình thường. Bài đang làm lưu `order`/`optOrders` trong tiến trình để resume/chấm/xem lại đúng (bài đã lưu từ trước giữ nguyên `order` cũ); tiến trình cũ thiếu các trường này mở theo thứ tự gốc. Lần xáo gần nhất theo đề lưu cục bộ ở `ontap:shuffle:en:<testId>`.

**Thi thử và luyện tập:**

- **Thi thử:** bấm giờ, đánh dấu câu `⚑`, xác nhận trước khi nộp, không lộ đáp án trong lúc làm.
- **Luyện tập:** chấm ngay sau mỗi câu, hiện đáp án đúng và lời giải; hỗ trợ điều hướng bằng phím mũi tên và Enter/Space.
- Tiến trình được lưu tự động vào `localStorage`, đồng bộ Firestore khi đăng nhập Firebase; lịch sử lưu tối đa 60 lượt gần nhất. Payload tiến trình Tiếng Anh giữ `v: 1` kèm `order`/`optOrders` tùy chọn; bài cũ không có hai trường này vẫn đọc được theo thứ tự gốc.
- Bảng xếp hạng chỉ ghi nhận khi làm **đủ toàn bộ đề**; điểm cao nhất theo tài khoản được giữ.

**Tài liệu PDF/DOCX:**

- PDF trong `bai-tap/anh/` là bản gốc, giữ nguyên nội dung và định dạng.
- DOCX được tạo lại từ đúng dữ liệu `window.TESTS` (do không có DOCX gốc), có thể chỉnh sửa và có **ĐÁP ÁN THAM KHẢO** ở cuối.
- Trang `anh-bai-tap.html` có 6 thẻ, mỗi thẻ gồm: Làm đề, Xem PDF, Tải DOCX.
- Nếu sửa nội dung đề, phải cập nhật đồng thời `js/data-anh.js`, PDF gốc (nếu có) và DOCX để tránh lệch nội dung.

### 2.3. Hóa học — hiện trạng

| Trang | Vai trò |
|---|---|
| `hoa.html` | Landing môn Hóa; 2 thẻ: Đề thi tương tác + Bài tập PDF/DOCX; link lý thuyết |
| `hoa-de-thi.html` | 16 đề nguồn + 1 Đề trộn cuối HKI (`mixck`), tổng 17 thẻ; thi thử/luyện tập, bảng xếp hạng |
| `hoa-bai-tap.html` | 10 bộ tài liệu PDF/DOCX, 280 câu |
| `carbohydrate.html` | Lý thuyết Carbohydrate, mô phỏng, hình minh họa |
| `ester-lipid.html` | Lý thuyết Ester – Lipid, mô phỏng phản ứng |

- Dữ liệu đề Hóa nằm trong `js/exams-hoa/de8.js` … `de19.js` (trừ de13) và `setup.js`; logic trong `js/hoa-exam.js`; giao diện trong `css/hoa-exam.css`.
- Mỗi lượt bắt đầu/làm lại xáo thứ tự câu trong từng phần (ABCD, đúng/sai, trả lời ngắn) và đáp án ABCD; `state.shuffle` (`v: 1`, gồm `order` và `opt`) được lưu trong payload tiến trình `hoaExam:v1:progress:<id>:<mode>` để resume/chấm đúng, tiến trình cũ thiếu `shuffle` khôi phục theo thứ tự gốc. Lần xáo gần nhất lưu cục bộ ở `hoaExam:v1:lastshuffle:<id>`.
- **Đề trộn cuối HKI** (`mixck`, `section: 'ck'`, `mixed: true`, 45 phút, 1 thẻ dùng chung đặt đầu lưới đề cuối HKI, thẻ `.exam-card.mixed` nổi bật): mỗi lượt bốc từ kho 5 đề cuối HKI `de20`–`de24` (92 ABCD + 20 đúng/sai + 30 trả lời ngắn) đúng 18 ABCD + 4 đúng/sai + 6 trả lời ngắn, xáo thứ tự trong tập đã bốc và xáo đáp án ABCD; thang 4,5 + 4,0 + 1,5 = 10. `state.shuffle` cho đề trộn là `{ v: 2, mix: true, draw: { mcq:[18], tf:[4], short:[6] }, opt: { <poolMcqIdx>: perm } }`; tiến trình cũ thiếu `shuffle` mở theo lựa chọn gốc (18/4/6 đầu pool, đáp án gốc). Bảng xếp hạng riêng `hoa:mixck:thi` / `hoa:mixck:luyen`; lần xáo gần nhất ở `hoaExam:v1:lastshuffle:mixck`. Hero/thống kê nguồn giữ 16 đề nguồn / 450 câu và hiển thị thêm +1 đề trộn; admin `staticHoaCount()` loại `m.__dynamic` và `m.mixed` nên vẫn đếm 16 đề tĩnh.
- Không thay đổi cấu trúc đề Hóa khi làm việc với Tiếng Anh, trừ khi có yêu cầu riêng.

### 2.4. Từ vựng & Idioms

- `tu-vung.html` là cổng chọn 2 bộ; `tu-vung-hoc.html?type=vocab|idiom` là trang học. CSS dùng chung `css/vocab.css`.
- Dữ liệu tĩnh: `js/vocab-data.js` gồm 302 Idioms (`window.VOCAB_IDIOMS`, chia p1–p6) + 20 mục từ vựng đề thi (`window.VOCAB_EXTRAS`, topic `test`) + metadata 11 chủ đề (`window.VOCAB_FORUM_META`). `js/vocab-forum-data.js` chứa 2.200 mục của 11 chủ đề nhập từ `sources/forumflash-*.csv` (mã 10001–12200, nhãn giữ nguyên tiếng Anh theo cột `Topic`), chỉ nạp ở trang học. Logic ở `js/vocab.js`.
- Mỗi mục có trường `type` (`vocab` hoặc `idiom`); mục admin tạo có mã từ **1000** trở lên và lưu trong `content/vocab.json`. Mục ForumFlash có thêm trường `pattern` (cấu trúc ngữ pháp), hiển thị ở mặt sau flashcard và danh sách tra cứu.
- Trang học có cột phụ lục bên trái (mỗi bộ chỉ hiện phụ lục của bộ đó; bộ Từ vựng có 12 phụ lục), flashcard, phát âm, xáo trộn, đã thuộc/chưa thuộc kèm lặp lại ngắt quãng, danh sách tra cứu + tìm kiếm. Không còn quiz.

### 2.5. Lịch sử 12 — hai chế độ ôn tập

| Thành phần | Vai trò |
|---|---|
| `lich-su.html` | Landing 2 thẻ: **Hành trình 24 ô** → game, **Trắc nghiệm ABCD** → quiz |
| `lich-su-game.html` | Trang game: hero tím, bảng điểm/nhật ký, bàn cờ 24 ô vòng lặp vô tận, sổ tay, trợ giúp, kết quả và chơi lại |
| `lich-su-trac-nghiem.html` | Trang trắc nghiệm: giới thiệu, làm bài, đồng hồ/danh sách câu, kết quả và xem lại |
| `js/lich-su-data.js` | Nội dung game: 24 ô, 4 thời kỳ, 10 thử thách sắp xếp, 9 thử thách ghép cặp, 28 câu đúng/sai, 6 lá may mắn, 8 mục sổ tay; `meta.loop = true`, `meta.lapBonus = 300`; ô 0 (`start`) có `challenge: 'timeline'`, ô 23 (`finish`) có `challenge: 'tf'` |
| `js/lich-su.js` | Xúc xắc, di chuyển vòng lặp `(from + n) % 24` + thưởng mỗi vòng, túi rút câu không lặp theo từng kiểu (`pickItem`), 3 luồng thử thách, điểm/chuỗi/3 trái tim, buff, kết quả, lưu kỷ lục, sổ tay |
| `js/lich-su-quiz-data.js` | `window.LS_QUIZ`: 48 câu ABCD + 8 câu đúng/sai (4 ý a–d, tư liệu/bảng), 5 chủ đề, đáp án + giải thích + nguồn |
| `js/lich-su-quiz.js` | Bốc ngẫu nhiên 24 ABCD + 4 đúng/sai cho Thi thử (palette 28 câu), giữ đủ 48 + 8 cho Luyện tập (palette 56 câu), xáo câu/đáp án ABCD, chọn A–D/Đúng–Sai, đồng hồ 45 phút tự nộp, chấm từng ý, thống kê, lọc xem lại, lưu tiến trình `v: 2`, đồng bộ cloud + bảng xếp hạng, kỷ lục |
| `css/lich-su.css` | Bàn cờ 7×7 kiểu Monopoly, hub trung tâm, dialog, layout tablet/mobile, reduced motion; landing + nút chuyển chế độ |
| `css/lich-su-quiz.css` | Giao diện trắc nghiệm: thẻ câu, đáp án, đồng hồ, palette, kết quả, review, responsive |

- Nguồn nội dung: **Đề cương ôn tập HK1 môn Lịch sử – Khối 12, năm học 2026–2027** (THPT Chuyên Lê Quý Đôn) và bảng đáp án chính thức. Mọi câu hỏi phải khớp đáp án; sự kiện ngoài đề cương chỉ dùng kiến thức SGK chuẩn.
- Game đi theo trình tự thời gian 1945 → nay trên **vòng lặp vô tận** 24 ô (`meta.loop = true`, không còn `finishIndex`): mỗi bước `target = raw % 24`; khi `raw >= 24 * (laps + 1)` thì tăng `state.laps`, `state.lap` (bắt đầu `lap = 1`) và cộng **+300 điểm** (`meta.lapBonus`). Không có ô kết thúc — hành trình chỉ dừng khi hết 3 trái tim (`finishGame()`), kết quả hiển thị số vòng hoàn thành và lưu `laps` vào kỷ lục. Mỗi ô có `kind`: `start`, `finish`, `timeline`, `match`, `tf`, `lucky`; `challengeKindFor(tile)` ưu tiên `tile.challenge` nếu có, nên ô 0 Khởi hành rút `timeline` còn ô 23 Việt Nam hôm nay rút `tf`. Câu hỏi rút bằng túi xáo trộn theo từng kiểu (`state.used[kind]`, `state.lastPick[kind]`, `pickItem(kind)`): không câu nào lặp lại cho tới khi dùng hết kho của kiểu đó (10 timeline, 9 match, 28 tf, 6 lucky); khi xáo túi mới, câu vừa rút cuối cùng không được lên đầu ngay; ô may mắn gọi `pickItem('lucky')` 3 lần để chắc chắn 3 lá khác nhau. Điểm: sắp xếp đúng **+130**, ghép cặp **+30/cặp** và **+40** nếu không sai lần nào, đúng/sai **+110**, mỗi vòng hoàn thành **+300**; chuỗi đúng cộng tối đa **+75**; ô may mắn cho điểm, ×2, lá chắn hoặc hồi tim. Xếp hạng theo mốc điểm 1500/2400/3200. Kỷ lục `ontap:ls-best`, âm thanh `ontap:ls-sound`.
- Quiz theo hai chế độ: **Thi thử** mỗi lượt bốc ngẫu nhiên **24 câu ABCD (từ 48 gốc) + 4 câu đúng/sai (từ 8 gốc)** = 28 câu, 45 phút và tự nộp khi hết giờ, mỗi câu/ý đúng **0,25 điểm** (24 câu ABCD + 4 × 4 ý = 40 đơn vị → tối đa 10 điểm; điểm một phần cho câu đúng/sai, câu bỏ trống không điểm nhưng thống kê riêng); **Luyện tập** giữ đủ **48 câu ABCD + 8 câu đúng/sai** = 56 câu, mỗi câu/ý đúng **0,125 điểm** (48 + 32 = 80 đơn vị → tối đa 10 điểm). Mỗi lượt bắt đầu/làm lại xáo thứ tự câu ABCD được chọn kèm đáp án A–D và xáo thứ tự câu đúng/sai được chọn (giữ nguyên 4 ý a–d trong từng câu, không sửa `answer` gốc trong data); map xáo lưu trong payload tiến trình dưới dạng `qorder` (28 phần tử ở Thi thử: 24 ABCD + 4 đúng/sai; 56 phần tử ở Luyện tập: 48 ABCD + 8 đúng/sai) và `orders` (mảng 56 hoán vị đáp án theo 56 câu gốc), bài cũ `v: 2` thiếu các trường này khôi phục theo thứ tự gốc, còn bản `v: 1` 40 câu cũ bị loại bỏ. `ontap:ls-quiz-best` lưu `v: 2` theo chế độ với `total` phải là 28 (Thi thử) hoặc 56 (Luyện tập): tiến trình Thi thử cũ 56 câu và kỷ lục Thi thử cũ `total: 56` bị loại, còn Luyện tập 56 câu cũ vẫn hợp lệ. Lần xáo gần nhất lưu cục bộ ở `ontap:ls-quiz-last-shuffle`.
- Game chỉ lưu cục bộ (`ontap:ls-best`) và không ghi Firestore. Quiz lưu tiến trình đang làm theo chế độ (`ontap:ls-quiz-progress:{exam|practice}`, payload `v: 2` có `qorder`/`orders` tùy chọn; `qorder` dài 28 ở Thi thử, 56 ở Luyện tập), đồng bộ Firestore khi đăng nhập, gửi điểm và gắn bảng xếp hạng theo category `ls:hk1:exam` / `ls:hk1:practice`; vẫn chơi được khi không đăng nhập. Kỷ lục thiết bị `ontap:ls-quiz-best` lưu theo chế độ (`exam` `total: 28`, `practice` `total: 56`).
- Debug game: mở `lich-su-game.html?debug=1` để dùng `window.__lsDebug` (`open(kind)`, `lucky()`, `finish()`, `restart()`, `draw(kind)`, `active()`, `state()`).
- Không dùng renderer Tiếng Anh/Hóa cho hai trang này; quiz có logic và CSS riêng, không dùng chung trạng thái bàn cờ.

### 2.5.1. Sinh học 12 — luyện tập & thi thử 3 phần

| Thành phần | Vai trò |
|---|---|
| `sinh.html` | Landing 2 thẻ: luyện tập/thi thử → `sinh-de-thi.html`, kho PDF → `sinh-pdf.html` |
| `sinh-de-thi.html` | Quiz 3 phần tương tác cho 3 đề nguồn + 1 **Đề trộn** dùng chung (`mix`, thẻ vàng toàn chiều rộng đầu danh sách) |
| `sinh-pdf.html` | Kho PDF/DOCX của 2 đề đã có bản PDF |
| `js/sinh-quiz-data.js` | `window.SINH_QUIZ`: đề `mh` (mã 101, 18 ABCD + 4 đúng/sai + 6 trả lời ngắn, 45 phút), `de2` (mã 111, 17 + 4 + 6, 50 phút; bỏ Câu 12 gốc vì dữ kiện/đáp án không khớp) và `mh2` (mã 111, 18 + 4 + 6, 45 phút); không chứa đề trộn trong data |
| `js/sinh-quiz.js` | `MIXED_EXAM`/`allExams()`, bốc ngẫu nhiên 18/4/6 cho `mix`, logic 3 phần, xáo trộn câu/đáp án, chấm điểm, lưu/đồng bộ tiến trình, bảng xếp hạng, kỷ lục |
| `css/sinh-quiz.css` | Giao diện quiz, palette, kết quả, xem lại, responsive |
| `img/sinh/1/`, `img/sinh/2/`, `img/sinh/3/` | Hình, bảng, danh sách của câu hỏi (đề 2: câu 6 dùng `image1.png` và hình chép `image5.jpg`…; đề `mh2`: `img/sinh/3/image1.png`–`image4.png`) |
| `bai-tap/sinh/` | 2 bộ PDF + DOCX gốc của đề minh họa HKI và đề cuối HKI – Đề 2; đề `mh2` làm trực tiếp trên trang, chưa có file gốc trong repo |

- Thang điểm: Phần I **4,5 điểm** (chia đều cho số câu ABCD của đề), Phần II **4,0 điểm** (mỗi câu 1,0 điểm theo số ý đúng: 0 ý → 0; 1 ý → 0,1; 2 ý → 0,25; 3 ý → 0,5; 4 ý → 1,0), Phần III **1,5 điểm** (0,25/câu trả lời ngắn); tổng 10.
- **Luyện tập** hiện đáp án/lời giải ngay sau mỗi câu (MCQ, từng ý đúng/sai, kiểm tra trả lời ngắn); **Thi thử** đếm ngược, tự nộp khi hết giờ và ẩn đáp án. Trả lời ngắn được chuẩn hóa khoảng trắng, dấu phẩy/chấm, dấu gạch và chấp nhận các đáp án trong `accept`.
- **Đề trộn** (`MIXED_EXAM = { id: 'mix', name: 'Bốc ngẫu nhiên từ 3 đề HKI', short: 'Đề trộn', minutes: 45, mixed: true }`, `allExams()` = `mix` + 3 đề gốc, `window.SINH_QUIZ.exams` vẫn chỉ có 3 đề): mỗi lượt bốc ngẫu nhiên 18 ABCD + 4 đúng/sai + 6 trả lời ngắn từ kho gộp cả 3 đề (53 ABCD + 12 đúng/sai + 18 trả lời ngắn), 45 phút, thang 4,5 + 4,0 + 1,5 = 10. `state.shuffle` của đề trộn là `{ v: 2, mix: true, draw: { mcq:[18], tf:[4], short:[6] }, opt: { <poolMcqIdx>: perm } }`; tiến trình cũ thiếu `shuffle` mở theo lựa chọn gốc (18/4/6 đầu pool, đáp án gốc). `resolveShuffle` chỉ ghi helper khi tạo lượt mới/làm lại; các đề nguồn vẫn dùng `shuffle` phẳng `v: 1` (`order` + `opt`). Intro hiển thị 4 thẻ (Đề trộn đầu tiên, vàng, full-width, `.sq-exam-card.is-mixed`), facts `3+1`/`83`/`45–50`/`10`, bảng xếp hạng mặc định `sinh:mix:exam`.
- Mỗi lượt bắt đầu/làm lại xáo thứ tự câu trong từng phần (ABCD, đúng/sai, trả lời ngắn) và đáp án ABCD; giữ nguyên 4 ý a–d của câu đúng/sai và nội dung câu trả lời ngắn. Với đề nguồn, `state.shuffle` (`v: 1`, gồm `order.mcq`/`order.tf`/`order.short` và `opt` theo từng câu MCQ) lưu trong payload tiến trình `v: 2` để resume/chấm/xem lại đúng; với đề trộn, `shuffle` là `v: 2` `{ mix: true, draw, opt }` như trên; tiến trình cũ thiếu `shuffle` (kể cả đề trộn) khôi phục theo lựa chọn/thứ tự gốc. Lần xáo gần nhất mỗi đề lưu cục bộ ở `ontap:sinh-quiz-last-shuffle:<examId>` (đề trộn: `ontap:sinh-quiz-last-shuffle:mix`).
- Tiến trình: `ontap:sinh-quiz-progress:{mh|de2|mh2|mix}:{exam|practice}` (`v: 2`), đồng bộ Firestore qua `OntapCloud`; bảng xếp hạng `sinh:{mh|de2|mh2|mix}:{exam|practice}`; kỷ lục thiết bị `ontap:sinh-quiz-best`; kết quả có điểm từng phần, thống kê chủ đề, lọc xem lại và làm lại.
- Không dùng renderer Tiếng Anh/Hóa/Lịch sử; không đổi id `mh`/`de2`/`mh2` và giữ ổn định `img/sinh/2/image1.png`, `img/sinh/2/image5.jpg`.

### 2.6. Xác thực, cổng đăng nhập bắt buộc, tiến trình và bảng xếp hạng

- Cấu hình Firebase Web App: `js/firebase-config.js` (project `nham-19561`).
- Logic xác thực, đồng bộ, leaderboard: `js/cloud.js`.
- **Cổng đăng nhập bắt buộc:** cả 18 trang công khai đều có `#auth-boot` (ngay sau `<body>`), script `<head>` sớm thêm `html.auth-verified` khi `sessionStorage['ontap:auth:verified'] === '1'` (đặt trước `css/auth-gate.css` để ẩn lớp kiểm tra trước khi vẽ), `css/auth-gate.css` (trước `</head>`) và `js/auth-gate.js` (ngay sau `js/cloud.js`). `sinh-pdf.html` được bổ sung thêm `js/firebase-config.js`, `js/cloud.js`, `js/app.js` trước `js/background.js`. `js/auth-gate.js` chỉ hiện lớp phủ/khóa cuộn (`html.auth-pending`)/đặt `inert` lần đầu vào web trong tab; ở các trang sau trong cùng tab đã xác minh, cổng bỏ qua lớp phủ/khóa/inert nhưng vẫn kiểm tra Firebase ngầm (`onAuthChange`, `ready`, `pageshow`, `visibilitychange`). Khi trang được mở cho người dùng Firebase hợp lệ, cổng gỡ lớp phủ/`inert`/khóa cuộn, ghi cờ `ontap:auth:verified = '1'` và thêm `html.auth-verified`; nếu thiếu `js/cloud.js`, `blockWithError` xóa lớp `auth-verified` và buộc hiện lớp lỗi. Chưa đăng nhập/hết phiên/đăng xuất → xóa cờ và `location.replace('dang-nhap.html?next=' + encodeURIComponent(pathname + search + hash))`. Trên lần vào đầu, `MutationObserver` giữ `inert` cả với node chèn muộn như `#bg-toggle`; sau 12 giây chưa xác thực hiện nút **Thử lại** (chỉ lần vào đầu).
- **Trang đăng nhập/đăng ký:** `dang-nhap.html` + `js/auth-page.js` + `css/auth-gate.css` (không nạp `auth-gate.js`/`app.js`). Chờ `cloud.ready`; nếu `cloud.status().mode !== 'firebase'` hoặc có `sdkError` thì báo lỗi, khóa biểu mẫu, hiện **Thử lại**; nếu đã đăng nhập thì chuyển ngay tới `next`. Hỗ trợ đăng nhập email/mật khẩu, đăng ký (biệt danh 2–28 ký tự, email hợp lệ, mật khẩu ≥ 6), Google popup, quên mật khẩu; sau 12 giây chờ hiện trợ giúp chậm + **Thử lại**. `redirectNext()` ghi `sessionStorage['ontap:auth:verified'] = '1'` trước khi chuyển trang để trang đích vào thẳng không hiện lại lớp kiểm tra; cờ bị xóa khi `fatal`, khi khởi động thấy chưa đăng nhập, hoặc `onAuthChange` báo không có người dùng lúc không bận. `onAuthChange` chỉ tự chuyển trang khi `pageReady && !busy` (tránh điều hướng sớm lúc `signUp` đang ghi `displayName`/`users/{uid}`); các thao tác đăng nhập/đăng ký/Google chuyển trang sau khi `await` hoàn tất. Tham số `next` chỉ nhận đường dẫn tuyệt đối nội bộ cùng miền (chặn `//...`, scheme, dấu `\`/ký tự điều khiển, vòng lặp `dang-nhap.html`); không hợp lệ thì quay về `index.html`.
- `admin.html` giữ nguyên cổng quản trị Google riêng, không bị chèn cổng đăng nhập người dùng và không có link công khai.
- Khi Firebase chưa cấu hình hoặc lỗi mạng, `js/cloud.js` vẫn có fallback cục bộ cho tiến trình/BXH, nhưng cổng bắt buộc không cho phép vào trang nếu chưa xác thực được qua Firebase.
- Firestore:
  - `users/{userId}/**`: chỉ chủ tài khoản đọc/ghi.
  - `leaderboards/{category}/entries/{userId}`: đọc công khai; chỉ chủ tài khoản được tạo/sửa/xóa entry của mình và `uid` phải khớp.
  - Category leaderboard được tạo từ ID đề + chế độ, ví dụ `anh-test-02::exam`, `hoa-de10::practice`.
- Không đọc `collectionGroup('entries')`; Quản lí Users lấy dữ liệu theo từng category đã biết.

### 2.7. Nội dung động và quản trị

- Trang người dùng tải `content/english.json`, `content/hoa.json`, `content/vocab.json` qua `js/content.js`; ưu tiên GitHub Raw, fallback bản local và cache `localStorage`.
- Dữ liệu tĩnh (`js/data-anh.js`, `js/exams-hoa/*`) không bị ghi đè; nội dung động được hợp nhất khi tải.
- `js/admin.js` là dashboard quản trị; `css/admin.css` là giao diện.
- Token GitHub fine-grained chỉ lưu trong trình duyệt admin, không nằm trong mã nguồn.
- Khi bấm **Đăng lên website**, admin tạo commit mới trên `main` qua GitHub REST API; GitHub Pages cần 1–2 phút để cập nhật.

### 2.8. Ràng buộc môi trường hiện tại

- Không có `node`, `npm`, `git`, `python` ổn định trong môi trường phát triển; thao tác repo dùng PowerShell + GitHub REST API.
- Có thể kiểm thử local bằng một HTTP server tĩnh (ví dụ Live Server của VS Code) tại thư mục gốc; cần MIME đúng cho `.pdf` và `.docx`.
- Word trên máy có thể ở trạng thái "Unlicensed Product"; DOCX được tạo trực tiếp bằng OOXML để không phụ thuộc Word COM.
- Nội dung tiếng Việt phải lưu **UTF-8**, không dùng encoding mặc định của Windows PowerShell 5.1 khi ghi file.

---

## 3. About us

**Ôn tập THPT** là dự án website học tập phi thương mại, được xây dựng và vận hành bởi **leducthangvt2009-cpu** nhằm giúp học sinh lớp 12 ôn tập Tiếng Anh, Từ vựng, Hóa học, Lịch sử và Sinh học thuận tiện hơn.

- Định hướng: nội dung bám sát cấu trúc THPT, dễ dùng trên điện thoại, miễn phí và không cần cài đặt.
- Email chỉ dùng để đăng nhập/khôi phục mật khẩu qua Firebase Auth và không hiển thị trên bảng xếp hạng hay tab Quản lí Users; tên hiển thị công khai là nickname do người dùng đặt.
- Không có quảng cáo, không bán dữ liệu, không có mục đích thương mại.
- Kênh liên hệ/kỹ thuật: GitHub repository `leducthangvt2009-cpu/THPTQG`.
- Quản trị viên duy nhất: **leducthangvt2009@gmail.com** (chỉ dùng cho đăng nhập Google vào trang quản trị; không hiển thị công khai trong giao diện người học).

---

## 4. Rules

### 4.1. Quy tắc bắt buộc

1. **Không phá vỡ chức năng hiện có:** Firebase Auth, Firestore, tiến trình, lịch sử, bảng xếp hạng, nền tương tác, responsive mobile và giao diện Monopoly.
2. **Tiếng Anh chỉ có một mục "Giữa HKI":** không thêm lại tab/ danh sách luyện từng phần; không tách đề khỏi mục này.
3. **Giữ 3 trang Tiếng Anh:** `anh.html` (cổng), `anh-de-thi.html` (luyện đề), `anh-bai-tap.html` (PDF/DOCX). Không gộp lại thành một trang duy nhất nếu không có yêu cầu mới.
4. **Admin chỉ dùng Google `leducthangvt2009@gmail.com`:** tài khoản email/mật khẩu trùng email này phải bị chặn. Không mở quyền admin cho email khác.
5. **Quản lí Users chỉ đọc dữ liệu công khai:** chỉ dùng entry bảng xếp hạng; không hiển thị email, mật khẩu, tiến trình riêng tư hoặc dữ liệu `users/{uid}`. Không thêm chức năng khóa/xóa tài khoản. Danh mục bảng xếp hạng admin phải gồm cả `ls:hk1:exam|practice`, `hoa:mixck:thi|luyen`, `sinh:mix:exam|practice` và đếm tĩnh Hóa giữ 16 đề (bỏ `mixed`/`__dynamic`).
6. **Không đưa bí mật vào repo:** GitHub token, mật khẩu, khóa riêng tư chỉ lưu trong trình duyệt/local; không hard-code vào HTML/JS.
7. **Không sửa dữ liệu tĩnh khi chưa cần:** `js/data-anh.js` và `js/exams-hoa/*` là nguồn gốc. Nếu sửa đề, phải kiểm tra lại số câu, đáp án, tiến trình và tài liệu PDF/DOCX liên quan.
8. **Giữ nguyên tên file PDF/DOCX:** `gk1-anh-12-minh-hoa-le-quy-don.*`, `gk1-anh-12-de-01.*` … `gk1-anh-12-de-05.*`.
9. **DOCX phải có đáp án tham khảo ở cuối** và mở được bằng Word; PDF phải là bản gốc, không chèn lại nội dung từ DOCX.
10. **Tăng version cache khi sửa CSS/JS:** đổi `?v=...` trong các file HTML liên quan để tránh trình duyệt dùng bản cũ.
11. **Giữ UTF-8:** mọi file `.html`, `.js`, `.css`, `.json`, `.md` phải đọc/ghi bằng UTF-8; không dùng mặc định ANSI của PowerShell.
12. **Không thêm framework/build step** nếu không thực sự cần; website phải tiếp tục chạy được bằng cách mở file tĩnh hoặc GitHub Pages.
13. **Kiểm tra mobile:** breakpoint chung `max-width: 959px`; không để tràn ngang; thanh làm bài mobile chỉ hiện lại khi ở đầu trang.
14. **Không đổi URL live** của các trang hiện có; có thể thêm query/hash nhưng phải giữ đường dẫn cũ hoạt động.
15. **Tôn trọng dữ liệu người dùng:** không xóa tiến trình/lịch sử/điểm của người khác; thao tác xóa chỉ dành cho chủ tài khoản hoặc admin đúng phạm vi đã định.
16. **Giữ Lịch sử thành hai chế độ:** `lich-su.html` là landing 2 thẻ; game `lich-su-game.html` giữ bàn cờ 24 ô dạng **vòng lặp vô tận** (đi qua ô 24 quay về ô 1, mỗi vòng +300 điểm, không có ô kết thúc; chỉ dừng khi hết 3 trái tim), 3 kiểu thử thách rút ngẫu nhiên không trùng theo túi xáo trộn từng kiểu (`timeline`/`match`/`tf`/`lucky`), ô Khởi hành và ô Việt Nam hôm nay cũng là thử thách, và sổ tay; quiz `lich-su-trac-nghiem.html` là trang riêng (Thi thử bốc ngẫu nhiên mỗi lượt 24 ABCD + 4 đúng/sai, 45 phút, 0,25 điểm/đơn vị; Luyện tập giữ đủ 48 ABCD + 8 đúng/sai, 0,125 điểm/đơn vị; mỗi câu đúng/sai 4 ý kèm tư liệu/bảng), không chia sẻ trạng thái bàn cờ. Mọi câu hỏi phải khớp đề cương HK1 và bảng đáp án chính thức; không route Lịch sử qua renderer Tiếng Anh/Hóa/Sinh. Game chỉ lưu cục bộ (`ontap:ls-best`), không ghi Firestore; quiz lưu tiến trình/kỷ lục cục bộ (`ontap:ls-quiz-progress:{exam|practice}`, `ontap:ls-quiz-best`) và đồng bộ Firestore + bảng xếp hạng riêng từng chế độ (`ls:hk1:exam`, `ls:hk1:practice`). Mỗi lượt quiz mới phải xáo thứ tự các câu ABCD được chọn kèm đáp án A–D và thứ tự các câu đúng/sai được chọn (giữ nguyên 4 ý a–d), lưu `qorder` (28 phần tử ở Thi thử: 24 ABCD + 4 đúng/sai; 56 phần tử ở Luyện tập: 48 ABCD + 8 đúng/sai) và `orders` (56 hoán vị đáp án) trong payload `v: 2`, tiến trình cũ thiếu các trường này khôi phục theo thứ tự gốc; tiến trình Thi thử cũ 56 câu và kỷ lục Thi thử cũ `total: 56` bị loại, còn Luyện tập `total: 56` vẫn hợp lệ.
17. **Xáo trộn theo từng lượt làm (Tiếng Anh, Hóa học, Lịch sử quiz, Sinh học):** mỗi lần bắt đầu/làm lại phải xáo thứ tự câu trong từng khối/phần hiện có và xáo đáp án ABCD; **riêng Tiếng Anh không xáo câu đục lỗ/điền vào đoạn văn** (`GAPQ`/`stem` rỗng) — giữ thứ tự gốc, khối trộn chỉ xáo các câu không đục lỗ trong các vị trí còn lại; lưu map xáo trong tiến trình để resume/chấm/xem lại đúng, tiến trình cũ thiếu map mở theo thứ tự gốc. Không xáo thứ tự đoạn văn, 4 ý đúng/sai, nội dung câu trả lời ngắn, không đảo phần và không sửa đáp án gốc trong data. Helper lưu lần xáo gần nhất chỉ để cục bộ: `ontap:shuffle:en:<testId>`, `hoaExam:v1:lastshuffle:<id>` (đề trộn `hoaExam:v1:lastshuffle:mixck`), `ontap:ls-quiz-last-shuffle`, `ontap:sinh-quiz-last-shuffle:<examId>` (đề trộn `ontap:sinh-quiz-last-shuffle:mix`). Đề trộn Hóa `mixck` lưu `shuffle` `v: 2` `{ mix: true, draw: { mcq[18], tf[4], short[6] }, opt }`, đề trộn Sinh `mix` lưu `shuffle` `v: 2` `{ mix: true, draw, opt }`; tiến trình cũ thiếu `shuffle` mở theo lựa chọn gốc đầu 18/4/6 và đáp án gốc. Mỗi lượt làm mới/làm lại phải bốc lại tập câu khác tập gốc, khác lượt trước và xáo đáp án khác gốc/lượt trước.
18. **Giữ Sinh học tách riêng:** `sinh.html` là landing 2 thẻ; `sinh-de-thi.html` là quiz 3 phần với 3 đề nguồn `mh` (18 + 4 + 6, 45 phút), `de2` (17 + 4 + 6, 50 phút, bỏ Câu 12 gốc), `mh2` (18 + 4 + 6, 45 phút) và 1 **Đề trộn** dùng chung `mix` (mỗi lượt bốc ngẫu nhiên 18 + 4 + 6 từ kho 53 + 12 + 18 của cả 3 đề, 45 phút, thẻ vàng full-width đầu danh sách); thang điểm 4,5 + 4,0 + 1,5 = 10; không đổi id đề nguồn, không thêm đề trộn vào `SINH_QUIZ.exams`, giữ `img/sinh/2/image1.png` và `img/sinh/2/image5.jpg`, lưu tiến trình `ontap:sinh-quiz-progress:{mh|de2|mh2|mix}:{exam|practice}` (`v: 2`), bảng xếp hạng `sinh:{mh|de2|mh2|mix}:{exam|practice}` và kỷ lục `ontap:sinh-quiz-best`; `shuffle` đề nguồn là `v: 1` `{ order, opt }`, đề trộn là `v: 2` `{ mix: true, draw, opt }`, tiến trình cũ thiếu `shuffle` khôi phục theo thứ tự/lựa chọn gốc.
19. **Cổng đăng nhập bắt buộc trên mọi trang công khai:** không gỡ hoặc làm yếu `#auth-boot`, script `<head>` sớm `html.auth-verified`, `css/auth-gate.css`, `js/auth-gate.js`, `dang-nhap.html`, `js/auth-page.js`; mọi trang công khai mới phải có overlay ngay sau `<body>`, script sớm + CSS trước `</head>`, script cổng ngay sau `js/cloud.js` (và nạp `firebase-config.js`/`cloud.js`/`app.js` như `sinh-pdf.html`). Lớp phủ chỉ hiện ở lần đầu vào web trong mỗi tab: `sessionStorage['ontap:auth:verified']` (không dùng localStorage) đánh dấu tab đã xác minh; các trang sau trong cùng tab ẩn lớp phủ/không khóa cuộn/không `inert` nhưng vẫn kiểm tra Firebase ngầm. Chưa đăng nhập/hết phiên/đăng xuất/fatal phải xóa cờ và chuyển tới `dang-nhap.html?next=<đường dẫn hiện tại đã encode>`; `next` chỉ nhận đường dẫn nội bộ cùng miền (chặn `//`, scheme, `\`, ký tự điều khiển, vòng lặp trang đăng nhập), sai thì về `index.html`. Ở lần vào đầu, cổng giữ `inert` cho mọi phần tử body khác (kể cả nút chèn muộn như `#bg-toggle`) và khóa cuộn trang tới khi Firebase Auth xác nhận; thiếu `js/cloud.js` thì `blockWithError` xóa `html.auth-verified` và buộc hiện lớp lỗi. `dang-nhap.html` không nạp `auth-gate.js`/`app.js`; `admin.html` giữ cổng quản trị Google riêng, không bị chèn cổng người dùng và không có link công khai. Không chuyển trang từ `onAuthChange` khi biểu mẫu đang bận xử lý đăng nhập/đăng ký.

### 4.2. Quy ước khi sửa Tiếng Anh

- File dữ liệu: `js/data-anh.js`, mảng `window.TESTS`; mỗi đề có `id`, `subject: 'anh'`, `title`, `blocks`.
- Mỗi block có `id`, `short`, `part`, `title`, `instruction`, tùy chọn `passageTitle`, `paras`, `source`, và `questions`.
- Mỗi câu có `n`, `stem`, `opts` (4 đáp án), `ans` (A/B/C/D), `exp`.
- Câu sắp xếp đoạn văn dùng `stem` nhiều dòng; không tự ý đổi thứ tự đáp án nếu chưa cập nhật `ans` và lời giải.
- Xáo trộn không sửa dữ liệu gốc: `startAttempt` tạo map `order` (theo khối, giữ id `q.n`) và `optOrders` (hoán vị đáp án từng câu), lưu vào tiến trình `v: 1`; `visibleQids`/`visibleBlocks` đọc map để render đúng thứ tự, còn câu trả lời lưu theo vị trí đáp án đã xáo. Câu đục lỗ (`isGapQuestion`: `stem` null/undefined/rỗng) không bao giờ bị xáo: `makeNewShuffle` giữ câu đục lỗ ở đúng vị trí gốc (khối toàn câu đục lỗ → thứ tự gốc; khối trộn → chỉ xáo câu thường trong các vị trí còn lại, tránh thứ tự gốc và lượt trước), còn `optOrders` vẫn xáo đáp án ABCD cho mọi câu. Bài cũ thiếu map dùng thứ tự gốc; bài đã lưu giữ nguyên `order` cũ khi resume; lần xáo gần nhất lưu ở `ontap:shuffle:en:<testId>` để lượt làm lại không trùng lượt trước.
- Landing `anh.html` và trang tài liệu `anh-bai-tap.html` là HTML tĩnh; không cần `js/content.js`.
- Trang luyện đề dùng CSS của Hóa (`css/hoa-exam.css`) cho hero/card/leaderboard; phần runner dùng CSS sẵn có của `style.css`.
- Giữ hành vi `?test=<id>&mode=exam|practice`; nếu thêm đề mới, cập nhật đồng thời 6 thẻ ở `anh-bai-tap.html` và tài liệu tương ứng.

### 4.3. Quy trình kiểm thử tối thiểu

1. Mở `index.html` → `anh.html` → `anh-de-thi.html` → `anh-bai-tap.html`.
2. Kiểm tra đủ 6 thẻ đề trong mục **Giữa HKI**; không còn `.part-list` hoặc tab luyện từng phần.
3. Bấm **Thi thử**, **Luyện tập**, **Tiếp tục**; kiểm tra đồng hồ, chọn đáp án, nộp bài, xem kết quả, xem lại bài. Mỗi lượt bắt đầu/làm lại phải xáo thứ tự câu trong từng khối và thứ tự đáp án ABCD (khác lượt trước và không trùng thứ tự gốc) — **trừ câu đục lỗ/điền vào đoạn văn phải giữ nguyên thứ tự gốc** (khối trộn chỉ xáo câu thường); tải lại trang phải giữ nguyên cách xáo đã lưu, còn tiến trình cũ thiếu `order`/`optOrders` phải mở theo thứ tự gốc và chấm đúng.
4. Mở `?test=anh-test-02&mode=practice`; kiểm tra vào đúng đề và đúng chế độ.
5. Đổi select đề/chế độ ở bảng xếp hạng; kiểm tra tiêu đề leaderboard thay đổi.
6. Kiểm tra 6 PDF và 6 DOCX trả về HTTP 200, đúng MIME; DOCX mở được và có đáp án.
7. Kiểm tra mobile 390px: không tràn ngang, thẻ đề/hero/leaderboard/runner hiển thị được.
8. Kiểm tra console không có lỗi; kiểm tra `localStorage`/Firestore không bị mất tiến trình cũ.
9. Lịch sử: mở `lich-su.html`, thấy đúng 2 thẻ. Game: `lich-su-game.html` đủ 24 ô, đúng thứ tự thời gian, bàn cờ 7×7 trên desktop và 3 cột trên mobile; tung xúc xắc nhiều lượt qua mốc ô 24 (ví dụ 6→12→18→24→1) và kiểm tra quay vòng, dòng `Vòng N`, thưởng +300 mỗi vòng thay vì kết thúc ở ô 24, ô 24 (`dich`) rút thử thách đúng/sai và ô 1 rút sắp xếp mốc; thử cả 3 kiểu thử thách, ô may mắn (3 lá khác nhau), sổ tay (mở được từ hub/trong thử thách), kết quả khi hết tim, chơi lại và kỷ lục; kiểm tra rút câu không trùng cho tới khi hết kho từng kiểu và không lặp ngay câu cuối khi xáo túi mới. Quiz: `lich-su-trac-nghiem.html` **Thi thử** bốc ngẫu nhiên mỗi lượt 24 câu ABCD + 4 câu đúng/sai (palette 28 câu, ghi chú `Câu 1–24: ABCD · Câu 25–28: Đúng/Sai`), 45:00 và tự nộp khi hết giờ, thang 0,25 điểm/đơn vị (24 câu + 16 ý = 40 đơn vị → 10 điểm), hộp thoại nộp xử lý câu trống/làm dở, kết quả + lọc xem lại (tất cả/đúng/một phần/sai/bỏ trống) + lời giải từng ý, lưu tiến trình `v: 2` (`qorder` 28, `orders` 56) với Tiếp tục/Hủy, làm lại bốc tập/xáo mới khác lượt trước và cập nhật `ontap:ls-quiz-last-shuffle`; **Luyện tập** vẫn đủ 48 câu ABCD + 8 câu đúng/sai (palette 56 câu) chấm ngay với 0,125 điểm/đơn vị. Kiểm tra tiến trình `v: 2` cũ thiếu `qorder`/`orders` mở theo thứ tự gốc, bản `v: 1` 40 câu cũ và tiến trình Thi thử cũ 56 câu bị bỏ qua, kỷ lục `ontap:ls-quiz-best` loại bản Thi thử cũ `total: 56` nhưng vẫn nhận Luyện tập `total: 56`; bảng xếp hạng riêng `ls:hk1:exam`/`ls:hk1:practice` hoạt động.
10. Hóa học: mở `hoa-de-thi.html`, thấy đủ **17 thẻ** (16 đề nguồn 450 câu + 1 **Đề trộn cuối HKI** `mixck` đặt đầu lưới đề cuối HKI, nổi bật); bắt đầu/làm lại một đề nguồn ở cả thi thử/luyện tập: thứ tự câu trong từng phần và đáp án ABCD được xáo, `shuffle` (`v: 1`) nằm trong payload tiến trình, reload giữ nguyên cách xáo/feedback/điểm, tiến trình cũ thiếu `shuffle` mở theo thứ tự gốc, làm lại khác lượt trước. Đề trộn `mixck`: mỗi lượt bốc lại đúng 18 ABCD + 4 đúng/sai + 6 trả lời ngắn từ 5 đề `de20`–`de24` (khác tập gốc/lượt trước), xáo đáp án, thời lượng 45 phút, thang 10; chạy cả `thi`/`luyen`, lưu tiến trình `shuffle` `v: 2` `{ mix: true, draw, opt }` và resume đúng, tiến trình cũ thiếu `shuffle` mở theo lựa chọn gốc 18/4/6, bảng xếp hạng riêng `hoa:mixck:thi`/`hoa:mixck:luyen`, helper `hoaExam:v1:lastshuffle:mixck`.
11. Sinh học: mở `sinh.html` thấy đúng 2 thẻ (ghi 83 câu nguồn + 28 câu trộn); `sinh-de-thi.html` có **4 thẻ** gồm **Đề trộn** vàng full-width đầu tiên (`mix`) + 3 đề nguồn (18/17/18 ABCD + 4 đúng/sai + 6 trả lời ngắn; 83 câu nguồn), facts `3+1`/`83`/`45–50`/`10`, bộ chọn bảng xếp hạng mặc định `sinh:mix:exam`. Luyện tập hiện đáp án/lời giải ngay (kể cả từng ý đúng/sai và kiểm tra trả lời ngắn), thi thử đếm ngược và tự nộp khi hết giờ, palette nhảy câu và đánh dấu câu làm dở, nộp bài xử lý câu trống, kết quả có điểm/10 kèm điểm từng phần và theo chủ đề, lọc xem lại, làm lại, lưu tiến trình `v: 2` với Tiếp tục/Hủy theo từng đề + chế độ, bảng xếp hạng `sinh:{mh|de2|mh2|mix}:{exam|practice}` + kỷ lục `ontap:sinh-quiz-best`. Kiểm tra xáo trộn: mỗi lượt mới xáo câu trong từng phần và đáp án ABCD (giữ nguyên 4 ý đúng/sai, nội dung trả lời ngắn), `shuffle` (`v: 1` cho đề nguồn) lưu trong payload, reload giữ nguyên cách xáo/feedback, bản cũ thiếu `shuffle` mở theo thứ tự gốc. Đề trộn `mix`: mỗi lượt bốc lại đúng 18 ABCD + 4 đúng/sai + 6 trả lời ngắn từ kho 3 đề (53/12/18; khác tập gốc/lượt trước), xáo đáp án, 45 phút, thang 10, `shuffle` `v: 2` `{ mix: true, draw, opt }`, tiến trình cũ thiếu `shuffle` mở theo lựa chọn gốc 18/4/6, helper `ontap:sinh-quiz-last-shuffle:mix`, bảng xếp hạng `sinh:mix:exam|practice`. Kiểm tra bảng/danh sách câu đúng/sai, chuẩn hóa trả lời ngắn (ví dụ `0,42` = `0.42`), hình đề 2 câu 6 (`img/sinh/2/image1.png`, `img/sinh/2/image5.jpg`), hình đề `mh2` (`img/sinh/3/image1.png`–`image4.png`) và 2 bộ PDF/DOCX trả về 200 đúng MIME.
12. Kiểm tra trang chủ có 5 thẻ môn, mọi trang công khai có link **Lịch sử** và **Sinh học**, không có link admin; kiểm tra 390px không tràn ngang và không có lỗi console. Admin: chỉ Google `leducthangvt2009@gmail.com` mở được dashboard (email/mật khẩu cùng email bị chặn); tab **Quản lí Users** gọi `getAllLeaderboardEntries` với danh mục đã khử trùng gồm `ls:hk1:exam|practice`, `hoa:mixck:thi|luyen`, `sinh:mix:exam|practice` và chỉ hiển thị dữ liệu công khai (không email/tiến trình riêng, không nút khóa/xóa); tab **Đề Hóa** hiện đúng `16 đề tĩnh trong exams-hoa/ được giữ nguyên.` (loại đề trộn khỏi đếm tĩnh).
13. Cổng đăng nhập: đăng xuất/xóa phiên Firebase rồi mở lần lượt 18 trang công khai kèm query/hash trong tab sạch → phải chuyển tới `dang-nhap.html?next=...` đúng đường dẫn đã encode; khi chưa xác minh xong ở lần vào đầu, `#auth-boot` phủ kín màn hình, khóa cuộn (`html.auth-pending`) và mọi phần tử body khác (kể cả `#bg-toggle` chèn sau) đều `inert`. Trên `dang-nhap.html`: tab Đăng nhập/Đăng ký chỉ mở khóa sau khi `OntapCloud.status().mode === 'firebase'`; kiểm tra validate (biệt danh 2–28, email hợp lệ, mật khẩu ≥ 6), đăng ký/đăng nhập bằng tài khoản Firebase tạm rồi xóa tài khoản Auth + `users/{uid}` sau khi thử, sai mật khẩu báo lỗi tiếng Việt, có nút Google, quên mật khẩu; kiểm tra `next` (`//evil`, `https://evil`, `/\evil`, `javascript:`, `/dang-nhap.html`, `/a/../dang-nhap.html` → `index.html`; đường dẫn nội bộ hợp lệ được giữ nguyên). Khi đã đăng nhập: cả 18 trang mở được không bị chuyển hướng, overlay ẩn, không còn `inert`/khóa cuộn, nút điều hướng hiện đúng biệt danh và không có link admin; sau đăng ký phải giữ đúng biệt danh đã nhập; `sinh-pdf.html` cũng nạp Firebase/cloud/app/gate; sau đăng nhập/đăng ký phải có `sessionStorage['ontap:auth:verified'] === '1'` và khi chuyển sang trang công khai khác trong cùng tab, overlay phải ẩn ngay từ đầu (không `auth-pending`, không `inert`) nhưng vẫn kiểm tra Firebase ngầm; cờ xác minh cũ khi Firebase đã đăng xuất vẫn phải bị chuyển về đăng nhập và xóa cờ; đăng xuất từ hồ sơ → quay lại đăng nhập kèm `next` gốc và cờ xác minh bị xóa. Chặn `*.gstatic.com` → trang đăng nhập báo lỗi, khóa biểu mẫu, có **Thử lại**; bỏ chặn và bấm Thử lại phải hồi phục. Không lỗi console, không tràn ngang ở 390px.
14. Chạy `agent.md` này như checklist bàn giao trước khi push.

### 4.4. Quy trình phát hành

1. Sửa file trong thư mục repo local.
2. Kiểm thử local bằng HTTP server; kiểm tra PDF/DOCX và console.
3. Dọn file tạm (`tmp-*`) khỏi repo.
4. Cập nhật version query cho JS/CSS đã sửa.
5. Push các file thay đổi lên `main` qua GitHub API (không cần Git CLI).
6. Chờ GitHub Pages build 1–2 phút.
7. Mở URL live kèm cache-busting `?v=...`, kiểm tra lại landing, đề, tài liệu, admin và mobile.
8. Nếu lỗi, sửa và push tiếp; không force-push làm mất lịch sử.

---

## 5. Folder structure

```text
THPTQG-main/
├─ index.html                  # Landing bàn cờ, 5 thẻ môn
├─ anh.html                    # Cổng Tiếng Anh 12 (tĩnh, kiểu Hóa)
├─ anh-de-thi.html             # Luyện 6 đề Giữa HKI (tương tác)
├─ anh-bai-tap.html            # Tải PDF + DOCX 6 đề Tiếng Anh
├─ tu-vung.html                # Cổng chọn 2 bộ Từ vựng / Idioms
├─ tu-vung-hoc.html            # Học flashcard + phụ lục (?type=vocab|idiom)
├─ lich-su.html                # Landing chọn chế độ Lịch sử 12 (2 thẻ)
├─ lich-su-game.html           # Game Hành trình Lịch sử 12 (bàn cờ 24 ô vòng lặp vô tận)
├─ lich-su-trac-nghiem.html    # Trắc nghiệm Lịch sử 12 (Thi thử bốc 24 ABCD + 4 đúng/sai; Luyện tập đủ 48 ABCD + 8 đúng/sai)
├─ sinh.html                    # Cổng Sinh học 12 (2 thẻ: luyện tập/thi thử + PDF)
├─ sinh-de-thi.html             # Quiz Sinh học 12: 3 đề nguồn × 3 phần + Đề trộn (mix) 18/4/6 bốc ngẫu nhiên
├─ sinh-pdf.html                # Kho PDF/DOCX 2 đề Sinh học 12 đã có bản PDF
├─ hoa.html                    # Cổng Hóa học 12
├─ hoa-de-thi.html             # 16 đề Hóa nguồn + 1 Đề trộn cuối HKI (mixck)
├─ hoa-bai-tap.html            # 10 bộ tài liệu Hóa PDF/DOCX
├─ carbohydrate.html           # Lý thuyết Carbohydrate + mô phỏng
├─ ester-lipid.html            # Lý thuyết Ester – Lipid + mô phỏng
├─ dang-nhap.html            # Trang đăng nhập/đăng ký bắt buộc (noindex, không nạp cổng/app.js)
├─ admin.html                  # Dashboard quản trị (noindex, cổng Google riêng)
├─ firestore.rules             # Security rules cho users + leaderboards
├─ .nojekyll                   # Tắt Jekyll cho GitHub Pages
├─ README.md                   # Giới thiệu, tính năng, hướng dẫn chung
├─ SETUP.md                    # Hướng dẫn chạy, GitHub Pages, Firebase
├─ agent.md                    # Tài liệu bàn giao này
│
├─ bai-tap/
│  ├─ anh/
│  │  ├─ gk1-anh-12-minh-hoa-le-quy-don.pdf
│  │  ├─ gk1-anh-12-minh-hoa-le-quy-don.docx
│  │  ├─ gk1-anh-12-de-01.pdf ... gk1-anh-12-de-05.pdf
│  │  └─ gk1-anh-12-de-01.docx ... gk1-anh-12-de-05.docx
│  ├─ hoa/
│  │  └─ 10 bộ PDF + DOCX (bài 4–7, đề ôn chương 2, 6 đề GK1)
│  └─ sinh/
│     └─ 2 bộ PDF + DOCX (đề minh họa HKI, đề cuối HKI – Đề 2)
│
├─ content/
│  ├─ english.json             # Nội dung Tiếng Anh động do admin đăng
│  ├─ hoa.json                 # Nội dung Hóa động
│  └─ vocab.json               # Từ vựng/idiom động (mã >= 1000)
│
├─ css/
│  ├─ auth-gate.css           # Lớp phủ cổng đăng nhập, khóa cuộn, giao diện trang đăng nhập
│  ├─ style.css                # Giao diện chung, header, card, runner, responsive
│  ├─ background.css           # Nền "Bàn cờ sống", token, aurora
│  ├─ hoa-exam.css             # Hero/card/leaderboard kiểu Hóa; dùng lại cho Tiếng Anh
│  ├─ vocab.css                # Cổng + trang học Từ vựng/Idioms (phụ lục, flashcard)
│  ├─ lich-su.css              # Game Lịch sử: bàn cờ, hub, dialog, sổ tay, responsive
│  ├─ lich-su-quiz.css         # Trắc nghiệm Lịch sử: câu hỏi, đồng hồ, palette, kết quả
│  ├─ sinh-quiz.css            # Quiz Sinh học 3 phần: câu hỏi, figure/bảng, palette, kết quả, review
│  ├─ ly-thuyet.css            # Trang lý thuyết Hóa
│  └─ admin.css                # Dashboard quản trị
│
├─ js/
│  ├─ auth-gate.js             # Cổng kiểm tra Firebase Auth trên 18 trang công khai (overlay, inert, khóa cuộn, redirect)
│  ├─ auth-page.js             # Logic dang-nhap.html: ready/fatal, đăng nhập/đăng ký/Google/quên mật khẩu, next, Thử lại
│  ├─ app.js                   # Logic chung + toàn bộ luồng Tiếng Anh
│  ├─ data-anh.js              # window.TESTS: 6 đề Tiếng Anh, 290 câu
│  ├─ hoa-exam.js              # Logic 16 đề Hóa nguồn + Đề trộn cuối HKI (mixck)
│  ├─ exams-hoa/
│  │  ├─ setup.js              # Metadata/cấu hình đề Hóa
│  │  ├─ de8.js ... de12.js    # Dữ liệu đề Hóa
│  │  └─ de14.js ... de19.js   # Dữ liệu đề Hóa
│  ├─ cloud.js                 # Firebase Auth, tiến trình, leaderboard, fallback local
│  ├─ firebase-config.js       # Cấu hình Firebase Web App công khai
│  ├─ content.js               # Tải/hợp nhất content/*.json từ GitHub Raw + cache
│  ├─ vocab-data.js            # 302 Idioms + 20 từ vựng đề thi + metadata 11 chủ đề
│  ├─ vocab-forum-data.js      # 2.200 mục ForumFlash (11 chủ đề, mã 10001–12200)
│  ├─ vocab.js                 # Cổng + logic flashcard/phụ lục Từ vựng & Idioms
│  ├─ lich-su-data.js          # 24 ô vòng lặp, 10 timeline, 9 match, 28 đúng/sai, 6 may mắn, sổ tay
│  ├─ lich-su.js               # Logic game Lịch sử: xúc xắc, vòng lặp + thưởng vòng, túi câu không lặp, thử thách, điểm, kỷ lục
│  ├─ lich-su-quiz-data.js     # 48 ABCD + 8 đúng/sai Lịch sử HK1 (tư liệu/bảng) + giải thích + nguồn
│  ├─ lich-su-quiz.js          # Logic trắc nghiệm: Thi thử bốc 24+4, Luyện tập 48+8, đồng hồ, chấm từng ý, review, progress v2, cloud/leaderboard
│  ├─ sinh-quiz-data.js        # window.SINH_QUIZ: 3 đề mh/de2/mh2 (18/17/18 ABCD + 4 đúng/sai + 6 trả lời ngắn), giải thích, hình/bảng
│  ├─ sinh-quiz.js             # Logic Sinh: 3 đề nguồn + Đề trộn mix (18/4/6), xáo câu/đáp án theo lượt, 3 phần, đếm giờ, chấm 4,5+4,0+1,5, resume v2, cloud/leaderboard
│  ├─ admin.js                 # Toàn bộ dashboard quản trị + GitHub publish; danh mục BXH gồm đề trộn
│  └─ background.js            # Nền tương tác, token, reduced motion, toggle
│
└─ img/
   ├─ gk1/                     # Hình ảnh đề GK1 Hóa
   ├─ sinh/                    # Hình/bảng câu hỏi Sinh (1/: đề mh, 2/: đề de2, 3/: đề mh2; image1.png, image5.jpg…)
   ├─ glucose-dang.png
   ├─ fructose-dang.png
   ├─ maltose.png
   └─ saccharose.png
```

### 5.1. Luồng tải trang Tiếng Anh

```text
index.html
  └─ anh.html
       ├─ anh-de-thi.html
       │    ├─ js/data-anh.js      (6 đề, 290 câu)
       │    ├─ js/content.js       (hợp nhất content/english.json)
       │    ├─ js/app.js           (renderEnglish / startAttempt / renderRunner / renderResult)
       │    ├─ js/cloud.js         (auth, progress, leaderboard)
       │    └─ css/hoa-exam.css    (hero, exam-card, lb-picker)
       └─ anh-bai-tap.html
            ├─ 6 PDF + 6 DOCX trong bai-tap/anh/
            └─ link quay lại anh-de-thi.html?test=<id>&mode=exam
```

### 5.2. Các hàm/khối chính trong `js/app.js`

- `initEnglishApp()` — khởi tạo trang Tiếng Anh, chờ `OntapContentReady`.
- `renderEnglish()` — hero, mục **Giữa HKI**, 6 `exam-card`, leaderboard, nút tải tài liệu.
- `mountEnglishLeaderboard()` — mount leaderboard theo `lbTest` + `lbMode`.
- `startAttempt()` / `resumeAttempt()` — bắt đầu hoặc khôi phục bài làm; lượt mới gọi `makeNewShuffle` (tránh thứ tự gốc/lượt trước cho câu thường, giữ nguyên thứ tự câu đục lỗ), lượt resume đọc `order`/`optOrders` từ tiến trình rồi dựng map hiển thị bằng `buildViewMap`/`canonicalIds`.
- `renderRunner()` — phòng thi, câu hỏi, palette, điều hướng phần; `visibleQids`/`visibleBlocks` ánh xạ câu theo `S.order` và đáp án theo `S.optOrders`.
- `finish()` / `doFinish()` — xác nhận và chấm điểm.
- `renderResult()` — kết quả, thống kê từng phần, xem lại, làm lại (đáp án đã chọn/lời giải luôn đối chiếu theo map đáp án đã xáo của lượt đó).
- `route()` — điều hướng `#lam-bai` / `#ket-qua`; đọc `?test=&mode=` khi mở trang.
- Các sự kiện `click`/`change`/`keydown` trong `app.js` xử lý chọn đáp án, đổi đề leaderboard, nộp bài, palette và phím tắt.

### 5.3. Ghi chú kỹ thuật

- `css/hoa-exam.css` được dùng chung cho landing/card Tiếng Anh; không sửa selector toàn cục của Hóa nếu không kiểm tra lại Hóa.
- `js/app.js` và `js/hoa-exam.js` độc lập; trang Hóa không gọi `initEnglishApp`, trang Tiếng Anh không gọi logic Hóa.
- `js/content.js` chỉ hợp nhất nội dung khi có `window.TESTS` / `window.HoaExams`; nếu GitHub Raw lỗi, dùng bản local/cache.
- Tất cả tài liệu DOCX Tiếng Anh được tạo từ dữ liệu `window.TESTS`; nếu cần tái tạo, dùng script OOXML trong lịch sử dự án (không dùng Word COM vì môi trường Word có thể bị treo/không bản quyền).
- Xáo trộn theo lượt: Tiếng Anh dùng `makeNewShuffle`/`buildViewMap` với helper cục bộ `ontap:shuffle:en:<testId>` (câu đục lỗ `isGapQuestion` giữ thứ tự gốc, chỉ câu thường được xáo trong các vị trí còn lại; đáp án ABCD vẫn xáo); Hóa dùng `makeNewShuffle`/`applyShuffle`/`stateFromSaved` với `state.shuffle` và `hoaExam:v1:lastshuffle:<id>`, riêng đề trộn `mixck` dùng `mixedPool`/`canonicalMixedShuffle`/`mixedShuffleValid`/`makeNewMixedShuffle`/`buildMixedData` với `shuffle` `v: 2` `{ mix: true, draw, opt }`; Lịch sử quiz dùng `makeAttemptShuffle`/`buildQuestions` với `qorder`/`orders` và `ontap:ls-quiz-last-shuffle` (Thi thử bốc 24+4, Luyện tập đủ 48+8); Sinh dùng `canonicalShuffle`/`makeNewShuffle`/`applyExamShuffle`/`resolveShuffle` với `state.shuffle` và `ontap:sinh-quiz-last-shuffle:<examId>`, riêng đề trộn `mix` dùng `MIXED_EXAM`/`allExams`/`mixedPool`/`mixedCanonicalShuffle`/`mixedShuffleValid` với `shuffle` `v: 2` `{ mix: true, draw, opt }`. Mọi hàm kiểm tra hoán vị hợp lệ; bài cũ thiếu trường xáo dùng hoán vị đồng nhất/lựa chọn gốc (18/4/6 đầu pool cho đề trộn). Không xáo thứ tự đoạn văn, câu đục lỗ Tiếng Anh, 4 ý đúng/sai, nội dung câu trả lời ngắn hay đảo thứ tự các phần.
- Sinh học: `sinh-quiz.js` dựng `state.itemsView` từ `state.shuffle` (thứ tự câu từng phần + phương án ABCD đã xáo; đề trộn dựng từ `draw` trên pool 3 đề) và lưu cả `answers` theo view đã xáo; khi resume phải dùng lại đúng `state.shuffle` trước khi render feedback/lời giải. Kết quả chia điểm Phần I theo `4.5 / số câu ABCD` (18 câu ở đề trộn), Phần II theo bảng `[0, 0.1, 0.25, 0.5, 1]`, Phần III `0.25/câu`.
- Admin: `leaderboardCategories()` gom danh mục cố định (`ls:hk1:exam|practice`, `hoa:mixck:thi|luyen`, `sinh:{mh|de2|mh2|mix}:{exam|practice}`) + danh mục động Tiếng Anh/Hóa (khử trùng); `staticHoaCount()` bỏ qua `__dynamic`/`mixed`; `entryMeta()` ánh xạ tiền tố `anh`/`hoa`/`ls`/`sinh` và mode `thi|luyen|exam|practice`.
- Không thêm link admin vào menu người dùng; admin chỉ truy cập trực tiếp bằng URL và đăng nhập Google đúng email.
- Cổng đăng nhập: `js/auth-gate.js` chạy ngay sau `js/cloud.js`; ở lần vào đầu trong tab, thêm `html.auth-pending` (CSS khóa cuộn), đặt `inert` cho các phần tử body khác và dùng `MutationObserver` giữ `inert` cho node chèn muộn; khi xác thực xong ghi `sessionStorage['ontap:auth:verified'] = '1'` + `html.auth-verified` để các trang sau trong tab ẩn lớp phủ từ `<head>` và bỏ qua khóa/inert, nhưng cổng vẫn kiểm tra Firebase ngầm và xóa cờ + `location.replace('dang-nhap.html?next=...')` nếu không có `currentUser`. `js/auth-page.js` không chuyển trang từ `onAuthChange` lúc đang bận (`busy`) để tránh điều hướng sớm trước khi `signUp` ghi xong `displayName`/`users/{uid}`; chỉ chuyển khi `pageReady && !busy`, khi `ready` thấy đã đăng nhập, hoặc sau khi `await signIn`/`signUp`/`signInWithGoogle` hoàn tất, và ghi cờ `ontap:auth:verified` trong `redirectNext()` trước khi điều hướng. Khi `cloud.status().mode !== 'firebase'` hoặc có `sdkError`, khóa biểu mẫu, báo lỗi và hiện **Thử lại**; overlay chờ quá 12 giây (chỉ lần vào đầu) cũng hiện trợ giúp chậm + **Thử lại**.
