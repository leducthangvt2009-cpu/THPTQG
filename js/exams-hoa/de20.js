/* Đề 12 · Cuối kì 1 – Đề ôn tổng hợp 2026–2027 */
(function (g) {
  'use strict';
  var E = g.Chem.Exams;
  function mc(t, o, a, e, x) { var q = { text: t, options: o, answer: a, explain: e }; if (x) for (var k in x) q[k] = x[k]; return q; }
  function tf(t, arr, x) { var q = { text: t, items: arr.map(function (r) { return { t: r[0], a: r[1], explain: r[2] }; }) }; if (x) for (var k in x) q[k] = x[k]; return q; }
  function sh(t, a, e, tol, x) { var q = { text: t, answer: a, explain: e, tol: tol !== undefined ? tol : 0.01 }; if (x) for (var k in x) q[k] = x[k]; return q; }

  E.part('de20', 'mcq', [
    mc('Chất nào sau đây là ester?', ['HCOOH.', 'CH_{3}CHO.', 'CH_{3}OH.', 'CH_{3}COOC_{2}H_{5}.'], 3,
      'Ester có nhóm chức –COO–. CH3COOC2H5 là ethyl acetate, tạo từ acetic acid và ethanol. HCOOH là carboxylic acid, CH3CHO là aldehyde, CH3OH là alcohol. Đáp án D.'),
    mc('Quần áo bị dính bẩn bởi dầu luyn (dầu nhớt). Nên sử dụng chất nào sau đây để loại bỏ vết bẩn đó?', [
      'Dung dịch muối ăn.', 'Chất giặt rửa tổng hợp.', 'Dung dịch HCl.', 'Dung dịch NaOH.'
    ], 1,
      'Dầu nhớt là chất không phân cực, không tan trong nước. Chất giặt rửa tổng hợp có phân tử gồm đuôi kị nước (gắn vào dầu) và đầu ưa nước, tạo nhũ tương và cuốn dầu ra khỏi vải. Đáp án B.'),
    mc('Công thức cấu tạo dạng mạch vòng α-fructose là', [
      '[[img:img/ck1/1/image2.png|Công thức A]]',
      '[[img:img/ck1/1/image3.png|Công thức B]]',
      '[[img:img/ck1/1/image4.png|Công thức C]]',
      '[[img:img/ck1/1/image5.png|Công thức D]]'
    ], 2,
      'Fructose tạo vòng 5 cạnh (furanose) do nhóm –OH ở C5 cộng vào nhóm C=O ở C2. α-fructofuranose có nhóm –OH hemiacetal tại C2 hướng xuống, ngược phía với –CH2OH ở C1 (hình C). A, B là dạng vòng 6 cạnh của glucose; D là β-fructofuranose. Đáp án C.'),
    mc('Cellulose có cấu tạo mạch không phân nhánh, mỗi gốc C_{6}H_{10}O_{5} có 3 nhóm OH, nên có thể viết là', [
      '[C_{6}H_{5}O_{2}(OH)_{3}]_{n}.', '[C_{6}H_{8}O_{2}(OH)_{3}]_{n}.', '[C_{6}H_{7}O_{2}(OH)_{3}]_{n}.', '[C_{6}H_{7}O_{3}(OH)_{3}]_{n}.'
    ], 2,
      'Mỗi mắt xích cellulose là C6H10O5, tương đương C6H7O2(OH)3. Công thức đúng là [C6H7O2(OH)3]n; các phương án còn lại sai số nguyên tử H hoặc O. Đáp án C.'),
    mc('Ở nhiệt độ thường, nhỏ vài giọt dung dịch iodine vào hồ tinh bột thấy xuất hiện màu', [
      'vàng.', 'nâu đỏ.', 'xanh tím.', 'hồng.'
    ], 2,
      'Iodine tạo phức màu xanh tím với amylose trong tinh bột ở nhiệt độ thường. Đáp án C.'),
    mc('Polymer thiên nhiên X được sinh ra trong quá trình quang hợp của cây xanh. Ở nhiệt độ thường, X tạo với dung dịch iodine hợp chất có màu xanh tím. Polymer X là', [
      'tinh bột.', 'cellulose.', 'saccharose.', 'glycogen.'
    ], 0,
      'Tinh bột được tổng hợp trong quang hợp và cho màu xanh tím với iodine. Cellulose không có phản ứng màu đặc trưng này; saccharose là disaccharide, không phải polymer; glycogen là polysaccharide dự trữ ở động vật. Đáp án A.'),
    mc('Amine được ứng dụng trong nhiều lĩnh vực, như tổng hợp', [
      'chất dẻo.', 'polyamide.', 'poly(vinyl chloride).', 'tơ acetate.'
    ], 1,
      'Diamine phản ứng với dicarboxylic acid tạo polyamide (ví dụ nylon-6,6). PVC được tổng hợp từ vinyl chloride; tơ acetate từ cellulose. Đáp án B.'),
    mc('Amino acid là hợp chất hữu cơ trong phân tử', [
      'chứa nhóm carboxyl và nhóm amino.', 'chỉ chứa nhóm amino.', 'chỉ chứa nhóm carboxyl.', 'chỉ chứa nitrogen hoặc carbon.'
    ], 0,
      'Amino acid là hợp chất tạp chức, phân tử chứa đồng thời nhóm –COOH (carboxyl) và –NH2 (amino). Đáp án A.'),
    mc('Loại liên kết được hình thành giữa các amino acid trong peptide được gọi là', [
      'liên kết ion.', 'liên kết hydrogen.', 'liên kết peptide.', 'liên kết cộng hoá trị.'
    ], 2,
      'Liên kết –CO–NH– giữa nhóm carboxyl của amino acid này và nhóm amino của amino acid kia gọi là liên kết peptide (liên kết amide). Đáp án C.'),
    mc('Poly(vinyl chloride) (PVC) là một loại chất dẻo phổ biến, được sử dụng làm vỏ dây điện, ống dẫn nước thải, áo mưa, vải giả da,... PVC có công thức cấu tạo là:', [
      '[[img:img/ck1/1/image7.png|Công thức A]]',
      '[[img:img/ck1/1/image8.png|Công thức B]]',
      '[[img:img/ck1/1/image9.png|Công thức C]]',
      '[[img:img/ck1/1/image10.png|Công thức D]]'
    ], 3,
      'PVC được trùng hợp từ CH2=CHCl, mắt xích là –CH2–CH(Cl)– (hình D). A là polyethylene, B là polypropylene, C là polystyrene. Đáp án D.'),
    mc('Để hạn chế tình trạng ô nhiễm môi trường khi sử dụng đồ nhựa, có thể thực hiện biện pháp như hình bên. Nội dung của biện pháp này là', [
      'Tái chế và tái sử dụng đồ nhựa đã dùng.',
      'Hạn chế các loại bao bì nhựa, túi nylon.',
      'Mang theo túi đựng khi đi mua sắm.',
      'Sử dụng vật liệu phân hủy sinh học.'
    ], 0,
      'Hình cho thấy chai nhựa đã qua sử dụng được cắt và dùng làm chậu trồng cây – đó là tái chế, tái sử dụng đồ nhựa. Các phương án B, C, D là biện pháp khác, không phải nội dung của hình. Đáp án A.',
      { img: { src: 'img/ck1/1/image11.png', alt: 'Chai nhựa đã qua sử dụng được tái sử dụng làm chậu trồng cây' } }),
    mc('Thế điện cực chuẩn của một kim loại là gì?', [
      'Thế điện cực của kim loại trong dung dịch điện ly 0,1 M.',
      'Thế điện cực của kim loại trong dung dịch điện ly 1 M ở nhiệt độ 25°C.',
      'Thế điện cực của kim loại trong dung dịch điện ly 1 M ở nhiệt độ 0°C.',
      'Thế điện cực của kim loại trong dung dịch điện ly 2 M ở nhiệt độ 25°C.'
    ], 1,
      'Thế điện cực chuẩn đo ở điều kiện chuẩn: nồng độ ion kim loại 1 M (hoạt độ 1), áp suất 1 bar, nhiệt độ 25°C (298 K). Đáp án B.'),
    mc('Trong công nghiệp, quá trình điện phân dung dịch NaCl bão hoà (điện cực trơ, có màng ngăn xốp) tạo ra khí nào sau đây ở cathode?', [
      'Hydrogen.', 'Chlorine.', 'Oxygen.', 'Hydrogen chloride.'
    ], 0,
      'Ở cathode xảy ra sự khử nước: 2H2O + 2e → H2 + 2OH−, sinh ra khí hydrogen. Ở anode Cl− bị oxi hóa thành Cl2. Đáp án A.'),
    mc('Có 4 ester no, đơn chức, mạch hở được kí hiệu ngẫu nhiên là X, Y, Z, T. Phân tử của mỗi ester đều được tạo bởi một carboxylic acid mạch không phân nhánh và ethyl alcohol. Độ tan của X, Y, Z, T trong nước ở cùng điều kiện lần lượt là 8,7; 10,5; 2,2 và 4,9 g/100 g nước. Ester có nhiều nguyên tử carbon nhất trong phân tử là', [
      'Y.', 'T.', 'X.', 'Z.'
    ], 3,
      'Các ester đều là ethyl ester nên độ dài mạch carbon phụ thuộc gốc acid. Độ tan trong nước giảm khi mạch carbon dài ra; Z có độ tan nhỏ nhất (2,2 g/100 g nước) nên có nhiều nguyên tử carbon nhất. Đáp án D.'),
    mc('Mạch nha là tên gọi khác của carbohydrate nào sau đây?', [
      'Glucose.', 'Fructose.', 'Saccharose.', 'Maltose.'
    ], 3,
      'Mạch nha là maltose – disaccharide tạo thành khi thủy phân không hoàn toàn tinh bột, có vị ngọt nhẹ. Đáp án D.'),
    mc('Phát biểu nào sau đây về xà phòng là đúng?', [
      'Xà phòng có thành phần chính là muối sodium hoặc potassium của carboxylic acid.',
      'Các phân tử xà phòng đều có đầu kị nước gắn với đuôi dài ưa nước.',
      'Xà phòng mất tính giặt rửa khi sử dụng với nước cứng.',
      'Nhược điểm của xà phòng là khó bị phân huỷ hoặc phân huỷ chậm, do đó gây hại cho hệ sinh thái.'
    ], 2,
      'Xà phòng là muối sodium/potassium của acid béo (không phải mọi carboxylic acid), nên A chưa chính xác. B sai vì đầu ưa nước, đuôi kị nước. D sai vì xà phòng dễ bị phân hủy sinh học. C đúng: ion Ca2+, Mg2+ trong nước cứng tạo kết tủa với xà phòng, làm mất tính giặt rửa. Đáp án C.'),
    mc('Cho các thông tin sau:\nX(s) + YSO_{4}(aq) → không có phản ứng;\nZ(s) + YSO_{4}(aq) → Y(s) + ZSO_{4}(aq).\nTrong đó X, Y, Z là các kim loại. Dãy nào sau đây sắp xếp đúng các kim loại theo mức độ hoạt động của chúng?', [
      'X > Y > Z.', 'Z > Y > X.', 'Y > X > Z.', 'Y > Z > X.'
    ], 1,
      'X không đẩy được Y ra khỏi muối nên X kém hoạt động hơn Y. Z đẩy được Y ra khỏi muối nên Z hoạt động mạnh hơn Y. Vậy Z > Y > X. Đáp án B.'),
    mc('Một sinh viên thực hiện quá trình điện phân dung dịch NaCl bão hòa bằng hệ điện phân sử dụng các điện cực than chì và có màng ngăn xốp. Sau một thời gian bạn sinh viên ngắt dòng điện và thu được dung dịch X. Trong thí nghiệm trên, phát biểu nào sau đây đúng khi nói về dung dịch X?', [
      'Dung dịch X làm phenolphtalein chuyển sang màu xanh.',
      'Dung dịch X làm phenolphtalein chuyển sang màu hồng.',
      'Dung dịch X làm quỳ tím chuyển sang màu hồng.',
      'Dung dịch X không làm phenolphtalein hay quỳ tím đổi màu.'
    ], 1,
      'Điện phân NaCl bão hòa có màng ngăn tạo NaOH ở khu vực cathode: 2NaCl + 2H2O → 2NaOH + H2 + Cl2. Dung dịch X có tính base nên phenolphtalein từ không màu chuyển sang màu hồng. Đáp án B.'),
    mc('Cho các phát biểu sau:\n(a) Ở nhiệt độ thường, Cu(OH)_{2} tan được trong dung dịch glycerol.\n(b) Ở nhiệt độ thường, C_{2}H_{4} phản ứng được với nước bromine.\n(c) Đốt cháy hoàn toàn CH_{3}COOCH_{3} thu được số mol CO_{2} bằng số mol H_{2}O.\n(d) HCOOCH_{3} phản ứng được với dung dịch AgNO_{3}/NH_{3}.\nSố phát biểu đúng là', [
      '3.', '4.', '1.', '2.'
    ], 1,
      '(a) Đúng: glycerol có các nhóm –OH kề nhau, hòa tan Cu(OH)2 tạo dung dịch xanh lam. (b) Đúng: C2H4 cộng Br2 làm mất màu nước bromine. (c) Đúng: CH3COOCH3 có công thức C3H6O2, đốt cháy cho nCO2 = nH2O. (d) Đúng: HCOOCH3 có gốc formate, tham gia phản ứng tráng bạc với AgNO3/NH3. Có 4 phát biểu đúng. Đáp án B.'),
    mc('Cho các phát biểu sau về carbohydrate:\n(a) Saccharose và fructose không phải là đường khử.\n(b) Amylopectin phân nhánh là do sự xuất hiện của liên kết α-1,6-glycoside.\n(c) Cellulose không phân nhánh do chỉ xuất hiện liên kết β-1,4-glycoside.\n(d) Số nhóm –OH trong phân tử saccharose là 8.\nSố phát biểu đúng là', [
      '1.', '2.', '3.', '4.'
    ], 2,
      '(a) Sai: fructose là đường khử (có thể chuyển thành dạng mạch hở chứa –CHO), chỉ saccharose không phải đường khử. (b) Đúng: các nhánh của amylopectin nối với mạch chính bằng liên kết α-1,6-glycoside. (c) Đúng: cellulose chỉ có liên kết β-1,4-glycoside nên mạch không phân nhánh. (d) Đúng: saccharose có 8 nhóm –OH. Có 3 phát biểu đúng. Đáp án C.')
  ]);

  E.part('de20', 'tf', [
    tf('Aspirin được sử dụng làm thuốc giảm đau, hạ sốt. Sau khi uống, aspirin bị thủy phân trong cơ thể tạo thành salicylic acid. Salicylic acid ức chế quá trình sinh tổng hợp prostaglandin (chất gây đau, sốt và viêm khi nồng độ trong máu cao hơn mức bình thường).', [
      ['Aspirin có công thức phân tử C_{9}H_{8}O_{4}.', true, 'Aspirin (acetylsalicylic acid) có công thức phân tử C9H8O4, khối lượng mol 180 g/mol.'],
      ['Salicylic acid có công thức phân tử C_{7}H_{6}O_{3}.', true, 'Salicylic acid (2-hydroxybenzoic acid) có công thức phân tử C7H6O3.'],
      ['Aspirin có độ bất bão hòa k = 5.', false, 'Với C9H8O4: k = (2 × 9 + 2 – 8) : 2 = 6, không phải 5.'],
      ['Salicylic acid là hợp chất hữu cơ đa chức.', false, 'Salicylic acid có hai nhóm chức khác nhau (–OH phenol và –COOH) nên là hợp chất tạp chức; “đa chức” thường chỉ hợp chất có nhiều nhóm chức giống nhau.']
    ], { img: { src: 'img/ck1/1/image14.png', alt: 'Phản ứng thủy phân aspirin tạo salicylic acid và acetic acid' } }),
    tf('Thêm vài giọt nước bromine vào ống nghiệm chứa dung dịch potassium iodide và hồ tinh bột, lắc đều.', [
      ['Hồ tinh bột đã nhận biết được sự tạo thành iodine.', true, 'Iodine sinh ra tạo phức màu xanh tím với tinh bột, chứng tỏ phản ứng đã tạo I2.'],
      ['Nước bromine mất màu. Dung dịch chuyển sang màu xanh tím.', true, 'Br2 + 2KI → 2KBr + I2: bromine bị khử mất màu, I2 tạo màu xanh tím với hồ tinh bột.'],
      ['Phản ứng xong, đun nóng dung dịch không thấy có hiện tượng xảy ra.', false, 'Đun nóng làm phức I2–tinh bột bị phân hủy, màu xanh tím nhạt dần và mất; iodine cũng có thể bay hơi.'],
      ['Thay nước bromine bằng nước chlorine, hiện tượng xảy ra tương tự.', true, 'Cl2 cũng oxi hóa I− thành I2: Cl2 + 2KI → 2KCl + I2, nên vẫn xuất hiện màu xanh tím.']
    ]),
    tf('Alliin là một amino acid có trong tỏi tươi, khi đập dập hay nghiền, enzyme alliinase sẽ chuyển hoá alliin thành allicin, tạo ra mùi đặc trưng của tỏi.', [
      ['Cấu trúc ion lưỡng cực của phân tử alliin là [[img:img/ck1/1/image16.png|Cấu trúc ion lưỡng cực của alliin]]', true, 'Alliin tồn tại dạng ion lưỡng cực với nhóm –COO− và –NH3+ như hình, do nhóm –COOH nhường H+ cho nhóm –NH2.'],
      ['Alliin là một amino acid no, mạch hở chỉ chứa nhóm –COOH và –NH_{2}.', false, 'Alliin còn có nhóm sulfoxide –S(=O)– và gốc allyl chứa liên kết C=C, nên không phải amino acid no và không chỉ chứa –COOH, –NH2.'],
      ['Allicin không thuộc loại amino acid.', true, 'Allicin không có đồng thời nhóm –COOH và –NH2; nó là hợp chất thiosulfinate.'],
      ['Minh ăn 50 g tỏi tươi mỗi ngày để hỗ trợ sức khỏe. Tỏi chứa 0,2% alliin (tính theo khối lượng). Trong cơ thể, chỉ 80% alliin được hấp thu. Lượng alliin cơ thể Minh hấp thu được từ 50 g tỏi tươi là 0,09 g.', false, 'm(alliin hấp thu) = 50 × 0,2% × 80% = 0,08 g, không phải 0,09 g.']
    ], { img: { src: 'img/ck1/1/image15.jpeg', alt: 'Công thức cấu tạo của alliin và allicin' } }),
    tf('Trong quá trình một pin Galvani đang hoạt động.', [
      ['Năng lượng được chuyển đổi từ hóa năng thành điện năng.', true, 'Pin Galvani biến đổi hóa năng của phản ứng oxi hóa – khử thành điện năng.'],
      ['Xảy ra phản ứng oxi hoá - khử tự diễn biến.', true, 'Phản ứng oxi hóa – khử ở hai điện cực tự diễn biến khi pin hoạt động.'],
      ['Quá trình oxi hóa và quá trình khử xảy ra riêng biệt ở hai điện cực.', true, 'Oxi hóa xảy ra ở anode, khử xảy ra ở cathode; electron di chuyển qua dây dẫn tạo dòng điện.'],
      ['Sức điện động của pin không thay đổi theo thời gian.', false, 'Khi pin hoạt động, nồng độ các ion thay đổi nên sức điện động giảm dần; khi đạt cân bằng, E = 0.']
    ])
  ]);

  E.part('de20', 'short', [
    sh('Cho các kim loại sau: Cr, Ag, Cu, Mn, Zn. Có bao nhiêu kim loại có thể được dùng để bảo vệ đường ống sắt khỏi bị gỉ?', 3,
      'Kim loại bảo vệ sắt phải hoạt động hơn Fe, tức có E°(M^{n+}/M) < E°(Fe^{2+}/Fe) = –0,44 V. Trong dãy, Cr (–0,74 V), Mn (–1,18 V) và Zn (–0,76 V) thỏa mãn; Ag (+0,80 V) và Cu (+0,34 V) không thỏa mãn. Vậy có 3 kim loại. Đáp số: 3.'),
    sh('Trong số 4 carbohydrate: glucose, fructose, saccharose và maltose, có bao nhiêu carbohydrate có nhóm –OH hemiacetal trong phân tử?', 2,
      'Glucose và maltose còn nhóm –OH hemiacetal (ở maltose là nhóm hemiacetal tự do ở đầu mạch không tham gia liên kết glycoside). Fructose có nhóm –OH hemiketal; saccharose không còn nhóm hemiacetal vì cả hai carbon anomer đều tham gia liên kết glycoside. Đáp số: 2.'),
    sh('Số đồng phân amine bậc 2 ứng với công thức phân tử C_{4}H_{11}N bằng bao nhiêu?', 3,
      'Các amine bậc 2: CH3–NH–CH2–CH2–CH3; CH3–NH–CH(CH3)2; CH3–CH2–NH–CH2–CH3. Vậy có 3 đồng phân. Đáp số: 3.'),
    sh('Cellulose triacetate (CTA, [C_{6}H_{7}O_{2}(OOCCH_{3})]_{n}) là polymer được sản xuất thương mại lần đầu tiên ở Mỹ vào năm 1954. Polymer này được dùng để sản xuất tơ sợi chống nhăn, màng cho màn hình tinh thể lỏng,... Một đoạn mạch cellulose triacetate có phân tử khối là 345600 thì chứa bao nhiêu mắt xích?', 1200,
      'Mỗi mắt xích CTA là C12H16O8, có M = 12 × 12 + 16 × 1 + 8 × 16 = 288 g/mol. Số mắt xích n = 345600 : 288 = 1200. Đáp số: 1200.'),
    sh('Dầu gió xanh Thiên Thảo là sản phẩm dùng để trị cảm, ho, nhức đầu, say tàu xe,... Mỗi chai dầu 12 mL chứa 2,16 g methyl salicylate. Methyl salicylate được điều chế từ salicylic acid và methanol theo phản ứng:\nHOC_{6}H_{4}COOH + CH_{3}OH ⇌ HOC_{6}H_{4}COOCH_{3} + H_{2}O (xúc tác H_{2}SO_{4} đặc, t°).\nĐể sản xuất một triệu hộp, mỗi hộp 12 chai dầu, cần tối thiểu m tấn salicylic acid, với hiệu suất cả quá trình là 80%. Giá trị của m là (làm tròn đến hàng phần mười).', 29.4,
      'Khối lượng methyl salicylate cần: 1 000 000 × 12 × 2,16 = 25 920 000 g = 25,92 tấn.\nTheo phương trình, 138 g salicylic acid tạo 152 g methyl salicylate. Khối lượng salicylic acid theo lí thuyết: 25,92 × 138 : 152 ≈ 23,53 tấn.\nHiệu suất 80% nên thực tế cần: 23,53 : 0,8 ≈ 29,4 tấn. Đáp số: 29,4.', 0.05),
    sh('Một khẩu phần thịt gà nướng 100 g chứa khoảng 25 g protein. Một người trong ngày đã ăn 150 g thịt gà, 200 g cá hồi (chứa 22 g protein/100 g) và 50 g phô mai (chứa 7 g protein/100 g). Hãy tính tổng lượng protein người đó đã hấp thụ từ các thực phẩm này (gam).', 85,
      'Protein từ thịt gà: 150 × 25 : 100 = 37,5 g. Protein từ cá hồi: 200 × 22 : 100 = 44 g. Protein từ phô mai: 50 × 7 : 100 = 3,5 g. Tổng: 37,5 + 44 + 3,5 = 85 g. Đáp số: 85.')
  ]);
})(window);
