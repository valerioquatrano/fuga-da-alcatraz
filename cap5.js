// Capitolo 5 «Caccia ai bug»: al rifugio Otto prova il piano di frecce per arrivare alla barca.
// Una sola freccia e' sbagliata: il bambino la tocca con la lente e sceglie quella giusta.
// Mappe: O partenza, B barca, # scoglio, ~ buca d'acqua. giusta = [posizione, direzione] (unica: verificata con un programma).
const MAPPA_TUT = {m: ['..O', 'B..', '#.~'], piano: ['sx', 'sx', 'su'], giusta: [2, 'giu']};
const QUADRI = [
  {m: ['##B', 'O..'], piano: ['dx', 'dx', 'dx'], giusta: [2, 'su']},
  {m: ['.B.', '.#~', '.O.'], piano: ['sx', 'su', 'dx', 'dx'], giusta: [2, 'su']},
  {m: ['.~~.', 'B...', '...O'], piano: ['sx', 'sx', 'sx', 'giu'], giusta: [3, 'su']},
  {m: ['~...', '#..B', '.O..'], piano: ['sx', 'su', 'su', 'dx', 'giu'], giusta: [0, 'dx']},  // da qui lo sbaglio e' prima della botta
  {m: ['...B', '.~.~', '....', 'O...'], piano: ['su', 'dx', 'su', 'dx', 'dx', 'dx'], giusta: [1, 'su']},
  {m: ['.O...', '.#...', '..~..', '...B.'], piano: ['sx', 'giu', 'dx', 'giu', 'dx', 'giu', 'sx'], giusta: [0, 'dx']},
];
const ANG = {dx: 0, su: Math.PI / 2, sx: Math.PI, giu: -Math.PI / 2};
const T = 1.6;
const LENTE = '<svg class="lente" width="46" height="46" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7" fill="#bfe6ff55" stroke="#1b1917" stroke-width="4"/><circle cx="10" cy="10" r="7" fill="none" stroke="#f6efdc" stroke-width="2"/><path d="M15 15 L22 22" stroke="#1b1917" stroke-width="5" stroke-linecap="round"/></svg>';
const LENTONA = '<svg width="150" height="190" viewBox="0 0 150 190"><circle cx="55" cy="55" r="50" fill="#bfe6ff30" stroke="#1b1917" stroke-width="11"/><circle cx="55" cy="55" r="50" fill="none" stroke="#b08a3a" stroke-width="6"/><path d="M92 92 L128 130" stroke="#1b1917" stroke-width="20" stroke-linecap="round"/><path d="M92 92 L128 130" stroke="#7a4520" stroke-width="13" stroke-linecap="round"/><g transform="translate(40 -42) rotate(180)"><path d="M0 -14 V20 M0 20 H26" stroke="#1b1917" stroke-width="17" stroke-linecap="round"/><path d="M0 -14 V20 M0 20 H26" stroke="#f1c9a5" stroke-width="11" stroke-linecap="round"/><rect x="-7" y="10" width="42" height="34" rx="11" fill="#f1c9a5" stroke="#1b1917" stroke-width="3"/><rect x="-5" y="44" width="38" height="12" rx="4" fill="#3a7bd5" stroke="#1b1917" stroke-width="3"/></g></svg>';
const SEGNO = {  // che cosa e' successo a quel passo
  '~': '<svg class="segno" width="34" height="34" viewBox="0 0 24 24"><path d="M12 2 Q20 12 19 16 A7 7 0 0 1 5 16 Q4 12 12 2 Z" fill="#59b7ff" stroke="#1b1917" stroke-width="2"/></svg>',
  '#': '<svg class="segno" width="34" height="34" viewBox="0 0 24 24"><path d="M3 20 L6 9 L12 4 L19 9 L22 20 Z" fill="#9a968b" stroke="#1b1917" stroke-width="2"/></svg>',
};

export default async function (G, daQuadro = 0) {
  const {THREE, $, tween, aspetta, muovi, muoviCam, telecamera, mat, lume, mesh, box, cil, sfera, gruppo, suono, dici, zitto, persona, cammina, salta, solido, el, svg, icoFreccia, PASSO} = G;
  const stile = document.createElement('style');
  stile.textContent = '#programma .f5{position:relative;padding:0}#programma .f5.cerca{border-color:#f6efdc}#programma .f5.presa{border-color:#ffd34d;box-shadow:0 0 0 4px #ffd34d}.f5.botta{outline:5px solid #e0473a}.f5 .lente{position:absolute;right:-18px;top:-26px}.f5.vuota{border:6px dashed #ffb000;background:#fff}.f5.vuota>svg:not(.lente){visibility:hidden}.lentona{position:absolute;top:50%;left:0;width:0;height:0;pointer-events:none;z-index:3;animation:passa 3.2s ease-in-out infinite alternate}.lentona svg{position:absolute;left:-55px;top:-55px;overflow:visible}@keyframes passa{from{left:8%}to{left:82%}}.f5 .segno{position:absolute;left:-10px;bottom:-16px}';
  document.head.append(stile);

  // ---- il mondo: l'isola a quadretti, il rifugio e la barca ----
  let M;
  function scena(Q) {
    G.nuovaScena(0x0d1a2c, 30, 70, 1.5, 1.5);
    G.mare(-.45);
    const n0 = G.S.children.length;  // da qui alla barca: figure (quadretti, scogli, buche, partenza, barca)
    const W = Q.m[0].length, H = Q.m.length;
    const P = (i, j) => [(i - (W - 1) / 2) * T, (j - (H - 1) / 2) * T];
    const cella = (i, j) => (i < 0 || j < 0 || i >= W || j >= H) ? '~' : Q.m[j][i];
    let via, barcaIn;
    const terra = [mat(0x9a8a68), mat(0x877858)];
    Q.m.forEach((riga, j) => [...riga].forEach((c, i) => {
      const [x, z] = P(i, j);
      if (c === '~') {  // buca d'acqua: cerchi chiari
        for (const [r, col] of [[.62, 0x3fa0c8], [.34, 0x9fe0f2]]) {
          const a = mesh(new THREE.TorusGeometry(r, .045, 8, 30), lume(col), x, -.36, z); a.rotation.x = Math.PI / 2;
          vivi(t => a.scale.setScalar(1 + Math.sin(t * 2.4 + r * 9) * .07));
        }
        return;
      }
      box(T - .08, .4, T - .08, terra[(i + j) % 2], x, -.2, z);
      if (c === '#') {
        const roccia = mat(0x5d6068, {flatShading: true});
        const s = mesh(new THREE.DodecahedronGeometry(.46), roccia, x, .3, z); s.scale.y = 1.15;
        mesh(new THREE.DodecahedronGeometry(.24), roccia, x + .3, .14, z + .18);
        solido('scoglio', s);
      }
      if (c === 'O') { via = [i, j]; box(T - .5, .03, T - .5, 0x8a2f2a, x, .02, z); box(T - .75, .035, T - .75, 0xb8503c, x, .022, z); }
      if (c === 'B') barcaIn = [i, j];
    }));
    // la barca sta in acqua, attaccata al quadretto d'arrivo
    const [bi, bj] = barcaIn, lato = bi === W - 1 ? [1, 0] : bi === 0 ? [-1, 0] : bj === 0 ? [0, -1] : [0, 1];
    const [mx, mz] = P(bi, bj);
    for (let k = -2; k <= 2; k++) box(lato[0] ? T - .3 : .24, .03, lato[0] ? .24 : T - .3, 0x6e4a2c, mx + (lato[0] ? 0 : k * .27), .02, mz + (lato[0] ? k * .27 : 0));
    const barca = G.nave(2.1, .9, .34, {x: mx + lato[0] * 1.45, y: -.2, z: mz + lato[1] * 1.45, remi: false}).g;
    barca.rotation.y = lato[0] ? Math.PI / 2 : 0;
    box(.07, 1.5, .07, 0x3a2416, .1, .8, 0, barca); const tela = gruppo(.1, .72, 0, barca); tela.rotation.y = -barca.rotation.y; G.vela(.75, .8, 1, tela); const faretto = sfera(.11, lume(0xffd58a), .1, 1.62, 0, barca);
    const lb = new THREE.PointLight(0xffc27a, 9, 5); lb.position.set(0, 1.2, .4); barca.add(lb);
    vivi(t => { barca.position.y = -.2 + Math.sin(t * 2.1) * .05; barca.rotation.z = Math.sin(t * 1.7) * .05; });
    G.S.children.slice(n0).forEach(G.figura);
    // il rifugio di pietra, su uno scoglio dietro l'isola, col fuoco acceso
    const rx = -(W / 2) * T - 1.7, rz = -(H / 2) * T - .4;
    box(3, .4, 2.2, mat(0x6d665a, {flatShading: true}), rx, -.3, rz);
    solido('rifugio', box(1.7, 1.2, 1.1, G.pietre(32, 1, 1), rx - .3, .5, rz - .3));
    const tetto = cil(0, 1.45, .8, 0x5a3027, rx - .3, 1.5, rz - .3, G.S, 4); tetto.rotation.y = Math.PI / 4;
    box(.5, .8, .05, lume(0xffc866), rx - .3, .3, rz + .27);
    const fuoco = cil(0, .18, .4, lume(0xff9a3c), rx + 1, .12, rz + .4); const lf = new THREE.PointLight(0xff9a3c, 9, 5); lf.position.set(rx + 1, .7, rz + .6); G.S.add(lf);
    vivi(t => { fuoco.scale.y = 1 + Math.sin(t * 9) * .2; lf.intensity = 9 + Math.sin(t * 11) * 2; });
    const luna = new THREE.DirectionalLight(0xffe2b8, .9); luna.position.set(3, 7, 6); G.S.add(luna);
    sfera(.7, lume(0xfff3cf), (W / 2) * T + 2.6, .6, -(H / 2) * T - 5);
    const [ox, oz] = P(...via);
    const otto = persona(ox, oz, {k: .85, ry: .2});
    const d = Math.max(H * T * 1.55 + 5.2, W * T * .8 + 5.5), meta = [.15, 0, .15];
    const vista = [[meta[0], d * .97, meta[2] + d * .32], meta];
    telecamera(...vista, 40);
    M = {Q, W, H, P, cella, via, otto, barca, faretto, ox, oz, vista, lato, rifugio: [rx, rz], orme: []};
  }
  const vivi = f => G.vivi.push(f);

  // le frecce gialle per terra: la strada che Otto ha fatto davvero
  const punta = G.tela(128, 128, c => { c.fillStyle = '#ffd34d'; c.strokeStyle = '#1b1917'; c.lineWidth = 8; c.beginPath(); for (const p of [[14, 48], [70, 48], [70, 22], [116, 64], [70, 106], [70, 80], [14, 80]]) c.lineTo(...p); c.closePath(); c.fill(); c.stroke(); });
  function orma(i, j, d) {
    const [x, z] = M.P(i, j);
    const m = mesh(new THREE.PlaneGeometry(.75, .75), new THREE.MeshBasicMaterial({map: punta, transparent: true, depthWrite: false}), x + PASSO[d][0] * T / 2, .09, z + PASSO[d][1] * T / 2);
    m.rotation.set(-Math.PI / 2, 0, ANG[d]); M.orme.push(m);
  }
  const pulisci = () => { M.orme.forEach(m => m.visible = false); M.orme = []; };

  // ---- la fila di frecce ----
  const VIA = '<svg width="46" height="46" viewBox="0 0 24 24"><path d="M7 4 L20 12 L7 20 Z" fill="#fff"/></svg>';
  function fila(piano, {presa = null, tocca = null, via = null, vuota = false} = {}) {
    const P = $('programma'); P.innerHTML = '';
    piano.forEach((d, k) => {
      const b = el('blocco blu f5 corpo f5-' + k + (tocca ? ' cerca' : '') + (presa === k ? ' presa' : '') + (presa === k && vuota ? ' vuota' : ''), icoFreccia(d) + (presa === k ? LENTE : ''), P, tocca ? () => tocca(k) : null);
      b.style.cursor = tocca ? 'pointer' : 'default';
    });
    const v = el('tondo' + (via ? ' acceso' : ''), VIA, P, via);
    v.id = 'via'; v.disabled = !via;
    P.style.position = 'relative';
    if (tocca && presa === null) P.insertAdjacentHTML('beforeend', '<span class="lentona">' + LENTONA + '</span>');
    $('piano').style.display = 'flex';
  }

  // ---- Otto prova il piano: si ferma dove va male ----
  async function prova(piano) {
    pulisci(); $('scelte').innerHTML = ''; fila(piano);
    let [i, j] = M.via;
    const otto = M.otto, blocchi = [...$('programma').querySelectorAll('.f5')];
    for (let k = 0; k < piano.length; k++) {
      const d = piano[k], ni = i + PASSO[d][0], nj = j + PASSO[d][1], c = M.cella(ni, nj), [x, z] = M.P(ni, nj);
      blocchi[k].classList.add('ora'); orma(i, j, d);
      if (c === '#') {
        const a = otto.g.position.clone();
        await cammina(otto, a.x + (x - a.x) * .3, a.z + (z - a.z) * .3, .35);
        suono('errore'); const s = stelle(otto.g.position);
        await tween(.7, q => { otto.g.position.x = a.x + (x - a.x) * (.3 - .25 * Math.min(1, q * 2)); otto.g.position.z = a.z + (z - a.z) * (.3 - .25 * Math.min(1, q * 2)); otto.g.position.y = Math.sin(q * Math.PI) * .5; otto.testa.rotation.z = Math.sin(q * 22) * .4 * (1 - q); });
        await s; blocchi[k].classList.remove('ora'); blocchi[k].classList.add('botta'); blocchi[k].insertAdjacentHTML('beforeend', SEGNO['#']);
        return {ok: false, k, tipo: '#'};
      }
      await cammina(otto, x, z, .5); i = ni; j = nj;
      blocchi[k].classList.remove('ora');
      if (c === '~') {
        suono('errore'); const s = scoppio(x, -.2, z, [0x9fe0f2, 0x3fa0c8], 16, 1);
        await tween(.6, q => { otto.g.position.y = -1 * q; otto.bracci.forEach((b, n) => b.rotation.z = (n ? 1 : -1) * (.2 + q * 2.4)); });
        await s; blocchi[k].classList.add('botta'); blocchi[k].insertAdjacentHTML('beforeend', SEGNO['~']);
        return {ok: false, k, tipo: '~'};
      }
    }
    const ok = M.cella(i, j) === 'B';
    if (!ok) { suono('errore'); await tween(1, q => otto.testa.rotation.y = Math.sin(q * Math.PI * 4) * .8); }
    return {ok, k: piano.length, tipo: ''};
  }
  async function torna() {  // con un salto torna alla partenza (le frecce per terra restano)
    const a = M.otto.g.position.clone();
    await tween(.7, q => { M.otto.g.position.set(a.x + (M.ox - a.x) * q, a.y * (1 - q) + Math.sin(q * Math.PI) * 1.6, a.z + (M.oz - a.z) * q); });
    M.otto.g.position.set(M.ox, 0, M.oz); M.otto.g.rotation.set(0, .2, 0); M.otto.testa.rotation.set(0, 0, 0); M.otto.riposo(); suono('passo', .8);
  }

  // ---- effetti ----
  function scoppio(x, y, z, colori, n = 20, forza = 1.6) {
    const pezzi = Array.from({length: n}, (_, i) => sfera(.07, lume(colori[i % colori.length]), x, y, z));
    return tween(.9, q => pezzi.forEach((p, i) => {
      const a = i / n * Math.PI * 2, r = forza * (.6 + (i % 3) * .25);
      p.position.set(x + Math.cos(a) * r * q, y + forza * 1.6 * q - 2 * forza * q * q + (i % 4) * .08, z + Math.sin(a) * r * q);
      p.scale.setScalar(1 - q * .8); p.visible = q < .98;
    }), k => k);
  }
  function stelle(p) {  // le stelline della botta
    const s = [0, 1, 2].map(() => mesh(new THREE.OctahedronGeometry(.11), lume(0xffd34d), p.x, 2, p.z)), x = p.x, z = p.z;
    return tween(1.2, q => s.forEach((m, i) => { const a = q * 9 + i * 2.1; m.position.set(x + Math.cos(a) * .4, 1.85, z + Math.sin(a) * .4); m.visible = q < .98; }), k => k);
  }
  const fuochi = async n => { for (let i = 0; i < n; i++) { suono(i % 2 ? 'campana' : 'giusto', .25); scoppio(((i * 37) % 7 - 3) * .9, 2.2 + (i % 3) * .4, ((i * 13) % 5 - 2) * .7, [[0xffd34d, 0xfff3cf], [0xff6b5a, 0xffd34d], [0x6fdc6a, 0x9fe0f2]][i % 3], 22, 1.4); await aspetta(.22); } };
  const balla = sec => tween(sec, q => { M.otto.g.rotation.y = q * Math.PI * 4; M.otto.g.position.y = Math.abs(Math.sin(q * Math.PI * 6)) * .5; M.otto.bracci.forEach((b, n) => b.rotation.z = (n ? 1 : -1) * (1.6 + Math.sin(q * 30) * .9)); });
  const saltaBarca = async () => {
    const a = M.otto.g.position.clone(), b = M.barca.position;
    await tween(.6, q => M.otto.g.position.set(a.x + (b.x - a.x) * q, Math.sin(q * Math.PI) * 1 + .05 * q, a.z + (b.z - a.z) * q));
    M.otto.g.rotation.set(0, Math.PI / 2, 0); M.otto.g.position.x -= .2; if (M.barca.rotation.y) M.otto.g.position.z += .4; M.otto.siedi(); suono('passo', 1);
  };
  const {premio, poi, scintille, scintilleSu, pollice, applaude, annuisce, berretto} = G.PR;
  const PREMI = [  // il premio cresce a ogni quadro (EIN-3106); alla fine Otto e' seduto in barca
    () => premio('5.1', async () => { await Promise.all([scintilleSu(M.otto, 2, 0xffd34d, .6, .5), poi(.5, () => pollice(M.otto, .7))]); }),
    () => premio('5.2', async () => { await annuisce(M.otto, .6); suono('giusto', .5); await scintilleSu(M.otto, 3, 0x6fdc6a, .8, .5); }),
    () => premio('5.3', async () => {  // si mette a posto il berretto con un colpetto
      const o = M.otto, b = berretto(o), y = b.position.y;
      await tween(1.2, k => { const s = Math.sin(k * Math.PI); o.bracci[1].rotation.z = .2 + s * 2.6; o.bracci[1].rotation.x = -s * .5; });
      await tween(.5, k => b.position.y = y + Math.sin(k * Math.PI) * .12); b.position.y = y; G.PR.braccia0(o); suono('passo', .7); await aspetta(.3);
    }),
    () => premio('5.4', async () => {  // le stelline saltano in fila come un trenino, poi Otto batte le mani
      const p = M.otto.g.position;
      for (const [s, dx] of [[0, -1.2], [.5, 0], [1, 1.2]]) poi(s, () => { suono('passo', .6); scintille(p.x + dx, 1.2, p.z + .6, 2, 0xffd34d, .55, .3, .6); });
      await aspetta(1.5); await applaude(M.otto, .7);
    }),
    () => premio('5.5', async () => {  // la lanterna della barca si accende, stelline, campana piano
      const f = M.faretto; await tween(.8, k => f.scale.setScalar(1 + k * 1.4)); suono('giusto', .5);
      await Promise.all([G.esulta(M.otto, 1), scintille(M.barca.position.x, 1.9, M.barca.position.z, 5, [0xffd34d, 0xfff3cf], 1, .8)]);
      suono('campana', .35);
    }),
    () => premio('5.6', async () => {  // il piu' grande: stelle che volano in cielo, Otto salta in barca e applaude seduto sotto le stelline
      const p = M.otto.g.position;
      await Promise.all([scintille(p.x, 1.5, p.z, 8, [0xffd34d, 0xffffff, 0x7fd0ff], 1.2, 1, 2.5), poi(.2, saltaBarca)]);
      suono('campana');
      await Promise.all([applaude(M.otto, 1, 6), scintille(M.barca.position.x, 2.6, M.barca.position.z, 14, [0xffd34d, 0xff9ad5, 0x6fdc6a, 0xffffff], 1, 1.6, -.6), poi(.8, () => suono('campana', .6))]);
      await scintilleSu(M.otto, 4, 0xffd34d, .4, .6);
    }),
  ];

  // ---- il bambino tocca la freccia sbagliata, sceglie quella giusta e preme il verde ----
  function chiedi(Q) {
    return new Promise(ok => {
      let k = null, dir = null;
      const rifai = () => {
        scelto = {k, dir};
        const piano = [...Q.piano]; if (dir) piano[k] = dir;
        fila(piano, {presa: k, vuota: !dir, tocca: n => { k = n; dir = null; suono('passo', .9); rifai(); dici('c5_scegli'); }, via: dir ? () => { $('scelte').innerHTML = ''; ok({k, dir, piano}); } : null});
        const C = $('scelte'); C.innerHTML = ''; C.style.visibility = 'visible';
        if (k !== null && !dir) ['su', 'giu', 'sx', 'dx'].filter(d => d !== Q.piano[k]).forEach(d => el('blocco blu dir-' + d, icoFreccia(d), C, () => { dir = d; suono('passo', .9); rifai(); dici('c5_via'); }));
      };
      rifai();
    });
  }

  let scelto = {};
  function prossimo(Q) {  // l'aiuto: la freccia sbagliata, poi il verso giusto, poi Via
    const [k, dir] = Q.giusta;
    if (scelto.k !== k || (scelto.dir && scelto.dir !== dir)) return $('programma').querySelector('.f5-' + k);
    if (!scelto.dir) return $('scelte').querySelector('.dir-' + dir);
    const via = $('via'); return via && !via.disabled ? via : null;
  }

  // prova il piano sbagliato, poi torna al via
  async function sbagliato(Q) {
    dici('c5_prova'); await aspetta(.8);
    const r = await prova(Q.piano);
    dici(r.tipo === '#' ? 'c5_scoglio' : 'c5_acqua');
    await aspetta(1.2);
    await torna();
    return r;
  }

  async function quadro(i) {
    const Q = QUADRI[i];
    await G.dissolvi(() => { scena(Q); $('piano').style.display = 'none'; $('scelte').innerHTML = ''; G.contatore(i); });
    window.C5 = {quadro: i, giusta: Q.giusta, piano: Q.piano, pronto: false};
    const r = await sbagliato(Q);
    if (r.k > Q.giusta[0]) dici('c5_prima');
    for (let errori = 0;; errori++) {
      const scelta = chiedi(Q); window.C5.pronto = true;
      const basta = G.aiutante(() => prossimo(Q), errori);
      const s = await scelta; basta(); window.C5.pronto = false; zitto();
      if ((await prova(s.piano)).ok) break;
      dici('c5_no'); dici(s.k === Q.giusta[0] ? 'c5_sp_verso' : 'c5_sp_altra');
      await aspetta(2);
      await torna();
      pulisci();  // tornano le frecce per terra del piano da correggere
      let [a, b] = M.via;
      for (const d of Q.piano) { orma(a, b, d); a += PASSO[d][0]; b += PASSO[d][1]; if (M.cella(a, b) === '#' || M.cella(a, b) === '~') break; }
    }
    G.contatore(i + 1); suono('giusto');
    dici(['c5_ok1', 'c5_ok2', 'c5_ok3'][i % 3]); dici('c5_sp_ok');
    await PREMI[i]();
    await G.avanti(); zitto(); $('piano').style.display = 'none';
  }

  if (daQuadro === 'sfondo') { scena(QUADRI[5]); stile.remove(); return; }  // solo il mondo, per window.__sfondo
  // ---- apertura in prima persona, poi il gioco risolve da solo ----
  if (!daQuadro) {
    await G.dissolvi(() => {
      scena(MAPPA_TUT); $('livelli').innerHTML = ''; $('piano').style.display = 'none';
      const [rx, rz] = M.rifugio; M.otto.g.position.set(rx + .55, -.1, rz + .7); M.otto.g.rotation.y = .1;
      telecamera([rx + 1.6, 3, rz + 5.6], [rx + .2, .8, rz], 40);
    });
    const a = dici('c5_i1'); await salta(M.otto, .35, .4); await a;
    const b = dici('c5_i2'); await muoviCam(2, ...M.vista); await scoppio(M.barca.position.x, 1.5, M.barca.position.z, [0xffd34d, 0xfff3cf], 16, .8); await b;
    const [rx, rz] = M.rifugio; const c = dici('c5_i3');
    fila(MAPPA_TUT.piano); $('piano').style.pointerEvents = 'none';
    await cammina(M.otto, rx + 1.6, rz + 1.4, .5); await muovi(M.otto.g, .6, M.ox, 0, M.oz); await c;
    const d = dici('c5_i4'); await salta(M.otto, .3, .4); await d;
    M.otto.g.rotation.set(0, .2, 0);
    await dici('c5_bug');

    // tutorial
    const g = dici('c5_guarda'); await aspetta(1);
    await prova(MAPPA_TUT.piano); await g;
    await dici('c5_acqua'); await torna();
    const scelta = chiedi(MAPPA_TUT); $('piano').style.pointerEvents = 'none';
    const [k, dir] = MAPPA_TUT.giusta;
    $('mano').style.left = '50%'; $('mano').style.top = '50%';
    const l = dici('c5_lente'); await G.manoSu($('programma').querySelector('.f5-' + k)); await l;
    const h = dici('c5_cambio'); await G.manoSu($('scelte').querySelector('.dir-' + dir)); await h;
    await G.manoSu($('via'));
    const s = await scelta; await prova(s.piano); suono('giusto'); await PREMI[0]();
    await aspetta(.6); $('piano').style.display = 'none'; $('piano').style.pointerEvents = 'auto';
    await dici('tocca');
  }
  for (let i = daQuadro; i < QUADRI.length; i++) { G.segnaPunto(5, i); await quadro(i); }
  await dici('c5_fine'); zitto(); $('livelli').innerHTML = ''; $('scelte').innerHTML = '';
  stile.remove();
}
