// Capitolo 3 «Fai un piano»: il diagramma di flusso col gesso (pagina «Fai un piano» di Valerio):
// ovale = si parte o si finisce, rettangolo = si fa, rombo = domanda. Il bambino mette il pezzo che manca, poi Otto segue il piano.
const ICO = {
  via: '<path d="M-7 -10 L11 0 L-7 10 Z" fill="#fff"/>',
  fine: '<path d="M-8 12 V-12 H10 L5 -6 L10 0 H-8" fill="none" stroke="#fff" stroke-width="3"/>',
  chiave: '<circle cx="-7" r="6" fill="none" stroke="#ffd34d" stroke-width="3.5"/><path d="M-1 0 H13 M8 0 v6 M13 0 v6" stroke="#ffd34d" stroke-width="3.5" fill="none"/>',
  porta: '<path d="M-9 13 V-13 H9 V13 Z" fill="#8a5a30" stroke="#fff" stroke-width="2"/><circle cx="4" r="2.2" fill="#ffd34d"/>',
  remi: '<path d="M-13 -4 C-5 -1 4 -1 14 -8 C12 2 6 7 0 7 H-6 C-10 6 -12 2 -13 -4 Z" fill="#c07a3a" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><path d="M-8 -12 L7 9" stroke="#fff" stroke-width="2.6"/><ellipse cx="9" cy="11" rx="3" ry="5" transform="rotate(-38 9 11)" fill="#fff"/><path d="M-15 13 q4 -4 8 0 t8 0 t8 0" stroke="#7fd0ff" stroke-width="2" fill="none"/>',
  cammina: '<g fill="#fff"><ellipse cx="-7" cy="6" rx="4.5" ry="7"/><circle cx="-11" cy="-3" r="1.8"/><circle cx="-7" cy="-4" r="1.8"/><circle cx="-3" cy="-3" r="1.8"/><ellipse cx="7" cy="-1" rx="4.5" ry="7"/><circle cx="3" cy="-10" r="1.8"/><circle cx="7" cy="-11" r="1.8"/><circle cx="11" cy="-10" r="1.8"/></g>',
  aspetta: '<path d="M-8 -12 H8 L-8 12 H8 L-8 -12" fill="#ffd34d" stroke="#fff" stroke-width="2.4"/>',
  letto: '<path d="M-13 10 V-8 M-13 4 H13 V10" stroke="#fff" stroke-width="3" fill="none"/><circle cx="-6" cy="-1" r="3.5" fill="#fff"/><path d="M-1 0 H12" stroke="#fff" stroke-width="6"/>',
  guardia: '<circle cy="3" r="9" fill="#1f62e0" stroke="#fff" stroke-width="1.6"/><path d="M-10 -5 H10 L6 -12 H-6 Z" fill="#fff"/><path d="M-6 2 h4 M2 2 h4" stroke="#fff" stroke-width="2"/><text x="8" y="-6" font-size="12" font-weight="900" fill="#ffd34d">z</text>',
  faro: '<path d="M-6 13 L-4 -5 H4 L6 13 Z" fill="#fff"/><circle cy="-9" r="4" fill="#ffd34d"/><path d="M7 -9 L15 -13 M7 -8 H15 M-7 -9 L-15 -13" stroke="#ffd34d" stroke-width="2"/>',
  nascondi: '<path d="M-11 -3 H11 V13 H-11 Z M-11 -3 L11 13 M11 -3 L-11 13" fill="#8a5a30" stroke="#fff" stroke-width="2"/><circle cx="-4" cy="-6" r="3" fill="#fff"/><circle cx="4" cy="-6" r="3" fill="#fff"/>',
  buio: '<path d="M-6 13 L-4 -5 H4 L6 13 Z" fill="#fff"/><circle cy="-9" r="5" fill="#171410" stroke="#fff" stroke-width="2"/>',
};
const SI = '<path d="M-7 0 L-2 6 L8 -7" fill="none" stroke="#6fdc6a" stroke-width="4"/>';
const NO = '<path d="M-6 -6 L6 6 M6 -6 L-6 6" stroke="#ff6b5a" stroke-width="4"/>';
const COL = {o: '#c0506a', r: '#3f8f4a', d: '#2f6fd0'};
const SEGNI = {  // i 3 disegni di EIN-3125, in un quadrato 200 x 200
  o: '<ellipse cx="100" cy="100" rx="90" ry="58" fill="#7ed492" stroke="#1d5e2c" stroke-width="12"/><rect x="72" y="58" width="56" height="84" rx="6" fill="#a0612e" stroke="#000" stroke-width="6"/><circle cx="118" cy="102" r="7" fill="#ffd84a"/>',
  r: '<rect x="15" y="45" width="170" height="110" rx="10" fill="#8fc0ff" stroke="#1f4f9a" stroke-width="12"/><path d="M83 102 V66 M96 102 V60 M109 102 V60 M122 102 V68 M78 118 L58 106" stroke="#000" stroke-width="17" stroke-linecap="round"/><path d="M83 102 V66 M96 102 V60 M109 102 V60 M122 102 V68 M78 118 L58 106" stroke="#f1c9a5" stroke-width="11" stroke-linecap="round"/><rect x="74" y="92" width="54" height="48" rx="14" fill="#f1c9a5"/>',
  d: '<path d="M100 10 L190 100 L100 190 L10 100 Z" fill="#ffe27a" stroke="#9a7a10" stroke-width="12"/><path d="M48 100 Q100 52 152 100 Q100 148 48 100 Z" fill="#fff" stroke="#000" stroke-width="7"/><circle cx="100" cy="100" r="22" fill="#3a7bd5"/><circle cx="100" cy="100" r="10" fill="#000"/>',
};
const segno = t => `<g transform="translate(-44 30) scale(.24) translate(-100 -100)">${SEGNI[t]}</g>`;
const forma = (t, tratto = '#fff', pieno = COL[t], tratteggio = '') => {
  const a = `fill="${pieno}" stroke="${tratto}" stroke-width="3" ${tratteggio}`;
  return t === 'o' ? `<ellipse rx="52" ry="34" ${a}/>` : t === 'r' ? `<rect x="-52" y="-34" width="104" height="68" rx="6" ${a}/>` : `<path d="M0 -48 L58 0 L0 48 L-58 0 Z" ${a}/>`;
};
const dentro = (i, t, s = 1.7) => `<g transform="scale(${s})">${ICO[t === 'd' && i === 'faro' ? 'buio' : i]}</g>`;

// nodo = [forma, disegno]; buchi = posizioni del piano da riempire; 'n' = ramo del NO (sotto il rombo, poi torna alla domanda)
const O1 = ['o', 'via'], O2 = ['o', 'fine'], R = i => ['r', i], D = i => ['d', i];
const QUADRI = [
  {piano: [O1, R('chiave'), R('porta'), O2], buchi: [2], scelte: [R('porta'), R('letto')], frase: 'c3_q1', aiuto: 'c3_sp_porta'},
  {piano: [O1, R('porta'), R('cammina'), R('remi'), O2], buchi: [3], scelte: [R('chiave'), R('remi')], frase: 'c3_q2', aiuto: 'c3_sp_remi'},
  {piano: [O1, R('porta'), R('remi'), O2], buchi: [3], scelte: [R('fine'), O2, D('fine')], frase: 'c3_q3', aiuto: 'c3_sp_fine'},
  {piano: [O1, D('guardia'), R('porta'), O2], n: R('aspetta'), buchi: ['n'], scelte: [R('cammina'), R('aspetta'), R('letto')], frase: 'c3_q4', aiuto: 'c3_sp_aspetta'},
  {piano: [O1, D('guardia'), R('porta'), R('remi'), O2], n: R('aspetta'), buchi: [1], scelte: [R('guardia'), D('guardia'), O1], frase: 'c3_q5', aiuto: 'c3_sp_domanda'},
  {piano: [O1, R('cammina'), D('faro'), R('remi'), O2], n: R('nascondi'), buchi: [2, 'n'], scelte: [D('faro'), R('nascondi'), R('letto'), R('faro')], frase: 'c3_q6', aiuto: 'c3_sp_domanda', aiutoNo: 'c3_sp_faro'},
];
const PROVA_UNO = {piano: [O1, D('guardia'), R('chiave'), O2], n: R('aspetta'), buchi: [2], scelte: [R('letto'), R('chiave')]};
const uguale = (a, b) => a && b && a[0] === b[0] && a[1] === b[1];

export default async function (G, daQuadro = 0) {
  const {THREE, $, tween, aspetta, muovi, telecamera, mat, lume, mesh, box, cil, sfera, gruppo, suono, dici, zitto, persona, cammina, salta, el} = G;
  const stile = document.createElement('style');
  stile.textContent = '#piano3{position:fixed;left:50%;top:15vh;transform:translateX(-50%);width:min(94vw,1150px);height:32vh;display:none;z-index:1;filter:drop-shadow(0 4px 10px #000c)}#piano3 .ora{filter:drop-shadow(0 0 14px #ffd34d) brightness(1.35)}.pezzo{width:140px;height:116px;border-radius:18px;background:#171410;border:3px solid #6d5f45;padding:0}.pezzo.presa{border-color:#ffd34d}';
  document.head.append(stile);
  const tavola = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); tavola.id = 'piano3'; tavola.setAttribute('viewBox', '0 40 1000 280'); document.body.append(tavola);

  // ---- il mondo: cella, porta, guardia, molo e barca ----
  let M;
  function scena(Q) {
    G.nuovaScena(0x0a1220, 18, 44, 1.2, 1.1);
    G.mare(-.45);
    box(9.6, .4, 4.4, G.piastrelle(4, 2), -1.6, -.2, 0);
    box(5.6, 5, .3, G.pietre(215, 3, 2), -3.6, 2.3, -2.2);
    const n0 = G.S.children.length;  // da qui: figure (cella, porta, chiave, guardia, cassa, barca)
    for (let i = 0; i < 8; i++) cil(.03, .03, 2.9, 0x4a4c55, -3.2, 1.45, -1.9 + i * .34);
    const porta = gruppo(-3.2, 0, .85); G.sbarre(0, 1.1, 0, 2.9, porta); porta.rotation.y = -Math.PI / 2; porta.position.set(-3.2, 0, -.25);
    const letto = gruppo(-5.4, 0, -1); box(1.6, .3, .9, 0x5a4a3a, 0, .4, 0, letto); box(.5, .16, .7, 0xcfc8b4, -.5, .62, 0, letto);
    const chiave = gruppo(-4.2, .75, -.7); mesh(new THREE.TorusGeometry(.16, .05, 10, 20), lume(0xffd34d), 0, 0, 0, chiave); box(.34, .07, .07, lume(0xffd34d), .3, 0, 0, chiave);
    box(.5, .06, .4, 0x4a3524, -4.2, .55, -.7);
    const usa = i => Q.piano.some(n => n[1] === i);
    const guardia = usa('guardia') ? G.guardia('n', -1, -1.1) : null;
    let faro = null, fascio = null;
    let torre = null;
    if (usa('faro')) { torre = G.faro(5.3, -1.6, .55); faro = new THREE.PointLight(0xffe9a0, 0, 8); faro.position.set(0, 3, 1); G.S.add(faro); }
    const cassa = gruppo(.2, 0, -1); box(1.5, 1.7, .9, 0x8a5a30, 0, .85, 0, cassa); for (const y of [.12, 1.58]) box(1.56, .12, .96, 0x5a3a20, 0, y, 0, cassa);
    const {g: barca, remi} = G.nave(2.5, 1.1, .42, {x: 4.3, y: -.15, z: .4});
    G.lampada(-4.4, 3.2, -.4); G.lampada(-.4, 3.4, -.4);
    const otto = persona(-4.6, .3, {ry: .7});
    G.figure(n0);
    telecamera([0, 4.8, 12], [-.1, 2.75, 0], 41);
    if (faro) {
      const luce = () => new THREE.MeshBasicMaterial({color: 0xffe9a0, transparent: true, opacity: .42, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending});
      fascio = gruppo(0, 0, 0);
      const da = new THREE.Vector3(5.3, 2.1, -1.6), disco = mesh(new THREE.CircleGeometry(.85, 32), luce(), 0, .04, 0, fascio); disco.rotation.x = -Math.PI / 2;
      const cono = mesh(new THREE.ConeGeometry(.85, 1, 24, 1, true), luce(), 0, 0, 0, fascio); cono.material.opacity = .2;
      G.vivi.push(() => {
        const a = otto.g.position, v = da.clone().sub(a);
        disco.position.set(a.x, .04, a.z); cono.scale.y = v.length(); cono.position.copy(a).addScaledVector(v, .5);
        cono.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize()); fascio.visible = faro.intensity > 1 && otto.g.visible;
      });
    }
    M = {otto, porta, chiave, guardia, faro, torre, cassa, barca, remi};
  }

  // ---- il piano sul muro ----
  function disegna(Q, messi) {
    const n = Q.piano.length, passo = 960 / n, x = i => 20 + passo * (i + .5), y = 100;
    const freccia = d => `<path d="${d}" fill="none" stroke="#f6efdc" stroke-width="5" marker-end="url(#punta)"/>`;
    const nodo = (k, t, i, cx, cy) => {
      const buco = Q.buchi.includes(k), dato = buco ? messi[Q.buchi.indexOf(k)] : [t, i];
      const corpo = dato ? forma(dato[0], buco ? '#ffd34d' : '#fff') + dentro(dato[1], dato[0]) + segno(dato[0])
        : `<rect x="-52" y="-42" width="104" height="84" rx="14" fill="${Q.buchi.indexOf(k) === messi.indexOf(null) ? '#5a4a10' : '#171410cc'}" stroke="#ffd34d" stroke-width="${Q.buchi.indexOf(k) === messi.indexOf(null) ? 7 : 3}" stroke-dasharray="14 10"/><text y="18" text-anchor="middle" font-size="52" font-weight="900" fill="#ffd34d">?</text>`;
      return `<g transform="translate(${cx} ${cy})"><g id="nodo-${k}" data-buco="${buco ? Q.buchi.indexOf(k) : ''}">${corpo}</g></g>`;
    };
    let s = '<defs><marker id="punta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#f6efdc"/></marker></defs><rect x="4" y="42" width="992" height="276" rx="18" fill="#10161ddd"/>';
    for (let i = 0; i < n - 1; i++) s += freccia(`M${x(i) + 58} ${y} H${x(i + 1) - 62}`);
    const r = Q.n ? Q.piano.findIndex((p, i) => p[0] === 'd' || (Q.buchi.includes(i) && Q.scelte.some(c => c[0] === 'd'))) : -1;
    if (r >= 0) {
      s += freccia(`M${x(r)} ${y + 50} V222`) + `<g transform="translate(${x(r) + 24} 176) scale(2)">${NO}</g>`;
      s += freccia(`M${x(r) - 56} 264 H${x(r) - 92} V${y + 6} H${x(r) - 62}`);
      s += `<g transform="translate(${x(r) + 62} ${y - 40}) scale(2)">${SI}</g>` + nodo('n', Q.n[0], Q.n[1], x(r), 264);
    }
    Q.piano.forEach((p, i) => s += nodo(i, p[0], p[1], x(i), y));
    tavola.innerHTML = s; tavola.style.display = 'block';
  }
  const accendi = k => { tavola.querySelectorAll('.ora').forEach(g => g.classList.remove('ora')); if (k !== null) tavola.querySelector('#nodo-' + k)?.classList.add('ora'); };

  // ---- scelta dei pezzi ----
  function chiedi(Q) {
    return new Promise(ok => {
      const messi = messiOra = Q.buchi.map(() => null);
      const rifai = () => {
        const P = $('programma'), C = $('scelte'); P.innerHTML = ''; C.innerHTML = ''; C.style.visibility = 'visible';
        disegna(Q, messi);
        tavola.querySelectorAll('[data-buco]').forEach(g => { const b = g.dataset.buco; if (b !== '' && messi[+b]) { g.style.cursor = 'pointer'; g.onclick = () => { messi[+b] = null; rifai(); }; } });
        Q.scelte.forEach((c, i) => el('pezzo pz-' + i, `<svg width="132" height="108" viewBox="-66 -54 132 108">${forma(c[0])}${dentro(c[1], c[0])}${segno(c[0])}</svg>`, C, () => {
          const libero = messi.indexOf(null); if (libero >= 0) { messi[libero] = c; suono('passo', .9); rifai(); }
        }));
        const pieno = messi.every(Boolean);
        const via = el('tondo' + (pieno ? ' acceso' : ''), '<svg width="46" height="46" viewBox="0 0 24 24"><path d="M7 4 L20 12 L7 20 Z" fill="#fff"/></svg>', C, () => ok(messi));
        via.id = 'via'; via.disabled = !pieno;
        $('piano').style.display = 'flex';
      };
      rifai();
    });
  }

  let messiOra = [];
  function prossimo(Q) {  // l'aiuto: pezzo sbagliato da togliere, poi quello da mettere, poi Via
    const giusto = b => Q.buchi[b] === 'n' ? Q.n : Q.piano[Q.buchi[b]];
    const storto = messiOra.findIndex((m, b) => m && !uguale(m, giusto(b)));
    if (storto >= 0) return tavola.querySelector(`[data-buco="${storto}"]`);
    const b = messiOra.indexOf(null);
    if (b >= 0) return $('scelte').querySelector('.pz-' + Q.scelte.findIndex(c => uguale(c, giusto(b))));
    const via = $('via'); return via && !via.disabled ? via : null;
  }

  function zeta(da) {
    const t = G.tela(64, 64, c => { c.fillStyle = '#fff6df'; c.strokeStyle = '#000'; c.lineWidth = 6; c.font = '900 56px Arial'; c.strokeText('Z', 12, 52); c.fillText('Z', 12, 52); });
    for (let i = 0; i < 3; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({map: t, depthTest: false, fog: false})); G.S.add(m); G.vivi.push(o => { const k = (o * .5 + i / 3) % 1; m.position.set(da.x + .45 + k * .7, 2.2 + k * .9, da.z); m.scale.setScalar(.3 + k * .35); }); }
  }

  // ---- Otto segue il piano ----
  const AZIONI = {
    async via() { await salta(M.otto, .2, .35); },
    async fine() { await salta(M.otto, .6, .45); await salta(M.otto, .6, .45); },
    async chiave() { await cammina(M.otto, -4.2, -.1, .6); await muovi(M.chiave, .5, -4.2, 2.6, -.2); suono('giusto', .5); M.chiave.visible = false; },
    async porta() { await cammina(M.otto, -3.9, .3, .5); await tween(.7, k => M.porta.rotation.y = -Math.PI / 2 - k * 1.5); suono('passo', 1); await cammina(M.otto, -2.2, .5, .8); },
    async cammina() { if (M.otto.g.position.x < -3.2 && Math.abs(M.porta.rotation.y + Math.PI / 2) < .01) { await tween(.7, k => M.porta.rotation.y = -Math.PI / 2 + k * 1.5); suono('passo', 1); } await cammina(M.otto, 1.6, .6, 1.3); },
    async aspetta() {
      await tween(.8, k => M.otto.g.scale.set(1, 1 - .25 * k, 1));
      if (M.guardia) { M.guardia.palpebre(0); suono('sbadiglio', .7); zeta(M.guardia.g.position); await tween(.9, k => { M.guardia.testa.rotation.z = .45 * k; M.guardia.testa.rotation.x = .12 * k; }); }
      await tween(.4, k => M.otto.g.scale.set(1, .75 + .25 * k, 1));
    },
    async nascondi() { await cammina(M.otto, 1.5, -.4, .5); await cammina(M.otto, 1.5, -1.95, .5); await cammina(M.otto, .2, -1.95, .5); M.otto.g.rotation.y = 0; await tween(.5, k => M.otto.g.scale.set(1, 1 - .2 * k, 1)); if (M.faro) { M.faro.intensity = 0; M.torre.spegni(); } await tween(1.2, k => M.cassa.position.y = Math.abs(Math.sin(k * Math.PI * 4)) * .1); M.otto.g.scale.set(1, 1, 1); await cammina(M.otto, 1.5, -1.95, .4); await cammina(M.otto, 1.6, .6, .6); },
    async remi() {
      await cammina(M.otto, 3.2, .5, .7); await salta(M.otto, .7, .5); M.otto.g.position.set(4.1, .05, .4); M.otto.g.rotation.y = Math.PI / 2; M.otto.siedi();
      suono('giusto', .5);
      const x = M.barca.position.x;
      await tween(1.8, k => { M.remi.forEach(r => r.rotation.y = Math.sin(k * Math.PI * 6) * .5); M.barca.position.x = x + k * 1.6; M.otto.g.position.x = 4.1 + k * 1.6; M.otto.bracci.forEach(b => b.rotation.x = -1 - Math.sin(k * Math.PI * 6) * .5); });
    },
    async letto() { await cammina(M.otto, -4.45, -.3, .7); const giro = M.otto.g.rotation.y; await tween(.8, k => { M.otto.g.rotation.set(0, giro * (1 - k), Math.PI / 2 * k); M.otto.g.scale.setScalar(1 - .2 * k); M.otto.g.position.set(-4.45, .95 * k, -.3 - .55 * k); }); M.otto.palpebre(0); suono('sbadiglio', 1); await aspetta(1.2); },
  };
  async function guaio() {  // solo dopo l'errore: Otto sbatte, gira e cade seduto
    suono('errore');
    const y = M.otto.g.position.y;
    await tween(1.2, k => { M.otto.testa.rotation.z = Math.sin(k * 25) * .4 * (1 - k); M.otto.g.position.y = y + Math.abs(Math.sin(k * Math.PI * 3)) * .25 * (1 - k); });
  }
  let sbagliato = null, spiega = false, k_no = true;  // il pezzo dove si e' fermato: l'aiuto parla di quello
  async function esegui(Q, messi) {  // segue il piano; si ferma al primo pezzo sbagliato
    $('piano').style.display = 'none'; zitto(); disegna(Q, messi);
    const giusto = k => k === 'n' ? Q.n : Q.piano[k];
    const messo = k => Q.buchi.includes(k) ? messi[Q.buchi.indexOf(k)] : giusto(k);
    const passo = async k => {
      accendi(k); suono('passo', .4);
      if (!uguale(messo(k), giusto(k))) { const m = messo(k); if (m[0] === 'r' && m[1] !== giusto(k)[1] && AZIONI[m[1]]) await AZIONI[m[1]](); await guaio(); sbagliato = k; return false; }
      const [t, i] = giusto(k);
      if (t === 'd') {
        if (i === 'faro') { if (k_no) await tween(.8, v => M.faro.intensity = 30 * v); else await aspetta(.8); }  // dopo essersi nascosto il faro resta spento
        else await tween(.6, v => M.guardia.testa.rotation.y = Math.sin(v * Math.PI * 4) * .5);
        if (spiega) await dici(k_no ? 'c3_no_dorme' : 'c3_si_dorme');
      } else await AZIONI[i]();
      return true;
    };
    for (let k = 0; k < Q.piano.length; k++) {
      if (!await passo(k)) return false;
      if (Q.piano[k][0] === 'd') { if (!await passo('n')) return false; k_no = false; if (!await passo(k)) return false; k_no = true; }
    }
    accendi(null); return true;
  }

  // ---- il premio cresce a ogni quadro (EIN-3105) ----
  const {premio, poi, scintilleSu, pollice, applaude, saluta, inchino, gira, saltelli} = G.PR;
  const pezzi = (sec, tutti) => {  // i pezzi del piano si accendono uno dopo l'altro (o tutti insieme)
    const p = [...tavola.children].slice(2);
    return tween(sec, k => p.forEach((e, i) => e.style.filter = tutti || i < k * p.length ? 'drop-shadow(0 0 8px #ffd34d)' : ''), k => k).then(() => p.forEach(e => e.style.filter = ''));
  };
  const PREMI3 = [
    () => premio('3.1', async () => { suono('giusto'); await Promise.all([scintilleSu(M.otto, 2, 0xffd34d, .6, .5), poi(.5, () => pollice(M.otto, .7))]); }),
    () => premio('3.2', async () => { suono('giusto'); await Promise.all([scintilleSu(M.otto, 3, 0xffd34d, .6, .6), poi(.6, () => applaude(M.otto, .8))]); }),
    () => premio('3.3', async () => { suono('giusto'); await Promise.all([scintilleSu(M.otto, 4, 0xffffff, .9, .7), saluta(M.otto, 1)]); suono('passo', .6); await aspetta(.6); }),
    () => premio('3.4', async () => { suono('giusto'); await pezzi(1.2); await saltelli(M.otto, 2, .4, .3); }),
    () => premio('3.5', async () => { suono('giusto'); await Promise.all([gira(M.otto, 1), scintilleSu(M.otto, 5, [0xffd34d, 0xffffff], 1, .8)]); suono('passo', .6); await aspetta(.4); await inchino(M.otto, 1); }),
    () => premio('3.6', async () => {  // il piu' grande: il faro lampeggia, tutto il piano si accende, stelline, 2 salti, campana e inchino
      suono('giusto'); const f = M.faro ? M.faro.intensity : 0;
      await Promise.all([pezzi(.8, true), tween(.8, k => { if (M.faro) M.faro.intensity = f + Math.sin(k * Math.PI) * 40; })]);
      await Promise.all([scintilleSu(M.otto, 10, [0xffd34d, 0xffffff, 0x7fd0ff], .7, 1.3), aspetta(.4)]);
      await saltelli(M.otto, 2, .4, .45);
      suono('campana'); await inchino(M.otto, .6);
    }),
  ];

  async function quadro(Q, i) {
    await G.dissolvi(() => { scena(Q); tavola.style.display = 'none'; $('piano').style.display = 'none'; G.contatore(i); });
    window.C3 = {quadro: i, giuste: Q.buchi.map(b => Q.scelte.findIndex(c => uguale(c, b === 'n' ? Q.n : Q.piano[b])))};
    for (let errori = 0;; errori++) {
      if (M.faro) M.faro.intensity = 22;
      const scelta = chiedi(Q); dici(Q.frase);
      const basta = G.aiutante(() => prossimo(Q), errori);
      const messi = await scelta; basta();
      if (await esegui(Q, messi)) break;
      dici('c3_no');
      const giusti = messi.slice(), b = Q.buchi.indexOf(sbagliato);
      if (b >= 0) { giusti[b] = sbagliato === 'n' ? Q.n : Q.piano[sbagliato]; disegna(Q, giusti); accendi(sbagliato); }  // si vede il pezzo nominato
      dici(sbagliato === 'n' && Q.aiutoNo ? Q.aiutoNo : Q.aiuto);
      await aspetta(2.5);  // il pezzo nominato resta acceso
      tavola.style.display = 'none';
      await G.dissolvi(() => scena(Q));
    }
    G.contatore(i + 1);
    dici(['c3_ok1', 'c3_ok2', 'c3_ok3'][i % 3]); dici('c3_sp_ok');
    await PREMI3[i]();
    await G.avanti(); zitto(); tavola.style.display = 'none';
  }

  if (daQuadro === 'sfondo') { scena(QUADRI[5]); tavola.remove(); stile.remove(); return; }  // solo il mondo, per window.__sfondo
  // ---- apertura in prima persona, poi il gioco risolve da solo ----
  if (!daQuadro) {
    await G.dissolvi(() => { scena(QUADRI[5]); $('livelli').innerHTML = ''; telecamera([-2.6, 3.4, 8], [-3.4, 1.5, -.5], 40); });
    const v = dici('c3_i1'); await cammina(M.otto, -4, .2, 1.2); M.otto.g.rotation.y = .3; await v;
    const w = dici('c3_i2'); G.muoviCam(2.5, [1, 4.4, 11], [0, 1.8, 0]); await tween(1, k => M.faro.intensity = 30 * k); await w;
    const z = dici('c3_i3'); G.muoviCam(1.5, [0, 4.6, 11.6], [-.1, 3.7, 0]); M.otto.g.rotation.y = Math.PI; disegna(QUADRI[5], [null, null]);
    const tratti = [...tavola.children].slice(2).map(e => [e.getBoundingClientRect().left, e]).sort((a, b) => a[0] - b[0]).map(a => a[1]);
    for (const e of tratti) e.style.visibility = 'hidden';
    for (const e of tratti) { e.style.visibility = ''; suono('passo', .3); await tween(.22, k => M.otto.bracci[1].rotation.x = -2.3 - Math.sin(k * Math.PI) * .6); }
    M.otto.riposo(); await z; await aspetta(.4);
    tavola.style.display = 'none';

    await G.dissolvi(() => { scena(PROVA_UNO); $('piano').style.display = 'none'; });
    const scelta = chiedi(PROVA_UNO); $('piano').style.pointerEvents = 'none'; tavola.style.pointerEvents = 'none';
    const f = dici('c3_forme');   // si illumina la forma che la voce nomina
    for (const k of [0, 3, 'n']) { accendi(k); await aspetta(1.2); }
    await f; accendi(1); await dici('c3_rombo'); accendi(null);
    const g = dici('c3_guarda');
    $('mano').style.left = '50%'; $('mano').style.top = '50%';
    await G.manoSu($('scelte').querySelector('.pz-1')); await g; await G.manoSu($('via'));
    spiega = true; await esegui(PROVA_UNO, await scelta); spiega = false; suono('giusto');
    await aspetta(.6); tavola.style.display = 'none'; $('piano').style.pointerEvents = 'auto'; tavola.style.pointerEvents = 'auto';
    await dici('tocca');
  }
  for (let i = daQuadro; i < QUADRI.length; i++) { G.segnaPunto(3, i); await quadro(QUADRI[i], i); }
  $('livelli').innerHTML = '';
  const da = M.barca.position.x, io = M.otto.g.position.x;
  const via = tween(3, k => { M.barca.position.x = da + k * 4; M.otto.g.position.x = io + k * 4; M.remi.forEach(r => r.rotation.y = Math.sin(k * Math.PI * 8) * .5); });
  await dici('c3_fine'); await via; zitto();
  tavola.remove(); stile.remove();
}
