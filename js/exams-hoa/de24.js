/* Đề 16 · Cuối kì 1 – Chuyên Lê Quý Đôn (mã 121) */
(function (g) {
  'use strict';
  var E = g.Chem.Exams;
  function mc(t, o, a, e, x) { var q = { text: t, options: o, answer: a, explain: e }; if (x) for (var k in x) q[k] = x[k]; return q; }
  function tf(t, arr, x) { var q = { text: t, items: arr.map(function (r) { return { t: r[0], a: r[1], explain: r[2] }; }) }; if (x) for (var k in x) q[k] = x[k]; return q; }
  function sh(t, a, e, tol, x) { var q = { text: t, answer: a, explain: e, tol: tol !== undefined ? tol : 0.01 }; if (x) for (var k in x) q[k] = x[k]; return q; }

  E.part('de24', 'mcq', [
    mc('Tên gọi của ester CH3COOCH3 là', [
      'methyl formate.', 'methyl acetate.', 'ethyl acetate.', 'ethyl formate.'
    ], 1,
      'CH3COOCH3 được tạo từ acetic acid (CH3COOH) và methanol (CH3OH) nên có tên là methyl acetate. Đáp án B.'),
    mc('Cho thế điện cực chuẩn của các cặp oxi hoá – khử: Fe^{2+}/Fe, Ag^{+}/Ag, Mg^{2+}/Mg, Cu^{2+}/Cu lần lượt là –0,44 V; +0,799 V; –2,353 V; +0,340 V. Pin nào sau đây có sức điện động chuẩn lớn nhất?', [
      'Pin Mg – Cu.', 'Pin Fe – Cu.', 'Pin Mg – Ag.', 'Pin Fe – Ag.'
    ], 2,
      'E^{o}(pin) = E^{o}(cathode) – E^{o}(anode), lớn nhất khi ghép kim loại có tính khử mạnh nhất (Mg) với ion có tính oxi hoá mạnh nhất (Ag^{+}): 0,799 – (–2,353) = 3,152 V. Các pin còn lại có E^{o} nhỏ hơn. Đáp án C.'),
    mc('Saccharose là disaccharide có nhiều trong cây mía, hoa thốt nốt, củ cải đường. Maltose là disaccharide có nhiều trong mạch nha. Công thức phân tử của saccharose và maltose là', [
      'C6H12O6.', '(C6H10O5)n.', 'C12H22O11.', 'C3H8O3.'
    ], 2,
      'Saccharose và maltose đều là disaccharide tạo từ hai đơn vị monosaccharide nên có công thức phân tử C12H22O11. Đáp án C.'),
    mc('Carbohydrate nào sau đây chiếm thành phần chủ yếu trong quả nho chín?', [
      'Glucose.', 'Fructose.', 'Saccharose.', 'Tinh bột.'
    ], 0,
      'Glucose có nhiều trong quả nho chín (còn gọi là đường nho) và chiếm thành phần chủ yếu. Đáp án A.'),
    mc('Phân tử amino acid nào sau đây có 2 nhóm amino?', [
      'Lysine.', 'Valine.', 'Glutamic acid.', 'Alanine.'
    ], 0,
      'Lysine có công thức H2N–[CH2]4–CH(NH2)–COOH: hai nhóm –NH2 và một nhóm –COOH. Valine, alanine có một nhóm –NH2; glutamic acid có một nhóm –NH2 và hai nhóm –COOH. Đáp án A.'),
    mc('Phát biểu nào sau đây không đúng về peptide?', [
      'Phân tử peptide gồm các đơn vị α-amino acid liên kết với nhau bằng liên kết peptide.',
      'Dipeptide là chất mà phân tử gồm 2 đơn vị α-amino acid.',
      'Khi đun nóng peptide với dung dịch kiềm sẽ xảy ra phản ứng thủy phân.',
      'Trong phân tử tripeptide mạch hở có ba liên kết peptide.'
    ], 3,
      'Tripeptide mạch hở gồm 3 đơn vị α-amino acid nên chỉ có 3 – 1 = 2 liên kết peptide. Đáp án D.'),
    mc('Để tráng một lớp bạc lên ruột phích, người ta cho chất Z phản ứng với lượng dư dung dịch AgNO3 trong NH3, đun nóng. Chất Z là', [
      'glucose.', 'ethanol.', 'acetic acid.', 'saccharose.'
    ], 0,
      'Glucose còn nhóm –CHO nên có phản ứng tráng bạc với AgNO3/NH3. Saccharose không còn nhóm –OH hemiacetal nên không tham gia phản ứng này. Đáp án A.'),
    mc('Phát biểu nào sau đây đúng?', [
      'Nhỏ aniline vào dung dịch bromine thấy xuất hiện kết tủa vàng.',
      'Isopropyl amine là amine bậc 1.',
      'Dung dịch aniline làm quỳ tím hoá xanh.',
      'Ethylamine là chất lỏng ở điều kiện thường.'
    ], 1,
      'Isopropyl amine (CH3)2CH–NH2 chỉ có một nguyên tử H của NH3 bị thay thế bởi gốc hydrocarbon nên là amine bậc 1. Aniline tác dụng với bromine tạo kết tủa trắng; aniline có tính base yếu nên không làm quỳ tím hoá xanh; ethylamine là chất khí ở điều kiện thường. Đáp án B.'),
    mc('Poly(methyl methacrylate) (PMMA) cho ánh sáng truyền qua trên 90% nên được sử dụng làm thuỷ tinh hữu cơ. Thực hiện phản ứng trùng hợp monomer nào sau đây thu được PMMA?', [
      'CH2=C(CH3)-COOC2H5.', 'CH2=C(CH3)-COOCH3.', 'CH3COOCH=CH2.', 'CH2=CH-COOC2H5.'
    ], 1,
      'PMMA là poly(methyl methacrylate), tạo thành khi trùng hợp methyl methacrylate CH2=C(CH3)–COOCH3. Đáp án B.'),
    mc('Quá trình lưu hoá cao su thuộc loại phản ứng', [
      'cắt mạch polymer.', 'tăng mạch polymer.', 'giữ nguyên mạch polymer.', 'phân huỷ polymer.'
    ], 1,
      'Lưu hoá cao su tạo các cầu nối disulfide giữa các mạch, khâu các mạch lại thành mạng không gian nên thuộc phản ứng tăng mạch polymer. Đáp án B.'),
    mc('Cao su lưu hoá có tính đàn hồi, chịu nhiệt, lâu mòn, khó tan trong dung môi hơn cao su không lưu hoá. Trong quá trình lưu hoá đã xảy ra phản ứng khâu mạch polymer tạo mạng không gian bằng các cầu nối …………… với nhau.', [
      'sulfide.', 'disulfide.', 'disulfate.', 'trisulfide.'
    ], 1,
      'Các mạch cao su được nối với nhau bằng cầu nối disulfide –S–S– tạo thành mạng không gian. Đáp án B.'),
    mc('Composite là vật liệu được sử dụng rộng rãi trong đời sống. Cấu trúc vật liệu composite được cho như hình bên dưới.\n[[img:img/ck1/5/image2.png|Cấu trúc vật liệu composite]]\nHãy cho biết X, Y lần lượt là', [
      'Vật liệu cốt và vật liệu nền.', 'Vật liệu cốt và lớp sơn.', 'Vật liệu cốt và chất độn.', 'Vật liệu nền và vật liệu cốt.'
    ], 3,
      'Trong composite, vật liệu nền (nhựa, polymer) liên kết và bao quanh vật liệu cốt (sợi thuỷ tinh, sợi carbon…) giúp tăng độ bền. Hình cho thấy X là phần vật liệu nền, Y là các sợi vật liệu cốt. Đáp án D.'),
    mc('Phát biểu nào sau đây đúng?', [
      'Tơ polyamide rất bền trong môi trường acid.',
      'Tơ nylon–6,6 thuộc loại tơ tự nhiên.',
      'Cao su là vật liệu polymer có tính đàn hồi.',
      'Polyethylene được điều chế bằng phản ứng trùng ngưng ethylene.'
    ], 2,
      'Cao su là vật liệu polymer có tính đàn hồi. Tơ polyamide dễ bị thuỷ phân trong môi trường acid; nylon-6,6 là tơ tổng hợp; polyethylene được điều chế bằng phản ứng trùng hợp ethylene. Đáp án C.'),
    mc('Chất nào sau đây là thành phần chính của chất giặt rửa tổng hợp?', [
      'C15H31COONa.', '(C17H35COO)2Ca.', 'CH3-[CH2]11-C6H4-SO3Na.', 'C17H35COOK.'
    ], 2,
      'Chất giặt rửa tổng hợp chứa muối sodium của acid sulfonic có đuôi hydrocarbon dài, ví dụ CH3[CH2]11–C6H4–SO3Na. Ba chất còn lại là muối của acid béo – thành phần của xà phòng. Đáp án C.'),
    mc('Chất rắn X dạng sợi, màu trắng, không tan trong nước và các dung môi thông thường. Cho X tác dụng với hỗn hợp HNO3 đặc có H2SO4 đặc làm xúc tác, đun nóng thu được chất Y được dùng chế tạo thuốc súng không khói. Chất X và Y lần lượt là', [
      'tinh bột và cellulose triacetate.', 'cellulose và cellulose triacetate.', 'cellulose và cellulose trinitrate.', 'tinh bột và cellulose trinitrate.'
    ], 2,
      'X là cellulose (dạng sợi, màu trắng, không tan trong nước và dung môi thường). Cellulose phản ứng với HNO3 đặc/H2SO4 đặc tạo cellulose trinitrate – nguyên liệu chế tạo thuốc súng không khói. Đáp án C.'),
    mc('Thuốc thử được dùng để phân biệt hai dung dịch Ala-Ala-Gly với Gly-Ala là', [
      'NaOH.', 'HCl.', 'NaCl.', 'Cu(OH)2.'
    ], 3,
      'Ala-Ala-Gly có 2 liên kết peptide nên tạo màu tím với Cu(OH)2 (phản ứng biuret); Gly-Ala chỉ có 1 liên kết peptide nên không có màu tím. Đáp án D.'),
    mc('Cho sơ đồ mô tả cơ chế giặt rửa của xà phòng như sau:\n[[img:img/ck1/5/image5.png|Sơ đồ cơ chế giặt rửa của xà phòng qua các giai đoạn (1) – (4)]]\nHãy cho biết phát biểu nào sau đây là đúng?', [
      'Phần 1 là phần kị nước, phần 2 là phần ưa nước.',
      'Nếu sử dụng nước có tính cứng (chứa nhiều ion Ca^{2+}, Mg^{2+}) không ảnh hưởng đến chất lượng vải, đồng thời làm tăng tác dụng giặt rửa của xà phòng.',
      'Phân tử xà phòng và chất giặt rửa có khả năng xâm nhập vào vết bẩn dầu mỡ nhờ gốc kị nước.',
      'Xà phòng bị thủy phân trong môi trường kiềm.'
    ], 2,
      'Đuôi hydrocarbon kị nước của phân tử xà phòng xâm nhập vào vết dầu mỡ, đầu ưa nước quay ra ngoài tiếp xúc với nước và kéo vết bẩn vào dung dịch. Nước cứng làm giảm tác dụng giặt rửa của xà phòng; xà phòng bị thuỷ phân trong môi trường acid. Đáp án C.'),
    mc('Tiến hành thí nghiệm theo các bước sau:\n– Bước 1: Cho vài giọt dung dịch iodine vào ống nghiệm đựng sẵn 2 mL dung dịch hồ tinh bột.\n– Bước 2: Đun nóng dung dịch một lát, sau đó để nguội.\n(a) Sau bước 1 và 2, dung dịch thu được đều có màu xanh tím.\n(b) Mạch tinh bột xoắn lại tạo các lỗ rỗng, các lỗ rỗng này hấp phụ I2 tạo nên hợp chất màu xanh tím.\n(c) Nếu nhỏ vài giọt dung dịch iodine lên mặt cắt của quả chuối xanh thì màu xanh tím cũng xuất hiện.\n(d) Có thể dùng dung dịch iodine để phân biệt hai dung dịch riêng biệt gồm hồ tinh bột và saccharose.\nSố phát biểu đúng là', [
      '1.', '4.', '2.', '3.'
    ], 1,
      'Cả 4 phát biểu đều đúng: (a) đun nóng phức iodine – tinh bột mất màu, để nguội màu xanh tím trở lại; (b) đúng bản chất hấp phụ I2 trong các lỗ rỗng của mạch xoắn; (c) chuối xanh chứa nhiều tinh bột; (d) hồ tinh bột hoá xanh tím còn saccharose không đổi màu. Đáp án B.')
  ]);

  E.part('de24', 'tf', [
    tf('Tiến hành các thí nghiệm theo các bước sau:\n– Bước 1: Cho vào hai ống nghiệm (1) và (2) mỗi ống khoảng 1,0 mL ethyl acetate.\n– Bước 2: Thêm khoảng 2 mL dung dịch H2SO4 20% vào ống nghiệm (1) và khoảng 2 mL dung dịch NaOH 30% vào ống nghiệm (2).\n– Bước 3: Đun cách thuỷ ống nghiệm (1) và (2) trong cốc thuỷ tinh ở nhiệt độ 60 – 70 °C.', [
      ['Sau bước 2, chất lỏng trong cả hai ống nghiệm đều phân thành hai lớp.', true, 'Ethyl acetate ít tan trong cả dung dịch H2SO4 và dung dịch NaOH nên tách thành hai lớp.'],
      ['Sau bước 3, ở hai ống nghiệm đều thu được sản phẩm giống nhau.', false, 'Ống (1) thu được CH3COOH và C2H5OH; ống (2) thu được CH3COONa và C2H5OH.'],
      ['Sau bước 3, ở ống nghiệm (1) thể tích lớp chất lỏng phía trên giảm, ở ống nghiệm (2) tạo thành hỗn hợp đồng nhất.', true, 'Ống (1) ester thuỷ phân một phần (thuận nghịch) nên lớp ester giảm; ống (2) ester thuỷ phân hoàn toàn (một chiều), sản phẩm tan tốt nên hỗn hợp đồng nhất.'],
      ['Phản ứng thuỷ phân ester trong môi trường acid xảy ra tốt hơn trong môi trường kiềm.', false, 'Thuỷ phân trong acid là phản ứng thuận nghịch, trong kiềm là phản ứng một chiều nên kiềm thuỷ phân triệt để hơn.']]),
    tf('Cấu trúc một phân tử polymer X như sau:\n[[img:img/ck1/5/image6.jpeg|Cấu trúc một đoạn mạch của phân tử polymer X]]', [
      ['X là amylose.', false, 'X có mạch phân nhánh tại liên kết α-1,6-glycoside nên là amylopectin; amylose có mạch không phân nhánh.'],
      ['Phân tử X có liên kết α-1,4-glycoside và α-1,6-glycoside.', true, 'Các gốc glucose nối với nhau bằng liên kết α-1,4 tạo mạch chính; các nhánh nối vào mạch chính bằng liên kết α-1,6.'],
      ['Khi thuỷ phân không hoàn toàn X có thể thu được cả glucose và maltose.', true, 'Thuỷ phân không hoàn toàn tinh bột cắt dần mạch nên có thể thu được maltose (2 gốc glucose) và glucose.'],
      ['Tại một nhà máy rượu, cứ 10 tấn tinh bột (chứa 6,85% tạp chất trơ) sẽ sản xuất được 9,91875 m3 dung dịch ethanol 40° (khối lượng riêng của ethanol nguyên chất là 0,8 g/cm3). Hiệu suất của quá trình sản xuất là 43%.', false, 'm(tinh bột) = 10 × 93,15% = 9,315 tấn. V(ethanol nguyên chất) = 9,91875 × 0,4 = 3,9675 m3 → m = 3,174 tấn = 3174 kg → n(C2H5OH) ≈ 69,0 kmol. Theo sơ đồ C6H10O5 → 2C2H5OH: n(tinh bột) = 34,5 kmol → m = 34,5 × 162 = 5,589 tấn. Hiệu suất = 5,589 : 9,315 = 60%, không phải 43%.']]),
    tf('Glutamic acid là một α-amino acid tự nhiên, có trong nhiều loại thực phẩm, có công thức HOOCCH2CH2CH(NH2)COOH. Từ glutamic acid có thể điều chế monosodium glutamate (MSG) – chất điều vị phổ biến (mì chính), có công thức HOOCCH2CH2CH(NH2)COONa. MSG tạo vị umami đặc trưng.', [
      ['Glutamic acid có tính lưỡng tính.', true, 'Phân tử có nhóm –COOH (thể hiện tính acid) và nhóm –NH2 (thể hiện tính base) nên có tính lưỡng tính.'],
      ['Glutamic acid ở điều kiện thường là chất rắn, tan tốt trong nước.', true, 'Amino acid tồn tại ở dạng ion lưỡng cực nên là chất rắn kết tinh, tan tốt trong nước.'],
      ['Trong điện trường ở pH = 6,0, glutamic acid có xu hướng dịch chuyển về phía cực âm do nhóm amino bị proton hoá tạo thành ion dương.', false, 'Glutamic acid có 2 nhóm –COOH và 1 nhóm –NH2 nên pI < 7 (khoảng 3,2). Ở pH = 6 > pI, chất tồn tại dạng anion và dịch chuyển về phía cực dương.'],
      ['Để tách MSG, có thể kết tinh lại từ dung dịch nước bằng cách hạ nhiệt độ. Biết độ tan của MSG ở 60 °C là 112 gam/100 gam nước, ở 25 °C là 74 gam/100 gam nước; làm nguội 1,0 tấn dung dịch MSG bão hoà ở 60 °C xuống 25 °C thu được khoảng 215 kg tinh thể HOOCCH2CH2CH(NH2)COONa.H2O.', true, 'Trong 1 tấn dung dịch bão hoà ở 60 °C có 528,3 kg MSG và 471,7 kg nước. Gọi x (kg) là khối lượng tinh thể MSG.H2O tách ra: lượng MSG còn lại là 528,3 – x×169/187, lượng nước còn lại là 471,7 – x×18/187. Ở 25 °C: (528,3 – 0,9037x)/(471,7 – 0,0963x) = 0,74 → x ≈ 215 kg.']]),
    tf('Một pin Galvani Zn – Cu có cấu tạo như sau:\n[[img:img/ck1/5/image7.png|Sơ đồ pin Galvani Zn – Cu]]\nTrong đó, màng bán thấm chỉ cho nước và các anion đi qua. Biết rằng thể tích của các dung dịch đều là 0,50 L và nồng độ chất tan trong dung dịch là 1,00 M. Cho E^{o}(Cu^{2+}/Cu) = +0,340 V; E^{o}(Zn^{2+}/Zn) = –0,763 V.', [
      ['Sức điện động chuẩn của pin là 1,103 V.', true, 'E^{o}(pin) = E^{o}(Cu^{2+}/Cu) – E^{o}(Zn^{2+}/Zn) = 0,340 – (–0,763) = 1,103 V.'],
      ['Nồng độ SO4^{2-} (aq) trong dung dịch ZnSO4 tăng và trong dung dịch CuSO4 giảm dần.', true, 'Ở anode Zn bị oxi hoá tạo Zn^{2+}; anion SO4^{2-} qua màng bán thấm sang ngăn Zn để cân bằng điện tích nên nồng độ SO4^{2-} ở ngăn ZnSO4 tăng. Ở ngăn CuSO4, Cu^{2+} bị khử và SO4^{2-} chuyển sang ngăn kia nên nồng độ giảm.'],
      ['Dùng pin này thắp sáng một bóng đèn nhỏ với cường độ dòng điện I = 0,02 A. Nếu điện cực kẽm hao mòn 0,2 mol do pin phóng điện thì thời gian tối đa pin thắp sáng được bóng đèn là 268 giờ (làm tròn đến hàng đơn vị).', false, 'n(e) = 2 × 0,2 = 0,4 mol → Q = 0,4 × 96500 = 38600 C → t = Q : I = 38600 : 0,02 = 1 930 000 s ≈ 536 giờ, không phải 268 giờ.'],
      ['Khối lượng điện cực zinc (Zn) giảm đúng bằng khối lượng điện cực copper (Cu) tăng.', false, 'Số mol Zn tan bằng số mol Cu bám vào (0,2 mol) nhưng M(Zn) = 65 và M(Cu) = 64 nên Zn giảm 13 gam, Cu tăng 12,8 gam – hai khối lượng không bằng nhau.']])
  ]);

  E.part('de24', 'short', [
    sh('Phân tử khối của ethyl acetate là bao nhiêu?', 88,
      'Ethyl acetate CH3COOC2H5 có M = 4 × 12 + 8 × 1 + 2 × 16 = 88. Đáp số: 88.'),
    sh('Cho dãy các chất: saccharose, fructose, amylose, amylopectin và cellulose. Có bao nhiêu chất trong dãy khi thuỷ phân hoàn toàn tạo thành sản phẩm duy nhất là glucose?', 3,
      'Amylose, amylopectin và cellulose đều là polysaccharide tạo từ các gốc glucose nên thuỷ phân hoàn toàn chỉ cho glucose (3 chất). Saccharose thuỷ phân cho glucose và fructose; fructose không bị thuỷ phân. Đáp số: 3.'),
    sh('Cho các amine: (1) CH3NH2, (2) CH3–NH–CH3, (3) C2H5NH2, (4) CH3–NH–C2H5, (5) C6H5NH2. Hãy sắp xếp các chất là amine bậc một trong các chất trên theo số thứ tự tăng dần (ví dụ 12, 134, …).', '135',
      'Amine bậc một có một gốc hydrocarbon gắn vào nguyên tử nitrogen: (1), (3), (5). Chất (2) và (4) là amine bậc hai. Đáp số: 135.'),
    sh('Số liên kết peptide trong phân tử Ala-Gly-Ala-Gly là bao nhiêu?', 3,
      'Tetrapeptide gồm 4 đơn vị α-amino acid nên có 4 – 1 = 3 liên kết peptide. Đáp số: 3.'),
    sh('Cho giá trị thế điện cực chuẩn của một số cặp oxi hoá – khử: E^{o}(Ni^{2+}/Ni) = –0,25 V; E^{o}(Sn^{2+}/Sn) = –0,14 V; E^{o}(Zn^{2+}/Zn) = –0,76 V; E^{o}(Pb^{2+}/Pb) = –0,13 V. Từ 4 cặp oxi hoá – khử trên, có thể tạo ra pin Galvani có sức điện động chuẩn lớn nhất là bao nhiêu volt?', 0.63,
      'Sức điện động lớn nhất khi ghép cặp có thế điện cực nhỏ nhất (Zn^{2+}/Zn) làm anode với cặp có thế điện cực lớn nhất (Pb^{2+}/Pb) làm cathode: E^{o} = –0,13 – (–0,76) = 0,63 V. Đáp số: 0,63.'),
    sh('Cho cấu tạo của một đoạn mạch trong phân tử polymer X:\n[[img:img/ck1/5/image11.png|Một đoạn mạch của polymer X]]\nMonomer tổng hợp nên polymer X có phân tử khối bằng bao nhiêu amu?', 104,
      'Đoạn mạch có dạng –CH2–CH(C6H5)– lặp lại nên monomer là styrene C6H5CH=CH2 (C8H8). M = 8 × 12 + 8 × 1 = 104 amu. Đáp số: 104.')
  ]);
})(window);
