/* Phần 3 – Tư duy khoa học: Logic & phân tích số liệu (câu 91–102), Suy luận khoa học (câu 103–120) */
(function (DG) {
  'use strict';
  const { mcq, fmt, frac } = DG;
  const tbl = (head, rows) => `<table class="dt"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

  /* ===== LOGIC: nhóm suy luận cố định ===== */
  let lg = 0;
  const lgrp = (title, passage, qs) => DG.fixedGroups.logic.push({ id: 'lg' + (++lg), title, topic: 'Suy luận logic', passage, items: qs.map(([q, opts, exp]) => ({ q, opts, ans: 0, exp })) });
  lgrp('Xếp chỗ ngồi', `<p>Năm bạn An, Bình, Chi, Dũng, Em ngồi trên một hàng ghế gồm 5 ghế đánh số 1 đến 5 từ trái sang phải, mỗi bạn một ghế, thoả mãn:</p><ul><li>Chi ngồi ghế số 3.</li><li>An ngồi cạnh Chi.</li><li>Bình không ngồi ở hai đầu hàng ghế.</li><li>Dũng ngồi bên phải Em (không nhất thiết sát nhau).</li></ul>`, [
    ['Bạn nào ngồi ở ghế số 1?', ['Em', 'An', 'Bình', 'Dũng'], 'An và Bình chiếm ghế 2 và 4 ⇒ Em, Dũng ở ghế 1 và 5; Dũng bên phải Em ⇒ Em ghế 1.'],
    ['Bạn nào ngồi ở ghế số 5?', ['Dũng', 'Em', 'An', 'Bình'], 'Theo lập luận câu trước, Dũng ghế 5.'],
    ['Nếu An ngồi cạnh Dũng thì Bình ngồi ghế số mấy?', ['2', '4', '1', '5'], 'An cạnh Dũng (ghế 5) ⇒ An ghế 4 ⇒ Bình ghế 2.'],
    ['Khẳng định nào sau đây <b>chắc chắn đúng</b>?', ['Chi ngồi giữa An và Bình', 'An ngồi ghế số 2', 'Bình ngồi cạnh Em', 'Dũng ngồi cạnh An'], 'An, Bình luôn ở ghế 2 và 4 nên Chi (ghế 3) luôn ở giữa.']]);
  lgrp('Lịch sinh hoạt câu lạc bộ', `<p>Một câu lạc bộ khoa học tổ chức 4 buổi vào Thứ Hai, Thứ Ba, Thứ Tư, Thứ Năm, mỗi buổi một chủ đề khác nhau: Robot, Thiên văn, Hoá học vui, Lập trình. Biết:</p><ul><li>Lập trình diễn ra trước Robot.</li><li>Thiên văn không diễn ra vào Thứ Hai và Thứ Năm.</li><li>Hoá học vui diễn ra ngay sau ngày học Thiên văn.</li></ul>`, [
    ['Chủ đề nào <b>chắc chắn</b> diễn ra vào Thứ Hai?', ['Lập trình', 'Robot', 'Thiên văn', 'Hoá học vui'], 'Thiên văn – Hoá học vui chiếm (Ba, Tư) hoặc (Tư, Năm); hai ngày còn lại luôn chứa Thứ Hai và Lập trình phải trước Robot.'],
    ['Nếu Robot diễn ra vào Thứ Năm thì Thiên văn diễn ra vào ngày nào?', ['Thứ Ba', 'Thứ Tư', 'Thứ Hai', 'Thứ Năm'], 'Robot Thứ Năm ⇒ Thiên văn – Hoá học vui là Thứ Ba – Thứ Tư.'],
    ['Nếu Hoá học vui diễn ra vào Thứ Năm thì Robot diễn ra vào ngày nào?', ['Thứ Ba', 'Thứ Hai', 'Thứ Tư', 'Thứ Năm'], 'Thiên văn Thứ Tư ⇒ Lập trình Thứ Hai, Robot Thứ Ba.'],
    ['Khẳng định nào sau đây <b>có thể đúng</b>?', ['Thiên văn diễn ra vào Thứ Tư', 'Robot diễn ra vào Thứ Hai', 'Hoá học vui diễn ra vào Thứ Ba', 'Lập trình diễn ra vào Thứ Năm'], 'Chỉ phương án Thiên văn Thứ Tư không mâu thuẫn điều kiện.']]);
  lgrp('Bảng xếp hạng', `<p>Bốn đội A, B, C, D thi đấu và được xếp hạng từ 1 đến 4, không có đồng hạng. Biết:</p><ul><li>Đội A xếp trên đội B.</li><li>Đội C không xếp hạng 1 cũng không xếp hạng 4.</li><li>Đội D xếp ngay sau đội C.</li></ul>`, [
    ['Đội nào <b>chắc chắn</b> xếp hạng 1?', ['A', 'B', 'C', 'D'], 'C hạng 2 hoặc 3, D ngay sau C ⇒ hai hạng còn lại gồm hạng 1, và A trên B ⇒ A hạng 1.'],
    ['Nếu B xếp hạng 4 thì D xếp hạng mấy?', ['3', '2', '1', '4'], 'B hạng 4 ⇒ C hạng 2, D hạng 3.'],
    ['Nếu D xếp hạng 4 thì B xếp hạng mấy?', ['2', '3', '1', '4'], 'D hạng 4 ⇒ C hạng 3 ⇒ A hạng 1, B hạng 2.'],
    ['Khẳng định nào sau đây <b>chắc chắn sai</b>?', ['C xếp ngay trên B', 'A xếp trên C', 'D xếp dưới A', 'B xếp hạng 2'], 'Hai khả năng: A-C-D-B hoặc A-B-C-D; không có trường hợp C ngay trên B.']]);
  lgrp('Chia nhóm học tập', `<p>Năm học sinh K, L, M, N, O được chia vào hai nhóm: nhóm Toán gồm 3 người và nhóm Văn gồm 2 người. Biết:</p><ul><li>K và L không cùng nhóm.</li><li>M ở nhóm Toán.</li><li>Nếu N ở nhóm Văn thì O ở nhóm Toán.</li></ul>`, [
    ['Học sinh nào <b>chắc chắn</b> ở nhóm Toán?', ['M', 'K', 'N', 'O'], 'Điều kiện cho trực tiếp.'],
    ['Nếu K ở nhóm Văn và N ở nhóm Toán thì nhóm Toán gồm những ai?', ['L, M, N', 'K, M, N', 'M, N, O', 'L, M, O'], 'Nhóm Văn = {K, O} ⇒ nhóm Toán = {L, M, N}.'],
    ['Nhóm Văn nào sau đây <b>có thể</b> xảy ra?', ['L và O', 'K và L', 'M và N', 'N và O'], 'Nhóm Văn phải có đúng một trong K, L và không có M.'],
    ['Nếu O ở nhóm Văn thì khẳng định nào <b>chắc chắn đúng</b>?', ['N ở nhóm Toán', 'K ở nhóm Văn', 'L ở nhóm Toán', 'M ở nhóm Văn'], 'Văn gồm O và một trong K/L ⇒ N ở nhóm Toán.']]);

  /* ===== LOGIC: nhóm số liệu tự sinh ===== */
  DG.groupGens.logic.push({ id: 'ld-sales', topic: 'Phân tích số liệu', f: r => {
    const names = r.sample(['Cửa hàng Hoà Bình', 'Cửa hàng Sao Mai', 'Cửa hàng Phú Lợi', 'Cửa hàng An Khang', 'Cửa hàng Bình Minh', 'Cửa hàng Tân Tiến'], 4);
    let rows, gr;
    do {
      rows = names.map(() => { const a = r.int(20, 60); const b = a + r.int(-5, 15); const c = b + r.int(-4, 20); return [a, b, c]; });
      gr = rows.map(x => (x[2] - x[1]) / x[1]);
    } while (new Set(gr.map(v => v.toFixed(4))).size < 4 || Math.max(...gr) === gr.slice().sort((a, b) => b - a)[1]);
    const passage = `<p>Bảng sau cho biết doanh thu (đơn vị: tỉ đồng) của bốn cửa hàng trong ba năm 2023 – 2025.</p>` + tbl(['Cửa hàng', '2023', '2024', '2025'], names.map((n, i) => [n, ...rows[i]]));
    const sum25 = rows.reduce((s, x) => s + x[2], 0);
    const best = gr.indexOf(Math.max(...gr));
    const i3 = r.int(0, 3), pct = (rows[i3][2] - rows[i3][0]) / rows[i3][0] * 100;
    const i4 = r.int(0, 3), avg = (rows[i4][0] + rows[i4][1] + rows[i4][2]) / 3;
    return { title: 'Doanh thu các cửa hàng', passage, items: [
      mcq(r, 'Tổng doanh thu năm 2025 của bốn cửa hàng là bao nhiêu tỉ đồng?', fmt(sum25), [fmt(sum25 + r.int(2, 6)), fmt(rows.reduce((s, x) => s + x[1], 0)), fmt(sum25 - r.int(2, 6))], `${rows.map(x => x[2]).join(' + ')} = ${sum25}.`),
      mcq(r, 'Cửa hàng nào có tốc độ tăng trưởng doanh thu (theo %) từ 2024 đến 2025 cao nhất?', names[best], names.filter((_, i) => i !== best), names.map((n, i) => `${n}: ${fmt(gr[i] * 100)}%`).join('; ') + '.'),
      mcq(r, `Doanh thu năm 2025 của ${names[i3]} thay đổi bao nhiêu phần trăm so với năm 2023 (làm tròn đến hàng phần trăm)?`, `${pct >= 0 ? 'Tăng' : 'Giảm'} ${fmt(Math.abs(pct))}%`, [`${pct >= 0 ? 'Tăng' : 'Giảm'} ${fmt(Math.abs((rows[i3][2] - rows[i3][0]) / rows[i3][2] * 100))}%`, `${pct >= 0 ? 'Giảm' : 'Tăng'} ${fmt(Math.abs(pct))}%`, `${pct >= 0 ? 'Tăng' : 'Giảm'} ${fmt(Math.abs(rows[i3][2] - rows[i3][0]))}%`], `(${rows[i3][2]} − ${rows[i3][0]})/${rows[i3][0]} × 100% ≈ ${fmt(pct)}%.`),
      mcq(r, `Doanh thu trung bình mỗi năm trong giai đoạn 2023 – 2025 của ${names[i4]} là (làm tròn đến hàng phần trăm)`, fmt(avg), [fmt((rows[i4][0] + rows[i4][2]) / 2 === avg ? avg + 1 : (rows[i4][0] + rows[i4][2]) / 2), fmt(rows[i4][1] === avg ? avg - 1 : rows[i4][1]), fmt(avg + 2)], `(${rows[i4].join(' + ')})/3 ≈ ${fmt(avg)}.`)
    ] };
  } });
  DG.groupGens.logic.push({ id: 'ld-club', topic: 'Phân tích số liệu', f: r => {
    const clubs = ['Thể thao', 'Âm nhạc', 'STEM'], grades = ['Khối 10', 'Khối 11', 'Khối 12'];
    let M, tot, mus;
    do {
      M = grades.map(() => clubs.map(() => r.int(30, 120)));
      tot = clubs.map((_, j) => M.reduce((s, row) => s + row[j], 0));
      mus = M.map(row => row[1] / (row[0] + row[1] + row[2]));
    } while (new Set(tot).size < 3 || new Set(mus.map(v => v.toFixed(4))).size < 3);
    const passage = `<p>Một trường THPT khảo sát mỗi học sinh chọn đúng một câu lạc bộ. Kết quả (số học sinh):</p>` + tbl(['Khối', ...clubs], grades.map((g, i) => [g, ...M[i]]));
    const s11 = M[1].reduce((a, b) => a + b, 0);
    const top = tot.indexOf(Math.max(...tot));
    const s12 = M[2].reduce((a, b) => a + b, 0), p = M[2][2] / s12 * 100;
    const hm = mus.indexOf(Math.max(...mus));
    return { title: 'Khảo sát câu lạc bộ', passage, items: [
      mcq(r, 'Khối 11 có tổng cộng bao nhiêu học sinh tham gia khảo sát?', fmt(s11), [fmt(s11 + 10), fmt(M[0].reduce((a, b) => a + b, 0)), fmt(s11 - M[1][2])], `${M[1].join(' + ')} = ${s11}.`),
      mcq(r, 'Câu lạc bộ nào được nhiều học sinh toàn trường lựa chọn nhất?', clubs[top], clubs.filter((_, j) => j !== top).concat(['Bằng nhau']), clubs.map((c, j) => `${c}: ${tot[j]}`).join('; ') + '.'),
      mcq(r, 'Tỉ lệ học sinh khối 12 chọn STEM so với tổng số học sinh khối 12 (làm tròn đến hàng phần trăm) là', `${fmt(p)}%`, [`${fmt(M[2][2] / tot[2] * 100)}%`, `${fmt(p + 5)}%`, `${fmt(100 - p)}%`], `${M[2][2]}/${s12} × 100% ≈ ${fmt(p)}%.`),
      mcq(r, 'Khối nào có tỉ lệ học sinh chọn Âm nhạc (trong khối đó) cao nhất?', grades[hm], grades.filter((_, i) => i !== hm).concat(['Ba khối bằng nhau']), grades.map((g, i) => `${g}: ${fmt(mus[i] * 100)}%`).join('; ') + '.')
    ] };
  } });

  /* ===== LOGIC: câu đơn ===== */
  const addL = (id, topic, f) => DG.gens.logic.push({ id: 'l-' + id, topic, f });
  addL('day1', 'Quy luật dãy số', r => {
    const t = r.int(0, 2); let seq, nxt, exp;
    if (t === 0) { const a = r.int(1, 9), d = r.int(2, 5), e = r.int(1, 3); seq = [a]; let dd = d; for (let i = 0; i < 4; i++) { seq.push(seq[i] + dd); dd += e; } nxt = seq[4] + dd; exp = `Hiệu liên tiếp tăng đều ${e} đơn vị.`; }
    else if (t === 1) { const a = r.int(1, 4), q = r.int(2, 3); seq = [a, a * q, a * q * q, a * q ** 3, a * q ** 4]; nxt = a * q ** 5; exp = `Mỗi số gấp ${q} lần số trước.`; }
    else { const a = r.int(1, 5); seq = [a]; for (let i = 1; i < 5; i++) seq.push(seq[i - 1] * 2 + (i % 2 ? 1 : -1)); nxt = seq[4] * 2 + 1; exp = 'Nhân 2 rồi lần lượt cộng 1, trừ 1.'; }
    return mcq(r, `Tìm số tiếp theo của dãy: ${seq.join(', ')}, …`, fmt(nxt), [fmt(nxt + 1), fmt(nxt - 2), fmt(nxt + seq[4] - seq[3])], exp);
  });
  addL('chu', 'Quy luật dãy chữ', r => {
    const s = r.int(0, 8), k = r.int(2, 4); const AL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const seq = [0, 1, 2, 3].map(i => AL[s + i * k]); const ans = AL[s + 4 * k];
    return mcq(r, `Chữ cái tiếp theo trong dãy ${seq.join(', ')}, … là`, ans, [AL[s + 4 * k + 1], AL[s + 4 * k - 1], AL[s + 3 * k + 1]], `Mỗi chữ cách chữ trước ${k} vị trí trong bảng chữ cái tiếng Anh.`);
  });
  addL('giam', 'Tỉ lệ phần trăm', r => {
    const P = r.pick([400, 500, 800, 1000, 1200]), a = r.pick([10, 20, 25]), b = r.pick([10, 20]);
    const v = P * (1 - a / 100) * (1 - b / 100);
    return mcq(r, `Một chiếc áo giá niêm yết ${P} nghìn đồng được giảm ${a}%, sau đó giảm tiếp ${b}% trên giá đã giảm. Giá cuối cùng là bao nhiêu nghìn đồng?`, fmt(v), [fmt(P * (1 - (a + b) / 100)), fmt(P * (1 - a / 100)), fmt(P * a * b / 10000)], `${P}·(1 − ${a}%)·(1 − ${b}%) = ${fmt(v)}.`);
  });
  addL('tuoi', 'Bài toán suy luận', r => {
    const c = r.int(8, 14), k = r.int(3, 4), n = r.int(4, 12);
    const f = c * k;
    // sau n năm tuổi cha gấp m lần? hỏi tổng tuổi sau n năm
    return mcq(r, `Hiện nay tuổi bố gấp ${k} lần tuổi con, và con ${c} tuổi. Sau ${n} năm nữa, tổng số tuổi của hai bố con là`, fmt(f + c + 2 * n), [fmt(f + c + n), fmt(f + c), fmt((f + n) * 2)], `Hiện tại tổng = ${f + c}; mỗi năm tổng tăng 2 ⇒ ${f + c + 2 * n}.`);
  });
  addL('lich', 'Bài toán suy luận', r => {
    const days = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    const d = r.int(0, 6), n = r.int(20, 120);
    return mcq(r, `Hôm nay là ${days[d]}. Hỏi ${n} ngày nữa là thứ mấy?`, days[(d + n) % 7], [days[(d + n + 1) % 7], days[(d + n + 6) % 7], days[(d + n + 3) % 7]], `${n} = 7·${Math.floor(n / 7)} + ${n % 7} ⇒ dịch ${n % 7} ngày.`);
  });
  let lf = 0;
  const lfx = (q, opts, exp) => DG.fixed.logic.push({ id: 'lf' + (++lf), topic: 'Suy luận logic', q, opts, ans: 0, exp });
  lfx('Cho hai mệnh đề: “Mọi học sinh lớp 12A đều biết bơi” và “Nam không biết bơi”. Kết luận nào sau đây đúng?', ['Nam không phải học sinh lớp 12A', 'Nam là học sinh lớp 12A', 'Một số học sinh lớp 12A không biết bơi', 'Không kết luận được gì'], 'Phản đảo: không biết bơi ⇒ không thuộc 12A.');
  lfx('“Nếu trời mưa thì sân trường ướt.” Biết sân trường không ướt. Kết luận nào chắc chắn đúng?', ['Trời không mưa', 'Trời mưa', 'Sân trường vừa được lau', 'Không kết luận được'], 'Modus tollens: ¬Q ⇒ ¬P.');
  lfx('“Nếu trời mưa thì sân trường ướt.” Biết sân trường ướt. Kết luận nào đúng?', ['Không kết luận chắc chắn được là trời mưa', 'Chắc chắn trời đã mưa', 'Chắc chắn trời không mưa', 'Sân trường luôn ướt'], 'Khẳng định hệ quả là ngụy biện – sân ướt có thể do nguyên nhân khác.');
  lfx('Phủ định của mệnh đề “Tất cả các bạn trong lớp đều thích Toán” là', ['Có ít nhất một bạn trong lớp không thích Toán', 'Tất cả các bạn trong lớp đều không thích Toán', 'Không có bạn nào thích Toán', 'Có một bạn thích Toán'], 'Phủ định của “∀” là “∃ … không”.');
  lfx('Một số nhà khoa học là giáo sư. Mọi giáo sư đều có bằng tiến sĩ. Kết luận nào chắc chắn đúng?', ['Một số nhà khoa học có bằng tiến sĩ', 'Mọi nhà khoa học đều có bằng tiến sĩ', 'Mọi người có bằng tiến sĩ đều là giáo sư', 'Không nhà khoa học nào có bằng tiến sĩ'], 'Những nhà khoa học là giáo sư thì có bằng tiến sĩ.');
  lfx('Trong một hộp có bút đỏ, xanh, đen (mỗi màu nhiều chiếc). Phải lấy ra ít nhất bao nhiêu chiếc (không nhìn) để chắc chắn có 2 chiếc cùng màu?', ['4', '3', '2', '6'], 'Nguyên lí Dirichlet: 3 màu ⇒ cần 3 + 1 = 4 chiếc.');

  /* ===== KHOA HỌC: nhóm thí nghiệm tự sinh (6 câu) ===== */
  const addS = (id, topic, f) => DG.groupGens.sci.push({ id: 's-' + id, topic, f });
  addS('hooke', 'Vật lí – Lò xo', r => {
    const L0 = r.int(10, 20), e = r.pick([1, 1.5, 2, 2.5]);
    const ms = [0, 50, 100, 150, 200];
    const passage = `<p><b>Thí nghiệm.</b> Một học sinh treo các quả nặng có khối lượng khác nhau vào đầu dưới của một lò xo nhẹ treo thẳng đứng và đo chiều dài lò xo khi vật đứng yên. Lấy g = 10 m/s². Kết quả trong giới hạn đàn hồi:</p>` + tbl(['Khối lượng (g)', ...ms], [['Chiều dài (cm)', ...ms.map(m => fmt(L0 + m / 50 * e))]]);
    const k = 50 / e;
    return { title: 'Định luật Hooke', passage, items: [
      mcq(r, 'Chiều dài tự nhiên của lò xo là', `${L0} cm`, [`${fmt(L0 + e)} cm`, `${fmt(L0 - e)} cm`, `${fmt(e)} cm`], 'Khi m = 0, lò xo có chiều dài tự nhiên.'),
      mcq(r, 'Độ giãn của lò xo khi treo vật 150 g là', `${fmt(3 * e)} cm`, [`${fmt(L0 + 3 * e)} cm`, `${fmt(2 * e)} cm`, `${fmt(4 * e)} cm`], `Δl = ${fmt(L0 + 3 * e)} − ${L0} = ${fmt(3 * e)} cm.`),
      mcq(r, 'Nếu treo vật 250 g (vẫn trong giới hạn đàn hồi) thì chiều dài lò xo là', `${fmt(L0 + 5 * e)} cm`, [`${fmt(L0 + 4 * e)} cm`, `${fmt(5 * e)} cm`, `${fmt(L0 + 6 * e)} cm`], `Mỗi 50 g làm lò xo giãn thêm ${fmt(e)} cm.`),
      mcq(r, 'Độ cứng của lò xo bằng', `${fmt(k)} N/m`, [`${fmt(k / 10)} N/m`, `${fmt(k * 10)} N/m`, `${fmt(k * 2)} N/m`], `k = F/Δl = 0,5 N / ${fmt(e / 100)} m = ${fmt(k)} N/m.`),
      mcq(r, `Để lò xo dài ${fmt(L0 + 7 * e)} cm cần treo vật có khối lượng`, '350 g', ['300 g', '400 g', '700 g'], `Δl = ${fmt(7 * e)} cm ⇒ m = 7 × 50 g = 350 g.`),
      mcq(r, 'Kết luận nào rút ra được từ thí nghiệm?', 'Độ giãn của lò xo tỉ lệ thuận với khối lượng vật treo', ['Chiều dài lò xo tỉ lệ nghịch với khối lượng vật treo', 'Độ giãn không phụ thuộc khối lượng vật treo', 'Chiều dài lò xo tỉ lệ thuận với khối lượng vật treo'], 'Δl tăng đều theo m ⇒ tỉ lệ thuận (còn chiều dài thì không tỉ lệ vì có L₀).')
    ] };
  });
  addS('ohm', 'Vật lí – Điện trở', r => {
    const rho = r.pick([2, 4, 5, 8]), Ls = [0.5, 1, 1.5, 2];
    const passage = `<p><b>Thí nghiệm.</b> Các đoạn dây dẫn cùng chất liệu, cùng tiết diện nhưng có chiều dài khác nhau được mắc vào mạch để đo điện trở:</p>` + tbl(['Chiều dài (m)', ...Ls.map(fmt)], [['Điện trở (Ω)', ...Ls.map(l => fmt(rho * l))]]);
    const R1 = rho, U = 12;
    return { title: 'Điện trở dây dẫn', passage, items: [
      mcq(r, 'Điện trở của đoạn dây dài 3 m (cùng loại) là', `${fmt(3 * rho)} Ω`, [`${fmt(2 * rho)} Ω`, `${fmt(rho / 3)} Ω`, `${fmt(4 * rho)} Ω`], `R tỉ lệ thuận với chiều dài: ${rho} Ω/m × 3 m.`),
      mcq(r, `Đoạn dây có điện trở ${fmt(5 * rho)} Ω thì dài`, '5 m', ['2,5 m', '10 m', '7,5 m'], `l = ${fmt(5 * rho)}/${rho} = 5 m.`),
      mcq(r, `Đặt hiệu điện thế ${U} V vào hai đầu đoạn dây dài 1 m. Cường độ dòng điện qua dây là`, `${fmt(U / R1)} A`, [`${fmt(U * R1)} A`, `${fmt(R1 / U)} A`, `${fmt(U / (2 * R1))} A`], `I = U/R = ${U}/${R1}.`),
      mcq(r, 'Nếu dùng dây cùng chất liệu, dài 2 m nhưng tiết diện gấp đôi thì điện trở là', `${fmt(rho)} Ω`, [`${fmt(4 * rho)} Ω`, `${fmt(2 * rho)} Ω`, `${fmt(rho / 2)} Ω`], 'R tỉ lệ nghịch với tiết diện: 2ρ/2 = ρ.'),
      mcq(r, 'Mối quan hệ giữa điện trở và chiều dài dây thể hiện trong bảng là', 'Tỉ lệ thuận', ['Tỉ lệ nghịch', 'Không phụ thuộc', 'Tỉ lệ với bình phương chiều dài'], 'Chiều dài tăng bao nhiêu lần, điện trở tăng bấy nhiêu lần.'),
      mcq(r, `Công suất toả nhiệt trên đoạn dây dài 2 m khi đặt vào hiệu điện thế ${U} V là`, `${fmt(U * U / (2 * rho))} W`, [`${fmt(U * U / rho)} W`, `${fmt(U * 2 * rho)} W`, `${fmt(U / (2 * rho))} W`], `P = U²/R = ${U * U}/${2 * rho}.`)
    ] };
  });
  addS('rate', 'Hoá học – Tốc độ phản ứng', r => {
    const g = r.pick([2, 3]), t20 = g ** 4 * r.int(2, 5);
    const Ts = [20, 30, 40, 50];
    const passage = `<p><b>Thí nghiệm.</b> Cho cùng một lượng đá vôi vào dung dịch acid HCl có cùng nồng độ ở các nhiệt độ khác nhau, đo thời gian để phản ứng kết thúc:</p>` + tbl(['Nhiệt độ (°C)', ...Ts], [['Thời gian (s)', ...Ts.map((T, i) => fmt(t20 / g ** i))]]);
    return { title: 'Ảnh hưởng của nhiệt độ đến tốc độ phản ứng', passage, items: [
      mcq(r, 'Khi nhiệt độ tăng thêm 10 °C, tốc độ phản ứng tăng bao nhiêu lần?', String(g), [String(g + 1), String(g * 2), '10'], `Thời gian giảm ${g} lần ⇒ tốc độ tăng ${g} lần (hệ số nhiệt độ γ = ${g}).`),
      mcq(r, 'Dự đoán thời gian phản ứng kết thúc ở 60 °C là', `${fmt(t20 / g ** 4)} s`, [`${fmt(t20 / g ** 3)} s`, `${fmt(t20 / g ** 5)} s`, `${fmt(t20 / 4)} s`], `t₆₀ = t₅₀/${g}.`),
      mcq(r, 'Tốc độ phản ứng ở 50 °C gấp bao nhiêu lần ở 20 °C?', String(g ** 3), [String(g * 3), String(g ** 2), String(g ** 4)], `γ^((50−20)/10) = ${g}³.`),
      mcq(r, `Ở nhiệt độ nào thì phản ứng kết thúc sau ${fmt(t20 / g ** 2)} s?`, '40 °C', ['30 °C', '50 °C', '20 °C'], 'Tra bảng.'),
      mcq(r, 'Biến được thay đổi có chủ đích trong thí nghiệm là', 'Nhiệt độ', ['Thời gian phản ứng', 'Nồng độ acid', 'Khối lượng đá vôi'], 'Nhiệt độ là biến độc lập; các yếu tố khác được giữ cố định.'),
      mcq(r, 'Kết luận nào phù hợp với kết quả thí nghiệm?', 'Tăng nhiệt độ làm tăng tốc độ phản ứng', ['Tăng nhiệt độ làm giảm tốc độ phản ứng', 'Nhiệt độ không ảnh hưởng đến tốc độ phản ứng', 'Tốc độ phản ứng tăng tuyến tính theo nhiệt độ'], 'Tốc độ tăng theo cấp số nhân khi nhiệt độ tăng.')
    ] };
  });
  addS('gen', 'Sinh học – Di truyền', r => {
    const tr = r.pick([['hạt vàng', 'hạt xanh', 'đậu Hà Lan'], ['hoa đỏ', 'hoa trắng', 'đậu Hà Lan'], ['thân cao', 'thân thấp', 'cây lúa']]);
    const N = 4 * r.int(100, 250);
    const passage = `<p>Ở ${tr[2]}, alen A quy định ${tr[0]} trội hoàn toàn so với alen a quy định ${tr[1]}. Một nhà nghiên cứu cho hai cây dị hợp Aa giao phấn với nhau, thu được ${N} cây F₁. Giả sử không có đột biến và các tổ hợp giao tử có sức sống như nhau.</p>`;
    return { title: 'Lai một cặp tính trạng', passage, items: [
      mcq(r, 'Tỉ lệ kiểu hình ở F₁ là', `3 ${tr[0]} : 1 ${tr[1]}`, [`1 ${tr[0]} : 1 ${tr[1]}`, `1 ${tr[0]} : 2 : 1 ${tr[1]}`, `100% ${tr[0]}`], 'Aa × Aa → 1AA : 2Aa : 1aa.'),
      mcq(r, `Số cây ${tr[1]} ở F₁ theo lí thuyết là`, fmt(N / 4), [fmt(N / 2), fmt(3 * N / 4), fmt(N / 3)], `${N} × 1/4.`),
      mcq(r, `Trong số các cây ${tr[0]} ở F₁, tỉ lệ cây thuần chủng là`, '1/3', ['1/4', '2/3', '1/2'], 'AA/(AA + Aa) = 1/3.'),
      mcq(r, 'Tỉ lệ kiểu gen Aa ở F₁ là', '1/2', ['1/4', '3/4', '1/3'], '2/4 = 1/2.'),
      mcq(r, `Cho một cây ${tr[0]} dị hợp ở F₁ lai với cây ${tr[1]}, tỉ lệ kiểu hình đời con là`, `1 ${tr[0]} : 1 ${tr[1]}`, [`3 ${tr[0]} : 1 ${tr[1]}`, `100% ${tr[0]}`, `100% ${tr[1]}`], 'Lai phân tích Aa × aa → 1 : 1.'),
      mcq(r, `Chọn ngẫu nhiên 2 cây ${tr[0]} ở F₁. Xác suất cả hai đều thuần chủng là`, '1/9', ['1/3', '1/16', '4/9'], '(1/3)² = 1/9.')
    ] };
  });
  addS('enz', 'Sinh học – Enzyme', r => {
    const Ts = [20, 30, 40, 50, 60], pk = r.pick([1, 2]);
    const v = Ts.map((_, i) => (i === pk ? 100 : i < pk ? 100 - (pk - i) * r.int(25, 35) : Math.max(5, 100 - (i - pk) * r.int(30, 40))));
    const passage = `<p><b>Thí nghiệm.</b> Đo hoạt tính tương đối của enzyme amylase (so với mức cao nhất) ở các nhiệt độ khác nhau, các điều kiện khác giữ nguyên:</p>` + tbl(['Nhiệt độ (°C)', ...Ts], [['Hoạt tính (%)', ...v]]);
    const T = Ts[pk];
    return { title: 'Ảnh hưởng của nhiệt độ đến enzyme', passage, items: [
      mcq(r, 'Nhiệt độ tối ưu của enzyme trong thí nghiệm là', `${T} °C`, Ts.filter(x => x !== T).map(x => `${x} °C`), 'Hoạt tính đạt 100% ở nhiệt độ này.'),
      mcq(r, 'Hoạt tính của enzyme ở 60 °C là', `${v[4]}%`, [`${v[3]}%`, `${100 - v[4]}%`, `${v[0]}%`].filter(x => x !== `${v[4]}%`), 'Tra bảng.'),
      mcq(r, `Từ ${T} °C lên 60 °C, hoạt tính enzyme giảm`, `${100 - v[4]} điểm phần trăm`, [`${v[4]} điểm phần trăm`, `${100 - v[3]} điểm phần trăm`, `${fmt((100 - v[4]) / 2)} điểm phần trăm`], `100 − ${v[4]} = ${100 - v[4]}.`),
      mcq(r, 'Nguyên nhân chủ yếu khiến hoạt tính enzyme giảm mạnh ở nhiệt độ cao là', 'Cấu trúc không gian của enzyme bị biến tính', ['Cơ chất bị phân giải hết', 'Enzyme được tổng hợp nhiều hơn', 'Nhiệt độ cao làm tăng số lượng enzyme'], 'Enzyme là protein, bị biến tính bởi nhiệt.'),
      mcq(r, 'Trong khoảng nhiệt độ nào hoạt tính enzyme tăng khi nhiệt độ tăng?', `20 °C – ${T} °C`, [`${T} °C – 60 °C`, '50 °C – 60 °C', 'Mọi khoảng nhiệt độ'], 'Trước nhiệt độ tối ưu, hoạt tính tăng dần.'),
      mcq(r, 'Biến phụ thuộc trong thí nghiệm là', 'Hoạt tính của enzyme', ['Nhiệt độ', 'Loại enzyme', 'Thể tích dung dịch'], 'Đại lượng được đo theo sự thay đổi của nhiệt độ.')
    ] };
  });
  addS('bac', 'Sinh học – Sinh trưởng vi khuẩn', r => {
    const N0 = r.pick([100, 200, 500]), d = r.pick([20, 30]);
    const passage = `<p><b>Quan sát.</b> Một quần thể vi khuẩn được nuôi trong môi trường đủ dinh dưỡng ở pha luỹ thừa. Số tế bào được đếm theo thời gian:</p>` + tbl(['Thời gian (phút)', 0, d, 2 * d, 3 * d], [['Số tế bào', N0, N0 * 2, N0 * 4, N0 * 8]]);
    const n2h = 120 / d;
    return { title: 'Sinh trưởng của quần thể vi khuẩn', passage, items: [
      mcq(r, 'Thời gian thế hệ (thời gian để số tế bào tăng gấp đôi) là', `${d} phút`, [`${2 * d} phút`, `${d / 2} phút`, `${3 * d} phút`], 'Sau mỗi khoảng này, số tế bào gấp đôi.'),
      mcq(r, 'Sau 2 giờ, quần thể đã trải qua bao nhiêu lần phân chia?', String(n2h), [String(n2h + 1), String(n2h * 2), String(n2h - 1)], `120/${d} = ${n2h}.`),
      mcq(r, 'Số tế bào sau 2 giờ là', fmt(N0 * 2 ** n2h), [fmt(N0 * 2 * n2h), fmt(N0 * 2 ** (n2h - 1)), fmt(N0 * n2h)], `N = N₀·2ⁿ = ${N0}·2^${n2h}.`),
      mcq(r, `Sau bao lâu thì số tế bào đạt ${fmt(N0 * 32)}?`, `${5 * d} phút`, [`${4 * d} phút`, `${32 * d} phút`, `${6 * d} phút`], '32 = 2⁵ ⇒ 5 thế hệ.'),
      mcq(r, 'Đồ thị biểu diễn số tế bào theo thời gian trong pha này có dạng', 'Đường cong hàm mũ đi lên', ['Đường thẳng đi lên', 'Đường nằm ngang', 'Đường cong đi xuống'], 'Tăng theo cấp số nhân.'),
      mcq(r, 'Nếu giảm nhiệt độ nuôi cấy xuống thấp hơn mức thích hợp thì thời gian thế hệ sẽ', 'Tăng lên', ['Giảm xuống', 'Không đổi', 'Bằng 0'], 'Trao đổi chất chậm lại ⇒ phân chia chậm hơn.')
    ] };
  });
  addS('fall', 'Vật lí – Chuyển động', r => {
    const a = r.pick([2, 4, 6]), ts = [0, 1, 2, 3, 4];
    const passage = `<p><b>Thí nghiệm.</b> Một xe nhỏ bắt đầu chuyển động từ trạng thái nghỉ trên máng nghiêng. Dùng cảm biến đo quãng đường xe đi được theo thời gian:</p>` + tbl(['t (s)', ...ts], [['s (m)', ...ts.map(t => fmt(a * t * t / 2))]]);
    return { title: 'Chuyển động nhanh dần đều', passage, items: [
      mcq(r, 'Gia tốc của xe là', `${a} m/s²`, [`${a / 2} m/s²`, `${2 * a} m/s²`, `${a * a} m/s²`], `s = at²/2; tại t = 1 s, s = ${fmt(a / 2)} m ⇒ a = ${a} m/s².`),
      mcq(r, 'Quãng đường xe đi được sau 5 s là', `${fmt(a * 25 / 2)} m`, [`${fmt(a * 5)} m`, `${fmt(a * 16 / 2)} m`, `${fmt(a * 25)} m`], `s = ${a}·25/2.`),
      mcq(r, 'Vận tốc của xe tại thời điểm t = 3 s là', `${3 * a} m/s`, [`${fmt(9 * a / 2)} m/s`, `${a} m/s`, `${fmt(3 * a / 2)} m/s`], `v = at = ${a}·3.`),
      mcq(r, 'Quãng đường xe đi được trong giây thứ 4 là', `${fmt(a * 7 / 2)} m`, [`${fmt(a * 16 / 2)} m`, `${fmt(a * 9 / 2)} m`, `${fmt(a * 4)} m`], `s(4) − s(3) = ${fmt(a * 8)} − ${fmt(a * 4.5)}.`),
      mcq(r, 'Quãng đường đi được tỉ lệ với', 'Bình phương thời gian', ['Thời gian', 'Căn bậc hai thời gian', 'Nghịch đảo thời gian'], 's = at²/2.'),
      mcq(r, 'Nếu tăng độ nghiêng của máng thì gia tốc của xe sẽ', 'Tăng', ['Giảm', 'Không đổi', 'Bằng 0'], 'Thành phần trọng lực dọc máng tăng.')
    ] };
  });
})(window.DG);
