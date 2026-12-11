/* Đề 14 · Cuối kì 1 – Đề tham khảo số 6 (mã 666) */
(function (g) {
  'use strict';
  var E = g.Chem.Exams;
  function mc(t, o, a, e, x) { var q = { text: t, options: o, answer: a, explain: e }; if (x) for (var k in x) q[k] = x[k]; return q; }
  function tf(t, arr, x) { var q = { text: t, items: arr.map(function (r) { return { t: r[0], a: r[1], explain: r[2] }; }) }; if (x) for (var k in x) q[k] = x[k]; return q; }
  function sh(t, a, e, tol, x) { var q = { text: t, answer: a, explain: e, tol: tol !== undefined ? tol : 0.01 }; if (x) for (var k in x) q[k] = x[k]; return q; }

  E.part('de22', 'mcq', [
    mc('Trong công nghiệp thực phẩm, để tạo hương dứa cho bánh kẹo người ta dùng ester X có công thức cấu tạo CH3CH2COOC2H5. Tên gọi của X là', [
      'Methyl propionate.', 'Ethyl propionate.', 'Methyl acetate.', 'Propyl acetate.'
    ], 1,
      'X được tạo từ acid propionic (CH3CH2COOH) và ethanol: gốc acid là propionate, gốc alcohol là ethyl → ethyl propionate. Đáp án B.'),
    mc('Công dụng quan trọng nhất của xà phòng là', [
      'Làm nhiên liệu.', 'Tẩy rửa.', 'Làm đẹp.', 'Chất phụ gia.'
    ], 1,
      'Xà phòng là muối sodium/potassium của acid béo, có khả năng tạo micelle bao lấy dầu mỡ nên được dùng chủ yếu để tẩy rửa. Đáp án B.'),
    mc('Công thức nào sau đây không phải là chất béo?', [
      '(C15H31COO)3C3H5.', '(CH3COO)3C3H5.', '(C17H35COO)3C3H5.', '(C17H33COO)3C3H5.'
    ], 1,
      'Chất béo là triester của glycerol với các acid béo. (CH3COO)3C3H5 là triacetin – ester của glycerol với acetic acid, không phải acid béo nên không phải chất béo. Đáp án B.'),
    mc('Phát biểu nào sau đây đúng?', [
      'Poly(vinyl chloride) được điều chế bằng phản ứng cộng HCl vào ethylene.',
      'Poly(phenol formaldehyde) được điều chế bằng phản ứng trùng hợp.',
      'Polyacrylonitrile được điều chế bằng phản ứng trùng hợp.',
      'Polyethylene được điều chế bằng phản ứng trùng ngưng.'
    ], 2,
      'A sai: PVC được điều chế bằng trùng hợp CH2=CHCl. B sai: poly(phenol formaldehyde) được điều chế bằng trùng ngưng phenol với formaldehyde. D sai: PE được điều chế bằng trùng hợp ethylene. C đúng: polyacrylonitrile (PAN) được điều chế bằng trùng hợp CH2=CH–CN. Đáp án C.'),
    mc('Ở dạng mạch vòng, glucose và fructose lần lượt còn nhóm ...(I)... và nhóm ...(II).... Đây là nguyên nhân dẫn đến glucose và fructose ...(III)... Cụm từ cần điền vào (I), (II) và (III) lần lượt là', [
      '–OH hemiacetal, –OH hemiketal, có thể mở vòng.',
      '–OH hemiketal, –OH hemiacetal, có thể mở vòng.',
      '–OH hemiacetal, –OH hemiketal, có thể tham gia phản ứng thủy phân.',
      '–OH hemiketal, –OH hemiacetal, không thể tham gia phản ứng thủy phân.'
    ], 0,
      'Glucose mạch vòng có –OH hemiacetal tại C1, fructose mạch vòng có –OH hemiketal tại C2. Các nhóm này có thể mở vòng để tạo lại dạng mạch hở. Đáp án A.'),
    mc('Khi làm tương, chao, nước mắm, nước tương,... đã xảy ra loại phản ứng nào sau đây?', [
      'Thủy phân ester.', 'Thủy phân protein.', 'Thủy phân chất béo.', 'Thủy phân polysaccharide.'
    ], 1,
      'Các enzyme protease trong quá trình lên men thủy phân protein của đậu nành, cá,... thành peptide và amino acid tạo hương vị đặc trưng. Đáp án B.'),
    mc('Công thức chung của amine no, đơn chức, mạch hở là', [
      'C_{n}H_{2n-5}N (n ≥ 6).', 'C_{n}H_{2n+1}N (n ≥ 2).', 'C_{n}H_{2n-1}N (n ≥ 2).', 'C_{n}H_{2n+3}N (n ≥ 1).'
    ], 3,
      'Amine no, đơn chức, mạch hở có công thức chung C_{n}H_{2n+3}N (n ≥ 1), tương ứng với dãy đồng đẳng của methylamine. Đáp án D.'),
    mc('LDPE là một chất dẻo dễ tạo màng, có tính dai bền nên được sử dụng làm túi nylon, màng bọc, bao gói thực phẩm. Trên các bao bì làm từ LDPE thường được in kí hiệu như hình bên. LDPE được tổng hợp từ monomer nào sau đây?\n[[img:img/ck1/3/image2.png|Kí hiệu nhựa LDPE số 4]]', [
      'CH2=CH–Cl.', 'CH2=CH2.', 'CH2=CH–C6H5.', 'CH2=CH–CH3.'
    ], 1,
      'LDPE (polyethylene mật độ thấp) được tổng hợp bằng trùng hợp ethylene CH2=CH2. Đáp án B.'),
    mc('Trong nước, thế điện cực chuẩn của kim loại M^{2+}/M càng lớn thì dạng khử có tính khử ...(1)... và dạng oxi hóa có tính oxi hóa ...(2)... Cụm từ cần điền vào (1) và (2) lần lượt là', [
      'Càng mạnh và càng yếu.', 'Càng yếu và càng yếu.', 'Càng mạnh và càng mạnh.', 'Càng yếu và càng mạnh.'
    ], 3,
      'Thế điện cực chuẩn càng lớn thì dạng oxi hóa có tính oxi hóa càng mạnh, còn dạng khử có tính khử càng yếu. Đáp án D.'),
    mc('Đối với một điện cực kim loại, tại bề mặt tiếp xúc giữa kim loại với dung dịch chất điện li', [
      'Tồn tại cân bằng giữa dạng oxi hóa và dạng khử.',
      'Xảy ra quá trình khử ion kim loại.',
      'Xảy ra quá trình oxi hóa nguyên tử kim loại.',
      'Xảy ra phản ứng oxi hóa – khử.'
    ], 0,
      'Tại bề mặt điện cực kim loại trong dung dịch chất điện li tồn tại cân bằng M ⇌ M^{n+} + ne, tức cân bằng giữa dạng oxi hóa và dạng khử. Đáp án A.'),
    mc('Cho biết E°(Sn^{2+}/Sn) = −0,137 V; E°(Cu^{2+}/Cu) = +0,340 V; E°(Fe^{2+}/Fe) = −0,440 V.\nThí nghiệm nào sau đây có xảy ra phản ứng hóa học?', [
      'Cho kim loại Cu vào dung dịch FeCl2.', 'Cho kim loại Sn vào dung dịch FeCl2.',
      'Cho kim loại Fe vào dung dịch CuCl2.', 'Cho kim loại Cu vào dung dịch SnCl2.'
    ], 2,
      'Fe có tính khử mạnh hơn Cu (E°(Fe^{2+}/Fe) = −0,440 V < E°(Cu^{2+}/Cu) = +0,340 V) nên Fe khử được Cu^{2+}: Fe + CuCl2 → FeCl2 + Cu. Các trường hợp còn lại đều có ΔE° < 0 nên không xảy ra. Đáp án C.'),
    mc('Phát biểu nào sau đây không đúng về tính chất của polymer?', [
      'Phản ứng thủy phân tinh bột, cellulose thuộc loại phản ứng giảm mạch polymer.',
      'Phản ứng xảy ra khi đun nóng cao su buna với bột sulfur để tổng hợp cao su lưu hóa có tính cơ lí tốt hơn thuộc loại phản ứng tăng mạch polymer.',
      'Để tổng hợp poly(vinyl alcohol) có thể thủy phân poly(vinyl acetate) trong dung dịch kiềm. Phản ứng xảy ra thuộc loại phản ứng giữ nguyên mạch polymer.',
      'Nung nóng polystyrene ở nhiệt độ thích hợp thu được styrene. Phản ứng xảy ra thuộc loại phản ứng giữ nguyên mạch polymer.'
    ], 3,
      'Nung nóng polystyrene thu được styrene là phản ứng depolymer hóa (cắt mạch polymer), không phải giữ nguyên mạch. A, B, C đúng. Đáp án D.'),
    mc('Cho dãy gồm các vật liệu: (1) tơ nitron, (2) cao su thiên nhiên, (3) cao su buna, (4) keo dán poly(urea-formaldehyde). Số vật liệu có tính đàn hồi là', [
      '3.', '4.', '2.', '1.'
    ], 2,
      'Cao su thiên nhiên và cao su buna có tính đàn hồi. Tơ nitron là tơ tổng hợp, keo dán poly(urea-formaldehyde) là chất kết dính, đều không có tính đàn hồi. Có 2 vật liệu. Đáp án C.'),
    mc('Phát biểu nào sau đây không đúng?', [
      'Một số chất dẻo là polymer nguyên chất.',
      'Đa số chất dẻo, ngoài thành phần cơ bản là polymer còn có các thành phần khác.',
      'Một số vật liệu composite chỉ là polymer.',
      'Vật liệu composite chứa polymer và các thành phần khác.'
    ], 2,
      'Vật liệu composite là vật liệu tổ hợp gồm polymer và các thành phần khác (sợi gia cường, chất độn,...) nên không thể chỉ là polymer. Đáp án C.'),
    mc('Polymer X được dùng sản xuất một loại chất dẻo an toàn thực phẩm trong công nghệ chế tạo chai lọ đựng nước, bao bì đựng thực phẩm. Phân tích thành phần nguyên tố của monomer dùng điều chế X thu được kết quả: %C = 85,71%; %H = 14,29% (về khối lượng). Từ phổ khối lượng xác định được phân tử khối của monomer bằng 42. Tên của polymer X là', [
      'Polymethylene.', 'Polyethylene.', 'Polybuta-1,3-diene.', 'Polypropylene.'
    ], 3,
      'Monomer có M = 42, gọi C_{x}H_{y}: x = 42 × 85,71% : 12 = 3; y = 42 × 14,29% : 1 = 6 → C3H6 (propylene). Polymer là polypropylene. Đáp án D.'),
    mc('Trong quá trình hoạt động của pin điện Ni − Cu, quá trình xảy ra ở anode là', [
      'Ni → Ni^{2+} + 2e.', 'Cu → Cu^{2+} + 2e.', 'Cu^{2+} + 2e → Cu.', 'Ni^{2+} + 2e → Ni.'
    ], 0,
      'Ở anode (cực âm) xảy ra quá trình oxi hóa kim loại có tính khử mạnh hơn là Ni: Ni → Ni^{2+} + 2e. Đáp án A.'),
    mc('Từ m kg mùn cưa chứa 50% cellulose (còn lại là tạp chất trơ) sản xuất được 80 kg glucose với hiệu suất toàn bộ quá trình là 80%. Giá trị của m là', [
      '180.', '162.', '360.', '720.'
    ], 0,
      '(C6H10O5)n + nH2O → nC6H12O6. Cứ 162 kg cellulose tạo 180 kg glucose. Lượng glucose theo lí thuyết = 80 : 80% = 100 kg → cellulose cần = 100 × 162 : 180 = 90 kg. Vậy m = 90 : 50% = 180 kg. Đáp án A.'),
    mc('Cho các phát biểu sau:\n(a) Một ưu điểm của acquy là tái sử dụng được nhiều lần.\n(b) Phản ứng xảy ra trong acquy cũng giống như phản ứng xảy ra trong pin Galvani nhưng có thể đảo ngược.\n(c) Acquy không gây ô nhiễm môi trường.\n(d) Acquy là nguồn điện hóa học có thể hoạt động liên tục.\nSố phát biểu không đúng là', [
      '2.', '3.', '4.', '1.'
    ], 0,
      '(a) đúng: acquy có thể nạp lại và tái sử dụng nhiều lần. (b) đúng: phản ứng trong acquy có thể đảo ngược khi nạp điện. (c) sai: acquy chứa Pb, H2SO4,... gây ô nhiễm môi trường. (d) sai: acquy chỉ hoạt động một thời gian rồi phải nạp lại. Có 2 phát biểu không đúng. Đáp án A.')
  ]);

  E.part('de22', 'tf', [
    tf('Các enzyme trong cơ thể người đã tiến hóa để hoạt động tốt nhất ở nhiệt độ cơ thể bình thường. Đồ thị dưới đây biểu diễn tốc độ của một phản ứng sinh hóa trong cơ thể với xúc tác của một enzyme theo nhiệt độ:\n[[img:img/ck1/3/image5.png|Đồ thị tốc độ phản ứng theo nhiệt độ]]', [
      ['Ở 37°C, enzyme có hoạt tính tối đa làm tốc độ phản ứng xảy ra nhanh nhất.', true, 'Đồ thị đạt cực đại tại 37°C, ứng với hoạt tính enzyme cao nhất.'],
      ['Enzyme bất hoạt hoàn toàn ở khoảng 51°C.', true, 'Đồ thị giảm mạnh và về gần 0 ở khoảng 50–51°C do enzyme bị biến tính hoàn toàn.'],
      ['Tốc độ phản ứng tăng dần từ 37°C đến 50°C và giảm dần từ 0°C đến 37°C.', false, 'Thực tế ngược lại: tốc độ tăng từ 0°C đến 37°C và giảm từ 37°C đến 50°C.'],
      ['Tốc độ phản ứng tăng khi nhiệt độ tăng từ 0°C đến 37°C. Khi nhiệt độ vượt quá 37°C, enzyme bị biến tính và tốc độ phản ứng bắt đầu giảm.', true, 'Đúng theo dạng đồ thị: tăng đến nhiệt độ tối ưu 37°C rồi giảm do enzyme biến tính.']]),
    tf('Saccharose (hay đường kính, đường mía) là một trong hai dạng disaccharide phổ biến trong đời sống.', [
      ['Phân tử saccharose được tạo bởi một đơn vị α-glucose và một đơn vị β-fructose liên kết với nhau qua nguyên tử oxygen giữa C1 của đơn vị β-fructose và C2 của đơn vị α-glucose.', false, 'Liên kết glycoside hình thành giữa C1 của α-glucose và C2 của β-fructose, không phải ngược lại.'],
      ['Thủy phân saccharose thu được hai monosaccharide đều làm mất màu nước bromine.', false, 'Thủy phân cho glucose và fructose; chỉ glucose làm mất màu nước bromine, fructose không phản ứng.'],
      ['Cây mía là nguyên liệu dùng để sản xuất lượng đường lớn nhất trên thế giới.', true, 'Mía là nguyên liệu chính của ngành sản xuất đường saccharose trên thế giới.'],
      ['Khi đun nước đường thêm một ít nước chanh thì dung dịch thu được ít ngọt hơn.', false, 'Môi trường acid thủy phân saccharose thành glucose và fructose – hỗn hợp này ngọt hơn saccharose.']]),
    tf('Một pin Galvani có cấu tạo như sau:\n[[img:img/ck1/3/image6.png|Sơ đồ pin Galvani Zn – Cu]]\nTrong đó, màng bán thấm chỉ cho nước và các anion đi qua. Biết rằng thể tích của các dung dịch đều là 0,50 L và nồng độ chất tan là 1,00 M. Cho biết E°(Zn^{2+}/Zn) = −0,763 V và E°(Cu^{2+}/Cu) = +0,340 V.', [
      ['Phản ứng chung xảy ra trong pin điện là: Zn(s) + Cu^{2+}(aq) → Zn^{2+}(aq) + Cu(s).', true, 'Zn có tính khử mạnh hơn nên bị oxi hóa ở anode; Cu^{2+} bị khử ở cathode.'],
      ['Khối lượng điện cực zinc (Zn) giảm đúng bằng khối lượng điện cực copper (Cu) tăng.', false, 'Cứ 1 mol Zn tan (65 g) thì 1 mol Cu tạo thành (64 g); khối lượng giảm và tăng không bằng nhau.'],
      ['Sức điện động chuẩn của pin là 1,103 V.', true, 'E°(pin) = E°(Cu^{2+}/Cu) – E°(Zn^{2+}/Zn) = 0,340 – (−0,763) = 1,103 V.'],
      ['Nồng độ ion SO_{4}^{2-}(aq) trong dung dịch ZnSO4 tăng và trong dung dịch CuSO4 giảm dần.', true, 'Anion SO_{4}^{2-} di chuyển qua màng bán thấm sang ngăn Zn để cân bằng điện tích, nên nồng độ tăng ở ngăn ZnSO4 và giảm ở ngăn CuSO4.']]),
    tf('Poly(ethylene terephthalate) (viết tắt là PET) là một polymer được điều chế từ terephthalic acid và ethylene glycol. PET được sử dụng để sản xuất tơ, chai đựng nước uống, hộp đựng thực phẩm. Để thuận lợi cho việc nhận biết, sử dụng và tái chế thì các đồ nhựa làm từ vật liệu chứa PET thường được in kí hiệu như hình bên.\n[[img:img/ck1/3/image10.png|Kí hiệu nhựa PET số 1]]', [
      ['Tơ được chế tạo từ PET thuộc loại tơ tổng hợp.', true, 'PET là polymer tổng hợp, tơ làm từ PET là tơ tổng hợp.'],
      ['Trong một mắt xích PET, phần trăm khối lượng carbon là 62,5%.', true, 'Mắt xích PET là C10H8O4 (M = 192); %C = 12 × 10 : 192 × 100% = 62,5%.'],
      ['Phản ứng tổng hợp poly(ethylene terephthalate) từ terephthalic acid và ethylene glycol thuộc loại phản ứng trùng hợp.', false, 'Đây là phản ứng trùng ngưng, giải phóng nước.'],
      ['Trong dung dịch, ethylene glycol phản ứng với Cu(OH)2 tạo dung dịch màu xanh lam.', true, 'Ethylene glycol là alcohol đa chức (hai nhóm –OH kề nhau) nên hòa tan Cu(OH)2 tạo phức màu xanh lam.']])
  ]);

  E.part('de22', 'short', [
    sh('Cellulose triacetate (CTA, [C_{6}H_{7}O_{2}(OOCCH_{3})_{3}]_{n}) là polymer được sản xuất thương mại lần đầu tiên ở Mỹ vào năm 1954. Polymer này được sử dụng để sản xuất tơ sợi chống nhăn, màng cho màn hình tinh thể lỏng,... Một đoạn mạch cellulose triacetate có phân tử khối là 345600 thì chứa bao nhiêu mắt xích?', 1200,
      'Mắt xích cellulose triacetate là C_{12}H_{16}O_{8}, M = 12 × 12 + 16 + 16 × 8 = 288. Số mắt xích = 345600 : 288 = 1200. Đáp số: 1200.', 0.5),
    sh('Cho các chất có công thức cấu tạo sau:\n(1) CH2=CH2\n(2) CH3COOCH=CH2\n(3) CF2=CF2\n(4) H2N[CH2]5COOH\n(5)\n[[img:img/ck1/3/image13.png|Công thức cấu tạo chất (5)]]\n(6)\n[[img:img/ck1/3/image14.png|Công thức cấu tạo chất (6)]]\nCó bao nhiêu chất trong dãy tham gia phản ứng trùng hợp tạo polymer?', 4,
      'Các chất có liên kết đôi C=C tham gia trùng hợp: (1) ethylene, (2) vinyl acetate, (3) tetrafluoroethylene; (5) là caprolactam – lactam vòng 7 cạnh tham gia trùng hợp mở vòng. (4) là amino acid nên tham gia trùng ngưng; (6) là benzene, không trùng hợp. Có 4 chất. Đáp số: 4.'),
    sh('Cho các chất: alanine (1), aminoacetic acid (2), methylamine (3), aniline (4), glucose (5). Có bao nhiêu chất tan tốt trong nước ở điều kiện thường?', 4,
      'Tan tốt trong nước: alanine, aminoacetic acid (glycine), methylamine và glucose → 4 chất. Aniline ít tan trong nước. Đáp số: 4.'),
    sh('Cho biết giá trị thế điện cực chuẩn: E°(Cu^{2+}/Cu) = +0,340 V; E°(Zn^{2+}/Zn) = −0,763 V; E°(Fe^{3+}/Fe^{2+}) = +0,771 V; E°(Ag^{+}/Ag) = +0,799 V; E°(Ni^{2+}/Ni) = −0,257 V.\nCho các phản ứng hóa học sau:\n(1) Zn(s) + 2Fe^{3+}(aq) → Zn^{2+}(aq) + 2Fe^{2+}(aq)\n(2) Ni(s) + 2Fe^{3+}(aq) → Ni^{2+}(aq) + 2Fe^{2+}(aq)\n(3) Cu(s) + 2Fe^{3+}(aq) → Cu^{2+}(aq) + 2Fe^{2+}(aq)\n(4) Fe^{2+}(aq) + Ag^{+}(aq) → Ag(s) + Fe^{3+}(aq)\nỞ điều kiện chuẩn, có bao nhiêu phản ứng hóa học xảy ra theo chiều thuận?', 4,
      'Phản ứng xảy ra theo chiều thuận khi ΔE° = E°(chất oxi hóa) – E°(chất khử) > 0.\n(1) 0,771 – (−0,763) = 1,534 V; (2) 0,771 – (−0,257) = 1,028 V; (3) 0,771 – 0,340 = 0,431 V; (4) 0,799 – 0,771 = 0,028 V.\nCả 4 phản ứng đều có ΔE° > 0 nên xảy ra theo chiều thuận. Đáp số: 4.'),
    sh('Có tất cả bao nhiêu tripeptide mạch hở ứng với công thức phân tử là C8H15N3O4?', 9,
      'Tripeptide tạo từ 3 α-amino acid với tổng 8 nguyên tử carbon.\nTrường hợp 2C + 2C + 4C: Gly–Gly–X, trong đó X là một trong 2 α-amino acid C4 → 3 vị trí × 2 = 6.\nTrường hợp 2C + 3C + 3C: Gly, Ala, Ala → 3 cách xếp.\nTổng: 6 + 3 = 9. Đáp số: 9.'),
    sh('Xà phòng hóa hoàn toàn 30 gam chất béo A với lượng vừa đủ dung dịch chứa 0,1 mol KOH. Sản phẩm thu được sau phản ứng gồm muối carboxylate và 2,944 gam glycerol. Sau khi thêm các chất phụ gia cần thiết, khối lượng xà phòng thu được là bao nhiêu gam? Cho biết các muối carboxylate trong xà phòng chiếm 65% khối lượng xà phòng. (Làm tròn kết quả đến hàng phần mười).', 50.1,
      'n(glycerol) = 2,944 : 92 = 0,032 mol → nKOH phản ứng với triester = 3 × 0,032 = 0,096 mol; KOH còn lại 0,004 mol trung hòa acid béo tự do.\nBảo toàn khối lượng: 30 + 0,1 × 56 = m(muối) + 2,944 + 18 × 0,004 → m(muối) = 32,584 gam.\nm(xà phòng) = 32,584 : 65% ≈ 50,13 gam ≈ 50,1 gam. Đáp số: 50,1.', 0.05)
  ]);
})(window);
