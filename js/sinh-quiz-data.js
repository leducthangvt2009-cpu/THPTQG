/* ==========================================================================
   TRẮC NGHIỆM SINH HỌC 12 — dữ liệu 2 đề kiểm tra HKI 2026–2027
   Đủ 3 phần: ABCD (questions), đúng/sai (trueFalse), trả lời ngắn (shortAnswer)
   của đề minh họa HKI (mh) và đề cuối HKI – Đề 2 (de2).
   ========================================================================== */
window.SINH_QUIZ = {
  meta: { year: '2026–2027' },
  exams: [
    {
      id: 'mh',
      code: 'Mã 101',
      name: 'Đề minh họa kiểm tra HKI',
      short: 'Đề minh họa',
      minutes: 45,
      source: 'THPT Chuyên Lê Quý Đôn · 2026–2027',
      questions: [
        {
          topic: 'Phân tử di truyền',
          q: 'Phân tử nào sau đây có đơn phân khác với các phân tử còn lại?',
          options: ['DNA', 'tRNA', 'mRNA', 'rRNA'],
          answer: 0,
          explain: 'DNA được cấu tạo từ các nucleotide loại deoxyribonucleotide, còn tRNA, mRNA và rRNA đều là RNA nên đơn phân là ribonucleotide.'
        },
        {
          topic: 'Di truyền phân tử',
          q: 'Quá trình sinh học nào sau đây thỏa mãn 2 đặc điểm: diễn ra trên khuôn mẫu DNA, nếu có sai sót thì thường không phải là nguyên nhân trực tiếp dẫn đến đột biến gene?',
          options: ['Dịch mã', 'Phiên mã', 'Tự tái bản', 'Phiên mã ngược'],
          answer: 1,
          explain: 'Phiên mã tổng hợp RNA trên khuôn DNA; sai sót chỉ nằm trong phân tử RNA, không làm thay đổi trình tự DNA nên không trực tiếp tạo đột biến gene di truyền.'
        },
        {
          topic: 'Di truyền phân tử',
          q: 'Kháng sinh kasugamycin ức chế sự liên kết của phức hệ tRNA – fMet vào ribosome. Loại kháng sinh này sẽ dừng quá trình dịch mã của vi khuẩn ở giai đoạn nào?',
          options: ['Giai đoạn hoạt hóa amino acid', 'Giai đoạn khởi đầu', 'Giai đoạn kéo dài', 'Giai đoạn kết thúc'],
          answer: 1,
          explain: 'fMet–tRNA là phức hệ amino acid mở đầu ở vi khuẩn, tham gia bước khởi đầu dịch mã. Ức chế liên kết này làm dịch mã không khởi động được.'
        },
        {
          topic: 'Di truyền phân tử',
          q: 'Trong quá trình tái bản DNA, nếu các nucleotide tự do được đánh dấu phóng xạ thì trong các DNA con tạo ra, tỉ lệ các phân tử DNA mang phóng xạ là bao nhiêu %?',
          options: ['100%', '75%', '50%', '25%'],
          answer: 0,
          explain: 'Tái bản theo nguyên tắc bán bảo tồn: mỗi DNA con gồm một mạch cũ và một mạch mới. Vì các nucleotide tự do đều được đánh dấu nên 100% DNA con mang phóng xạ.'
        },
        {
          topic: 'Di truyền phân tử',
          q: 'Hệ gene vùng nhân của vi khuẩn E. coli bé hơn rất nhiều so với hệ gene trong nhân tế bào của người, nhưng thời gian chép toàn bộ hệ gene của nó lại không thể nhanh hơn chừng ấy lần khi so với thời gian sao chép toàn bộ hệ gene của người. Nội dung nào sau đây có thể góp phần giải thích cho vấn đề này?',
          options: [
            'Hoạt tính enzyme DNA polymerase của người tốt hơn so với enzyme vi khuẩn.',
            'Hệ gene người có nhiều đơn vị sao chép DNA hơn hệ gene vi khuẩn.',
            'DNA người sao chép theo nguyên tắc bán bảo tồn, còn vi khuẩn thì không.',
            'Các nguyên liệu sao chép ở người là phong phú hơn vi khuẩn.'
          ],
          answer: 1,
          explain: 'Hệ gene người có nhiều đơn vị tái bản (nhiều điểm khởi đầu) nên nhiều đoạn được sao chép đồng thời; vi khuẩn chỉ có một điểm khởi đầu.'
        },
        {
          topic: 'Mã di truyền',
          q: 'Codon 5’UUU3’ chỉ quy định amino acid loại Phenylalanine mà không quy định amino acid khác. Đây là tính chất nào của mã di truyền?',
          options: ['Tính phổ biến', 'Tính thoái hóa', 'Tính đặc hiệu', 'Tính chất mã bộ ba'],
          answer: 2,
          explain: 'Một codon chỉ quy định một amino acid là tính đặc hiệu của mã di truyền. Tính thoái hóa là nhiều codon cùng quy định một amino acid.'
        },
        {
          topic: 'Đột biến',
          q: 'Ở người, đột biến xảy ra tại tế bào nào sau đây thì allele đột biến có thể di truyền cho đời con?',
          options: ['Tế bào gan', 'Tế bào cơ', 'Tế bào mầm sinh dục', 'Tế bào biểu bì'],
          answer: 2,
          explain: 'Chỉ đột biến ở tế bào sinh dục (mầm sinh dục) mới có thể đi vào giao tử và truyền cho đời sau; đột biến ở tế bào sinh dưỡng chỉ ảnh hưởng cá thể.'
        },
        {
          topic: 'Đột biến',
          q: 'Khi xảy ra trong vùng mã hóa của gene, dạng đột biến điểm nào sau đây thường làm thay đổi khung đọc từ vị trí đột biến trở về sau? (1) Thay thế một cặp nucleotide; (2) Mất một cặp nucleotide; (3) Thêm một cặp nucleotide.',
          options: ['Chỉ dạng 3', 'Dạng 1 và 3', 'Dạng 2 và 3', 'Chỉ dạng 2'],
          answer: 2,
          explain: 'Mất hoặc thêm một cặp nucleotide làm lệch cách đọc bộ ba từ điểm đột biến trở về sau (dịch khung). Thay thế một cặp không làm đổi khung đọc.'
        },
        {
          topic: 'Công nghệ gene',
          q: 'Bước nào sau đây không thuộc quy trình của kĩ thuật chuyển gene?',
          options: [
            'Tạo DNA tái tổ hợp',
            'Gây biến tính DNA tái tổ hợp',
            'Đưa DNA tái tổ hợp vào trong tế bào nhận',
            'Phân lập dòng tế bào chứa DNA tái tổ hợp'
          ],
          answer: 1,
          explain: 'Quy trình chuyển gene gồm tạo DNA tái tổ hợp, đưa DNA tái tổ hợp vào tế bào nhận và phân lập dòng tế bào chứa DNA tái tổ hợp. Gây biến tính DNA tái tổ hợp không phải là bước của quy trình.'
        },
        {
          topic: 'Công nghệ gene',
          q: 'Trong kỹ thuật di truyền, gene đánh dấu gắn vào thể truyền có tác dụng gì?',
          options: [
            'Để chuyển DNA tái tổ hợp vào tế bào được dễ dàng.',
            'Để tế bào nhận phát hiện DNA ngoại lai.',
            'Để enzyme restrictase cắt đúng vị trí trên thể truyền.',
            'Để dễ dàng phát hiện ra các tế bào đã tiếp nhận thành công DNA tái tổ hợp.'
          ],
          answer: 3,
          explain: 'Gene đánh dấu (thường là gene kháng kháng sinh) giúp nhận biết và chọn lọc các tế bào đã tiếp nhận DNA tái tổ hợp.'
        },
        {
          topic: 'Di truyền Mendel',
          q: 'Thuật ngữ nào sau đây là tương đương với thuật ngữ “nhân tố di truyền” được Mendel đề cập?',
          options: ['Kiểu hình', 'Kiểu gene', 'Tính trạng', 'Gene'],
          answer: 3,
          explain: 'Mendel gọi các nhân tố quy định tính trạng là nhân tố di truyền; ngày nay thuật ngữ tương đương là gene.'
        },
        {
          topic: 'Di truyền Mendel',
          q: 'Ở đậu Hà Lan, hoa tím (A) trội hoàn toàn so với hoa trắng (a). Phép lai nào sau đây là phép lai giữa hai dòng thuần chủng khác nhau?',
          options: ['AA × Aa', 'AA × aa', 'aa × aa', 'Aa × aa'],
          answer: 1,
          explain: 'Dòng thuần chủng có kiểu gene đồng hợp. Hai dòng thuần khác nhau về tính trạng đang xét là AA và aa, nên phép lai là AA × aa.'
        },
        {
          topic: 'Nhiễm sắc thể',
          q: 'Trong mỗi giao tử bình thường của người có bao nhiêu bộ nhiễm sắc thể đơn bội?',
          options: ['1', '2', '23', '46'],
          answer: 2,
          explain: 'Người có bộ NST 2n = 46; giao tử bình thường có n = 23 NST.'
        },
        {
          topic: 'Nhiễm sắc thể',
          q: 'Ở kì giữa của nguyên phân, bộ nhiễm sắc thể được quan sát rõ nhất về hình dạng, kích thước và số lượng. Nguyên nhân nào dẫn đến điều này?',
          options: [
            'Các NST tồn tại thành từng cặp tương đồng.',
            'Tổng số NST trong tế bào thường là số chẵn.',
            'Các NST lúc này ở trạng thái kép và đóng xoắn cực đại.',
            'NST có đơn vị cấu tạo theo chiều dọc là các nucleosome.'
          ],
          answer: 2,
          explain: 'Ở kì giữa nguyên phân, NST đã nhân đôi thành NST kép và đóng xoắn cực đại nên quan sát rõ nhất hình dạng, kích thước.'
        },
        {
          topic: 'Nhiễm sắc thể',
          q: 'Bộ NST của ruồi giấm gồm có 3 cặp NST thường và một cặp NST giới tính (XX hoặc XY). Nếu các NST thường kí hiệu là AA, BB, CC thì bộ NST nào sau đây có thể là của một giao tử bình thường ở loài này?',
          options: ['ABCX', 'AABX', 'ABCXY', 'AABBCCXY'],
          answer: 0,
          explain: 'Giao tử bình thường mang một NST của mỗi cặp: 3 NST thường (A, B, C) và 1 NST giới tính (X hoặc Y) → ABCX.'
        },
        {
          topic: 'Tương tác gene',
          q: 'Màu sắc trên vỏ hành do hai cặp gene Ss và Rr quy định, chúng phân li độc lập với nhau. Trong đó kiểu gene có S–R– cho màu đỏ; S–rr cho màu vàng; vắng mặt S sắc tố không biểu hiện nên có màu trắng. Tỉ lệ kiểu hình ở đời con khi lai giữa các cây có kiểu gene SsRR và ssrr sẽ như thế nào?',
          options: ['100% Đỏ', '1 Đỏ : 1 Vàng', '1 Đỏ : 1 Trắng', '1 Trắng : 2 Đỏ : 1 Vàng'],
          answer: 2,
          explain: 'SsRR × ssrr → 1/2 SsRr (có S–R–, hoa đỏ) : 1/2 ssRr (ss nên hoa trắng). Tỉ lệ 1 đỏ : 1 trắng.'
        },
        {
          topic: 'Tương tác gene',
          q: 'Ở một giống thỏ, lông trắng (A) là trội hoàn toàn so với lông màu (a); màu lông lại do một locus gene độc lập khác chi phối, trong đó lông đen (B) trội hoàn toàn so với lông xám (b). Phép lai AaBb × aabb nếu thu được một lượng lớn cá thể đời con thì dự kiến nhóm này có tỉ lệ kiểu hình nào?',
          options: [
            '2 trắng : 1 đen : 1 xám',
            '2 xám : 1 đen : 1 trắng',
            '2 đen : 1 xám : 1 trắng',
            '3 trắng : 1 đen'
          ],
          answer: 0,
          explain: 'AaBb × aabb → AaBb (trắng) 1/4, Aabb (trắng) 1/4, aaBb (đen) 1/4, aabb (xám) 1/4 → 2 trắng : 1 đen : 1 xám.'
        },
        {
          topic: 'Tương tác gene',
          q: 'Ở chuột, sắc tố màu lông được biểu hiện bởi locus B/b. Allele B trội hoàn toàn so với allele b và allele B quy định lông màu đen, allele lặn b quy định lông màu nâu. Dải màu lông được gây ra bởi locus A/a. Allele A là trội, gây ra các dải trên lông khiến bộ lông có màu nhạt hơn. Bộ lông đen có dải thì thành màu xám, bộ lông nâu có dải thì thành màu be. Allele a là lặn và không tạo thành dải nên bộ lông có màu liên tục. Cặp bố mẹ nào sau đây có thể cho đời con có tỉ lệ kiểu hình 3 đen : 3 xám : 1 be : 1 nâu?',
          options: ['AaBb và AaBb', 'AaBb và aaBb', 'AaBb và Aabb', 'AABb và aaBB'],
          answer: 1,
          explain: 'AaBb × aaBb: aaB– (đen) = 1/2 × 3/4 = 3/8; A–B– (xám) = 1/2 × 3/4 = 3/8; A–bb (be) = 1/2 × 1/4 = 1/8; aabb (nâu) = 1/2 × 1/4 = 1/8 → 3 đen : 3 xám : 1 be : 1 nâu.'
        }
      ],
      trueFalse: [
        {
          topic: 'Điều hòa gene',
          image: 'img/sinh/1/image1.png',
          imageAlt: 'Đồ thị mức độ biểu hiện gene M, N, P, Q qua 5 lần đo',
          q: 'Operon Lac là operon cần thiết cho quá trình hấp thu và chuyển hóa đường lactose ở vi khuẩn E. coli. Để sử dụng được đường lactose, các gene cấu trúc Z, Y, A trong operon lac cần được phiên mã và dịch mã tổng hợp nên các protein có chức năng. Đồ thị ở hình bên mô tả kết quả khi nghiên cứu ảnh hưởng của việc bổ sung đường lactose lên sự biểu hiện của một số gene liên quan đến quá trình sử dụng đường lactose với 5 lần đo khác nhau. Biết rằng, mức độ biểu hiện gene được đo bằng lượng mRNA do gene đó tạo ra trong những thời điểm khác nhau. Đường lactose chỉ được bổ sung một lần duy nhất trong suốt thí nghiệm. Từ kết quả thí nghiệm, mỗi phát biểu sau là đúng hay sai?',
          statements: [
            { text: 'Lần đo thứ nhất diễn ra khi môi trường chưa bổ sung lactose, các lần đo tiếp theo diễn ra khi môi trường đã bổ sung lactose.', answer: true, explain: 'Lần đo 1 có mức biểu hiện thấp ở cả M, N, P; từ lần đo 2 các gene này tăng mạnh nên lactose được bổ sung sau lần đo đầu.' },
            { text: 'Gene Q có mức độ biểu hiện tương đối ổn định, còn các gene M, N và P có mức biểu hiện tăng dần qua các lần đo.', answer: true, explain: 'Gene Q giữ mức 60–75% qua các lần đo; M, N, P tăng từ khoảng 10% lên 100%.' },
            { text: 'Tại thời điểm đo lần thứ năm, nồng độ lactose trong môi trường nuôi cấy là cao nhất.', answer: false, explain: 'Lactose chỉ được bổ sung một lần và bị vi khuẩn tiêu thụ dần, nên nồng độ lactose giảm chứ không cao nhất ở lần đo 5.' },
            { text: 'Nếu gene Q đột biến mất chức năng, kết quả đo ở mỗi lần của các gene M, N, P sẽ không có gì thay đổi như thí nghiệm trên.', answer: false, explain: 'Gene Q là gene điều hòa (ức chế). Nếu Q mất chức năng, M, N, P sẽ biểu hiện cao ngay cả khi chưa có lactose, nên kết quả đo thay đổi.' }
          ],
          explain: 'Đồ thị cho thấy M, N, P tăng dần sau khi bổ sung lactose, còn Q ổn định. Q đóng vai trò điều hòa ức chế; lactose là chất cảm ứng.'
        },
        {
          topic: 'Đột biến',
          q: 'Một số hợp chất có thể gây đột biến gene do làm thay đổi cách bắt cặp của các base trong DNA. 5-BU có thể liên kết với A hoặc G; EMS làm biến đổi G khiến G có thể tạo liên kết bổ sung với T, hoặc làm biến đổi T khiến T có thể liên kết bổ sung với G; HA làm biến đổi C khiến C có thể tạo liên kết bổ sung với A. Bảng sau mô tả khả năng gây ra ba dạng đột biến điểm của ba hợp chất. Dấu (+) cho biết chất tương ứng có thể gây ra dạng đột biến đang xét, dấu (−) cho biết điều ngược lại. Hãy xác định mỗi phát biểu sau là đúng hay sai.',
          table: {
            caption: 'Khả năng gây đột biến của các hợp chất',
            head: ['Đột biến', '5-BU', 'EMS', 'HA'],
            rows: [
              ['1', '+', '+', '−'],
              ['2', '+', '+', '+'],
              ['3', '−', '−', '−']
            ]
          },
          statements: [
            { text: '5-BU, EMS và HA đều là tác nhân gây đột biến chủ yếu khi tác động vào DNA đang sao chép.', answer: true, explain: 'Cả ba chất đều gây bắt cặp sai trong quá trình tái bản DNA nên đột biến được cố định qua các lần sao chép.' },
            { text: 'Đột biến 1 là đột biến dạng thay thế cặp A – T thành cặp G – C.', answer: true, explain: '5-BU và EMS có thể gây thay thế A–T → G–C; HA chỉ biến đổi C nên không gây được chiều này.' },
            { text: 'Đột biến 2 là đột biến dạng thay thế cặp G – C thành cặp A – T.', answer: true, explain: 'HA biến đổi C khiến C bắt cặp với A, gây thay thế G–C → A–T; 5-BU và EMS cũng gây được chiều này.' },
            { text: 'Bảng số liệu đủ để kết luận đột biến 3 thường gây hậu quả ít nghiêm trọng hơn hai dạng đột biến còn lại.', answer: false, explain: 'Bảng chỉ cho biết chất nào gây đột biến nào, không cho biết đột biến 3 thuộc dạng nào nên không thể kết luận về mức độ hậu quả.' }
          ],
          explain: 'Đột biến 1 là A–T → G–C (không do HA); đột biến 2 là G–C → A–T (do cả ba); đột biến 3 không do cả ba chất.'
        },
        {
          topic: 'Di truyền Mendel',
          q: 'Ở một loài gà tây, màu lông có ba kiểu hình gồm đen, vàng và đen – vàng. Các nhà khoa học giả thuyết tính trạng này do một locus gene chi phối. Họ thực hiện các phép lai sau giữa các cá thể chưa xác định kiểu gene. Hãy xác định mỗi phát biểu sau là đúng hay sai.',
          table: {
            caption: 'Kết quả các phép lai',
            head: ['STT', 'Phép lai', 'Đen (%)', 'Vàng (%)', 'Đen – vàng (%)'],
            rows: [
              ['1', 'Lông đen × lông vàng', '100', '0', '0'],
              ['2', 'Lông đen × lông đen', '75', '25', '0'],
              ['3', 'Lông đen – vàng × lông đen – vàng', '0', '0', '100'],
              ['4', 'Lông đen × lông vàng', '50', '25', '25'],
              ['5', 'Lông vàng × lông đen – vàng', '0', '50', '50'],
              ['6', 'Lông vàng × lông vàng', '0', '75', '25']
            ]
          },
          statements: [
            { text: 'Lông đen là đặc điểm trội hoàn toàn so với lông vàng và lông đen – vàng.', answer: true, explain: 'Phép lai 1 và 2 cho thấy đen trội so với vàng; phép lai 4 cho thấy đen trội so với cả vàng và đen – vàng.' },
            { text: 'Lông vàng là đặc điểm trội hoàn toàn so với lông đen – vàng.', answer: true, explain: 'Phép lai 6 (vàng × vàng) cho 3 vàng : 1 đen – vàng, chứng tỏ vàng trội hoàn toàn so với đen – vàng.' },
            { text: 'Những cá thể lông đen – vàng phần nhiều mang kiểu gene dị hợp tử.', answer: false, explain: 'Đen – vàng là kiểu hình đồng hợp lặn aa, không phải dị hợp.' },
            { text: 'Kết quả thu được ủng hộ giả thuyết màu lông ở loài này do một locus gene chi phối.', answer: true, explain: 'Cả 6 phép lai đều khớp với một locus có 3 allele theo thứ tự trội A1 (đen) > A2 (vàng) > a (đen – vàng).' }
          ],
          explain: 'Quy ước: A1 – đen, A2 – vàng, a – đen – vàng; A1 > A2 > a. Đen: A1A1, A1A2, A1a; vàng: A2A2, A2a; đen – vàng: aa.'
        },
        {
          topic: 'Tương tác gene',
          image: 'img/sinh/1/image2.png',
          imageAlt: 'Sơ đồ tương tác hai gene quy định màu hoa đậu thơm',
          q: 'Ở Đậu thơm (Lathyrus odoratus), màu sắc hoa do sự tác động của hai gene phân li độc lập. Sự tương tác giữa hai gene này được tóm tắt như sau: các allele A, B mã hóa enzyme A, B có chức năng; các allele a, b không mã hóa được enzyme tương ứng; nếu tạo được sắc tố tím thì hoa màu tím, nếu không tạo được thì hoa màu trắng. Đem giao phấn giữa hai dòng hoa trắng (P) thu được F1 xuất hiện 100% hoa tím. Đem F1 giao phấn với các cây hoa trắng có kiểu gene aabb thu được F2. Theo lý thuyết, mỗi phát biểu sau là đúng hay sai?',
          statements: [
            { text: 'Các cây P thuộc hai dòng thuần chủng khác nhau.', answer: true, explain: 'F1 100% tím và P đều trắng → P phải là AAbb × aaBB, hai dòng thuần khác nhau.' },
            { text: 'Tỉ lệ kiểu hình ở F2 là 3 trắng : 1 tím.', answer: true, explain: 'F1 AaBb × aabb → 1 AaBb (tím) : 1 Aabb : 1 aaBb : 1 aabb = 1 tím : 3 trắng.' },
            { text: 'Nếu cho các cây F1 tự thụ phấn, đời con dự kiến thu được ít hơn 50% hoa tím.', answer: false, explain: 'F1 AaBb tự thụ → A–B– = 9/16 = 56,25% hoa tím, nhiều hơn 50%.' },
            { text: 'Nếu đem F1 giao phấn với một trong hai dòng hoa trắng P, đời con sẽ không có hoa trắng.', answer: false, explain: 'F1 AaBb × AAbb (hoặc aaBB) → một nửa đời con là A–bb (hoặc aaB–) hoa trắng.' }
          ],
          explain: 'Tương tác bổ sung: chỉ A–B– cho hoa tím; các kiểu còn lại đều trắng.'
        }
      ],
      shortAnswer: [
        {
          topic: 'Đột biến',
          q: 'Xét một vị trí xác định trên gene, có tối đa bao nhiêu trường hợp đột biến thay thế cặp nucleotide tại vị trí này bằng một cặp nucleotide khác?',
          answer: '3',
          accept: ['3', 'ba'],
          explain: 'Có 4 loại cặp nucleotide (A–T, T–A, G–C, C–G). Thay thế bằng một cặp khác → 3 trường hợp.'
        },
        {
          topic: 'Điều hòa gene',
          q: 'Trong mô hình điều hòa operon lac, xét các sự kiện sau khi môi trường đang thiếu glucose và được bổ sung lactose. Hãy ghi thứ tự phù hợp của các sự kiện.',
          list: [
            'Một phần lactose được chuyển thành allolactose. Allolactose gắn và làm đổi cấu hình protein ức chế.',
            'Các enzyme β-galactosidase, permease và transacetylase được tổng hợp với tốc độ cao.',
            'RNA polymerase khởi động phiên mã các gene cấu trúc.',
            'Protein ức chế mất khả năng gắn và rời vùng vận hành.'
          ],
          answer: '1432',
          accept: ['1432', '1-4-3-2', '1,4,3,2', '1→4→3→2'],
          explain: 'Lactose → allolactose (1) → protein ức chế đổi cấu hình và rời vùng vận hành (4) → RNA polymerase phiên mã (3) → enzyme được tổng hợp (2).'
        },
        {
          topic: 'Di truyền Mendel',
          q: 'Ở một loài động vật, một locus trên nhiễm sắc thể thường có bốn allele A1, A2, A3 và A4. Bảng sau thể hiện các allele ở năm cá thể, gồm một cá thể bố và bốn cá thể con của cùng một cặp bố mẹ. Hãy xác định kiểu gene của mẹ và ghi các chỉ số allele theo thứ tự tăng dần.',
          table: {
            head: ['Cá thể', '1', '2', '3', '4', '5'],
            rows: [['Kiểu gene', 'A1A3', 'A3A4', 'A2A3', 'A2A4', 'A1A2']]
          },
          answer: '14',
          accept: ['14', '1,4', '1-4', 'A1A4'],
          explain: 'Bố là cá thể 3 (A2A3); mẹ phải có A1 và A4 để cùng bố tạo ra các con A1A3, A3A4, A2A4, A1A2. Vậy mẹ là A1A4 → 14.'
        },
        {
          topic: 'Nhiễm sắc thể',
          image: 'img/sinh/1/image3.png',
          imageAlt: 'Sơ đồ các thể đột biến mất đoạn và các gene bị mất',
          q: 'Ở ruồi giấm, người ta phát hiện có 7 thể đột biến mất đoạn trên một NST (kí hiệu từ A đến G), các vùng bị mất liên quan đến 7 gene khác nhau (từ 1 đến 7). Quá trình nghiên cứu đã phát hiện các gene bị mất ở các thể đột biến và mô tả kết quả trong hình bên. Hãy viết thứ tự 4 gene đầu tiên, trong nhóm 7 gene đang xét, tính từ vị trí gần đầu mút (đánh dấu mũi tên).',
          answer: '3617',
          accept: ['3617', '3-6-1-7', '3,6,1,7'],
          explain: 'Thứ tự các gene từ trái sang phải là 5 – 2 – 4 – 7 – 1 – 6 – 3. Tính từ đầu mút có mũi tên (bên phải): 3, 6, 1, 7 → 3617.'
        },
        {
          topic: 'Di truyền Mendel',
          q: 'Ở người, gene quy định nhóm máu trong hệ ABO có 3 allele, trong đó allele IA và IB là đồng trội, cả 2 allele này trội hoàn toàn so với allele IO. Sự tương tác giữa các allele này quy định nhóm máu như bảng sau. Cặp bố mẹ nào sau đây theo lý thuyết đời con sẽ có nhiều khả năng có nhóm máu AB nhất?',
          table: {
            head: ['Kiểu gene', 'IAIA', 'IAIO', 'IBIB', 'IBIO', 'IAIB', 'IOIO'],
            rows: [['Nhóm máu', 'A', 'A', 'B', 'B', 'AB', 'O']]
          },
          list: [
            'Bố nhóm A, mẹ nhóm O.',
            'Bố nhóm AB, mẹ nhóm O.',
            'Bố nhóm AB, mẹ nhóm B.',
            'Bố nhóm B, mẹ nhóm O.'
          ],
          answer: '3',
          accept: ['3', 'ba', 'phương án 3'],
          explain: 'AB × B có thể cho AB với tỉ lệ 25–50%; A × O, AB × O và B × O đều không thể sinh con nhóm AB.'
        },
        {
          topic: 'Di truyền Mendel',
          q: 'Bố mẹ cùng có nhóm máu A sinh con trai đầu lòng có nhóm máu O. Khả năng một người con tiếp theo của họ có nhóm máu A là bao nhiêu %? Đáp án làm tròn đến hàng đơn vị.',
          answer: '75',
          accept: ['75', '75%'],
          explain: 'Bố mẹ nhóm A sinh con nhóm O → bố mẹ đều IAIO. IAIO × IAIO → 3/4 nhóm A = 75%.'
        }
      ]
    },
    {
      id: 'de2',
      code: 'Mã 111',
      name: 'Đề kiểm tra cuối HKI – Đề 2',
      short: 'Đề cuối HKI',
      minutes: 50,
      source: 'THPT Chuyên Lê Quý Đôn · 2026–2027',
      questions: [
        {
          topic: 'Di truyền phân tử',
          q: 'Trong quá trình nhân đôi DNA, nucleotide chứa nhóm Nitrogenous base loại adenin trên mạch khuôn liên kết với loại nucleotide chứa nhóm Nitrogenous base loại nào ở môi trường nội bào?',
          options: ['Guanine', 'Cytosine', 'Adenin', 'Thymine'],
          answer: 3,
          explain: 'Theo nguyên tắc bổ sung, A trên mạch khuôn liên kết với T của môi trường.'
        },
        {
          topic: 'Di truyền phân tử',
          q: 'Gene của loài sinh vật nào sau đây có cấu trúc phân mảnh?',
          options: ['Vi khuẩn lam', 'Nấm men', 'Xạ khuẩn', 'E. coli'],
          answer: 1,
          explain: 'Gene phân mảnh (có exon và intron) có ở sinh vật nhân thực. Nấm men là sinh vật nhân thực; vi khuẩn lam, xạ khuẩn và E. coli là nhân sơ.'
        },
        {
          topic: 'Điều hòa gene',
          q: 'Trong mô hình Operon Lac, Operator (O) là:',
          options: [
            'cụm gene cấu trúc có liên quan với nhau về chức năng',
            'vùng vận hành chi phối cụm gene cấu trúc',
            'vùng khởi động đầu gene, nơi bắt đầu phiên mã',
            'gene điều hòa tổng hợp protein ức chế'
          ],
          answer: 1,
          explain: 'Operator (O) là vùng vận hành — nơi protein ức chế bám vào để ngăn RNA polymerase phiên mã cụm gene cấu trúc.'
        },
        {
          topic: 'Điều hòa gene',
          q: 'Theo mô hình Operon Lac ở E. coli, vì sao protein ức chế bị mất tác dụng?',
          options: [
            'Vì nó không được tổng hợp ra nữa',
            'Vì gene điều hòa bị khóa',
            'Vì lactose làm thay đổi cấu hình không gian của nó',
            'Vì nó bị phân hủy khi có lactose'
          ],
          answer: 2,
          explain: 'Lactose (thực chất là allolactose) gắn vào protein ức chế làm nó đổi cấu hình, không bám được vào vùng O, nhờ đó phiên mã xảy ra.'
        },
        {
          topic: 'Đột biến',
          q: 'Gene a là gene bình thường bị đột biến điểm tạo ra gene trội A. Phát biểu nào sau đây đúng về thể đột biến mang gene này?',
          options: [
            'Thể đột biến có kiểu gene AA hoặc Aa.',
            'Thể đột biến có kiểu gene aa hoặc Aa.',
            'Thể đột biến có kiểu gene aa.',
            'Thể đột biến chỉ có kiểu gene Aa.'
          ],
          answer: 0,
          explain: 'Allele A là allele trội nên thể đột biến phải mang ít nhất một A: kiểu gene AA hoặc Aa.'
        },
        {
          topic: 'Đột biến',
          image: 'img/sinh/2/image1.png',
          imageAlt: 'So sánh chuỗi polypeptide bình thường và đột biến',
          q: 'Hình bên mô tả sự ảnh hưởng của một loại đột biến điểm đến chuỗi polypeptide. Đột biến này thuộc dạng nào sau đây?',
          options: [
            'Mất một cặp nucleotide',
            'Thêm một cặp nucleotide',
            'Thay thế một cặp nucleotide cùng loại',
            'Thay thế một cặp nucleotide khác loại'
          ],
          answer: 3,
          explain: 'So sánh GTA (His) → GGA (Pro): cặp T–A bị thay bằng G–C. T là pyrimidine, G là purine nên đây là thay thế một cặp nucleotide khác loại; chỉ một amino acid thay đổi.'
        },
        {
          topic: 'Công nghệ gene',
          q: 'Trong lĩnh vực công nghệ sinh học, việc sản xuất insulin nhân tạo là một bước đột phá quan trọng trong y học, đặc biệt trong điều trị bệnh tiểu đường. Hình minh họa kỹ thuật tạo DNA tái tổ hợp, trong đó gene mã hóa insulin của con người được chèn vào plasmid của vi khuẩn để sản xuất insulin nhân tạo với số lượng lớn. Xác định enzyme A và B và vai trò của mỗi enzyme?',
          options: [
            'Enzyme A là restrictase, cắt DNA tại vị trí đặc hiệu; enzyme B là DNA ligase, nối các đoạn DNA.',
            'Enzyme A là helicase, tháo xoắn DNA; enzyme B là polymerase, nhân đôi các đoạn DNA.',
            'Enzyme A là DNA polymerase, tổng hợp DNA mới; enzyme B là restrictase cắt các đoạn DNA.',
            'Enzyme A là ligase, nối các đoạn DNA; enzyme B là restriction enzyme, cắt các đoạn DNA.'
          ],
          answer: 0,
          explain: 'Enzyme A cắt DNA tại vị trí đặc hiệu (restrictase), enzyme B nối các đoạn DNA (ligase) để tạo DNA tái tổ hợp.'
        },
        {
          topic: 'Công nghệ gene',
          q: 'Bò được chuyển gene sản xuất R-protein của người, gene này được biểu hiện ở tuyến sữa, có thể cho sản phẩm với số lượng lớn và được dùng để chế biến sản xuất ra protein C chữa bệnh máu vón cục gây tắc mạch ở người. Cho các bước chính trong quy trình tạo bò chuyển gene sau đây: (1) Thụ tinh in vitro; (2) Cấy phôi vào ống dẫn trứng của con bò mẹ; (3) Tiêm gene sản xuất R-protein của người vào hợp tử; (4) Cho hợp tử phát triển thành phôi. Thứ tự các bước theo trình tự đúng của quy trình tạo bò chuyển gene bằng phương pháp vi tiêm là:',
          options: ['(1) → (2) → (3) → (4)', '(3) → (2) → (1) → (4)', '(1) → (3) → (4) → (2)', '(2) → (3) → (4) → (1)'],
          answer: 2,
          explain: 'Quy trình: thụ tinh in vitro (1) → tiêm gene vào hợp tử (3) → hợp tử phát triển thành phôi (4) → cấy phôi vào bò mẹ (2).'
        },
        {
          topic: 'Công nghệ gene',
          q: 'Phương pháp điều trị nào dưới đây không phải là ứng dụng của liệu pháp gene?',
          options: [
            'Đưa gene lành vào cơ thể người bệnh giúp điều trị bệnh suy giảm miễn dịch (SCID) nghiêm trọng ở người.',
            'Sử dụng kĩ thuật chỉnh sửa gene (nhờ hệ thống CRISPR-Cas) giúp điều trị ung thư phổi.',
            'Sử dụng kĩ thuật chỉnh sửa gene để tế bào miễn dịch có thể nhận biết và tấn công vào tế bào ung thư.',
            'Sử dụng tia X có chùm năng lượng cực mạnh để tiêu diệt tế bào ung thư và thu nhỏ khối u.'
          ],
          answer: 3,
          explain: 'Liệu pháp gene dùng kỹ thuật chỉnh sửa hoặc đưa gene vào tế bào. Chiếu tia X tiêu diệt tế bào ung thư là xạ trị, không phải liệu pháp gene.'
        },
        {
          topic: 'Nhiễm sắc thể',
          q: 'Nhiễm sắc thể được cấu tạo từ những thành phần hoá học nào?',
          options: [
            'Một phân tử DNA mạch vòng liên kết với nhiều phân tử protein histon.',
            'Một phân tử DNA mạch thẳng liên kết với nhiều phân tử RNA.',
            'Các phân tử DNA và histon liên kết với nhau theo kiểu vòng xoắn lò xo.',
            'Một phân tử DNA mạch thẳng liên kết với nhiều phân tử protein histon.'
          ],
          answer: 3,
          explain: 'NST ở sinh vật nhân thực gồm một phân tử DNA mạch thẳng liên kết với nhiều protein histon.'
        },
        {
          topic: 'Di truyền Mendel',
          q: 'Tính trạng nhóm máu hệ ABO ở người có nhiều kiểu hình khác nhau trong quần thể là do?',
          options: [
            'Tính trạng này do 1 cặp gene có 2 allele quy định.',
            'Tính trạng này được quy định bởi 1 gene có nhiều allele.',
            'Tính trạng nhóm máu do 4 cặp gene tương tác với nhau theo kiểu cộng gộp cùng quy định.',
            'Tính trạng nhóm máu do gene đa hiệu quy định.'
          ],
          answer: 1,
          explain: 'Hệ ABO do một gene có 3 allele (IA, IB, IO) quy định, tạo ra nhiều kiểu hình khác nhau trong quần thể.'
        },
        {
          topic: 'Di truyền Mendel',
          q: 'Trước khi tiến hành các thí nghiệm lai một cặp tính trạng ở cây đậu Hà Lan (Pisum sativum), Mendel đã tiến hành hoạt động quan trọng nào sau đây?',
          options: [
            'Đề xuất giả thuyết di truyền.',
            'Thực hiện phép lai kiểm nghiệm.',
            'Đề xuất quy luật phân li.',
            'Tạo các dòng thuần chủng về từng tính trạng.'
          ],
          answer: 3,
          explain: 'Mendel chủ động tạo các dòng thuần chủng về từng tính trạng trước khi lai để đảm bảo P thuần và kết quả không bị lẫn.'
        },
        {
          topic: 'Di truyền Mendel',
          q: 'Mendel sử dụng phép lai nào để chứng minh giả thuyết tính trạng do 1 cặp nhân tố di truyền quy định?',
          options: ['Lai thuận nghịch', 'Lai phân tích', 'Lai trở lại', 'Lai cải tiến'],
          answer: 1,
          explain: 'Lai phân tích (lai với cá thể đồng hợp lặn) giúp xác định kiểu gene của cá thể trội, chứng minh giả thuyết một cặp nhân tố di truyền.'
        },
        {
          topic: 'Tương tác gene',
          q: 'Tính trạng màu da ở người do ít nhất mấy cặp gene quy định?',
          options: [
            'Do 2 cặp gene tương tác bổ sung.',
            'Do 2 cặp gene tương tác cộng gộp.',
            'Do 3 cặp gene tương tác bổ sung.',
            'Do 3 cặp gene tương tác cộng gộp.'
          ],
          answer: 3,
          explain: 'Màu da người do ít nhất 3 cặp gene tương tác cộng gộp quy định.'
        },
        {
          topic: 'Di truyền Mendel',
          q: 'Ở một loài thực vật, khi lai cây P thuần chủng hoa tím với cây hoa trắng thu được F1, cho F1 tự thụ phấn thu được F2. Để F2 có tỉ lệ kiểu hình 3 tím : 1 trắng thì cần thoả mãn những điều kiện nào dưới đây? (1) Tính trạng hoa trắng trội hoàn toàn so với hoa tím; (2) Số lượng cây F1 đem tự thụ phải đủ lớn; (3) Quá trình giảm phân xảy ra bình thường; (4) Tính trạng do 1 cặp gene quy định.',
          options: ['(1), (2) và (3)', '(2), (3) và (4)', '(1), (2) và (4)', '(1), (2), (3) và (4)'],
          answer: 1,
          explain: 'Để F2 có 3 : 1 cần: số lượng cá thể đủ lớn, giảm phân bình thường và tính trạng do 1 cặp gene quy định với tím trội hoàn toàn. Ý (1) sai vì nói hoa trắng trội.'
        },
        {
          topic: 'Di truyền Mendel',
          q: 'Thực hiện phép lai P: AaBbDD × AaBbdd, thu được tỉ lệ kiểu gene ở đời F1. Biết các gene phân li độc lập, quá trình giảm phân và thụ tinh diễn ra bình thường. Nhận định nào sau đây là đúng?',
          options: [
            'Kiểu gene AABbDd có tỉ lệ chiếm cao nhất đời con.',
            'Nhóm kiểu gene có tỉ lệ lớn nhất (25%) là kiểu gene mang 2 cặp dị hợp (AaBbDd).',
            'Tất cả các kiểu gene đồng hợp về 3 cặp gene đều có tỉ lệ bằng 1/8.',
            'Phép lai cho tối đa 6 loại kiểu gene ở đời con.'
          ],
          answer: 1,
          explain: 'AaBbDD × AaBbdd cho AaBbDd = 1/2 × 1/2 × 1 = 1/4 = 25% — tỉ lệ lớn nhất. AABbDd chỉ 1/8; không thể có kiểu gene DD ở đời con; số kiểu gene tối đa là 3 × 3 × 2 = 18.'
        },
        {
          topic: 'Tương tác gene',
          q: 'Ở người, xét 3 cặp gene nằm trên 3 cặp nhiễm sắc thể thường, các gene này quy định các enzyme khác nhau cùng tham gia vào quá trình chuyển hóa các chất trong cơ thể theo sơ đồ: Chất A → Chất B → Chất D → Sản phẩm P (enzyme A, B, D tương ứng do allele trội A, B, D quy định). Các allele đột biến lặn a, b và d không tạo được các enzyme A, B và D tương ứng. Khi chất A không được chuyển hóa thành chất B thì cơ thể bị bệnh A; khi chất B không được chuyển hóa thành chất D thì cơ thể bị bệnh B; khi chất D không được chuyển hóa thành sản phẩm P thì cơ thể bị bệnh D. Phát biểu nào sau đây không đúng?',
          options: [
            'Có tối đa 6 kiểu gene khác nhau cùng quy định bệnh B.',
            'Một người bị bệnh A kết hôn với một người bị bệnh D có thể sinh ra con không mắc bệnh.',
            'Một người bị bệnh A kết hôn với một người bị bệnh B có thể sinh ra một đứa con mắc cả hai bệnh A và B.',
            'Một cặp vợ chồng đều bình thường có thể sinh con đầu lòng mắc bệnh A và không mang allele trội.'
          ],
          answer: 1,
          explain: 'Bệnh A do aa; người bệnh A luôn truyền allele a nên con đều aa và mắc bệnh A, không thể hoàn toàn bình thường. Các ý còn lại đúng: bệnh B (A–bb) có 2 × 3 = 6 kiểu gene; aa × A–bb có thể sinh aa bb; AaBbDd × AaBbDd có thể sinh aabbdd.'
        }
      ],
      trueFalse: [
        {
          topic: 'Di truyền phân tử',
          image: 'img/sinh/2/image5.jpg',
          imageAlt: 'Các giai đoạn phiên mã ở sinh vật nhân sơ',
          q: 'Hình dưới đây mô tả các giai đoạn phiên mã ở sinh vật nhân sơ. Mỗi phát biểu sau là đúng hay sai?',
          statements: [
            { text: 'Trong quá trình này, enzyme RNA polymerase bám vào vùng khởi động của gene để bắt đầu quá trình phiên mã.', answer: true, explain: 'RNA polymerase bám vào vùng khởi động (promoter) để khởi đầu phiên mã.' },
            { text: 'Enzyme RNA polymerase trượt dọc theo mạch mã gốc trên gene theo chiều 3’ – 5’ để tổng hợp RNA có chiều 5’ → 3’.', answer: true, explain: 'Mạch mã gốc được đọc theo chiều 3’ → 5’, RNA tổng hợp theo chiều 5’ → 3’.' },
            { text: 'Nucleotide loại T của môi trường được lắp bổ sung với nucleotide loại A trên mạch khuôn của gene.', answer: false, explain: 'Trong phiên mã, nucleotide U của môi trường bắt cặp với A trên mạch khuôn, không phải T.' },
            { text: 'Trên phân tử mRNA đang được tổng hợp, nucleotide mới được thêm vào đầu 5’.', answer: false, explain: 'Nucleotide mới được gắn vào đầu 3’OH của RNA đang tổng hợp.' }
          ],
          explain: 'Phiên mã ở sinh vật nhân sơ: RNA polymerase bám promoter, đọc mạch gốc 3’ → 5’ và tổng hợp RNA 5’ → 3’.'
        },
        {
          topic: 'Công nghệ gene',
          image: 'img/sinh/2/image6.png',
          imageAlt: 'Quy trình tạo cây ngô chuyển gene Bt',
          q: 'Vi khuẩn Bacillus thuringiensis (Bt) mang gene mã hóa protein Cry (độc tố Bt) có khả năng gây độc và tiêu diệt sâu đục thân hại ngô. Vi khuẩn Agrobacterium tumefaciens có khả năng chuyển gene vào nhiễm sắc thể của tế bào thực vật nhờ một loại plasmid đặc biệt. Bằng công nghệ chuyển gene, các nhà khoa học đã tạo ra giống ngô chuyển gene Bt có khả năng tự tổng hợp protein này nhằm hạn chế tác hại của sâu bệnh (hình dưới). Mỗi phát biểu sau là đúng hay sai?',
          statements: [
            { text: 'Gene Bt được lấy từ hệ gene của Bacillus thuringiensis, còn plasmid thể truyền lấy từ Agrobacterium tumefaciens.', answer: true, explain: 'Gene Bt có nguồn gốc từ B. thuringiensis; plasmid thể truyền lấy từ A. tumefaciens.' },
            { text: 'Quá trình tạo DNA tái tổ hợp phải sử dụng enzyme cắt giới hạn (restriction enzyme) và enzyme nối (ligase).', answer: true, explain: 'Restriction enzyme cắt DNA và ligase nối các đoạn để tạo DNA tái tổ hợp.' },
            { text: 'Cây ngô chuyển gene sau khi tái sinh từ nuôi cấy mô sẽ chứa gene Bt trong tất cả các tế bào sinh dưỡng.', answer: true, explain: 'Tế bào ngô chuyển gene được nuôi cấy mô tái sinh thành cây; mọi tế bào sinh dưỡng đều mang gene Bt.' },
            { text: 'Quá trình phiên mã và dịch mã tổng hợp độc tố Bt trong cây ngô được thực hiện hoàn toàn bởi bộ máy sinh tổng hợp của tế bào thực vật.', answer: true, explain: 'Sau khi vào tế bào ngô, gene Bt được bộ máy phiên mã và dịch mã của tế bào thực vật biểu hiện.' }
          ],
          explain: 'Cây ngô chuyển gene Bt mang gene độc tố Bt trong hệ gene và tự tổng hợp protein diệt sâu.'
        },
        {
          topic: 'Di truyền Mendel',
          q: 'Ở một loài thực vật, xét 1 locus gene gồm 2 allele nằm trên NST thường. Allele A quy định hoa tím trội hoàn toàn so với allele a quy định hoa trắng. Cho hai cây hoa tím (P) dị hợp lai với nhau (Aa × Aa). Giả sử các allele phân li bình thường, các kiểu gene có sức sống như nhau. Mỗi phát biểu sau là đúng hay sai?',
          statements: [
            { text: 'Mỗi cây Aa khi giảm phân tạo 2 loại giao tử A và a với tỉ lệ bằng nhau (1A : 1a).', answer: true, explain: 'Aa giảm phân bình thường cho 1/2 A và 1/2 a.' },
            { text: 'Đời con F1 của phép lai thu được tỉ lệ kiểu gene lý thuyết là 1AA : 2Aa : 1aa.', answer: true, explain: 'Aa × Aa → 1/4 AA : 2/4 Aa : 1/4 aa.' },
            { text: 'Nếu F1 thu được 120 cây con, theo tỉ lệ lí thuyết, số cây hoa trắng thu được khoảng 30 cây.', answer: true, explain: 'Hoa trắng aa = 1/4 × 120 = 30 cây.' },
            { text: 'Cho một cây hoa tím bất kỳ ở F1 lai với cây hoa tím (P), luôn thu được tỉ lệ kiểu hình phân tính 3 hoa tím : 1 hoa trắng.', answer: false, explain: 'F1 hoa tím có thể là AA; AA × Aa cho 100% hoa tím, không phân tính 3 : 1.' }
          ],
          explain: 'Phép lai Aa × Aa cho 3 tím : 1 trắng; cây F1 tím có thể đồng hợp hoặc dị hợp.'
        },
        {
          topic: 'Tương tác gene',
          image: 'img/sinh/2/image7.png',
          imageAlt: 'Sơ đồ hình thành màu hoa qua hai enzyme A và B',
          q: 'Cho sơ đồ khái quát sự hình thành màu hoa ở một loài thực vật như sau. Giả sử rằng chất I và chất II có màu trắng, chất III có màu đỏ. Mỗi nhận định sau đây là Đúng hay Sai?',
          statements: [
            { text: 'Tính trạng màu hoa do hai gene không allele tương tác cộng gộp hình thành.', answer: false, explain: 'Đây là tương tác bổ sung (cần cả enzyme A và B), không phải cộng gộp.' },
            { text: 'Kiểu hình hoa màu trắng trong quần thể có tối đa 5 kiểu gene quy định.', answer: true, explain: 'Hoa trắng gồm AAbb, Aabb, aaBB, aaBb, aabb = 5 kiểu gene.' },
            { text: 'Phép lai AaBb × aabb cho đời con có kiểu hình hoa màu đỏ chiếm tỉ lệ 50%.', answer: false, explain: 'AaBb × aabb → AaBb (đỏ) = 1/4 = 25%, không phải 50%.' },
            { text: 'Giao phấn giữa hai cây (P) đều có hoa màu trắng thuần chủng, thu được F1. Cho F1 tự thụ phấn, thu được F2. Chọn ngẫu nhiên hai cây có hoa màu đỏ ở F2 cho giao phấn với nhau. Cho biết không có đột biến xảy ra, tính theo lí thuyết, xác suất để xuất hiện cây hoa màu trắng có kiểu gene đồng hợp lặn ở F3 là 1/81.', answer: true, explain: 'F1 AaBb; F2 đỏ gồm 1 AABB : 2 AABb : 2 AaBB : 4 AaBb. Chọn 2 cây đỏ: chỉ AaBb × AaBb mới cho aabb, xác suất (4/9)² × 1/16 = 1/81.' }
          ],
          explain: 'Chất III đỏ chỉ được tạo khi có cả enzyme A và B → kiểu gene A–B– quy định hoa đỏ.'
        }
      ],
      shortAnswer: [
        {
          topic: 'Di truyền phân tử',
          image: 'img/sinh/2/image8.png',
          imageAlt: 'Sơ đồ cơ chế tái bản DNA ở chạc ba tái bản',
          q: 'Hình sau đây mô tả cơ chế tái bản DNA. Dựa vào sơ đồ, những phát biểu nào dưới đây chính xác? (Nếu có nhiều hơn 01 phát biểu đúng, hãy xác định đáp án theo đúng thứ tự lớn dần.)',
          list: [
            '[a], [c], [d] lần lượt là enzyme tháo xoắn, DNA polymerase, ligase.',
            'Mô tả một nửa của một đơn vị tái bản.',
            '[b] đoạn này có đầu 3’OH để nucleotide tự do đầu tiên của mạch mới gắn vào.',
            'DNA polymerase tổng hợp mạch dẫn đầu và mạch gián đoạn đều theo chiều 3’ → 5’, nhưng mạch gián đoạn cần nhiều đoạn mồi RNA hơn.',
            'Trình tự 12345 chính là CATGA.'
          ],
          answer: '1235',
          accept: ['1235', '1-2-3-5', '1,2,3,5'],
          explain: '1 đúng: a – helicase, c – DNA polymerase, d – ligase. 2 đúng: hình chỉ mô tả một chạc ba (một nửa đơn vị tái bản). 3 đúng: đoạn mồi RNA có đầu 3’OH để DNA polymerase gắn nucleotide. 4 sai: DNA polymerase tổng hợp cả hai mạch theo chiều 5’ → 3’. 5 đúng: mạch mới bổ sung với G T A C T là C A T G A → 12345 = CATGA.'
        },
        {
          topic: 'Di truyền Mendel',
          q: 'Cho phép lai P: Aa × Aa. Nếu thu được 360 hợp tử phát triển bình thường, theo lý thuyết có bao nhiêu hợp tử mang kiểu gene aa ở đời F1?',
          answer: '90',
          accept: ['90'],
          explain: 'Aa × Aa → 1/4 aa; 360 × 1/4 = 90 hợp tử.'
        },
        {
          topic: 'Đột biến',
          q: 'Trong trường hợp đột biến thay thế một cặp nucleotide xảy ra trong vùng mã hóa của gene (không tính bộ ba mở đầu và bộ ba kết thúc), nếu đột biến không làm xuất hiện sớm bộ ba kết thúc thì chuỗi polypeptide do gene mã hóa có nhiều nhất bao nhiêu amino acid bị thay đổi?',
          answer: '1',
          accept: ['1', 'một'],
          explain: 'Thay thế một cặp nucleotide chỉ làm đổi một bộ ba, nên nhiều nhất 1 amino acid bị thay đổi.'
        },
        {
          topic: 'Nhiễm sắc thể',
          image: 'img/sinh/2/image9.png',
          imageAlt: 'Đoạn sợi nhiễm sắc thể 10 nm gồm các nucleosome',
          q: 'Cho một đoạn của sợi nhiễm sắc thể có đường kính 10 nm (sợi cơ bản) như hình dưới đây. Tính tổng số phân tử protein histone trong các nucleosome của đoạn sợi này.',
          answer: '48',
          accept: ['48'],
          explain: 'Hình có 6 nucleosome; mỗi nucleosome chứa 8 phân tử histone → 6 × 8 = 48.'
        },
        {
          topic: 'Điều hòa gene',
          image: 'img/sinh/2/image10.png',
          imageAlt: 'Sơ đồ điều hòa biểu hiện gene ở operon lac khi có lactose',
          q: 'Hình dưới đây mô tả cơ chế điều hòa biểu hiện gene ở operon lac của vi khuẩn E. coli trong môi trường có lactose. Khi môi trường có lactose, protein ức chế sẽ không bám vào được vùng O, RNA polymerase liên kết vào P, nhờ đó quá trình phiên mã xảy ra. Vị trí nào là nguyên nhân khiến cho protein ức chế bị bất hoạt?',
          answer: '3',
          accept: ['3', 'vị trí 3', 'lactose'],
          explain: 'Lactose (vị trí 3) gắn vào protein ức chế (vị trí 4) làm nó đổi cấu hình, không bám được vào vùng O.'
        },
        {
          topic: 'Di truyền Mendel',
          q: 'Cho một cây có kiểu gene AaBbCc tự thụ phấn. Biết rằng các cặp gene phân li độc lập và các allele trội là trội hoàn toàn. Theo lí thuyết, tỉ lệ cây mang cả 3 tính trạng trội ở đời con là bao nhiêu (làm tròn kết quả đến hai chữ số thập phân)?',
          answer: '0.42',
          answerLabel: '0,42',
          accept: ['0.42', '0,42', '42%', '0.421875', '0,421875', '27/64'],
          explain: 'AaBbCc tự thụ: A–B–C– = (3/4)³ = 27/64 = 0,421875 ≈ 0,42.'
        }
      ]
    }
  ]
};
