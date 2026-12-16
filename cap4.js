// Capitolo 4 «La fuga»: la porta cigola, l'isola di notte a quadretti, le frecce in fila e poi Via.
// Mappe di Anna Maria (EIN-2858, verificate); al posto dei gabbiani ci sono gli scogli (niente animali).
// [colonne, righe, via, barca, ostacoli, soluzione]  P = buca d'acqua, G = guardia, S = scoglio, F = luce del faro
const MAPPE = [
  {c: 4, r: 3, via: [0, 0], barca: [3, 1], ost: 'P10 G22', sol: 'giu dx dx dx', frase: 'c4_q1'},
  {c: 4, r: 4, via: [0, 0], barca: [3, 1], ost: 'F10 P21 S02', sol: 'giu dx giu dx dx su', frase: 'c4_q2'},
  {c: 5, r: 4, via: [0, 1], barca: [4, 2], ost: 'F10 G31 S32 P33', sol: 'dx dx su dx dx giu giu', frase: 'c4_q3'},
  {c: 5, r: 5, via: [0, 0], barca: [4, 2], ost: 'F10 F31 P32 S33 G43', sol: 'giu dx dx su dx dx giu giu', frase: 'c4_q4'},
  {c: 6, r: 4, via: [0, 3], barca: [5, 0], ost: 'S00 G30 F41 P12 G22 P23', sol: 'su su dx dx dx giu dx dx su su', frase: 'c4_q5'},
  {c: 6, r: 5, via: [0, 3], barca: [5, 4], ost: 'P31 G41 P02 F12 F32 S33 S44', sol: 'dx dx su su su dx dx dx giu giu giu giu', frase: 'c4_q6'},
];
const PROVA_UNO = {c: 3, r: 3, via: [0, 1], barca: [2, 1], ost: 'S11', sol: 'su dx dx giu'};
const T = 1.35;  // lato di un quadretto

export default async function (G, daQuadro = 0) {
  const {THREE, $, tween, aspetta, muovi, muoviCam, telecamera, mat, lume, mesh, box, cil, sfera, gruppo, tela, pietre, suono, dici, zitto, persona, cammina, salta, solido, el, icoFreccia, PASSO} = G;
  const stile = document.createElement('style');
  stile.textContent = '#piano .blocco.passo4{width:64px;height:64px;border-radius:16px}#piano .passo4 svg{width:44px;height:44px}#piano .passo4.ora{box-shadow:0 0 0 4px #ffd34d,0 0 22px #ffd34d}';
  document.head.append(stile);

  // ---- l'isola ----
  let M;
  const piatto = (w, h, m, x, y, z, p) => { const o = mesh(new THREE.PlaneGeometry(w, h), m, x, y, z, p); o.rotation.x = -Math.PI / 2; return o; };
  const velo = (colore, opacity) => new THREE.MeshBasicMaterial({color: colore, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide});

  function inquadra(Q) {  // tutta la griglia sta fra la nuvoletta in alto e le frecce in basso
    const c = new THREE.PerspectiveCamera(36, innerWidth / innerHeight, .1, 200), e = 50 * Math.PI / 180, v = new THREE.Vector3();
    const punti = [];
    for (const x of [-Q.c * T / 2, Q.c * T / 2]) for (const z of [-Q.r * T / 2, Q.r * T / 2]) for (const y of [-.2, 1.2]) punti.push([x, y, z]);
    for (let d = 6; d < 40; d += .25) for (let tz = -1; tz < 6; tz += .1) {
      c.position.set(0, Math.sin(e) * d, tz + Math.cos(e) * d); c.lookAt(0, 0, tz); c.updateMatrixWorld();
      if (punti.every(p => { v.set(...p).project(c); return Math.abs(v.x) < .92 && v.y < .7 && v.y > -.44; })) return [[0, Math.sin(e) * d, tz + Math.cos(e) * d], [0, 0, tz]];
    }
    return [[0, 14, 12], [0, 0, 2]];
  }

  function barchetta(x, z) {
    const {g: b, remi} = G.nave(1.8, 1, .36, {x, y: .12, z, pagliolo: 0x9a6a38, colori: [0xa86c34, 0x8f5a2a, 0xc0452f], luce: 0x2a1a0c});
    cil(.025, .025, .8, 0x3a2416, -.64, .6, -.16, b); sfera(.09, lume(0xffd58a), -.64, 1.04, -.16, b);
    return {g: b, remi};
  }

  function isola(Q, opz = {}) {
    G.nuovaScena(0x0a1b2c, 40, 90, 1.7, 1.5);
    G.mare(-.42);
    const n0 = G.S.children.length;  // da qui: figure (l'isola a quadretti e tutto cio' che c'e' sopra)
    const P = (i, j) => [(i - (Q.c - 1) / 2) * T, (j - (Q.r - 1) / 2) * T];
    box(Q.c * T + .24, .3, Q.r * T + .24, 0x4a4036, 0, -.3, 0);
    for (let i = 0; i < Q.c; i++) for (let j = 0; j < Q.r; j++) { const [x, z] = P(i, j); box(T - .07, .24, T - .07, (i + j) % 2 ? 0x8d7f62 : 0xa39474, x, -.12, z); }
    const ost = {};
    const lampo = [];
    for (const o of Q.ost.split(' ')) {
      const tipo = o[0], i = +o[1], j = +o[2], [x, z] = P(i, j), k = i + ',' + j, dati = ost[k] = {tipo, x, z};
      if (tipo === 'P') {  // buca d'acqua
        const orlo = mesh(new THREE.TorusGeometry(.47, .09, 8, 26), mat(0x3d3228), x, .02, z); orlo.rotation.x = Math.PI / 2;
        const acqua = mesh(new THREE.CircleGeometry(.47, 28), lume(0x2f8fd6), x, .025, z); acqua.rotation.x = -Math.PI / 2;
        const onda = mesh(new THREE.RingGeometry(.2, .25, 28), velo(0xcdeeff, .8), x, .032, z); onda.rotation.x = -Math.PI / 2;
        G.vivi.push(t => { const f = (t * .6 + i * .3) % 1; onda.scale.setScalar(.4 + f * 1.4); onda.material.opacity = .9 * (1 - f); });
      } else if (tipo === 'S') {  // scogli
        const g = gruppo(x, 0, z), roccia = mat(0x6d7580, {flatShading: true, emissive: 0x14181e});
        for (const [dx, dz, r, s] of [[-.1, -.05, .34, 1.5], [.2, .12, .24, 1.2], [-.2, .22, .17, 1]]) { const m = mesh(new THREE.DodecahedronGeometry(r), roccia, dx, r * s * .6, dz, g); m.scale.y = s; m.rotation.y = dx * 7; }
        solido('scoglio', g); dati.g = g;
      } else if (tipo === 'G') {  // guardia che dorme in piedi
        const p = G.guardia('b', x, z); p.g.scale.setScalar(.6); p.palpebre(0);
        const zz = [0, 1].map(n => mesh(new THREE.PlaneGeometry(.34, .34), new THREE.MeshBasicMaterial({map: tela(64, 64, c => { c.fillStyle = '#fff6df'; c.font = '900 58px Arial'; c.fillText('z', 14, 50); }), transparent: true, depthWrite: false}), x, 1.8, z));
        dati.p = p; dati.zz = zz; dati.dorme = true;
        G.vivi.push(t => { if (dati.dorme) p.testa.rotation.x = -.45 + Math.sin(t * 1.6) * .1; zz.forEach((m, n) => { const f = (t * .45 + n / 2) % 1; m.visible = dati.dorme; m.position.set(x + .25 + f * .35, 1.55 + f * .7, z); m.scale.setScalar(.6 + f * .7); }); });
      } else {  // la luce del faro sul quadretto
        const luce = mesh(new THREE.CircleGeometry(.6, 30), velo(0xffe81f, .9), x, .02, z); luce.rotation.x = -Math.PI / 2;
        dati.luce = luce; lampo.push({x, z, luce});
      }
    }
    if (lampo.length || opz.faro) {
      const fx = -Q.c * T / 2 - 2, fz = -Q.r * T / 2 + .3, k = .6;
      cil(.9, 1.1, .4, 0x55504a, fx, -.2, fz); G.faro(fx, fz, k);
      const alto = new THREE.Vector3(fx, 3.75 * k, fz);
      for (const l of lampo) {  // il fascio parte dalla lampada e finisce proprio sul quadretto
        const verso = alto.clone().sub(new THREE.Vector3(l.x, 0, l.z));
        const cono = mesh(new THREE.CylinderGeometry(.05, .55, verso.length(), 24, 1, true), velo(0xffe9a0, .13), (fx + l.x) / 2, 3.75 * k / 2, (fz + l.z) / 2);
        cono.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), verso.normalize()); l.cono = cono;
        G.vivi.push(t => l.luce.scale.setScalar(1 + Math.sin(t * 3) * .06));
      }
    }
    const [bx, bz] = P(...Q.barca), [sx, sz] = P(...Q.via);
    const barca = barchetta(bx, bz);
    const segno = mesh(new THREE.RingGeometry(.64, .76, 4, 1, Math.PI / 4), velo(0x6fdc6a, .9), bx, .02, bz); segno.rotation.x = -Math.PI / 2; segno.scale.setScalar(1.15);
    piatto(T - .2, T - .2, velo(0xffffff, .28), sx, .012, sz);
    const otto = persona(sx, sz, {ry: .5, k: .8});
    G.figure(n0);
    if (!opz.senzaCamera) telecamera(...inquadra(Q), 36);
    M = {Q, P, ost, otto, barca, lampo, bx, bz, sx, sz, pos: [...Q.via]};
  }

  // ---- le frecce in fila e il Via ----
  const DIR = ['su', 'giu', 'sx', 'dx'];
  function chiedi(messe) {  // risolve quando il bambino preme Via
    return new Promise(ok => {
      const disegna = () => {
        const P = $('programma'), C = $('scelte'); P.innerHTML = ''; C.innerHTML = ''; C.style.visibility = 'visible';
        messe.forEach((k, i) => el('blocco passo4 ' + (k ? 'blu' : 'vuoto'), k ? icoFreccia(k) : '', P, () => { if (messe[i]) { messe[i] = null; disegna(); } }));
        DIR.forEach(k => el('blocco blu freccia-' + k, icoFreccia(k), C, () => { const i = messe.indexOf(null); if (i >= 0) { messe[i] = k; suono('passo', .7); disegna(); } }));
        const pieno = messe.every(Boolean);
        const via = el('tondo' + (pieno ? ' acceso' : ''), '<svg width="46" height="46" viewBox="0 0 24 24"><path d="M7 4 L20 12 L7 20 Z" fill="#fff"/></svg>', C, () => ok(messe));
        via.id = 'via'; via.disabled = !pieno; via.style.marginLeft = '28px';
        $('piano').style.display = 'flex';
      };
      disegna();
    });
  }

  function prossimo(messe, sol) {  // l'aiuto: freccia sbagliata da togliere, poi quella da mettere, poi Via
    const storta = messe.findIndex((k, i) => k && k !== sol[i]);
    if (storta >= 0) return $('programma').children[storta];
    const buco = messe.indexOf(null);
    if (buco >= 0) return $('scelte').querySelector('.freccia-' + sol[buco]);
    const via = $('via'); return via && !via.disabled ? via : null;
  }

  // ---- Otto segue le frecce: torna 'ok' oppure il guaio ----
  async function esegui(messe) {
    const {Q, P, otto, ost} = M, blocchi = [...$('programma').children];
    $('scelte').style.visibility = 'hidden'; zitto();
    let [i, j] = Q.via;
    for (let n = 0; n < messe.length; n++) {
      const [di, dj] = PASSO[messe[n]], a = i + di, b = j + dj, [x, z] = P(i, j), [x1, z1] = P(a, b);
      blocchi[n].classList.add('ora');
      const fuori = a < 0 || b < 0 || a >= Q.c || b >= Q.r, o = ost[a + ',' + b];
      if (fuori) return {guaio: 'mare', n, x: x1, z: z1};
      if (o) {
        const quanto = o.tipo === 'S' ? .3 : o.tipo === 'G' ? .4 : 0;  // contro scogli e guardia si ferma prima
        if (quanto) await cammina(otto, x + (x1 - x) * quanto, z + (z1 - z) * quanto, .35);
        return {guaio: {P: 'buca', G: 'guardia', S: 'scoglio', F: 'faro'}[o.tipo], n, o, x: x1, z: z1, da: [x, z]};
      }
      await cammina(otto, x1, z1, .45); i = a; j = b;
      blocchi[n].classList.remove('ora');
      if (i === Q.barca[0] && j === Q.barca[1] && n === messe.length - 1) return {guaio: null};
    }
    return {guaio: 'corto', n: messe.length};
  }

  function spruzzi(x, z, colore = 0xbfe6ff, quante = 14) {
    const gocce = Array.from({length: quante}, () => sfera(.07, lume(colore), x, .1, z));
    return tween(1, k => gocce.forEach((g, n) => { const a = n / quante * Math.PI * 2, r = .2 + k * .9; g.position.set(x + Math.cos(a) * r, Math.max(.02, Math.sin(k * Math.PI) * (.8 + (n % 3) * .35)), z + Math.sin(a) * r); g.scale.setScalar(1 - k * .7); g.visible = k < 1; }));
  }

  // le scenette buffe: succedono solo dopo l'errore
  const GUAI = {
    async buca(e) {
      const {otto} = M;
      await tween(.4, k => { otto.g.position.x = e.da[0] + (e.x - e.da[0]) * k; otto.g.position.z = e.da[1] + (e.z - e.da[1]) * k; otto.g.position.y = Math.sin(k * Math.PI) * .7; });
      suono('errore'); spruzzi(e.x, e.z);
      await tween(.6, k => { otto.g.position.y = -.9 * k; });
      await aspetta(.4); spruzzi(e.x, e.z, 0xbfe6ff, 8);
      await tween(1, k => { otto.g.position.y = -.9 + .5 * k + Math.sin(k * Math.PI * 4) * .08; otto.testa.rotation.z = Math.sin(k * 25) * .4; });
    },
    async mare(e) {
      const {otto} = M;
      const da = [otto.g.position.x, otto.g.position.z];
      otto.g.rotation.y = Math.atan2(e.x - da[0], e.z - da[1]);
      await tween(.6, k => { otto.g.position.x = da[0] + (e.x - da[0]) * k; otto.g.position.z = da[1] + (e.z - da[1]) * k; otto.g.position.y = Math.sin(k * Math.PI) * .8 - .7 * k; });
      suono('errore'); spruzzi(e.x, e.z);
      await tween(1.2, k => { otto.g.position.y = -.7 + Math.sin(k * Math.PI * 4) * .14; otto.bracci.forEach((b, i) => b.rotation.z = (i ? 1 : -1) * (2.3 + Math.sin(k * 30) * .4)); });
    },
    async guardia(e) {
      const {otto} = M, p = e.o.p; e.o.dorme = false; suono('errore');
      p.palpebre(1); p.testa.rotation.x = -.35; p.g.rotation.y = Math.atan2(otto.g.position.x - e.x, otto.g.position.z - e.z);
      suono('campana', .6);
      await Promise.all([salta(p, .7, .5), salta(otto, .5, .5)]);
      await tween(1, k => { p.bracci[1].rotation.x = -1.6; p.bracci[1].rotation.z = .2; otto.testa.rotation.z = Math.sin(k * 30) * .35 * (1 - k); });
    },
    async scoglio() {
      const {otto} = M; suono('errore');
      const stelle = [0, 1, 2].map(() => mesh(new THREE.OctahedronGeometry(.11), lume(0xffe14d), 0, 2, 0));
      const x = otto.g.position.x, z = otto.g.position.z;
      await tween(1.8, k => {
        const giu = Math.min(1, k * 3);
        otto.g.position.set(x, -.25 * giu, z); otto.testa.rotation.z = Math.sin(k * 14) * .35; otto.corpo.rotation.x = -.25 * giu;
        stelle.forEach((s, n) => { const a = k * 9 + n * 2.1; s.position.set(x + Math.cos(a) * .42, 1.45 + Math.sin(a * 2) * .06, z + Math.sin(a) * .42); });
      });
      stelle.forEach(s => s.visible = false);
    },
    async faro(e) {
      const {otto} = M;
      await cammina(otto, e.x, e.z, .4);
      suono('errore'); suono('campana', .7);
      const l = M.lampo.find(q => q.luce === e.o.luce);
      await tween(1.6, k => { const rosso = Math.floor(k * 8) % 2; l.luce.material.color.set(rosso ? 0xff5540 : 0xffe81f); l.cono.material.color.set(rosso ? 0xff5540 : 0xffe9a0); l.cono.material.opacity = .28; otto.g.position.y = Math.abs(Math.sin(k * Math.PI * 4)) * .25; otto.bracci.forEach((b, i) => b.rotation.z = (i ? 1 : -1) * 2.6); });
    },
    async corto() {
      const {otto} = M; suono('errore');
      otto.g.rotation.y = 0;
      await tween(1.4, k => { otto.testa.rotation.y = Math.sin(k * Math.PI * 4) * .6; otto.bracci[1].rotation.x = -2.6 - Math.sin(k * 30) * .15; });
    },
  };

  // il premio cresce di quadro in quadro (EIN-3106); in barca Otto sta sempre seduto
  const {premio, poi, scintille, scintilleSu, pollice, saluta} = G.PR;
  async function sale() {  // Otto si siede sul bordo e scivola seduto in barca
    const {otto, bx, bz} = M; otto.g.rotation.y = Math.PI / 2;
    await salta(otto, .5, .45); otto.g.position.set(bx - .05, .17, bz); otto.siedi(); suono('passo', .8);
  }
  async function rema(volte, avanti) {
    const {otto, barca, bz} = M, x = barca.g.position.x;
    await tween(volte * .5, k => {
      barca.g.position.x = x + avanti * k; barca.g.position.y = .12 + Math.sin(k * Math.PI * volte * 2) * .04;
      otto.g.position.set(barca.g.position.x - .05, barca.g.position.y + .05, bz);
      barca.remi.forEach(r => r.rotation.y = Math.sin(k * Math.PI * volte * 2) * .6);
      otto.bracci.forEach(b => b.rotation.x = -.8 - Math.sin(k * Math.PI * volte * 2) * .4);
    }, k => k);
    G.PR.braccia0(otto);
  }
  const acqua = (n, col = [0xffd34d, 0x7fd0ff, 0xffffff]) => scintille(M.barca.g.position.x, .5, M.bz, n, col, .8, 1.1, .3);
  const FESTE = [
    () => premio('4.1', async () => { suono('giusto'); scintilleSu(M.otto, 2, 0xffd34d, .6, .5); await aspetta(.5); await salta(M.otto, .3, .45); suono('passo', .6); await aspetta(.25); }),
    () => premio('4.2', async () => { await pollice(M.otto, .6); suono('giusto'); await scintilleSu(M.otto, 3, 0xffe9a8, .8, .6); }),
    () => premio('4.3', async () => { await aspetta(.3); await sale(); await aspetta(.6); suono('giusto'); await saluta(M.otto, .6); }),
    () => premio('4.4', async () => { suono('giusto'); await sale(); for (const s of [.5, 1]) poi(s, () => suono('passo', .6)); await rema(2, .8); await acqua(4); }),
    () => premio('4.5', async () => { suono('giusto'); await sale(); await rema(1, .4); suono('campana', .35); await Promise.all([saluta(M.otto, .9, true), acqua(5)]); }),
    () => premio('4.6', async () => {  // il piu' grande: la barca salpa nel mare con pioggia di scintille e Otto seduto saluta
      suono('giusto'); await sale(); suono('campana', .6);
      const {otto, barca, bz} = M, x = barca.g.position.x;
      await tween(1.1, k => {
        barca.g.position.x = x + 3 * k; barca.g.position.y = .12 - .3 * Math.min(1, k * 2) + Math.sin(k * Math.PI * 5) * .05;
        otto.g.position.set(barca.g.position.x - .05, barca.g.position.y + .05, bz);
        barca.remi.forEach(r => r.rotation.y = Math.sin(k * Math.PI * 6) * .6);
      });
      suono('campana'); acqua(10, [0xffd34d, 0xff9ad5, 0x7fd0ff, 0xffffff]); scintilleSu(otto, 8, [0xffd34d, 0xffffff], .9, 1.4);
      await saluta(otto, .8, true);
    }),
  ];
  const festa = i => FESTE[i]();

  async function quadro(Q, i) {
    await G.dissolvi(() => { isola(Q); $('piano').style.display = 'none'; G.contatore(i); });
    const sol = Q.sol.split(' ');
    window.C4 = {quadro: i, sol};
    let messe = sol.map(() => null);
    dici(Q.frase);
    for (let errori = 0;; errori++) {
      const scelta = chiedi(messe), basta = G.aiutante(() => prossimo(messe, sol), errori);
      await scelta; basta();
      const e = await esegui(messe);
      if (!e.guaio) break;
      window.C4.guaio = e.guaio;
      dici('c4_no_' + e.guaio);
      await GUAI[e.guaio](e);
      dici('c4_sp_' + e.guaio);
      await aspetta(1.5);
      messe = messe.map((k, n) => n < e.n && e.guaio !== 'corto' ? k : null);  // restano le frecce che andavano bene
      $('piano').style.display = 'none';
      await G.dissolvi(() => isola(Q));  // si torna al via
    }
    $('piano').style.display = 'none';
    G.contatore(i + 1);
    dici(['c4_ok1', 'c4_ok2', 'c4_ok3'][i % 3]); dici('c4_sp_ok');
    await festa(i);
    await G.avanti(); zitto();
  }

  // ---- apertura in prima persona ----
  async function apertura() {
    let otto, porta;
    await G.dissolvi(() => {
      G.nuovaScena(0x0a1220, 20, 44, 1.3, 1.1);
      G.mare(-.45);
      box(10, .3, 8, G.piastrelle(4, 3), 0, -.15, 1);
      for (const s of [-1, 1]) solido('muro', box(3.4, 3.8, .4, pietre(215, 2, 2), s * 2.6, 1.9, 0));
      solido('architrave', box(1.8, .9, .45, pietre(215, 1, 1), 0, 3.35, 0));
      porta = G.figura(gruppo(-.86, 0, .26));  // si apre verso chi guarda
      box(1.7, 2.85, .1, 0x6e4a2c, .86, 1.43, 0, porta);
      for (const y of [.4, 1.45, 2.5]) box(1.7, .12, .04, 0x2a2a2c, .86, y, .07, porta);
      sfera(.08, lume(0xffc300), 1.45, 1.35, .12, porta);
      sfera(.3, lume(0xfff3cf), 1.6, 3.6, -9);
      G.lampada(-2.2, 3.2, 1.2); G.lampada(2.4, 3.2, 1.2);
      otto = persona(0, -1.3, {ry: 0});
      $('livelli').innerHTML = ''; $('piano').style.display = 'none';
      telecamera([2.6, 3.2, 8.6], [0, 1.5, 0], 40);
    });
    const v = dici('c4_i1');
    for (let s = 1; s <= 4; s++) {  // la porta si apre a scatti: cigola
      suono('passo', .5);
      await tween(.45, k => porta.rotation.y = -(s - 1 + k) * .48);
      await aspetta(.12);
    }
    await cammina(otto, 0, 1.9, 1.3); otto.g.rotation.y = .35; await v;

    const Q = MAPPE[5];
    await G.dissolvi(() => { isola(Q); telecamera([-5, 6, 10], [0, 0, 0], 40); });
    const w = dici('c4_i2');
    muoviCam(2.6, ...inquadra(Q));
    await tween(1, k => M.barca.g.position.y = .12 + Math.abs(Math.sin(k * Math.PI * 3)) * .6); await w;
    const z = dici('c4_i3'), tutti = Object.values(M.ost);  // si muove ciò che la voce nomina
    const g = tutti.find(o => o.tipo === 'G'), s = tutti.find(o => o.tipo === 'S'), b = tutti.find(o => o.tipo === 'P');
    await aspetta(.4); await salta(g.p, .8, .6);
    await tween(.6, k => s.g.scale.setScalar(1 + Math.sin(k * Math.PI) * .6));
    suono('passo', .8); await spruzzi(b.x, b.z); await z;
    const y = dici('c4_i4'), fila = ['dx', 'dx', 'su', 'su'];
    $('scelte').innerHTML = ''; $('programma').innerHTML = ''; $('piano').style.display = 'flex';
    for (const k of fila) { await aspetta(.45); el('blocco passo4 blu', icoFreccia(k), $('programma')); suono('passo', .7); }
    await y; await aspetta(.4);
  }

  async function tutorial() {  // il gioco risolve da solo
    await G.dissolvi(() => { isola(PROVA_UNO); $('piano').style.display = 'none'; $('livelli').innerHTML = ''; });
    const sol = PROVA_UNO.sol.split(' ');
    const scelta = chiedi(sol.map(() => null)); $('piano').style.pointerEvents = 'none';
    const v = dici('c4_guarda');
    $('mano').style.left = '50%'; $('mano').style.top = '50%';
    for (const k of sol) await G.manoSu($('scelte').querySelector('.freccia-' + k));
    await v; await G.manoSu($('via'));
    await scelta; await esegui(sol);
    await festa(0);
    await aspetta(.3); $('piano').style.display = 'none'; $('piano').style.pointerEvents = 'auto'; $('scelte').style.visibility = 'visible';
    await dici('tocca');
  }

  if (daQuadro === 'sfondo') { isola(MAPPE[5]); stile.remove(); return; }  // solo il mondo, per window.__sfondo
  if (!daQuadro) { await apertura(); await tutorial(); }
  for (let i = daQuadro; i < MAPPE.length; i++) { G.segnaPunto(4, i); await quadro(MAPPE[i], i); }
  await dici('c4_fine'); zitto(); $('livelli').innerHTML = '';
  $('programma').innerHTML = ''; $('scelte').innerHTML = ''; stile.remove();
}
