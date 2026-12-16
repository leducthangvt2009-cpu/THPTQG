/* ==========================================================================
   HÀNH TRÌNH LỊCH SỬ 12 — dữ liệu trò chơi
   Nguồn: Đề cương ôn tập HK1 môn Lịch sử, khối 12, năm học 2026–2027
   (THPT Chuyên Lê Quý Đôn) + bảng đáp án chính thức.
   Chỉ dùng sự kiện, nhận định có trong đề cương hoặc kiến thức SGK chuẩn.
   ========================================================================== */
(function () {
  'use strict';

  window.LS_DATA = {
    meta: {
      title: 'Hành trình Lịch sử 12',
      subtitle: 'Vòng lặp vô tận qua 24 ô đất từ 1945 đến nay',
      source: 'Đề cương ôn tập HK1 môn Lịch sử – Khối 12, năm học 2026–2027 (THPT Chuyên Lê Quý Đôn)',
      loop: true,
      lapBonus: 300
    },

    eras: {
      phap: { label: '1945–1954 · Kháng chiến chống Pháp', color: '#d9232a' },
      my: { label: '1954–1975 · Kháng chiến chống Mỹ', color: '#1b4aa5' },
      'xay-dung': { label: '1975–1986 · Thống nhất & bảo vệ Tổ quốc', color: '#1f8a3b' },
      'doi-moi': { label: '1986–nay · Đổi mới & hội nhập', color: '#6d28d9' }
    },

    board: [
      { id: 'khoi-hanh', name: 'Khởi hành', year: '1945', era: 'phap', kind: 'start', challenge: 'timeline', icon: '🚩', hint: 'Vòng lặp vô tận bắt đầu tại đây — mỗi lần dừng chân rút một thử thách sắp xếp mốc thời gian.' },
      { id: 'ianta', name: 'Hội nghị Ianta', year: '2/1945', era: 'phap', kind: 'timeline', icon: '🕰️', hint: 'Ba cường quốc bàn về trật tự thế giới sau chiến tranh.' },
      { id: 'hien-chuong', name: 'Hiến chương LHQ', year: '1945', era: 'phap', kind: 'match', icon: '🧩', hint: 'Xan Phranxixco, 26/6/1945.' },
      { id: 'cmt8', name: 'Cách mạng tháng Tám', year: '8/1945', era: 'phap', kind: 'timeline', icon: '🕰️', hint: 'Thời cơ “ngàn năm có một”.' },
      { id: 'quoc-khanh', name: 'Tuyên ngôn Độc lập', year: '2/9/1945', era: 'phap', kind: 'tf', icon: '⚖️', hint: 'Quảng trường Ba Đình, Hà Nội.' },
      { id: 'o-thoi-co', name: 'Ô thời cơ', year: '1946', era: 'phap', kind: 'lucky', icon: '🎁', hint: 'Một lá bài may mắn dành cho nhà sử học.' },
      { id: 'toan-quoc', name: 'Toàn quốc kháng chiến', year: '12/1946', era: 'phap', kind: 'tf', icon: '⚖️', hint: 'Lời kêu gọi toàn quốc kháng chiến.' },
      { id: 'viet-bac', name: 'Việt Bắc', year: '1947', era: 'phap', kind: 'match', icon: '🧩', hint: 'Đánh bại âm mưu “đánh nhanh thắng nhanh”.' },
      { id: 'bien-gioi', name: 'Biên giới', year: '1950', era: 'phap', kind: 'timeline', icon: '🕰️', hint: 'Giành thế chủ động trên chiến trường chính Bắc Bộ.' },
      { id: 'dong-xuan', name: 'Đông – Xuân', year: '1953–54', era: 'phap', kind: 'match', icon: '🧩', hint: 'Buộc Pháp phân tán lực lượng.' },
      { id: 'dien-bien-phu', name: 'Điện Biên Phủ', year: '7/5/1954', era: 'phap', kind: 'tf', icon: '⚖️', hint: 'Trận quyết chiến chiến lược.' },
      { id: 'o-may-man', name: 'Ô may mắn', year: '1954', era: 'phap', kind: 'lucky', icon: '🎁', hint: 'Cơ hội đổi đời cho hành trình của bạn.' },
      { id: 'gio-ne-vo', name: 'Hiệp định Giơnevơ', year: '21/7/1954', era: 'my', kind: 'match', icon: '🧩', hint: 'Kết thúc chiến tranh, lập lại hòa bình ở Đông Dương.' },
      { id: 'tw15', name: 'Hội nghị TW 15', year: '1/1959', era: 'my', kind: 'tf', icon: '⚖️', hint: 'Đấu tranh chính trị kết hợp đấu tranh vũ trang.' },
      { id: 'dong-khoi', name: 'Đồng khởi', year: '1960', era: 'my', kind: 'timeline', icon: '🕰️', hint: 'Phong trào nổi dậy ở miền Nam.' },
      { id: 'mau-than', name: 'Mậu Thân', year: '1968', era: 'my', kind: 'match', icon: '🧩', hint: 'Buộc Mỹ xuống thang chiến tranh.' },
      { id: 'dbp-tren-khong', name: 'ĐBP trên không', year: '12/1972', era: 'my', kind: 'tf', icon: '⚖️', hint: 'Hà Nội – Hải Phòng, 12 ngày đêm.' },
      { id: 'o-ban-linh', name: 'Ô bản lĩnh', year: '1973', era: 'my', kind: 'lucky', icon: '🎁', hint: 'Phần thưởng cho người dám đi tiếp.' },
      { id: 'pari', name: 'Hiệp định Pari', year: '27/1/1973', era: 'my', kind: 'timeline', icon: '🕰️', hint: '“Đánh cho Mỹ cút”.' },
      { id: 'mua-xuan', name: 'Mùa Xuân 1975', year: '1975', era: 'xay-dung', kind: 'tf', icon: '⚖️', hint: 'Chiến dịch Hồ Chí Minh toàn thắng.' },
      { id: 'bien-gioi-bien-dong', name: 'Biên giới & Biển Đông', year: '1975–1989', era: 'xay-dung', kind: 'match', icon: '🧩', hint: 'Bảo vệ Tổ quốc sau ngày thống nhất.' },
      { id: 'doi-moi', name: 'Đổi mới', year: '12/1986', era: 'doi-moi', kind: 'timeline', icon: '🕰️', hint: 'Lấy phát triển kinh tế làm trọng điểm.' },
      { id: 'hoi-nhap', name: 'Hội nhập', year: '1995–nay', era: 'doi-moi', kind: 'tf', icon: '⚖️', hint: 'ASEAN, Cộng đồng ASEAN và Biển Đông.' },
      { id: 'dich', name: 'Việt Nam hôm nay', year: '2026', era: 'doi-moi', kind: 'finish', challenge: 'tf', icon: '🔁', hint: 'Không còn là đích cuối — hoàn thành mỗi vòng nhận +300 điểm rồi tiếp tục qua ô 1.' }
    ],

    /* ------------------------------------------------------------------
       THỬ THÁCH 1: SẮP XẾP MỐC THỜI GIAN
       events giữ đúng thứ tự; lúc chơi sẽ được xáo trộn.
       ------------------------------------------------------------------ */
    timeline: [
      {
        id: 't-lhq',
        title: 'Ba dấu mốc của Liên hợp quốc',
        prompt: 'Sắp xếp ba dấu mốc của Liên hợp quốc theo thứ tự thời gian.',
        events: [
          { label: 'Hội nghị Ianta', year: '2/1945' },
          { label: 'Hiến chương LHQ được thông qua', year: '26/6/1945' },
          { label: 'Liên hợp quốc chính thức hoạt động', year: '24/10/1945' }
        ],
        explain: 'Ianta (2/1945) bàn về trật tự sau chiến tranh. Hiến chương LHQ được thông qua tại Hội nghị Xan Phranxixco (26/6/1945) và có hiệu lực từ 24/10/1945 — ngày Liên hợp quốc chính thức hoạt động.',
        source: 'Đề cương HK1 · Phần I – Câu 1'
      },
      {
        id: 't-cmt8',
        title: 'Con đường tới Cách mạng tháng Tám',
        prompt: 'Sắp xếp các sự kiện dẫn tới Cách mạng tháng Tám năm 1945.',
        events: [
          { label: 'Nhật đảo chính Pháp ở Đông Dương', year: '9/3/1945' },
          { label: 'Nhật Bản đầu hàng Đồng minh', year: '8/1945' },
          { label: 'Hà Nội khởi nghĩa thắng lợi', year: '19/8/1945' },
          { label: 'Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập', year: '2/9/1945' }
        ],
        explain: 'Nhật đảo chính Pháp tạo khủng hoảng chính trị. Khi Nhật đầu hàng Đồng minh, thời cơ “ngàn năm có một” xuất hiện. Hà Nội khởi nghĩa thắng lợi (19/8) rồi lan ra cả nước; ngày 2/9/1945, Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa.',
        source: 'Đề cương HK1 · Phần II – Câu 3, 4'
      },
      {
        id: 't-tong-khoi-nghia',
        title: 'Các đô thị giành chính quyền',
        prompt: 'Sắp xếp các mốc giành chính quyền trong Tổng khởi nghĩa tháng Tám.',
        events: [
          { label: 'Hà Nội khởi nghĩa thắng lợi', year: '19/8/1945' },
          { label: 'Huế khởi nghĩa thắng lợi', year: '23/8/1945' },
          { label: 'Sài Gòn khởi nghĩa thắng lợi', year: '25/8/1945' },
          { label: 'Tuyên ngôn Độc lập', year: '2/9/1945' }
        ],
        explain: 'Sau Hà Nội (19/8), Huế (23/8) và Sài Gòn (25/8) lần lượt khởi nghĩa thắng lợi. Ngày 30/8, vua Bảo Đại thoái vị; ngày 2/9/1945, Tuyên ngôn Độc lập được đọc tại Quảng trường Ba Đình.',
        source: 'Đề cương HK1 · Phần II – Câu 4'
      },
      {
        id: 't-chong-phap',
        title: 'Kháng chiến chống Pháp',
        prompt: 'Sắp xếp các thắng lợi quân sự của cuộc kháng chiến chống Pháp.',
        events: [
          { label: 'Toàn quốc kháng chiến', year: '19/12/1946' },
          { label: 'Chiến dịch Việt Bắc thu – đông', year: '1947' },
          { label: 'Chiến dịch Biên giới thu – đông', year: '1950' },
          { label: 'Chiến thắng Điện Biên Phủ', year: '1954' }
        ],
        explain: 'Đường lối kháng chiến toàn dân, toàn diện được phát động cuối 1946. Việt Bắc 1947 đánh bại âm mưu “đánh nhanh thắng nhanh”; Biên giới 1950 giành thế chủ động trên chiến trường chính Bắc Bộ; Điện Biên Phủ 1954 là trận quyết định.',
        source: 'Đề cương HK1 · Phần I – Câu 29, 42'
      },
      {
        id: 't-dbp-gionevo',
        title: 'Từ Đông – Xuân đến Giơnevơ',
        prompt: 'Sắp xếp các mốc từ Đông – Xuân 1953–1954 đến Hiệp định Giơnevơ.',
        events: [
          { label: 'Cuộc tiến công chiến lược Đông – Xuân', year: '1953–1954' },
          { label: 'Chiến dịch Điện Biên Phủ', year: '13/3 – 7/5/1954' },
          { label: 'Hiệp định Giơnevơ về Đông Dương', year: '21/7/1954' }
        ],
        explain: 'Đông – Xuân 1953–1954 buộc Pháp phân tán lực lượng. Chiến thắng Điện Biên Phủ 7/5/1954 làm phá sản kế hoạch Na-va, buộc Pháp ký Hiệp định Giơnevơ ngày 21/7/1954. Sau đó miền Bắc thực hiện cải cách ruộng đất với mục tiêu “người cày có ruộng”.',
        source: 'Đề cương HK1 · Phần I – Câu 28, 31, 32'
      },
      {
        id: 't-chong-my',
        title: 'Kháng chiến chống Mỹ',
        prompt: 'Sắp xếp các mốc của cuộc kháng chiến chống Mỹ, cứu nước.',
        events: [
          { label: 'Hội nghị Trung ương 15', year: '1/1959' },
          { label: 'Phong trào Đồng khởi', year: '1959–1960' },
          { label: 'Tổng tiến công và nổi dậy Mậu Thân', year: '1968' },
          { label: 'Hiệp định Pari', year: '27/1/1973' },
          { label: 'Giải phóng miền Nam', year: '30/4/1975' }
        ],
        explain: 'Hội nghị TW 15 (1/1959) quyết định đấu tranh chính trị kết hợp đấu tranh vũ trang; phong trào Đồng khởi bùng nổ. Mậu Thân 1968 buộc Mỹ xuống thang; Hiệp định Pari 1973 đánh dấu “Mỹ cút”; ngày 30/4/1975, miền Nam hoàn toàn giải phóng.',
        source: 'Đề cương HK1 · Phần I – Câu 33, 35; Phần II – Câu 8'
      },
      {
        id: 't-1972-1975',
        title: 'Từ “Điện Biên Phủ trên không” đến 1975',
        prompt: 'Sắp xếp các mốc từ cuộc Tiến công chiến lược 1972 đến giải phóng miền Nam.',
        events: [
          { label: 'Cuộc Tiến công chiến lược', year: '1972' },
          { label: '“Điện Biên Phủ trên không”', year: '12/1972' },
          { label: 'Hiệp định Pari', year: '27/1/1973' },
          { label: 'Chiến dịch Hồ Chí Minh', year: '1975' }
        ],
        explain: 'Sau thất bại của “Việt Nam hóa chiến tranh”, Mỹ mở cuộc tập kích chiến lược bằng B-52 vào Hà Nội, Hải Phòng cuối 1972. Thất bại này buộc Mỹ ký Hiệp định Pari (27/1/1973), tạo tiền đề cho thắng lợi mùa Xuân 1975.',
        source: 'Đề cương HK1 · Phần I – Câu 34, 36'
      },
      {
        id: 't-sau-1975',
        title: 'Từ thống nhất đến hội nhập',
        prompt: 'Sắp xếp các mốc từ thống nhất đất nước đến hội nhập.',
        events: [
          { label: 'Giải phóng miền Nam, thống nhất đất nước', year: '30/4/1975' },
          { label: 'Đại hội VI – đường lối Đổi mới', year: '12/1986' },
          { label: 'Việt Nam gia nhập ASEAN', year: '1995' },
          { label: 'Cộng đồng ASEAN ra đời', year: '2015' }
        ],
        explain: 'Sau 1975, cả nước thống nhất và đi lên chủ nghĩa xã hội. Đại hội VI (12/1986) khởi xướng Đổi mới; Việt Nam gia nhập ASEAN năm 1995, góp phần hình thành Cộng đồng ASEAN (2015) với ba trụ cột.',
        source: 'Đề cương HK1 · Phần I – Câu 43, 45; Phần II – Câu 2'
      },
      {
        id: 't-asean',
        title: 'Các mốc của ASEAN',
        prompt: 'Sắp xếp các mốc của ASEAN và Việt Nam.',
        events: [
          { label: 'ASEAN thành lập tại Băng Cốc', year: '8/8/1967' },
          { label: 'Việt Nam gia nhập ASEAN', year: '1995' },
          { label: 'Campuchia trở thành thành viên thứ 10', year: '1999' },
          { label: 'Cộng đồng ASEAN ra đời', year: '2015' }
        ],
        explain: 'ASEAN thành lập ngày 8/8/1967 tại Băng Cốc với 5 nước. Việt Nam gia nhập năm 1995; Campuchia là thành viên thứ 10 (1999); Cộng đồng ASEAN ra đời năm 2015 trên ba trụ cột: kinh tế, chính trị – an ninh, văn hóa – xã hội.',
        source: 'Đề cương HK1 · Phần I – Câu 17; Phần II – Câu 2'
      },
      {
        id: 't-chien-tranh-lanh',
        title: 'Trật tự thế giới sau năm 1945',
        prompt: 'Sắp xếp các mốc của trật tự thế giới sau Chiến tranh thế giới thứ hai.',
        events: [
          { label: 'Hội nghị Ianta', year: '2/1945' },
          { label: 'Chiến tranh lạnh bắt đầu', year: '1947' },
          { label: 'Chiến tranh lạnh kết thúc', year: '1991' },
          { label: 'Xu thế đa cực sau Chiến tranh lạnh', year: 'sau 1991' }
        ],
        explain: 'Ianta xác lập trật tự hai cực; Chiến tranh lạnh kéo dài từ 1947 đến 1991. Sau 1991, thế giới chuyển sang xu thế đa cực, nhiều trung tâm, đối thoại và hợp tác.',
        source: 'Đề cương HK1 · Phần I – Câu 11, 12'
      }
    ],

    /* ------------------------------------------------------------------
       THỬ THÁCH 2: GHÉP CẶP
       pairs: cột trái — cột phải; cả hai được xáo trộn riêng.
       ------------------------------------------------------------------ */
    match: [
      {
        id: 'm-to-chuc',
        title: 'Tổ chức và vai trò',
        prompt: 'Ghép mỗi tổ chức với vai trò hoặc dấu mốc tương ứng.',
        pairs: [
          { left: 'Liên hợp quốc', right: 'Duy trì hòa bình, an ninh quốc tế' },
          { left: 'ASEAN', right: 'Thúc đẩy hòa bình, ổn định khu vực' },
          { left: 'Hội đồng Bảo an', right: 'Cơ quan trọng yếu giữ hòa bình' },
          { left: 'Việt Nam', right: 'Thành viên thứ 149 của LHQ' }
        ],
        explain: 'Liên hợp quốc giữ vai trò trung tâm trong duy trì hòa bình, an ninh quốc tế; Hội đồng Bảo an là cơ quan trọng yếu. ASEAN hướng tới hòa bình, ổn định khu vực. Việt Nam là thành viên thứ 149 của LHQ.',
        source: 'Đề cương HK1 · Phần I – Câu 2, 3, 4, 19'
      },
      {
        id: 'm-nam-1945-1954',
        title: 'Sự kiện và năm (1945–1954)',
        prompt: 'Ghép mỗi sự kiện với năm diễn ra.',
        pairs: [
          { left: 'Hội nghị Ianta', right: '1945' },
          { left: 'Toàn quốc kháng chiến', right: '1946' },
          { left: 'Chiến dịch Biên giới', right: '1950' },
          { left: 'Chiến thắng Điện Biên Phủ', right: '1954' }
        ],
        explain: 'Ianta (2/1945); Toàn quốc kháng chiến (19/12/1946); Biên giới thu – đông (1950); Điện Biên Phủ (1954).',
        source: 'Đề cương HK1 · Phần I – Câu 7, 29'
      },
      {
        id: 'm-nam-1954-1975',
        title: 'Sự kiện và năm (1954–1975)',
        prompt: 'Ghép mỗi sự kiện với năm diễn ra.',
        pairs: [
          { left: 'Hiệp định Giơnevơ', right: '1954' },
          { left: 'Hội nghị Trung ương 15', right: '1/1959' },
          { left: 'Tổng tiến công Mậu Thân', right: '1968' },
          { left: 'Hiệp định Pari', right: '1973' }
        ],
        explain: 'Giơnevơ (21/7/1954); Hội nghị TW 15 (1/1959); Mậu Thân (1968); Pari (27/1/1973).',
        source: 'Đề cương HK1 · Phần I – Câu 33, 35'
      },
      {
        id: 'm-nam-1975-nay',
        title: 'Sự kiện và năm (1975–nay)',
        prompt: 'Ghép mỗi sự kiện với năm diễn ra.',
        pairs: [
          { left: 'Giải phóng miền Nam', right: '30/4/1975' },
          { left: 'Đổi mới', right: '12/1986' },
          { left: 'Việt Nam gia nhập ASEAN', right: '1995' },
          { left: 'Cộng đồng ASEAN', right: '2015' }
        ],
        explain: 'Miền Nam giải phóng 30/4/1975; Đổi mới từ 12/1986; Việt Nam vào ASEAN năm 1995; Cộng đồng ASEAN ra đời năm 2015.',
        source: 'Đề cương HK1 · Phần I – Câu 43; Phần II – Câu 2'
      },
      {
        id: 'm-nhan-vat',
        title: 'Nhân vật, tổ chức và hành động',
        prompt: 'Ghép mỗi nhân vật hoặc tổ chức với hành động tương ứng.',
        pairs: [
          { left: 'Vua Bảo Đại', right: 'Tuyên bố thoái vị (30/8/1945)' },
          { left: 'Hồ Chí Minh', right: 'Đọc Tuyên ngôn Độc lập' },
          { left: 'Pôn Pốt – Iêng Xa-ri', right: 'Khiêu khích, lấn chiếm biên giới' },
          { left: 'Đảng Lao động Việt Nam', right: 'Lãnh đạo kháng chiến chống Pháp' }
        ],
        explain: 'Bảo Đại thoái vị ngày 30/8/1945, chấm dứt chế độ phong kiến. Hồ Chí Minh đọc Tuyên ngôn Độc lập 2/9/1945. Sau 4/1975, tập đoàn Pôn Pốt – Iêng Xa-ri khiêu khích, lấn chiếm lãnh thổ Việt Nam. Đảng Lao động Việt Nam lãnh đạo kháng chiến chống Pháp.',
        source: 'Đề cương HK1 · Phần I – Câu 21, 38; Phần II – Câu 6'
      },
      {
        id: 'm-chien-dich',
        title: 'Chiến dịch và kết quả',
        prompt: 'Ghép mỗi chiến dịch với kết quả nổi bật.',
        pairs: [
          { left: 'Việt Bắc 1947', right: 'Đánh bại “đánh nhanh thắng nhanh”' },
          { left: 'Biên giới 1950', right: 'Giành thế chủ động ở Bắc Bộ' },
          { left: 'Điện Biên Phủ 1954', right: 'Buộc Pháp ký Giơnevơ' },
          { left: '“Điện Biên Phủ trên không” 1972', right: 'Buộc Mỹ ký Pari' }
        ],
        explain: 'Việt Bắc 1947 làm phá sản âm mưu “đánh nhanh thắng nhanh”; Biên giới 1950 giành thế chủ động trên chiến trường chính Bắc Bộ; Điện Biên Phủ 1954 buộc Pháp ký Giơnevơ; “Điện Biên Phủ trên không” 1972 buộc Mỹ ký Hiệp định Pari.',
        source: 'Đề cương HK1 · Phần I – Câu 29, 36, 42'
      },
      {
        id: 'm-hiep-dinh',
        title: 'Hiệp định và phạm vi',
        prompt: 'Ghép mỗi hiệp định, văn kiện với phạm vi hoặc nội dung.',
        pairs: [
          { left: 'Giơnevơ 1954', right: 'Đông Dương' },
          { left: 'Pari 1973', right: 'Việt Nam' },
          { left: 'Hiến chương 1945', right: 'Liên hợp quốc' },
          { left: 'Cộng đồng ASEAN 2015', right: 'Ba trụ cột hợp tác' }
        ],
        explain: 'Hiệp định Giơnevơ 1954 về Đông Dương; Hiệp định Pari 1973 về Việt Nam; Hiến chương 1945 là văn kiện của LHQ; Cộng đồng ASEAN (2015) hợp tác trên ba trụ cột: kinh tế, chính trị – an ninh, văn hóa – xã hội.',
        source: 'Đề cương HK1 · Phần I – Câu 30; Phần II – Câu 2'
      },
      {
        id: 'm-xu-the',
        title: 'Xu thế và nội dung',
        prompt: 'Ghép mỗi xu thế của thế giới sau Chiến tranh lạnh với nội dung.',
        pairs: [
          { left: 'Đa cực', right: 'Nhiều trung tâm quyền lực' },
          { left: 'Toàn cầu hóa', right: 'Liên kết kinh tế xuyên quốc gia' },
          { left: 'Đối thoại, hợp tác', right: 'Tránh xung đột trực tiếp' },
          { left: 'Lấy kinh tế làm trọng tâm', right: 'Ưu tiên phát triển kinh tế' }
        ],
        explain: 'Sau Chiến tranh lạnh, thế giới phát triển theo xu thế đa cực, toàn cầu hóa, đối thoại – hợp tác và lấy phát triển kinh tế làm trọng tâm.',
        source: 'Đề cương HK1 · Phần I – Câu 11, 12, 13'
      },
      {
        id: 'm-y-nghia',
        title: 'Mốc và ý nghĩa',
        prompt: 'Ghép mỗi mốc lịch sử với ý nghĩa tương ứng.',
        pairs: [
          { left: 'Cách mạng tháng Tám', right: 'Mở ra kỉ nguyên độc lập, tự do' },
          { left: 'Điện Biên Phủ 1954', right: 'Kết thúc thắng lợi kháng chiến chống Pháp' },
          { left: 'Hiệp định Pari 1973', right: '“Đánh cho Mỹ cút”' },
          { left: '30/4/1975', right: 'Thống nhất đất nước' }
        ],
        explain: 'Cách mạng tháng Tám mở ra kỉ nguyên độc lập, tự do. Điện Biên Phủ 1954 kết thúc thắng lợi kháng chiến chống Pháp. Hiệp định Pari 1973 hoàn thành mục tiêu “đánh cho Mỹ cút”. 30/4/1975 thống nhất đất nước.',
        source: 'Đề cương HK1 · Phần I – Câu 22; Phần II – Câu 8'
      }
    ],

    /* ------------------------------------------------------------------
       THỬ THÁCH 3: ĐÚNG HAY SAI
       answer: true = Đúng, false = Sai (theo đáp án đề cương).
       ------------------------------------------------------------------ */
    tf: [
      {
        id: 'tf-hien-chuong',
        label: 'Hiến chương LHQ',
        statement: 'Hiến chương Liên hợp quốc được thông qua tại Hội nghị Ianta (2/1945).',
        answer: false,
        explain: 'Hiến chương LHQ được thông qua tại Hội nghị Xan Phranxixco (26/6/1945) và có hiệu lực từ 24/10/1945. Ianta là hội nghị của Mỹ – Anh – Liên Xô bàn về trật tự thế giới sau chiến tranh.',
        source: 'Đề cương HK1 · Phần I – Câu 1'
      },
      {
        id: 'tf-vn-149',
        label: 'Việt Nam và LHQ',
        statement: 'Việt Nam là thành viên thứ 149 của Liên hợp quốc.',
        answer: true,
        explain: 'Việt Nam gia nhập Liên hợp quốc ngày 20/9/1977 và là thành viên thứ 149.',
        source: 'Đề cương HK1 · Phần I – Câu 4'
      },
      {
        id: 'tf-hdba',
        label: 'Hội đồng Bảo an',
        statement: 'Hội đồng Bảo an là một trong những cơ quan trọng yếu nhất của Liên hợp quốc theo Hiến chương 1945.',
        answer: true,
        explain: 'Hiến chương 1945 quy định Liên hợp quốc có các cơ quan chính, trong đó Hội đồng Bảo an giữ vai trò trọng yếu trong duy trì hòa bình và an ninh quốc tế.',
        source: 'Đề cương HK1 · Phần I – Câu 3'
      },
      {
        id: 'tf-muc-tieu-lhq',
        label: 'Mục tiêu LHQ',
        statement: 'Mục tiêu của Liên hợp quốc là duy trì hòa bình và an ninh quốc phòng cho tất cả các quốc gia.',
        answer: false,
        explain: 'Mục tiêu đúng là duy trì hòa bình và an ninh quốc tế, không phải “an ninh quốc phòng” của từng quốc gia. Đây là bẫy thay đổi một cụm từ trong tư liệu.',
        source: 'Đề cương HK1 · Phần II – Câu 1a'
      },
      {
        id: 'tf-phap-luat',
        label: 'Giải quyết tranh chấp',
        statement: 'Liên hợp quốc giải quyết các tranh chấp quốc tế bằng pháp luật của từng quốc gia.',
        answer: false,
        explain: 'LHQ giải quyết tranh chấp bằng biện pháp hòa bình, theo đúng nguyên tắc của công lí và pháp luật quốc tế — không phải pháp luật riêng của từng quốc gia.',
        source: 'Đề cương HK1 · Phần II – Câu 1c'
      },
      {
        id: 'tf-asean-3-tru-cot',
        label: 'Ba trụ cột ASEAN',
        statement: 'ASEAN hợp tác trên ba trụ cột: kinh tế, chính trị – an ninh, văn hóa – xã hội.',
        answer: true,
        explain: 'Ba trụ cột hợp tác của ASEAN là kinh tế, chính trị – an ninh và văn hóa – xã hội. Đây cũng là ba trụ cột của Cộng đồng ASEAN (2015).',
        source: 'Đề cương HK1 · Phần II – Câu 2a'
      },
      {
        id: 'tf-asean-chenh-lech',
        label: 'Cộng đồng ASEAN',
        statement: 'Cộng đồng ASEAN (2015) đã xóa bỏ hoàn toàn sự chênh lệch về trình độ phát triển giữa các nước thành viên.',
        answer: false,
        explain: 'Cộng đồng ASEAN ra đời năm 2015 nhưng sự chênh lệch trình độ phát triển giữa các thành viên vẫn còn. Từ “hoàn toàn” là dấu hiệu nhận biết câu sai.',
        source: 'Đề cương HK1 · Phần II – Câu 2d'
      },
      {
        id: 'tf-campuchia',
        label: 'Campuchia và ASEAN',
        statement: 'Campuchia trở thành thành viên thứ 10 của ASEAN năm 1999.',
        answer: true,
        explain: 'Năm 1999, Campuchia được kết nạp và trở thành thành viên thứ 10 của ASEAN.',
        source: 'Đề cương HK1 · Phần I – Câu 17'
      },
      {
        id: 'tf-asean-muc-tieu',
        label: 'Mục tiêu ASEAN',
        statement: 'Một trong những mục tiêu quan trọng của ASEAN là thúc đẩy hòa bình và ổn định khu vực.',
        answer: true,
        explain: 'Thúc đẩy hòa bình và ổn định khu vực là một trong những mục tiêu quan trọng của ASEAN.',
        source: 'Đề cương HK1 · Phần I – Câu 19'
      },
      {
        id: 'tf-da-cuc',
        label: 'Sau Chiến tranh lạnh',
        statement: 'Chiến tranh lạnh kết thúc năm 1991, sau đó thế giới chuyển sang xu thế đa cực, nhiều trung tâm.',
        answer: true,
        explain: 'Từ sau khi Chiến tranh lạnh kết thúc (1991), thế giới phát triển theo xu thế đa cực, nhiều trung tâm.',
        source: 'Đề cương HK1 · Phần I – Câu 11'
      },
      {
        id: 'tf-suc-manh',
        label: 'Trật tự mới',
        statement: 'Sau Chiến tranh lạnh, các cường quốc xác lập trật tự thế giới mới chủ yếu bằng sức mạnh quân sự.',
        answer: false,
        explain: 'Nhân tố quyết định là sức mạnh tổng hợp của quốc gia, trong đó kinh tế vẫn là trụ cột — không phải chỉ dựa vào sức mạnh quân sự.',
        source: 'Đề cương HK1 · Phần I – Câu 15'
      },
      {
        id: 'tf-thoi-co',
        label: 'Thời cơ tháng Tám',
        statement: 'Thời cơ “ngàn năm có một” của Cách mạng tháng Tám tồn tại từ khi Nhật đầu hàng Đồng minh đến trước khi quân Đồng minh vào Đông Dương.',
        answer: true,
        explain: 'Đây chính là khoảng thời gian “ngàn năm có một”: quân Nhật đã đầu hàng nhưng quân Đồng minh chưa vào Đông Dương giải giáp.',
        source: 'Đề cương HK1 · Phần II – Câu 3d'
      },
      {
        id: 'tf-ki-nguyen',
        label: 'Ý nghĩa tháng Tám',
        statement: 'Cách mạng tháng Tám năm 1945 đã mở ra kỉ nguyên độc lập, thống nhất cho lịch sử Việt Nam.',
        answer: false,
        explain: 'Cách mạng tháng Tám mở ra kỉ nguyên độc lập, tự do. Thắng lợi mùa Xuân 1975 mới hoàn thành thống nhất đất nước.',
        source: 'Đề cương HK1 · Phần II – Câu 4b'
      },
      {
        id: 'tf-thang-muoi',
        label: 'Hai cuộc cách mạng',
        statement: 'Cách mạng tháng Tám và Cách mạng tháng Mười Nga đều là những cuộc cách mạng giải phóng dân tộc điển hình.',
        answer: false,
        explain: 'Cách mạng tháng Mười Nga là cách mạng xã hội chủ nghĩa, không phải cách mạng giải phóng dân tộc. Cách mạng tháng Tám là cuộc cách mạng giải phóng dân tộc điển hình.',
        source: 'Đề cương HK1 · Phần II – Câu 4d'
      },
      {
        id: 'tf-viet-bac',
        label: 'Việt Bắc 1947',
        statement: 'Chiến thắng Việt Bắc thu – đông 1947 là một trong những thắng lợi quân sự to lớn của kháng chiến chống Pháp.',
        answer: true,
        explain: 'Chiến thắng Việt Bắc thu – đông 1947 là một trong những thắng lợi quân sự to lớn, đánh bại âm mưu “đánh nhanh thắng nhanh” của Pháp.',
        source: 'Đề cương HK1 · Phần II – Câu 5a'
      },
      {
        id: 'tf-dbp-ket-thuc',
        label: 'Điện Biên Phủ 1954',
        statement: 'Chiến thắng Điện Biên Phủ năm 1954 đã kết thúc hoàn toàn nhiệm vụ kháng chiến và kiến quốc của cách mạng Việt Nam.',
        answer: false,
        explain: 'Điện Biên Phủ kết thúc thắng lợi cuộc kháng chiến chống Pháp, nhưng nhiệm vụ kiến quốc vẫn tiếp tục. Cách mạng Việt Nam còn phải hoàn thành giải phóng miền Nam, thống nhất đất nước.',
        source: 'Đề cương HK1 · Phần II – Câu 5b'
      },
      {
        id: 'tf-dbp-gionevo',
        label: 'Điện Biên Phủ và Giơnevơ',
        statement: 'Điện Biên Phủ là trận thắng quyết định, buộc thực dân Pháp phải ký Hiệp định Giơnevơ năm 1954 về Đông Dương.',
        answer: true,
        explain: 'Thắng lợi Điện Biên Phủ đã đập tan kế hoạch Na-va, buộc Pháp ký Hiệp định Giơnevơ ngày 21/7/1954 về Đông Dương.',
        source: 'Đề cương HK1 · Phần II – Câu 5c'
      },
      {
        id: 'tf-tw15',
        label: 'Hội nghị TW 15',
        statement: 'Hội nghị Trung ương 15 (1/1959) quyết định đấu tranh chính trị kết hợp đấu tranh vũ trang để giành chính quyền.',
        answer: true,
        explain: 'Hội nghị TW 15 (1/1959) xác định con đường cách mạng miền Nam là đấu tranh chính trị kết hợp với đấu tranh vũ trang để giành chính quyền.',
        source: 'Đề cương HK1 · Phần I – Câu 33'
      },
      {
        id: 'tf-ke-hoach-1975',
        label: 'Kế hoạch 1975–1976',
        statement: 'Cuối năm 1974 – đầu năm 1975, Bộ Chính trị đề ra kế hoạch giải phóng miền Nam trong hai năm 1975–1976.',
        answer: true,
        explain: 'Bộ Chính trị chủ trương giải phóng miền Nam trong hai năm 1975–1976, đồng thời nhấn mạnh tranh thủ thời cơ giải phóng sớm nếu có.',
        source: 'Đề cương HK1 · Phần I – Câu 34'
      },
      {
        id: 'tf-my-cut',
        label: 'Hiệp định Pari',
        statement: 'Hiệp định Pari 1973 đánh dấu việc thực hiện mục tiêu “đánh cho Mỹ cút”.',
        answer: true,
        explain: 'Hiệp định Pari về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam (27/1/1973) đánh dấu thắng lợi của mục tiêu “đánh cho Mỹ cút”.',
        source: 'Đề cương HK1 · Phần II – Câu 8b'
      },
      {
        id: 'tf-bat-dau-my',
        label: 'Bắt đầu kháng chiến chống Mỹ',
        statement: 'Cuộc kháng chiến chống Mỹ, cứu nước của quân dân Việt Nam bắt đầu từ giữa thế kỷ XIX.',
        answer: false,
        explain: 'Cuộc kháng chiến chống Mỹ diễn ra từ 1954 đến 1975. Giữa thế kỷ XIX là thời kỳ thực dân Pháp xâm lược Việt Nam.',
        source: 'Đề cương HK1 · Phần II – Câu 8a'
      },
      {
        id: 'tf-yeu-to-duy-nhat',
        label: 'Ý nghĩa quốc tế',
        statement: 'Thắng lợi của cuộc kháng chiến chống Mỹ là yếu tố duy nhất quyết định sự phát triển của phong trào giải phóng dân tộc trên thế giới.',
        answer: false,
        explain: 'Thắng lợi của Việt Nam góp phần quan trọng vào phong trào giải phóng dân tộc, nhưng không phải “yếu tố duy nhất”. Các từ “duy nhất”, “hoàn toàn”, “tất cả” thường là bẫy.',
        source: 'Đề cương HK1 · Phần II – Câu 8d'
      },
      {
        id: 'tf-doi-moi',
        label: 'Đại hội VI',
        statement: 'Đại hội VI (12/1986) đề ra đường lối Đổi mới, lấy phát triển kinh tế làm trọng điểm.',
        answer: true,
        explain: 'Đường lối Đổi mới được đề ra từ tháng 12/1986, lấy phát triển kinh tế làm trọng tâm, phù hợp với xu thế lấy kinh tế làm trọng điểm của thế giới.',
        source: 'Đề cương HK1 · Phần I – Câu 43, 45'
      },
      {
        id: 'tf-thanh-tuu',
        label: 'Thành tựu Đổi mới',
        statement: 'Một thành tựu của công cuộc Đổi mới là Việt Nam trở thành quốc gia đạt giá trị xuất khẩu nông nghiệp lớn nhất thế giới.',
        answer: false,
        explain: 'Đây là phương án không phải thành tựu trong đề cương. Các thành tựu đúng gồm: hình thành hệ thống quan điểm lí luận về Đổi mới, tăng trưởng kinh tế khoảng 7%/năm, giáo dục – khoa học công nghệ tiến bộ.',
        source: 'Đề cương HK1 · Phần I – Câu 46'
      },
      {
        id: 'tf-pol-pot',
        label: 'Biên giới Tây Nam',
        statement: 'Sau khi lên nắm quyền (4/1975), tập đoàn Pôn Pốt – Iêng Xa-ri tiến hành khiêu khích, lấn chiếm lãnh thổ Việt Nam.',
        answer: true,
        explain: 'Sau 4/1975, tập đoàn Pôn Pốt – Iêng Xa-ri – Khiêu Xăm-phon khiêu khích, lấn chiếm lãnh thổ Việt Nam, buộc nhân dân ta tiến hành cuộc chiến tranh bảo vệ biên giới Tây Nam.',
        source: 'Đề cương HK1 · Phần I – Câu 38'
      },
      {
        id: 'tf-bien-dong',
        label: 'Biển Đông',
        statement: 'Để bảo vệ chủ quyền Biển Đông, Việt Nam chủ động tấn công vũ trang.',
        answer: false,
        explain: 'Việt Nam không chủ động tấn công vũ trang. Các biện pháp được áp dụng là tuyên truyền chủ quyền biển, đảo; đàm phán ngoại giao; xây dựng lực lượng quản lý biển.',
        source: 'Đề cương HK1 · Phần I – Câu 41'
      },
      {
        id: 'tf-bien-gioi-bac',
        label: 'Biên giới phía Bắc',
        statement: 'Cuộc chiến tranh bảo vệ biên giới phía Bắc (1979–1989) diễn ra trên các tỉnh biên giới từ Quảng Ninh đến Lai Châu.',
        answer: true,
        explain: 'Cuộc chiến tranh bảo vệ biên giới phía Bắc diễn ra trong những năm 1979–1989, trên địa bàn các tỉnh biên giới từ Quảng Ninh đến Lai Châu.',
        source: 'Đề cương HK1 · Phần I – Câu 39'
      },
      {
        id: 'tf-doi-ngoai',
        label: 'Đối ngoại thời Đổi mới',
        statement: 'Trong đường lối Đổi mới (12/1986), Đảng chủ trương đối ngoại hòa bình, hữu nghị, hợp tác.',
        answer: true,
        explain: 'Đường lối đổi mới đất nước từ tháng 12/1986 chủ trương thực hiện chính sách đối ngoại hòa bình, hữu nghị, hợp tác.',
        source: 'Đề cương HK1 · Phần I – Câu 44'
      }
    ],

    /* ------------------------------------------------------------------
       Ô ĐẶC BIỆT: 3 lá bài úp, chọn 1
       effect: points | double | shield | heal
       ------------------------------------------------------------------ */
    lucky: [
      {
        id: 'l-trong-dong',
        title: 'Trống đồng Đông Sơn',
        icon: '🥁',
        text: 'Nhịp trống vang lên, cả hành trình như được tiếp thêm sức mạnh.',
        effect: 'points',
        points: 120
      },
      {
        id: 'l-but-tich',
        title: 'Bút tích Hồ Chủ tịch',
        icon: '✍️',
        text: '“Dù khó khăn gian khổ đến mấy, nhân dân ta nhất định sẽ hoàn toàn thắng lợi.”',
        effect: 'points',
        points: 160
      },
      {
        id: 'l-mui-ten',
        title: 'Mũi tên Thăng Long',
        icon: '🏹',
        text: 'Thử thách tiếp theo sẽ được tính điểm gấp đôi.',
        effect: 'double'
      },
      {
        id: 'l-la-chan',
        title: 'Lá chắn Lạc Hồng',
        icon: '🛡️',
        text: 'Lần trả lời sai tiếp theo sẽ không mất trái tim.',
        effect: 'shield'
      },
      {
        id: 'l-gieng-nuoc',
        title: 'Giếng nước làng cổ',
        icon: '💧',
        text: 'Một ngụm nước mát, hồi lại 1 trái tim (nếu đang đầy tim sẽ nhận 80 điểm).',
        effect: 'heal'
      },
      {
        id: 'l-xuc-xac',
        title: 'Xúc xắc cổ',
        icon: '🎲',
        text: 'Vận may mỉm cười — nhận ngay 90 điểm.',
        effect: 'points',
        points: 90
      }
    ],

    /* ------------------------------------------------------------------
       SỔ TAY ÔN NHANH
       ------------------------------------------------------------------ */
    notebook: [
      {
        id: 'moc-vang',
        title: 'Mốc vàng',
        icon: '🕰️',
        items: [
          '2/1945 — Hội nghị Ianta (Mỹ – Anh – Liên Xô).',
          '26/6/1945 — Hiến chương LHQ được thông qua tại Xan Phranxixco.',
          '24/10/1945 — Liên hợp quốc chính thức hoạt động.',
          '2/9/1945 — Tuyên ngôn Độc lập, nước Việt Nam Dân chủ Cộng hòa ra đời.',
          '19/12/1946 — Toàn quốc kháng chiến.',
          '1947 — Việt Bắc; 1950 — Biên giới; 1954 — Điện Biên Phủ.',
          '21/7/1954 — Hiệp định Giơnevơ về Đông Dương.',
          '1/1959 — Hội nghị Trung ương 15; 1960 — Đồng khởi.',
          '1968 — Mậu Thân; 12/1972 — “Điện Biên Phủ trên không”.',
          '27/1/1973 — Hiệp định Pari; 30/4/1975 — thống nhất đất nước.',
          '12/1986 — Đổi mới; 1995 — Việt Nam gia nhập ASEAN; 2015 — Cộng đồng ASEAN.'
        ],
        tip: 'Nhóm mốc theo cụm: 45 – 46 – 47 – 50 – 54 (chống Pháp); 59 – 60 – 68 – 72 – 73 – 75 (chống Mỹ); 86 – 95 – 2015 (Đổi mới và hội nhập).'
      },
      {
        id: 'lien-hop-quoc',
        title: 'Liên hợp quốc',
        icon: '🌐',
        items: [
          'Hoàn cảnh: sau Chiến tranh thế giới thứ hai, các nước Đồng minh thống nhất thành lập LHQ.',
          'Hiến chương được thông qua tại Hội nghị Xan Phranxixco (26/6/1945), có hiệu lực 24/10/1945.',
          'Mục tiêu: duy trì hòa bình và an ninh quốc tế; thúc đẩy quan hệ hữu nghị; hợp tác quốc tế; là trung tâm điều hòa các nỗ lực quốc gia.',
          'Nguyên tắc: bình đẳng chủ quyền; không đe dọa hoặc sử dụng vũ lực; giải quyết tranh chấp bằng biện pháp hòa bình; không can thiệp vào công việc nội bộ.',
          'Cơ quan chính: Đại hội đồng, Hội đồng Bảo an, Ban Thư ký, Hội đồng Kinh tế – Xã hội, Tòa án Quốc tế.',
          'Vai trò: giữ hòa bình, giải quyết xung đột, thúc đẩy phát triển và quyền con người.',
          'Việt Nam: thành viên thứ 149 (20/9/1977).'
        ],
        tip: 'Phân biệt: Ianta (2/1945) bàn trật tự sau chiến tranh; Xan Phranxixco (26/6/1945) thông qua Hiến chương LHQ.'
      },
      {
        id: 'trat-tu-the-gioi',
        title: 'Trật tự thế giới',
        icon: '🌍',
        items: [
          'Ianta (2/1945): Mỹ – Anh – Liên Xô phân chia phạm vi ảnh hưởng, xác lập trật tự hai cực.',
          'Ở châu Âu, miền Đông Đức do quân đội Liên Xô chiếm đóng.',
          'Trung Quốc cần trở thành quốc gia thống nhất và dân chủ.',
          'Chiến tranh lạnh kéo dài từ 1947 đến 1991.',
          'Sau 1991: đa cực, nhiều trung tâm; đối thoại – hợp tác; lấy phát triển kinh tế làm trọng tâm; toàn cầu hóa.',
          'Nhân tố quyết định vị thế quốc gia: sức mạnh tổng hợp, trong đó kinh tế là trụ cột.'
        ],
        tip: 'Câu hỏi “không phải xu thế” thường dùng các cụm sai như “đa quốc gia, đa bản sắc văn hóa”.'
      },
      {
        id: 'asean',
        title: 'ASEAN',
        icon: '🤝',
        items: [
          'Thành lập: 8/8/1967 tại Băng Cốc (Thái Lan) với 5 nước sáng lập.',
          'Điều kiện tiên quyết: các quốc gia đều giành được độc lập.',
          'Mục tiêu: thúc đẩy hòa bình, ổn định khu vực; hợp tác kinh tế, văn hóa – xã hội.',
          'Kết nạp: Việt Nam (1995), Lào và Myanmar (1997), Campuchia (1999) — thành viên thứ 10.',
          'Cộng đồng ASEAN (2015): ba trụ cột kinh tế, chính trị – an ninh, văn hóa – xã hội.',
          'Nguyên tắc: đồng thuận, không can thiệp, giải quyết tranh chấp bằng biện pháp hòa bình.'
        ],
        tip: 'Nhớ nhanh: 1967 thành lập – 1995 Việt Nam – 1999 Campuchia – 2015 Cộng đồng ASEAN.'
      },
      {
        id: 'vn-1945-1954',
        title: 'Việt Nam 1945–1954',
        icon: '🇻🇳',
        items: [
          'Cách mạng tháng Tám: thời cơ khi Nhật đầu hàng Đồng minh; Hà Nội khởi nghĩa 19/8; Tuyên ngôn Độc lập 2/9.',
          'Ý nghĩa: lật đổ ách thống trị thực dân và chế độ phong kiến, mở ra kỉ nguyên độc lập, tự do.',
          'Kháng chiến chống Pháp: toàn dân, toàn diện, trường kỳ, tự lực cánh sinh.',
          'Việt Bắc 1947 — Biên giới 1950 — Đông – Xuân 1953–1954 — Điện Biên Phủ 1954.',
          'Hiệp định Giơnevơ 21/7/1954: kết thúc chiến tranh, Pháp rút quân; miền Bắc được giải phóng.',
          'Cải cách ruộng đất 1954–1956: mục tiêu “người cày có ruộng”.'
        ],
        tip: 'Điện Biên Phủ là trận quyết định, nhưng Hiệp định Giơnevơ mới là mốc kết thúc chiến tranh chống Pháp.'
      },
      {
        id: 'vn-1954-1975',
        title: 'Việt Nam 1954–1975',
        icon: '✊',
        items: [
          '1954–1958: đấu tranh chống chế độ Mỹ – Diệm, giữ gìn và phát triển lực lượng cách mạng.',
          'Hội nghị TW 15 (1/1959): đấu tranh chính trị kết hợp đấu tranh vũ trang.',
          'Đồng khởi (1959–1960); chiến tranh đặc biệt (1961–1965); chiến tranh cục bộ (1965–1968); Việt Nam hóa chiến tranh (1969–1973).',
          'Mậu Thân 1968; “Điện Biên Phủ trên không” 12/1972; Hiệp định Pari 27/1/1973.',
          '30/4/1975 — Chiến dịch Hồ Chí Minh toàn thắng, miền Nam giải phóng.',
          'Ý nghĩa: kết thúc 30 năm chiến tranh, mở ra kỉ nguyên độc lập, thống nhất, cả nước đi lên chủ nghĩa xã hội.'
        ],
        tip: 'Hiệp định Pari 1973 là “đánh cho Mỹ cút”; 30/4/1975 là “đánh cho ngụy nhào”.'
      },
      {
        id: 'vn-1975-nay',
        title: 'Việt Nam 1975–nay',
        icon: '🚀',
        items: [
          '30/4/1975: thống nhất đất nước, cả nước đi lên chủ nghĩa xã hội.',
          '1975–1979: chiến tranh bảo vệ biên giới Tây Nam.',
          '1979–1989: chiến tranh bảo vệ biên giới phía Bắc, từ Quảng Ninh đến Lai Châu.',
          'Biển Đông: bảo vệ chủ quyền bằng biện pháp hòa bình, đàm phán ngoại giao, xây dựng lực lượng quản lý biển.',
          '12/1986: Đổi mới — lấy phát triển kinh tế làm trọng điểm; đối ngoại hòa bình, hữu nghị, hợp tác.',
          'Thành tựu: tăng trưởng khoảng 7%/năm, giáo dục – khoa học công nghệ tiến bộ, hình thành lí luận về Đổi mới.',
          'Hội nhập: ASEAN 1995, Cộng đồng ASEAN 2015.'
        ],
        tip: 'Đổi mới không phải “đóng cửa” mà là mở rộng hợp tác, hội nhập trên cơ sở độc lập, tự chủ.'
      },
      {
        id: 'meo-nho',
        title: 'Mẹo nhớ nhanh',
        icon: '💡',
        items: [
          'Ianta: ba cường quốc Mỹ – Anh – Xô.',
          'Hiến chương LHQ: Xan Phranxixco, không phải Ianta.',
          'Việt Nam: thành viên thứ 149 của LHQ.',
          'Tháng 8: 19 Hà Nội – 23 Huế – 25 Sài Gòn – 30 Bảo Đại thoái vị – 2/9 Tuyên ngôn.',
          'Chống Pháp: 46 Toàn quốc – 47 Việt Bắc – 50 Biên giới – 54 Điện Biên.',
          'Chống Mỹ: 59 TW15 – 60 Đồng khởi – 68 Mậu Thân – 72 ĐBP trên không – 73 Pari – 75 Giải phóng.',
          'Đổi mới: 86 – 95 – 2015 (Đổi mới – ASEAN – Cộng đồng ASEAN).',
          'Bẫy Đúng/Sai: các từ “duy nhất”, “hoàn toàn”, “tất cả”, “chủ yếu bằng quân sự” thường đi với câu sai.'
        ],
        tip: 'Khi gặp câu Đúng/Sai, gạch chân các từ chỉ mức độ tuyệt đối trước khi quyết định.'
      }
    ]
  };
})();
