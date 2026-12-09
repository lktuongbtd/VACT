/* Phần 1a – Tiếng Việt: bộ sinh (chính tả, thành ngữ, tác giả – tác phẩm, cấu tạo từ, đồng/trái nghĩa)
   + câu cố định + 6 bài đọc hiểu (văn bản do tác giả ứng dụng tự biên soạn) */
(function (DG) {
  'use strict';
  const { mcq } = DG;
  const add = (id, topic, f, rep) => DG.gens.vi.push({ id: 'v-' + id, topic, f, rep });

  const CT = [['chuyên cần', 'truyên cần'], ['sáng sủa', 'sáng xủa'], ['xuất sắc', 'suất sắc'], ['trau dồi', 'trau giồi'], ['chặt chẽ', 'chặt chẻ'],
    ['lãng mạn', 'lãn mạn'], ['sản xuất', 'sản suất'], ['giản dị', 'dản dị'], ['xán lạn', 'sáng lạng'], ['chín chắn', 'chính chắn'],
    ['bàng hoàng', 'bàn hoàng'], ['khuyến khích', 'khuyếch khích'], ['bổ sung', 'bổ xung'], ['sửa chữa', 'sữa chữa'], ['rõ ràng', 'rỏ ràng'],
    ['giả dối', 'giả giối'], ['trôi chảy', 'chôi chảy'], ['kiên nhẫn', 'kiên nhẩn'], ['lẽ phải', 'lẻ phải'], ['dở dang', 'dỡ dang'],
    ['vô hình trung', 'vô hình chung'], ['chân thành', 'trân thành'], ['sẵn sàng', 'sẳn sàng'], ['ngăn nắp', 'ngăn nấp'], ['uể oải', 'uễ oải'],
    ['giục giã', 'dục dã'], ['xao xuyến', 'sao xuyến'], ['trải nghiệm', 'trãi nghiệm'], ['bâng khuâng', 'bâng khâng'], ['trân trọng', 'chân trọng'],
    ['chẩn đoán', 'chuẩn đoán'], ['tựu trường', 'tựu chường'], ['xử lí', 'sử lí'], ['dè dặt', 'giè giặt']];
  add('ct', 'Chính tả', r => {
    const pick = r.sample(CT, 4);
    if (r() < .5) return mcq(r, 'Từ nào sau đây viết <b>đúng</b> chính tả?', pick[0][0], pick.slice(1).map(p => p[1]),
      `“${pick[0][0]}” viết đúng; các từ còn lại đúng phải là: ${pick.slice(1).map(p => p[0]).join(', ')}.`);
    return mcq(r, 'Từ nào sau đây viết <b>sai</b> chính tả?', pick[0][1], pick.slice(1).map(p => p[0]),
      `“${pick[0][1]}” sai, viết đúng là “${pick[0][0]}”.`);
  });

  const TN = [['Nước đổ đầu vịt', 'nói bao nhiêu cũng không tiếp thu, không có tác dụng'], ['Đẽo cày giữa đường', 'không có chính kiến, ai nói gì cũng làm theo'],
    ['Ăn cháo đá bát', 'vô ơn, phụ bạc người đã giúp đỡ mình'], ['Mò kim đáy bể', 'việc tìm kiếm vô cùng khó khăn'], ['Ếch ngồi đáy giếng', 'hiểu biết hạn hẹp mà lại tự cao'],
    ['Vẽ rắn thêm chân', 'làm thừa, khiến việc đang tốt trở nên hỏng'], ['Chó cắn áo rách', 'đã khó khăn lại gặp thêm tai hoạ'], ['Một nắng hai sương', 'lao động vất vả, cực nhọc ngoài đồng'],
    ['Khẩu Phật tâm xà', 'miệng nói lời hiền lành nhưng lòng dạ độc ác'], ['Đầu voi đuôi chuột', 'bắt đầu rầm rộ nhưng kết thúc nhỏ bé, chẳng ra gì'], ['Rút dây động rừng', 'tác động việc nhỏ có thể làm kinh động việc lớn'],
    ['Uống nước nhớ nguồn', 'biết ơn những người đã tạo dựng thành quả cho mình'], ['Thả hổ về rừng', 'để kẻ nguy hiểm trở về nơi thuận lợi cho nó'], ['Cưỡi ngựa xem hoa', 'làm qua loa, không tìm hiểu kĩ lưỡng'],
    ['Ném đá giấu tay', 'hại người một cách lén lút rồi che giấu'], ['Mưa dầm thấm lâu', 'tác động từ từ, bền bỉ thì có hiệu quả sâu sắc'], ['Gậy ông đập lưng ông', 'mưu hại người khác nhưng lại tự hại mình'],
    ['Nước đến chân mới nhảy', 'để việc gấp mới lo, thiếu chủ động'], ['Ba chìm bảy nổi', 'cuộc đời lênh đênh, trải qua nhiều vất vả'], ['Ngựa quen đường cũ', 'lại mắc vào thói xấu, lỗi lầm cũ']];
  add('tn', 'Thành ngữ', r => {
    const p = r.sample(TN, 4);
    if (r() < .5) return mcq(r, `Thành ngữ “<i>${p[0][0]}</i>” có nghĩa là`, p[0][1], p.slice(1).map(x => x[1]), `“${p[0][0]}”: ${p[0][1]}.`);
    return mcq(r, `Thành ngữ nào phù hợp với nghĩa: “${p[0][1]}”?`, p[0][0], p.slice(1).map(x => x[0]), `Đáp án: ${p[0][0]}.`);
  });

  const TP = [['Truyện Kiều', 'Nguyễn Du'], ['Bình Ngô đại cáo', 'Nguyễn Trãi'], ['Hịch tướng sĩ', 'Trần Quốc Tuấn'], ['Tây Tiến', 'Quang Dũng'], ['Việt Bắc', 'Tố Hữu'],
    ['Sóng', 'Xuân Quỳnh'], ['Vội vàng', 'Xuân Diệu'], ['Tràng giang', 'Huy Cận'], ['Đây thôn Vĩ Dạ', 'Hàn Mặc Tử'], ['Chí Phèo', 'Nam Cao'], ['Vợ nhặt', 'Kim Lân'],
    ['Vợ chồng A Phủ', 'Tô Hoài'], ['Rừng xà nu', 'Nguyễn Trung Thành'], ['Những đứa con trong gia đình', 'Nguyễn Thi'], ['Chiếc thuyền ngoài xa', 'Nguyễn Minh Châu'],
    ['Hai đứa trẻ', 'Thạch Lam'], ['Chữ người tử tù', 'Nguyễn Tuân'], ['Ai đã đặt tên cho dòng sông?', 'Hoàng Phủ Ngọc Tường'], ['Số đỏ', 'Vũ Trọng Phụng'], ['Tắt đèn', 'Ngô Tất Tố'],
    ['Đồng chí', 'Chính Hữu'], ['Bài thơ về tiểu đội xe không kính', 'Phạm Tiến Duật'], ['Ánh trăng', 'Nguyễn Duy'], ['Chiếc lược ngà', 'Nguyễn Quang Sáng'],
    ['Lặng lẽ Sa Pa', 'Nguyễn Thành Long'], ['Mùa xuân nho nhỏ', 'Thanh Hải'], ['Viếng lăng Bác', 'Viễn Phương'], ['Thu điếu', 'Nguyễn Khuyến'], ['Tự tình (bài II)', 'Hồ Xuân Hương'],
    ['Thương vợ', 'Trần Tế Xương'], ['Tuyên ngôn Độc lập', 'Hồ Chí Minh'], ['Bếp lửa', 'Bằng Việt'], ['Hồn Trương Ba, da hàng thịt', 'Lưu Quang Vũ'], ['Đất Nước (trích “Mặt đường khát vọng”)', 'Nguyễn Khoa Điềm'],
    ['Người lái đò sông Đà', 'Nguyễn Tuân'], ['Lão Hạc', 'Nam Cao'], ['Làng', 'Kim Lân'], ['Đoàn thuyền đánh cá', 'Huy Cận']];
  add('tg', 'Tác giả – tác phẩm', r => {
    const a = r.pick(TP); const others = r.shuffle(TP.filter(x => x[1] !== a[1]));
    if (r() < .55) return mcq(r, `Tác phẩm “<i>${a[0]}</i>” là của tác giả nào?`, a[1], [...new Set(others.map(x => x[1]))].slice(0, 3), `“${a[0]}” – ${a[1]}.`);
    return mcq(r, `Tác phẩm nào sau đây của <b>${a[1]}</b>?`, a[0], others.slice(0, 3).map(x => x[0]), `${a[1]} là tác giả của “${a[0]}”.`);
  });

  const LAY = ['lấp lánh', 'xôn xao', 'rì rào', 'long lanh', 'thăm thẳm', 'mênh mông', 'chập chờn', 'lao xao', 'thướt tha', 'lom khom', 'thoăn thoắt', 'khúc khuỷu'];
  const GHEP = ['nhà cửa', 'quần áo', 'sách vở', 'xe đạp', 'bàn ghế', 'hoa hồng', 'núi non', 'tươi tốt', 'máy bay', 'đường phố', 'ruộng đồng', 'cây cối'];
  add('lay', 'Cấu tạo từ', r => {
    if (r() < .5) return mcq(r, 'Từ nào sau đây là <b>từ láy</b>?', r.pick(LAY), r.sample(GHEP, 3), 'Từ láy có sự hoà phối âm thanh (lặp âm, vần) giữa các tiếng.');
    return mcq(r, 'Từ nào sau đây là <b>từ ghép</b>?', r.pick(GHEP), r.sample(LAY, 3), 'Từ ghép gồm các tiếng có quan hệ về nghĩa.');
  });
  const HV = ['giang sơn', 'phụ mẫu', 'thiên nhiên', 'hải đăng', 'quốc gia', 'hữu nghị', 'thi sĩ', 'nhân dân', 'huynh đệ', 'phong cảnh'];
  const TV = ['sông núi', 'cha mẹ', 'bầu trời', 'đất nước', 'con người', 'ngôi nhà', 'bạn bè', 'làng xóm', 'anh em', 'cánh đồng'];
  add('hv', 'Từ Hán Việt', r => mcq(r, 'Từ nào sau đây là <b>từ Hán Việt</b>?', r.pick(HV), r.sample(TV, 3), 'Từ Hán Việt là từ gốc Hán đọc theo âm Việt.'));

  const DN = [['siêng năng', 'chăm chỉ', 'cần cù'], ['dũng cảm', 'gan dạ', 'can đảm'], ['to lớn', 'khổng lồ', 'đồ sộ'], ['thông minh', 'sáng dạ', 'nhanh trí'],
    ['buồn bã', 'rầu rĩ', 'u sầu'], ['yên tĩnh', 'tĩnh lặng', 'vắng lặng'], ['nhanh nhẹn', 'lanh lợi', 'hoạt bát'], ['hiền lành', 'hiền hậu', 'nhân hậu'], ['đoàn kết', 'đồng lòng', 'chung sức']];
  add('dn', 'Từ đồng nghĩa', r => {
    const g = r.sample(DN, 4); const w = r.sample(g[0], 2);
    return mcq(r, `Từ nào <b>đồng nghĩa</b> với từ “${w[0]}”?`, w[1], g.slice(1).map(x => r.pick(x)), `“${w[0]}” và “${w[1]}” cùng nghĩa.`);
  });
  const TrN = [['siêng năng', 'lười biếng'], ['dũng cảm', 'hèn nhát'], ['hạnh phúc', 'bất hạnh'], ['nhanh nhẹn', 'chậm chạp'], ['yên tĩnh', 'ồn ào'],
    ['rộng rãi', 'chật hẹp'], ['trung thực', 'dối trá'], ['khiêm tốn', 'kiêu ngạo'], ['hào phóng', 'keo kiệt'], ['lạc quan', 'bi quan'], ['cẩn thận', 'cẩu thả']];
  add('trn', 'Từ trái nghĩa', r => {
    const g = r.sample(TrN, 4);
    return mcq(r, `Từ nào <b>trái nghĩa</b> với từ “${g[0][0]}”?`, g[0][1], g.slice(1).map(x => x[r.int(0, 1)]), `“${g[0][0]}” ↔ “${g[0][1]}”.`);
  });

  // ---------- Câu cố định ----------
  let fid = 0;
  const fx = (topic, q, opts, exp) => DG.fixed.vi.push({ id: 'vf' + (++fid), topic, q, opts, ans: 0, exp });
  fx('Biện pháp tu từ', 'Câu ca dao “<i>Thuyền về có nhớ bến chăng / Bến thì một dạ khăng khăng đợi thuyền</i>” sử dụng chủ yếu biện pháp tu từ nào?', ['Ẩn dụ', 'Hoán dụ', 'Nói quá', 'Liệt kê'], '“Thuyền” – người con trai, “bến” – người con gái: ẩn dụ.');
  fx('Biện pháp tu từ', 'Câu “<i>Áo chàm đưa buổi phân li</i>” (Tố Hữu) sử dụng biện pháp tu từ nào?', ['Hoán dụ', 'Ẩn dụ', 'So sánh', 'Nhân hoá'], '“Áo chàm” chỉ người dân Việt Bắc – lấy dấu hiệu đặc trưng chỉ người: hoán dụ.');
  fx('Biện pháp tu từ', 'Trong câu “<i>Những hàng cau đứng lặng im như đang lắng nghe tiếng mưa đầu mùa.</i>”, biện pháp tu từ nổi bật là', ['Nhân hoá', 'Hoán dụ', 'Điệp ngữ', 'Nói giảm nói tránh'], 'Hàng cau được gán hành động của người (“lắng nghe”).');
  fx('Biện pháp tu từ', 'Câu “<i>Bác đã đi rồi sao Bác ơi!</i>” (Tố Hữu) dùng biện pháp nào để diễn đạt sự ra đi của Bác?', ['Nói giảm nói tránh', 'Nói quá', 'Ẩn dụ', 'Chơi chữ'], '“Đi” thay cho “mất” để giảm đau thương.');
  fx('Biện pháp tu từ', 'Câu “<i>Học, học nữa, học mãi.</i>” sử dụng biện pháp tu từ nào?', ['Điệp ngữ', 'Liệt kê', 'Tương phản', 'So sánh'], 'Từ “học” được lặp lại nhằm nhấn mạnh.');
  fx('Biện pháp tu từ', 'Câu “<i>Tiếng cười của em trong như tiếng suối reo ngoài bìa rừng.</i>” sử dụng biện pháp tu từ nào?', ['So sánh', 'Ẩn dụ', 'Hoán dụ', 'Điệp ngữ'], 'Có từ so sánh “như”.');
  fx('Lỗi dùng từ – câu', 'Câu nào sau đây <b>mắc lỗi</b> về ngữ pháp (thiếu chủ ngữ)?', ['Qua bài thơ cho thấy tình yêu quê hương tha thiết của tác giả.', 'Bài thơ cho thấy tình yêu quê hương tha thiết của tác giả.', 'Qua bài thơ, ta thấy tình yêu quê hương tha thiết của tác giả.', 'Tình yêu quê hương của tác giả được thể hiện rõ qua bài thơ.'], 'Trạng ngữ “Qua bài thơ” không thể làm chủ ngữ ⇒ câu thiếu chủ ngữ.');
  fx('Lỗi dùng từ – câu', 'Câu nào sau đây <b>dùng từ sai</b>?', ['Anh ấy là người rất bàng quang với mọi việc xung quanh.', 'Cô ấy luôn chu đáo với đồng nghiệp.', 'Chúng tôi tham quan bảo tàng vào cuối tuần.', 'Bạn Lan có thái độ cầu tiến trong học tập.'], 'Từ đúng là “bàng quan” (thờ ơ); “bàng quang” là bộ phận cơ thể.');
  fx('Lỗi dùng từ – câu', 'Câu nào sau đây mắc lỗi <b>lặp từ/thừa từ</b>?', ['Theo tôi nghĩ, tôi cho rằng chúng ta nên bắt đầu sớm hơn.', 'Tôi cho rằng chúng ta nên bắt đầu sớm hơn.', 'Theo tôi, chúng ta nên bắt đầu sớm hơn.', 'Chúng ta nên bắt đầu sớm hơn để kịp tiến độ.'], '“Theo tôi nghĩ” và “tôi cho rằng” trùng ý.');
  fx('Lỗi dùng từ – câu', 'Câu nào sau đây có quan hệ từ dùng <b>chưa hợp lí</b>?', ['Vì trời mưa to nhưng trận đấu vẫn diễn ra đúng giờ.', 'Tuy trời mưa to nhưng trận đấu vẫn diễn ra đúng giờ.', 'Dù trời mưa to, trận đấu vẫn diễn ra đúng giờ.', 'Trời mưa to, thế nhưng trận đấu vẫn diễn ra đúng giờ.'], 'Cặp “vì … nhưng” không tương hợp; cần “tuy/dù … nhưng”.');
  fx('Điền từ', 'Chọn từ thích hợp điền vào chỗ trống: “Muốn có kiến thức vững chắc, người học cần … thường xuyên.”', ['trau dồi', 'chau chuốt', 'mài giũa', 'vun vén'], '“Trau dồi kiến thức” là kết hợp chuẩn.');
  fx('Điền từ', 'Chọn từ thích hợp: “Bản báo cáo được trình bày rất … , người đọc dễ dàng nắm được ý chính.”', ['mạch lạc', 'mập mờ', 'rườm rà', 'lan man'], 'Ngữ cảnh khen bản báo cáo dễ hiểu ⇒ mạch lạc.');
  fx('Điền từ', 'Chọn cặp từ phù hợp: “… em học giỏi … em còn tích cực tham gia hoạt động tập thể.”', ['Không những … mà', 'Nếu … thì', 'Vì … nên', 'Tuy … nhưng'], 'Quan hệ tăng tiến: không những … mà (còn).');
  fx('Thể loại – phong cách', 'Văn bản “Tuyên ngôn Độc lập” thuộc phong cách ngôn ngữ nào?', ['Chính luận', 'Nghệ thuật', 'Sinh hoạt', 'Báo chí'], 'Văn bản bày tỏ quan điểm chính trị, lập luận chặt chẽ: chính luận.');
  fx('Thể loại – phong cách', 'Thể thơ của câu ca dao “<i>Công cha như núi Thái Sơn / Nghĩa mẹ như nước trong nguồn chảy ra</i>” là', ['Lục bát', 'Song thất lục bát', 'Thất ngôn tứ tuyệt', 'Tự do'], 'Câu 6 chữ và câu 8 chữ: lục bát.');
  fx('Thể loại – phong cách', 'Bài “Thu điếu” của Nguyễn Khuyến được viết theo thể thơ nào?', ['Thất ngôn bát cú Đường luật', 'Thất ngôn tứ tuyệt', 'Lục bát', 'Ngũ ngôn'], '8 câu, mỗi câu 7 chữ, theo luật Đường.');
  fx('Thể loại – phong cách', 'Phương thức biểu đạt chính của một bản tin dự báo thời tiết là', ['Thuyết minh', 'Biểu cảm', 'Tự sự', 'Nghị luận'], 'Cung cấp thông tin khách quan: thuyết minh.');
  fx('Từ loại', 'Trong câu “<i>Những cánh cò trắng bay lả rập rờn trên đồng lúa.</i>”, từ “trắng” thuộc từ loại nào?', ['Tính từ', 'Danh từ', 'Động từ', 'Phó từ'], '“Trắng” chỉ đặc điểm màu sắc: tính từ.');
  fx('Nghĩa của từ', 'Từ “chân” trong câu nào được dùng theo nghĩa <b>gốc</b>?', ['Bé bị đau chân sau buổi chạy bộ.', 'Ngôi nhà nằm dưới chân núi.', 'Chiếc bàn bị gãy một chân.', 'Anh ấy có chân trong đội tuyển.'], 'Nghĩa gốc: bộ phận cơ thể người/động vật.');
  fx('Nghĩa của từ', 'Từ “ăn” trong câu nào được dùng theo nghĩa <b>chuyển</b>?', ['Chiếc xe này ăn xăng quá.', 'Cả nhà đang ăn cơm tối.', 'Em bé ăn cháo rất ngoan.', 'Chúng tôi ăn sáng lúc sáu giờ.'], '“Ăn xăng” – tiêu tốn nhiên liệu: nghĩa chuyển.');
  fx('Câu', 'Câu “<i>Trời đã khuya, nhưng ông vẫn ngồi bên trang sách.</i>” thuộc kiểu câu nào?', ['Câu ghép', 'Câu đơn', 'Câu đặc biệt', 'Câu rút gọn'], 'Có hai cụm C–V nối bằng quan hệ từ “nhưng”.');
  fx('Câu', 'Câu nào sau đây là <b>câu đặc biệt</b>?', ['Mưa!', 'Trời mưa.', 'Mưa rơi rả rích.', 'Mưa làm đường trơn.'], 'Câu đặc biệt không xác định được chủ ngữ – vị ngữ.');

  // ---------- Bài đọc hiểu (tự biên soạn) ----------
  let gid = 0;
  const grp = (title, passage, qs) => DG.fixedGroups.vi.push({ id: 'vg' + (++gid), title, topic: 'Đọc hiểu', passage, items: qs.map(([q, opts, exp]) => ({ q, opts, ans: 0, exp })) });

  grp('Đọc sách trong thời đại số', `<p>(1) Có người cho rằng màn hình điện thoại đã “giết chết” thói quen đọc sách. Nhưng nếu quan sát kĩ, ta sẽ thấy con người chưa bao giờ đọc nhiều chữ như hôm nay: tin nhắn, bài đăng, bình luận nối nhau không dứt. Điều đáng lo không phải là ta đọc ít đi, mà là ta đọc <b>vụn</b> đi.</p>
<p>(2) Đọc vụn giống như ăn vặt: no nhanh nhưng thiếu chất. Mỗi mẩu thông tin chỉ giữ chân ta vài giây, rồi một mẩu khác chen vào. Lâu dần, khả năng theo đuổi một mạch suy nghĩ dài bị bào mòn; ta dễ bỏ cuộc trước một trang sách dày, một lập luận nhiều tầng.</p>
<p>(3) Đọc sâu, ngược lại, là một cuộc trò chuyện chậm rãi. Người đọc phải dừng lại, đặt câu hỏi, đôi khi tranh luận với tác giả. Chính sự “chậm” ấy rèn cho ta sự kiên nhẫn và năng lực tự nghĩ – thứ mà không công cụ tìm kiếm nào làm thay được.</p>
<p>(4) Vì vậy, thay vì xa lánh công nghệ, mỗi người có thể tự dành cho mình một khoảng đọc sâu mỗi ngày, dù chỉ hai mươi phút, như cách người ta vẫn dành thời gian cho một bữa ăn tử tế.</p>`, [
    ['Theo đoạn (1), điều đáng lo ngại nhất hiện nay là gì?', ['Con người đọc một cách vụn vặt, rời rạc', 'Con người đọc ít chữ hơn trước', 'Sách in không còn được xuất bản', 'Điện thoại có quá nhiều ứng dụng'], 'Câu cuối đoạn (1): điều đáng lo là ta đọc vụn đi.'],
    ['Biện pháp tu từ chủ yếu trong câu “Đọc vụn giống như ăn vặt: no nhanh nhưng thiếu chất.” là', ['So sánh', 'Hoán dụ', 'Nói quá', 'Điệp cấu trúc'], 'Có từ so sánh “giống như”.'],
    ['Theo tác giả, đọc sâu giúp người đọc rèn luyện được điều gì?', ['Sự kiên nhẫn và năng lực tự suy nghĩ', 'Tốc độ đọc nhanh hơn', 'Khả năng ghi nhớ nhiều tin tức', 'Kĩ năng sử dụng công cụ tìm kiếm'], 'Đoạn (3) nêu rõ.'],
    ['Thông điệp chính của văn bản là gì?', ['Nên chủ động dành thời gian đọc sâu mỗi ngày', 'Nên từ bỏ hoàn toàn điện thoại thông minh', 'Đọc tin nhắn cũng là đọc sách', 'Sách giấy tốt hơn sách điện tử'], 'Đoạn (4) đưa ra lời khuyên, không bài trừ công nghệ.']]);

  grp('Rừng ngập mặn', `<p>Dọc bờ biển phía Nam, những cánh rừng đước, mắm đứng chân trong bùn như hàng rào xanh giữ đất. Bộ rễ chằng chịt của chúng làm chậm dòng nước, giữ phù sa lắng lại, nhờ vậy bãi bồi mỗi năm một vươn ra biển. Người già trong vùng vẫn bảo: “Còn rừng thì còn đất, mất rừng là mất làng.”</p>
<p>Không chỉ chắn sóng, rừng ngập mặn còn là “nhà trẻ” của biển. Tôm, cua, cá con tìm đến các kẽ rễ để trú ẩn và kiếm ăn trước khi ra khơi. Một hecta rừng khoẻ mạnh có thể nuôi sống sinh kế của nhiều hộ gia đình đánh bắt ven bờ.</p>
<p>Thế nhưng trong nhiều năm, rừng bị chặt để đào ao nuôi tôm. Khi rừng thưa đi, sóng đánh thẳng vào bờ, đất lở từng mảng, ao nuôi cũng vì thế mà bị phá. Bài học đắt giá ấy khiến nhiều địa phương chuyển sang mô hình “tôm – rừng”: giữ lại phần lớn diện tích rừng, nuôi tôm dưới tán cây, vừa bảo vệ bờ biển vừa cho sản phẩm sạch.</p>`, [
    ['Câu nói của người già trong văn bản nhấn mạnh điều gì?', ['Vai trò sống còn của rừng đối với đất đai và làng xóm', 'Kinh nghiệm trồng rừng của người xưa', 'Sự khắc nghiệt của thời tiết ven biển', 'Giá trị kinh tế của gỗ đước'], 'Rừng giữ đất, giữ làng.'],
    ['Cụm từ “nhà trẻ” của biển được dùng để chỉ', ['Nơi trú ẩn, kiếm ăn của các loài thuỷ sản non', 'Trường học dành cho trẻ em vùng biển', 'Khu bảo tồn các loài chim', 'Vùng nước sâu ngoài khơi'], 'Tôm, cua, cá con trú trong kẽ rễ.'],
    ['Theo văn bản, hậu quả của việc phá rừng để nuôi tôm là gì?', ['Bờ biển bị sóng xói lở, ao nuôi cũng bị phá', 'Tôm nuôi tăng năng suất', 'Phù sa bồi đắp nhanh hơn', 'Người dân chuyển sang trồng lúa'], 'Đoạn 3.'],
    ['Mô hình “tôm – rừng” được nhắc đến như một giải pháp vì', ['Kết hợp được bảo vệ rừng với phát triển sinh kế', 'Cho phép chặt hết rừng để mở rộng ao', 'Không cần chăm sóc vẫn có thu hoạch', 'Chỉ tập trung vào trồng cây lấy gỗ'], 'Vừa bảo vệ bờ biển vừa cho sản phẩm sạch.']]);

  grp('Tiếng mẹ đẻ', `<p>Mỗi ngôn ngữ là một cách nhìn thế giới. Người Việt gọi người lạ ngoài đường là “cô”, “chú”, “anh”, “chị” – như thể cả xã hội là một đại gia đình. Chỉ một tiếng xưng hô thôi đã chứa cả một quan niệm về tình người và thứ bậc.</p>
<p>Học ngoại ngữ là cần thiết, thậm chí cấp thiết, trong một thế giới mở. Nhưng người trẻ đôi khi nhầm lẫn giữa “hội nhập” và “hoà tan”. Một câu nói chêm vài từ nước ngoài không làm người nói sang hơn, nếu chính họ không diễn đạt được trọn vẹn ý mình bằng tiếng mẹ đẻ.</p>
<p>Giữ gìn tiếng Việt không có nghĩa là đóng cửa với cái mới. Tiếng Việt đã từng tiếp nhận rất nhiều từ ngữ gốc Hán, gốc Pháp và Việt hoá chúng một cách tự nhiên. Điều quan trọng là tiếp nhận có chọn lọc, để tiếng nói của dân tộc ngày càng giàu thêm chứ không nghèo đi.</p>`, [
    ['Ví dụ về cách xưng hô “cô, chú, anh, chị” được dùng để chứng minh điều gì?', ['Ngôn ngữ phản ánh cách nhìn thế giới của một dân tộc', 'Tiếng Việt có ít đại từ nhân xưng', 'Người Việt thích nói chuyện với người lạ', 'Xưng hô trong tiếng Việt rất khó học'], 'Câu chủ đề: mỗi ngôn ngữ là một cách nhìn thế giới.'],
    ['Theo tác giả, “hoà tan” trong ngữ cảnh văn bản được hiểu là', ['Đánh mất bản sắc, lệ thuộc vào ngôn ngữ ngoại lai', 'Học được nhiều ngoại ngữ cùng lúc', 'Giao lưu văn hoá một cách bình đẳng', 'Dịch thuật chính xác các tác phẩm'], 'Đối lập với hội nhập có bản lĩnh.'],
    ['Thao tác lập luận nổi bật ở đoạn thứ hai là', ['Bác bỏ', 'Phân loại', 'Định nghĩa', 'Liệt kê'], 'Tác giả phản bác quan niệm chêm từ nước ngoài là sang.'],
    ['Thái độ của tác giả đối với việc tiếp nhận từ ngữ nước ngoài là', ['Ủng hộ có chọn lọc', 'Phản đối hoàn toàn', 'Thờ ơ, không quan tâm', 'Khuyến khích dùng càng nhiều càng tốt'], 'Đoạn cuối: tiếp nhận có chọn lọc.']]);

  grp('Mùa hè tình nguyện (văn bản tự sự)', `<p>Ngày đầu về xã cù lao, Minh chỉ thấy nắng và muỗi. Lớp học dựng tạm dưới mái tôn nóng hầm hập, bọn trẻ nhìn nhóm sinh viên bằng ánh mắt dè chừng. Cậu đã định gọi điện về nhà xin về sớm.</p>
<p>Rồi một buổi chiều, con bé Út – đứa ít nói nhất lớp – rụt rè đưa cho Minh một tờ giấy gấp tư. Trong đó là bài toán cậu giảng hôm trước, được giải lại bằng nét chữ nắn nót, kèm một dòng: “Thầy giảng em hiểu rồi. Mai thầy dạy tiếp nghen.” Minh đọc đi đọc lại cái chữ “thầy” mà thấy cổ họng nghèn nghẹn.</p>
<p>Ba tuần trôi nhanh hơn cậu tưởng. Hôm chia tay, bến đò đông nghẹt trẻ con. Không ai nói gì nhiều, chỉ có những bàn tay vẫy mãi cho tới khi con đò khuất sau rặng bần.</p>`, [
    ['Ngôi kể của văn bản là', ['Ngôi thứ ba', 'Ngôi thứ nhất', 'Ngôi thứ hai', 'Kết hợp ngôi thứ nhất và thứ hai'], 'Người kể gọi nhân vật là “Minh”, “cậu”.'],
    ['Chi tiết nào đánh dấu sự thay đổi trong tâm trạng của Minh?', ['Tờ giấy gấp tư của bé Út', 'Lớp học dưới mái tôn nóng', 'Ánh mắt dè chừng của bọn trẻ', 'Cuộc gọi điện về nhà'], 'Từ đó Minh xúc động, gắn bó hơn.'],
    ['Cảm xúc của Minh khi đọc chữ “thầy” là', ['Xúc động, nghẹn ngào', 'Ngượng ngùng, xấu hổ', 'Lo lắng, bất an', 'Thất vọng, buồn chán'], '“cổ họng nghèn nghẹn”.'],
    ['Hình ảnh “những bàn tay vẫy mãi” ở cuối truyện gợi lên điều gì?', ['Tình cảm gắn bó, lưu luyến giữa các em nhỏ và nhóm tình nguyện', 'Sự vui mừng vì nhóm sinh viên ra về', 'Nỗi sợ hãi khi đi đò', 'Thói quen chào hỏi của người miền sông nước'], 'Cảnh chia tay im lặng mà lưu luyến.']]);

  grp('Nghề gốm', `<p>Ở các làng gốm ven sông, đất sét được chọn từ những bãi bồi đã “nghỉ” đủ lâu. Người thợ nhào đất bằng chân, bằng tay, đến khi khối đất mịn như bột mới đem lên bàn xoay. Một chiếc lu đẹp đòi hỏi bàn tay vuốt đều, hơi thở đều và cả sự nhẫn nại chờ đất se mặt trước khi tô men.</p>
<p>Khâu quyết định nằm ở lò nung. Lửa phải lên từ từ, giữ ở nhiệt độ cao suốt nhiều giờ rồi hạ dần. Chỉ một lần vội vàng, cả mẻ gốm có thể nứt vỡ. Vì thế người làng vẫn nói: “Gốm không biết nói dối; tay người dối, gốm sẽ nứt.”</p>
<p>Ngày nay, nhiều xưởng dùng lò ga, khuôn đúc để tăng sản lượng. Nhưng những sản phẩm làm hoàn toàn bằng tay vẫn có chỗ đứng riêng, bởi mỗi món là một bản độc nhất mang dấu vân tay người thợ.</p>`, [
    ['Câu “Gốm không biết nói dối; tay người dối, gốm sẽ nứt.” khẳng định điều gì?', ['Chất lượng gốm phản ánh sự cẩn trọng, trung thực của người thợ', 'Gốm là vật vô tri, không có giá trị', 'Người thợ gốm thường nói dối khách', 'Lò nung là khâu đơn giản nhất'], 'Làm ẩu thì gốm hỏng.'],
    ['Theo văn bản, khâu quyết định trong làm gốm là', ['Nung trong lò', 'Chọn đất', 'Nhào đất', 'Tô men'], '“Khâu quyết định nằm ở lò nung.”'],
    ['Từ “se mặt” trong văn bản có nghĩa là', ['Khô bớt ở bề mặt', 'Bị nứt nẻ', 'Được đánh bóng', 'Đổi màu sẫm'], 'Đất se mặt: bề mặt hơi khô lại.'],
    ['Đoạn cuối cho thấy sản phẩm gốm thủ công vẫn có giá trị vì', ['Mỗi sản phẩm là độc nhất, mang dấu ấn người thợ', 'Giá thành rẻ hơn gốm công nghiệp', 'Được sản xuất với số lượng lớn', 'Không cần nung trong lò'], 'Mỗi món là một bản độc nhất.']]);

  grp('Trí tuệ nhân tạo và học tập', `<p>Một học sinh có thể nhờ trợ lí AI giải một bài toán trong vài giây. Câu hỏi không còn là “AI có giỏi không?” mà là “học sinh học được gì từ vài giây ấy?”.</p>
<p>Nếu chỉ chép đáp án, người học giống như người xem người khác tập thể dục: biết động tác nhưng cơ bắp không khoẻ lên. Ngược lại, nếu dùng AI để hỏi “vì sao bước này đúng?”, “có cách nào khác không?”, “mình sai ở đâu?”, thì công cụ trở thành một người bạn học kiên nhẫn, sẵn sàng giải thích lại lần thứ mười.</p>
<p>Giáo dục, suy cho cùng, không nhằm tạo ra những người biết nhiều đáp án, mà nhằm tạo ra những người biết đặt câu hỏi và tự kiểm chứng. AI chỉ thực sự hữu ích khi nó phục vụ mục tiêu đó.</p>`, [
    ['Hình ảnh “người xem người khác tập thể dục” nhằm minh hoạ cho điều gì?', ['Chép đáp án có sẵn không giúp năng lực tiến bộ', 'Tập thể dục rất có ích cho học sinh', 'AI có thể thay thế giáo viên thể dục', 'Học sinh nên quan sát bạn bè học tập'], 'Biết động tác nhưng cơ bắp không khoẻ lên.'],
    ['Theo văn bản, khi nào AI trở thành “người bạn học kiên nhẫn”?', ['Khi người học dùng nó để hỏi, tìm hiểu bản chất', 'Khi người học dùng nó để chép bài nhanh', 'Khi AI giải được bài khó nhất', 'Khi giáo viên cấm sử dụng AI'], 'Đoạn 2.'],
    ['Theo tác giả, mục tiêu cốt lõi của giáo dục là', ['Hình thành người biết đặt câu hỏi và tự kiểm chứng', 'Giúp học sinh thuộc nhiều đáp án', 'Dạy học sinh sử dụng thành thạo công nghệ', 'Giảm thời gian học tập'], 'Đoạn 3.'],
    ['Phương thức biểu đạt chính của văn bản là', ['Nghị luận', 'Tự sự', 'Miêu tả', 'Biểu cảm'], 'Văn bản nêu và lập luận cho một quan điểm.']]);
})(window.DG);
