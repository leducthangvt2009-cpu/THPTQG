/* Đề 15 · Cuối kì 1 – Đề tham khảo mã 121 */
(function (g) {
  'use strict';
  var E = g.Chem.Exams;
  function mc(t, o, a, e, x) { var q = { text: t, options: o, answer: a, explain: e }; if (x) for (var k in x) q[k] = x[k]; return q; }
  function tf(t, arr, x) { var q = { text: t, items: arr.map(function (r) { return { t: r[0], a: r[1], explain: r[2] }; }) }; if (x) for (var k in x) q[k] = x[k]; return q; }
  function sh(t, a, e, tol, x) { var q = { text: t, answer: a, explain: e, tol: tol !== undefined ? tol : 0.01 }; if (x) for (var k in x) q[k] = x[k]; return q; }

  E.part('de23', 'mcq', [
    mc('Công thức cấu tạo thu gọn của methylpropionate là', [
      'CH3COOCH2CH3.', 'CH3CH2COOCH3.', 'CH3CH2COOC6H5.', 'CH3COOCH2CH2CH3.'
    ], 1,
      'Methylpropionate là ester của propionic acid (CH3CH2COOH) với methanol → CH3CH2COOCH3. A là ethyl acetate; C là phenyl propionate; D là propyl acetate. Đáp án B.'),
    mc('Xà phòng hoá hoàn toàn ester có công thức hoá học CH3COOC2H5 trong dung dịch KOH dư, đun nóng, thu được sản phẩm gồm', [
      'CH3COOH và C2H5OH.', 'CH3COOK và C2H5OH.', 'C2H5COOK và CH3OH.', 'HCOOK và C3H7OH.'
    ], 1,
      'CH3COOC2H5 + KOH → CH3COOK + C2H5OH. Trong KOH dư, sản phẩm là muối potassium acetate và ethanol. Đáp án B.'),
    mc('Để biến một số dầu thành mỡ rắn hoặc bơ nhân tạo, người ta thực hiện quá trình nào sau đây?', [
      'Cô cạn ở nhiệt độ cao.', 'Hydrogen hóa (xúc tác, t°, p).', 'Làm lạnh.', 'Phản ứng xà phòng hóa.'
    ], 1,
      'Hydrogen hóa (H2, Ni, t°, p) chuyển các gốc acid béo không no trong dầu lỏng thành gốc no, làm dầu đông đặc thành mỡ rắn hoặc bơ nhân tạo. Đáp án B.'),
    mc('Để điều chế ethyl acetate trong phòng thí nghiệm, người ta lắp dụng cụ như hình vẽ sau:\n[[img:img/ck1/4/image1.png|Bộ dụng cụ điều chế ethyl acetate]]\nHóa chất được cho vào bình 1 trong thí nghiệm trên là', [
      'CH3COOH và C2H5OH.', 'CH3COOH và CH3OH.', 'CH3COOH, CH3OH và H2SO4 đặc.', 'CH3COOH, C2H5OH và H2SO4 đặc.'
    ], 3,
      'Bình 1 là bình cầu đun hồi lưu hỗn hợp phản ứng: CH3COOH + C2H5OH, xúc tác H2SO4 đặc. Hơi ester và nước bay lên, ngưng tụ và được hứng ở bình 2. Đáp án D.'),
    mc('Công thức cấu tạo sau có trong thành phần chính của chất nào?\n[[img:img/ck1/4/image2.png|Muối sodium alkylbenzenesulfonate]]', [
      'Xà phòng.', 'Chất giặt rửa tổng hợp.', 'Chất giặt rửa tự nhiên.', 'Giấm ăn.'
    ], 1,
      'Công thức trên là muối sodium alkylbenzenesulfonate – thành phần chính của chất giặt rửa tổng hợp. Xà phòng là muối sodium/potassium của acid béo. Đáp án B.'),
    mc('Chất nào sau đây là disaccharide?', [
      'Glucose.', 'Saccharose.', 'Tinh bột.', 'Cellulose.'
    ], 1,
      'Saccharose (C12H22O11) được tạo từ 1 gốc glucose và 1 gốc fructose nên là disaccharide. Glucose, fructose là monosaccharide; tinh bột, cellulose là polysaccharide. Đáp án B.'),
    mc('Khi bị ốm, mất sức, nhiều người bệnh thường được truyền dịch đường để bổ sung nhanh năng lượng. Chất trong dịch truyền có tác dụng trên là', [
      'Glucose.', 'Maltose.', 'Tinh bột.', 'Saccharose.'
    ], 0,
      'Glucose là monosaccharide, hấp thu trực tiếp vào máu nên bổ sung năng lượng nhanh; dịch truyền thường là dung dịch glucose. Đáp án A.'),
    mc('Phát biểu nào sau đây không đúng?', [
      'Cellulose bị thủy phân trong dung dịch acid, đun nóng.',
      'Hồ tinh bột tác dụng với dung dịch I2 tạo hợp chất màu xanh tím.',
      'Dung dịch saccharose phản ứng với Cu(OH)2 ở điều kiện thường tạo dung dịch màu xanh lam.',
      'Glucose bị thủy phân trong môi trường acid.'
    ], 3,
      'Glucose là monosaccharide nên không bị thủy phân; chỉ disaccharide và polysaccharide mới thủy phân. A, B, C đúng. Đáp án D.'),
    mc('Chất không có khả năng làm xanh quỳ tím là', [
      'Ammonia.', 'Methylamine.', 'Aniline.', 'Lysine.'
    ], 2,
      'Aniline (C6H5NH2) có tính base rất yếu, không làm đổi màu quỳ tím. Ammonia, methylamine và lysine (có 2 nhóm –NH2) làm quỳ hóa xanh. Đáp án C.'),
    mc('Phản ứng nào sau đây không phải là tính chất hoá học của amino acid?', [
      'Phản ứng với acid.', 'Phản ứng với kiềm.', 'Phản ứng thủy phân.', 'Phản ứng trùng ngưng.'
    ], 2,
      'Amino acid là phân tử nhỏ, không có liên kết peptide nên không bị thủy phân. Chúng có tính lưỡng tính (tác dụng với acid và kiềm) và trùng ngưng tạo peptide. Đáp án C.'),
    mc('Kết quả thí nghiệm của các dung dịch X, Y, Z, T với các thuốc thử được ghi lại như sau:\n– X + dung dịch I2 → có màu xanh tím.\n– Y + Cu(OH)2 trong môi trường kiềm → có màu tím.\n– Z + dung dịch AgNO3 trong NH3, đun nóng → kết tủa Ag trắng sáng.\n– T + nước Br2 → kết tủa trắng.\nDung dịch X, Y, Z, T lần lượt là', [
      'Lòng trắng trứng, hồ tinh bột, glucose, aniline.',
      'Hồ tinh bột, aniline, lòng trắng trứng, glucose.',
      'Hồ tinh bột, lòng trắng trứng, glucose, aniline.',
      'Hồ tinh bột, lòng trắng trứng, aniline, glucose.'
    ], 2,
      'X hóa xanh tím với I2 → hồ tinh bột. Y cho màu tím với Cu(OH)2/OH⁻ → lòng trắng trứng (phản ứng biuret). Z tráng bạc → glucose. T tạo kết tủa trắng với nước Br2 → aniline (2,4,6-tribromoaniline). Đáp án C.'),
    mc('Vai trò nào sau đây không phải của protein?', [
      'Vận chuyển các chất dinh dưỡng ra, vào tế bào.',
      'Xúc tác cho các phản ứng hóa sinh.',
      'Duy trì pH của máu.',
      'Là nguồn thức ăn chính bổ sung các acid béo thiết yếu và năng lượng cho cơ thể.'
    ], 3,
      'Acid béo thiết yếu do lipid (chất béo) cung cấp, không phải protein. Protein cung cấp các α-amino acid và năng lượng, tham gia vận chuyển, xúc tác, duy trì pH. Đáp án D.'),
    mc('Quá trình kết hợp nhiều phân tử nhỏ (monomer) thành phân tử lớn (polymer), đồng thời giải phóng những phân tử nhỏ khác (thường là H2O) được gọi là phản ứng', [
      'trùng hợp.', 'thế.', 'tách.', 'trùng ngưng.'
    ], 3,
      'Trùng ngưng là quá trình kết hợp các monomer thành polymer và giải phóng phân tử nhỏ (H2O, HCl, NH3…). Trùng hợp không giải phóng phân tử nhỏ. Đáp án D.'),
    mc('Hình dưới đây là ký hiệu của 6 polymer nhiệt dẻo phổ biến có thể tái chế:\n[[img:img/ck1/4/image3.png|Ký hiệu tái chế 1 – 6]]\nCác ký hiệu này thường được in trên bao bì, vỏ hộp, đồ dùng… để giúp nhận biết vật liệu polymer cũng như thuận lợi cho việc thu gom, tái chế. Polymer có ký hiệu số 5 được điều chế bằng phản ứng trùng hợp monomer nào dưới đây?', [
      'CH2=CH2.', 'CH2=CH–CH3.', 'CH2=CH–C6H5.', 'CH2=CH–Cl.'
    ], 1,
      'Ký hiệu số 5 là PP (polypropylene), điều chế bằng trùng hợp propylene CH2=CH–CH3. Số 1 là PET, 2 là HDPE, 3 là PVC, 4 là LDPE, 6 là PS. Đáp án B.'),
    mc('Các động vật ăn cỏ như trâu, bò, dê, cừu… có thể chuyển hoá cellulose trong thức ăn thành glucose bằng enzyme cellulase để cung cấp năng lượng cho cơ thể. Phản ứng chuyển hoá cellulose thành glucose thuộc loại phản ứng nào sau đây?', [
      'Cắt mạch polymer.', 'Giữ nguyên mạch polymer.', 'Tăng mạch polymer.', 'Trùng ngưng.'
    ], 0,
      'Thủy phân cellulose làm đứt các liên kết glycoside, mạch polymer bị ngắn lại thành các phân tử glucose → phản ứng cắt mạch polymer. Đáp án A.'),
    mc('Polymer nào sau đây thuộc loại polymer nhân tạo?', [
      'Capron.', 'Tơ acetate.', 'Cellulose.', 'Polyethylene.'
    ], 1,
      'Tơ acetate là polymer bán tổng hợp (nhân tạo) điều chế từ cellulose và acetic anhydride. Capron, polyethylene là polymer tổng hợp; cellulose là polymer thiên nhiên. Đáp án B.'),
    mc('Phản ứng xảy ra trong pin Galvani Zn – Cu là: Zn(s) + Cu^{2+}(aq) → Zn^{2+}(aq) + Cu(s). Quá trình xảy ra tại anode (hay cực âm) của pin là', [
      'Cu^{2+}(aq) + 2e → Cu(s).', 'Cu(s) → Cu^{2+}(aq) + 2e.', 'Zn^{2+}(aq) + 2e → Zn(s).', 'Zn(s) → Zn^{2+}(aq) + 2e.'
    ], 3,
      'Tại anode (cực âm) xảy ra quá trình oxi hóa: Zn(s) → Zn2+(aq) + 2e. Tại cathode (cực dương) xảy ra quá trình khử Cu2+. Đáp án D.'),
    mc('Chất nào sau đây thuộc loại amine bậc 2?', [
      'Trimethylamine.', 'Ethylamine.', 'Aniline.', 'Dimethylamine.'
    ], 3,
      'Amine bậc 2 có nguyên tử N liên kết với 2 gốc hydrocarbon: (CH3)2NH (dimethylamine). Trimethylamine là amine bậc 3; ethylamine và aniline là amine bậc 1. Đáp án D.')
  ]);

  E.part('de23', 'tf', [
    tf('Tiến hành thí nghiệm phản ứng màu biuret của lòng trắng trứng (protein) theo các bước sau:\nBước 1: Cho khoảng 1 mL dung dịch NaOH 30% vào ống nghiệm, nhỏ thêm 2 – 3 giọt dung dịch CuSO4.\nBước 2: Cho khoảng 4 mL dung dịch lòng trắng trứng vào ống nghiệm, lắc đều.', [
      ['Sau bước 2, trong ống nghiệm xuất hiện dung dịch có màu tím đặc trưng.', true, 'Các liên kết peptide của protein tạo phức với Cu2+ trong môi trường kiềm, cho dung dịch màu tím đặc trưng (phản ứng biuret).'],
      ['Phản ứng màu biuret có thể dùng để phân biệt lòng trắng trứng với các dipeptide.', true, 'Protein và peptide có từ 2 liên kết peptide trở lên mới cho màu biuret; dipeptide chỉ có 1 liên kết peptide nên không cho màu tím → phân biệt được.'],
      ['Sau bước 1, trong ống nghiệm xuất hiện dung dịch xanh lam.', false, 'CuSO4 tác dụng với NaOH tạo Cu(OH)2 là kết tủa xanh lam, không tan thành dung dịch.'],
      ['Thay dung dịch lòng trắng trứng bằng dung dịch Gly–Ala thì hiện tượng thí nghiệm không đổi.', false, 'Gly–Ala là dipeptide, không có phản ứng màu biuret nên không xuất hiện màu tím; hiện tượng thay đổi.']]),
    tf('Saccharose (hay đường kính, đường mía) là một trong hai dạng disaccharide phổ biến trong đời sống.', [
      ['Phân tử saccharose được tạo thành từ sự liên kết của một đơn vị β-glucose và một đơn vị α-fructose.', false, 'Saccharose được tạo từ một đơn vị α-glucose và một đơn vị β-fructose (liên kết α-1,2-glycoside).'],
      ['Thủy phân saccharose thu được hai monosaccharide đều làm mất màu nước bromine.', false, 'Sản phẩm là glucose (làm mất màu nước Br2) và fructose (không làm mất màu nước Br2) → không phải cả hai đều làm mất màu.'],
      ['Cây mía là nguyên liệu dùng để sản xuất lượng đường saccharose lớn nhất trên thế giới.', true, 'Mía là cây nguyên liệu chính sản xuất saccharose (đường mía); ngoài ra còn dùng củ cải đường.'],
      ['Cho saccharose tác dụng với Cu(OH)2 đun nóng trong môi trường kiềm sẽ thu được kết tủa đỏ gạch.', false, 'Saccharose không có nhóm –OH hemiacetal nên không phản ứng với Cu(OH)2 khi đun nóng; phải thủy phân thành glucose, fructose mới có kết tủa đỏ gạch.']]),
    tf('Glutamic acid là một amino acid có vai trò quan trọng trong việc trao đổi chất của cơ thể động vật.', [
      ['Glutamic acid là một α-amino acid chứa đồng thời 1 nhóm amino (–NH2) và 2 nhóm carboxyl (–COOH).', true, 'Cấu tạo HOOC–CH2–CH2–CH(NH2)–COOH: nhóm –NH2 gắn vào carbon α, có 1 nhóm –NH2 và 2 nhóm –COOH.'],
      ['Glutamic acid có tên thay thế là α-aminoglutaric acid.', false, 'Tên thay thế là 2-aminopentanedioic acid; α-aminoglutaric acid chỉ là tên bán hệ thống.'],
      ['Đặt glutamic acid ở pH = 6,0 vào trong một điện trường, glutamic acid dịch chuyển về phía cực âm.', false, 'pH = 6,0 lớn hơn điểm đẳng điện (pI ≈ 3,2) nên glutamic acid tồn tại chủ yếu dạng anion, dịch chuyển về phía cực dương.'],
      ['Ở nhiệt độ thường, glutamic acid là chất lỏng, có nhiệt độ sôi thấp và dễ tan trong nước.', false, 'Glutamic acid là chất rắn kết tinh, nhiệt độ nóng chảy khoảng 205 °C (phân hủy) và tan ít trong nước.']]),
    tf('Cao su là vật liệu polymer vừa có độ bền cơ học cao và khả năng biến dạng đàn hồi lớn. Cao su có thể là cao su thiên nhiên (sản xuất từ mủ cây cao su) hoặc cao su tổng hợp. Cao su ít bị biến đổi khi gặp nóng hoặc lạnh, cách nhiệt, cách điện, không tan trong nước nhưng tan trong một số dung môi hữu cơ. Cao su có thể dùng để làm lốp xe, bóng…', [
      ['Cao su thiên nhiên được lấy từ cây cao su (có thành phần chính là polyisoprene).', true, 'Mủ cây cao su chứa cis-1,4-polyisoprene; đây là thành phần chính của cao su thiên nhiên.'],
      ['Đồng trùng hợp buta-1,3-diene và acrylonitrile thu được cao su buna-N.', true, 'Buna-N (cao su nitrile) là copolymer của buta-1,3-diene với acrylonitrile, bền với dầu mỡ.'],
      ['Trùng hợp buta-1,3-diene và lưu huỳnh thu được cao su buna-S.', false, 'Buna-S là đồng trùng hợp buta-1,3-diene với styrene. Butadiene tác dụng với lưu huỳnh là quá trình lưu hóa, không tạo buna-S.'],
      ['Cao su thiên nhiên có phản ứng với lưu huỳnh tạo cao su lưu hóa có tính đàn hồi, chịu nhiệt, lâu mòn, khó tan trong dung môi hơn cao su không lưu hóa.', true, 'Lưu hóa tạo các cầu nối disulfide (–S–S–) giữa các mạch polymer, làm cao su bền hơn, đàn hồi và chịu nhiệt tốt hơn, khó tan trong dung môi.']])
  ]);

  E.part('de23', 'short', [
    sh('Có bao nhiêu chất được điều chế hoặc sản xuất từ dầu mỏ: xà phòng (1), chất giặt rửa tự nhiên (2), glycerol (3), chất giặt rửa tổng hợp (4), acid béo (5), các alkane (6)?', 5,
      'Các chất gắn với công nghiệp dầu mỏ: xà phòng (1), glycerol (3), chất giặt rửa tổng hợp (4), acid béo (5), các alkane (6) → 5 chất. Chất giặt rửa tự nhiên (2) có nguồn gốc thực vật, không sản xuất từ dầu mỏ. Đáp số: 5.'),
    sh('Cho các chất: methylamine, glycine, alanine, acetic acid, glutamic acid. Có bao nhiêu chất phản ứng với dung dịch HCl tạo muối?', 4,
      'Các chất có nhóm –NH2 (base) phản ứng với HCl tạo muối –NH3Cl: methylamine, glycine, alanine, glutamic acid → 4 chất. Acetic acid không phản ứng với HCl. Đáp số: 4.'),
    sh('Cho các chất: methane, propylene, vinyl chloride, methanol, methyl methacrylate, caprolactam. Có bao nhiêu chất có khả năng trùng hợp tạo polymer?', 4,
      'Có 4 chất trùng hợp được: propylene (→ PP), vinyl chloride (→ PVC), methyl methacrylate (→ PMMA), caprolactam (trùng hợp mở vòng → nylon-6). Methane và methanol không có liên kết bội, không trùng hợp. Đáp số: 4.'),
    sh('Cho peptide X có công thức cấu tạo sau:\n[[img:img/ck1/4/image4.png|Công thức cấu tạo của peptide X]]\n1 mol X phản ứng tối đa với bao nhiêu mol KOH trong dung dịch?', 3,
      'X là tripeptide mạch hở, có 2 liên kết peptide và 1 nhóm –COOH tự do. KOH vừa thủy phân 2 liên kết peptide (2 mol), vừa trung hòa nhóm –COOH (1 mol) → tối đa 3 mol KOH. Đáp số: 3.'),
    sh('Một loại gương soi có diện tích bề mặt 10^{4} cm², lớp bạc tráng lên dày 10^{−5} cm. Thủy phân hoàn toàn 150,9 gam saccharose rồi đem toàn bộ dung dịch thu được tráng bạc. Biết hiệu suất phản ứng thủy phân và phản ứng tráng bạc đều là 80%, khối lượng riêng của bạc là 10,49 g/cm³. Số gương tráng được là bao nhiêu (làm tròn đến số nguyên)?', 116,
      'n(saccharose) = 150,9 : 342 = 0,441 mol; hiệu suất 80% → 0,353 mol glucose và 0,353 mol fructose.\nMỗi phân tử glucose/fructose cho 2 Ag → n(Ag) = 4 × 0,353 = 1,412 mol; hiệu suất tráng bạc 80% → 1,130 mol → m(Ag) ≈ 121,99 g.\nMỗi gương cần V = 10^{4} × 10^{−5} = 0,1 cm³ bạc → m = 0,1 × 10,49 = 1,049 g.\nSố gương = 121,99 : 1,049 ≈ 116. Đáp số: 116.'),
    sh('Dầu chuối (isoamyl acetate) có mùi thơm đặc trưng của quả chuối chín. Đun nóng hỗn hợp gồm 12 gam acetic acid và 13,2 gam isoamyl alcohol (C5H11OH) với xúc tác sulfuric acid đặc, thu được 11,7 gam dầu chuối. Hiệu suất của phản ứng ester hóa là a%. Giá trị của a là bao nhiêu (làm tròn đến hàng đơn vị)?', 60,
      'n(CH3COOH) = 12 : 60 = 0,20 mol; n(C5H11OH) = 13,2 : 88 = 0,15 mol; n(ester) = 11,7 : 130 = 0,09 mol.\nAlcohol là chất hạn chế (0,15 mol) → H = 0,09 : 0,15 × 100% = 60%. Đáp số: 60.')
  ]);
})(window);
