/* ==========================================================================
   TRẮC NGHIỆM SINH HỌC 12 — dữ liệu 2 đề kiểm tra HKI 2026–2027
   Phần I (trắc nghiệm nhiều lựa chọn ABCD) của đề minh họa và đề cuối HKI.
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
      ]
    }
  ]
};
