/* Leksikon: za svaki grčki oblik u aplikaciji — prevod, oblik i objašnjenje.
   Gradi se iz rečnika (VOCAB), paradigmi, čitanke i dopunskog rečnika (GLOSS). */
(function () {
  const W = typeof window !== 'undefined' ? window : globalThis;
  const key = s => s.normalize('NFD').replace(/\u0300/g, '\u0301').normalize('NFC').toLowerCase()
    .replace(/ς/g, 'σ').replace(/[᾽’'ʼ.,;·:()\s]/g, '');
  const loose = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ς/g, 'σ').replace(/[^\u0370-\u03ff]/g, '');
  W.lexKey = key; W.lexLoose = loose;

  const IDX = {}, LOOSE = {};
  const add = (form, e) => {
    const k = key(form); if (!k) return;
    (IDX[k] = IDX[k] || []);
    if (!IDX[k].some(x => x.lemma === e.lemma && x.form === e.form)) IDX[k].push(e);
    const l = loose(form); (LOOSE[l] = LOOSE[l] || []); if (!LOOSE[l].includes(k)) LOOSE[l].push(k);
  };
  const headForms = h => h.split(/[,…]/).map(s => s.trim()).filter(s => /[\u0370-\u03ff\u1f00-\u1fff]/.test(s) && !/^τ[άα]$/.test(s));
  const VBY = {};
  const notes = W.NOTES || {};

  // 1) Rečnik
  (W.VOCAB || []).forEach(w => {
    const forms = headForms(w[0]); const lemma = forms[0];
    forms.forEach(f => { VBY[key(f)] = w; add(f, { lemma, sr: w[1], form: 'rečnički oblik', info: w[2], lesson: w[3], note: notes[lemma] }); });
  });
  const vocabOf = l => VBY[key(l)];

  // 2) Paradigme
  const variants = f => { const m = f.match(/^(.+?)\s*\((.+)\)$/); if (m && /\s/.test(f)) return [m[1], m[2]]; if (f.includes('(')) return [f.replace(/\(.*?\)/g, ''), f.replace(/[()]/g, '')]; return [f]; };
  const PART = { lyon: 'λύω', lysas: 'λύω', lytheis: 'λύω', on: 'εἰμί' };
  Object.entries(W.PARADIGMS || {}).forEach(([pid, p]) => {
    const [head, rest = ''] = p.title.split(' — ');
    let lemma = head.split(/[,\s]/)[0].replace(/[()]/g, '');
    if (pid === 'art') lemma = 'ὁ';
    if (PART[pid]) lemma = PART[pid];
    const v = vocabOf(lemma);
    const isVerbish = p.type === 'verb' || p.type === 'list' || !!PART[pid];
    const tense = isVerbish ? (PART[pid] ? rest.split(' (')[0] : rest) : '';
    let sr = isVerbish ? (v ? v[1] : '') : rest.replace(/\s*\(.*\)$/, '') || (v ? v[1] : '');
    if (pid === 'art') sr = 'određeni član (srpski ga nema; obično se ne prevodi)';
    if (pid === 'on') sr = 'koji jeste, biće (particip od εἰμί)';
    const push = (f, label) => variants(f).forEach(x => add(x.trim(), { lemma, sr, form: (tense ? tense + ', ' : '') + label, lesson: v && v[3], note: notes[lemma] }));
    if (p.type === 'noun') { const C = W.CASES; ['sg', 'pl'].forEach(n => (p[n] || []).forEach((f, i) => push(f, `${C[i]} ${n === 'sg' ? 'jednine' : 'množine'}`))); }
    else if (p.type === 'adj') { const C = W.CASES, G = W.GENDERS; (p.genders || ['m', 'f', 'n']).forEach(g => ['sg', 'pl'].forEach(n => p[g] && p[g][n] && p[g][n].forEach((f, i) => push(f, `${C[i]} ${n === 'sg' ? 'jednine' : 'množine'}, ${G[g]} rod`)))); }
    else if (p.type === 'verb') p.forms.forEach((f, i) => push(f, W.PERSONS[i]));
    else if (p.type === 'list') p.items.forEach(([l, f]) => push(f, l));
  });

  // 3) Čitanka
  (W.TEXTS || []).forEach(t => t.t.forEach(x => {
    if (typeof x === 'string') return;
    const v = vocabOf(x[1]);
    const sr = x[3] === '—' ? (x[1] === 'ὁ' ? 'određeni član (ne prevodi se)' : '') : x[3];
    add(x[0], { lemma: x[1], sr, form: x[2], lesson: v && v[3], note: notes[x[1]], ctx: t.title });
  }));

  // 4) Alfabet: imena slova
  (W.ALPHABET || []).forEach(r => add(r[2], { lemma: r[2], sr: `ime slova ${r[0].split(' ')[0]} / ${r[1]}`, form: 'ime slova' }));
  (W.ALPHABET || []).forEach(r => { add(r[0].split(' ')[0], { lemma: r[0], sr: `slovo ${r[2]}`, form: `izgovor: erazmovski ${r[3]}, vizantijski ${r[4]}` }); add(r[1], { lemma: r[1], sr: `veliko slovo ${r[2]}`, form: `izgovor: erazmovski ${r[3]}, vizantijski ${r[4]}` }); });

  // 5) Dopunski rečnik
  (W.GLOSS || []).forEach(([f, sr, form, lemma, note]) => add(f, { lemma: lemma || f, sr, form: form || '', note: note || notes[lemma || f] }));

  W.lexLookup = word => {
    const k = key(word);
    let r = IDX[k];
    if (r && r.length) return { exact: true, list: r };
    // bez elizije / završnog ν
    const k2 = k.replace(/ν$/, '');
    if (IDX[k2]) return { exact: true, list: IDX[k2] };
    const l = LOOSE[loose(word)];
    if (l) return { exact: false, list: l.flatMap(x => IDX[x]) };
    return null;
  };
  W.lexIndex = IDX;
})();
