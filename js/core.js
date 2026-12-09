/* ĐGNL HCM – Lõi: số ngẫu nhiên, tạo câu hỏi, lắp đề theo cấu trúc 120 câu
   Tác giả: Lương Khánh Tường – ĐT/Zalo: 0916780807 */
(function (G) {
  'use strict';
  const DG = G.DG = G.DG || {};
  DG.SECS = [
    { id: 'vi', name: 'Tiếng Việt', part: 1, partName: 'Sử dụng ngôn ngữ', n: 30, from: 1 },
    { id: 'en', name: 'Tiếng Anh', part: 1, partName: 'Sử dụng ngôn ngữ', n: 30, from: 31 },
    { id: 'math', name: 'Toán học', part: 2, partName: 'Toán học', n: 30, from: 61 },
    { id: 'logic', name: 'Logic, phân tích số liệu', part: 3, partName: 'Tư duy khoa học', n: 12, from: 91 },
    { id: 'sci', name: 'Suy luận khoa học', part: 3, partName: 'Tư duy khoa học', n: 18, from: 103 }
  ];
  DG.SEC = Object.fromEntries(DG.SECS.map(s => [s.id, s]));
  // Kế hoạch mỗi phần: số nhóm đọc hiểu (mỗi nhóm k câu) + câu đơn
  DG.PLAN = {
    vi: { fixedGroups: 3, groupSize: 4, singles: 18 },
    en: { fixedGroups: 2, groupSize: 5, singles: 20 },
    math: { singles: 30 },
    logic: { fixedGroups: 1, groupSize: 4, genGroups: 1, singles: 4 },
    sci: { genGroups: 3 }
  };
  DG.gens = { vi: [], en: [], math: [], logic: [], sci: [] };      // câu đơn tự sinh
  DG.groupGens = { vi: [], en: [], math: [], logic: [], sci: [] }; // nhóm tự sinh
  DG.fixed = { vi: [], en: [], math: [], logic: [], sci: [] };     // câu đơn cố định
  DG.fixedGroups = { vi: [], en: [], math: [], logic: [], sci: [] };
  DG.custom = []; // câu hỏi của giáo viên

  function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function RNG(seed) {
    let a = typeof seed === 'number' ? seed >>> 0 : hashStr(String(seed));
    const f = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    f.int = (x, y) => x + Math.floor(f() * (y - x + 1));
    f.pick = arr => arr[Math.floor(f() * arr.length)];
    f.shuffle = arr => { const b = arr.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
    f.sample = (arr, k) => f.shuffle(arr).slice(0, k);
    f.nz = (x, y) => { let v; do v = f.int(x, y); while (v === 0); return v; };
    f.sign = () => (f() < .5 ? -1 : 1);
    return f;
  }
  DG.RNG = RNG; DG.hashStr = hashStr;

  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  DG.gcd = gcd;
  DG.fmt = x => {
    if (typeof x === 'string') return x;
    if (!isFinite(x)) return String(x);
    const v = Math.round(x * 100) / 100;
    return (Object.is(v, -0) ? 0 : v).toString().replace('.', ',').replace('-', '−');
  };
  DG.frac = (p, q) => {
    if (q < 0) { p = -p; q = -q; }
    const g = gcd(p, q); p /= g; q /= g;
    return q === 1 ? DG.fmt(p) : (p < 0 ? '−' : '') + Math.abs(p) + '/' + q;
  };
  DG.C = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
  DG.A = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r *= (n - i); return r; };
  DG.sgn = (v, first) => (v < 0 ? (first ? '−' : ' − ') + Math.abs(v) : (first ? '' : ' + ') + v);
  // viết đa thức đẹp: poly([a,b,c,d],'x') = a x^3 + b x^2 + c x + d
  DG.poly = (cs, v = 'x') => {
    const n = cs.length - 1; let s = ''; const sup = ['', '', '²', '³', '⁴', '⁵'];
    cs.forEach((c, i) => {
      if (!c) return; const p = n - i; const abs = Math.abs(c);
      const coef = (abs === 1 && p > 0) ? '' : String(abs);
      const term = coef + (p > 0 ? v + sup[p] : '');
      s += s ? (c < 0 ? ' − ' : ' + ') + term : (c < 0 ? '−' : '') + term;
    });
    return s || '0';
  };

  /** Tạo câu trắc nghiệm 4 lựa chọn. wrongs: các phương án nhiễu (lọc trùng). */
  DG.mcq = function (r, q, correct, wrongs, exp, o = {}) {
    const c = String(correct); const seen = new Set([c]); const w = [];
    for (const x of wrongs) { const s = String(x); if (!seen.has(s) && s !== '') { seen.add(s); w.push(s); } if (w.length === 3) break; }
    let k = 1; const mNum = c.match(/[−\-]?\d+(?:,\d+)?/);
    const deltas = [1, -1, 2, -2, 3, 5, -3, 10, 4, -4];
    while (w.length < 3) {
      let s;
      if (mNum && k <= deltas.length) {
        const v = Number(mNum[0].replace(',', '.').replace('−', '-'));
        const step = Number.isInteger(v) ? 1 : 0.5;
        s = c.slice(0, mNum.index) + DG.fmt(v + deltas[k - 1] * step) + c.slice(mNum.index + mNum[0].length);
      } else if (/^[A-Z]$/.test(c) && k <= 6) s = String.fromCharCode(65 + ((c.charCodeAt(0) - 65 + [2, -2, 3, -3, 4, 5][k - 1] + 26) % 26));
      else s = c + ' (' + k + ')';
      if (!seen.has(s)) { seen.add(s); w.push(s); }
      k++;
    }
    let opts = [c, ...w];
    if (!o.keepOrder) opts = r.shuffle(opts);
    const item = { q, opts, ans: opts.indexOf(c), exp: exp || '' };
    for (const key in o) if (key !== 'keepOrder') item[key] = o[key];
    return item;
  };

  /* ----- Mẫu câu hỏi thay số của giáo viên -----
     vars: "a=1..9; b=-5..5; c=[2,3,5]"; biểu thức trong {} được tính. */
  const MATHPRE = 'const {sqrt,abs,pow,round,floor,ceil,PI,log,log2,log10,exp,sin,cos,tan,min,max}=Math;';
  function evalExpr(expr, env) {
    const names = Object.keys(env);
    const fn = new Function(...names, 'C', 'A', 'frac', 'fmt', MATHPRE + 'return (' + expr + ');');
    return fn(...names.map(n => env[n]), DG.C, DG.A, DG.frac, DG.fmt);
  }
  DG.parseVars = function (spec, r) {
    const env = {};
    String(spec || '').split(/[;\n]/).map(s => s.trim()).filter(Boolean).forEach(part => {
      const m = part.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/); if (!m) return;
      const name = m[1], rhs = m[2].trim();
      let mm;
      if ((mm = rhs.match(/^(-?\d+)\s*\.\.\s*(-?\d+)(\s*!0)?$/))) env[name] = mm[3] ? r.nz(+mm[1], +mm[2]) : r.int(+mm[1], +mm[2]);
      else if ((mm = rhs.match(/^\[(.*)\]$/))) env[name] = r.pick(mm[1].split(',').map(x => x.trim()).map(x => (isNaN(+x) ? x : +x)));
      else env[name] = evalExpr(rhs, env);
    });
    return env;
  };
  DG.fillText = function (txt, env) {
    return String(txt || '').replace(/\{([^{}]+)\}/g, (m, e) => { try { const v = evalExpr(e, env); return typeof v === 'number' ? DG.fmt(v) : String(v); } catch (er) { return m; } })
      .replace(/\+\s*−\s*/g, '− ').replace(/−\s*−\s*/g, '+ ');
  };
  DG.runCustom = function (it, r) {
    if (it.kind === 'template') {
      let env, tries = 0, item;
      do {
        env = DG.parseVars(it.vars, r);
        const val = x => { const v = evalExpr(x, env); return typeof v === 'number' ? DG.fmt(v) : String(v); };
        const correct = val(it.ansExpr);
        const wrongs = String(it.wrongExprs || '').split(/[;\n]/).map(s => s.trim()).filter(Boolean).map(e => { try { return val(e); } catch (er) { return ''; } });
        item = DG.mcq(r, DG.fillText(it.q, env), correct, wrongs, DG.fillText(it.exp, env), { topic: it.topic || 'Câu của giáo viên' });
        tries++;
      } while (tries < 8 && new Set(item.opts).size < 4);
      return item;
    }
    const opts = it.opts.slice(); const correct = opts[it.ans];
    const sh = r.shuffle(opts);
    return { q: it.q, opts: sh, ans: sh.indexOf(correct), exp: it.exp || '', topic: it.topic || 'Câu của giáo viên' };
  };

  /* ----- Lắp đề ----- */
  // Kế hoạch đề: danh sách mục {sec, kind:'single'|'group', src:{t,id}}
  DG.makePlan = function (seed, opt = {}) {
    const r = RNG('plan:' + seed); const plan = [];
    const onlyCustom = !!opt.onlyCustom;
    for (const S of DG.SECS) {
      const P = DG.PLAN[S.id];
      const groups = [];
      if (P.fixedGroups) {
        const fg = r.shuffle(DG.fixedGroups[S.id]).slice(0, P.fixedGroups);
        fg.forEach(g => groups.push({ t: 'fg', id: g.id }));
      }
      if (P.genGroups) {
        let gg = r.shuffle(DG.groupGens[S.id]);
        while (gg.length < P.genGroups) gg = gg.concat(r.shuffle(DG.groupGens[S.id]));
        gg.slice(0, P.genGroups).forEach(g => groups.push({ t: 'gg', id: g.id }));
      }
      // câu đơn
      let singles = [];
      if (P.singles) {
        const cand = [];
        const custom = DG.custom.filter(c => c.sec === S.id && c.active !== false);
        custom.forEach(c => cand.push({ t: 'cu', id: c.id, w: 2 }));
        if (!onlyCustom || cand.length < P.singles) {
          const rep = S.id === 'vi' ? 2 : 1;
          DG.gens[S.id].forEach(g => { for (let i = 0; i < (g.rep || rep); i++) cand.push({ t: 'gen', id: g.id, w: 1 }); });
          DG.fixed[S.id].forEach(f => cand.push({ t: 'fx', id: f.id, w: 1 }));
        }
        // ưu tiên câu của GV (trọng số) rồi trộn
        let pool = r.shuffle(cand).sort((a, b) => (b.w - a.w) * (onlyCustom ? 1 : 0));
        if (!onlyCustom) pool = r.shuffle(cand);
        let i = 0; const gensOnly = cand.filter(c => c.t === 'gen');
        while (singles.length < P.singles) {
          if (i < pool.length) singles.push(pool[i++]);
          else if (gensOnly.length) singles.push(r.pick(gensOnly));
          else break;
        }
        // xếp câu đơn theo chủ đề cho gọn (giữ ổn định)
        singles = singles.map(({ t, id }) => ({ t, id }));
      }
      // Thứ tự trong phần: câu đơn trước, nhóm đọc hiểu/thí nghiệm sau
      singles.forEach(src => plan.push({ sec: S.id, kind: 'single', src }));
      groups.forEach(src => plan.push({ sec: S.id, kind: 'group', src }));
    }
    return plan;
  };

  const findBy = (arr, id) => arr.find(x => x.id === id);
  DG.materialize = function (plan, seed) {
    const items = []; const passages = {}; const seenQ = new Set(); let gc = 0;
    plan.forEach((p, pi) => {
      const S = DG.SEC[p.sec]; const P = DG.PLAN[p.sec];
      if (p.kind === 'single') {
        let it = null;
        for (let tr = 0; tr < 8; tr++) {
          const r = RNG(seed + ':' + pi + ':' + tr);
          if (p.src.t === 'gen') { const g = findBy(DG.gens[p.sec], p.src.id); it = g && g.f(r); if (it && !it.topic) it.topic = g.topic; }
          else if (p.src.t === 'fx') { const f = findBy(DG.fixed[p.sec], p.src.id); if (f) { const sh = r.shuffle(f.opts); it = { q: f.q, opts: sh, ans: sh.indexOf(f.opts[f.ans]), exp: f.exp || '', topic: f.topic }; } }
          else if (p.src.t === 'cu') { const c = findBy(DG.custom, p.src.id); if (c) it = DG.runCustom(c, r); }
          if (!it) break;
          if (!seenQ.has(it.q) || p.src.t !== 'gen') break;
        }
        if (!it) { const r = RNG(seed + ':fb:' + pi); const g = r.pick(DG.gens[p.sec]); it = g.f(r); it.topic = it.topic || g.topic; p.src = { t: 'gen', id: g.id }; }
        seenQ.add(it.q);
        items.push(Object.assign(it, { sec: p.sec, src: p.src }));
      } else {
        const r = RNG(seed + ':' + pi);
        let g;
        if (p.src.t === 'fg') { const fg = findBy(DG.fixedGroups[p.sec], p.src.id); g = { passage: fg.passage, title: fg.title, items: fg.items.slice(0, P.groupSize || fg.items.length).map(f => { const sh = r.shuffle(f.opts); return { q: f.q, opts: sh, ans: sh.indexOf(f.opts[f.ans]), exp: f.exp || '', topic: fg.topic }; }) }; }
        else { const gg = findBy(DG.groupGens[p.sec], p.src.id); g = gg.f(r); g.items.forEach(x => { x.topic = x.topic || gg.topic; }); }
        const gid = 'g' + (gc++);
        passages[gid] = { html: g.passage, title: g.title || '' };
        g.items.forEach(x => items.push(Object.assign(x, { sec: p.sec, gid, src: p.src })));
      }
    });
    items.forEach((it, i) => { it.no = i + 1; });
    return { items, passages };
  };
  DG.build = function (seed, meta = {}) {
    const plan = DG.makePlan(seed, meta);
    const m = DG.materialize(plan, seed);
    return Object.assign({ id: 'seed-' + seed, seed, plan, title: meta.title || 'Đề luyện tập', created: Date.now() }, m, meta.extra || {});
  };
  DG.variant = function (exam, newSeed, title) {
    const plan = JSON.parse(JSON.stringify(exam.plan));
    const m = DG.materialize(plan, newSeed);
    return Object.assign({ id: 'v-' + newSeed, seed: newSeed, plan, title: title || (exam.title + ' – đề tương đương'), created: Date.now(), baseTitle: exam.title }, m);
  };
  DG.officialExam = n => DG.build(1000 + n * 7919, { title: 'Đề số ' + String(n).padStart(2, '0') });

  /* ----- SHA-256 thuần JS (băm mật khẩu tài khoản) ----- */
  DG.sha256 = function (ascii) {
    const rr = (v, a) => (v >>> a) | (v << (32 - a));
    const str = unescape(encodeURIComponent(ascii));
    const K = [], H = []; let pc = 0;
    for (let c = 2; pc < 64; c++) { let p = true; for (let d = 2; d * d <= c; d++) if (c % d === 0) { p = false; break; } if (p) { if (pc < 8) H[pc] = (Math.pow(c, .5) * 4294967296) | 0; K[pc++] = (Math.pow(c, 1 / 3) * 4294967296) | 0; } }
    const words = []; const bl = str.length * 8; let s = str + '\x80';
    while (s.length % 64 - 56) s += '\x00';
    for (let i = 0; i < s.length; i++) words[i >> 2] |= s.charCodeAt(i) << ((3 - i) % 4) * 8;
    words[words.length] = (bl / 4294967296) | 0; words[words.length] = bl;
    for (let j = 0; j < words.length;) {
      const w = words.slice(j, j += 16); const old = H.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2]; const a = H[0], e = H[4];
        const t1 = H[7] + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & H[5]) ^ (~e & H[6])) + K[i] + (w[i] = i < 16 ? w[i] : (w[i - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0);
        const t2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & H[1]) ^ (a & H[2]) ^ (H[1] & H[2]));
        H.unshift((t1 + t2) | 0); H[4] = (H[4] + t1) | 0; H.length = 8;
      }
      for (let i = 0; i < 8; i++) H[i] = (H[i] + old[i]) | 0;
    }
    return H.map(h => ('00000000' + (h >>> 0).toString(16)).slice(-8)).join('');
  };
})(typeof window !== 'undefined' ? window : globalThis);
