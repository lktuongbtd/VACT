/* Ứng dụng Luyện thi ĐGNL HCM – giao diện, phòng thi, kết quả, giáo viên
   Lương Khánh Tường – ĐT/Zalo: 0916780807 */
{
  const DG = window.DG;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const COL = { vi: 'var(--vi)', en: 'var(--en)', math: 'var(--math)', logic: 'var(--logic)', sci: 'var(--sci)' };
  const SOFT = { vi: 'var(--vi-s)', en: 'var(--en-s)', math: 'var(--math-s)', logic: 'var(--logic-s)', sci: 'var(--sci-s)' };
  const DUR = { all: 150, vi: 30, en: 30, math: 45, logic: 15, sci: 25 };
  const L = 'ABCD';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safe = s => esc(s).replace(/&lt;(\/?)(b|i|u|sup|sub|br)\s*\/?&gt;/g, '<$1$2>').replace(/\n/g, '<br>');
  const pad = n => String(n).padStart(2, '0');
  const fmtDate = t => { const d = new Date(t); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const store = {
    get(k, d) { try { const v = localStorage.getItem('dgnl_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('dgnl_' + k, JSON.stringify(v)); return true; } catch (e) { toast('Không lưu được: bộ nhớ trình duyệt bị chặn hoặc đã đầy.'); return false; } },
    del(k) { try { localStorage.removeItem('dgnl_' + k); } catch (e) { } }
  };
  let memUser = null;
  const sess = {
    get() { try { const v = sessionStorage.getItem('dgnl_user'); return v ? JSON.parse(v) : memUser; } catch (e) { return memUser; } },
    set(u) { memUser = u; try { u ? sessionStorage.setItem('dgnl_user', JSON.stringify(u)) : sessionStorage.removeItem('dgnl_user'); } catch (e) { } }
  };
  function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); }
  function modal(html, btns = [{ t: 'Đóng' }]) {
    const root = $('#modalRoot'); const m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = `<div class="card" role="dialog" aria-modal="true">${html}<div class="acts">${btns.map((b, i) => `<button class="btn ${b.cls || ''}" data-i="${i}">${esc(b.t)}</button>`).join('')}</div></div>`;
    root.appendChild(m);
    const close = () => m.remove();
    m.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { const fn = btns[+b.dataset.i].fn; if (!fn || fn(m) !== false) close(); } else if (e.target === m) close(); });
    const f = m.querySelector('input,button.pri,button'); f && f.focus();
    return m;
  }
  function download(name, text, mime = 'text/plain') {
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: mime + ';charset=utf-8' })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); toast('Đã tạo tệp ' + name); }
    catch (e) { toast('Trình duyệt chặn tải tệp – hãy dùng nút Sao chép.'); }
  }

  /* ---------- Dữ liệu dùng chung + cục bộ ---------- */
  const SH = window.DG_SHARED || { accounts: [], custom: [], exams: [] };
  const hashPw = (u, p) => DG.sha256(String(u).toLowerCase() + '|' + p + '|dgnl-lkt');
  function mergeBy(sharedArr, localArr, delArr, key) {
    const m = new Map(); (sharedArr || []).forEach(x => m.set(x[key], x)); (localArr || []).forEach(x => m.set(x[key], x));
    (delArr || []).forEach(k => m.delete(k)); return [...m.values()];
  }
  function accounts() {
    let a = mergeBy(SH.accounts, store.get('accounts', []), store.get('acc_del', []), 'u');
    if (!a.some(x => x.role === 'admin')) a.unshift({ u: 'admin', name: 'Quản trị viên', role: 'admin', h: hashPw('admin', 'admin123') });
    return a;
  }
  function saveAccount(acc) { const loc = store.get('accounts', []).filter(x => x.u !== acc.u); loc.push(acc); store.set('accounts', loc); store.set('acc_del', store.get('acc_del', []).filter(u => u !== acc.u)); }
  function delAccount(u) { store.set('accounts', store.get('accounts', []).filter(x => x.u !== u)); const d = store.get('acc_del', []); if (!d.includes(u)) d.push(u); store.set('acc_del', d); }
  function loadCustom() { DG.custom = mergeBy(SH.custom, store.get('custom', []), store.get('cu_del', []), 'id'); }
  function saveCustom(it) { const loc = store.get('custom', []).filter(x => x.id !== it.id); loc.push(it); store.set('custom', loc); loadCustom(); }
  function delCustom(id) { store.set('custom', store.get('custom', []).filter(x => x.id !== id)); const d = store.get('cu_del', []); d.push(id); store.set('cu_del', d); loadCustom(); }
  const visibleExams = () => savedExams().filter(e => !String(e.id).startsWith('tmp'));
  const savedExams = () => mergeBy(SH.exams, store.get('exams', []), store.get('ex_del', []), 'id').sort((a, b) => b.created - a.created);
  function saveExam(ex) { const loc = store.get('exams', []).filter(x => x.id !== ex.id); loc.push(ex); return store.set('exams', loc); }
  function delExam(id) { store.set('exams', store.get('exams', []).filter(x => x.id !== id)); const d = store.get('ex_del', []); d.push(id); store.set('ex_del', d); }
  loadCustom();
  store.set('exams', store.get('exams', []).filter(e => !String(e.id).startsWith('tmp') || Date.now() - e.created < 7 * 864e5));

  /* ---------- Đề theo tham chiếu ---------- */
  const examCache = new Map();
  function getExam(ref) {
    const key = JSON.stringify(ref);
    if (examCache.has(key)) return examCache.get(key);
    let e = null;
    if (ref.k === 'off') e = DG.officialExam(ref.n);
    else if (ref.k === 'var') e = DG.variant(DG.officialExam(ref.n), ref.seed, `Đề số ${pad(ref.n)} – đề tương đương`);
    else if (ref.k === 'rand') e = DG.build(ref.seed, { title: 'Đề ngẫu nhiên #' + String(ref.seed).slice(-5) });
    else if (ref.k === 'saved') e = savedExams().find(x => x.id === ref.id) || null;
    if (e) examCache.set(key, e);
    return e;
  }
  const secLabel = s => (s === 'all' || !s ? '' : ' · ' + DG.SEC[s].name);

  /* ---------- Điều hướng ---------- */
  const NAV = ['home', 'ly-thuyet', 'luyen-de', 'lich-su', 'giao-vien'];
  function show(v) {
    $$('.view').forEach(x => x.classList.toggle('hide', x.id !== 'v-' + v));
    $$('nav.top a.nl').forEach(a => a.classList.toggle('on', a.dataset.v === v));
    $('nav.top').classList.toggle('hide', v === 'exam');
    window.scrollTo(0, 0);
  }
  function route() {
    const h = location.hash.slice(1);
    const v = NAV.includes(h) ? h : 'home';
    if (RUN && !$('#v-exam').classList.contains('hide')) stopTimer();
    show(v);
    ({ 'home': renderHome, 'ly-thuyet': renderTheory, 'luyen-de': renderExams, 'lich-su': renderHistory, 'giao-vien': renderTeacher })[v]();
  }
  window.addEventListener('hashchange', route);

  /* ---------- Trang chủ ---------- */
  let skyStarted = false, demoT = null;
  function renderHome() {
    $('#homeExams').innerHTML = examCards(true);
    $$('[data-count]').forEach(el => {
      const to = +el.dataset.count; const t0 = performance.now();
      const step = t => { const p = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(to * (1 - (1 - p) ** 3)).toLocaleString('vi-VN'); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
    if (!skyStarted) { skyStarted = true; startSky(); }
    if (!demoT) {
      let left = 150 * 60, k = 0;
      demoT = setInterval(() => {
        left = left > 0 ? left - 1 : 150 * 60; $('#demoTimer').textContent = `${pad(Math.floor(left / 60))}:${pad(left % 60)}`;
        if (++k % 5 === 0) {
          const r = DG.RNG(Date.now()); const g = r.pick(DG.gens.math); const it = g.f(r);
          $('#demoQ').innerHTML = it.q; $('#demoOps').innerHTML = it.opts.map((o, i) => `<div class="op${i === it.ans ? ' on' : ''}"><i>${L[i]}</i>${esc(o)}</div>`).join('');
        }
      }, 1000);
    }
  }
  function startSky() {
    const c = $('#sky'); const ctx = c.getContext('2d');
    const SYM = ['∫', 'π', '√', 'Σ', 'x²', 'Aa', '∞', 'Δ', 'log', '%', 'H₂O', '?', 'ABC', 'sin', '≈', '∈', 'DNA', 'f(x)'];
    const cols = ['--vi', '--en', '--math', '--logic', '--sci'].map(v => getComputedStyle(document.documentElement).getPropertyValue(v).trim() || '#8fc9ee');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W, H, P = [];
    const resize = () => { const d = devicePixelRatio || 1; W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    const ro = new ResizeObserver(resize); ro.observe(c); resize();
    for (let i = 0; i < 34; i++) P.push({ x: Math.random() * W, y: Math.random() * H, s: 14 + Math.random() * 26, v: .15 + Math.random() * .45, r: Math.random() * 6.28, vr: (Math.random() - .5) * .01, t: SYM[i % SYM.length], c: cols[i % 5], card: i % 4 === 0 });
    const ink = () => getComputedStyle(document.documentElement).getPropertyValue('--line').trim() || '#1f2a5c';
    const draw = () => {
      ctx.clearRect(0, 0, W, H); const line = ink();
      for (const p of P) {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = W < 700 ? .28 : .42;
        if (p.card) { ctx.fillStyle = p.c; ctx.strokeStyle = line; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-p.s, -p.s * .7, p.s * 2, p.s * 1.4, 6) : ctx.rect(-p.s, -p.s * .7, p.s * 2, p.s * 1.4); ctx.fill(); ctx.stroke(); }
        ctx.fillStyle = p.card ? line : p.c; ctx.font = `800 ${p.card ? p.s * .6 : p.s}px "Be Vietnam Pro",sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(p.t, 0, 0);
        ctx.restore();
        if (!reduce) { p.y -= p.v; p.r += p.vr; if (p.y < -40) { p.y = H + 40; p.x = Math.random() * W; } }
      }
      if (!reduce && !$('#v-home').classList.contains('hide')) requestAnimationFrame(draw); else if (!reduce) setTimeout(() => requestAnimationFrame(draw), 600);
    };
    draw();
  }

  /* ---------- Thẻ đề ---------- */
  function bestFor(refKey) { const h = store.get('history', []).filter(x => x.refKey === refKey && x.sec === 'all'); return h.length ? Math.max(...h.map(x => x.score)) : null; }
  const BAR = `<div class="bar">${DG.SECS.map(s => `<i style="width:${s.n / 1.2}%;background:${COL[s.id]}"></i>`).join('')}</div>`;
  function examCards(compact) {
    let h = '';
    for (let n = 1; n <= 20; n++) {
      const b = bestFor(JSON.stringify({ k: 'off', n }));
      h += `<div class="ecard"><div class="num">${pad(n)}</div><b>Đề số ${pad(n)}</b>${BAR}<div class="meta">120 câu · 150 phút${b != null ? ` · <b style="color:var(--ok)">cao nhất ${b}</b>` : ''}</div>
      <div class="acts"><button class="btn sm pri" data-start='{"k":"off","n":${n}}'>Làm đề</button>${compact ? '' : `<button class="btn sm" data-var="${n}">Đề tương đương</button><button class="btn sm ghost" data-secpick="${n}">Theo phần</button>`}</div></div>`;
    }
    return h;
  }
  function renderExams() {
    $('#examGrid').innerHTML = examCards(false);
    const sx = visibleExams();
    $('#teacherExamGrid').innerHTML = sx.length ? sx.map(e => `<div class="ecard"><b>${esc(e.title)}</b>${BAR}<div class="meta">${e.items.length} câu · ${esc(e.by || 'Giáo viên')} · ${fmtDate(e.created)}</div><div class="acts"><button class="btn sm pri" data-start='${esc(JSON.stringify({ k: 'saved', id: e.id }))}'>Làm đề</button></div></div>`).join('')
      : '<p class="muted">Chưa có đề nào. Giáo viên đăng nhập để tạo và lưu đề.</p>';
    const run = store.get('run', null);
    $('#resumeBox').innerHTML = run ? `<div class="card" style="margin-top:18px;background:var(--sci-s)"><b>Bạn đang làm dở:</b> ${esc(run.title)} – đã trả lời ${Object.keys(run.sel || {}).length} câu. <div class="acts" style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap"><button class="btn sm pri" id="btnResume">Tiếp tục làm bài</button><button class="btn sm danger" id="btnDropRun">Huỷ bài này</button></div></div>` : '';
  }
  document.addEventListener('click', e => {
    const s = e.target.closest('[data-start]'); if (s) { startExam(JSON.parse(s.dataset.start), s.dataset.sec || 'all'); return; }
    const v = e.target.closest('[data-var]'); if (v) { startExam({ k: 'var', n: +v.dataset.var, seed: Date.now() % 1e9 }, 'all'); return; }
    const sp = e.target.closest('[data-secpick]'); if (sp) { pickSec(+sp.dataset.secpick); return; }
    const sub = e.target.closest('.sub[data-sec]'); if (sub) { startExam({ k: 'rand', seed: Date.now() % 1e9 }, sub.dataset.sec); return; }
    if (e.target.id === 'btnRandomHome') startExam({ k: 'rand', seed: Date.now() % 1e9 }, 'all');
    if (e.target.id === 'btnRandom') startExam({ k: 'rand', seed: Date.now() % 1e9 }, $('#rdSec').value);
    if (e.target.id === 'btnResume') resumeExam();
    if (e.target.id === 'btnDropRun') { store.del('run'); renderExams(); }
  });
  function pickSec(n) {
    modal(`<h3>Đề số ${pad(n)} – luyện theo phần</h3><p class="muted">Chọn phần muốn luyện, thời gian tính theo tỉ lệ đề thật.</p>${DG.SECS.map(s => `<button class="sub" style="background:${COL[s.id]};margin:8px 0" data-pick="${s.id}"><span>${s.name}<small>${s.n} câu · ${DUR[s.id]} phút</small></span><b>${s.n}</b></button>`).join('')}`, [{ t: 'Đóng' }]);
    $$('[data-pick]').forEach(b => b.addEventListener('click', () => { $('#modalRoot').innerHTML = ''; startExam({ k: 'off', n }, b.dataset.pick); }));
  }

  /* ---------- Phòng thi ---------- */
  let RUN = null, TIMER = null;
  function startExam(ref, sec = 'all', restore) {
    if (!restore && store.get('run', null)) {
      const old = store.get('run');
      modal(`<h3>Bạn đang có bài làm dở</h3><p>${esc(old.title)}. Bắt đầu đề mới sẽ huỷ bài đó.</p>`, [{ t: 'Tiếp tục bài cũ', fn: () => resumeExam() }, { t: 'Làm đề mới', cls: 'pri', fn: () => { store.del('run'); startExam(ref, sec); } }]);
      return;
    }
    const exam = getExam(ref); if (!exam) { toast('Không tìm thấy đề.'); return; }
    const idx = exam.items.map((_, i) => i).filter(i => sec === 'all' || exam.items[i].sec === sec);
    const now = Date.now();
    RUN = restore ? Object.assign({ exam, idx }, restore) : { ref, sec, exam, idx, sel: {}, flag: {}, cur: 0, startAt: now, endAt: now + (sec === 'all' ? DUR.all : DUR[sec]) * 60000, title: exam.title + secLabel(sec) };
    persist(); show('exam'); $('#xTitle').textContent = RUN.title;
    renderTabs(); renderQ(); renderPal(); startTimer();
  }
  function resumeExam() { const r = store.get('run', null); if (!r) return; startExam(r.ref, r.sec, r); }
  function persist() { if (RUN) store.set('run', { ref: RUN.ref, sec: RUN.sec, sel: RUN.sel, flag: RUN.flag, cur: RUN.cur, startAt: RUN.startAt, endAt: RUN.endAt, title: RUN.title }); }
  function startTimer() {
    stopTimer(); const tick = () => {
      const left = Math.max(0, Math.round((RUN.endAt - Date.now()) / 1000));
      const el = $('#xClock'); el.textContent = `${pad(Math.floor(left / 60))}:${pad(left % 60)}`; el.classList.toggle('warn', left < 300);
      if (left <= 0) { stopTimer(); toast('Hết giờ! Hệ thống tự nộp bài.'); finish(); }
    }; tick(); TIMER = setInterval(tick, 1000);
  }
  function stopTimer() { if (TIMER) clearInterval(TIMER); TIMER = null; }
  function renderTabs() {
    const secs = [...new Set(RUN.idx.map(i => RUN.exam.items[i].sec))]; const curSec = RUN.exam.items[RUN.idx[RUN.cur]].sec;
    $('#xTabs').innerHTML = secs.map(s => `<button style="background:${COL[s]}" class="${s === curSec ? 'on' : ''}" data-tab="${s}">${DG.SEC[s].name}</button>`).join('');
  }
  const isCustom = it => it.src && it.src.t === 'cu';
  function renderQ() {
    const it = RUN.exam.items[RUN.idx[RUN.cur]]; const H = isCustom(it) ? safe : (x => x); const O = isCustom(it) ? safe : esc;
    const p = it.gid ? RUN.exam.passages[it.gid] : null;
    let range = '';
    if (p) { const g = RUN.exam.items.filter(x => x.gid === it.gid); range = `Dùng cho câu ${g[0].no} – ${g[g.length - 1].no}`; }
    const sel = RUN.sel[RUN.idx[RUN.cur]];
    $('#xQ').innerHTML = `<div class="qwrap ${p ? 'split' : ''}">${p ? `<div class="passage"><h4>${esc(p.title)} <span class="muted" style="font-weight:500">· ${range}</span></h4>${p.html}</div>` : ''}
    <div class="qcard"><div class="qhead"><span class="qno">Câu ${it.no}</span><span class="chip" style="background:${COL[it.sec]}">${DG.SEC[it.sec].name} · ${esc(it.topic || '')}</span></div>
    <div class="qtext">${H(it.q)}</div>
    ${it.opts.map((o, i) => `<button class="opt${sel === i ? ' sel' : ''}" data-opt="${i}"><span class="L">${L[i]}</span><span>${O(o)}</span></button>`).join('')}
    <div class="qnav"><button class="btn sm" data-go="-1" ${RUN.cur === 0 ? 'disabled' : ''}>← Câu trước</button>
    <button class="btn sm ghost" data-flag>${RUN.flag[RUN.idx[RUN.cur]] ? '★ Bỏ đánh dấu' : '☆ Đánh dấu xem lại'}</button>
    <button class="btn sm pri" data-go="1" ${RUN.cur === RUN.idx.length - 1 ? 'disabled' : ''}>Câu sau →</button></div>
    <p class="hint" style="margin-top:12px">Phím tắt: A/B/C/D hoặc 1–4 chọn đáp án · ← → chuyển câu · F đánh dấu</p></div></div>`;
  }
  function renderPal() {
    const groups = {}; RUN.idx.forEach((i, pos) => { const s = RUN.exam.items[i].sec; (groups[s] = groups[s] || []).push([i, pos]); });
    const answered = Object.keys(RUN.sel).length;
    $('#xPal').innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center"><b>Đã làm ${answered}/${RUN.idx.length}</b><button class="btn sm ghost palBtn" id="palClose">Đóng</button></div>` +
      Object.entries(groups).map(([s, arr]) => `<h4><i style="background:${COL[s]}"></i>${DG.SEC[s].name}</h4><div class="pgrid">${arr.map(([i, pos]) => `<button class="pc${RUN.sel[i] != null ? ' ans' : ''}${RUN.flag[i] ? ' flag' : ''}${pos === RUN.cur ? ' cur' : ''}" data-pos="${pos}">${RUN.exam.items[i].no}</button>`).join('')}</div>`).join('') +
      `<div class="legend"><span>■ đã làm</span><span style="color:var(--acc)">● đánh dấu</span><span>□ chưa làm</span></div>`;
  }
  function go(pos) { RUN.cur = Math.max(0, Math.min(RUN.idx.length - 1, pos)); persist(); renderTabs(); renderQ(); renderPal(); $('#xPal').classList.remove('open'); window.scrollTo({ top: 0 }); }
  $('#v-exam').addEventListener('click', e => {
    if (!RUN) return;
    const o = e.target.closest('[data-opt]'); if (o) { const i = RUN.idx[RUN.cur]; const v = +o.dataset.opt; if (RUN.sel[i] === v) delete RUN.sel[i]; else RUN.sel[i] = v; persist(); renderQ(); renderPal(); return; }
    const g = e.target.closest('[data-go]'); if (g) { go(RUN.cur + +g.dataset.go); return; }
    if (e.target.closest('[data-flag]')) { const i = RUN.idx[RUN.cur]; RUN.flag[i] ? delete RUN.flag[i] : (RUN.flag[i] = 1); persist(); renderQ(); renderPal(); return; }
    const pc = e.target.closest('[data-pos]'); if (pc) { go(+pc.dataset.pos); return; }
    const t = e.target.closest('[data-tab]'); if (t) { const pos = RUN.idx.findIndex(i => RUN.exam.items[i].sec === t.dataset.tab); go(pos); return; }
    if (e.target.id === 'xExit') { persist(); stopTimer(); RUN = null; toast('Đã lưu bài làm – có thể tiếp tục trong phòng luyện đề.'); location.hash = 'luyen-de'; route(); return; }
    if (e.target.id === 'palToggle') $('#xPal').classList.add('open');
    if (e.target.id === 'palClose') $('#xPal').classList.remove('open');
    if (e.target.id === 'xSubmit') {
      const blank = RUN.idx.length - Object.keys(RUN.sel).length, fl = Object.keys(RUN.flag).length;
      modal(`<h3>Nộp bài?</h3><p>${blank ? `Bạn còn <b>${blank}</b> câu chưa trả lời` : 'Bạn đã trả lời tất cả các câu'}${fl ? ` và <b>${fl}</b> câu đang đánh dấu` : ''}.</p><p class="muted">Bài thi không trừ điểm câu sai – nên chọn đáp án cho mọi câu.</p>`, [{ t: 'Làm tiếp' }, { t: 'Nộp bài', cls: 'pri', fn: () => finish() }]);
    }
  });
  document.addEventListener('keydown', e => {
    if (!RUN || $('#v-exam').classList.contains('hide') || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || $('#modalRoot').children.length) return;
    const k = e.key.toLowerCase(); const map = { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3 };
    if (k in map) { RUN.sel[RUN.idx[RUN.cur]] = map[k]; persist(); renderQ(); renderPal(); }
    else if (e.key === 'ArrowRight') go(RUN.cur + 1); else if (e.key === 'ArrowLeft') go(RUN.cur - 1);
    else if (k === 'f') { const i = RUN.idx[RUN.cur]; RUN.flag[i] ? delete RUN.flag[i] : (RUN.flag[i] = 1); persist(); renderQ(); renderPal(); }
  });
  function finish() {
    stopTimer(); const ex = RUN.exam; const per = {}; let ok = 0;
    RUN.idx.forEach(i => { const it = ex.items[i]; per[it.sec] = per[it.sec] || [0, 0]; per[it.sec][1]++; if (RUN.sel[i] === it.ans) { per[it.sec][0]++; ok++; } });
    const total = RUN.idx.length;
    const rec = { id: 'h' + Date.now(), title: RUN.title, date: Date.now(), ref: RUN.ref, refKey: JSON.stringify(RUN.ref), sec: RUN.sec, used: Math.round((Math.min(Date.now(), RUN.endAt) - RUN.startAt) / 1000), total, ok, per, sel: RUN.sel, score: Math.round(ok / total * (RUN.sec === 'all' ? 1200 : total * 10)) };
    const h = store.get('history', []); h.unshift(rec); store.set('history', h.slice(0, 60));
    store.del('run'); RUN = null; $('#xPal').classList.remove('open');
    showResult(rec);
  }

  /* ---------- Kết quả ---------- */
  let RV = { rec: null, f: 'all' };
  function showResult(rec) { RV = { rec, f: 'wrong' }; show('result'); renderResult(); }
  function renderResult() {
    const rec = RV.rec; const ex = getExam(rec.ref);
    const pct = rec.ok / rec.total; const C = 2 * Math.PI * 80;
    const max = rec.sec === 'all' ? 1200 : rec.total * 10;
    const mins = Math.floor(rec.used / 60);
    let h = `<button class="btn sm ghost" onclick="location.hash='luyen-de';">← Về phòng luyện đề</button>
    <div class="card" style="margin-top:16px;background:${rec.sec === 'all' ? 'var(--vi-s)' : SOFT[rec.sec]}"><div class="rtop">
    <div class="ring"><svg viewBox="0 0 190 190"><circle cx="95" cy="95" r="80" fill="none" stroke="var(--bg)" stroke-width="18"/><circle cx="95" cy="95" r="80" fill="none" stroke="var(--ink)" stroke-width="18" stroke-linecap="${pct > 0 ? 'round' : 'butt'}" stroke-dasharray="${C * pct} ${C}"/></svg><div class="v"><div><b>${rec.score}</b><br><span>/ ${max} điểm${rec.sec === 'all' ? ' quy đổi' : ''}</span></div></div></div>
    <div><h2 style="font-size:clamp(24px,3vw,34px)">${esc(rec.title)}</h2><p style="margin:0 0 10px">Đúng <b>${rec.ok}/${rec.total}</b> câu (${Math.round(pct * 100)}%) · thời gian ${mins} phút ${rec.used % 60} giây · ${fmtDate(rec.date)}</p>
    ${DG.SECS.filter(s => rec.per[s.id]).map(s => { const [a, n] = rec.per[s.id]; return `<div class="srow"><span>${s.name}</span><span class="tr"><i style="width:${a / n * 100}%;background:${COL[s.id]}"></i></span><span class="n">${a}/${n}</span></div>`; }).join('')}
    <p class="hint">${advice(rec)}</p></div></div></div>`;
    if (!ex) { $('#rBody').innerHTML = h + '<p class="muted">Đề gốc không còn trong máy nên không xem lại được chi tiết.</p>'; return; }
    const idx = ex.items.map((_, i) => i).filter(i => rec.sec === 'all' || ex.items[i].sec === rec.sec);
    const cnt = { all: idx.length, wrong: 0, right: 0, blank: 0 };
    idx.forEach(i => { const s = rec.sel[i]; if (s == null) cnt.blank++; else if (s === ex.items[i].ans) cnt.right++; else cnt.wrong++; });
    h += `<h3 style="margin-top:26px;font-size:22px">Xem lại bài làm & lời giải</h3><div class="filters">${[['wrong', 'Câu sai'], ['blank', 'Bỏ trống'], ['right', 'Câu đúng'], ['all', 'Tất cả']].map(([k, t]) => `<button class="btn sm ${RV.f === k ? 'pri' : ''}" data-rf="${k}">${t} (${cnt[k]})</button>`).join('')}</div>`;
    const show = idx.filter(i => { const s = rec.sel[i], a = ex.items[i].ans; return RV.f === 'all' || (RV.f === 'blank' && s == null) || (RV.f === 'right' && s === a) || (RV.f === 'wrong' && s != null && s !== a); });
    h += show.map(i => {
      const it = ex.items[i]; const s = rec.sel[i]; const H = isCustom(it) ? safe : (x => x); const O = isCustom(it) ? safe : esc;
      const p = it.gid ? ex.passages[it.gid] : null;
      return `<div class="rv" style="border-left:6px solid ${COL[it.sec]}"><div class="qhead"><b>Câu ${it.no}</b><span class="chip">${esc(it.topic || DG.SEC[it.sec].name)}</span><span class="chip" style="background:${s == null ? 'var(--bg2)' : s === it.ans ? 'var(--ok)' : 'var(--bad)'};color:${s == null ? 'inherit' : '#fff'}">${s == null ? 'Bỏ trống' : s === it.ans ? 'Đúng' : 'Sai'}</span></div>
      ${p ? `<details><summary class="muted" style="cursor:pointer">Xem đoạn dữ liệu: ${esc(p.title)}</summary><div class="passage" style="margin-top:8px">${p.html}</div></details>` : ''}
      <div class="qtext">${H(it.q)}</div>${it.opts.map((o, j) => `<div class="opt ${j === it.ans ? 'right' : j === s ? 'wrong' : ''}" style="cursor:default"><span class="L">${L[j]}</span><span>${O(o)}</span></div>`).join('')}
      ${it.exp ? `<div class="exp"><b>Lời giải:</b> ${H(it.exp)}</div>` : ''}</div>`;
    }).join('') || '<p class="muted">Không có câu nào trong mục này.</p>';
    $('#rBody').innerHTML = h;
  }
  function advice(rec) {
    const arr = DG.SECS.filter(s => rec.per[s.id]).map(s => [s, rec.per[s.id][0] / rec.per[s.id][1]]).sort((a, b) => a[1] - b[1]);
    if (!arr.length) return '';
    const w = arr[0]; return w[1] >= .8 ? 'Phong độ rất tốt! Hãy thử đề ngẫu nhiên để giữ nhịp.' : `Phần cần ưu tiên ôn: <b>${w[0].name}</b> (${Math.round(w[1] * 100)}%). Xem lại lý thuyết phần này rồi luyện riêng.`;
  }
  $('#v-result').addEventListener('click', e => { const f = e.target.closest('[data-rf]'); if (f) { RV.f = f.dataset.rf; renderResult(); } });

  /* ---------- Lịch sử ---------- */
  function renderHistory() {
    const h = store.get('history', []);
    if (!h.length) { $('#hBody').innerHTML = '<div class="card"><p>Chưa có bài làm nào. <a href="#luyen-de">Vào phòng luyện đề</a> để bắt đầu.</p></div>'; return; }
    const full = h.filter(x => x.sec === 'all'); const agg = {};
    h.forEach(x => Object.entries(x.per).forEach(([s, [a, n]]) => { agg[s] = agg[s] || [0, 0]; agg[s][0] += a; agg[s][1] += n; }));
    $('#hBody').innerHTML = `<div class="g2" style="margin-top:12px"><div class="card"><h3 style="font-size:18px">Tổng quan</h3><p>Đã làm <b>${h.length}</b> bài · đề đầy đủ: <b>${full.length}</b>${full.length ? ` · điểm cao nhất <b>${Math.max(...full.map(x => x.score))}</b> · trung bình <b>${Math.round(full.reduce((s, x) => s + x.score, 0) / full.length)}</b>` : ''}</p>
    ${DG.SECS.filter(s => agg[s.id]).map(s => `<div class="srow"><span>${s.name}</span><span class="tr"><i style="width:${agg[s.id][0] / agg[s.id][1] * 100}%;background:${COL[s.id]}"></i></span><span class="n">${Math.round(agg[s.id][0] / agg[s.id][1] * 100)}%</span></div>`).join('')}</div>
    <div class="card"><h3 style="font-size:18px">Điểm các đề đầy đủ gần nhất</h3>${full.length ? `<div style="display:flex;align-items:flex-end;gap:6px;height:160px;margin-top:10px">${full.slice(0, 12).reverse().map(x => `<div title="${esc(x.title)}: ${x.score}" style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%"><small style="font-size:11px">${x.score}</small><div style="width:100%;height:${x.score / 12}%;background:var(--math);border:2px solid var(--line);border-radius:6px 6px 0 0"></div></div>`).join('')}</div>` : '<p class="muted">Làm một đề đầy đủ 120 câu để xem biểu đồ.</p>'}</div></div>
    <div class="scroll" style="margin-top:20px"><table class="dt stack" style="width:100%"><thead><tr><th>Thời gian</th><th>Đề</th><th>Đúng</th><th>Điểm</th><th></th></tr></thead><tbody>
    ${h.map(x => `<tr><td>${fmtDate(x.date)}</td><td style="text-align:left">${esc(x.title)}</td><td>${x.ok}/${x.total}</td><td><b>${x.score}</b></td><td><button class="btn sm" data-hv="${x.id}">Xem lại</button> <button class="btn sm ghost" data-hd="${x.id}">Xoá</button></td></tr>`).join('')}</tbody></table></div>`;
  }
  $('#v-lich-su').addEventListener('click', e => {
    const v = e.target.closest('[data-hv]'); if (v) { const r = store.get('history', []).find(x => x.id === v.dataset.hv); r && showResult(r); }
    const d = e.target.closest('[data-hd]'); if (d) { store.set('history', store.get('history', []).filter(x => x.id !== d.dataset.hd)); renderHistory(); }
  });

  /* ---------- Lý thuyết ---------- */
  let thCur = 'tong-quan';
  function renderTheory() {
    const T = window.DG_THEORY || [];
    $('#thSide').innerHTML = T.map(t => `<button class="${t.id === thCur ? 'on' : ''}" data-th="${t.id}">${t.title}</button>`).join('');
    const t = T.find(x => x.id === thCur) || T[0];
    const bg = t.sec === 'all' ? 'var(--vi-s)' : SOFT[t.sec], hc = t.sec === 'all' ? 'var(--vi)' : COL[t.sec];
    $('#thBody').style.background = bg;
    $('#thBody').innerHTML = `<h2>${t.title}</h2><div class="thc">${t.html.replace(/<h3>/g, `<h3 style="background:${hc}">`)}</div>${t.sec !== 'all' ? `<p style="margin-top:22px"><button class="btn pri sub-go" data-sec="${t.sec}">Luyện phần này ngay</button></p>` : `<p style="margin-top:22px"><a class="btn pri" href="#luyen-de">Vào phòng luyện đề</a></p>`}`;
  }
  $('#v-ly-thuyet').addEventListener('click', e => {
    const b = e.target.closest('[data-th]'); if (b) { thCur = b.dataset.th; renderTheory(); }
    const g = e.target.closest('.sub-go'); if (g) startExam({ k: 'rand', seed: Date.now() % 1e9 }, g.dataset.sec);
  });

  /* ---------- Giáo viên ---------- */
  let tTab = 'bank', editId = null, draft = null;
  const me = () => { const u = sess.get(); return u ? accounts().find(a => a.u === u.u) || null : null; };
  function renderTeacher() {
    const u = me();
    if (!u) {
      $('#tBody').innerHTML = `<div class="login card"><h2 style="font-size:28px">Đăng nhập giáo viên</h2><p class="muted">Tài khoản do quản trị viên cấp.</p>
      <form id="loginF"><label for="lu">Tên đăng nhập</label><input id="lu" autocomplete="username" required><label for="lp">Mật khẩu</label><input id="lp" type="password" autocomplete="current-password" required>
      <p><button class="btn pri" style="width:100%;margin-top:14px">Đăng nhập</button></p></form>
      <p class="hint">Lần đầu sử dụng: tài khoản quản trị <code>admin</code> / mật khẩu <code>admin123</code> – hãy đổi mật khẩu ngay sau khi đăng nhập.</p></div>`;
      $('#loginF').addEventListener('submit', e => {
        e.preventDefault(); const un = $('#lu').value.trim().toLowerCase(), pw = $('#lp').value;
        const a = accounts().find(x => x.u === un);
        if (a && a.h === hashPw(un, pw)) { sess.set({ u: a.u }); toast('Xin chào ' + a.name); renderTeacher(); } else toast('Sai tên đăng nhập hoặc mật khẩu.');
      });
      return;
    }
    const isAdmin = u.role === 'admin';
    const weak = u.h === hashPw(u.u, 'admin123');
    const tabs = [['bank', 'Ngân hàng câu hỏi'], ['make', 'Tạo đề'], ['saved', 'Đề đã lưu'], ['sync', 'Đồng bộ lên web'], ['acc', isAdmin ? 'Tài khoản' : 'Đổi mật khẩu']];
    $('#tBody').innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><div><h2 class="sec">Khu vực giáo viên</h2><span class="muted">${esc(u.name)} · ${isAdmin ? 'Quản trị viên' : 'Giáo viên'}</span></div><button class="btn sm" id="logout">Đăng xuất</button></div>
    ${weak ? `<div class="card" style="margin-top:12px;background:var(--logic-s)"><b>Bạn đang dùng mật khẩu mặc định.</b> Vào thẻ “${isAdmin ? 'Tài khoản' : 'Đổi mật khẩu'}” để đổi ngay.</div>` : ''}
    <div class="tabs">${tabs.map(([k, t]) => `<button class="${tTab === k ? 'on' : ''}" data-tt="${k}">${t}</button>`).join('')}</div><div id="tPane"></div>`;
    ({ bank: paneBank, make: paneMake, saved: paneSaved, sync: paneSync, acc: paneAcc })[tTab](u);
  }
  $('#v-giao-vien').addEventListener('click', e => {
    const t = e.target.closest('[data-tt]'); if (t) { tTab = t.dataset.tt; renderTeacher(); }
    if (e.target.id === 'logout') { sess.set(null); renderTeacher(); }
  });

  // --- Ngân hàng câu hỏi ---
  const EXAMPLE = { sec: 'math', topic: 'Đạo hàm', kind: 'template', q: 'Cho hàm số y = {a}x² + {b}x + 1. Giá trị y′({c}) bằng', vars: 'a=1..9; b=-5..5!0; c=1..3', ansExpr: '2*a*c + b', wrongExprs: 'a*c + b; 2*a*c; 2*a + b; a*c*c + b*c + 1', exp: 'y′ = {2*a}x + {b} ⇒ y′({c}) = {2*a*c+b}.' };
  function paneBank(u) {
    const it = draft || (editId ? DG.custom.find(x => x.id === editId) : null) || { sec: 'math', kind: 'fixed', topic: '', q: '', opts: ['', '', '', ''], ans: 0, exp: '', vars: '', ansExpr: '', wrongExprs: '' };
    const filt = store.get('bankFilter', 'all');
    const list = DG.custom.filter(x => filt === 'all' || x.sec === filt);
    $('#tPane').innerHTML = `<div class="g2"><form class="card" id="qF"><h3 style="font-size:19px">${editId ? 'Sửa câu hỏi' : 'Thêm câu hỏi vào ngân hàng'}</h3>
      <div class="g4"><div><label for="fSec">Phần thi</label><select id="fSec">${DG.SECS.map(s => `<option value="${s.id}" ${it.sec === s.id ? 'selected' : ''}>${s.name}</option>`).join('')}</select></div>
      <div><label for="fTopic">Chủ đề / dạng</label><input id="fTopic" value="${esc(it.topic)}" placeholder="VD: Logarit"></div></div>
      <label>Loại câu hỏi</label><div style="display:flex;gap:16px;flex-wrap:wrap"><label style="font-weight:500"><input type="radio" name="fk" value="fixed" ${it.kind !== 'template' ? 'checked' : ''} style="width:auto;min-height:0"> Câu cố định</label><label style="font-weight:500"><input type="radio" name="fk" value="template" ${it.kind === 'template' ? 'checked' : ''} style="width:auto;min-height:0"> Câu mẫu thay số</label></div>
      <label for="fQ">Nội dung câu hỏi ${it.kind === 'template' ? '(biến/biểu thức đặt trong { })' : ''}</label><textarea id="fQ">${esc(it.q)}</textarea>
      <div id="fFixed" class="${it.kind === 'template' ? 'hide' : ''}"><div class="g4">${[0, 1, 2, 3].map(i => `<div><label for="fO${i}">Phương án ${L[i]}</label><input id="fO${i}" value="${esc((it.opts || [])[i] || '')}"></div>`).join('')}</div>
        <label for="fAns">Đáp án đúng</label><select id="fAns">${[0, 1, 2, 3].map(i => `<option value="${i}" ${it.ans === i ? 'selected' : ''}>${L[i]}</option>`).join('')}</select></div>
      <div id="fTpl" class="${it.kind === 'template' ? '' : 'hide'}"><label for="fVars">Biến ngẫu nhiên</label><input id="fVars" value="${esc(it.vars)}" placeholder="a=1..9; b=-5..5!0; c=[2,3,5]">
        <p class="hint">a=1..9: số nguyên từ 1 đến 9 · b=-5..5!0: khác 0 · c=[2,3,5]: chọn trong danh sách · d=a*b: tính từ biến trước.</p>
        <label for="fAE">Biểu thức đáp án đúng</label><input id="fAE" value="${esc(it.ansExpr)}" placeholder="2*a*c + b">
        <label for="fWE">Biểu thức các phương án nhiễu (mỗi dòng hoặc cách nhau dấu ;)</label><textarea id="fWE" style="min-height:70px">${esc(it.wrongExprs)}</textarea>
        <p class="hint">Dùng được: sqrt, abs, pow, round, PI, log, C(n,k), A(n,k), frac(p,q).</p></div>
      <label for="fExp">Lời giải</label><textarea id="fExp" style="min-height:70px">${esc(it.exp)}</textarea>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn pri" type="submit">${editId ? 'Cập nhật' : 'Lưu câu hỏi'}</button><button class="btn" type="button" id="fPrev">Xem thử</button><button class="btn ghost" type="button" id="fEx">Nạp ví dụ thay số</button><button class="btn ghost" type="button" id="fNew">Làm mới</button></div>
      <div id="fPreview"></div></form>
      <div><div style="display:flex;justify-content:space-between;align-items:end;gap:10px;flex-wrap:wrap"><h3 style="font-size:19px;margin:0">Câu hỏi của giáo viên (${DG.custom.length})</h3>
      <select id="bFilt" style="width:auto"><option value="all">Tất cả phần</option>${DG.SECS.map(s => `<option value="${s.id}" ${filt === s.id ? 'selected' : ''}>${s.name}</option>`).join('')}</select></div>
      <p class="hint">Câu đang bật sẽ được trộn vào đề ngẫu nhiên, đề tương đương và đề rút từ ngân hàng.</p>
      <div class="list">${list.map(x => `<div class="it" style="border-left:6px solid ${COL[x.sec]}"><div class="row"><span class="chip" style="background:${COL[x.sec]}">${DG.SEC[x.sec].name}</span><span class="chip">${x.kind === 'template' ? 'Thay số' : 'Cố định'}</span><b>${esc(x.topic || '')}</b>${x.active === false ? '<span class="chip">Đang tắt</span>' : ''}</div>
        <div>${safe(String(x.q).slice(0, 160))}</div><div class="hint">${esc(x.by || '')} · ${fmtDate(x.created || Date.now())}</div>
        ${(x.by === u.u || u.role === 'admin') ? `<div class="row"><button class="btn sm" data-qe="${x.id}">Sửa</button><button class="btn sm ghost" data-qa="${x.id}">${x.active === false ? 'Bật' : 'Tắt'}</button><button class="btn sm danger" data-qd="${x.id}">Xoá</button></div>` : ''}</div>`).join('') || '<p class="muted">Chưa có câu hỏi.</p>'}</div></div></div>`;
    const readForm = () => {
      const kind = $('input[name=fk]:checked').value;
      const o = { id: editId || ('cu' + Date.now().toString(36)), sec: $('#fSec').value, topic: $('#fTopic').value.trim(), kind, q: $('#fQ').value.trim(), exp: $('#fExp').value.trim(), by: (editId && DG.custom.find(x => x.id === editId)?.by) || u.u, created: Date.now(), active: true };
      if (kind === 'fixed') { o.opts = [0, 1, 2, 3].map(i => $('#fO' + i).value.trim()); o.ans = +$('#fAns').value; }
      else { o.vars = $('#fVars').value.trim(); o.ansExpr = $('#fAE').value.trim(); o.wrongExprs = $('#fWE').value.trim(); }
      return o;
    };
    const validate = o => {
      if (!o.q) return 'Chưa nhập nội dung câu hỏi.';
      if (o.kind === 'fixed') { if (o.opts.some(x => !x)) return 'Cần đủ 4 phương án.'; if (new Set(o.opts).size < 4) return 'Các phương án phải khác nhau.'; }
      else { if (!o.ansExpr) return 'Chưa có biểu thức đáp án.'; try { const t = DG.runCustom(o, DG.RNG(1)); if (/NaN|undefined|Infinity/.test(t.opts.join('|') + t.q)) return 'Biểu thức cho kết quả không hợp lệ (NaN). Kiểm tra lại biến.'; } catch (er) { return 'Lỗi biểu thức: ' + er.message; } }
      return '';
    };
    $$('input[name=fk]').forEach(r => r.addEventListener('change', () => { draft = readForm(); paneBank(u); }));
    $('#fPrev').addEventListener('click', () => {
      const o = readForm(); const err = validate(o); if (err) { toast(err); return; }
      const sam = [1, 2, 3].map(k => DG.runCustom(o, DG.RNG(Date.now() + k)));
      $('#fPreview').innerHTML = `<h4 style="margin:16px 0 6px">Xem thử ${o.kind === 'template' ? '3 phiên bản thay số' : ''}</h4>` + sam.slice(0, o.kind === 'template' ? 3 : 1).map(s => `<div class="rv"><div class="qtext">${safe(s.q)}</div>${s.opts.map((x, j) => `<div class="opt ${j === s.ans ? 'right' : ''}" style="cursor:default"><span class="L">${L[j]}</span><span>${safe(x)}</span></div>`).join('')}${s.exp ? `<div class="exp">${safe(s.exp)}</div>` : ''}</div>`).join('');
    });
    $('#fEx').addEventListener('click', () => { draft = Object.assign({}, EXAMPLE); editId = null; paneBank(u); });
    $('#fNew').addEventListener('click', () => { draft = null; editId = null; paneBank(u); });
    $('#qF').addEventListener('submit', e => { e.preventDefault(); const o = readForm(); const err = validate(o); if (err) { toast(err); return; } saveCustom(o); draft = null; editId = null; toast('Đã lưu câu hỏi vào ngân hàng.'); paneBank(u); });
    $('#bFilt').addEventListener('change', e => { store.set('bankFilter', e.target.value); draft = readForm(); paneBank(u); });
    $('#tPane').querySelector('.list').addEventListener('click', e => {
      const ed = e.target.closest('[data-qe]'); if (ed) { editId = ed.dataset.qe; draft = null; paneBank(u); window.scrollTo(0, 0); }
      const ac = e.target.closest('[data-qa]'); if (ac) { const x = DG.custom.find(c => c.id === ac.dataset.qa); saveCustom(Object.assign({}, x, { active: x.active === false })); paneBank(u); }
      const dl = e.target.closest('[data-qd]'); if (dl) modal('<h3>Xoá câu hỏi này?</h3><p>Không thể hoàn tác.</p>', [{ t: 'Huỷ' }, { t: 'Xoá', cls: 'danger', fn: () => { delCustom(dl.dataset.qd); paneBank(u); } }]);
    });
  }

  // --- Tạo đề ---
  let preview = null;
  function paneMake(u) {
    const sx = visibleExams();
    $('#tPane').innerHTML = `<div class="g2"><div class="card" style="background:var(--en-s)"><h3 style="font-size:19px">Tạo đề tương đương (thay số)</h3><p class="muted" style="margin-top:0">Giữ nguyên cấu trúc và dạng câu của đề gốc; các câu tự sinh và câu mẫu thay số được thay số liệu mới.</p>
      <label for="mSrc">Đề gốc</label><select id="mSrc">${Array.from({ length: 20 }, (_, i) => `<option value="off:${i + 1}">Đề số ${pad(i + 1)}</option>`).join('')}${sx.map(e => `<option value="saved:${esc(e.id)}">${esc(e.title)}</option>`).join('')}</select>
      <label for="mName1">Tên đề mới</label><input id="mName1" placeholder="VD: Đề luyện tuần 5 – lớp 12A1"><p><button class="btn pri" id="mVar" style="margin-top:12px">Sinh đề tương đương</button></p></div>
      <div class="card" style="background:var(--math-s)"><h3 style="font-size:19px">Rút đề ngẫu nhiên từ ngân hàng</h3><p class="muted" style="margin-top:0">Rút đúng cấu trúc 30 – 30 – 30 – 12 – 18 câu từ ngân hàng hệ thống và câu hỏi giáo viên.</p>
      <label for="mName2">Tên đề mới</label><input id="mName2" placeholder="VD: Đề thi thử lần 1">
      <label style="font-weight:500;display:flex;gap:8px;align-items:center"><input type="checkbox" id="mOnly" style="width:auto;min-height:0"> Ưu tiên câu hỏi của giáo viên (dùng hết câu GV trước)</label>
      <p><button class="btn pri" id="mRand" style="margin-top:12px">Rút đề</button></p></div></div><div id="mPrev"></div>`;
    $('#mVar').addEventListener('click', () => {
      const [k, id] = $('#mSrc').value.split(/:(.+)/); const base = k === 'off' ? DG.officialExam(+id) : sx.find(e => e.id === id);
      if (!base) return; const seed = Date.now() % 1e9;
      preview = DG.variant(base, seed, $('#mName1').value.trim() || base.title + ' – tương đương'); renderPreview(u);
    });
    $('#mRand').addEventListener('click', () => { const seed = Date.now() % 1e9; preview = DG.build(seed, { title: $('#mName2').value.trim() || 'Đề rút từ ngân hàng ' + fmtDate(Date.now()), onlyCustom: $('#mOnly').checked }); renderPreview(u); });
    if (preview) renderPreview(u);
  }
  function renderPreview(u) {
    const e = preview; const c = {}; e.items.forEach(x => { c[x.sec] = (c[x.sec] || 0) + 1; });
    const nCu = e.items.filter(isCustom).length;
    $('#mPrev').innerHTML = `<div class="card" style="margin-top:20px"><h3 style="font-size:20px">${esc(e.title)}</h3><p>${DG.SECS.map(s => `<span class="chip" style="background:${COL[s.id]}">${s.name}: ${c[s.id] || 0}</span>`).join(' ')} · gồm ${nCu} câu của giáo viên</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn pri" id="pSave">Lưu đề vào web</button><button class="btn" id="pTry">Thi thử ngay</button><button class="btn" id="pPrint">Tải bản in (kèm đáp án)</button><button class="btn ghost" id="pDrop">Bỏ</button></div>
    <details style="margin-top:14px"><summary style="cursor:pointer;font-weight:700">Xem nhanh 120 câu</summary><ol style="font-size:14px">${e.items.map(x => `<li><span class="chip" style="background:${COL[x.sec]}">${esc(x.topic || '')}</span> ${isCustom(x) ? safe(x.q) : x.q} <b>→ ${L[x.ans]}</b></li>`).join('')}</ol></details></div>`;
    $('#pSave').addEventListener('click', () => { const ex = Object.assign({}, e, { id: 'ex' + Date.now().toString(36), by: u.name, created: Date.now() }); if (saveExam(ex)) { toast('Đã lưu đề. Học sinh thấy đề trong mục Luyện đề.'); preview = null; tTab = 'saved'; renderTeacher(); } });
    $('#pTry').addEventListener('click', () => { const ex = Object.assign({}, e, { id: 'tmp' + Date.now(), by: u.name, created: Date.now() }); saveExam(ex); examCache.clear(); startExam({ k: 'saved', id: ex.id }, 'all'); });
    $('#pPrint').addEventListener('click', () => download(slug(e.title) + '.html', printable(e), 'text/html'));
    $('#pDrop').addEventListener('click', () => { preview = null; $('#mPrev').innerHTML = ''; });
  }
  const slug = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '') || 'de-thi';
  function printable(e) {
    let cur = null, seenG = new Set();
    const body = e.items.map(x => {
      let h = '';
      if (x.sec !== cur) { cur = x.sec; h += `<h2>${DG.SEC[x.sec].partName} – ${DG.SEC[x.sec].name}</h2>`; }
      if (x.gid && !seenG.has(x.gid)) { seenG.add(x.gid); h += `<div class="ps"><b>${esc(e.passages[x.gid].title)}</b>${e.passages[x.gid].html}</div>`; }
      const H = isCustom(x) ? safe : (y => y), O = isCustom(x) ? safe : esc;
      return h + `<div class="q"><b>Câu ${x.no}.</b> ${H(x.q)}<div class="o">${x.opts.map((o, j) => `<span><b>${L[j]}.</b> ${O(o)}</span>`).join('')}</div></div>`;
    }).join('');
    const key = `<h2>Bảng đáp án</h2><table class="k"><tr>${e.items.map((x, i) => `${i && i % 10 === 0 ? '</tr><tr>' : ''}<td>${x.no}.${L[x.ans]}</td>`).join('')}</tr></table>`;
    const sol = `<h2>Lời giải tóm tắt</h2><ol>${e.items.map(x => `<li>${L[x.ans]}. ${isCustom(x) ? safe(x.exp) : x.exp || ''}</li>`).join('')}</ol>`;
    return `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>${esc(e.title)}</title><style>body{font:15px/1.5 "Times New Roman",serif;max-width:800px;margin:24px auto;padding:0 16px;color:#111}h1{text-align:center;font-size:22px}h2{font-size:17px;border-bottom:1.5px solid #333;margin-top:24px}.q{margin:10px 0;break-inside:avoid}.o{display:grid;grid-template-columns:1fr 1fr;gap:2px 20px;margin-top:4px}.ps{border:1px solid #999;padding:8px 12px;margin:10px 0}table{border-collapse:collapse}td,th{border:1px solid #888;padding:3px 8px}.k td{width:60px}.br{page-break-before:always}</style></head><body>
    <h1>${esc(e.title)}</h1><p style="text-align:center">Kỳ thi Đánh giá năng lực ĐHQG-HCM (đề luyện tập) · 120 câu · 150 phút<br>Biên soạn: Lương Khánh Tường – ĐT/Zalo: 0916780807</p>${body}<div class="br"></div>${key}${sol}</body></html>`;
  }

  // --- Đề đã lưu ---
  function paneSaved(u) {
    const sx = visibleExams();
    $('#tPane').innerHTML = sx.length ? `<div class="list">${sx.map(e => `<div class="it"><div class="row"><b>${esc(e.title)}</b><span class="chip">${e.items.length} câu</span><span class="hint">${esc(e.by || '')} · ${fmtDate(e.created)}</span></div>
      <div class="row"><button class="btn sm pri" data-start='${esc(JSON.stringify({ k: 'saved', id: e.id }))}'>Thi thử</button><button class="btn sm" data-sp="${esc(e.id)}">Tải bản in</button><button class="btn sm" data-sv="${esc(e.id)}">Tạo đề tương đương</button><button class="btn sm danger" data-sd="${esc(e.id)}">Xoá</button></div></div>`).join('')}</div>` : '<div class="card"><p>Chưa có đề nào được lưu. Vào thẻ “Tạo đề”.</p></div>';
    $('#tPane').onclick = e => {
      const find = id => sx.find(x => x.id === id);
      const p = e.target.closest('[data-sp]'); if (p) { const ex = find(p.dataset.sp); download(slug(ex.title) + '.html', printable(ex), 'text/html'); }
      const v = e.target.closest('[data-sv]'); if (v) { const ex = find(v.dataset.sv); preview = DG.variant(ex, Date.now() % 1e9, ex.title + ' – tương đương'); tTab = 'make'; renderTeacher(); }
      const d = e.target.closest('[data-sd]'); if (d) modal('<h3>Xoá đề này khỏi máy?</h3><p class="muted">Nếu đề đã nằm trong shared-data.js trên GitHub, cần tải lại file đồng bộ để xoá cho mọi máy.</p>', [{ t: 'Huỷ' }, { t: 'Xoá', cls: 'danger', fn: () => { delExam(d.dataset.sd); examCache.clear(); paneSaved(u); } }]);
    };
  }

  // --- Đồng bộ ---
  function sharedText() {
    const data = { version: 1, updated: new Date().toLocaleString('vi-VN'), accounts: accounts(), custom: DG.custom, exams: savedExams().filter(e => !String(e.id).startsWith('tmp')) };
    return '/* Dữ liệu dùng chung – Luyện thi ĐGNL HCM (Lương Khánh Tường) */\nwindow.DG_SHARED = ' + JSON.stringify(data) + ';\n';
  }
  function paneSync() {
    const txt = sharedText();
    $('#tPane').innerHTML = `<div class="g2"><div class="card"><h3 style="font-size:19px">Đưa dữ liệu lên web cho mọi máy</h3>
      <p>Trang chạy trên GitHub Pages là trang tĩnh: câu hỏi, đề và tài khoản bạn tạo được lưu trước trong trình duyệt này. Để mọi học sinh, giáo viên ở máy khác cùng thấy:</p>
      <ol><li>Bấm <b>Tải shared-data.js</b> (hoặc Sao chép nội dung).</li><li>Trên GitHub, mở thư mục <code>js/</code> → chọn file <code>shared-data.js</code> → biểu tượng bút chì → dán/thay nội dung → <b>Commit changes</b>.</li><li>Sau 1–2 phút, mọi máy truy cập trang sẽ có dữ liệu mới.</li></ol>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn pri" id="sDl">Tải shared-data.js</button><button class="btn" id="sCp">Sao chép nội dung</button></div>
      <p class="hint">Gồm ${DG.custom.length} câu hỏi, ${savedExams().length} đề, ${accounts().length} tài khoản (mật khẩu đã được băm).</p></div>
      <div class="card"><h3 style="font-size:19px">Nhập dữ liệu từ giáo viên khác</h3><p class="muted" style="margin-top:0">Chọn file shared-data.js hoặc .json, hoặc dán nội dung. Dữ liệu được gộp vào máy này.</p>
      <input type="file" id="sFile" accept=".js,.json,.txt"><label for="sPaste">Hoặc dán nội dung</label><textarea id="sPaste" placeholder="window.DG_SHARED = {...}"></textarea><p><button class="btn pri" id="sImp" style="margin-top:10px">Gộp dữ liệu</button></p></div></div>
      <label for="sTxt">Nội dung file</label><textarea id="sTxt" readonly style="min-height:120px;font-size:12px">${esc(txt)}</textarea>`;
    $('#sDl').addEventListener('click', () => download('shared-data.js', sharedText(), 'text/javascript'));
    $('#sCp').addEventListener('click', async () => { try { await navigator.clipboard.writeText(sharedText()); toast('Đã sao chép.'); } catch (e) { $('#sTxt').select(); toast('Hãy nhấn Ctrl+C để sao chép.'); } });
    $('#sFile').addEventListener('change', async e => { const f = e.target.files[0]; if (f) $('#sPaste').value = await f.text(); });
    $('#sImp').addEventListener('click', () => {
      try {
        let t = $('#sPaste').value.trim().replace(/^\/\*[\s\S]*?\*\//, '').trim().replace(/^window\.DG_SHARED\s*=\s*/, '').replace(/;\s*$/, '');
        const d = JSON.parse(t); let n = 0;
        (d.custom || []).forEach(x => { if (x && x.id && x.sec && x.q) { saveCustom(x); n++; } });
        (d.exams || []).forEach(x => { if (x && x.id && Array.isArray(x.items)) { saveExam(x); n++; } });
        (d.accounts || []).forEach(a => { if (a && a.u && a.h && !accounts().some(b => b.u === a.u)) { saveAccount(a); n++; } });
        examCache.clear(); toast(`Đã gộp ${n} mục.`); paneSync();
      } catch (er) { toast('Nội dung không hợp lệ.'); }
    });
  }

  // --- Tài khoản ---
  function paneAcc(u) {
    const isAdmin = u.role === 'admin'; const acc = accounts();
    $('#tPane').innerHTML = `<div class="g2"><form class="card" id="pwF"><h3 style="font-size:19px">Đổi mật khẩu của tôi</h3><label for="p0">Mật khẩu hiện tại</label><input id="p0" type="password" autocomplete="current-password" required><label for="p1">Mật khẩu mới (ít nhất 6 kí tự)</label><input id="p1" type="password" autocomplete="new-password" required><label for="p2">Nhập lại</label><input id="p2" type="password" autocomplete="new-password" required><p><button class="btn pri" style="margin-top:12px">Đổi mật khẩu</button></p></form>
    ${isAdmin ? `<form class="card" id="nuF"><h3 style="font-size:19px">Cấp tài khoản giáo viên</h3><div class="g4"><div><label for="nu">Tên đăng nhập</label><input id="nu" required placeholder="vd: gv.lan"></div><div><label for="nn">Họ tên</label><input id="nn" required></div><div><label for="np">Mật khẩu</label><input id="np" required></div><div><label for="nr">Quyền</label><select id="nr"><option value="teacher">Giáo viên</option><option value="admin">Quản trị</option></select></div></div><p><button class="btn pri" style="margin-top:12px">Tạo tài khoản</button></p><p class="hint">Sau khi cấp, vào “Đồng bộ lên web” để tài khoản dùng được trên mọi máy.</p></form>` : ''}</div>
    ${isAdmin ? `<div class="scroll" style="margin-top:20px"><table class="dt stack" style="width:100%"><thead><tr><th>Tên đăng nhập</th><th>Họ tên</th><th>Quyền</th><th></th></tr></thead><tbody>${acc.map(a => `<tr><td>${esc(a.u)}</td><td>${esc(a.name)}</td><td>${a.role === 'admin' ? 'Quản trị' : 'Giáo viên'}</td><td>${a.u !== u.u ? `<button class="btn sm" data-ar="${esc(a.u)}">Đặt lại mật khẩu</button> <button class="btn sm danger" data-ad="${esc(a.u)}">Xoá</button>` : '<span class="muted">(bạn)</span>'}</td></tr>`).join('')}</tbody></table></div>` : ''}`;
    $('#pwF').addEventListener('submit', e => {
      e.preventDefault(); if (hashPw(u.u, $('#p0').value) !== u.h) return toast('Mật khẩu hiện tại không đúng.');
      if ($('#p1').value.length < 6) return toast('Mật khẩu mới quá ngắn.'); if ($('#p1').value !== $('#p2').value) return toast('Hai lần nhập không khớp.');
      saveAccount(Object.assign({}, u, { h: hashPw(u.u, $('#p1').value) })); toast('Đã đổi mật khẩu.'); renderTeacher();
    });
    if (!isAdmin) return;
    $('#nuF').addEventListener('submit', e => {
      e.preventDefault(); const un = $('#nu').value.trim().toLowerCase();
      if (!/^[a-z0-9._-]{3,30}$/.test(un)) return toast('Tên đăng nhập 3–30 kí tự: chữ thường, số, . _ -');
      if (accounts().some(a => a.u === un)) return toast('Tên đăng nhập đã tồn tại.');
      if ($('#np').value.length < 6) return toast('Mật khẩu ít nhất 6 kí tự.');
      saveAccount({ u: un, name: $('#nn').value.trim(), role: $('#nr').value, h: hashPw(un, $('#np').value), created: Date.now() }); toast('Đã cấp tài khoản ' + un); paneAcc(u);
    });
    $('#tPane').querySelector('table').addEventListener('click', e => {
      const r = e.target.closest('[data-ar]'); if (r) { const a = accounts().find(x => x.u === r.dataset.ar); modal(`<h3>Đặt lại mật khẩu cho ${esc(a.u)}</h3><label for="rp">Mật khẩu mới</label><input id="rp">`, [{ t: 'Huỷ' }, { t: 'Lưu', cls: 'pri', fn: m => { const v = m.querySelector('#rp').value; if (v.length < 6) { toast('Ít nhất 6 kí tự.'); return false; } saveAccount(Object.assign({}, a, { h: hashPw(a.u, v) })); toast('Đã đặt lại mật khẩu.'); } }]); }
      const d = e.target.closest('[data-ad]'); if (d) modal(`<h3>Xoá tài khoản ${esc(d.dataset.ad)}?</h3>`, [{ t: 'Huỷ' }, { t: 'Xoá', cls: 'danger', fn: () => { delAccount(d.dataset.ad); paneAcc(u); } }]);
    });
  }

  /* ---------- Khởi động ---------- */
  new MutationObserver(() => { for (const c of document.querySelectorAll('.stack td:not([data-l])')) { let i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan; c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || ''; } }).observe(document.body, { childList: true, subtree: true });
  route();
}
