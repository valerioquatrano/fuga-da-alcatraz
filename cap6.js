// Capitolo 6 «Fai una scelta» (pagina «Fai una scelta» di Valerio): SE vedo il faro, un passo; ALTRIMENTI SE vedo la barca a vela, due;
// ALTRIMENTI un passo indietro. Sul molo, all'alba, Otto arriva alla bandiera. Dopo il sesto quadro: Otto è libero e l'unico badge del gioco.
const B = 'stroke="#1b1917" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
const COSE = {
  faro: `<path d="M-9 20 L-6 -8 H6 L9 20 Z" fill="#fff" ${B}/><path d="M-7.6 8 H7.6 L8.4 14 H-8.4 Z" fill="#c0392b"/><rect x="-6" y="-17" width="12" height="9" fill="#ffd34d" ${B}/><path d="M-8 -17 L0 -24 L8 -17 Z" fill="#2c2c2c"/><path d="M-10 -14 L-19 -18 M-10 -10 H-19 M10 -14 L19 -18 M10 -10 H19" stroke="#e8a300" stroke-width="3"/>`,
  vela: `<path d="M-1 -23 V8" stroke="#1b1917" stroke-width="3"/><path d="M1 -22 L18 6 H1 Z" fill="#fff" ${B}/><path d="M-4 -16 L-16 6 H-4 Z" fill="#fff" ${B}/><g transform="translate(0 11) scale(.92)">SCAFO</g>`,
  granchio: `<path d="M-12 8 L-22 15 M-10 12 L-17 21 M12 8 L22 15 M10 12 L17 21" stroke="#c4501c" stroke-width="3.5"/><path d="M-12 -2 L-17 -10 M12 -2 L17 -10" stroke="#c4501c" stroke-width="4"/><circle cx="-18" cy="-14" r="6.5" fill="#f07a2c" ${B}/><circle cx="18" cy="-14" r="6.5" fill="#f07a2c" ${B}/><ellipse cy="6" rx="15" ry="11" fill="#f07a2c" ${B}/><circle cx="-5" cy="-7" r="3.6" fill="#fff" ${B}/><circle cx="5" cy="-7" r="3.6" fill="#fff" ${B}/>`,
  barile: `<path d="M-12 -19 H12 Q19 0 12 19 H-12 Q-19 0 -12 -19 Z" fill="#a8672f" ${B}/><path d="M-15 -10 H15 M-15 10 H15" stroke="#3a3b42" stroke-width="4"/>`,
};
const cosa = (n, s = 56) => `<svg width="${s}" height="${s}" viewBox="-25 -27 50 50">${COSE[n]}</svg>`;
const OTTINO = x => `<g transform="translate(${x} 0)"><ellipse cy="27" rx="12" ry="3" fill="#0004"/><path d="M-6 14 V25 M6 14 V25" stroke="#1b1917" stroke-width="6"/><path d="M-10 -6 Q-15 16 -9 17 H9 Q15 16 10 -6 Z" fill="#1b1917"/><path d="M-11 1 H11 M-12 7 H12 M-11 13 H11" stroke="#d8d0bc" stroke-width="3"/><circle cy="-14" r="10" fill="#1b1917"/><path d="M-9 -20 Q0 -28 9 -20 Z" fill="#d8d0bc" stroke="#1b1917" stroke-width="1.5"/><path d="M-6 -13 h4 M2 -13 h4" stroke="#fff6df" stroke-width="2.6"/></g>`;
const passi = (m, w = 92) => {  // m = -1 indietro, 1 o 2 avanti: Otto e tante punte quanti i passi (EIN-3127)
  const punta = (x, v, c) => `<path d="M${x} -15 l${v * 13} 14 l${-v * 13} 14" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  const s = m < 0 ? punta(-13, -1, '#f08a24') + OTTINO(15) : OTTINO(-20) + Array.from({length: m}, (_, i) => punta(-3 + i * 16, 1, '#2fa84f')).join('');
  return `<svg width="${w}" height="${w * .9}" viewBox="-35 -32 70 63">${s}</svg>`;
};
const finestra = dentro => `<svg width="96" height="84" viewBox="-32 -30 64 56"><rect x="-30" y="-22" width="60" height="46" rx="4" fill="#1d2b4a" stroke="#1b1917" stroke-width="3"/><rect x="-28.5" y="11" width="57" height="11.5" fill="#2f6f9f"/>${dentro}<path d="M-12 -23 Q0 -34 12 -23 Q0 -13 -12 -23 Z" fill="#fff" stroke="#1b1917" stroke-width="2"/><circle cy="-23" r="4.2" fill="#1b1917"/></svg>`;
const REGOLE2 = [{si: 'faro', m: 1}, {no: ['faro'], m: -1}];
const REGOLE3 = [{si: 'faro', m: 1}, {si: 'vela', m: 2}, {no: ['faro', 'vela'], m: -1}];
// cose = ciò che Otto vede, una alla volta ('due' = faro e vela insieme: vince la riga in alto)
const QUADRI = [
  {regole: REGOLE2, da: 0, meta: 2, cose: ['faro', 'faro'], spiega: 'c6_sp_ok1'},
  {regole: REGOLE2, da: 0, meta: 2, cose: ['faro', 'granchio', 'faro', 'faro'], spiega: 'c6_sp_ok2'},
  {regole: REGOLE3, da: 0, meta: 3, cose: ['faro', 'vela'], spiega: 'c6_sp_ok3', nuovo: {1: ['c6_n_vela', 1]}},
  {regole: REGOLE3, da: 0, meta: 3, cose: ['vela', 'granchio', 'vela'], spiega: 'c6_sp_ok3'},
  {regole: REGOLE3, da: 0, meta: 4, cose: ['vela', 'barile', 'vela', 'faro'], spiega: 'c6_sp_ok5', nuovo: {1: ['c6_n_barile', 2]}},
  {regole: REGOLE3, da: 0, meta: 4, cose: ['vela', 'due', 'barile', 'vela'], spiega: 'c6_sp_ok6', nuovo: {1: ['c6_n_due', 0]}},
];
const PROVA_UNO = {regole: REGOLE2, da: 1, meta: 2, cose: ['granchio', 'faro', 'faro']};
const vedute = n => n === 'due' ? ['faro', 'vela'] : [n];
const regola = (R, n) => R.findIndex(r => r.si ? vedute(n).includes(r.si) : true);  // la prima riga che vale, dall'alto

// Einstein intero, lo stesso disegno di laboratorio-robot (piedi a y=0, testa in (0,-218))
function scienziato() {
  const C = 'stroke="#2c2c2c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
  const ciuffi = [[-50, -252, 24], [-66, -224, 23], [-60, -194, 21], [-28, -274, 24], [6, -281, 25], [39, -270, 24], [60, -247, 24], [70, -218, 22], [59, -190, 21]];
  const capelli = extra => ciuffi.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f2f4f7" ${extra}/>`).join('');
  return `<path d="M-30 0v-60h22v60zM8 0v-60h22v60z" fill="#3d4a63"/><path d="M-36 0h30v-8q-22 -10 -30 0zM6 0h30v-8q-8 -10 -30 0z" fill="#2c2c2c"/>
  <path d="M-62 -52q4 -118 62 -118t62 118z" fill="#fff" ${C}/><path d="M0 -150v93" stroke="#c9d2dc" stroke-width="5"/><path d="M-16 -168l16 30 16 -30z" fill="#d6402f" ${C}/>
  <path d="M-42 -146q-30 20 -30 56M42 -146q30 20 30 56" fill="none" stroke="#2c2c2c" stroke-width="26" stroke-linecap="round"/><path d="M-42 -146q-30 20 -30 56M42 -146q30 20 30 56" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/>
  <circle cx="-72" cy="-86" r="13" fill="#ffd3ad" ${C}/><circle cx="72" cy="-86" r="13" fill="#ffd3ad" ${C}/>
  ${capelli('stroke="#2c2c2c" stroke-width="10"')}${capelli('')}
  <circle cx="-49" cy="-214" r="13" fill="#ffd3ad" ${C}/><circle cx="49" cy="-214" r="13" fill="#ffd3ad" ${C}/>
  <ellipse cx="0" cy="-216" rx="49" ry="55" fill="#ffd3ad" ${C}/>
  <path d="M-34 -262q8 -18 22 -8q6 -18 20 -6q16 -12 26 14q-34 -12 -68 0z" fill="#f2f4f7" stroke="#2c2c2c" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="-19" cy="-222" r="6.5" fill="#2b2438"/><circle cx="19" cy="-222" r="6.5" fill="#2b2438"/><circle cx="-17" cy="-224" r="2.2" fill="#fff"/><circle cx="21" cy="-224" r="2.2" fill="#fff"/>
  <path d="M-37 -231q10 -17 30 -7q-17 -2 -30 7zM37 -231q-10 -17 -30 -7q17 -2 30 7z" fill="#f2f4f7" stroke="#2c2c2c" stroke-width="4" stroke-linejoin="round"/>
  <ellipse cx="0" cy="-178" rx="13" ry="6" fill="#7a2f2f" stroke="#2c2c2c" stroke-width="3"/>
  <path d="M0 -199q-18 -8 -34 4q-8 8 -14 6q6 18 24 13q14 -3 24 -11q10 8 24 11q18 5 24 -13q-6 2 -14 -6q-16 -12 -34 -4z" fill="#fff" stroke="#2c2c2c" stroke-width="4" stroke-linejoin="round"/>
  <ellipse cx="0" cy="-206" rx="13" ry="12" fill="#f5b48c" stroke="#2c2c2c" stroke-width="4"/>`;
}
// i disegni delle 6 fasi, nell'ordine dei capitoli
const FRECCIA = (x, y, a, c = '#4C97FF') => `<path d="M-9 -4 H1 V-10 L12 0 L1 10 V4 H-9 Z" fill="${c}" stroke="#1b1917" stroke-width="1.5" transform="translate(${x} ${y}) rotate(${a})"/>`;
const FASI = [
  '<path d="M26 4 A26 26 0 1 1 8 -25" fill="none" stroke="#4C97FF" stroke-width="10"/><path d="M2 -38 L26 -22 L2 -10 Z" fill="#4C97FF"/>',
  ['#d62f22', '#1f62e0', '#d62f22'].map((c, i) => `<g transform="translate(${-28 + i * 19} 2)"><circle cy="-10" r="8" fill="#1b1917"/><rect x="-8" y="-22" width="16" height="7" fill="${c}"/><path d="M-8 0 H8 L10 24 H-10 Z" fill="${c}"/></g>`).join('') + '<text x="31" y="14" font-size="34" font-weight="900" text-anchor="middle" fill="#1b1917">?</text>',
  `<ellipse cy="-27" rx="17" ry="10" fill="#c0506a"/><rect x="-17" y="-8" width="34" height="18" rx="3" fill="#3f8f4a"/><path d="M0 17 L18 29 L0 41 L-18 29 Z" fill="#2f6fd0"/><path d="M0 -17 V-8 M0 10 V17" stroke="#1b1917" stroke-width="4"/>`,
  FRECCIA(-24, -20, 90) + FRECCIA(-24, 6, 0) + FRECCIA(2, 6, 0) + FRECCIA(2, 32, 90) + '<g transform="translate(14 34) scale(.95)">SCAFO<path d="M-6 -6 L14 20" stroke="#1b1917" stroke-width="4" stroke-linecap="round"/></g>',
  FRECCIA(-26, -4, 0) + FRECCIA(0, -4, -90, '#e0301e') + FRECCIA(26, -4, 0) + '<circle cy="-4" r="19" fill="none" stroke="#1b1917" stroke-width="5"/><path d="M13 10 L30 31" stroke="#1b1917" stroke-width="8" stroke-linecap="round"/>',
  '<path d="M0 36 V8 L-22 -14 M0 8 L22 -14" fill="none" stroke="#FFAB19" stroke-width="11" stroke-linejoin="round"/><path d="M-36 -28 L-12 -26 L-32 -4 Z M36 -28 L12 -26 L32 -4 Z" fill="#FFAB19"/>',
];
function medaglia() {  // notte, sbarre piegate, scala di 5 blocchi che scende fino al mare, con la freccia che scende
  const col = ['#c0506a', '#FFAB19', '#3f8f4a', '#4C97FF', '#8b35d6'];
  return `<path d="M-46 -176 L-20 -84 M46 -176 L20 -84" stroke="#c0392b" stroke-width="30"/><circle r="112" fill="#e9b62c" stroke="#8a6412" stroke-width="6"/><circle r="94" fill="#10213f" stroke="#fff0b0" stroke-width="4"/>
  <path d="M-52 -74 Q-68 -60 -54 -46 M-30 -84 Q-40 -68 -30 -52 M-8 -90 V-54" stroke="#9aa0ad" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="46" cy="-52" r="15" fill="#fff3cf"/>
  <path d="M-86 40 q21 -12 43 0 t43 0 t43 0 t43 0 V52 A94 94 0 0 1 -80 52 Z" fill="#2f8fb8"/>
  ${col.map((c, i) => `<rect x="${-78 + i * 31}" y="${-36 + i * 17}" width="31" height="23" rx="3" fill="${c}" stroke="#fff" stroke-width="2"/>`).join('')}
  <path d="M-26 -46 L48 -5" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M68 6 L40 4 L53 -20 Z" fill="#fff"/>`;
}

export default async function (G, daQuadro = 0) {
  const {THREE, $, tween, aspetta, muovi, muoviCam, telecamera, mat, lume, mesh, box, cil, sfera, gruppo, suono, dici, zitto, persona, cammina, salta, solido, el} = G;
  for (const k in COSE) COSE[k] = COSE[k].replace('SCAFO', G.SCAFO);  // la barca disegnata e' la stessa di tutto il gioco
  FASI[3] = FASI[3].replace('SCAFO', G.SCAFO);
  const stile = document.createElement('style');
  stile.textContent = `#regole6{position:fixed;left:14px;top:80px;display:none;flex-direction:column;gap:8px;z-index:1}
  .riga6{display:flex;align-items:center;justify-content:space-between;width:320px;height:100px;padding:4px 10px;border-radius:16px;background:#f6efdc;border:5px solid #1b1917;box-shadow:0 6px 14px #0008}
  .riga6 .che{display:flex;width:96px;justify-content:center}.riga6 .num{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#1b1917;color:#fff;font:900 24px Arial}#regole6 .dito{position:absolute;left:calc(100% + 18px);top:0;height:100%}.riga6.ora{border-color:#ffd34d;box-shadow:0 0 0 5px #ffd34d,0 0 26px #ffd34d;transform:translateX(12px)}
  #vedo6{position:fixed;right:18px;top:92px;display:none;align-items:center;gap:8px;padding:10px 14px;border-radius:18px;background:#f6efdc;border:5px solid #1b1917;z-index:1}
  .mossa{width:134px;height:112px;border-radius:20px;background:#f6efdc;border:5px solid #1b1917;padding:0;display:grid;place-items:center;box-shadow:0 6px 14px #0008}
  .mossa.presa{border-color:#ffd34d;box-shadow:0 0 0 5px #ffd34d}
  #premio6{position:fixed;inset:0;background:radial-gradient(ellipse at 50% 40%,#2c4a72,#0b1220);z-index:1;display:grid;place-items:center}
  #premio6 svg{width:100vw;height:86vh;margin-top:12vh}#premio6 .fase{opacity:.22;transition:opacity .4s}#premio6 .fase.su{opacity:1}
  #premio6 .dopo{opacity:0;transition:opacity .6s}#premio6 .dopo.su{opacity:1}`;
  document.head.append(stile);
  const regole = el('', '', document.body), vedo = el('', '', document.body); regole.id = 'regole6'; vedo.id = 'vedo6';

  function mostraRegole(R) {
    const h = R.length * 108 - 8;
    regole.innerHTML = R.map((r, i) => `<div class="riga6"><b class="num">${i + 1}</b><span class="che">${finestra(r.si ? `<g transform="translate(0 3) scale(.8)">${COSE[r.si]}</g>` : '<circle cy="3" r="13" fill="none" stroke="#9fb0d8" stroke-width="3" stroke-dasharray="6 5"/>')}</span><svg width="34" height="24" viewBox="0 0 34 24"><path d="M2 12 H24" stroke="#1b1917" stroke-width="6"/><path d="M20 2 L33 12 L20 22 Z" fill="#1b1917"/></svg>${passi(r.m)}</div>`).join('')
      + `<svg class="dito" width="34" height="${h}" viewBox="0 0 34 ${h}"><path d="M17 40 V${h - 18}" stroke="#1b1917" stroke-width="9"/><path d="M17 40 V${h - 18}" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/><path d="M3 ${h - 22} L17 ${h} L31 ${h - 22} Z" fill="#fff" stroke="#1b1917" stroke-width="3"/><rect x="12" y="2" width="10" height="24" rx="5" fill="#f1c9a5" stroke="#1b1917" stroke-width="2.5"/><rect x="4" y="20" width="26" height="20" rx="7" fill="#f1c9a5" stroke="#1b1917" stroke-width="2.5"/></svg>`;
    regole.style.display = 'flex';
  }
  const accendi = i => [...regole.children].forEach((r, k) => r.classList.toggle('ora', k === i));
  const vedi = n => {
    vedo.innerHTML = '<svg width="56" height="40" viewBox="-20 -14 40 28"><path d="M-18 0 Q0 -20 18 0 Q0 20 -18 0 Z" fill="#fff" stroke="#1b1917" stroke-width="2.4"/><circle r="6.5" fill="#1b1917"/></svg>' + vedute(n).map(k => cosa(k, 78)).join('');
    vedo.style.display = 'flex';
  };

  // ---- il mondo: il molo all'alba, la città di là dal mare ----
  let M;
  const alba = () => G.tela(8, 256, g => { const f = g.createLinearGradient(0, 0, 0, 256); f.addColorStop(0, '#25406b'); f.addColorStop(.3, '#c9708a'); f.addColorStop(.5, '#ffc37a'); f.addColorStop(1, '#3d6f80'); g.fillStyle = f; g.fillRect(0, 0, 8, 256); });
  function scena(Q) {
    G.nuovaScena(0xd89478, 34, 90, 1.7, 1.3); G.S.background = alba(); G.mare(-.55);
    sfera(1.5, lume(0xfff0c0), 6.5, 1.6, -22);
    const finestre = [];
    for (let i = 0; i < 17; i++) {  // la città
      const x = -16 + i * 2, h = 1.4 + (i * 7 % 5) * .55;
      box(1.7, h, 1, mat(0x342b44), x, h / 2 - .5, -20);
      for (let y = 0; y < h - .8; y += .5) for (const dx of [-.4, .1, .5]) if ((i + y * 2 + dx * 10) % 3 > .7) finestre.push(box(.14, .16, .04, lume(0x8c7458), x + dx, y - .1, -19.45));
    }
    const X = i => (i - Q.meta / 2) * 1.6 + .5;
    const n0 = G.S.children.length;  // da qui alla barca: figure (il molo, la bandiera)
    const legno = mat(0x8a5a30, {emissive: 0x1d1208}), scuro = mat(0x4a3524);
    for (let i = 0; i <= Q.meta; i++) {
      box(1.4, .22, 1.35, i === Q.meta ? mat(0xe9b62c, {emissive: 0x3a2804}) : legno, X(i), -.11, 0);
      for (const dx of [-.36, 0, .36]) box(.04, .02, 1.35, scuro, X(i) + dx, .002, 0);
      solido('palo', cil(.09, .09, 1.1, scuro, X(i) - .55, -.25, -.82));
    }
    solido('asta', cil(.05, .05, 2.6, 0x2c2c2c, X(Q.meta) + .45, 1.3, -.62));
    const bandiera = box(.85, .5, .04, lume(0xffc300), X(Q.meta) + .9, 2.33, -.62);
    G.vivi.push(t => bandiera.rotation.y = Math.sin(t * 3) * .25);
    const barca = G.nave(2.8, 1.35, .56, {x: X(Q.meta) + 1.9, y: -.25, remi: false}).g;
    G.S.children.slice(n0).forEach(G.figura);
    G.figura(cil(2.5, 3.1, 3.45, mat(0x6e675c, {flatShading: true}), .5, .97, -5.2, G.S, 9));  // lo scoglio dove si vede la cosa (lo si guarda: e' una figura)
    const sole = new THREE.DirectionalLight(0xffd9a0, 1); sole.position.set(-2, 4, 8); G.S.add(sole);
    const otto = persona(X(Q.da), 0, {ry: .45});
    telecamera([0, 4.4, 10.6], [0, .9, -1.4], 41);
    M = {otto, X, barca, finestre, cose: [], pos: Q.da};
  }

  // ---- la cosa che Otto vede, sullo scoglio ----
  function oggetto(n, x) {
    if (n === 'faro') { G.faro(x, -5.2, .36); const f = G.S.children[G.S.children.length - 1]; f.position.y = 2.25; return f; }
    const g = gruppo(x, 2.65, -4.8); if (n === 'vela') g.scale.setScalar(.85);
    if (n === 'vela') {
      mesh(new THREE.CircleGeometry(1.5, 32), mat(0x1f6a78, {emissive: 0x0d2a30}), 0, .09, 0, g).rotation.x = -Math.PI / 2; G.nave(2.4, .95, .42, {padre: g, y: .25, remi: false});  // una pozza: la barca sta nell'acqua box(.09, 2.4, .09, 0x3a2416, 0, 1.55, 0, g);
      G.vela(1.15, 1.85, 1, g, 0, .85); G.vela(.85, 1.4, -1, g, 0, .85);
    } else if (n === 'granchio') {
      const ar = mat(0xf07a2c, {emissive: 0x3a1804});
      sfera(.62, ar, 0, .55, 0, g).scale.set(1.3, .7, .9);
      for (const s of [-1, 1]) {
        sfera(.3, ar, s * 1.05, 1.15, .1, g).scale.set(1, .8, .6); cil(.09, .09, .7, ar, s * .85, .8, .05, g).rotation.z = -s * .7;
        for (const z of [-.2, .25]) cil(.07, .05, .8, ar, s * .9, .25, z, g).rotation.z = s * 1.1;
        cil(.05, .05, .4, ar, s * .2, 1.05, .25, g); sfera(.15, lume(0xfffaf0), s * .2, 1.3, .25, g); sfera(.07, lume(0x111111), s * .2, 1.3, .39, g);
      }
    } else {
      const corpo = mesh(new THREE.LatheGeometry([[0, 0], [.55, 0], [.72, .7], [.55, 1.4], [0, 1.4]].map(p => new THREE.Vector2(...p)), 24), mat(0xa8672f, {emissive: 0x2a1606}), 0, .05, 0, g);
      corpo.castShadow = true; for (const y of [.35, 1.15]) cil(.69, .69, .12, 0x3a3b42, 0, y, 0, g);
    }
    return g;
  }
  async function appare(n) {
    M.cose.forEach(o => G.S.remove(o));
    M.cose = vedute(n).map((k, i, tutte) => oggetto(k, .5 + (tutte.length > 1 ? (i ? 1.3 : -1.3) : 0)));
    const misure = M.cose.map(o => o.scale.x); suono('passo', .9); vedi(n);
    await tween(.45, k => M.cose.forEach((o, i) => o.scale.setScalar(misure[i] * (k + Math.sin(k * Math.PI) * .35))));
  }

  // ---- i bottoni delle mosse ----
  function chiedi(R) {
    return new Promise(ok => {
      const P = $('programma'), C = $('scelte'); P.innerHTML = ''; C.innerHTML = ''; C.style.visibility = 'visible';
      R.map(r => r.m).sort((a, b) => a - b).forEach(m => {
        const b = el('mossa m6' + (m < 0 ? 'indietro' : m), passi(m, 108), C, () => {
          if (C.querySelector('.presa')) return;
          b.classList.add('presa'); if (window.C6) C6.pronto = false; suono('passo', .7); ok(m);
        });
      });
      $('piano').style.display = 'flex';
    });
  }

  async function cammino(m) {  // tante assi quante i passi; fuori dal molo si ferma
    for (let i = 0; i < Math.abs(m); i++) {
      const p = M.pos + Math.sign(m); if (p < 0 || p > (M.meta ?? 9)) return false;
      await cammina(M.otto, M.X(p), 0, .55); M.pos = p;
    }
    M.otto.g.rotation.y = .45; return true;
  }
  async function tuffo(m) {  // solo dopo l'errore: l'asse si rompe la presa e Otto finisce in acqua, poi risale
    const o = M.otto, x = o.g.position.x, via = Math.sign(m) * .8;
    await tween(.45, k => o.g.rotation.z = Math.sin(k * 30) * .25);
    suono('errore');
    await tween(.6, k => { o.g.position.set(x + via * k, Math.sin(k * Math.PI) * 1.1 - 1.6 * k, .9 * k); o.g.rotation.z = -Math.sign(m) * k * 2.2; });
    const gocce = Array.from({length: 16}, (_, i) => sfera(.09 + (i % 3) * .04, lume(0xdff4ff), x + via, -.4, .9));
    await tween(.8, k => gocce.forEach((g, i) => { const a = i * .4; g.position.set(x + via + Math.cos(a) * k * 1.3, -.4 + Math.sin(k * Math.PI) * (1 + (i % 4) * .3), .9 + Math.sin(a) * k * .6); }));
    gocce.forEach(g => G.S.remove(g));
  }
  async function risali(pos) {
    const o = M.otto, da = o.g.position.clone(), x = M.X(pos);
    await tween(.8, k => { o.g.position.set(da.x + (x - da.x) * k, da.y * (1 - k) + Math.sin(k * Math.PI) * 1.2, da.z * (1 - k)); o.g.rotation.z *= 1 - k; });
    o.g.position.set(x, 0, 0); o.g.rotation.set(0, .45, 0); o.riposo(); M.pos = pos;
  }

  // ---- il premio cresce a ogni quadro ----
  async function coriandoli(n) {
    const col = [0xffc300, 0x4C97FF, 0xe0301e, 0x4f9b4a, 0xffffff];
    const c = Array.from({length: n}, (_, i) => box(.12, .08, .02, lume(col[i % 5]), M.otto.g.position.x + (i * 37 % 100) / 14 - 3.5, 3.5 + (i * 53 % 100) / 40, (i * 29 % 100) / 50 - 1));
    await tween(2, k => c.forEach((p, i) => { p.position.y = 3.5 + (i * 53 % 100) / 40 - k * (3.5 + (i % 7) * .3); p.rotation.set(k * 9 + i, k * 7, i); }), k => k);
    c.forEach(p => G.S.remove(p));
  }
  async function fuochi() {
    for (const [x, y, c] of [[-4, 4, 0xffc300], [3, 4.6, 0xff5a8a], [0, 5, 0x6fe0ff]]) {
      suono('campana', .4);
      const s = Array.from({length: 24}, () => sfera(.08, lume(c), x, y, -6));
      await tween(.6, k => s.forEach((p, i) => p.position.set(x + Math.cos(i * .524) * k * (i % 2 ? 2 : 1.3), y + Math.sin(i * .524) * k * (i % 2 ? 2 : 1.3) - k * k * .5, -6)));
      s.forEach(p => G.S.remove(p));
    }
  }
  const salti = () => salta(M.otto, .6, .45).then(() => salta(M.otto, .6, .45));
  const giro = () => tween(.9, k => M.otto.g.rotation.y = .45 + k * Math.PI * 2);
  const luci = () => tween(1.8, k => M.finestre.forEach((f, i) => f.visible = k === 1 || Math.sin(k * 22 + i) > -.2));
  const {premio: pr, poi, scintilleSu, saluta, annuisce, inchino, stiracchia, balletto, saltelli} = G.PR;
  const PREMI = [  // il premio cresce a ogni quadro (EIN-3106)
    () => pr('6.1', async () => { await Promise.all([annuisce(M.otto, .6), scintilleSu(M.otto, 2, 0x6fdc6a, .6, .5)]); await aspetta(.6); }),
    () => pr('6.2', async () => { await Promise.all([saluta(M.otto, 1), scintilleSu(M.otto, 3, 0xffd34d, .8, .6)]); await aspetta(.4); }),
    () => pr('6.3', () => balletto(M.otto, 3, 1.5)),
    () => pr('6.4', async () => { await stiracchia(M.otto, .8); suono('campana', .35); await Promise.all([tween(1.4, k => M.finestre.forEach((f, i) => f.visible = k === 1 || Math.sin(k * 22 + i) > -.2)), scintilleSu(M.otto, 4, 0xffd34d, .9, .7)]); }),
    () => { suono('campana', .7); return pr('6.5', () => Promise.all([salti().then(giro), coriandoli(90)])); },
    () => pr('6.6', async () => {  // il piu' grande: salti, giro, coriandoli, finestre, fuochi e inchino
      await Promise.all([salti().then(giro).then(() => inchino(M.otto, .6)), coriandoli(160), luci(), fuochi()]);
    }),
  ];

  async function turno(Q, i, t) {  // Otto vede una cosa e il bambino sceglie la mossa, finché è giusta
    const n = Q.cose[t], r = regola(Q.regole, n), giusta = Q.regole[r].m;
    accendi(-1); vedo.style.display = 'none'; M.cose.forEach(o => G.S.remove(o)); M.cose = [];
    await appare(n);
    if (Q.nuovo && Q.nuovo[t] && !M.detto) { accendi(Q.nuovo[t][1]); dici(Q.nuovo[t][0]); await aspetta(2); accendi(-1); M.detto = true; }
    for (let errori = 0;; errori++) {
      const scelta = chiedi(Q.regole); window.C6 = {quadro: i, turno: t, giusta: giusta < 0 ? 'indietro' : giusta, mosse: Q.regole.map(x => x.m < 0 ? 'indietro' : x.m), pronto: true};
      dici(n === 'due' ? 'c6_v_due' : 'c6_v_' + n);
      const basta = G.aiutante(() => $('scelte').querySelector('.presa') ? null : $('scelte').querySelector('.m6' + (giusta < 0 ? 'indietro' : giusta)), errori);
      const m = await scelta; basta(); zitto();
      const da = M.pos;
      if (m === giusta) { accendi(r); await aspetta(.3); $('piano').style.display = 'none'; await cammino(m); suono('giusto', .5); await aspetta(.4); break; }
      $('piano').style.display = 'none';
      await cammino(m); await tuffo(m);
      dici('c6_no'); await risali(da);
      accendi(r); dici(n === 'due' ? 'c6_sp_due' : 'c6_sp_' + n); await aspetta(2);
    }
  }
  async function quadro(Q, i) {
    await G.dissolvi(() => { scena(Q); M.meta = Q.meta; G.contatore(i); mostraRegole(Q.regole); vedo.style.display = 'none'; $('piano').style.display = 'none'; });
    for (let t = 0; t < Q.cose.length; t++) { M.detto = false; await turno(Q, i, t); }
    G.contatore(i + 1); accendi(-1); vedo.style.display = 'none';
    suono('giusto');
    dici(['c6_ok1', 'c6_ok2', 'c6_ok3'][i % 3]);
    const premio = PREMI[i]();
    // si illumina solo la riga di cui parla la frase
    const una = {c6_sp_ok1: regola(Q.regole, Q.cose.at(-1)), c6_sp_ok2: Q.regole.length - 1, c6_sp_ok5: Q.regole.length - 1}[Q.spiega];
    const luce = (async () => { if (una !== undefined) return accendi(una); for (let k = 0; k < Q.regole.length; k++) { accendi(k); await aspetta(.8); } })();
    dici(Q.spiega); await premio; await luce;
    await G.avanti(); accendi(-1); zitto();
  }

  // ---- apertura in prima persona, poi il gioco risolve da solo ----
  async function tutorial() {
    await G.dissolvi(() => { scena(PROVA_UNO); M.meta = PROVA_UNO.meta; $('livelli').innerHTML = ''; mostraRegole(PROVA_UNO.regole); vedo.style.display = 'none'; $('piano').style.display = 'none'; });
    accendi(0); await dici('c6_t_se'); accendi(1); await dici('c6_t_altrimenti'); accendi(-1);
    for (let t = 0; t < PROVA_UNO.cose.length; t++) {
      const n = PROVA_UNO.cose[t], r = regola(PROVA_UNO.regole, n);
      accendi(-1); await appare(n);
      const scelta = chiedi(PROVA_UNO.regole); $('piano').style.pointerEvents = 'none';
      const v = dici(['c6_t_granchio', 'c6_t_faro', 'c6_t_ancora'][t]);
      await aspetta(.8); accendi(r);
      $('mano').style.left = '50%'; $('mano').style.top = '50%';
      await G.manoSu($('scelte').querySelector('.m6' + (PROVA_UNO.regole[r].m < 0 ? 'indietro' : 1)));
      const m = await scelta; $('piano').style.display = 'none';
      await cammino(m); suono('giusto', .5); await v;
    }
    $('piano').style.pointerEvents = 'auto'; accendi(-1); vedo.style.display = 'none'; zitto();
    await dici('tocca');
  }
  async function apertura() {
    await G.dissolvi(() => { scena(QUADRI[5]); $('livelli').innerHTML = ''; M.otto.g.position.x = M.X(0); telecamera([-4.5, 2.4, 6], [-2.6, 1.4, 0], 40); });
    const a = dici('c6_i1'); muoviCam(2.5, [-3.5, 2.8, 7], [-2.4, 1.3, -1]); await a;
    const b = dici('c6_i2'); muoviCam(2, [0, 3.6, 9], [1.5, 1, -14]); await b;
    const c = dici('c6_i3'); muoviCam(2, [0, 4.4, 10.6], [0, .9, -1.4]); await c;
    const d = dici('c6_i4'); await salta(M.otto, .4, .4); await d;
    mostraRegole(REGOLE2); const e = dici('c6_i5'); await appare('faro'); await e;
    vedo.style.display = 'none'; regole.style.display = 'none';
  }

  // ---- finale col botto (EIN-3108): 6 vignette, 12 secondi, solo i suoni «giusto» e «campana» ----
  async function finale() {
    regole.style.display = 'none'; vedo.style.display = 'none'; $('piano').style.display = 'none';
    let xc, zb = 1.75;
    await G.dissolvi(() => {
      scena(QUADRI[5]); $('livelli').innerHTML = ''; xc = M.X(2);
      M.barca.position.set(xc - 9, -.25, zb); M.otto.g.position.set(xc - 9.2, -.05, zb); M.otto.g.rotation.y = Math.PI / 2; M.otto.siedi();  // in barca si sta seduti
      telecamera([xc, 3.3, 10], [xc, 1.2, -1], 42);
    });
    const {otto, barca} = M, b = G.PR.berretto(otto), by = b.position.y;
    // 1 (0-2 s): la barca arriva da sinistra al molo, dondolando
    poi(1.8, () => suono('giusto'));
    await tween(2, k => { barca.position.x = xc - 9 + 7 * k; otto.g.position.x = barca.position.x - .2; barca.rotation.z = Math.sin(k * Math.PI * 4) * .06 * (1 - k); }, k => 1 - (1 - k) * (1 - k));
    // 2 (2-4 s): Otto salta sul molo e fa 2 salti con le braccia in alto, 2 scintille
    suono('campana');
    otto.riposo(); otto.g.rotation.y = 0;
    const da = otto.g.position.clone();
    await tween(.5, k => otto.g.position.set(da.x + (xc - da.x) * k, Math.sin(k * Math.PI) * .7, da.z + (0 - da.z) * k));
    for (let i = 0; i < 2; i++) { scintilleSu(otto, 1, 0xffd34d, .5, .5); await salta(otto, .55, .45); }
    await aspetta(.6);
    // 3 (4-6 s): agita il berretto in aria, scendono i coriandoli
    suono('giusto');
    await Promise.all([coriandoli(120), tween(1.8, k => {
      const s = Math.sin(Math.min(1, k * 3) * Math.PI / 2) * (k > .85 ? (1 - k) / .15 : 1);
      otto.bracci[1].rotation.z = .2 + s * 2.7; b.position.y = by + s * .55; b.position.x = Math.sin(k * Math.PI * 6) * .2 * s; b.rotation.z = Math.sin(k * Math.PI * 6) * .4 * s;
    })]);
    b.position.set(0, by, b.position.z); b.rotation.z = 0; otto.riposo();
    // 4 (6-8 s): Einstein entra da destra e saluta; Otto si gira verso di lui (la camera lascia Otto a sinistra)
    const F = document.createElement('div'); F.id = 'finale6';
    F.innerHTML = `<style>#finale6{position:fixed;inset:0;pointer-events:none;z-index:1}
      #finale6 .ein{position:absolute;bottom:4vh;right:6vw;height:min(62vh,58vw);transform:translateX(120%);transition:transform 1.3s ease-out}
      #finale6 .med{position:absolute;bottom:calc(4vh + min(30vh,28vw));right:calc(6vw + min(34vh,31vw));height:min(26vh,26vw);opacity:0;transform:scale(.2);transition:opacity .3s,transform .3s}
      #finale6 .med.su{opacity:1;transform:scale(1)}#finale6 .med.gira{animation:gira6 1s ease-in-out;filter:drop-shadow(0 0 18px #ffd34d)}
      #finale6 .med.via{transition:opacity .5s,transform .5s;opacity:0;transform:scale(.3)}
      @keyframes gira6{from{transform:rotateY(0)}to{transform:rotateY(360deg)}}</style>
      <svg class="ein" viewBox="-110 -300 220 306"><g class="corpo6">${scienziato()}</g></svg>
      <svg class="med" viewBox="-120 -180 240 300">${medaglia()}</svg>`;
    document.body.append(F);
    const E = F.querySelector('.ein'), D = F.querySelector('.med');
    muoviCam(1, [xc + 2.6, 3, 8.6], [xc + 2.4, 1.3, -1]);
    requestAnimationFrame(() => requestAnimationFrame(() => E.style.transform = 'translateX(0)'));
    await Promise.all([tween(.5, k => otto.g.rotation.y = k * Math.PI / 2.4), aspetta(1.4)]);
    E.animate([{transform: 'rotate(0)'}, {transform: 'rotate(-4deg)'}, {transform: 'rotate(4deg)'}, {transform: 'rotate(0)'}], {duration: 600 / G.VEL});  // saluta
    await aspetta(.6);
    // 5 (8-10 s): il badge gira una volta e brilla; Otto lo guarda a occhi grandi
    D.classList.add('su'); poi(.5, () => suono('campana', .8)); poi(1.2, () => suono('campana'));
    await aspetta(.3); D.classList.add('gira');
    await tween(1.7, k => otto.palpebre(1 + .4 * Math.min(1, k * 3)));
    // 6 (10-12 s): il badge sul petto di Otto, Otto alza le braccia, Einstein applaude, coriandoli e scintille
    suono('giusto'); D.classList.add('via');
    const img = new Image(), tex = new THREE.Texture(img);
    img.onload = () => tex.needsUpdate = true;
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="300" viewBox="-120 -180 240 300">${medaglia()}</svg>`);
    const sul = new THREE.Sprite(new THREE.SpriteMaterial({map: tex, transparent: true, depthTest: false}));
    sul.position.set(0, 1.32, otto.davanti(1.32) + .12); sul.scale.set(.34, .42, 1); otto.corpo.add(sul);
    E.animate([{transform: 'translateY(0)'}, {transform: 'translateY(-3vh)'}, {transform: 'translateY(0)'}], {duration: 450 / G.VEL, iterations: 4});  // applaude saltellando
    await Promise.all([coriandoli(140), luci(), scintilleSu(otto, 6, [0xffd34d, 0xffffff, 0xff9ad5], 1.2, 1.1),
      tween(1.9, k => { const s = Math.sin(k * Math.PI); otto.bracci.forEach((r, i) => r.rotation.z = (i ? 1 : -1) * (.2 + s * 2.6)); })]);
    otto.palpebre(1);
    F.remove();
  }
  async function premio() {
    const P = document.createElement('div'); P.id = 'premio6';
    P.innerHTML = `<svg viewBox="0 0 1000 560">
      <g transform="translate(150 370) scale(1.12)"><g class="salta6">${scienziato()}</g></g>
      <g class="dopo" id="med6" transform="translate(600 185)">${medaglia()}</g>
      <text class="dopo" id="nome6" x="600" y="352" text-anchor="middle" font-size="44" font-weight="900" fill="#ffd34d">Scienza dell'evasione</text>
      ${FASI.map((f, i) => `<g class="fase" id="fase6-${i}" transform="translate(${85 + i * 166} 470)"><rect x="-68" y="-62" width="136" height="138" rx="18" fill="#f6efdc" stroke="#1b1917" stroke-width="5"/><g transform="translate(0 6)">${f}</g><circle cx="-54" cy="-52" r="20" fill="#4f9b4a" stroke="#fff" stroke-width="3"/><text x="-54" y="-44" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">${i + 1}</text></g>`).join('')}
    </svg>`;
    await G.dissolvi(() => document.body.append(P));
    const su = s => P.querySelector(s).classList.add('su');
    await dici('c6_premio');
    suono('giusto'); suono('campana', .6); su('#med6'); G.festa(1);
    await dici('c6_e1');
    const v = dici('c6_e2');
    for (let i = 0; i < 6; i++) { su('#fase6-' + i); suono('passo', .7); await aspetta(.35); }
    await v;
    await dici('c6_e3');
    su('#nome6'); suono('campana', .8);
    P.querySelector('.salta6').animate([{transform: 'translateY(0)'}, {transform: 'translateY(-46px)'}, {transform: 'translateY(0)'}], {duration: 520, iterations: 8});
    for (const n of [1, 1, 1]) { G.festa(n); suono('campana', .7); suono('giusto'); await aspetta(.6); }
    await dici('c6_badge'); suono('giusto'); G.festa(1); zitto();
    window.PREMIAZIONE = () => true;  // il badge l'ha appena detto il gioco: il menu non lo ripete
    try { const chi = localStorage.getItem('ej-attivo'); localStorage.setItem('alcatraz-finita' + (chi ? '@' + chi : ''), '1'); localStorage.removeItem('alcatraz-punto'); } catch (e) {}  // il menu segna il gioco finito
  }

  if (daQuadro === 'sfondo') { scena(QUADRI[5]); M.cose = [oggetto('faro', .5)]; stile.remove(); regole.remove(); vedo.remove(); return; }  // solo il mondo, per window.__sfondo
  if (!daQuadro) { await apertura(); await tutorial(); }
  for (let i = daQuadro; i < QUADRI.length; i++) { G.segnaPunto(6, i); await quadro(QUADRI[i], i); }
  await finale();
  await premio();  // il badge resta sullo schermo: il gioco è finito
  regole.remove(); vedo.remove();
}
