/* ==========================================================================
   TRẮC NGHIỆM LỊCH SỬ 12 — ngân hàng câu hỏi ABCD
   Nguồn: Đề cương ôn tập HK1 môn Lịch sử, khối 12, năm học 2026–2027
   (THPT Chuyên Lê Quý Đôn) và bảng đáp án chính thức.
   Mỗi câu có 4 lựa chọn, answer là chỉ số 0–3 của đáp án đúng.
   ========================================================================== */
(function () {
  'use strict';

  window.LS_QUIZ = {
    meta: {
      title: 'Trắc nghiệm Lịch sử 12',
      subtitle: '40 câu hỏi ABCD · HK1 2026–2027',
      duration: 45 * 60,
      passScore: 5,
      source: 'Đề cương ôn tập HK1 môn Lịch sử – Khối 12, năm học 2026–2027 (THPT Chuyên Lê Quý Đôn)'
    },

    questions: [
      /* ---------------- THẾ GIỚI & LIÊN HỢP QUỐC ---------------- */
      {
        id: 'q01',
        topic: 'Thế giới & LHQ',
        question: 'Hội nghị Ianta (2/1945) có sự tham gia của những cường quốc nào?',
        options: [
          'Mỹ, Anh, Liên Xô',
          'Mỹ, Anh, Pháp',
          'Anh, Pháp, Liên Xô',
          'Mỹ, Pháp, Trung Quốc'
        ],
        answer: 0,
        explain: 'Hội nghị Ianta (2/1945) do ba cường quốc Mỹ – Anh – Liên Xô tổ chức, bàn về việc phân chia phạm vi ảnh hưởng và xác lập trật tự thế giới sau Chiến tranh thế giới thứ hai.',
        source: 'Đề cương HK1 · Trật tự thế giới sau 1945'
      },
      {
        id: 'q02',
        topic: 'Thế giới & LHQ',
        question: 'Hiến chương Liên hợp quốc được thông qua tại hội nghị nào?',
        options: [
          'Hội nghị Ianta',
          'Hội nghị Xan Phranxixco',
          'Hội nghị Pốtxđam',
          'Hội nghị Niu Oóc'
        ],
        answer: 1,
        explain: 'Hiến chương Liên hợp quốc được thông qua tại Hội nghị Xan Phranxixco (26/6/1945), không phải tại Hội nghị Ianta. Đây là bẫy thường gặp khi ôn thi.',
        source: 'Đề cương HK1 · Liên hợp quốc'
      },
      {
        id: 'q03',
        topic: 'Thế giới & LHQ',
        question: 'Liên hợp quốc chính thức hoạt động từ ngày nào?',
        options: [
          '26/6/1945',
          '24/10/1945',
          '2/9/1945',
          '20/9/1977'
        ],
        answer: 1,
        explain: 'Hiến chương LHQ được thông qua ngày 26/6/1945 và có hiệu lực từ ngày 24/10/1945 — ngày Liên hợp quốc chính thức hoạt động.',
        source: 'Đề cương HK1 · Liên hợp quốc'
      },
      {
        id: 'q04',
        topic: 'Thế giới & LHQ',
        question: 'Mục tiêu quan trọng nhất của Liên hợp quốc là gì?',
        options: [
          'Duy trì hòa bình và an ninh quốc tế',
          'Thúc đẩy chiến tranh giải phóng dân tộc',
          'Phân chia phạm vi ảnh hưởng giữa các cường quốc',
          'Xóa bỏ hoàn toàn chủ nghĩa thực dân'
        ],
        answer: 0,
        explain: 'Liên hợp quốc ra đời nhằm duy trì hòa bình và an ninh quốc tế, thúc đẩy quan hệ hữu nghị, hợp tác quốc tế và trở thành trung tâm điều hòa các nỗ lực quốc gia. Phân chia phạm vi ảnh hưởng là nội dung của Hội nghị Ianta.',
        source: 'Đề cương HK1 · Liên hợp quốc'
      },
      {
        id: 'q05',
        topic: 'Thế giới & LHQ',
        question: 'Việt Nam gia nhập Liên hợp quốc năm nào và là thành viên thứ bao nhiêu?',
        options: [
          'Năm 1975 – thành viên thứ 149',
          'Năm 1977 – thành viên thứ 149',
          'Năm 1977 – thành viên thứ 150',
          'Năm 1995 – thành viên thứ 149'
        ],
        answer: 1,
        explain: 'Việt Nam gia nhập Liên hợp quốc ngày 20/9/1977 và là thành viên thứ 149 của tổ chức này.',
        source: 'Đề cương HK1 · Liên hợp quốc'
      },
      {
        id: 'q06',
        topic: 'Thế giới & LHQ',
        question: 'Chiến tranh lạnh kéo dài từ năm nào đến năm nào?',
        options: [
          '1945–1991',
          '1947–1991',
          '1947–1989',
          '1954–1975'
        ],
        answer: 1,
        explain: 'Chiến tranh lạnh kéo dài từ năm 1947 đến năm 1991. Sau 1991, thế giới chuyển sang xu thế đa cực, nhiều trung tâm.',
        source: 'Đề cương HK1 · Trật tự thế giới sau 1945'
      },
      {
        id: 'q07',
        topic: 'Thế giới & LHQ',
        question: 'Sau khi Chiến tranh lạnh kết thúc, thế giới phát triển theo xu thế nào?',
        options: [
          'Hai cực đối đầu',
          'Đa cực, nhiều trung tâm',
          'Một cực duy nhất',
          'Quay trở lại trật tự Ianta'
        ],
        answer: 1,
        explain: 'Sau 1991, thế giới phát triển theo xu thế đa cực, nhiều trung tâm; các nước đối thoại, hợp tác và lấy phát triển kinh tế làm trọng tâm.',
        source: 'Đề cương HK1 · Trật tự thế giới sau 1945'
      },
      {
        id: 'q08',
        topic: 'Thế giới & LHQ',
        question: 'Nhân tố quyết định vị thế của một quốc gia sau Chiến tranh lạnh là gì?',
        options: [
          'Sức mạnh quân sự',
          'Sức mạnh tổng hợp, trong đó kinh tế là trụ cột',
          'Diện tích lãnh thổ',
          'Số lượng vũ khí hạt nhân'
        ],
        answer: 1,
        explain: 'Sau Chiến tranh lạnh, sức mạnh tổng hợp của quốc gia — trong đó kinh tế vẫn là trụ cột — là nhân tố quyết định vị thế, không phải chỉ dựa vào sức mạnh quân sự.',
        source: 'Đề cương HK1 · Trật tự thế giới sau 1945'
      },

      /* ---------------- ASEAN ---------------- */
      {
        id: 'q09',
        topic: 'ASEAN',
        question: 'ASEAN được thành lập vào thời gian nào và ở đâu?',
        options: [
          '8/8/1967 tại Băng Cốc',
          '8/8/1967 tại Xingapo',
          '8/8/1976 tại Bali',
          '8/8/1995 tại Băng Cốc'
        ],
        answer: 0,
        explain: 'ASEAN thành lập ngày 8/8/1967 tại Băng Cốc (Thái Lan) với 5 nước sáng lập: Inđônêxia, Malaysia, Philippin, Xingapo và Thái Lan.',
        source: 'Đề cương HK1 · ASEAN'
      },
      {
        id: 'q10',
        topic: 'ASEAN',
        question: 'Việt Nam trở thành thành viên của ASEAN năm nào?',
        options: [
          '1995',
          '1997',
          '1999',
          '2015'
        ],
        answer: 0,
        explain: 'Việt Nam gia nhập ASEAN năm 1995. Lào và Myanmar gia nhập năm 1997; Campuchia gia nhập năm 1999.',
        source: 'Đề cương HK1 · ASEAN'
      },
      {
        id: 'q11',
        topic: 'ASEAN',
        question: 'Campuchia trở thành thành viên thứ 10 của ASEAN năm nào?',
        options: [
          '1995',
          '1997',
          '1999',
          '2015'
        ],
        answer: 2,
        explain: 'Năm 1999, Campuchia được kết nạp và trở thành thành viên thứ 10 của ASEAN.',
        source: 'Đề cương HK1 · ASEAN'
      },
      {
        id: 'q12',
        topic: 'ASEAN',
        question: 'Cộng đồng ASEAN (2015) hợp tác trên ba trụ cột nào?',
        options: [
          'Kinh tế, chính trị – an ninh, văn hóa – xã hội',
          'Quân sự, kinh tế, ngoại giao',
          'Chính trị, quân sự, văn hóa',
          'Kinh tế, giáo dục, y tế'
        ],
        answer: 0,
        explain: 'Cộng đồng ASEAN ra đời năm 2015, hợp tác trên ba trụ cột: kinh tế, chính trị – an ninh và văn hóa – xã hội.',
        source: 'Đề cương HK1 · ASEAN'
      },

      /* ---------------- VIỆT NAM 1945–1954 ---------------- */
      {
        id: 'q13',
        topic: 'Việt Nam 1945–1954',
        question: 'Sự kiện Nhật đảo chính Pháp ở Đông Dương diễn ra vào thời gian nào?',
        options: [
          '9/3/1945',
          '19/8/1945',
          '2/9/1945',
          '19/12/1946'
        ],
        answer: 0,
        explain: 'Ngày 9/3/1945, Nhật đảo chính Pháp ở Đông Dương, tạo ra cuộc khủng hoảng chính trị sâu sắc, làm thời cơ cho Cách mạng tháng Tám chín muồi.',
        source: 'Đề cương HK1 · Việt Nam 1945–1954'
      },
      {
        id: 'q14',
        topic: 'Việt Nam 1945–1954',
        question: '“Thời cơ ngàn năm có một” của Cách mạng tháng Tám xuất hiện trong khoảng thời gian nào?',
        options: [
          'Sau khi Nhật đảo chính Pháp đến trước khi Nhật đầu hàng Đồng minh',
          'Từ khi Nhật đầu hàng Đồng minh đến trước khi quân Đồng minh vào Đông Dương',
          'Sau khi quân Đồng minh vào Đông Dương giải giáp',
          'Trước khi Nhật đảo chính Pháp ở Đông Dương'
        ],
        answer: 1,
        explain: 'Thời cơ “ngàn năm có một” tồn tại từ khi Nhật đầu hàng Đồng minh đến trước khi quân Đồng minh vào Đông Dương giải giáp quân Nhật.',
        source: 'Đề cương HK1 · Việt Nam 1945–1954'
      },
      {
        id: 'q15',
        topic: 'Việt Nam 1945–1954',
        question: 'Cuộc khởi nghĩa giành chính quyền ở Hà Nội thắng lợi vào ngày nào?',
        options: [
          '19/8/1945',
          '23/8/1945',
          '25/8/1945',
          '2/9/1945'
        ],
        answer: 0,
        explain: 'Hà Nội khởi nghĩa thắng lợi ngày 19/8/1945, sau đó Huế (23/8) và Sài Gòn (25/8) lần lượt giành chính quyền.',
        source: 'Đề cương HK1 · Việt Nam 1945–1954'
      },
      {
        id: 'q16',
        topic: 'Việt Nam 1945–1954',
        question: 'Ngày 2/9/1945, tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đọc văn kiện nào?',
        options: [
          'Tuyên ngôn Độc lập',
          'Hiến chương Liên hợp quốc',
          'Lời kêu gọi Toàn quốc kháng chiến',
          'Báo cáo chính trị tại Đại hội VI'
        ],
        answer: 0,
        explain: 'Ngày 2/9/1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa.',
        source: 'Đề cương HK1 · Việt Nam 1945–1954'
      },
      {
        id: 'q17',
        topic: 'Việt Nam 1945–1954',
        question: 'Vua Bảo Đại thoái vị vào ngày nào?',
        options: [
          '19/8/1945',
          '23/8/1945',
          '30/8/1945',
          '2/9/1945'
        ],
        answer: 2,
        explain: 'Ngày 30/8/1945, vua Bảo Đại tuyên bố thoái vị, chấm dứt chế độ phong kiến ở Việt Nam.',
        source: 'Đề cương HK1 · Việt Nam 1945–1954'
      },
      {
        id: 'q18',
        topic: 'Việt Nam 1945–1954',
        question: 'Ý nghĩa nào đúng với Cách mạng tháng Tám năm 1945?',
        options: [
          'Mở ra kỉ nguyên độc lập, tự do',
          'Hoàn thành thống nhất đất nước',
          'Kết thúc cuộc kháng chiến chống Mỹ',
          'Mở đường cho công cuộc Đổi mới'
        ],
        answer: 0,
        explain: 'Cách mạng tháng Tám lật đổ ách thống trị thực dân và chế độ phong kiến, mở ra kỉ nguyên độc lập, tự do. Thắng lợi mùa Xuân 1975 mới hoàn thành thống nhất đất nước.',
        source: 'Đề cương HK1 · Việt Nam 1945–1954'
      },
      {
        id: 'q19',
        topic: 'Việt Nam 1945–1954',
        question: 'Cuộc Toàn quốc kháng chiến chống Pháp bắt đầu vào ngày nào?',
        options: [
          '19/12/1946',
          '2/9/1945',
          '6/3/1946',
          '21/7/1954'
        ],
        answer: 0,
        explain: 'Ngày 19/12/1946, cuộc Toàn quốc kháng chiến chống thực dân Pháp bắt đầu sau Lời kêu gọi của Chủ tịch Hồ Chí Minh.',
        source: 'Đề cương HK1 · Việt Nam 1945–1954'
      },
      {
        id: 'q20',
        topic: 'Việt Nam 1945–1954',
        question: 'Đường lối kháng chiến chống Pháp của Đảng được thể hiện như thế nào?',
        options: [
          'Toàn dân, toàn diện, trường kỳ, tự lực cánh sinh',
          'Đánh nhanh, thắng nhanh',
          'Chỉ dựa vào viện trợ từ nước ngoài',
          'Chỉ đấu tranh bằng ngoại giao'
        ],
        answer: 0,
        explain: 'Đường lối kháng chiến chống Pháp là toàn dân, toàn diện, trường kỳ, tự lực cánh sinh, tranh thủ sự ủng hộ của quốc tế.',
        source: 'Đề cương HK1 · Việt Nam 1945–1954'
      },
      {
        id: 'q21',
        topic: 'Việt Nam 1945–1954',
        question: 'Chiến thắng Việt Bắc thu – đông 1947 có ý nghĩa gì?',
        options: [
          'Đánh bại âm mưu “đánh nhanh thắng nhanh” của Pháp',
          'Giành thế chủ động trên chiến trường chính Bắc Bộ',
          'Buộc Pháp ký Hiệp định Giơnevơ',
          'Kết thúc cuộc kháng chiến chống Pháp'
        ],
        answer: 0,
        explain: 'Chiến thắng Việt Bắc thu – đông 1947 đánh bại âm mưu “đánh nhanh thắng nhanh” của Pháp, bảo vệ cơ quan đầu não kháng chiến. Giành thế chủ động ở Bắc Bộ là kết quả của chiến dịch Biên giới 1950.',
        source: 'Đề cương HK1 · Việt Nam 1945–1954'
      },
      {
        id: 'q22',
        topic: 'Việt Nam 1945–1954',
        question: 'Chiến dịch Biên giới thu – đông 1950 đã giành được kết quả gì?',
        options: [
          'Giành thế chủ động trên chiến trường chính Bắc Bộ',
          'Phá sản kế hoạch Na-va',
          'Giải phóng hoàn toàn miền Bắc',
          'Buộc Mỹ ký Hiệp định Pari'
        ],
        answer: 0,
        explain: 'Chiến dịch Biên giới thu – đông 1950 giành thế chủ động trên chiến trường chính Bắc Bộ, mở ra bước phát triển mới của kháng chiến chống Pháp.',
        source: 'Đề cương HK1 · Việt Nam 1945–1954'
      },
      {
        id: 'q23',
        topic: 'Việt Nam 1945–1954',
        question: 'Chiến thắng Điện Biên Phủ năm 1954 có ý nghĩa quyết định nào?',
        options: [
          'Đập tan kế hoạch Na-va, buộc Pháp ký Hiệp định Giơnevơ',
          'Đánh bại âm mưu “đánh nhanh thắng nhanh”',
          'Giành thế chủ động trên chiến trường chính Bắc Bộ',
          'Kết thúc cuộc kháng chiến chống Mỹ'
        ],
        answer: 0,
        explain: 'Chiến thắng Điện Biên Phủ ngày 7/5/1954 đập tan kế hoạch Na-va, buộc thực dân Pháp ký Hiệp định Giơnevơ ngày 21/7/1954 về Đông Dương.',
        source: 'Đề cương HK1 · Việt Nam 1945–1954'
      },
      {
        id: 'q24',
        topic: 'Việt Nam 1945–1954',
        question: 'Hiệp định Giơnevơ về Đông Dương được ký kết vào ngày nào?',
        options: [
          '21/7/1954',
          '27/1/1973',
          '7/5/1954',
          '19/12/1946'
        ],
        answer: 0,
        explain: 'Hiệp định Giơnevơ về Đông Dương được ký ngày 21/7/1954, sau thắng lợi Điện Biên Phủ, kết thúc chiến tranh và lập lại hòa bình ở Đông Dương.',
        source: 'Đề cương HK1 · Việt Nam 1945–1954'
      },
      {
        id: 'q25',
        topic: 'Việt Nam 1945–1954',
        question: 'Cải cách ruộng đất ở miền Bắc (1954–1956) nhằm thực hiện mục tiêu nào?',
        options: [
          '“Người cày có ruộng”',
          '“Đánh nhanh thắng nhanh”',
          '“Mỹ cút, ngụy nhào”',
          '“Đổi mới toàn diện”'
        ],
        answer: 0,
        explain: 'Cải cách ruộng đất (1954–1956) nhằm thực hiện mục tiêu “người cày có ruộng”, đáp ứng nguyện vọng của nông dân và củng cố hậu phương miền Bắc.',
        source: 'Đề cương HK1 · Việt Nam 1945–1954'
      },

      /* ---------------- VIỆT NAM 1954–1975 ---------------- */
      {
        id: 'q26',
        topic: 'Việt Nam 1954–1975',
        question: 'Hội nghị Trung ương 15 (1/1959) quyết định nội dung gì?',
        options: [
          'Đấu tranh chính trị kết hợp đấu tranh vũ trang',
          'Tiến hành cải cách ruộng đất',
          'Ký Hiệp định Pari',
          'Đề ra đường lối Đổi mới'
        ],
        answer: 0,
        explain: 'Hội nghị Trung ương 15 (1/1959) xác định con đường cách mạng miền Nam là đấu tranh chính trị kết hợp với đấu tranh vũ trang để giành chính quyền.',
        source: 'Đề cương HK1 · Việt Nam 1954–1975'
      },
      {
        id: 'q27',
        topic: 'Việt Nam 1954–1975',
        question: 'Phong trào Đồng khởi diễn ra trong khoảng thời gian nào?',
        options: [
          '1959–1960',
          '1954–1958',
          '1961–1965',
          '1968–1973'
        ],
        answer: 0,
        explain: 'Sau Hội nghị Trung ương 15, phong trào Đồng khởi bùng nổ và phát triển mạnh trong những năm 1959–1960, mở ra bước ngoặt cho cách mạng miền Nam.',
        source: 'Đề cương HK1 · Việt Nam 1954–1975'
      },
      {
        id: 'q28',
        topic: 'Việt Nam 1954–1975',
        question: 'Tổng tiến công và nổi dậy Mậu Thân diễn ra năm nào?',
        options: [
          '1968',
          '1972',
          '1973',
          '1975'
        ],
        answer: 0,
        explain: 'Cuộc Tổng tiến công và nổi dậy Mậu Thân (1968) diễn ra trên quy mô rộng khắp miền Nam, buộc Mỹ phải xuống thang chiến tranh.',
        source: 'Đề cương HK1 · Việt Nam 1954–1975'
      },
      {
        id: 'q29',
        topic: 'Việt Nam 1954–1975',
        question: 'Chiến thắng “Điện Biên Phủ trên không” diễn ra vào thời gian nào?',
        options: [
          '12/1972',
          '2/1972',
          '12/1973',
          '4/1975'
        ],
        answer: 0,
        explain: 'Cuối năm 1972, Mỹ mở cuộc tập kích chiến lược bằng B-52 vào Hà Nội, Hải Phòng. Quân dân ta đánh thắng, làm nên chiến thắng “Điện Biên Phủ trên không” (12/1972).',
        source: 'Đề cương HK1 · Việt Nam 1954–1975'
      },
      {
        id: 'q30',
        topic: 'Việt Nam 1954–1975',
        question: 'Hiệp định Pari về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam được ký ngày nào?',
        options: [
          '27/1/1973',
          '21/7/1954',
          '30/4/1975',
          '12/1972'
        ],
        answer: 0,
        explain: 'Hiệp định Pari được ký ngày 27/1/1973, đánh dấu thắng lợi của mục tiêu “đánh cho Mỹ cút”.',
        source: 'Đề cương HK1 · Việt Nam 1954–1975'
      },
      {
        id: 'q31',
        topic: 'Việt Nam 1954–1975',
        question: 'Hiệp định Pari 1973 đánh dấu việc hoàn thành mục tiêu nào?',
        options: [
          '“Đánh cho Mỹ cút”',
          '“Đánh cho ngụy nhào”',
          '“Người cày có ruộng”',
          '“Đổi mới”'
        ],
        answer: 0,
        explain: 'Hiệp định Pari 1973 đánh dấu việc thực hiện mục tiêu “đánh cho Mỹ cút”. Mục tiêu “đánh cho ngụy nhào” hoàn thành với thắng lợi 30/4/1975.',
        source: 'Đề cương HK1 · Việt Nam 1954–1975'
      },
      {
        id: 'q32',
        topic: 'Việt Nam 1954–1975',
        question: 'Cuối năm 1974 – đầu năm 1975, Bộ Chính trị đề ra kế hoạch giải phóng miền Nam trong thời gian nào?',
        options: [
          'Hai năm 1975–1976',
          'Một năm 1975',
          'Ba năm 1975–1977',
          'Chỉ trong năm 1976'
        ],
        answer: 0,
        explain: 'Bộ Chính trị chủ trương giải phóng miền Nam trong hai năm 1975–1976, đồng thời nhấn mạnh tranh thủ thời cơ giải phóng sớm nếu có.',
        source: 'Đề cương HK1 · Việt Nam 1954–1975'
      },
      {
        id: 'q33',
        topic: 'Việt Nam 1954–1975',
        question: 'Chiến dịch Hồ Chí Minh toàn thắng vào ngày nào?',
        options: [
          '30/4/1975',
          '27/1/1973',
          '2/9/1945',
          '12/1986'
        ],
        answer: 0,
        explain: 'Chiến dịch Hồ Chí Minh toàn thắng ngày 30/4/1975, giải phóng miền Nam, thống nhất đất nước.',
        source: 'Đề cương HK1 · Việt Nam 1954–1975'
      },
      {
        id: 'q34',
        topic: 'Việt Nam 1954–1975',
        question: 'Thắng lợi mùa Xuân 1975 có ý nghĩa gì?',
        options: [
          'Kết thúc 30 năm chiến tranh, thống nhất đất nước',
          'Mở ra kỉ nguyên độc lập, tự do',
          'Kết thúc cuộc kháng chiến chống Pháp',
          'Đưa Việt Nam gia nhập ASEAN'
        ],
        answer: 0,
        explain: 'Thắng lợi mùa Xuân 1975 kết thúc 30 năm chiến tranh, mở ra kỉ nguyên độc lập, thống nhất, cả nước đi lên chủ nghĩa xã hội.',
        source: 'Đề cương HK1 · Việt Nam 1954–1975'
      },
      {
        id: 'q35',
        topic: 'Việt Nam 1954–1975',
        question: 'Các chiến lược chiến tranh của Mỹ ở miền Nam theo thứ tự nào?',
        options: [
          'Chiến tranh đặc biệt (1961–1965) → Chiến tranh cục bộ (1965–1968) → Việt Nam hóa chiến tranh (1969–1973)',
          'Việt Nam hóa chiến tranh → Chiến tranh đặc biệt → Chiến tranh cục bộ',
          'Chiến tranh cục bộ → Chiến tranh đặc biệt → Việt Nam hóa chiến tranh',
          'Chiến tranh đặc biệt → Việt Nam hóa chiến tranh → Chiến tranh cục bộ'
        ],
        answer: 0,
        explain: 'Mỹ lần lượt thực hiện: Chiến tranh đặc biệt (1961–1965), Chiến tranh cục bộ (1965–1968) và Việt Nam hóa chiến tranh (1969–1973).',
        source: 'Đề cương HK1 · Việt Nam 1954–1975'
      },

      /* ---------------- VIỆT NAM 1975–NAY ---------------- */
      {
        id: 'q36',
        topic: 'Việt Nam 1975–nay',
        question: 'Sau khi lên nắm quyền (4/1975), tập đoàn Pôn Pốt – Iêng Xa-ri đã làm gì?',
        options: [
          'Khiêu khích, lấn chiếm lãnh thổ Việt Nam',
          'Gia nhập ASEAN',
          'Ký Hiệp định Pari',
          'Thành lập Cộng đồng ASEAN'
        ],
        answer: 0,
        explain: 'Sau 4/1975, tập đoàn Pôn Pốt – Iêng Xa-ri khiêu khích, lấn chiếm lãnh thổ Việt Nam, buộc nhân dân ta tiến hành cuộc chiến tranh bảo vệ biên giới Tây Nam.',
        source: 'Đề cương HK1 · Việt Nam 1975–nay'
      },
      {
        id: 'q37',
        topic: 'Việt Nam 1975–nay',
        question: 'Cuộc chiến tranh bảo vệ biên giới phía Bắc (1979–1989) diễn ra trên địa bàn nào?',
        options: [
          'Các tỉnh biên giới từ Quảng Ninh đến Lai Châu',
          'Từ Điện Biên đến Sơn La',
          'Từ Lạng Sơn đến Cà Mau',
          'Toàn bộ đồng bằng Bắc Bộ'
        ],
        answer: 0,
        explain: 'Cuộc chiến tranh bảo vệ biên giới phía Bắc diễn ra trong những năm 1979–1989, trên địa bàn các tỉnh biên giới từ Quảng Ninh đến Lai Châu.',
        source: 'Đề cương HK1 · Việt Nam 1975–nay'
      },
      {
        id: 'q38',
        topic: 'Việt Nam 1975–nay',
        question: 'Để bảo vệ chủ quyền Biển Đông, Việt Nam chủ trương nào?',
        options: [
          'Dùng biện pháp hòa bình, đàm phán ngoại giao, xây dựng lực lượng quản lý biển',
          'Chủ động tấn công vũ trang',
          'Không hợp tác với các nước trong khu vực',
          'Rút khỏi các diễn đàn quốc tế'
        ],
        answer: 0,
        explain: 'Việt Nam bảo vệ chủ quyền Biển Đông bằng biện pháp hòa bình: tuyên truyền chủ quyền biển, đảo; đàm phán ngoại giao; xây dựng lực lượng quản lý biển. Việt Nam không chủ động tấn công vũ trang.',
        source: 'Đề cương HK1 · Việt Nam 1975–nay'
      },
      {
        id: 'q39',
        topic: 'Việt Nam 1975–nay',
        question: 'Đại hội VI (12/1986) đề ra đường lối gì?',
        options: [
          'Đổi mới, lấy phát triển kinh tế làm trọng điểm',
          'Toàn quốc kháng chiến',
          'Cải cách ruộng đất',
          'Giải phóng miền Nam'
        ],
        answer: 0,
        explain: 'Đại hội VI (12/1986) đề ra đường lối Đổi mới, lấy phát triển kinh tế làm trọng tâm, phù hợp với xu thế lấy kinh tế làm trọng điểm của thế giới.',
        source: 'Đề cương HK1 · Việt Nam 1975–nay'
      },
      {
        id: 'q40',
        topic: 'Việt Nam 1975–nay',
        question: 'Thành tựu nào là của công cuộc Đổi mới?',
        options: [
          'Tăng trưởng kinh tế khoảng 7%/năm, giáo dục – khoa học công nghệ tiến bộ',
          'Trở thành quốc gia đạt giá trị xuất khẩu nông nghiệp lớn nhất thế giới',
          'Xóa bỏ hoàn toàn chênh lệch trình độ phát triển',
          'Kết thúc Chiến tranh lạnh'
        ],
        answer: 0,
        explain: 'Thành tựu Đổi mới gồm: hình thành hệ thống quan điểm lí luận về Đổi mới, tăng trưởng kinh tế khoảng 7%/năm, giáo dục – khoa học công nghệ tiến bộ. Các phương án còn lại là những nhận định sai hoặc không có trong đề cương.',
        source: 'Đề cương HK1 · Việt Nam 1975–nay'
      }
    ]
  };
})();
