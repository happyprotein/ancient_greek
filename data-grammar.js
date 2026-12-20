/* Patristički grčki — gramatički podaci: alfabet, paradigme, lekcije.
   Sve glose su na srpskom (polje sr); engleski se kasnije dodaje kao polje en. */

window.ALPHABET = [
  // [malo, veliko, ime, erazmovski, vizantijski, primer, značenje primera]
  ['α','Α','ἄλφα','a','a','ἀγάπη','ljubav'],
  ['β','Β','βῆτα','b','v','βίβλος','knjiga'],
  ['γ','Γ','γάμμα','g (γγ, γκ = ng)','g / j (ispred e, i)','γῆ','zemlja'],
  ['δ','Δ','δέλτα','d','dh (kao engl. this)','δόξα','slava'],
  ['ε','Ε','ἒ ψιλόν','e (kratko)','e','ἐκκλησία','crkva'],
  ['ζ','Ζ','ζῆτα','zd / dz','z','ζωή','život'],
  ['η','Η','ἦτα','ē (dugo e)','i','ἡμέρα','dan'],
  ['θ','Θ','θῆτα','th (t s dahom)','th (kao engl. think)','θεός','Bog'],
  ['ι','Ι','ἰῶτα','i','i','ἱερεύς','sveštenik'],
  ['κ','Κ','κάππα','k','k','κόσμος','svet'],
  ['λ','Λ','λάμβδα','l','l','λόγος','reč, logos'],
  ['μ','Μ','μῦ','m','m','μετάνοια','pokajanje'],
  ['ν','Ν','νῦ','n','n','νοῦς','um'],
  ['ξ','Ξ','ξῖ','ks','ks','ξένος','stranac'],
  ['ο','Ο','ὂ μικρόν','o (kratko)','o','οὐρανός','nebo'],
  ['π','Π','πῖ','p','p','πνεῦμα','duh'],
  ['ρ','Ρ','ῥῶ','r (ῥ = rh)','r','ῥῆμα','reč, izreka'],
  ['σ ς','Σ','σίγμα','s (ς na kraju reči)','s','σάρξ','telo, plot'],
  ['τ','Τ','ταῦ','t','t','τριάς','trojica'],
  ['υ','Υ','ὖ ψιλόν','ü (nemačko ü)','i','ὑπόστασις','ipostas'],
  ['φ','Φ','φῖ','ph (p s dahom)','f','φῶς','svetlost'],
  ['χ','Χ','χῖ','kh (k s dahom)','h','χάρις','blagodat'],
  ['ψ','Ψ','ψῖ','ps','ps','ψυχή','duša'],
  ['ω','Ω','ὦ μέγα','ō (dugo o)','o','ὥρα','čas'],
];

window.DIPHTHONGS = [
  ['αι','aj','e','καί'],
  ['ει','ej','i','εἰρήνη'],
  ['οι','oj','i','οἶκος'],
  ['υι','üj','i','υἱός'],
  ['αυ','au','av / af','αὐτός'],
  ['ευ','eu','ev / ef','εὐχαριστία'],
  ['ου','u','u','οὐρανός'],
  ['ηυ','ēu','iv / if','ηὐλόγησεν'],
  ['ᾳ ῃ ῳ','ā, ē, ō (iota se ne izgovara)','a, i, o','τῇ ἡμέρᾳ'],
];

/* PADEŽI: N G D A V */
window.CASES = ['nominativ','genitiv','dativ','akuzativ','vokativ'];
window.CASES_SHORT = ['N','G','D','A','V'];
window.PERSONS = ['1. lice jd.','2. lice jd.','3. lice jd.','1. lice mn.','2. lice mn.','3. lice mn.'];
window.GENDERS = {m:'muški', f:'ženski', n:'srednji'};

window.PARADIGMS = {
  /* ---------- ČLAN ---------- */
  art: {type:'adj', title:'Član ὁ, ἡ, τό', cases:4,
    m:{sg:['ὁ','τοῦ','τῷ','τόν'], pl:['οἱ','τῶν','τοῖς','τούς']},
    f:{sg:['ἡ','τῆς','τῇ','τήν'], pl:['αἱ','τῶν','ταῖς','τάς']},
    n:{sg:['τό','τοῦ','τῷ','τό'], pl:['τά','τῶν','τοῖς','τά']}},
  /* ---------- II DEKLINACIJA ---------- */
  logos: {type:'noun', title:'λόγος, -ου, ὁ — reč, razum', sg:['λόγος','λόγου','λόγῳ','λόγον','λόγε'], pl:['λόγοι','λόγων','λόγοις','λόγους','λόγοι']},
  anthropos: {type:'noun', title:'ἄνθρωπος, -ου, ὁ — čovek', sg:['ἄνθρωπος','ἀνθρώπου','ἀνθρώπῳ','ἄνθρωπον','ἄνθρωπε'], pl:['ἄνθρωποι','ἀνθρώπων','ἀνθρώποις','ἀνθρώπους','ἄνθρωποι']},
  doron: {type:'noun', title:'δῶρον, -ου, τό — dar', sg:['δῶρον','δώρου','δώρῳ','δῶρον','δῶρον'], pl:['δῶρα','δώρων','δώροις','δῶρα','δῶρα']},
  /* ---------- I DEKLINACIJA ---------- */
  hemera: {type:'noun', title:'ἡμέρα, -ας, ἡ — dan (α čisto)', sg:['ἡμέρα','ἡμέρας','ἡμέρᾳ','ἡμέραν','ἡμέρα'], pl:['ἡμέραι','ἡμερῶν','ἡμέραις','ἡμέρας','ἡμέραι']},
  psyche: {type:'noun', title:'ψυχή, -ῆς, ἡ — duša (η)', sg:['ψυχή','ψυχῆς','ψυχῇ','ψυχήν','ψυχή'], pl:['ψυχαί','ψυχῶν','ψυχαῖς','ψυχάς','ψυχαί']},
  doxa: {type:'noun', title:'δόξα, -ης, ἡ — slava (α nečisto)', sg:['δόξα','δόξης','δόξῃ','δόξαν','δόξα'], pl:['δόξαι','δοξῶν','δόξαις','δόξας','δόξαι']},
  prophetes: {type:'noun', title:'προφήτης, -ου, ὁ — prorok (muški rod)', sg:['προφήτης','προφήτου','προφήτῃ','προφήτην','προφῆτα'], pl:['προφῆται','προφητῶν','προφήταις','προφήτας','προφῆται']},
  /* ---------- PRIDEVI I ZAMENICE ---------- */
  agathos: {type:'adj', title:'ἀγαθός, -ή, -όν — dobar', cases:5,
    m:{sg:['ἀγαθός','ἀγαθοῦ','ἀγαθῷ','ἀγαθόν','ἀγαθέ'], pl:['ἀγαθοί','ἀγαθῶν','ἀγαθοῖς','ἀγαθούς','ἀγαθοί']},
    f:{sg:['ἀγαθή','ἀγαθῆς','ἀγαθῇ','ἀγαθήν','ἀγαθή'], pl:['ἀγαθαί','ἀγαθῶν','ἀγαθαῖς','ἀγαθάς','ἀγαθαί']},
    n:{sg:['ἀγαθόν','ἀγαθοῦ','ἀγαθῷ','ἀγαθόν','ἀγαθόν'], pl:['ἀγαθά','ἀγαθῶν','ἀγαθοῖς','ἀγαθά','ἀγαθά']}},
  autos: {type:'adj', title:'αὐτός, -ή, -ό — on, ona, ono; sâm; isti', cases:4,
    m:{sg:['αὐτός','αὐτοῦ','αὐτῷ','αὐτόν'], pl:['αὐτοί','αὐτῶν','αὐτοῖς','αὐτούς']},
    f:{sg:['αὐτή','αὐτῆς','αὐτῇ','αὐτήν'], pl:['αὐταί','αὐτῶν','αὐταῖς','αὐτάς']},
    n:{sg:['αὐτό','αὐτοῦ','αὐτῷ','αὐτό'], pl:['αὐτά','αὐτῶν','αὐτοῖς','αὐτά']}},
  ego: {type:'noun', title:'ἐγώ, ἡμεῖς — ja, mi (enklitički oblici u zagradi)', cases:4, sg:['ἐγώ','ἐμοῦ (μου)','ἐμοί (μοι)','ἐμέ (με)'], pl:['ἡμεῖς','ἡμῶν','ἡμῖν','ἡμᾶς']},
  sy: {type:'noun', title:'σύ, ὑμεῖς — ti, vi', cases:4, sg:['σύ','σοῦ (σου)','σοί (σοι)','σέ (σε)'], pl:['ὑμεῖς','ὑμῶν','ὑμῖν','ὑμᾶς']},
  houtos: {type:'adj', title:'οὗτος, αὕτη, τοῦτο — ovaj', cases:4,
    m:{sg:['οὗτος','τούτου','τούτῳ','τοῦτον'], pl:['οὗτοι','τούτων','τούτοις','τούτους']},
    f:{sg:['αὕτη','ταύτης','ταύτῃ','ταύτην'], pl:['αὗται','τούτων','ταύταις','ταύτας']},
    n:{sg:['τοῦτο','τούτου','τούτῳ','τοῦτο'], pl:['ταῦτα','τούτων','τούτοις','ταῦτα']}},
  hos: {type:'adj', title:'ὅς, ἥ, ὅ — koji (odnosna zamenica)', cases:4,
    m:{sg:['ὅς','οὗ','ᾧ','ὅν'], pl:['οἵ','ὧν','οἷς','οὕς']},
    f:{sg:['ἥ','ἧς','ᾗ','ἥν'], pl:['αἵ','ὧν','αἷς','ἅς']},
    n:{sg:['ὅ','οὗ','ᾧ','ὅ'], pl:['ἅ','ὧν','οἷς','ἅ']}},
  tis: {type:'adj', title:'τίς, τί — ko? šta? (upitna)', cases:4, genders:['m','n'],
    m:{sg:['τίς','τίνος','τίνι','τίνα'], pl:['τίνες','τίνων','τίσι(ν)','τίνας']},
    n:{sg:['τί','τίνος','τίνι','τί'], pl:['τίνα','τίνων','τίσι(ν)','τίνα']}},
  pas: {type:'adj', title:'πᾶς, πᾶσα, πᾶν — sav, svaki', cases:4,
    m:{sg:['πᾶς','παντός','παντί','πάντα'], pl:['πάντες','πάντων','πᾶσι(ν)','πάντας']},
    f:{sg:['πᾶσα','πάσης','πάσῃ','πᾶσαν'], pl:['πᾶσαι','πασῶν','πάσαις','πάσας']},
    n:{sg:['πᾶν','παντός','παντί','πᾶν'], pl:['πάντα','πάντων','πᾶσι(ν)','πάντα']}},
  heis: {type:'adj', title:'εἷς, μία, ἕν — jedan', cases:4, sgOnly:true,
    m:{sg:['εἷς','ἑνός','ἑνί','ἕνα']}, f:{sg:['μία','μιᾶς','μιᾷ','μίαν']}, n:{sg:['ἕν','ἑνός','ἑνί','ἕν']}},
  /* ---------- III DEKLINACIJA ---------- */
  sarx: {type:'noun', title:'σάρξ, σαρκός, ἡ — telo, plot', sg:['σάρξ','σαρκός','σαρκί','σάρκα','σάρξ'], pl:['σάρκες','σαρκῶν','σαρξί(ν)','σάρκας','σάρκες']},
  pneuma: {type:'noun', title:'πνεῦμα, -ατος, τό — duh', sg:['πνεῦμα','πνεύματος','πνεύματι','πνεῦμα','πνεῦμα'], pl:['πνεύματα','πνευμάτων','πνεύμασι(ν)','πνεύματα','πνεύματα']},
  pater: {type:'noun', title:'πατήρ, πατρός, ὁ — otac', sg:['πατήρ','πατρός','πατρί','πατέρα','πάτερ'], pl:['πατέρες','πατέρων','πατράσι(ν)','πατέρας','πατέρες']},
  charis: {type:'noun', title:'χάρις, -ιτος, ἡ — blagodat', sg:['χάρις','χάριτος','χάριτι','χάριν','χάρι'], pl:['χάριτες','χαρίτων','χάρισι(ν)','χάριτας','χάριτες']},
  aion: {type:'noun', title:'αἰών, -ῶνος, ὁ — vek, večnost', sg:['αἰών','αἰῶνος','αἰῶνι','αἰῶνα','αἰών'], pl:['αἰῶνες','αἰώνων','αἰῶσι(ν)','αἰῶνας','αἰῶνες']},
  physis: {type:'noun', title:'φύσις, -εως, ἡ — priroda', sg:['φύσις','φύσεως','φύσει','φύσιν','φύσι'], pl:['φύσεις','φύσεων','φύσεσι(ν)','φύσεις','φύσεις']},
  genos: {type:'noun', title:'γένος, -ους, τό — rod', sg:['γένος','γένους','γένει','γένος','γένος'], pl:['γένη','γενῶν','γένεσι(ν)','γένη','γένη']},
  basileus: {type:'noun', title:'βασιλεύς, -έως, ὁ — car', sg:['βασιλεύς','βασιλέως','βασιλεῖ','βασιλέα','βασιλεῦ'], pl:['βασιλεῖς','βασιλέων','βασιλεῦσι(ν)','βασιλεῖς','βασιλεῖς']},
  /* ---------- GLAGOLI ---------- */
  lyo_pres: {type:'verb', title:'λύω — prezent aktiv', forms:['λύω','λύεις','λύει','λύομεν','λύετε','λύουσι(ν)']},
  eimi_pres: {type:'verb', title:'εἰμί — prezent (jesam)', forms:['εἰμί','εἶ','ἐστί(ν)','ἐσμέν','ἐστέ','εἰσί(ν)']},
  lyo_pres_mp: {type:'verb', title:'λύομαι — prezent medij/pasiv', forms:['λύομαι','λύῃ','λύεται','λυόμεθα','λύεσθε','λύονται']},
  erchomai: {type:'verb', title:'ἔρχομαι — prezent (deponentni: dolazim)', forms:['ἔρχομαι','ἔρχῃ','ἔρχεται','ἐρχόμεθα','ἔρχεσθε','ἔρχονται']},
  lyo_impf: {type:'verb', title:'λύω — imperfekat aktiv', forms:['ἔλυον','ἔλυες','ἔλυε(ν)','ἐλύομεν','ἐλύετε','ἔλυον']},
  lyo_impf_mp: {type:'verb', title:'λύω — imperfekat medij/pasiv', forms:['ἐλυόμην','ἐλύου','ἐλύετο','ἐλυόμεθα','ἐλύεσθε','ἐλύοντο']},
  eimi_impf: {type:'verb', title:'εἰμί — imperfekat (bejah)', forms:['ἦν','ἦσθα','ἦν','ἦμεν','ἦτε','ἦσαν']},
  lyo_fut: {type:'verb', title:'λύω — futur aktiv', forms:['λύσω','λύσεις','λύσει','λύσομεν','λύσετε','λύσουσι(ν)']},
  eimi_fut: {type:'verb', title:'εἰμί — futur (biću)', forms:['ἔσομαι','ἔσῃ','ἔσται','ἐσόμεθα','ἔσεσθε','ἔσονται']},
  lyo_aor: {type:'verb', title:'λύω — aorist aktiv (sigmatski)', forms:['ἔλυσα','ἔλυσας','ἔλυσε(ν)','ἐλύσαμεν','ἐλύσατε','ἔλυσαν']},
  lyo_aor_mid: {type:'verb', title:'λύω — aorist medij', forms:['ἐλυσάμην','ἐλύσω','ἐλύσατο','ἐλυσάμεθα','ἐλύσασθε','ἐλύσαντο']},
  lambano_aor: {type:'verb', title:'λαμβάνω — drugi (jaki) aorist ἔλαβον', forms:['ἔλαβον','ἔλαβες','ἔλαβε(ν)','ἐλάβομεν','ἐλάβετε','ἔλαβον']},
  ginomai_aor: {type:'verb', title:'γίνομαι — drugi aorist medij ἐγενόμην', forms:['ἐγενόμην','ἐγένου','ἐγένετο','ἐγενόμεθα','ἐγένεσθε','ἐγένοντο']},
  poieo: {type:'verb', title:'ποιέω — prezent aktiv (ε + kontrakcija)', forms:['ποιῶ','ποιεῖς','ποιεῖ','ποιοῦμεν','ποιεῖτε','ποιοῦσι(ν)']},
  agapao: {type:'verb', title:'ἀγαπάω — prezent aktiv (α + kontrakcija)', forms:['ἀγαπῶ','ἀγαπᾷς','ἀγαπᾷ','ἀγαπῶμεν','ἀγαπᾶτε','ἀγαπῶσι(ν)']},
  pleroo: {type:'verb', title:'πληρόω — prezent aktiv (ο + kontrakcija)', forms:['πληρῶ','πληροῖς','πληροῖ','πληροῦμεν','πληροῦτε','πληροῦσι(ν)']},
  poieo_mp: {type:'verb', title:'ποιέω — prezent medij/pasiv', forms:['ποιοῦμαι','ποιῇ','ποιεῖται','ποιούμεθα','ποιεῖσθε','ποιοῦνται']},
  poieo_impf: {type:'verb', title:'ποιέω — imperfekat aktiv', forms:['ἐποίουν','ἐποίεις','ἐποίει','ἐποιοῦμεν','ἐποιεῖτε','ἐποίουν']},
  lyon: {type:'adj', title:'λύων, λύουσα, λῦον — particip prezenta aktiva', cases:4,
    m:{sg:['λύων','λύοντος','λύοντι','λύοντα'], pl:['λύοντες','λυόντων','λύουσι(ν)','λύοντας']},
    f:{sg:['λύουσα','λυούσης','λυούσῃ','λύουσαν'], pl:['λύουσαι','λυουσῶν','λυούσαις','λυούσας']},
    n:{sg:['λῦον','λύοντος','λύοντι','λῦον'], pl:['λύοντα','λυόντων','λύουσι(ν)','λύοντα']}},
  on: {type:'adj', title:'ὤν, οὖσα, ὄν — particip od εἰμί (koji jeste, biće)', cases:4,
    m:{sg:['ὤν','ὄντος','ὄντι','ὄντα'], pl:['ὄντες','ὄντων','οὖσι(ν)','ὄντας']},
    f:{sg:['οὖσα','οὔσης','οὔσῃ','οὖσαν'], pl:['οὖσαι','οὐσῶν','οὔσαις','οὔσας']},
    n:{sg:['ὄν','ὄντος','ὄντι','ὄν'], pl:['ὄντα','ὄντων','οὖσι(ν)','ὄντα']}},
  lysas: {type:'adj', title:'λύσας, λύσασα, λῦσαν — particip aorista aktiva', cases:4,
    m:{sg:['λύσας','λύσαντος','λύσαντι','λύσαντα'], pl:['λύσαντες','λυσάντων','λύσασι(ν)','λύσαντας']},
    f:{sg:['λύσασα','λυσάσης','λυσάσῃ','λύσασαν'], pl:['λύσασαι','λυσασῶν','λυσάσαις','λυσάσας']},
    n:{sg:['λῦσαν','λύσαντος','λύσαντι','λῦσαν'], pl:['λύσαντα','λυσάντων','λύσασι(ν)','λύσαντα']}},
  lytheis: {type:'adj', title:'λυθείς, λυθεῖσα, λυθέν — particip aorista pasiva', cases:4,
    m:{sg:['λυθείς','λυθέντος','λυθέντι','λυθέντα'], pl:['λυθέντες','λυθέντων','λυθεῖσι(ν)','λυθέντας']},
    f:{sg:['λυθεῖσα','λυθείσης','λυθείσῃ','λυθεῖσαν'], pl:['λυθεῖσαι','λυθεισῶν','λυθείσαις','λυθείσας']},
    n:{sg:['λυθέν','λυθέντος','λυθέντι','λυθέν'], pl:['λυθέντα','λυθέντων','λυθεῖσι(ν)','λυθέντα']}},
  lyo_aor_pas: {type:'verb', title:'λύω — aorist pasiv', forms:['ἐλύθην','ἐλύθης','ἐλύθη','ἐλύθημεν','ἐλύθητε','ἐλύθησαν']},
  lyo_fut_pas: {type:'verb', title:'λύω — futur pasiv', forms:['λυθήσομαι','λυθήσῃ','λυθήσεται','λυθησόμεθα','λυθήσεσθε','λυθήσονται']},
  lyo_perf: {type:'verb', title:'λύω — perfekat aktiv', forms:['λέλυκα','λέλυκας','λέλυκε(ν)','λελύκαμεν','λελύκατε','λελύκασι(ν)']},
  lyo_perf_mp: {type:'verb', title:'λύω — perfekat medij/pasiv', forms:['λέλυμαι','λέλυσαι','λέλυται','λελύμεθα','λέλυσθε','λέλυνται']},
  lyo_subj: {type:'verb', title:'λύω — konjunktiv prezenta aktiva', forms:['λύω','λύῃς','λύῃ','λύωμεν','λύητε','λύωσι(ν)']},
  lyo_subj_aor: {type:'verb', title:'λύω — konjunktiv aorista aktiva', forms:['λύσω','λύσῃς','λύσῃ','λύσωμεν','λύσητε','λύσωσι(ν)']},
  lyo_subj_aorp: {type:'verb', title:'λύω — konjunktiv aorista pasiva', forms:['λυθῶ','λυθῇς','λυθῇ','λυθῶμεν','λυθῆτε','λυθῶσι(ν)']},
  imper: {type:'list', title:'Imperativ (λύω)', items:[
    ['prez. akt. 2. jd.','λῦε'],['prez. akt. 3. jd.','λυέτω'],['prez. akt. 2. mn.','λύετε'],['prez. akt. 3. mn.','λυέτωσαν'],
    ['aor. akt. 2. jd.','λῦσον'],['aor. akt. 3. jd.','λυσάτω'],['aor. akt. 2. mn.','λύσατε'],['aor. akt. 3. mn.','λυσάτωσαν'],
    ['aor. pas. 2. jd.','λύθητι'],['aor. pas. 3. jd.','λυθήτω'],['aor. pas. 2. mn.','λύθητε']]},
  infin: {type:'list', title:'Infinitivi (λύω, εἰμί)', items:[
    ['prezent aktiv','λύειν'],['prezent medij/pasiv','λύεσθαι'],['futur aktiv','λύσειν'],['aorist aktiv','λῦσαι'],
    ['aorist medij','λύσασθαι'],['aorist pasiv','λυθῆναι'],['perfekat aktiv','λελυκέναι'],['perfekat medij/pasiv','λελύσθαι'],['εἰμί, prezent','εἶναι']]},
  didomi: {type:'verb', title:'δίδωμι — prezent aktiv (dajem)', forms:['δίδωμι','δίδως','δίδωσι(ν)','δίδομεν','δίδοτε','διδόασι(ν)']},
  tithemi: {type:'verb', title:'τίθημι — prezent aktiv (stavljam)', forms:['τίθημι','τίθης','τίθησι(ν)','τίθεμεν','τίθετε','τιθέασι(ν)']},
  histemi: {type:'verb', title:'ἵστημι — prezent aktiv (stavljam, postavljam)', forms:['ἵστημι','ἵστης','ἵστησι(ν)','ἵσταμεν','ἵστατε','ἱστᾶσι(ν)']},
  didomi_aor: {type:'verb', title:'δίδωμι — aorist aktiv ἔδωκα', forms:['ἔδωκα','ἔδωκας','ἔδωκε(ν)','ἐδώκαμεν','ἐδώκατε','ἔδωκαν']},
};

/* ---------------- LEKCIJE ---------------- */
const g = s => `<span class="gr">${s}</span>`;

window.LESSONS = [
{ n:1, title:'Alfabet i izgovor', sub:'24 slova, diftonzi, dva sistema izgovora',
  body:`
<p>Grčki alfabet ima 24 slova. Većina vam je poznata iz ćirilice, koja je i nastala prema grčkom uncijalu: ${g('Γ, Δ, Λ, Π, Ρ, Φ')} imaju svoje ćirilične potomke (Г, Д, Л, П, Р, Ф). Zato se srpski čitalac navikava brže od drugih.</p>
<h3>Dva izgovora — koji izabrati?</h3>
<p><b>Erazmovski (akademski)</b> rekonstruiše klasični atički izgovor V. veka pre Hrista i koristi se na većini fakulteta na Zapadu. Prednost: svako slovo ima svoj glas, pa je pravopis lakši (${g('η')} = ē, ${g('ι')} = i, ${g('υ')} = ü).</p>
<p><b>Vizantijski (crkveni, novogrčki)</b> je izgovor kojim su sami Oci od IV veka naovamo verovatno sve više govorili, i kojim se i danas služi u grčkoj Crkvi. Kod njega se ${g('η, ι, υ, ει, οι')} svi čitaju kao <i>i</i> (to je <i>itacizam</i>), ${g('β')} je <i>v</i>, ${g('αι')} je <i>e</i>. Odatle srpski oblici <i>Vasilije</i> (${g('Βασίλειος')}), <i>Jevanđelje</i> (${g('Εὐαγγέλιον')}), <i>Mitropolit</i>.</p>
<p>Aplikacija prikazuje oba (izbor je u Podešavanjima). Za čitanje Otaca preporuka je: <b>učite vizantijski ako vam je važna liturgijska praksa, erazmovski ako vam je važno pravilno pisanje</b>. Mnogi patrolozi čitaju erazmovski, a pevaju vizantijski.</p>
<h3>Na šta paziti</h3>
<ul>
<li>${g('σ')} se na kraju reči piše ${g('ς')}: ${g('λόγος')}, ali ${g('σοφία')}.</li>
<li>${g('γ')} ispred ${g('γ, κ, ξ, χ')} čita se kao <i>n</i> (nazalno): ${g('ἄγγελος')} = <i>angelos</i>.</li>
<li>${g('θ, φ, χ')} su u klasičnom izgovoru aspirovani (t, p, k sa dahom); u vizantijskom su frikativi (th, f, h).</li>
<li>Iota subscriptum (${g('ᾳ, ῃ, ῳ')}) piše se ispod samoglasnika i ne izgovara se. Bitan je za oblike: ${g('τῇ')} je dativ, ${g('τή')} ne postoji kao oblik člana.</li>
</ul>
<p class="tip">U Vežbama pokrenite <b>Alfabet</b> dok ne prepoznajete sva slova bez razmišljanja. To je temelj svega ostalog.</p>`,
  alphabet:true },

{ n:2, title:'Akcenti, spiritusi, interpunkcija', sub:'Politonički pravopis patrističkih izdanja',
  body:`
<p>Patrološka izdanja (Migne PG, SC, CCSG, TLG) pišu se <b>politonički</b>: svaka reč ima akcenat, a svaka reč koja počinje samoglasnikom ili ${g('ρ')} ima i spiritus (dah).</p>
<h3>Spiritusi</h3>
<ul>
<li><b>Spiritus lenis</b> ${g('ἀ')} (ψιλή) — nema daha: ${g('ἀρχή')} = arhí.</li>
<li><b>Spiritus asper</b> ${g('ἁ')} (δασεῖα) — u klasičnom izgovoru <i>h</i>: ${g('ἁμαρτία')} = hamartia; u vizantijskom se ne čuje. Razlikuje reči: ${g('ἡ')} (član ž. roda) — ${g('ἤ')} (ili); ${g('ὅ')} (koje) — ${g('ὁ')} (član).</li>
<li>Početno ${g('ρ')} i ${g('υ')} uvek imaju asper: ${g('ῥῆμα, ὑπό')}.</li>
<li>Kod diftonga spiritus stoji na drugom slovu: ${g('οὐρανός, αὐτός, εἰρήνη')}.</li>
</ul>
<h3>Akcenti</h3>
<ul>
<li><b>Akut</b> ${g('ά')} može stajati na jednom od poslednja tri sloga.</li>
<li><b>Gravis</b> ${g('ὰ')} zamenjuje akut na poslednjem slogu kad za rečju odmah sledi druga reč: ${g('ὁ λόγος')}, ali ${g('καὶ θεὸς ἦν ὁ λόγος')}.</li>
<li><b>Cirkumfleks</b> ${g('ᾶ')} stoji samo na dugom samoglasniku ili diftongu, na jednom od poslednja dva sloga: ${g('δῶρον, τοῦ, ψυχῆς')}.</li>
</ul>
<p>Akcenat je kod imenica <b>postojan</b> (ostaje na slogu na kom je u nominativu koliko god pravila dozvoljavaju), a kod glagola <b>povratan</b> (ide što dalje od kraja). To ćete u praksi naučiti uz paradigme; nemojte sada učiti sva pravila napamet.</p>
<h3>Enklitike i proklitike</h3>
<p>Enklitike (${g('μου, σου, με, τις, τε, ἐστίν')}) se naslanjaju na prethodnu reč i često joj dodaju drugi akcenat: ${g('ἐλέησόν με')}, ${g('τὸ ὄνομά σου')}. Proklitike (${g('ὁ, ἡ, οἱ, αἱ, ἐν, εἰς, ἐκ, οὐ, εἰ, ὡς')}) nemaju akcenat.</p>
<h3>Interpunkcija</h3>
<table class="mini"><tr><th>Znak</th><th>Značenje</th></tr>
<tr><td class="gr">.</td><td>tačka</td></tr><tr><td class="gr">,</td><td>zarez</td></tr>
<tr><td class="gr">·</td><td>tačka iznad reda = naša tačka-zarez ili dve tačke</td></tr>
<tr><td class="gr">;</td><td>upitnik! ${g('τίς ἐστιν;')} = Ko je?</td></tr>
<tr><td class="gr">᾽</td><td>apostrof (elizija): ${g('δι᾽ αὐτοῦ')} = διὰ αὐτοῦ</td></tr></table>
<p class="tip">Unos grčkog: u poljima za odgovor kucajte latinicom (a→α, h→η, q→θ, w→ω, c→ξ, y→ψ, x→χ, f→φ, u→υ), a oznake posle slova: <b>)</b> lenis, <b>(</b> asper, <b>/</b> akut, <b>\\</b> gravis, <b>=</b> cirkumfleks, <b>|</b> iota subscriptum. Npr. <b>a)rxh/</b> → ${g('ἀρχή')}.</p>` },

{ n:3, title:'Član i druga deklinacija', sub:'ὁ λόγος — padeži i određeni član',
  paradigms:['art','logos','anthropos','doron'],
  body:`
<p>Grčki ima pet padeža: <b>nominativ</b> (subjekat), <b>genitiv</b> (pripadanje, odvajanje — naš genitiv i deo ablativa), <b>dativ</b> (indirektni objekat, sredstvo, mesto — naš dativ, instrumental i lokativ), <b>akuzativ</b> (direktni objekat, pravac) i <b>vokativ</b> (obraćanje). Srpski ih ima sedam, pa vam je logika padeža već bliska.</p>
<h3>Određeni član</h3>
<p>Za razliku od srpskog, grčki ima <b>određeni član</b> ${g('ὁ, ἡ, τό')}. Neodređenog člana nema: ${g('ἄνθρωπος')} = <i>(neki) čovek</i>, ${g('ὁ ἄνθρωπος')} = <i>taj čovek / čovek (kao takav)</i>. Član je vaš najbolji pomoćnik u čitanju: po njemu prepoznajete padež, broj i rod imenice.</p>
<p>Za Oce je član teološki važan. U ${g('καὶ θεὸς ἦν ὁ λόγος')} (Jn 1,1) subjekat je ${g('ὁ λόγος')} (ima član), a ${g('θεός')} bez člana je predikat. Oci su na takvim nijansama gradili hristologiju.</p>
<h3>Druga deklinacija</h3>
<p>Uglavnom imenice muškog roda na ${g('-ος')} i srednjeg roda na ${g('-ον')}. Nekoliko važnih imenica ženskog roda takođe ide ovako: ${g('ἡ ὁδός')} (put), ${g('ἡ ἔρημος')} (pustinja), ${g('ἡ παρθένος')} (devica).</p>
<ul>
<li>Srednji rod ima <b>isti nominativ, akuzativ i vokativ</b>, a u množini se završava na ${g('-α')}.</li>
<li>Dativ jednine ima iota subscriptum: ${g('λόγῳ')}.</li>
<li>Pravilo srednjeg roda: <b>subjekat u srednjem rodu množine ima glagol u jednini</b>: ${g('τὰ πάντα ἐγένετο')} = sve (doslovno: sva) postade.</li>
</ul>
<p class="tip">Kako se uči paradigma: naučite član, pa samo nastavke (${g('-ος, -ου, -ῳ, -ον, -ε')}). Glasno ih ponavljajte uz član: ${g('ὁ λόγος, τοῦ λόγου, τῷ λόγῳ, τὸν λόγον')}.</p>` },

{ n:4, title:'Prva deklinacija', sub:'Imenice na -α, -η i muške na -ης',
  paradigms:['hemera','psyche','doxa','prophetes'],
  body:`
<p>Prva deklinacija obuhvata uglavnom imenice <b>ženskog roda</b> na ${g('-α')} ili ${g('-η')}, i nešto imenica <b>muškog roda</b> na ${g('-ης')} ili ${g('-ας')}.</p>
<h3>Tri tipa ženskog roda</h3>
<ul>
<li><b>α čisto</b> (posle ε, ι, ρ): α ostaje kroz celu jedninu — ${g('ἡμέρα, ἡμέρας')}; tako i ${g('ἁμαρτία, ἐκκλησία, καρδία, σοφία, ἀλήθεια')}.</li>
<li><b>η tip</b>: η kroz celu jedninu — ${g('ψυχή, ψυχῆς')}; tako ${g('ἀρχή, ζωή, ἀγάπη, γῆ')}.</li>
<li><b>α nečisto</b> (posle drugih glasova): α u N, A, V, ali η u G i D — ${g('δόξα, δόξης, δόξῃ')}; tako ${g('θάλασσα, γλῶσσα')}.</li>
</ul>
<p>U <b>množini</b> su svi tipovi isti: ${g('-αι, -ῶν, -αις, -ας')}. Genitiv množine prve deklinacije uvek ima cirkumfleks na kraju: ${g('ἡμερῶν, ψυχῶν, δοξῶν')}.</p>
<p><b>Oprez:</b> ${g('ἡμέρας')} može biti genitiv jednine <i>ili</i> akuzativ množine. Kontekst i član (${g('τῆς')} ili ${g('τάς')}) rešavaju.</p>
<h3>Muški rod</h3>
<p>${g('ὁ προφήτης, ὁ μαθητής')} imaju genitiv na ${g('-ου')} (kao druga deklinacija) da bi se razlikovali od ženskog roda. Član ${g('ὁ')} uvek otkriva rod.</p>
<p class="tip">Patristički važne reči ove lekcije: ${g('ἀρχή')} (početak, ali i <i>princip, vlast</i>), ${g('θεωρία')} (sozercanje), ${g('ἀγάπη')}, ${g('ψυχή')}.</p>` },

{ n:5, title:'Prezent aktiva i glagol εἰμί', sub:'λύω — tematska konjugacija',
  paradigms:['lyo_pres','eimi_pres'],
  body:`
<p>Grčki glagol ima lice, broj, vreme, način i stanje (aktiv, medij, pasiv). Počinjemo od <b>prezenta indikativa aktiva</b>.</p>
<p>Uzorni glagol je ${g('λύω')} (razrešavam, oslobađam). Osnova ${g('λυ-')}, tematski vokal ${g('ο/ε')}, i nastavci. Kao i u srpskom, <b>lična zamenica se izostavlja</b>: ${g('λέγω')} = govorim, ${g('πιστεύομεν')} = verujemo.</p>
<p>Završno ${g('-ν')} u ${g('λύουσι(ν)')} i ${g('ἐστί(ν)')} je <i>ν ephelkystikon</i>: dodaje se pred samoglasnikom ili na kraju rečenice. Ne menja značenje.</p>
<h3>Glagol εἰμί</h3>
<p>${g('εἰμί')} (jesam) je nepravilan i najčešći glagol uopšte. Njegov prezent (osim ${g('εἶ')}) je enklitičan. Uz ${g('εἰμί')} predikat stoji u <b>nominativu</b>: ${g('θεὸς ἦν ὁ λόγος')}.</p>
<h3>Rečenica</h3>
<p>Red reči je slobodan, kao u srpskom. Odnose otkrivaju padeži, ne položaj. ${g('τὸν θεὸν ἀγαπᾷ ὁ ἄνθρωπος')} = Čovek voli Boga.</p>
<p>Negacija je ${g('οὐ')} (pred samoglasnikom ${g('οὐκ')}, pred asperom ${g('οὐχ')}): ${g('οὐκ ἔχω, οὐχ ὁρῶ')}.</p>
<p class="tip">Rečce ${g('δέ')} i ${g('γάρ')} su <b>postpozitivne</b>: nikad ne stoje na početku rečenice, nego na drugom mestu, ali se prevode na početku: ${g('ὁ δὲ λόγος')} = <i>a Logos…</i></p>` },

{ n:6, title:'Pridevi, zamenice, predlozi', sub:'ἀγαθός, αὐτός, ἐγώ, σύ i predlozi s padežima',
  paradigms:['agathos','autos','ego','sy'],
  body:`
<p>Pridevi tipa ${g('ἀγαθός, -ή, -όν')} menjaju se u muškom i srednjem rodu po drugoj, a u ženskom po prvoj deklinaciji. Već ste ih naučili!</p>
<h3>Atributivni i predikatski položaj</h3>
<ul>
<li><b>Atributivni</b> (pridev posle člana): ${g('ὁ ἀγαθὸς ἄνθρωπος')} ili ${g('ὁ ἄνθρωπος ὁ ἀγαθός')} = dobri čovek.</li>
<li><b>Predikatski</b> (pridev izvan člana): ${g('ἀγαθὸς ὁ ἄνθρωπος')} = čovek je dobar. Glagol <i>je</i> se često izostavlja.</li>
</ul>
<h3>αὐτός — tri značenja</h3>
<ol>
<li>Kao lična zamenica 3. lica u kosim padežima: ${g('αὐτοῦ')} = njega, njegov.</li>
<li>Izvan člana = <i>sâm</i>: ${g('αὐτὸς ὁ θεός')} = sâm Bog.</li>
<li>Posle člana = <i>isti</i>: ${g('ὁ αὐτὸς θεός')} = isti Bog. U trinitarnoj polemici ${g('ταὐτόν')} (= τὸ αὐτό) je ključna reč!</li>
</ol>
<h3>Predlozi</h3>
<p>Značenje predloga zavisi od padeža:</p>
<table class="mini"><tr><th>Predlog</th><th>+ genitiv</th><th>+ dativ</th><th>+ akuzativ</th></tr>
<tr><td class="gr">ἐν</td><td></td><td>u, na, pomoću</td><td></td></tr>
<tr><td class="gr">εἰς</td><td></td><td></td><td>u (kretanje), ka, radi</td></tr>
<tr><td class="gr">ἐκ, ἐξ</td><td>iz, od</td><td></td><td></td></tr>
<tr><td class="gr">ἀπό</td><td>od</td><td></td><td></td></tr>
<tr><td class="gr">διά</td><td>kroz, posredstvom</td><td></td><td>zbog, radi</td></tr>
<tr><td class="gr">μετά</td><td>s(a)</td><td></td><td>posle</td></tr>
<tr><td class="gr">περί</td><td>o (čemu)</td><td></td><td>oko</td></tr>
<tr><td class="gr">πρός</td><td></td><td>kod</td><td>ka, prema, kod</td></tr>
<tr><td class="gr">ὑπό</td><td>od (vršilac radnje)</td><td></td><td>pod</td></tr>
<tr><td class="gr">ὑπέρ</td><td>za, umesto</td><td></td><td>iznad, preko</td></tr>
<tr><td class="gr">κατά</td><td>protiv, niz</td><td></td><td>prema, po</td></tr>
<tr><td class="gr">παρά</td><td>od (osobe)</td><td>kod</td><td>pored, mimo</td></tr>
<tr><td class="gr">ἐπί</td><td>na</td><td>na, nad, zbog</td><td>na (pravac)</td></tr>
<tr><td class="gr">σύν</td><td></td><td>sa</td><td></td></tr></table>
<p class="tip">Patristički izrazi: ${g('κατ᾽ εἰκόνα')} (po obrazu), ${g('καθ᾽ ὁμοίωσιν')} (po podobiju), ${g('κατὰ φύσιν / παρὰ φύσιν / ὑπὲρ φύσιν')} (po prirodi / protiv prirode / iznad prirode) — trijada koju Maksim Ispovednik stalno koristi.</p>` },

{ n:7, title:'Treća deklinacija', sub:'Konsonantske i vokalske osnove — jezik dogme',
  paradigms:['sarx','pneuma','pater','charis','physis','genos','aion','basileus'],
  body:`
<p>Treća deklinacija je najvažnija za patristički jezik: ${g('φύσις, ὑπόστασις, πνεῦμα, σάρξ, χάρις, θέλημα')} — sve su ovde. Ključ je <b>osnova</b>, koju vidite tek u <b>genitivu</b>. Zato se reči uvek uče u paru: ${g('σάρξ, σαρκός')}, ${g('πνεῦμα, -ατος')}.</p>
<h3>Nastavci</h3>
<p>Jd: ${g('— / -ς, -ος, -ι, -α / -ν, —')} · Mn: ${g('-ες, -ων, -σι(ν), -ας')}. Osnovu dobijete kad od genitiva odbijete ${g('-ος')}: ${g('σαρκ-ός')} → ${g('σαρκ-')}.</p>
<h3>Glavni tipovi</h3>
<ul>
<li><b>Guturalne/labijalne osnove</b>: ${g('σαρκ- + ς = σάρξ')}. Dativ množine ${g('σαρξί')}.</li>
<li><b>Osnove na -ματ-</b> (srednji rod): ${g('πνεῦμα, σῶμα, ὄνομα, θέλημα')}. Vrlo česte, sve se menjaju isto.</li>
<li><b>Osnove na -ρ</b>: ${g('πατήρ, μήτηρ, ἀνήρ')} — osnova se skraćuje (${g('πατρός')}).</li>
<li><b>Osnove na -ι / -εως</b>: ${g('φύσις, πίστις, γνῶσις, δύναμις, ὑπόστασις')} — genitiv ${g('-εως')}, dativ ${g('-ει')}. Sve imenice na ${g('-σις')} su ženskog roda i označavaju radnju ili stanje.</li>
<li><b>Osnove na -ες</b> (srednji rod): ${g('γένος, πάθος, ἔθνος')} — genitiv ${g('-ους')}, množina ${g('-η')}.</li>
<li><b>Osnove na -ευ</b>: ${g('βασιλεύς, ἱερεύς')} — genitiv ${g('-έως')}.</li>
</ul>
<p>Pazite na ${g('νοῦς')} (um): u Novom zavetu i kod Otaca genitiv je ${g('νοός')}, dativ ${g('νοΐ')}, akuzativ ${g('νοῦν')}.</p>
<p class="tip">Halkidonska formula: Hristos je poznat ${g('ἐν δύο φύσεσιν')} (u dve prirode — dativ množine od ${g('φύσις')}), ${g('εἰς ἓν πρόσωπον καὶ μίαν ὑπόστασιν')} (u jedno lice i jednu ipostas).</p>` },

{ n:8, title:'Medij i pasiv prezenta', sub:'λύομαι — deponentni glagoli',
  paradigms:['lyo_pres_mp','erchomai'],
  body:`
<p>Grčki ima tri stanja. <b>Aktiv</b>: subjekat vrši radnju. <b>Pasiv</b>: subjekat trpi radnju. <b>Medij</b>: subjekat vrši radnju <i>za sebe ili na sebi</i> (često kao naše <i>se</i>): ${g('λούω')} perem, ${g('λούομαι')} perem se.</p>
<p>U prezentu i imperfektu <b>medij i pasiv imaju iste oblike</b>. Značenje određuje kontekst: ${g('σῴζεται')} = <i>spasava se</i> ili <i>biva spasen</i>. Vršilac radnje kod pasiva stoji uz ${g('ὑπό')} + gen: ${g('ὑπὸ τοῦ θεοῦ')} = od Boga.</p>
<h3>Deponentni glagoli</h3>
<p>Neki glagoli imaju samo medijalne oblike, a aktivno značenje: ${g('ἔρχομαι')} (dolazim), ${g('γίνομαι')} (postajem, bivam), ${g('πορεύομαι')} (idem), ${g('δέχομαι')} (primam), ${g('προσεύχομαι')} (molim se), ${g('βούλομαι')} (hoću).</p>
<p>Napomena o ${g('γίνομαι')}: u klasičnom jeziku ${g('γίγνομαι')}, kod Otaca gotovo uvek ${g('γίνομαι')}. Ovaj glagol je centralan u teologiji stvaranja i ovaploćenja: ${g('ὁ λόγος σὰρξ ἐγένετο')} (Jn 1,14).</p>
<p class="tip">Oblik ${g('λύῃ')} (2. jd.) u nekim izdanjima stoji kao ${g('λύει')}. Oba su ispravna.</p>` },

{ n:9, title:'Imperfekat i augment', sub:'Prošlo trajno vreme',
  paradigms:['lyo_impf','lyo_impf_mp','eimi_impf'],
  body:`
<p>Imperfekat izražava radnju koja je <b>trajala ili se ponavljala</b> u prošlosti: ${g('ἔλυον')} = razrešavah, razrešavao sam. Srpski imperfekat (<i>beše, govoraše</i>) mu je vrlo blizak!</p>
<h3>Augment</h3>
<p>Indikativ prošlih vremena dobija <b>augment</b> (predmetak):</p>
<ul>
<li><b>Slogovni</b>: pred suglasnik se dodaje ${g('ἐ-')}: ${g('λύω → ἔλυον')}.</li>
<li><b>Vremenski</b>: početni samoglasnik se dulji: ${g('ἀ → η')} (${g('ἀκούω → ἤκουον')}), ${g('ε → η')} (${g('ἐγείρω → ἤγειρον')}), ${g('ο → ω')} (${g('ὁμολογέω → ὡμολόγουν')}).</li>
<li>Kod složenih glagola augment staje <b>između predloga i glagola</b>: ${g('ἀποθνῄσκω → ἀπέθνῃσκον')}, ${g('ἐκβάλλω → ἐξέβαλλον')}.</li>
</ul>
<p>Augment je vaš signal: <b>ἐ- na početku = verovatno prošlo vreme</b>. Ali pazite: ${g('ἐκ-')} i ${g('ἐν-')} su predlozi, ne augment!</p>
<p class="tip">${g('ἦν')} (beše) iz Jn 1,1 je imperfekat od ${g('εἰμί')}. Oci su isticali da Jovan ne kaže ${g('ἐγένετο')} (postade) za Logos, nego ${g('ἦν')} (beše) — Logos nije nastao, nego je oduvek bio.</p>` },

{ n:10, title:'Futur i aorist', sub:'λύσω, ἔλυσα, i drugi aorist',
  paradigms:['lyo_fut','eimi_fut','lyo_aor','lyo_aor_mid','lambano_aor','ginomai_aor'],
  body:`
<p><b>Futur</b> se gradi umetanjem ${g('-σ-')} pred nastavke prezenta: ${g('λύω → λύσω')}. <b>Aorist</b> je najčešće prošlo vreme: označava radnju kao <i>celinu, svršenu tačku</i> — kao naš svršeni vid: ${g('ἔλυσα')} = razreših, razrešio sam.</p>
<h3>Suglasnik + σ</h3>
<ul><li>π, β, φ + σ = ${g('ψ')}: ${g('πέμπω → πέμψω')}, ${g('γράφω → γράψω')}</li>
<li>κ, γ, χ + σ = ${g('ξ')}: ${g('ἄγω → ἄξω')}, ${g('διώκω → διώξω')}</li>
<li>τ, δ, θ, ζ + σ = ${g('σ')}: ${g('σῴζω → σώσω')}, ${g('πείθω → πείσω')}</li></ul>
<h3>Drugi (jaki) aorist</h3>
<p>Mnogi najčešći glagoli nemaju ${g('-σα')}, nego drugu osnovu s nastavcima imperfekta. <b>Ove oblike morate učiti napamet</b> — oni su u Rečniku:</p>
<table class="mini"><tr><th>Prezent</th><th>Aorist</th><th>Značenje</th></tr>
<tr><td class="gr">λαμβάνω</td><td class="gr">ἔλαβον</td><td>uzeh</td></tr>
<tr><td class="gr">λέγω</td><td class="gr">εἶπον</td><td>rekoh</td></tr>
<tr><td class="gr">ἔρχομαι</td><td class="gr">ἦλθον</td><td>dođoh</td></tr>
<tr><td class="gr">ὁράω</td><td class="gr">εἶδον</td><td>videh</td></tr>
<tr><td class="gr">γίνομαι</td><td class="gr">ἐγενόμην</td><td>postadoh</td></tr>
<tr><td class="gr">ἔχω</td><td class="gr">ἔσχον</td><td>imadoh, dobih</td></tr>
<tr><td class="gr">βάλλω</td><td class="gr">ἔβαλον</td><td>bacih</td></tr>
<tr><td class="gr">ἀποθνῄσκω</td><td class="gr">ἀπέθανον</td><td>umreh</td></tr>
<tr><td class="gr">πάσχω</td><td class="gr">ἔπαθον</td><td>postradah</td></tr>
<tr><td class="gr">εὑρίσκω</td><td class="gr">εὗρον</td><td>nađoh</td></tr>
<tr><td class="gr">φέρω</td><td class="gr">ἤνεγκα</td><td>donesoh</td></tr>
<tr><td class="gr">γινώσκω</td><td class="gr">ἔγνων</td><td>poznah</td></tr></table>
<p class="tip">Pamtite: <b>aorist nije „prošlo vreme" nego vid</b>. Van indikativa (konjunktiv, imperativ, infinitiv, particip) aorist nema augment i ne označava prošlost, nego svršenost: ${g('ἐλέησον')} = <i>pomiluj</i> (jednom, celovito).</p>` },

{ n:11, title:'Kontrahovani glagoli', sub:'ἀγαπάω, ποιέω, πληρόω',
  paradigms:['poieo','agapao','pleroo','poieo_mp','poieo_impf'],
  body:`
<p>Glagoli čija se osnova završava na ${g('α, ε, ο')} sažimaju taj samoglasnik s nastavkom. U rečniku se navode nesažeto (${g('ποιέω')}), a u tekstu ih vidite sažete (${g('ποιῶ, ποιεῖ')}).</p>
<h3>Pravila sažimanja</h3>
<table class="mini"><tr><th></th><th>+ ε</th><th>+ ει</th><th>+ ο</th><th>+ ου</th><th>+ ω</th></tr>
<tr><th class="gr">α</th><td class="gr">ᾱ</td><td class="gr">ᾳ</td><td class="gr">ω</td><td class="gr">ω</td><td class="gr">ω</td></tr>
<tr><th class="gr">ε</th><td class="gr">ει</td><td class="gr">ει</td><td class="gr">ου</td><td class="gr">ου</td><td class="gr">ω</td></tr>
<tr><th class="gr">ο</th><td class="gr">ου</td><td class="gr">οι</td><td class="gr">ου</td><td class="gr">ου</td><td class="gr">ω</td></tr></table>
<p>Sažeti slog dobija cirkumfleks ako je akcenat bio na prvom od dva sažeta samoglasnika: ${g('ποιέ-ει → ποιεῖ')}.</p>
<p>Izuzetak: ${g('ζάω')} (živim) sažima se u η: ${g('ζῶ, ζῇς, ζῇ, ζῶμεν, ζῆτε, ζῶσι')}.</p>
<h3>Patristički važni kontrahovani glagoli</h3>
<p>${g('θεωρέω')} (sozercavam), ${g('ἐλεέω')} (milujem), ${g('εὐλογέω')} (blagosiljam), ${g('εὐχαριστέω')} (blagodarim), ${g('νοέω')} (razumevam), ${g('ἑνόω')} (sjedinjujem), ${g('θεόω')} (obožujem), ${g('ποιέω')} (činim, tvorim — odatle ${g('ποιητής')}, Tvorac).</p>
<p class="tip">U futuru i aoristu kontrahovani glagoli dulje samoglasnik: ${g('ποιέω → ποιήσω, ἐποίησα')}; ${g('ἀγαπάω → ἀγαπήσω, ἠγάπησα')}; ${g('πληρόω → πληρώσω, ἐπλήρωσα')}.</p>` },

{ n:12, title:'Particip', sub:'Najvažniji oblik za čitanje Otaca',
  paradigms:['lyon','on','lysas'],
  body:`
<p>Particip je <b>glagolski pridev</b>: ima vreme i stanje kao glagol, a rod, broj i padež kao pridev. Grčki ga koristi neuporedivo više od srpskog — patristička rečenica je često niz participa oko jednog glagola.</p>
<h3>Tri upotrebe</h3>
<ol>
<li><b>Atributivni</b> (sa članom): ${g('ὁ πιστεύων')} = onaj koji veruje, vernik. ${g('τὰ ὄντα')} = ono što jeste, bića — temeljni filozofski izraz.</li>
<li><b>Priloški</b> (bez člana, uz glagol): vreme, uzrok, uslov, način. ${g('προσευχόμενος λέγει')} = moleći se govori / dok se moli, govori.</li>
<li><b>Dopunski</b> (uz glagole opažanja i sl.): ${g('εἶδον αὐτὸν ἐρχόμενον')} = videh ga gde dolazi.</li>
</ol>
<h3>Vreme participa je relativno</h3>
<ul><li><b>Prezent</b>: istovremeno s glavnim glagolom (${g('λύων')} = razrešavajući).</li>
<li><b>Aorist</b>: pre glavnog glagola (${g('λύσας')} = razrešivši, pošto je razrešio).</li></ul>
<p>Prepoznavanje: ${g('-ντ-')} u osnovi = aktivni particip (${g('λύοντος, λύσαντος, ὄντος')}); ${g('-μενος')} = medijalni/pasivni (${g('λυόμενος')} = koji biva razrešavan; ${g('λυσάμενος')}).</p>
<p class="tip">Simvol vere: ${g('τὸν ἐκ τοῦ Πατρὸς γεννηθέντα πρὸ πάντων τῶν αἰώνων')} — ${g('γεννηθέντα')} je particip aorista pasiva od ${g('γεννάω')}, akuzativ jednine muškog roda, jer se slaže sa ${g('Κύριον… Υἱόν')}.</p>` },

{ n:13, title:'Aorist pasiva, perfekat, infinitiv', sub:'ἐλύθην, λέλυκα, λῦσαι',
  paradigms:['lyo_aor_pas','lyo_fut_pas','lytheis','lyo_perf','lyo_perf_mp','infin'],
  body:`
<p><b>Aorist pasiva</b> ima znak ${g('-θη-')}: ${g('ἐλύθην')} = bejah razrešen. Iz njega se gradi futur pasiva (${g('λυθήσομαι')}) i particip ${g('λυθείς')}. Neki glagoli imaju drugi aorist pasiva bez θ: ${g('γράφω → ἐγράφην')}, ${g('ἀποστέλλω → ἀπεστάλην')}.</p>
<p>Ispred ${g('θ')} se menjaju suglasnici: ${g('σῴζω → ἐσώθην')}, ${g('γεννάω → ἐγεννήθην')}, ${g('ἐγείρω → ἠγέρθην')} (vaskrse, bi podignut).</p>
<h3>Perfekat</h3>
<p>Perfekat označava <b>prošlu radnju čije posledice traju</b>. Gradi se <b>reduplikacijom</b> (ponavljanjem početnog suglasnika + ε) i nastavkom ${g('-κα')}: ${g('λέλυκα')} = razrešio sam (i sada je razrešeno). ${g('γέγραπται')} = napisano je (i stoji napisano) — tako Oci citiraju Pismo.</p>
<p>${g('ἥνωται')} u čuvenoj rečenici Grigorija Bogoslova je perfekat medija/pasiva od ${g('ἑνόω')}: <i>sjedinjeno je (i ostaje sjedinjeno)</i>.</p>
<h3>Infinitiv</h3>
<p>Infinitiv je glagolska imenica i često dobija član srednjeg roda: ${g('τὸ εἶναι')} = bivstvovanje; ${g('τὸ εὖ εἶναι')} = blagobivstvovanje; ${g('τὸ ἀεὶ εἶναι')} = večnobivstvovanje — Maksimova trijada! ${g('διὰ τὸ πιστεύειν')} = zbog verovanja.</p>` },

{ n:14, title:'Konjunktiv i imperativ', sub:'ἵνα, ἐάν, zapovesti i molitve',
  paradigms:['lyo_subj','lyo_subj_aor','lyo_subj_aorp','imper'],
  body:`
<p><b>Konjunktiv</b> se prepoznaje po <b>dugim tematskim vokalima</b> ${g('ω/η')}: ${g('λύωμεν')} (prez. ind. ${g('λύομεν')}). Upotrebe:</p>
<ul>
<li><b>Namera</b> sa ${g('ἵνα')}: ${g('ἵνα ἡμεῖς θεοποιηθῶμεν')} = da bismo mi bili oboženi.</li>
<li><b>Uslov</b> sa ${g('ἐάν')}: ${g('ἐὰν ἀγαπᾶτέ με')} = ako me volite.</li>
<li><b>Podsticaj</b> u 1. licu množine: ${g('προσευχώμεθα')} = pomolimo se. ${g('Τοῦ Κυρίου δεηθῶμεν')} = Gospodu se pomolimo!</li>
<li><b>Zabrana</b>: ${g('μή')} + aorist konjunktiv: ${g('μὴ εἰσενέγκῃς')} = nemoj uvesti.</li>
</ul>
<p>Negacija izvan indikativa je ${g('μή')}, ne ${g('οὐ')}.</p>
<h3>Imperativ</h3>
<p>Grčki ima imperativ i za <b>3. lice</b>: ${g('ἁγιασθήτω τὸ ὄνομά σου')} = neka se sveti ime tvoje; ${g('ἐλθέτω')} = neka dođe.</p>
<p>Liturgijski jezik je pun aoristnih imperativa: ${g('ἐλέησον')} (pomiluj), ${g('σῶσον')} (spasi), ${g('δός')} (daj), ${g('ἄφες')} (oprosti), ${g('ἀντιλαβοῦ')} (zastupi).</p>
<p class="tip">Prezent imperativa = trajno ili ponavljano (${g('προσεύχεσθε')} = molite se, stalno); aorist = jednokratno, celovito (${g('ἐλέησον')}).</p>` },

{ n:15, title:'Pokazne, odnosne i upitne zamenice', sub:'οὗτος, ὅς, τίς, πᾶς, εἷς',
  paradigms:['houtos','hos','tis','pas','heis'],
  body:`
<p>${g('οὗτος')} (ovaj) i ${g('ἐκεῖνος')} (onaj) stoje u predikatskom položaju: ${g('οὗτος ὁ ἄνθρωπος')} ili ${g('ὁ ἄνθρωπος οὗτος')} = ovaj čovek. ${g('ἐκεῖνος')} se menja kao ${g('αὐτός')}.</p>
<p>Oblici ${g('οὗτος')} počinju sa ${g('τ-')} svuda osim u nominativu m. i ž. roda: tu stoji asper (${g('οὗτος, αὕτη, οὗτοι, αὗται')}). Pazite: ${g('αὕτη')} (ova) ≠ ${g('αὐτή')} (ona; ista).</p>
<h3>Odnosna zamenica</h3>
<p>${g('ὅς, ἥ, ὅ')} = koji, koja, koje. Liči na član, ali <b>uvek ima akcenat</b> (član ${g('ὁ, ἡ')} nema). Rod i broj uzima od imenice na koju se odnosi, a padež od svoje uloge u odnosnoj rečenici: ${g('δι᾽ οὗ τὰ πάντα ἐγένετο')} = kroz koga sve postade.</p>
<h3>Upitna i neodređena</h3>
<p>${g('τίς; τί;')} (ko? šta? — uvek akut na ι) i enklitička ${g('τις, τι')} (neko, nešto). ${g('τί')} često znači i <i>zašto?</i></p>
<h3>πᾶς i brojevi</h3>
<p>${g('πᾶς')} = sav, svaki, ceo. ${g('τὰ πάντα')} = sve (vaseljena). ${g('εἷς, μία, ἕν')} = jedan; ${g('οὐδείς, οὐδεμία, οὐδέν')} = nijedan, ništa — menja se isto.</p>
<p class="tip">${g('Πιστεύω εἰς ἕνα Θεόν')} — ${g('ἕνα')} je akuzativ m. roda od ${g('εἷς')}.</p>` },

{ n:16, title:'Glagoli na -μι', sub:'δίδωμι, τίθημι, ἵστημι, ἀφίημι',
  paradigms:['didomi','tithemi','histemi','didomi_aor'],
  body:`
<p>Mala ali vrlo česta grupa glagola dodaje nastavke <b>direktno na osnovu</b>, bez tematskog vokala, i u prezentu ima reduplikaciju sa ${g('ι')}: ${g('δί-δω-μι')}, ${g('τί-θη-μι')}, ${g('ἵ-στη-μι')}.</p>
<ul>
<li>${g('δίδωμι')} (dajem), osnova ${g('δω/δο')}; aorist ${g('ἔδωκα')}; imperativ ${g('δός')}; infinitiv ${g('δοῦναι')}; složeno ${g('παραδίδωμι')} (predajem; odatle ${g('παράδοσις')} = Predanje!).</li>
<li>${g('τίθημι')} (stavljam), osnova ${g('θη/θε')}; aorist ${g('ἔθηκα')}.</li>
<li>${g('ἵστημι')} (stavljam, uspostavljam), aorist ${g('ἔστησα')} (prelazno) i ${g('ἔστην')} (stadoh); ${g('ἀνίστημι')} — ${g('ἀνέστη')} = vaskrse; ${g('ἀνάστασις')} = vaskrsenje.</li>
<li>${g('ἀφίημι')} (otpuštam, opraštam): ${g('ἄφες')} (oprosti), ${g('ἀφίεμεν')} (opraštamo).</li>
</ul>
<p class="tip">Ovi glagoli imaju mnogo oblika. Za čitanje je dovoljno da prepoznate osnovu (${g('δω/δο, θη/θε, στη/στα, ἡ/ἑ')}) i znate da ćete ostalo naći u rečniku (Liddell-Scott, Lampe).</p>` },

{ n:17, title:'Patristička terminologija', sub:'Rečnik dogme i podviga',
  vocabOnly:true,
  body:`
<p>Oci su uzeli reči iz filozofije i medicine i dali im nova, precizna značenja. Ova lekcija uvodi pojmove bez kojih nema čitanja Kapadokijaca, Maksima i Palame.</p>
<h3>Trijadologija i hristologija</h3>
<ul>
<li>${g('οὐσία')} — suština (ono što je zajedničko: <i>šta</i> je nešto). ${g('ὁμοούσιος')} = jednosuštan.</li>
<li>${g('ὑπόστασις')} — ipostas (konkretno postojanje: <i>ko</i>). Kod Kapadokijaca razlučena od ${g('οὐσία')}: ${g('μία οὐσία, τρεῖς ὑποστάσεις')}.</li>
<li>${g('πρόσωπον')} — lice; posle Halkidona sinonim ipostasi.</li>
<li>${g('φύσις')} — priroda; ${g('ἐνέργεια')} — energija, delatnost; ${g('θέλημα')} — volja.</li>
<li>${g('τρόπος ὑπάρξεως')} — način postojanja (nasuprot ${g('λόγος φύσεως')} — logos prirode): ključno razlikovanje kod Maksima.</li>
<li>${g('περιχώρησις')} — uzajamno prožimanje; ${g('ἐνυπόστατος')} — voipostasan.</li>
</ul>
<h3>Antropologija i podvig</h3>
<ul>
<li>${g('γνώμη')} — gnomička volja, lično opredeljenje (Maksim: Hristos nema γνώμη jer nema kolebanja); ${g('προαίρεσις')} — izbor; ${g('ἕξις')} — stečeno stanje, navika.</li>
<li>${g('λογισμός')} — pomisao; ${g('πάθος')} — strast; ${g('ἀπάθεια')} — bestrašće.</li>
<li>${g('νῆψις')} — trezvenost; ${g('προσοχή')} — pažnja; ${g('ἡσυχία')} — tihovanje.</li>
<li>${g('θέωσις')} — oboženje; ${g('μέθεξις')} — učestvovanje.</li>
<li>${g('οἰκονομία')} — domostroj (Božiji plan spasenja, ovaploćenje); ${g('θεολογία')} — u užem smislu učenje o Bogu u sebi (Trojici).</li>
</ul>
<p class="tip">Svi ovi pojmovi su u kartici <b>Reči</b>, lekcija 17. Za dublje značenje uvek proveravajte G. W. H. Lampe, <i>A Patristic Greek Lexicon</i> — Liddell-Scott daje klasično, a ne patrističko značenje.</p>` },
];
