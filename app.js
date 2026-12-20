/* Patristički grčki — aplikacija */
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const main = $('#main');
const pad = n => String(n).padStart(2, '0');
const todayKey = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; };
const dayStart = () => { const d = new Date(); d.setHours(0,0,0,0); return d.getTime(); };
const DAY = 864e5;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ================= STANJE ================= */
const KEY = 'patgr.v1';
const DEF = { v:1, done:{}, srs:{}, set:{ pron:'byz', strict:false, dir:'gr2sr', newPerDay:15, level:0, typeForms:false, ui:'auto', gl:true, tr:false, sr:false }, log:{}, stats:{ ans:0, ok:0 }, updated:0 };
const merge = r => { const s = JSON.parse(JSON.stringify(DEF)); Object.assign(s, r); s.set = Object.assign({}, DEF.set, r.set || {}); s.stats = Object.assign({}, DEF.stats, r.stats || {}); return s; };
let S = (() => { try { const r = JSON.parse(localStorage.getItem(KEY)); if (r && r.v) return merge(r); } catch (e) {} return merge({}); })();
let saveT = null, rdoc = null, writing = false, pendingW = false;
function save() {
  S.updated = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  clearTimeout(saveT); saveT = setTimeout(remoteSave, 1500);
}
function setSync(t) { const el = $('#sync'); if (el) el.textContent = t; }
async function remoteSave() {
  if (!rdoc) return;
  if (writing) { pendingW = true; return; }
  writing = true;
  try { await rdoc.set({ state: JSON.stringify(S), updated: S.updated }); setSync('sačuvano'); }
  catch (e) { setSync('čuvanje nije uspelo'); }
  writing = false;
  if (pendingW) { pendingW = false; remoteSave(); }
}
(async () => {
  try {
    const c = window.claude; if (!c || !c.use) return;
    const [db, user] = await Promise.all([c.use('db'), c.use('user')]);
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const ref = db.doc('data/users/' + id + '/main');
    const snap = await ref.get();
    rdoc = ref;
    if (snap.exists) {
      const d = snap.data(); let r = null;
      try { r = d && d.state ? JSON.parse(d.state) : null; } catch (e) {}
      if (r && (r.updated || 0) > S.updated) {
        S = merge(r); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
        applyUi(); if (!session && !quiz) route();
      } else if (S.updated > ((r && r.updated) || 0)) remoteSave();
    } else if (!(snap.metadata && snap.metadata.fromCache) && S.updated) remoteSave();
    setSync('sinhronizovano');
    const f = $('#foot'); if (f) f.textContent = 'Napredak se čuva na vašem Claude nalogu i u ovom pregledaču.';
  } catch (e) { /* radi lokalno */ }
})();

/* ================= GRČKI: unos, normalizacija, transliteracija ================= */
const LAT = {a:'α',b:'β',g:'γ',d:'δ',e:'ε',z:'ζ',h:'η',q:'θ',i:'ι',k:'κ',l:'λ',m:'μ',n:'ν',c:'ξ',o:'ο',p:'π',r:'ρ',s:'σ',t:'τ',u:'υ',f:'φ',x:'χ',y:'ψ',w:'ω'};
const MK = {')':'\u0313','(':'\u0314','/':'\u0301','\\':'\u0300','=':'\u0342','|':'\u0345','+':'\u0308'};
const isGrBase = c => /[\u0370-\u03ff]/.test(c);
const markCat = m => ({'\u0313':'b','\u0314':'b','\u0301':'a','\u0300':'a','\u0342':'a','\u0345':'i','\u0308':'d'})[m];
function toGreek(str) {
  const out = [];
  for (const ch of str.normalize('NFD')) {
    const last = out[out.length - 1];
    const lo = ch.toLowerCase();
    if (LAT[lo] && /[a-z]/i.test(ch)) { const gch = LAT[lo]; out.push({ b: ch !== lo ? gch.toUpperCase() : gch, m: {} }); continue; }
    const mark = MK[ch] || (/[\u0300-\u036f]/.test(ch) ? ch : null);
    if (mark && markCat(mark) && last && isGrBase(last.b)) {
      const cat = markCat(mark);
      if (last.m[cat] === mark && MK[ch]) delete last.m[cat]; else last.m[cat] = mark;
      continue;
    }
    out.push({ b: ch, m: {} });
  }
  let s = out.map(o => o.b + ['d','b','a','i'].map(k => o.m[k] || '').join('')).join('');
  s = s.replace(/ς/g, 'σ').replace(/σ(?![\u0370-\u03ff\u0300-\u036f])/g, 'ς');
  return s.normalize('NFC');
}
const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ς/g, 'σ').replace(/[^\u0370-\u03ffa-z]/g, '');
const strictNorm = s => s.normalize('NFD').replace(/\u0300/g, '\u0301').normalize('NFC').toLowerCase().replace(/ς/g, 'σ').replace(/[\s.,;·]/g, '');
function variants(form) {
  // "λύουσι(ν)" → λύουσι, λύουσιν; "ἐμοῦ (μου)" → ἐμοῦ, μου
  const out = new Set();
  const m = form.match(/^(.+?)\s*\((.+)\)$/);
  if (m && /\s/.test(form)) { out.add(m[1].trim()); out.add(m[2].trim()); }
  else if (form.includes('(')) { out.add(form.replace(/\(.*?\)/g, '')); out.add(form.replace(/[()]/g, '')); }
  else out.add(form);
  return [...out];
}
function checkTyped(typed, form) {
  const vs = variants(form);
  if (vs.some(v => strictNorm(v) === strictNorm(typed))) return 'exact';
  if (vs.some(v => strip(v) === strip(typed) && strip(typed))) return S.set.strict ? 'accent' : 'loose';
  return 'no';
}

function translit(text, sys = S.set.pron) {
  return text.split(/(\s+)/).map(w => translitWord(w, sys)).join('');
}
function translitWord(word, sys) {
  const U = [];
  for (const ch of word.normalize('NFD')) {
    if (/[\u0300-\u036f]/.test(ch) && U.length) U[U.length - 1].m += ch; else U.push({ b: ch, m: '' });
  }
  const E = {α:'a',β:'b',γ:'g',δ:'d',ε:'e',ζ:'z',η:'ē',θ:'th',ι:'i',κ:'k',λ:'l',μ:'m',ν:'n',ξ:'ks',ο:'o',π:'p',ρ:'r',σ:'s',ς:'s',τ:'t',υ:'ü',φ:'ph',χ:'kh',ψ:'ps',ω:'ō'};
  const B = {α:'a',β:'v',γ:'g',δ:'dh',ε:'e',ζ:'z',η:'i',θ:'th',ι:'i',κ:'k',λ:'l',μ:'m',ν:'n',ξ:'ks',ο:'o',π:'p',ρ:'r',σ:'s',ς:'s',τ:'t',υ:'i',φ:'f',χ:'h',ψ:'ps',ω:'o'};
  const DE = {αι:'ai',ει:'ei',οι:'oi',υι:'üi',αυ:'au',ευ:'eu',ου:'u',ηυ:'ēu'};
  const DB = {αι:'e',ει:'i',οι:'i',υι:'i',ου:'u',αυ:'av',ευ:'ev',ηυ:'iv'};
  const front = 'εηιυ', vl = 'θκξπστφχψ';
  const low = x => x.toLowerCase();
  let out = '', i = 0, cap = U.length && U[0].b !== low(U[0].b) && isGrBase(U[0].b);
  while (i < U.length) {
    const u = U[i], b = low(u.b), n = U[i + 1], nb = n ? low(n.b) : '';
    if (!isGrBase(u.b)) { out += u.b; i++; continue; }
    const dip = b + nb;
    let piece, marks = u.m, used = 1;
    if (DE[dip] && n && !n.m.includes('\u0308')) {
      marks += n.m; used = 2;
      if (sys === 'eras') piece = DE[dip];
      else {
        piece = DB[dip];
        if (/[αεη]υ/.test(dip)) { const nx = U[i + 2] ? low(U[i + 2].b) : ''; if (!nx || vl.includes(nx)) piece = piece.replace('v', 'f'); }
      }
    } else if (b === 'γ' && 'γκξχ'.includes(nb)) piece = 'n';
    else if (sys !== 'eras' && b === 'γ' && front.includes(nb)) piece = 'j';
    else if (sys !== 'eras' && b === 'γ' && (nb === 'α' || nb === 'ο') && n && U[i + 2] && low(U[i + 2].b) === 'ι') piece = 'j';
    else piece = (sys === 'eras' ? E : B)[b] ?? b;
    if (sys === 'eras' && marks.includes('\u0314')) piece = (b === 'ρ' ? 'rh' : 'h' + piece);
    if (/[\u0301\u0300\u0342]/.test(marks)) piece = piece.replace(/[aeiouüēō]/, m => m + '\u0301');
    out += piece; i += used;
  }
  out = out.normalize('NFC');
  return cap ? out.charAt(0).toUpperCase() + out.slice(1) : out;
}

/* ================= ZVUK ================= */
let ttsP = null;
async function speak(text) {
  try {
    if (!ttsP && window.claude && window.claude.use) ttsP = window.claude.use('tts');
    const t = ttsP ? await Promise.race([ttsP, new Promise(r => setTimeout(() => r(null), 800))]) : null;
    if (t) { await t.speak(text, { language: 'el' }); return; }
  } catch (e) { if (e && e.code === 'not_granted') ttsP = Promise.resolve(null); }
  try {
    const ss = window.speechSynthesis; if (!ss) throw 0;
    const voices = ss.getVoices(); const v = voices.find(x => /^el/i.test(x.lang));
    if (!v && voices.length) { toast('Vaš pregledač nema grčki glas za izgovor.'); return; }
    ss.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'el-GR'; if (v) u.voice = v; u.rate = .85; ss.speak(u);
  } catch (e) { toast('Izgovor zvukom nije dostupan u ovom pregledaču.'); }
}
function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 3200); }

/* ================= PARADIGME ================= */
function cells(p) {
  const out = [];
  const nums = [['sg','jednine'],['pl','množine']];
  if (p.type === 'noun') {
    const nc = p.sg.length;
    nums.forEach(([k, nm]) => p[k] && p[k].forEach((f, ci) => ci < nc && out.push({ label: `${CASES[ci]} ${nm}`, form: f })));
  } else if (p.type === 'adj') {
    const gs = p.genders || ['m','f','n'];
    gs.forEach(gk => nums.forEach(([k, nm]) => p[gk] && p[gk][k] && p[gk][k].forEach((f, ci) => out.push({ label: `${GENDERS[gk]} rod, ${CASES[ci]} ${nm}`, form: f }))));
  } else if (p.type === 'verb') p.forms.forEach((f, i) => out.push({ label: PERSONS[i], form: f }));
  else if (p.type === 'list') p.items.forEach(([l, f]) => out.push({ label: l, form: f }));
  return out;
}
const lemmaOf = p => p.title.split(' — ')[0];
const gc = f => `<span class="gr" data-say="${esc(f)}">${esc(f)}</span>`;
function paraTable(id) {
  const p = PARADIGMS[id]; if (!p) return '';
  let h = `<div class="para${p.type === 'adj' && !p.sgOnly ? ' wide' : ''}"><h4>${esc(p.title.split(' — ')[0])} <span style="font-weight:400;color:var(--mut)">${esc(p.title.split(' — ').slice(1).join(' — '))}</span></h4><div class="scroll">`;
  if (p.type === 'noun') {
    h += `<table><tr><th></th><th>jednina</th><th>množina</th></tr>` + p.sg.map((f, i) => `<tr><th>${CASES_SHORT[i]}</th><td class="gr" data-say="${esc(f)}">${esc(f)}</td><td class="gr" data-say="${esc(p.pl[i])}">${esc(p.pl[i])}</td></tr>`).join('') + '</table>';
  } else if (p.type === 'adj') {
    const gs = p.genders || ['m','f','n'];
    const cols = p.sgOnly ? gs.map(g => ['sg', g]) : [...gs.map(g => ['sg', g]), ...gs.map(g => ['pl', g])];
    h += `<table><tr><th></th>${cols.map(([n, g]) => `<th>${g === 'm' ? 'm.' : g === 'f' ? 'ž.' : 's.'} ${n === 'sg' ? 'jd.' : 'mn.'}</th>`).join('')}</tr>` +
      Array.from({ length: p.cases }, (_, ci) => `<tr><th>${CASES_SHORT[ci]}</th>${cols.map(([n, g]) => `<td class="gr" data-say="${esc(p[g][n][ci])}">${esc(p[g][n][ci])}</td>`).join('')}</tr>`).join('') + '</table>';
  } else if (p.type === 'verb') {
    h += `<table>${p.forms.map((f, i) => `<tr><th>${PERSONS[i]}</th><td class="gr" data-say="${esc(f)}">${esc(f)}</td>${S.set.pron ? `<td class="tl">${esc(translit(f.replace(/\(ν\)/, '')))}</td>` : ''}</tr>`).join('')}</table>`;
  } else if (p.type === 'list') {
    h += `<table>${p.items.map(([l, f]) => `<tr><th>${esc(l)}</th><td class="gr" data-say="${esc(f)}">${esc(f)}</td></tr>`).join('')}</table>`;
  }
  return h + '</div></div>';
}

/* ================= KARTICE (SRS) ================= */
const level = () => S.set.level || Math.max(3, ...Object.keys(S.done).map(Number).map(n => n + 1));
const cardIds = (maxL = level(), only = null) => {
  const dirs = S.set.dir === 'both' ? ['v','r'] : S.set.dir === 'sr2gr' ? ['r'] : ['v'];
  const ids = [];
  VOCAB.forEach(w => { if (only ? w[3] === only : w[3] <= maxL) dirs.forEach(d => ids.push(d + ':' + w[0])); });
  return ids;
};
const VMAP = Object.fromEntries(VOCAB.map(w => [w[0], w]));
const newToday = () => (S.log[todayKey()] || {}).n || 0;
const dueCards = (only = null) => { const now = Date.now(); return cardIds(only ? 99 : level(), only).filter(id => S.srs[id] && S.srs[id].due <= now).sort((a, b) => S.srs[a].due - S.srs[b].due); };
const newCards = (only = null, ignoreLimit = false) => { const left = ignoreLimit ? 999 : Math.max(0, S.set.newPerDay - newToday()); return cardIds(only ? 99 : level(), only).filter(id => !S.srs[id]).slice(0, left); };
function grade(id, g) { // g: 1 ponovo, 2 teško, 3 dobro, 4 lako
  const s = S.srs[id] || { ivl: 0, ef: 2.5, reps: 0, lapses: 0, due: 0 };
  const isNew = !S.srs[id];
  if (g === 1) { s.reps = 0; s.lapses++; s.ivl = 0; s.ef = Math.max(1.3, s.ef - .2); s.due = Date.now() + 10 * 60e3; }
  else {
    if (s.reps === 0) s.ivl = g === 4 ? 3 : 1;
    else if (s.reps === 1) s.ivl = g === 2 ? 2 : g === 3 ? 3 : 6;
    else s.ivl = Math.max(s.ivl + 1, Math.round(s.ivl * s.ef * (g === 2 ? .6 : g === 4 ? 1.3 : 1)));
    s.ef = Math.max(1.3, s.ef + (g === 4 ? .15 : g === 2 ? -.15 : 0));
    s.reps++; s.due = dayStart() + s.ivl * DAY + 4 * 3600e3;
  }
  S.srs[id] = s;
  const k = todayKey(); S.log[k] = S.log[k] || { n: 0, r: 0 };
  if (isNew) S.log[k].n++; S.log[k].r++;
  save();
}
const fmtIvl = d => d < 1 ? '10 min' : d === 1 ? '1 dan' : d < 30 ? d + ' dana' : Math.round(d / 30) + ' mes.';
function preview(id, g) {
  const s = S.srs[id] || { ivl: 0, ef: 2.5, reps: 0 };
  if (g === 1) return '10 min';
  if (s.reps === 0) return fmtIvl(g === 4 ? 3 : 1);
  if (s.reps === 1) return fmtIvl(g === 2 ? 2 : g === 3 ? 3 : 6);
  return fmtIvl(Math.max(s.ivl + 1, Math.round(s.ivl * s.ef * (g === 2 ? .6 : g === 4 ? 1.3 : 1))));
}

/* ================= GRČKA TASTATURA ================= */
function gkBox(id) {
  const letters = 'αβγδεζηθικλμνξοπρστυφχψως';
  return `<div class="gkin"><input id="${id}" data-gk autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="kucajte latinicom: a)rxh/" aria-label="Odgovor na grčkom"><button data-act="check">Proveri</button></div>
  <div class="pal">${[[')','᾿','lenis'],['(','῾','asper'],['/','´','akut'],['\\','`','gravis'],['=','῀','cirk.'],['|','ͅ','iota']].map(([k, s, n]) => `<button data-ins="${esc(k)}" title="${n}">${s}<small>&nbsp;${n}</small></button>`).join('')}</div>
  <details class="hint"><summary>Grčka slova na ekranu</summary><div class="pal">${[...letters].map(c => `<button data-ins="${c}">${c}</button>`).join('')}<button data-ins="BACK">⌫</button></div></details>
  <p class="hint">a→α, h→η, q→θ, c→ξ, x→χ, f→φ, y→ψ, w→ω, u→υ · oznake posle samoglasnika: <b>) ( / \\ = |</b></p>`;
}
function bindGk(root = main) {
  $$('input[data-gk]', root).forEach(inp => {
    inp.addEventListener('input', () => {
      const end = inp.value.length - (inp.selectionEnd ?? inp.value.length);
      const nv = toGreek(inp.value);
      if (nv !== inp.value) { inp.value = nv; const p = Math.max(0, nv.length - end); try { inp.setSelectionRange(p, p); } catch (e) {} }
    });
  });
  $$('[data-ins]', root).forEach(b => b.addEventListener('click', () => {
    const inp = $('input[data-gk]', root); if (!inp) return;
    const k = b.dataset.ins;
    inp.value = k === 'BACK' ? [...inp.value.normalize('NFC')].slice(0, -1).join('') : toGreek(inp.value + k);
    inp.focus();
  }));
}

/* ================= RUTIRANJE ================= */
let session = null, quiz = null;
function route() {
  const h = (location.hash || '#pocetna').slice(1);
  let m; session = null; quiz = null; closeLex();
  if ((m = h.match(/^lekcija-(\d+)$/))) vLesson(+m[1]);
  else if ((m = h.match(/^tekst-([a-z0-9]+)$/))) vText(m[1]);
  else ({ lekcije: vLessons, reci: vWords, vezbe: vEx, citanka: vReader, podesavanja: vSettings, ponavljanje: () => startReview() }[h] || vHome)();
  const tab = h.startsWith('lekcija') ? 'lekcije' : h.startsWith('tekst') ? 'citanka' : h === 'ponavljanje' ? 'reci' : h || 'pocetna';
  $$('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.t === tab));
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
main.addEventListener('click', e => {
  const w = e.target.closest('.gw');
  if (w && !w.closest('.nolex')) { e.stopPropagation(); showLex(w.textContent, w); return; }
  const s = e.target.closest('[data-say]'); if (s) speak(s.dataset.say);
});

/* ================= LEKSIKON: dodir na grčku reč ================= */
const GRW = /[\u0370-\u03ff\u1f00-\u1fff][\u0370-\u03ff\u1f00-\u1fff\u0300-\u036f᾽]*/g;
function wordify(root = main) {
  $$('.gr', root).forEach(el => {
    if (el.dataset.wf || el.closest('button,.tok,.opts,.pal,select,option,.gw')) return;
    el.dataset.wf = 1;
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
    while (tw.nextNode()) nodes.push(tw.currentNode);
    nodes.forEach(n => {
      if (n.parentElement.closest('.gw,button')) return;
      const t = n.nodeValue; GRW.lastIndex = 0; if (!GRW.test(t)) return; GRW.lastIndex = 0;
      const frag = document.createDocumentFragment(); let last = 0, m;
      while ((m = GRW.exec(t))) { frag.append(t.slice(last, m.index)); const sp = document.createElement('span'); sp.className = 'gw'; sp.textContent = m[0]; frag.append(sp); last = m.index + m[0].length; }
      frag.append(t.slice(last)); n.replaceWith(frag);
    });
  });
}
let wfQ = false;
new MutationObserver(() => { if (wfQ) return; wfQ = true; requestAnimationFrame(() => { wfQ = false; wordify(); }); }).observe(main, { childList: true, subtree: true });

function lexGroups(word) {
  const r = window.lexLookup ? lexLookup(word) : null;
  if (!r) return { exact: false, groups: [] };
  const G = new Map();
  r.list.forEach(e => {
    const g = G.get(e.lemma) || { lemma: e.lemma, sr: [], forms: [], note: '', lesson: null, info: '' };
    const v = VMAP[e.lemma];
    if (v && !g.sr.includes(v[1])) g.sr.unshift(v[1]);
    if (e.sr && !g.sr.some(x => x.includes(e.sr))) g.sr.push(e.sr);
    if (e.form && e.form !== 'rečnički oblik' && !g.forms.includes(e.form)) g.forms.push(e.form);
    if (e.form === 'rečnički oblik') g.dict = true;
    g.note = g.note || e.note || (window.NOTES && NOTES[e.lemma]) || '';
    g.lesson = g.lesson || e.lesson || (v && v[3]); g.info = g.info || e.info || (v && v[2]) || '';
    G.set(e.lemma, g);
  });
  return { exact: r.exact, groups: [...G.values()] };
}
function showLex(word, anchor) {
  closeLex();
  const { exact, groups } = lexGroups(word);
  const p = document.createElement('div'); p.id = 'pop'; p.setAttribute('role', 'dialog');
  p.innerHTML = `<div class="ph"><span class="gr w">${esc(word)}</span><button class="spk" data-sp>Čuj</button><button class="x" data-x aria-label="Zatvori">×</button></div>
  <p class="tl" style="margin:0">${esc(translit(word))}</p>
  ${!groups.length ? '<div class="pe"><p>Ova reč još nije u rečniku aplikacije.</p></div>' : ''}
  ${!exact && groups.length ? '<p class="pf" style="margin-top:8px">Približno podudaranje (bez obzira na akcente):</p>' : ''}
  ${groups.map(g => `<div class="pe">
    <p class="sr">${esc(g.sr.filter(Boolean).slice(0, 3).join('; ') || '—')}</p>
    <p class="pf">${g.forms.length ? esc(g.forms.slice(0, 4).join(' · ')) + ' — ' : ''}${g.dict && !g.forms.length ? 'rečnički oblik' : 'od'} <span class="gr">${esc(g.lemma)}</span>${g.info ? ' <span>' + esc(g.info) + '</span>' : ''}</p>
    ${g.note ? `<p class="pn">${esc(g.note)}</p>` : ''}
    ${g.lesson ? `<p class="pf"><a href="#lekcija-${g.lesson}">Lekcija ${g.lesson}</a></p>` : ''}
  </div>`).join('')}`;
  document.body.appendChild(p);
  anchor.classList.add('on'); p._a = anchor;
  if (innerWidth > 700) {
    const r = anchor.getBoundingClientRect(), pw = p.offsetWidth, ph = p.offsetHeight;
    let top = r.bottom + 8; if (top + ph > innerHeight - 10) top = Math.max(10, r.top - ph - 8);
    p.style.position = 'absolute'; p.style.top = (top + scrollY) + 'px'; p.style.left = Math.min(innerWidth - pw - 10, Math.max(10, r.left - 20)) + 'px';
  }
  $('[data-sp]', p).onclick = () => speak(word);
  $('[data-x]', p).onclick = closeLex;
  $$('a', p).forEach(a => a.addEventListener('click', closeLex));
}
function closeLex() { const p = $('#pop'); if (p) { p._a && p._a.classList.remove('on'); p.remove(); } }
document.addEventListener('click', e => { if ($('#pop') && !e.target.closest('#pop,.gw')) closeLex(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeLex(); });
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === (location.hash || '#pocetna')) { e.preventDefault(); route(); } });

/* ================= POČETNA ================= */
function vHome() {
  const due = dueCards().length, nw = newCards().length;
  const next = LESSONS.find(l => !S.done[l.n]) || LESSONS[LESSONS.length - 1];
  const nd = Object.keys(S.done).length;
  const learned = Object.values(S.srs).filter(s => s.reps > 0).length;
  const pct = S.stats.ans ? Math.round(100 * S.stats.ok / S.stats.ans) : null;
  const line = pick(['Ἐν ἀρχῇ ἦν ὁ λόγος','Κύριε ἐλέησον','Δόξα τῷ Θεῷ πάντων ἕνεκεν','Φῶς ἐκ φωτός']);
  main.innerHTML = `
  <section class="hero"><div class="wrap"><p class="verse gr">${line}</p><h1>Patristički grčki</h1>
  <p class="lead">Srpsko-grčki kurs za čitanje svetih otaca u originalu: gramatika od alfabeta do participa, reči s ponavljanjem u razmacima i otački tekstovi reč po reč. Dodirnite bilo koju grčku reč za prevod i objašnjenje.</p></div></section>
  <section class="wrap today">
    <div class="card"><h2>Ponavljanje reči</h2><p class="num">${due + nw}</p><p>${due} za ponavljanje · ${nw} novih danas (lekcije do ${level()})</p><a class="btn" href="#ponavljanje">${due + nw ? 'Počni ponavljanje' : 'Pogledaj reči'}</a></div>
    <div class="card"><h2>Sledeća lekcija</h2><p class="num">${next.n}</p><p>${esc(next.title)}</p><a class="btn" href="#lekcija-${next.n}">Otvori lekciju</a></div>
    <div class="card"><h2>Napredak</h2><p class="num">${nd}<span style="font-size:22px;color:var(--mut)"> / ${LESSONS.length}</span></p><div class="bar"><i style="width:${100 * nd / LESSONS.length}%"></i></div>
      <p>${learned} reči u ponavljanju${pct !== null ? ` · tačnost u vežbama ${pct}%` : ''}</p><a class="btn ghost" href="#vezbe">Vežbe</a></div>
  </section>
  ${!onClaude && !isStandalone() ? `<section class="wrap" style="padding-top:20px"><div class="card"><b>Instalirajte aplikaciju na telefon</b> — radi i bez interneta.${installHelp()}</div></section>` : ''}
  <section class="wrap blk"><h2>Put kroz kurs</h2>
    <ol class="path">${LESSONS.map(l => `<li class="${S.done[l.n] ? 'done' : ''}"><a href="#lekcija-${l.n}"><span class="n">${l.n}</span><span>${esc(l.title)}<small>${esc(l.sub)}</small></span></a></li>`).join('')}</ol>
  </section>
  <section class="wrap blk" style="padding-top:0"><h2>Kako učiti</h2>
    <div class="paras">
      <div class="card"><b>Svakog dana 15–20 minuta</b><p>Prvo ponavljanje reči (aplikacija sama bira koje), pa jedna kratka vežba oblika. Redovnost je važnija od dužine.</p></div>
      <div class="card"><b>Jedna lekcija nedeljno</b><p>Pročitajte objašnjenje, glasno izgovarajte paradigme, pa vežbajte dok ne pređete 80% tačnosti. Tada označite lekciju kao savladanu i otključavaju se nove reči.</p></div>
      <div class="card"><b>Čitajte od prvog dana</b><p>Čitanka ima glose za svaku reč. Isusova molitva i Trisveta pesma su razumljive već posle 3. lekcije; Simvol vere i Maksim posle 12.</p></div>
    </div>
  </section>`;
}

/* ================= LEKCIJE ================= */
function vLessons() {
  main.innerHTML = `<section class="wrap blk"><h1>Lekcije</h1><p class="sub">Sedamnaest lekcija vode od alfabeta do terminologije Kapadokijaca i Maksima Ispovednika.</p>
  <ol class="path">${LESSONS.map(l => `<li class="${S.done[l.n] ? 'done' : ''}"><a href="#lekcija-${l.n}"><span class="n">${l.n}</span><span>${esc(l.title)}<small>${esc(l.sub)}</small></span></a></li>`).join('')}</ol></section>`;
}
function alphaTable() {
  const sys = S.set.pron;
  return `<h3>Alfabet</h3><div class="scroll"><table class="alph"><tr><th>Slovo</th><th>Ime</th><th>Erazmovski</th><th>Vizantijski</th><th>Primer</th><th></th></tr>
  ${ALPHABET.map(r => `<tr><td class="gr big" data-say="${esc(r[2])}">${esc(r[0])} ${esc(r[1])}</td><td class="gr" data-say="${esc(r[2])}">${esc(r[2])}</td><td>${esc(r[3])}</td><td>${esc(r[4])}</td><td><span class="gr" data-say="${esc(r[5])}">${esc(r[5])}</span> <span class="tl">${esc(translit(r[5], sys))}</span><br><small>${esc(r[6])}</small></td><td><button class="spk" data-say="${esc(r[5])}">Čuj</button></td></tr>`).join('')}</table></div>
  <h3>Diftonzi</h3><div class="scroll"><table class="mini"><tr><th>Diftong</th><th>Erazmovski</th><th>Vizantijski</th><th>Primer</th></tr>
  ${DIPHTHONGS.map(r => `<tr><td class="gr">${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td><span class="gr" data-say="${esc(r[3])}">${esc(r[3])}</span></td></tr>`).join('')}</table></div>`;
}
function vLesson(n) {
  const L = LESSONS.find(l => l.n === n); if (!L) return vLessons();
  const words = VOCAB.filter(w => w[3] === n);
  const hasDrill = (L.paradigms || []).length;
  main.innerHTML = `<div class="wrap lesson">
  <aside class="side">${LESSONS.map(l => `<a href="#lekcija-${l.n}" class="${l.n === n ? 'on' : ''} ${S.done[l.n] ? 'ok' : ''}">${l.n}. ${esc(l.title)}</a>`).join('')}</aside>
  <article>
    <p class="kicker">Lekcija ${n} od ${LESSONS.length}</p><h1>${esc(L.title)}</h1><p class="sub">${esc(L.sub)}</p><p class="hint">Dodirnite bilo koju grčku reč za prevod, oblik i objašnjenje.</p>
    <div class="prose">${L.body}</div>
    ${L.alphabet ? alphaTable() : ''}
    ${hasDrill ? `<h3>Paradigme</h3><p class="hint">Dodirnite oblik da ga čujete.</p><div class="paras">${L.paradigms.map(paraTable).join('')}</div>` : ''}
    ${words.length ? `<h3>Reči lekcije (${words.length})</h3><div class="vlist">${words.map(w => `<div class="vrow"><span class="gr" data-say="${esc(w[0])}">${esc(w[0])}</span><span>${esc(w[1])} <span class="info">${esc(w[2])}</span></span></div>`).join('')}</div>` : ''}
    <div class="actions">
      ${hasDrill ? `<button data-a="forms">Vežbaj oblike</button><button data-a="parse" class="ghost">Analiza oblika</button>` : ''}
      ${L.alphabet ? `<button data-a="alpha">Vežbaj alfabet</button>` : ''}
      ${words.length ? `<button data-a="words" class="ghost">Uči reči ove lekcije</button>` : ''}
      <button data-a="done" class="${S.done[n] ? 'ghost' : ''}">${S.done[n] ? 'Savladano ✓ (poništi)' : 'Označi kao savladanu'}</button>
    </div>
    <div class="actions">${n > 1 ? `<a class="btn ghost" href="#lekcija-${n - 1}">← Prethodna</a>` : ''}${n < LESSONS.length ? `<a class="btn ghost" href="#lekcija-${n + 1}">Sledeća →</a>` : ''}</div>
  </article></div>`;
  main.querySelector('.actions').addEventListener('click', e => {
    const a = e.target.closest('[data-a]'); if (!a) return;
    const k = a.dataset.a;
    if (k === 'done') { if (S.done[n]) delete S.done[n]; else S.done[n] = Date.now(); save(); vLesson(n); if (S.done[n]) toast(`Lekcija ${n} savladana. Reči do lekcije ${level()} su sada u ponavljanju.`); }
    else if (k === 'words') startReview(n);
    else startQuiz(k, n);
  });
}

/* ================= REČI ================= */
function vWords() {
  const lv = level();
  const byL = {};
  VOCAB.forEach(w => (byL[w[3]] = byL[w[3]] || []).push(w));
  const st = w => { const s = S.srs['v:' + w[0]] || S.srs['r:' + w[0]]; if (!s) return '<span class="info">nova</span>'; return s.ivl >= 21 ? '<span style="color:var(--ok)">naučena</span>' : `<span class="info">sledeće: ${new Date(s.due).toLocaleDateString('sr-Latn')}</span>`; };
  main.innerHTML = `<section class="wrap blk">
  <h1>Reči</h1><p class="sub">${VOCAB.length} reči, raspoređenih po lekcijama. Ponavljanje obuhvata lekcije do <b>${lv}</b>${S.set.level ? ' (ručno podešeno)' : ' (automatski: savladane lekcije + sledeća)'}.</p>
  <div class="row"><a class="btn" href="#ponavljanje">Ponavljaj (${dueCards().length} + ${newCards().length} novih)</a>
  <label class="row" style="margin:0">Lekcije do <select id="lvSel"><option value="0">automatski</option>${LESSONS.filter(l => l.n >= 3).map(l => `<option value="${l.n}" ${S.set.level === l.n ? 'selected' : ''}>${l.n}</option>`).join('')}</select></label>
  <input id="wq" placeholder="Pretraga (grčki ili srpski)" style="flex:1;min-width:200px"></div>
  <div id="wl">${Object.keys(byL).map(Number).map(n => `<h3>Lekcija ${n}: ${esc(LESSONS[n - 1].title)} ${n > lv ? '<span class="lvl">zaključano za ponavljanje</span>' : ''}</h3>
    <div class="vlist">${byL[n].map(w => `<div class="vrow" data-s="${esc(strip(w[0]) + ' ' + w[1].toLowerCase())}"><span class="gr" data-say="${esc(w[0])}">${esc(w[0])}</span><span>${esc(w[1])} <span class="info">${esc(w[2])}</span><br>${st(w)}</span></div>`).join('')}</div>`).join('')}</div></section>`;
  $('#lvSel').addEventListener('change', e => { S.set.level = +e.target.value; save(); vWords(); });
  $('#wq').addEventListener('input', e => {
    const raw = e.target.value.trim(), q = raw.toLowerCase(), qg = strip(toGreek(raw));
    $$('#wl .vrow').forEach(r => r.style.display = !q || r.dataset.s.includes(q) || (qg && r.dataset.s.includes(qg)) ? '' : 'none');
  });
}

function startReview(only = null) {
  if (location.hash !== '#ponavljanje' && !only) { location.hash = 'ponavljanje'; return; }
  const due = dueCards(only), nw = only ? newCards(only, true) : newCards();
  const queue = [...due, ...nw];
  if (!queue.length) {
    main.innerHTML = `<div class="ex"><div class="qcard"><p class="prompt">Ponavljanje</p><p class="q small">Sve je ponovljeno za danas.</p>
      <p>Sledeće ponavljanje: ${nextDueText()}. Možete otvoriti sledeću lekciju ili povećati broj novih reči u Podešavanjima.</p>
      <div class="actions" style="justify-content:center"><a class="btn" href="#lekcije">Lekcije</a><a class="btn ghost" href="#vezbe">Vežbe</a></div></div></div>`;
    return;
  }
  session = { queue, done: 0, total: queue.length, shown: false, only };
  drawCard();
}
function nextDueText() { const ds = Object.values(S.srs).map(s => s.due).filter(d => d > Date.now()); if (!ds.length) return 'nema zakazanih'; return new Date(Math.min(...ds)).toLocaleString('sr-Latn', { weekday: 'long', hour: '2-digit', minute: '2-digit' }); }
function drawCard() {
  const s = session; if (!s) return;
  if (!s.queue.length) {
    main.innerHTML = `<div class="ex"><div class="qcard"><p class="prompt">Gotovo</p><p class="q small">Ponovljeno ${s.done} kartica</p><p>Sledeće ponavljanje: ${nextDueText()}.</p>
    <div class="actions" style="justify-content:center"><a class="btn" href="#pocetna">Početna</a><a class="btn ghost" href="#vezbe">Vežbaj oblike</a></div></div></div>`;
    session = null; return;
  }
  const id = s.queue[0], dir = id[0], w = VMAP[id.slice(2)];
  const isNew = !S.srs[id];
  const front = dir === 'v'
    ? `<p class="prompt">Šta znači? ${isNew ? '<span class="lvl">nova reč</span>' : ''}</p><p class="q gr nolex" data-say="${esc(w[0])}">${esc(w[0])}</p><p class="tl">${esc(translit(w[0]))}</p>`
    : `<p class="prompt">Napišite na grčkom ${isNew ? '<span class="lvl">nova reč</span>' : ''}</p><p class="q small">${esc(w[1])}</p>${gkBox('ans')}`;
  main.innerHTML = `<div class="ex"><div class="prog"><span>${s.only ? 'Lekcija ' + s.only : 'Ponavljanje'}</span><span>ostalo ${s.queue.length}</span></div>
  <div class="qcard" id="qc">${front}
    <div id="back" class="back" hidden>
      ${dir === 'v' ? `<p class="mean">${esc(w[1])}</p>` : `<p class="q gr" data-say="${esc(w[0])}">${esc(w[0])}</p><p class="tl">${esc(translit(w[0]))}</p><div id="cmp"></div>`}
      <p class="info"><span class="gr">${esc(w[0])}</span> ${esc(w[2])} · lekcija ${w[3]}</p>
      ${NOTES[w[0].split(',')[0].trim()] ? `<p class="tip" style="text-align:left;font-size:15px">${esc(NOTES[w[0].split(',')[0].trim()])}</p>` : ''}
      <button class="spk" data-say="${esc(w[0])}">Čuj izgovor</button>
      <div class="grades">${[[1,'Ponovo'],[2,'Teško'],[3,'Dobro'],[4,'Lako']].map(([g, l]) => `<button class="g${g}" data-g="${g}">${l}<small>${preview(id, g)}</small></button>`).join('')}</div>
    </div>
    <div id="showRow" class="actions" style="justify-content:center"><button id="show">Prikaži odgovor</button></div>
  </div><p class="hint" style="text-align:center">Tastatura: razmak = prikaži, 1–4 = ocena</p></div>`;
  bindGk();
  const show = () => {
    if (s.shown) return; s.shown = true;
    $('#back').hidden = false; $('#showRow').hidden = true; const fq = $('.q.nolex'); if (fq) fq.classList.remove('nolex');
    const inp = $('#ans');
    if (inp && inp.value.trim()) { const r = checkTyped(inp.value, w[0].split(',')[0]); $('#cmp').innerHTML = `<div class="fb ${r === 'no' ? 'no' : 'ok'}">${r === 'exact' ? 'Tačno.' : r === 'no' ? `Vi ste napisali: <span class="gr">${esc(inp.value)}</span>` : 'Tačno, ali proverite akcente i spirituse.'}</div>`; }
  };
  $('#show').onclick = show;
  const chk = $('[data-act=check]'); if (chk) chk.onclick = show;
  const ans = $('#ans'); if (ans) { ans.addEventListener('keydown', e => { if (e.key === 'Enter') show(); }); setTimeout(() => ans.focus(), 50); }
  $$('[data-g]').forEach(b => b.onclick = () => doGrade(+b.dataset.g));
  s.shown = false;
}
function doGrade(g) {
  const s = session; if (!s || !s.shown) return;
  const id = s.queue.shift();
  grade(id, g); s.done++;
  if (g === 1) s.queue.splice(Math.min(s.queue.length, 4), 0, id);
  drawCard();
}
addEventListener('keydown', e => {
  if (!session || e.target.matches('input,textarea,select')) return;
  if (e.key === ' ' && !session.shown) { e.preventDefault(); $('#show') && $('#show').click(); }
  else if (/^[1-4]$/.test(e.key) && session.shown) doGrade(+e.key);
});

/* ================= VEŽBE ================= */
const EXTYPES = [
  ['forms','Oblici','Dat je oblik koji se traži (npr. genitiv množine), izaberite ili napišite tačan oblik.'],
  ['parse','Analiza oblika','Dat je oblik, odredite padež, broj, lice — kao kad čitate tekst.'],
  ['words','Značenje reči','Grčka reč → srpsko značenje, iz lekcija do vašeg nivoa.'],
  ['alpha','Alfabet','Prepoznajte slova, imena slova i izgovor.'],
];
function vEx() {
  const lv = level();
  main.innerHTML = `<section class="wrap blk"><h1>Vežbe</h1><p class="sub">Svaka vežba ima 12 pitanja. Gradivo dolazi iz lekcija do izabrane.</p>
  <div class="pick" id="exp">${EXTYPES.map(([k, t, d]) => `<button data-k="${k}"><b>${t}</b><span>${d}</span></button>`).join('')}</div>
  <div class="row"><label>Gradivo: <select id="exL"><option value="all">sve lekcije do ${lv}</option>${LESSONS.filter(l => (l.paradigms && l.paradigms.length) || l.n >= 3 || l.alphabet).map(l => `<option value="${l.n}">samo lekcija ${l.n}: ${esc(l.title)}</option>`).join('')}</select></label>
  <label class="row" style="margin:0"><input type="checkbox" id="typeF" ${S.set.typeForms ? 'checked' : ''} style="min-height:auto"> Kod oblika: pisanje umesto izbora</label></div>
  <p class="hint">Tačnost svih vežbi: ${S.stats.ans ? Math.round(100 * S.stats.ok / S.stats.ans) + '% od ' + S.stats.ans + ' odgovora' : 'još nema odgovora'}.</p></section>`;
  $('#typeF').onchange = e => { S.set.typeForms = e.target.checked; save(); };
  $('#exp').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; const v = $('#exL').value; startQuiz(b.dataset.k, v === 'all' ? null : +v); };
}
function paraPool(only) {
  const lv = Math.max(level(), 3);
  const ls = LESSONS.filter(l => only ? l.n === only : l.n <= lv);
  let ids = ls.flatMap(l => l.paradigms || []);
  if (!ids.length) ids = LESSONS.filter(l => l.n <= 3).flatMap(l => l.paradigms || []);
  return ids;
}
function makeQ(type, only) {
  if (type === 'alpha') {
    const r = pick(ALPHABET), others = shuffle(ALPHABET.filter(x => x !== r)).slice(0, 3);
    const mode = Math.random() < .5;
    const glyph = x => (Math.random() < .3 ? x[1] : x[0].split(' ')[0]);
    if (mode) return { prompt: 'Koje je ovo slovo?', q: glyph(r), gr: true, opts: shuffle([r, ...others]).map(x => ({ t: `${x[2]} — ${S.set.pron === 'eras' ? x[3] : x[4]}`, ok: x === r })), expl: `<span class="gr">${esc(r[0])}</span> = ${esc(r[2])}; erazmovski ${esc(r[3])}, vizantijski ${esc(r[4])}` };
    return { prompt: `Koje slovo se zove „${r[2]}"?`, q: r[2], gr: true, small: true, optsGr: true, opts: shuffle([r, ...others]).map(x => ({ t: x[0].split(' ')[0] + ' ' + x[1], ok: x === r })), expl: `${esc(r[2])} = <span class="gr">${esc(r[0])} ${esc(r[1])}</span>` };
  }
  if (type === 'words') {
    const lv = level();
    const pool = VOCAB.filter(w => only ? w[3] === only : w[3] <= lv);
    const w = pick(pool);
    const others = shuffle(VOCAB.filter(x => x !== w && x[1] !== w[1] && (Math.abs(x[3] - w[3]) <= 3))).slice(0, 3);
    return { prompt: 'Šta znači?', q: w[0], gr: true, say: w[0], opts: shuffle([w, ...others]).map(x => ({ t: x[1], ok: x === w })), expl: `<span class="gr">${esc(w[0])}</span> ${esc(w[2])} — ${esc(w[1])}` };
  }
  const pid = pick(paraPool(only)), p = PARADIGMS[pid], cs = cells(p);
  const c = pick(cs);
  if (type === 'forms') {
    const forms = [...new Set(cs.map(x => x.form))].filter(f => strip(f) !== strip(c.form));
    const base = { prompt: `${p.title.split(' — ').slice(1).join(' — ') || ''}`, q: lemmaOf(p) + ' →', sub: c.label, gr: true, small: true, say: c.form, answer: c.form,
      expl: `${esc(c.label)}: <span class="gr">${esc(c.form)}</span>`, pid };
    if (S.set.typeForms) return Object.assign(base, { typed: true });
    return Object.assign(base, { optsGr: true, opts: shuffle([{ t: c.form, ok: true }, ...shuffle(forms).slice(0, 3).map(f => ({ t: f, ok: false }))]) });
  }
  // parse
  const same = cs.filter(x => strip(x.form) === strip(c.form)).map(x => x.label);
  const wrong = shuffle([...new Set(cs.filter(x => strip(x.form) !== strip(c.form)).map(x => x.label))]).slice(0, 3);
  return { prompt: `Odredite oblik (${lemmaOf(p)})`, q: c.form, gr: true, say: c.form,
    opts: shuffle([{ t: c.label, ok: true }, ...wrong.map(l => ({ t: l, ok: false }))]),
    expl: same.length > 1 ? `Ovaj oblik može biti: ${same.map(esc).join('; ')}. Kontekst (član, slaganje) odlučuje.` : `<span class="gr">${esc(c.form)}</span> = ${esc(c.label)}`, pid };
}
function startQuiz(type, only) {
  quiz = { type, only, i: 0, n: 12, ok: 0, cur: null, answered: false, missed: [] };
  nextQ();
}
function nextQ() {
  const z = quiz; if (!z) return;
  if (z.i >= z.n) return quizEnd();
  z.cur = makeQ(z.type, z.only); z.answered = false; z.i++;
  const q = z.cur;
  const title = EXTYPES.find(x => x[0] === z.type)[1];
  main.innerHTML = `<div class="ex"><div class="prog"><span>${title}${z.only ? ' · lekcija ' + z.only : ''}</span><span>${z.i} / ${z.n} · tačno ${z.ok}</span></div>
  <div class="qcard"><p class="prompt">${esc(q.prompt)}</p>
    <p class="q nolex ${q.gr ? 'gr' : ''} ${q.small ? 'small' : ''}" ${q.say ? `data-say="${esc(q.say)}"` : ''}>${esc(q.q)}</p>
    ${q.sub ? `<p style="font-size:20px;font-weight:600;margin:0">${esc(q.sub)}</p>` : ''}
    ${q.typed ? gkBox('ans') : `<div class="opts">${q.opts.map((o, i) => `<button class="${q.optsGr ? 'gr' : ''}" data-o="${i}">${esc(o.t)}</button>`).join('')}</div>`}
    <div id="fb"></div>
  </div>
  <div class="actions" style="justify-content:space-between"><a class="btn ghost" href="#vezbe">Prekini</a><button id="nx" hidden>Dalje →</button></div></div>`;
  bindGk();
  $$('[data-o]').forEach(b => b.onclick = () => answer(+b.dataset.o));
  const inp = $('#ans');
  if (inp) { inp.addEventListener('keydown', e => { if (e.key === 'Enter') { z.answered ? nextQ() : answerTyped(); } }); $('[data-act=check]').onclick = answerTyped; setTimeout(() => inp.focus(), 50); }
  $('#nx').onclick = nextQ;
}
function record(ok) { const z = quiz; S.stats.ans++; if (ok) { S.stats.ok++; z.ok++; } else z.missed.push(z.cur); save(); }
function answer(i) {
  const z = quiz; if (z.answered) return; z.answered = true;
  const q = z.cur, ok = q.opts[i].ok;
  $$('[data-o]').forEach((b, j) => { b.disabled = true; if (q.opts[j].ok) b.classList.add('right'); else if (j === i) b.classList.add('wrong'); });
  record(ok);
  $('#fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? 'Tačno.' : 'Netačno.'}</b> ${q.expl}</div>`;
  $('#nx').hidden = false; $('#nx').focus(); const qq = $('.q.nolex'); if (qq) qq.classList.remove('nolex');
  if (q.say && (z.type === 'forms')) speak(q.say);
}
function answerTyped() {
  const z = quiz; if (z.answered) return;
  const inp = $('#ans'); if (!inp.value.trim()) return;
  z.answered = true; const q = z.cur;
  const r = checkTyped(inp.value, q.answer);
  const ok = r === 'exact' || r === 'loose';
  record(ok);
  $('#fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${r === 'exact' ? 'Tačno.' : r === 'loose' ? 'Tačno (akcenti se ne ocenjuju).' : r === 'accent' ? 'Skoro: slova su tačna, ali akcenti ili spiritusi nisu.' : 'Netačno.'}</b> ${q.expl}</div>`;
  inp.disabled = true; $('#nx').hidden = false; $('#nx').focus(); const qq = $('.q.nolex'); if (qq) qq.classList.remove('nolex');
}
function quizEnd() {
  const z = quiz; const pc = Math.round(100 * z.ok / z.n);
  main.innerHTML = `<div class="ex"><div class="qcard"><p class="prompt">Rezultat</p><p class="q">${z.ok} / ${z.n}</p><p>${pc >= 80 ? 'Odlično. Gradivo je savladano.' : pc >= 50 ? 'Dobro. Još jedan krug pa će sesti.' : 'Vratite se na tabele u lekciji, pa probajte ponovo.'}</p>
  ${z.missed.length ? `<div style="text-align:left;margin-top:16px"><b>Za ponoviti:</b><ul>${z.missed.map(q => `<li>${q.expl}</li>`).join('')}</ul></div>` : ''}
  <div class="actions" style="justify-content:center"><button id="again">Ponovi vežbu</button><a class="btn ghost" href="#vezbe">Druge vežbe</a>${z.only ? `<a class="btn ghost" href="#lekcija-${z.only}">Nazad na lekciju</a>` : ''}</div></div></div>`;
  $('#again').onclick = () => startQuiz(z.type, z.only);
}

/* ================= ČITANKA ================= */
function vReader() {
  const lv = ['', 'početni', 'srednji', 'napredni'];
  main.innerHTML = `<section class="wrap blk"><h1>Čitanka</h1><p class="sub">Liturgijski, biblijski i otački tekstovi s analizom svake reči. Dodirnite reč za rečnički oblik, gramatiku i značenje.</p>
  <div class="tlist">${TEXTS.map(t => `<a href="#tekst-${t.id}"><span class="lvl">${lv[t.level]}</span><span class="gr">${esc(t.t.slice(0, 6).map(x => typeof x === 'string' ? x : x[0]).join(' '))}…</span><b>${esc(t.title)}</b><br><small style="color:var(--mut)">${esc(t.src)}</small></a>`).join('')}</div></section>`;
}
function vText(id) {
  const T = TEXTS.find(t => t.id === id); if (!T) return vReader();
  const toks = []; T.t.forEach(x => { if (typeof x === 'string') { if (toks.length) toks[toks.length - 1].p += x; } else toks.push({ d: x, p: '' }); });
  const plain = T.t.map(x => typeof x === 'string' ? x : ' ' + x[0]).join('').trim();
  const cls = () => [S.set.gl ? 'show-gl' : '', S.set.tr ? 'show-tr' : '', S.set.sr ? 'show-sr' : ''].join(' ');
  main.innerHTML = `<div class="wrap reader"><article id="ra" class="${cls()}">
    <p class="kicker"><a href="#citanka">Čitanka</a> · ${esc(T.src)}</p><h1>${esc(T.title)}</h1><p class="sub">${esc(T.intro)}</p>
    <div class="toggles">
      <button data-tg="gl" aria-pressed="${S.set.gl}">Glose ispod reči</button>
      <button data-tg="tr" aria-pressed="${S.set.tr}">Transliteracija</button>
      <button data-tg="sr" aria-pressed="${S.set.sr}">Prevod</button>
      <button id="say" class="ghost">Čuj ceo tekst</button>
    </div>
    <div class="text">${toks.map((k, i) => `<span class="tok" data-i="${i}"><span class="w">${esc(k.d[0])}${esc(k.p)}</span><span class="gl">${esc(k.d[3])}</span><span class="tr">${esc(translit(k.d[0]))}</span></span>`).join('')}</div>
    <div class="transl">${esc(T.sr)}</div>
  </article>
  <aside class="detail card empty" id="det"><p class="hint">Dodirnite reč u tekstu.</p></aside></div>`;
  $('#say').onclick = () => speak(plain);
  $$('[data-tg]').forEach(b => b.onclick = () => { const k = b.dataset.tg; S.set[k] = !S.set[k]; save(); b.setAttribute('aria-pressed', S.set[k]); $('#ra').className = cls(); });
  $('.text').addEventListener('click', e => {
    const t = e.target.closest('.tok'); if (!t) return;
    $$('.tok.on').forEach(x => x.classList.remove('on')); t.classList.add('on');
    const d = toks[+t.dataset.i].d, v = VMAP[d[1]] || VOCAB.find(w => w[0].split(',')[0].trim() === d[1]);
    const det = $('#det'); det.classList.remove('empty');
    if (innerWidth <= 900) t.scrollIntoView({ block: 'center', behavior: 'smooth' });
    det.innerHTML = `<div class="row" style="justify-content:space-between;margin:0"><span class="gr w">${esc(d[0])}</span><button class="spk" data-say="${esc(d[0])}">Čuj</button></div>
      <p class="tl" style="margin:0">${esc(translit(d[0]))}</p>
      <dl><dt>Značenje</dt><dd><b>${esc(d[3])}</b></dd><dt>Rečnički oblik</dt><dd class="gr">${esc(d[1])}</dd><dt>Gramatika</dt><dd>${esc(d[2])}</dd>
      ${v ? `<dt>Rečnik</dt><dd>${esc(v[1])} <span class="info">${esc(v[2])}</span><br><a href="#lekcija-${v[3]}">Lekcija ${v[3]}</a></dd>` : ''}</dl>
      ${NOTES[d[1]] ? `<p class="tip" style="font-size:15px">${esc(NOTES[d[1]])}</p>` : ''}
      <button class="ghost" id="closeDet" style="width:100%">Zatvori</button>`;
    $('[data-say]', det).onclick = () => speak(d[0]);
    $('#closeDet').onclick = () => { det.classList.add('empty'); det.innerHTML = '<p class="hint">Dodirnite reč u tekstu.</p>'; t.classList.remove('on'); };
  });
}

/* ================= PODEŠAVANJA ================= */
function vSettings() {
  const s = S.set;
  main.innerHTML = `<div class="wrap"><div class="set"><h1>Podešavanja</h1>
  <div><label for="pr">Izgovor u transliteraciji</label><select id="pr"><option value="byz" ${s.pron === 'byz' ? 'selected' : ''}>Vizantijski / crkveni (Vasilije, Jevanđelje)</option><option value="eras" ${s.pron === 'eras' ? 'selected' : ''}>Erazmovski / akademski (Basileios, Euangelion)</option></select>
    <p class="d">Primer: <span class="gr">εὐαγγέλιον</span> → <span id="prx"></span></p></div>
  <div><label for="dr">Smer kartica</label><select id="dr"><option value="gr2sr" ${s.dir === 'gr2sr' ? 'selected' : ''}>grčki → srpski (prepoznavanje, preporučeno za čitanje)</option><option value="sr2gr" ${s.dir === 'sr2gr' ? 'selected' : ''}>srpski → grčki (pisanje)</option><option value="both" ${s.dir === 'both' ? 'selected' : ''}>oba smera</option></select></div>
  <div><label for="np">Novih reči dnevno</label><input id="np" type="number" min="0" max="60" value="${s.newPerDay}"><p class="d">15 je dobro za početak. Danas uvedeno: ${newToday()}.</p></div>
  <div><label><input type="checkbox" id="st" ${s.strict ? 'checked' : ''} style="min-height:auto"> Strogo ocenjivanje akcenata i spiritusa kod pisanja</label><p class="d">Isključeno: <span class="gr">αρχη</span> se prihvata za <span class="gr">ἀρχή</span>.</p></div>
  <div><label for="ui">Izgled</label><select id="ui"><option value="auto" ${s.ui === 'auto' ? 'selected' : ''}>Automatski (prati sistem)</option><option value="krem" ${s.ui === 'krem' ? 'selected' : ''}>Krem bijela</option><option value="light" ${s.ui === 'light' ? 'selected' : ''}>Bijela</option><option value="dark" ${s.ui === 'dark' ? 'selected' : ''}>Tamna</option></select></div>
  <div><label>Instalacija na telefon</label>${installHelp()}</div>
  <div><label>Jezik objašnjenja</label><select disabled><option>Srpski</option><option>English (uskoro)</option></select></div>
  <div><label>Rezervna kopija napretka</label><p class="d">Napredak se čuva automatski. Ovde ga možete kopirati ili preneti ručno.</p>
    <div class="row"><button id="exp" class="ghost">Kopiraj napredak</button><button id="imp" class="ghost">Uvezi napredak</button><button id="rst" class="ghost" style="color:var(--bad)">Obriši sav napredak</button></div></div>
  </div></div>`;
  const upd = () => { $('#prx').textContent = translit('εὐαγγέλιον'); };
  upd();
  $('#pr').onchange = e => { s.pron = e.target.value; save(); upd(); };
  $('#dr').onchange = e => { s.dir = e.target.value; save(); };
  $('#np').onchange = e => { s.newPerDay = Math.max(0, Math.min(60, +e.target.value || 0)); save(); };
  $('#st').onchange = e => { s.strict = e.target.checked; save(); };
  $('#ui').onchange = e => { s.ui = e.target.value; save(); applyUi(); };
  $('#exp').onclick = async () => { try { await navigator.clipboard.writeText(JSON.stringify(S)); toast('Napredak je kopiran.'); } catch (e) { modal('Kopirajte ovaj tekst', `<textarea readonly>${esc(JSON.stringify(S))}</textarea>`); } };
  $('#imp').onclick = () => modal('Uvezi napredak', `<p>Nalepite prethodno kopiran tekst.</p><textarea id="impT"></textarea>`, 'Uvezi', () => {
    try { const r = JSON.parse($('#impT').value); if (!r.v) throw 0; S = merge(r); save(); applyUi(); toast('Napredak je uvezen.'); route(); } catch (e) { toast('Tekst nije ispravan.'); }
  });
  $('#rst').onclick = () => modal('Obrisati sav napredak?', '<p>Brišu se savladane lekcije, istorija kartica i statistika. Ovo se ne može poništiti.</p>', 'Obriši', () => { S = merge({}); save(); route(); toast('Napredak je obrisan.'); });
}
function modal(title, html, okLabel, onOk) {
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="card"><h2 style="font-size:20px;color:var(--ink)">${esc(title)}</h2>${html}<div class="actions">${onOk ? `<button id="mOk">${esc(okLabel)}</button>` : ''}<button class="ghost" id="mNo">${onOk ? 'Otkaži' : 'Zatvori'}</button></div></div>`;
  document.body.appendChild(m);
  $('#mNo', m).onclick = () => m.remove();
  if (onOk) $('#mOk', m).onclick = () => { onOk(); m.remove(); };
}

/* ================= START ================= */
function applyUi() { const r = document.documentElement; if (S.set.ui && S.set.ui !== 'auto') r.dataset.ui = S.set.ui; else delete r.dataset.ui;
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = S.set.ui === 'dark' ? '#3d0c19' : '#5e1225'; }
applyUi();
// Instalacija na telefon
let installEvt = null;
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const onClaude = /claude\.ai|claudeusercontent/.test(location.hostname) || location.protocol === 'file:';
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (/^#?(pocetna)?$/.test(location.hash.replace('#', '')) || location.hash === '#podesavanja') route(); });
function installHelp() {
  if (isStandalone()) return '<p class="d">Aplikacija je već instalirana.</p>';
  if (onClaude) return '<p class="d">Iz Claudea se aplikacija ne može instalirati. Otvorite njenu GitHub Pages adresu (npr. vaše-ime.github.io/patristicki-grcki) u Chromeu na Androidu ili u Safariju na iPhoneu.</p>';
  if (installEvt) return '<button id="instBtn">Instaliraj aplikaciju</button>';
  if (/iPhone|iPad|iPod/.test(navigator.userAgent)) return '<p class="d">iPhone: u Safariju dodirnite dugme <b>Dijeli</b> (kvadrat sa strelicom), pa <b>Dodaj na početni ekran</b>.</p>';
  return '<p class="d">Android: u Chromeu otvorite meni <b>⋮</b> (gore desno) i izaberite <b>Instaliraj aplikaciju</b> ili <b>Dodaj na početni ekran</b>. Ako stavke nema, osvežite stranicu jednom pa pogledajte ponovo.</p>';
}
document.addEventListener('click', async e => { if (e.target.closest('#instBtn') && installEvt) { installEvt.prompt(); try { await installEvt.userChoice; } catch (er) {} installEvt = null; route(); } });
// offline keš preko service workera
try { if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude\.ai|claudeusercontent/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
const h = window.claude && window.claude.hot;
if (h && h.snapshot) h.snapshot(() => ({ hash: location.hash }));
route();
}
