/* Phần 2 – Toán học: 33 bộ sinh câu hỏi thay số (mỗi lần sinh ra số liệu khác) */
(function (DG) {
  'use strict';
  const { mcq, fmt, frac, poly, C, A } = DG;
  const add = (id, topic, f) => DG.gens.math.push({ id: 'm-' + id, topic, f });
  const sq = n => n * n;

  add('dh1', 'Đạo hàm', r => {
    const a = r.nz(-3, 3), b = r.int(-4, 4), c = r.int(-6, 6), d = r.int(-5, 5), x0 = r.nz(-2, 2);
    const ok = 3 * a * x0 * x0 + 2 * b * x0 + c;
    return mcq(r, `Cho hàm số f(x) = ${poly([a, b, c, d])}. Giá trị f′(${fmt(x0)}) bằng`, fmt(ok),
      [fmt(a * x0 * x0 + b * x0 + c), fmt(a * x0 ** 3 + b * x0 * x0 + c * x0 + d), fmt(3 * a * x0 * x0 + b * x0 + c), fmt(ok + 2 * b)],
      `f′(x) = ${poly([3 * a, 2 * b, c])} ⇒ f′(${fmt(x0)}) = ${fmt(ok)}.`);
  });
  add('ct1', 'Cực trị hàm số', r => {
    const k = r.int(1, 3), m = r.int(-5, 5);
    const yCD = 2 * k ** 3 + m;
    return mcq(r, `Giá trị cực đại của hàm số y = x³ − ${3 * k * k}x ${m >= 0 ? '+ ' + m : '− ' + (-m)} là`, fmt(yCD),
      [fmt(-2 * k ** 3 + m), fmt(m), fmt(k ** 3 + m), fmt(-k)],
      `y′ = 3x² − ${3 * k * k} = 0 ⇔ x = ±${k}. Hàm đạt cực đại tại x = −${k}, y(−${k}) = ${fmt(yCD)}.`);
  });
  add('ct2', 'Cực trị hàm số', r => {
    const [a, b, c] = r.sample([-3, -2, -1, 1, 2, 3, 4], 3);
    return mcq(r, `Hàm số f(x) có đạo hàm f′(x) = (x ${a < 0 ? '+ ' + (-a) : '− ' + a})²(x ${b < 0 ? '+ ' + (-b) : '− ' + b})(x ${c < 0 ? '+ ' + (-c) : '− ' + c}). Số điểm cực trị của f(x) là`, '2', ['3', '1', '4'],
      `f′ chỉ đổi dấu khi qua nghiệm bội lẻ x = ${b} và x = ${c}; nghiệm kép x = ${a} không làm f′ đổi dấu ⇒ 2 điểm cực trị.`);
  });
  add('gtnn', 'GTLN – GTNN', r => {
    const h = r.int(1, 4), k = r.int(-6, 8), p = h - r.int(1, 3), q = h + r.int(1, 4);
    const f = x => x * x - 2 * h * x + k;
    return mcq(r, `Giá trị nhỏ nhất của hàm số y = x² − ${2 * h}x ${k >= 0 ? '+ ' + k : '− ' + (-k)} trên đoạn [${p}; ${q}] bằng`, fmt(f(h)),
      [fmt(f(p)), fmt(f(q)), fmt(k), fmt(k + h * h)],
      `Đỉnh parabol x = ${h} ∈ [${p}; ${q}] nên GTNN = y(${h}) = ${fmt(f(h))}.`);
  });
  add('gtln3', 'GTLN – GTNN', r => {
    const m = r.int(-4, 6);
    // y = x^3 - 3x + m trên [0; 2]: max = y(2) = 2+m, min = y(1) = m-2
    const askMax = r() < .5;
    return mcq(r, `Giá trị ${askMax ? 'lớn nhất' : 'nhỏ nhất'} của hàm số y = x³ − 3x ${m >= 0 ? '+ ' + m : '− ' + (-m)} trên đoạn [0; 2] là`,
      fmt(askMax ? m + 2 : m - 2), [fmt(askMax ? m - 2 : m + 2), fmt(m), fmt(m + 4), fmt(m - 4)],
      `y′ = 3x² − 3 = 0 ⇒ x = 1 ∈ [0;2]. y(0) = ${m}, y(1) = ${m - 2}, y(2) = ${m + 2}.`);
  });
  add('tc', 'Tiệm cận', r => {
    const c = r.int(1, 3), t = r.nz(-3, 3), a = c * t, d = r.nz(-5, 5);
    let b = r.int(-6, 6); if (a * d - b * c === 0) b += 1;
    return mcq(r, `Đường tiệm cận ngang của đồ thị hàm số y = (${poly([a, b])})/(${poly([c, d])}) là`, `y = ${fmt(t)}`,
      [`y = ${frac(b, d)}`, `x = ${frac(-d, c)}`, `y = ${frac(-d, c)}`, `y = ${fmt(a)}`],
      `Khi x → ±∞, y → ${a}/${c} = ${fmt(t)}.`);
  });
  add('log1', 'Logarit', r => {
    const base = r.pick([2, 3]), m = r.int(1, 5), n = r.int(1, 4);
    return mcq(r, `Giá trị của biểu thức log${base === 2 ? '₂' : '₃'}(${base}^${m} · ${base * base}^${n}) bằng`, fmt(m + 2 * n),
      [fmt(m + n), fmt(2 * m * n), fmt(m * 2 * n + 1), fmt(m + 2 * n + 1)],
      `${base}^${m} · ${base * base}^${n} = ${base}^${m + 2 * n} nên giá trị bằng ${m + 2 * n}.`);
  });
  add('log2', 'Phương trình logarit', r => {
    const b = r.int(1, 3), a = r.int(-5, 6);
    const x = 3 ** b - a;
    return mcq(r, `Nghiệm của phương trình log₃(x ${a >= 0 ? '+ ' + a : '− ' + (-a)}) = ${b} là`, `x = ${x}`,
      [`x = ${3 * b - a}`, `x = ${3 ** b + a}`, `x = ${b ** 3 - a}`, `x = ${x + 1}`],
      `Điều kiện x > ${-a}. Phương trình ⇔ x ${a >= 0 ? '+ ' + a : '− ' + (-a)} = 3^${b} = ${3 ** b} ⇒ x = ${x}.`);
  });
  add('mu1', 'Phương trình mũ', r => {
    const base = r.pick([2, 3, 5]), k = 2 * r.int(0, 4) + 1;
    return mcq(r, `Nghiệm của phương trình ${base}^(2x − 1) = ${base}^${k} là`, `x = ${(k + 1) / 2}`,
      [`x = ${(k - 1) / 2}`, `x = ${k + 1}`, `x = ${k}`, `x = ${(k + 3) / 2}`],
      `2x − 1 = ${k} ⇒ x = ${(k + 1) / 2}.`);
  });
  add('bpt-mu', 'Bất phương trình mũ', r => {
    const k = r.int(1, 6);
    return mcq(r, `Tập nghiệm của bất phương trình (1/2)^x > 1/${2 ** k} là`, `(−∞; ${k})`,
      [`(${k}; +∞)`, `[${k}; +∞)`, `(−∞; ${-k})`, `(${-k}; +∞)`],
      `1/${2 ** k} = (1/2)^${k}; cơ số 1/2 < 1 nên đổi chiều: x < ${k}.`);
  });
  add('tp1', 'Tích phân', r => {
    const m = r.int(1, 4), c = r.int(-3, 5);
    return mcq(r, `Tích phân ∫₀^${m} (2x ${c >= 0 ? '+ ' + c : '− ' + (-c)}) dx bằng`, fmt(m * m + c * m),
      [fmt(2 * m + c), fmt(m * m + c), fmt(2 * m * m + c * m), fmt(m * m)],
      `= [x² ${c >= 0 ? '+ ' + c : '− ' + (-c)}x]₀^${m} = ${fmt(m * m + c * m)}.`);
  });
  add('dt', 'Ứng dụng tích phân', r => {
    const k = r.pick([2, 3, 4, 6]);
    return mcq(r, `Diện tích hình phẳng giới hạn bởi parabol y = x² và đường thẳng y = ${k}x bằng`, fmt(k ** 3 / 6),
      [fmt(k ** 3 / 3), fmt(k ** 2 / 2), fmt(k ** 3 / 2), fmt(k ** 3 / 6 + 1)],
      `Giao điểm x = 0, x = ${k}. S = ∫₀^${k} (${k}x − x²)dx = ${k}³/6 = ${fmt(k ** 3 / 6)}.`);
  });
  add('ng', 'Nguyên hàm', r => {
    const n = r.int(2, 4), a = (n + 1) * r.int(1, 3);
    const sup = ['', '', '²', '³', '⁴', '⁵'];
    return mcq(r, `Một nguyên hàm của hàm số f(x) = ${a}x${sup[n]} là`, `F(x) = ${a / (n + 1) === 1 ? '' : a / (n + 1)}x${sup[n + 1]}`,
      [`F(x) = ${a * n}x${sup[n - 1]}`, `F(x) = ${a}x${sup[n + 1]}`, `F(x) = ${a * (n + 1)}x${sup[n + 1]}`],
      `∫${a}x${sup[n]}dx = ${a}·x${sup[n + 1]}/${n + 1} + C.`);
  });
  add('csc', 'Cấp số cộng', r => {
    const u1 = r.int(-5, 8), d = r.nz(-3, 5), n = r.int(8, 20);
    const S = n * (2 * u1 + (n - 1) * d) / 2;
    return mcq(r, `Cấp số cộng (uₙ) có u₁ = ${u1}, công sai d = ${d}. Tổng ${n} số hạng đầu bằng`, fmt(S),
      [fmt(n * (2 * u1 + n * d) / 2), fmt(n * (u1 + (n - 1) * d)), fmt(u1 + (n - 1) * d), fmt(S + d)],
      `Sₙ = n[2u₁ + (n − 1)d]/2 = ${n}·(${2 * u1} + ${(n - 1) * d})/2 = ${fmt(S)}.`);
  });
  add('csn', 'Cấp số nhân', r => {
    const u1 = r.nz(-3, 4), q = r.pick([-2, 2, 3, -3]), n = r.int(4, 6);
    const un = u1 * q ** (n - 1);
    return mcq(r, `Cấp số nhân (uₙ) có u₁ = ${u1}, công bội q = ${q}. Số hạng u${['', '₁', '₂', '₃', '₄', '₅', '₆'][n]} bằng`, fmt(un),
      [fmt(u1 * q ** n), fmt(u1 + (n - 1) * q), fmt(-un), fmt(u1 * q * (n - 1))],
      `uₙ = u₁·qⁿ⁻¹ = ${u1}·(${q})^${n - 1} = ${fmt(un)}.`);
  });
  add('th', 'Tổ hợp', r => {
    const n = r.int(8, 15), k = r.int(2, 4);
    const ctx = r.pick([`chọn ${k} học sinh từ một nhóm ${n} học sinh để đi trực nhật`, `chọn ${k} quyển sách từ ${n} quyển sách khác nhau để tặng`, `chọn ${k} đội từ ${n} đội để vào vòng chung kết (không phân thứ tự)`]);
    return mcq(r, `Số cách ${ctx} là`, fmt(C(n, k)), [fmt(A(n, k)), fmt(C(n, k - 1)), fmt(n * k), fmt(C(n + 1, k))],
      `Không phân biệt thứ tự ⇒ C(${n},${k}) = ${C(n, k)}.`);
  });
  add('cs', 'Chỉnh hợp', r => {
    const n = r.int(6, 12), k = r.int(2, 3);
    return mcq(r, `Một câu lạc bộ có ${n} thành viên. Số cách bầu ${k === 2 ? 'một chủ nhiệm và một phó chủ nhiệm' : 'một chủ nhiệm, một phó chủ nhiệm và một thư kí'} là`, fmt(A(n, k)),
      [fmt(C(n, k)), fmt(n ** k), fmt(A(n, k) / 2), fmt(n * k)],
      `Có phân biệt chức vụ ⇒ A(${n},${k}) = ${A(n, k)}.`);
  });
  add('xs1', 'Xác suất', r => {
    const a = r.int(3, 7), b = r.int(3, 7);
    const p = C(a, 2) + C(b, 2), q = C(a + b, 2);
    return mcq(r, `Một hộp có ${a} bi đỏ và ${b} bi xanh. Lấy ngẫu nhiên 2 bi. Xác suất để 2 bi cùng màu là`, frac(p, q),
      [frac(a * b, q), frac(C(a, 2), q), frac(p, (a + b) ** 2), frac(q - p + 1, q)],
      `P = [C(${a},2) + C(${b},2)]/C(${a + b},2) = ${p}/${q} = ${frac(p, q)}.`);
  });
  add('xs2', 'Xác suất', r => {
    const p = r.int(5, 9) / 10, q = r.int(4, 8) / 10;
    const ans = 1 - (1 - p) * (1 - q);
    return mcq(r, `Hai xạ thủ bắn độc lập vào một bia, xác suất bắn trúng lần lượt là ${fmt(p)} và ${fmt(q)}. Xác suất để bia bị trúng ít nhất một viên là`, fmt(ans),
      [fmt(p * q), fmt(p + q - 2 * p * q), fmt((1 - p) * (1 - q)), fmt(Math.min(.99, p + q - .1))],
      `P = 1 − (1 − ${fmt(p)})(1 − ${fmt(q)}) = ${fmt(ans)}.`);
  });
  add('xs3', 'Xác suất có điều kiện', r => {
    const total = 100, A_ = r.int(40, 60), AB = r.int(10, A_ - 10);
    return mcq(r, `Trong một lớp học 100 học sinh, có ${A_} em thích Toán, trong số đó có ${AB} em thích cả Toán và Lý. Chọn ngẫu nhiên một em thích Toán, xác suất em đó cũng thích Lý là`, frac(AB, A_),
      [frac(AB, total), frac(A_, total), frac(AB, total - A_), frac(A_ - AB, A_)],
      `P(L | T) = P(T ∩ L)/P(T) = ${AB}/${A_} = ${frac(AB, A_)}.`);
  });
  const triples = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [2, 1, 2, 3], [6, 2, 3, 7]];
  add('oxyz1', 'Hình học Oxyz', r => {
    const [dx, dy, dz, L] = r.pick(triples); const x = r.int(-3, 3), y = r.int(-3, 3), z = r.int(-3, 3);
    const s = r.sign(), t = r.sign(), u = r.sign();
    const B = [x + s * dx, y + t * dy, z + u * dz];
    return mcq(r, `Trong không gian Oxyz, cho A(${x}; ${y}; ${z}) và B(${B.join('; ')}). Độ dài đoạn AB bằng`, fmt(L),
      [fmt(L * L), fmt(dx + dy + dz), `√${L * L - 1}`, fmt(L + 1)],
      `AB = √(${dx}² + ${dy}² + ${dz}²) = √${L * L} = ${L}.`);
  });
  add('oxyz2', 'Mặt cầu', r => {
    const a = r.int(-4, 4), b = r.int(-4, 4), c = r.int(-4, 4), R = r.int(2, 5);
    const t = (v, n) => (v === 0 ? n + '²' : `(${n} ${v > 0 ? '−' : '+'} ${Math.abs(v)})²`);
    return mcq(r, `Trong không gian Oxyz, mặt cầu (S): ${t(a, 'x')} + ${t(b, 'y')} + ${t(c, 'z')} = ${R * R} có tâm I và bán kính R là`, `I(${a}; ${b}; ${c}), R = ${R}`,
      [`I(${-a}; ${-b}; ${-c}), R = ${R}`, `I(${a}; ${b}; ${c}), R = ${R * R}`, `I(${-a}; ${-b}; ${-c}), R = ${R * R}`],
      `Phương trình (x − a)² + (y − b)² + (z − c)² = R² có tâm I(a; b; c), bán kính R.`);
  });
  add('oxyz3', 'Khoảng cách', r => {
    const n = r.pick([[1, 2, 2], [2, 1, 2], [2, 2, 1], [1, -2, 2], [2, -1, -2]]);
    const M = [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)], d = r.int(-6, 6);
    const v = n[0] * M[0] + n[1] * M[1] + n[2] * M[2] + d;
    const pl = poly([n[0], 0]).replace('x', 'x') + (n[1] < 0 ? ' − ' : ' + ') + (Math.abs(n[1]) === 1 ? '' : Math.abs(n[1])) + 'y' + (n[2] < 0 ? ' − ' : ' + ') + (Math.abs(n[2]) === 1 ? '' : Math.abs(n[2])) + 'z' + (d ? (d < 0 ? ' − ' : ' + ') + Math.abs(d) : '');
    return mcq(r, `Khoảng cách từ điểm M(${M.join('; ')}) đến mặt phẳng (P): ${pl} = 0 bằng`, frac(Math.abs(v), 3),
      [fmt(Math.abs(v)), frac(Math.abs(v), 9), frac(Math.abs(v - d), 3), frac(Math.abs(v) + 3, 3)],
      `d = |${v}|/√(${n[0]}² + ${n[1]}² + ${n[2]}²) = ${Math.abs(v)}/3.`);
  });
  add('vtc', 'Thể tích khối chóp', r => {
    const a = r.int(2, 6), h = 3 * r.int(1, 4);
    return mcq(r, `Khối chóp tứ giác đều có cạnh đáy bằng ${a} cm và chiều cao ${h} cm. Thể tích khối chóp là`, `${a * a * h / 3} cm³`,
      [`${a * a * h} cm³`, `${a * a * h / 2} cm³`, `${a * h / 3} cm³`, `${(a * a * h / 3) * 2} cm³`],
      `V = (1/3)·S_đáy·h = (1/3)·${a * a}·${h} = ${a * a * h / 3} cm³.`);
  });
  add('vlt', 'Thể tích khối lăng trụ', r => {
    const p = r.int(2, 8), q = r.int(2, 8), h = r.int(2, 9);
    return mcq(r, `Khối lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông ${p} cm và ${q} cm, chiều cao lăng trụ ${h} cm. Thể tích khối lăng trụ là`, `${fmt(p * q * h / 2)} cm³`,
      [`${p * q * h} cm³`, `${fmt(p * q * h / 6)} cm³`, `${fmt((p + q) * h / 2)} cm³`],
      `V = S_đáy·h = (${p}·${q}/2)·${h} = ${fmt(p * q * h / 2)} cm³.`);
  });
  add('tru', 'Khối tròn xoay', r => {
    const R = r.int(2, 6), h = r.int(3, 10), cone = r() < .5;
    const k = cone ? R * R * h / 3 : R * R * h;
    return mcq(r, `Một khối ${cone ? 'nón' : 'trụ'} có bán kính đáy ${R} và chiều cao ${h}. Thể tích của khối ${cone ? 'nón' : 'trụ'} bằng`, `${fmt(k)}π`,
      [`${fmt(cone ? R * R * h : R * R * h / 3)}π`, `${fmt(2 * R * h)}π`, `${fmt(R * h)}π`, `${fmt(k * 2)}π`],
      cone ? `V = (1/3)πR²h = ${fmt(k)}π.` : `V = πR²h = ${fmt(k)}π.`);
  });
  add('lg', 'Lượng giác', r => {
    const [p, q, h] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const askTan = r() < .5;
    return mcq(r, `Cho cos α = ${p}/${h} với 0 < α < π/2. Giá trị của ${askTan ? 'tan α' : 'sin α'} là`, askTan ? frac(q, p) : frac(q, h),
      askTan ? [frac(p, q), frac(q, h), frac(-q, p)] : [frac(-q, h), frac(p, q), frac(q, p)],
      `sin α = √(1 − cos²α) = ${q}/${h} (do sin α > 0)${askTan ? `; tan α = sin α/cos α = ${q}/${p}` : ''}.`);
  });
  add('sp', 'Số phức', r => {
    const [p, q, h] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10]]);
    const a = p * r.sign(), b = q * r.sign();
    return mcq(r, `Môđun của số phức z = ${a} ${b < 0 ? '−' : '+'} ${Math.abs(b)}i bằng`, fmt(h),
      [fmt(h * h), fmt(Math.abs(a) + Math.abs(b)), fmt(Math.abs(a + b)), `√${h + 1}`],
      `|z| = √(${a}² + ${b}²) = ${h}.`);
  });
  add('tk', 'Thống kê', r => {
    let data; do { data = Array.from({ length: 6 }, () => r.int(4, 10)); } while (data.reduce((s, x) => s + x, 0) % 6 !== 0);
    const mean = data.reduce((s, x) => s + x, 0) / 6;
    const srt = data.slice().sort((a, b) => a - b), med = (srt[2] + srt[3]) / 2;
    return mcq(r, `Điểm kiểm tra của 6 học sinh là: ${data.join('; ')}. Số trung bình cộng của mẫu số liệu là`, fmt(mean),
      [fmt(med === mean ? mean + .5 : med), fmt(mean + 1), fmt((srt[0] + srt[5]) / 2 === mean ? mean - 1 : (srt[0] + srt[5]) / 2), fmt(mean - .5)],
      `x̄ = (${data.join(' + ')})/6 = ${fmt(mean)}.`);
  });
  add('lai', 'Bài toán lãi suất', r => {
    const P = r.pick([100, 200, 300, 500]), rr = r.pick([5, 6, 7, 8]), n = r.int(2, 4);
    const v = P * (1 + rr / 100) ** n;
    return mcq(r, `Bác An gửi ${P} triệu đồng vào ngân hàng với lãi suất ${rr}%/năm theo hình thức lãi kép, không rút tiền. Sau ${n} năm, số tiền bác nhận được (làm tròn đến hàng phần trăm triệu) là`, `${fmt(Math.round(v * 100) / 100)} triệu`,
      [`${fmt(P * (1 + rr * n / 100))} triệu`, `${fmt(Math.round(P * (1 + rr / 100) ** (n + 1) * 100) / 100)} triệu`, `${fmt(Math.round(P * (1 + rr / 100) ** (n - 1) * 100) / 100)} triệu`],
      `T = ${P}·(1 + ${rr}%)^${n} ≈ ${fmt(v)} triệu đồng.`);
  });
  add('viet', 'Định lí Vi-ét', r => {
    const s = r.nz(-6, 6), p = r.int(-8, Math.floor(s * s / 4));
    return mcq(r, `Gọi x₁, x₂ là hai nghiệm của phương trình x² ${s > 0 ? '− ' + s : '+ ' + (-s)}x ${p >= 0 ? '+ ' + p : '− ' + (-p)} = 0. Giá trị x₁² + x₂² bằng`, fmt(s * s - 2 * p),
      [fmt(s * s + 2 * p), fmt(s * s - p), fmt(s - 2 * p), fmt(p * p - 2 * s)],
      `x₁ + x₂ = ${s}, x₁x₂ = ${p} ⇒ x₁² + x₂² = ${s}² − 2·(${p}) = ${fmt(s * s - 2 * p)}.`);
  });
  add('bpt2', 'Bất phương trình bậc hai', r => {
    const a = r.int(-5, 2), b = a + r.int(3, 8);
    const f = v => (v < 0 ? `x + ${-v}` : v === 0 ? 'x' : `x − ${v}`);
    return mcq(r, `Số nghiệm nguyên của bất phương trình (${f(a)})(${f(b)}) < 0 là`, fmt(b - a - 1),
      [fmt(b - a + 1), fmt(b - a), fmt(b - a - 2)],
      `Bất phương trình ⇔ ${a} < x < ${b}, có ${b - a - 1} số nguyên.`);
  });
  add('kc2', 'Hình học Oxy', r => {
    const c = r.int(-10, 10), x = r.int(-4, 4), y = r.int(-4, 4);
    const v = 3 * x + 4 * y + c;
    return mcq(r, `Trong mặt phẳng Oxy, khoảng cách từ điểm M(${x}; ${y}) đến đường thẳng Δ: 3x + 4y ${c >= 0 ? '+ ' + c : '− ' + (-c)} = 0 bằng`, frac(Math.abs(v), 5),
      [fmt(Math.abs(v)), frac(Math.abs(v), 25), frac(Math.abs(v), 7), frac(Math.abs(v) + 5, 5)],
      `d = |3·${x} + 4·${y} ${c >= 0 ? '+ ' + c : '− ' + (-c)}|/√(3² + 4²) = ${Math.abs(v)}/5.`);
  });
  add('vec', 'Vectơ', r => {
    const a = [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4)], b = [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4)];
    const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    return mcq(r, `Trong không gian Oxyz, cho u⃗ = (${a.join('; ')}) và v⃗ = (${b.join('; ')}). Tích vô hướng u⃗·v⃗ bằng`, fmt(dot),
      [fmt(a[0] * b[0] - a[1] * b[1] + a[2] * b[2]), fmt(a[0] + b[0] + a[1] + b[1] + a[2] + b[2]), fmt(-dot === dot ? dot + 2 : -dot), fmt(dot + 1)],
      `u⃗·v⃗ = ${a[0]}·${b[0]} + ${a[1]}·${b[1]} + ${a[2]}·${b[2]} = ${dot}.`);
  });
  add('gh', 'Giới hạn', r => {
    const a = r.nz(-6, 6), b = r.int(1, 4), c = r.int(-5, 5), d = r.int(-5, 5);
    return mcq(r, `Giới hạn lim (x→+∞) (${poly([a, c, 1])})/(${poly([b, 0, d])}) bằng`, frac(a, b),
      [frac(b, a), '+∞', '0', frac(c, b)],
      `Chia tử và mẫu cho x², giới hạn bằng tỉ số hệ số bậc cao nhất: ${a}/${b}.`);
  });
  add('cd', 'Bài toán chuyển động', r => {
    const a = r.pick([2, 4, 6]), b = r.int(2, 10), T = r.int(2, 6);
    const s = a * T * T / 2 + b * T;
    return mcq(r, `Một vật chuyển động với vận tốc v(t) = ${a}t + ${b} (m/s), t tính bằng giây. Quãng đường vật đi được trong ${T} giây đầu là`, `${fmt(s)} m`,
      [`${fmt(a * T + b)} m`, `${fmt(a * T * T + b * T)} m`, `${fmt(a * T * T / 2)} m`, `${fmt(s + b)} m`],
      `s = ∫₀^${T} (${a}t + ${b})dt = ${a / 2}·${T}² + ${b}·${T} = ${fmt(s)} m.`);
  });
  add('hs-nb', 'Đồ thị – tương giao', r => {
    const m = r.int(-6, 6);
    // y = x^3 - 3x có CĐ 2 tại -1, CT -2 tại 1; số giao điểm với y = m
    const k = m > 2 || m < -2 ? 1 : (m === 2 || m === -2 ? 2 : 3);
    return mcq(r, `Số giao điểm của đồ thị hàm số y = x³ − 3x với đường thẳng y = ${m} là`, String(k),
      ['0', '1', '2', '3'].filter(x => x !== String(k)),
      `Hàm có cực đại y = 2 (tại x = −1), cực tiểu y = −2 (tại x = 1). Với m = ${m}: ${k} giao điểm.`);
  });
})(window.DG);
