/* Đề 16 · Cuối kì 1 – Chuyên Lê Quý Đôn TP. Hồ Chí Minh (mã 1102) */
(function (g) {
  'use strict';
  var E = g.Chem.Exams;
  function mc(t, o, a, e, x) { var q = { text: t, options: o, answer: a, explain: e }; if (x) for (var k in x) q[k] = x[k]; return q; }
  function tf(t, arr, x) { var q = { text: t, items: arr.map(function (r) { return { t: r[0], a: r[1], explain: r[2] }; }) }; if (x) for (var k in x) q[k] = x[k]; return q; }
  function sh(t, a, e, tol, x) { var q = { text: t, answer: a, explain: e, tol: tol !== undefined ? tol : 0.01 }; if (x) for (var k in x) q[k] = x[k]; return q; }

  E.part('de21', 'mcq', [
    mc('Carbohydrate nào sau đây thuộc loại disaccharide?', ['Tinh bột.', 'Fructose.', 'Maltose.', 'Glucose.'], 2,
      'Disaccharide gồm 2 đơn vị monosaccharide: saccharose, maltose, lactose. Tinh bột là polysaccharide; fructose và glucose là monosaccharide. Đáp án C.'),
    mc('Phát biểu nào sau đây sai về tính chất của ester và chất béo?', [
      'Ethyl formate có thể thủy phân trong môi trường acid.',
      'Chất béo là triester của glycerol với acid béo.',
      'Dầu thực vật thường chứa nhiều gốc acid béo không no.',
      'Tristearin làm mất màu nước bromine ở điều kiện thường do chứa liên kết C=C.'
    ], 3,
      'Tristearin là triester của glycerol với stearic acid (C17H35COOH) – acid béo no, không có liên kết C=C nên không làm mất màu nước bromine. A, B, C đúng. Đáp án D.'),
    mc('Polymer là hợp chất có phân tử khối …..(1)….. do nhiều …..(2)….. liên kết với nhau tạo nên. Cụm từ thích hợp điền vào (1), (2) lần lượt là', [
      '(1) nhỏ, (2) mắt xích.', '(1) nhỏ, (2) đơn vị lớn.', '(1) lớn, (2) mắt xích.', '(1) lớn, (2) đơn vị lớn.'
    ], 2,
      'Polymer có phân tử khối lớn, được tạo nên từ nhiều mắt xích (monomer) liên kết với nhau. Đáp án C.'),
    mc('Khi thủy phân hoàn toàn saccharose, hai monosaccharide thu được là', [
      'glucose và glucose.', 'glucose và fructose.', 'fructose và fructose.', 'glucose và maltose.'
    ], 1,
      'Saccharose được cấu tạo từ một gốc glucose và một gốc fructose; thủy phân cho glucose và fructose. Đáp án B.'),
    mc('Khi thủy phân hoàn toàn cellulose trong môi trường acid thích hợp, phản ứng này thuộc loại phản ứng nào của polymer?', [
      'Giữ nguyên mạch polymer.', 'Tăng mạch polymer.', 'Trùng hợp.', 'Cắt mạch polymer.'
    ], 3,
      'Cellulose bị thủy phân thành các phân tử glucose, mạch polymer bị cắt ngắn → phản ứng cắt mạch polymer. Đáp án D.'),
    mc('Trong pin Galvani đang hoạt động, quá trình oxi hóa xảy ra tại', [
      'cầu muối.', 'cathode.', 'anode.', 'dây dẫn.'
    ], 2,
      'Tại anode (cực âm) xảy ra quá trình oxi hóa kim loại; tại cathode (cực dương) xảy ra quá trình khử ion. Đáp án C.'),
    mc('Cho E°(Mg²⁺/Mg) = −2,37 V; E°(Zn²⁺/Zn) = −0,76 V; E°(Cu²⁺/Cu) = +0,34 V. Thứ tự giảm dần tính khử của các kim loại ở điều kiện chuẩn là', [
      'Cu > Zn > Mg.', 'Mg > Zn > Cu.', 'Zn > Mg > Cu.', 'Mg > Cu > Zn.'
    ], 1,
      'Thế điện cực càng âm thì tính khử càng mạnh: Mg (−2,37 V) > Zn (−0,76 V) > Cu (+0,34 V). Đáp án B.'),
    mc('Chất nào sau đây là amine thơm?', ['C₆H₅NH₂.', '(CH₃)₂NH.', 'CH₃NH₂.', 'C₂H₅NH₂.'], 0,
      'Amine thơm có nhóm –NH₂ gắn trực tiếp vào vòng benzene: C6H5NH2 (aniline). Các chất còn lại là amine béo. Đáp án A.'),
    mc('Cho các tơ sau: tơ cellulose acetate, capron, nitron, visco, nylon-6,6. Có bao nhiêu tơ thuộc loại tơ polyamide?', [
      '1.', '4.', '3.', '2.'
    ], 3,
      'Tơ polyamide có liên kết amide –CO–NH– trong mạch chính: capron (nylon-6) và nylon-6,6 → 2 loại. Nitron là polyacrylonitrile; cellulose acetate và visco là tơ cellulose. Đáp án D.'),
    mc('Công thức cấu tạo thu gọn của alanine là', [
      'H₂NCH₂CH₂COOH.', 'HOOCCH₂CH(NH₂)COOH.', 'CH₃CH(NH₂)COOH.', 'NH₂CH₂COOH.'
    ], 2,
      'Alanine là α-amino acid có 3 carbon: CH3–CH(NH2)–COOH. A là β-alanine; B là glutamic acid; D là glycine. Đáp án C.'),
    mc('Chất nào sau đây là dipeptide?', ['Gly–Ala–Gly.', 'Gly.', 'Ala–Gly–Val–Ala.', 'Gly–Ala.'], 3,
      'Dipeptide gồm 2 đơn vị α-amino acid liên kết với nhau: Gly–Ala. A và C là tripeptide/tetrapeptide; B là amino acid. Đáp án D.'),
    mc('Cho E°(Fe²⁺/Fe) = −0,44 V; E°(Ag⁺/Ag) = +0,80 V. Sức điện động chuẩn của pin Fe–Ag bằng', [
      '0,36 V.', '1,24 V.', '0,44 V.', '1,60 V.'
    ], 1,
      'E°(pin) = E°(cathode) – E°(anode) = E°(Ag⁺/Ag) – E°(Fe²⁺/Fe) = 0,80 – (−0,44) = 1,24 V. Đáp án B.'),
    mc('Protein đơn giản khi thủy phân hoàn toàn chỉ tạo ra các', [
      'acid béo.', 'monosaccharide.', 'nucleotide.', 'α-amino acid.'
    ], 3,
      'Protein được cấu tạo từ các chuỗi polypeptide; thủy phân hoàn toàn thu được các α-amino acid. Đáp án D.'),
    mc('Một mẫu ethylamine có khối lượng 9,00 gam tác dụng vừa đủ với dung dịch HCl 1,00 M. Thể tích dung dịch HCl cần dùng là', [
      '200 mL.', '150 mL.', '100 mL.', '250 mL.'
    ], 0,
      'M(C2H5NH2) = 45 g/mol → n = 9,00 : 45 = 0,20 mol. C2H5NH2 + HCl → C2H5NH3Cl (tỉ lệ 1 : 1) → n(HCl) = 0,20 mol → V = 0,20 : 1,00 = 0,20 L = 200 mL. Đáp án A.'),
    mc('Keo dán tổng hợp là vật liệu có chức năng chủ yếu nào sau đây?', [
      'Tăng độ dẫn điện của kim loại.', 'Gắn kết các bề mặt vật liệu.', 'Thủy phân sợi cellulose.', 'Làm mềm tất cả polymer.'
    ], 1,
      'Keo dán là vật liệu có khả năng gắn kết hai bề mặt vật liệu với nhau. Đáp án B.'),
    mc('Khi đun nóng lòng trắng trứng, hiện tượng quan sát được chủ yếu là', [
      'protein chuyển hoàn toàn thành amino acid.', 'tạo kết tủa bạc.', 'giải phóng khí CO₂.', 'protein bị đông tụ.'
    ], 3,
      'Đun nóng lòng trắng trứng làm protein bị đông tụ (biến tính), tạo khối rắn màu trắng. Đáp án D.'),
    mc('Peptide X có cấu tạo Gly–Ala–Val. Thủy phân hoàn toàn X thu được glycine (M = 75), alanine (M = 89) và valine (M = 117). Phân tử khối của X là', [
      '263.', '281.', '245.', '227.'
    ], 2,
      'Tripeptide tạo từ 3 amino acid, hình thành 2 liên kết peptide nên M = 75 + 89 + 117 – 2 × 18 = 281 – 36 = 245. Đáp án C.'),
    mc('Quá trình lưu hóa cao su bằng sulfur chủ yếu làm cho', [
      'cao su trở thành chất tan tốt trong nước.',
      'hình thành các cầu nối giữa những mạch polymer, cải thiện tính cơ học.',
      'mọi liên kết đôi biến mất hoàn toàn.',
      'mạch polymer bị cắt thành monomer.'
    ], 1,
      'Lưu hóa tạo cầu nối disulfide (–S–S–) giữa các mạch cao su, làm cao su bền hơn, đàn hồi tốt hơn, chịu nhiệt và ma sát tốt hơn. Đáp án B.')
  ]);

  E.part('de21', 'tf', [
    tf('Một học sinh thực hiện phản ứng giữa cellulose và nitric acid theo các bước sau:\n– Cho khoảng 5 mL dung dịch HNO3 đặc vào cốc thủy tinh (loại 100 mL) ngâm trong chậu nước đá. Thêm từ từ khoảng 10 mL dung dịch H2SO4 vào cốc và khuấy đều. Sau đó, lấy cốc thủy tinh ra khỏi chậu nước đá, thêm một nhúm bông vào cốc và dùng đũa thủy tinh ấn bông ngập trong dung dịch.\n– Ngâm cốc trong chậu nước nóng khoảng 10 phút. Để nguội, lấy sản phẩm thu được ra khỏi cốc, rửa nhiều lần với nước lạnh (đến khi nước rửa không làm đổi màu quỳ tím), sau đó rửa lại bằng dung dịch NaHCO3 loãng.\n– Ép sản phẩm giữa hai miếng giấy lọc để hút nước và làm khô tự nhiên. Sau đó, để sản phẩm lên đĩa sứ rồi đốt cháy sản phẩm.', [
      ['Rửa sản phẩm nhiều lần với nước lạnh và dung dịch NaHCO3 để loại bỏ hoàn toàn các tạp chất acid.', true, 'Nước lạnh rửa trôi acid còn dư; NaHCO3 trung hòa acid dư, giúp sản phẩm không còn tính acid.'],
      ['Sản phẩm thu được chứa cellulose trinitrate có công thức là [C6H7O2(ONO2)3]n.', true, 'Cellulose phản ứng với HNO3 đặc/H2SO4 đặc tạo cellulose trinitrate – mỗi gốc C6H10O5 có 3 nhóm –OH bị nitrate hóa.'],
      ['Có thể thay cellulose bằng tinh bột thì sản phẩm thu được không thay đổi.', false, 'Tinh bột cũng phản ứng với HNO3 nhưng tạo starch nitrate, không phải cellulose trinitrate; tính chất sản phẩm khác.'],
      ['Phản ứng giữa cellulose và nitric acid thuộc loại phản ứng ester hóa.', false, 'Đây là phản ứng nitrate hóa tạo ester nitrate vô cơ, không phải phản ứng ester hóa giữa carboxylic acid và alcohol. Theo đáp án của đề, phát biểu này sai.']]),
    tf('Peptide được phân loại theo số lượng đơn vị α-amino acid trong phân tử. Với số lượng các α-amino acid khác nhau cũng tạo ra một số phản ứng khác nhau của peptide.', [
      ['Phân tử tripeptide Gly–Ala–Val có 6 nguyên tử oxygen.', false, 'Mỗi amino acid có 2 nguyên tử O; tạo 2 liên kết peptide loại 2 H2O → số O = 3 × 2 – 2 = 4, không phải 6.'],
      ['Ala–Gly và Gly–Ala là hai tên gọi của cùng một phân tử dipeptide.', false, 'Hai dipeptide có trình tự amino acid khác nhau nên là hai chất khác nhau.'],
      ['Tetrapeptide thường chứa 4 liên kết peptide trong phân tử.', false, 'Tetrapeptide gồm 4 đơn vị amino acid nên chỉ có 3 liên kết peptide.'],
      ['Có thể điều chế 4 dipeptide mạch hở khác nhau từ Gly và Val.', true, 'Các dipeptide: Gly–Gly, Gly–Val, Val–Gly, Val–Val → 4 chất.']]),
    tf('Poly(ethylene terephthalate) (viết tắt là PET) là một polymer được điều chế từ terephthalic acid (HOOC-C6H4-COOH) và ethylene glycol. PET được sử dụng để sản xuất tơ, chai đựng nước uống, hộp đựng thực phẩm. Để thuận lợi cho việc nhận biết, sử dụng và tái chế thì các đồ nhựa làm từ vật liệu chứa PET thường được in kí hiệu như hình bên.\n[[img:img/ck1/2/image1.jpeg|Kí hiệu nhựa PET]]', [
      ['PET thuộc loại polyamide được điều chế từ phản ứng trùng ngưng giữa terephthalic acid và ethylene glycol.', false, 'PET là polyester (poly(ethylene terephthalate)), không phải polyamide.'],
      ['Nhựa làm từ PET có thể tái chế và tơ được chế tạo từ PET thuộc loại tơ tổng hợp, bền trong môi trường acid và kiềm.', false, 'PET có thể tái chế và là tơ tổng hợp, nhưng dễ bị thủy phân trong môi trường acid hoặc kiềm mạnh nên không bền.'],
      ['Từ ethylene điều chế trực tiếp được ethylene glycol.', true, 'Ethylene → ethylene oxide (oxi hóa bằng O2/Ag) → ethylene glycol (thủy phân). Trong công nghiệp có thể đi từ ethylene.'],
      ['Trong một mắt xích PET, phần trăm khối lượng carbon là 62,5%.', true, 'Mắt xích PET là C10H8O4 (M = 192); %C = 12 × 10 : 192 × 100% = 62,5%.']]),
    tf('Điện phân dung dịch NaCl bão hòa (với điện cực trơ, màng ngăn xốp) đến khi nồng độ NaCl giảm đi một nửa thì dừng điện phân.', [
      ['Dung dịch sau điện phân làm phenolphthalein chuyển màu hồng.', true, 'Ở cathode nước bị khử tạo OH⁻, dung dịch sau điện phân có tính base nên phenolphthalein chuyển hồng.'],
      ['Ở cathode chỉ xảy ra quá trình khử ion Na+.', false, 'Ở cathode nước bị khử: 2H2O + 2e → H2 + 2OH⁻; ion Na+ không bị khử trong dung dịch.'],
      ['Phương trình hóa học của phản ứng điện phân: 2NaCl(aq) + 2H2O(l) → H2(g) + Cl2(g) + 2Na(s).', false, 'Sản phẩm là NaOH, H2 và Cl2, không tạo Na kim loại: 2NaCl + 2H2O → 2NaOH + H2 + Cl2.'],
      ['Số mol khí Cl2 thoát ra ở anode bằng số mol H2 thoát ra ở cathode.', true, 'Từ phương trình: cứ 2 mol NaCl điện phân tạo 1 mol Cl2 và 1 mol H2 → số mol hai khí bằng nhau.']])
  ]);

  E.part('de21', 'short', [
    sh('Peptide mạch hở Ala–Gly–Val–Gly–Ala được tạo thành từ bao nhiêu đơn vị α-amino acid?', 5,
      'Đếm các gốc amino acid trong chuỗi: Ala, Gly, Val, Gly, Ala → 5 đơn vị. Đáp số: 5.'),
    sh('Cho các loại tơ: nylon-6, nylon-6,6, nitron, visco, cellulose acetate và len. Có bao nhiêu loại thuộc nhóm tơ tổng hợp có liên kết amide (–CO–NH–) trong mạch chính?', 2,
      'Tơ tổng hợp có liên kết amide trong mạch chính là tơ polyamide: nylon-6 (capron) và nylon-6,6 → 2 loại. Nitron là polyacrylonitrile; visco và cellulose acetate là tơ cellulose; len là protein tự nhiên. Đáp số: 2.'),
    sh('Cho các ester: HCOOCH₃, CH₃COOCH₃, C₂H₅COOC₂H₅, CH₂=CHCOOCH₃ và CH₃COOCH=CH₂. Có bao nhiêu ester khi thủy phân trong dung dịch NaOH dư, đun nóng, tạo ra methanol?', 3,
      'Ester tạo methanol phải có gốc –OCH3: HCOOCH3, CH3COOCH3, CH2=CHCOOCH3 → 3 chất. C2H5COOC2H5 tạo ethanol; CH3COOCH=CH2 tạo vinyl alcohol không bền → acetaldehyde. Đáp số: 3.'),
    sh('Một cơ sở dùng 88,4 kg triolein để sản xuất xà phòng bằng phản ứng với NaOH dư. Hiệu suất tính theo lượng sodium oleate thu được là 75%. Tính khối lượng sodium oleate thu được (kg). (Kết quả làm tròn đến hàng phần mười).', 68.4,
      'M(triolein) = 884 g/mol → n = 88,4 : 884 = 0,1 kmol. (C17H33COO)3C3H5 + 3NaOH → 3C17H33COONa + C3H5(OH)3.\nTheo lí thuyết: n(sodium oleate) = 3 × 0,1 = 0,3 kmol; M = 304 g/mol → m = 0,3 × 304 = 91,2 kg.\nHiệu suất 75%: m = 91,2 × 75% = 68,4 kg. Đáp số: 68,4.', 0.05),
    sh('Ethanol có thể được sản xuất từ cellulose hoặc tinh bột. Loại ethanol này được dùng để sản xuất xăng E5 (xăng chứa 5% ethanol về thể tích). Lượng ethanol thu được từ 1 tấn tinh bột ngô (chứa 75% tinh bột, phần còn lại là chất trơ) có thể dùng để pha chế bao nhiêu L xăng E5? Biết hiệu suất quá trình sản xuất ethanol từ tinh bột là 75% và ethanol có khối lượng riêng là 0,8 g/mL. (Kết quả làm tròn đến hàng đơn vị).', 7986,
      'm(tinh bột) = 1000 × 75% = 750 kg. Sơ đồ: (C6H10O5)n → nC6H12O6 → 2nC2H5OH.\nCứ 162 kg tinh bột → 2 × 46 = 92 kg ethanol (lí thuyết).\nm(ethanol lí thuyết) = 750 × 92 : 162 ≈ 425,93 kg; hiệu suất 75% → 319,44 kg.\nV(ethanol) = 319,44 : 0,8 = 399,3 L. Xăng E5 chứa 5% ethanol về thể tích → V(xăng E5) = 399,3 : 0,05 ≈ 7986 L. Đáp số: 7986.', 5),
    sh('Hỗn hợp Y gồm Gly–Ala và Gly–Ala–Ala có tổng số mol 0,100 mol. Thủy phân hoàn toàn Y thu được 0,260 mol amino acid. Tính khối lượng alanine thu được (gam). (Kết quả làm tròn đến hàng phần mười).', 14.2,
      'Gọi x, y lần lượt là số mol Gly–Ala và Gly–Ala–Ala: x + y = 0,1; 2x + 3y = 0,26 → y = 0,06; x = 0,04.\nSố mol alanine = x + 2y = 0,04 + 0,12 = 0,16 mol → m = 0,16 × 89 = 14,24 ≈ 14,2 g. Đáp số: 14,2.', 0.05)
  ]);
})(window);
