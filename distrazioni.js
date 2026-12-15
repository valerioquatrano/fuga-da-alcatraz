// Fuga da Alcatraz: i personaggi che passano mentre il bambino pensa (gioco-accattivante/references/distrazioni.md, Valerio 13/12/2026).
// Si affacciano dal bordo destro, dicono una frase buffa e se ne vanno; non toccano il gioco e non si cliccano.
// PER CAMBIARE UN PERSONAGGIO si cambia solo la sua riga in PERSONAGGI: «disegno» (un SVG con i piedi in basso, viewBox 0 0 160 260)
// e «frasi» ([file in voci/ senza .mp3, testo di massimo 8 parole]). Le voci si registrano con genera-distrazioni.py (skill elevenlabs).
// Per toglierne uno basta cancellare la sua riga.
(() => {
  const C = 'stroke="#1b1917" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
  const testa = (y, extra = '') => `<ellipse cx="80" cy="${y}" rx="44" ry="47" fill="#0b0a0d" ${C}/><ellipse cx="62" cy="${y + 2}" rx="11" ry="8" fill="#fffaf0"/><ellipse cx="98" cy="${y + 2}" rx="11" ry="8" fill="#fffaf0"/>${extra}`;
  const PERSONAGGI = [
    {chi: 'la guardia assonnata',
      disegno: `<path d="M38 258 V160 H122 V258" fill="#14131a" ${C}/><path d="M30 175 Q80 120 130 175 L124 205 H36 Z" fill="#2a2830" ${C}/>
        <circle cx="80" cy="176" r="5" fill="#e39a35"/><circle cx="80" cy="194" r="5" fill="#e39a35"/>
        ${testa(92)}<path d="M50 88 h24 M86 88 h24" stroke="#0b0a0d" stroke-width="10"/><ellipse cx="80" cy="122" rx="12" ry="9" fill="#6b2a22"/>
        <path d="M34 62 Q80 30 126 62 L120 74 H40 Z" fill="#17161c" ${C}/><path d="M28 74 H132" stroke="#2a2830" stroke-width="9"/><circle cx="80" cy="56" r="6" fill="#e39a35"/>
        <text x="128" y="40" font-size="30" font-weight="900" fill="#fff6df" stroke="#1b1917" stroke-width="3" paint-order="stroke">z</text>`,
      frasi: [['d_guardia_1', 'Uaaah... cinque minuti e mi sveglio.'], ['d_guardia_2', 'Ronf... chi ha detto turno?']]},
    {chi: 'il cuoco del carcere',
      disegno: `<path d="M36 258 V162 H124 V258" fill="#e9e4d6" ${C}/><path d="M28 176 Q80 126 132 176 L126 210 H34 Z" fill="#f6efdc" ${C}/>
        <path d="M54 178 H106 V250 H54 Z" fill="#d9d3c2" ${C}/><path d="M118 190 L150 120" stroke="#8a8f99" stroke-width="8"/><ellipse cx="152" cy="112" rx="14" ry="10" fill="#8a8f99" ${C}/>
        ${testa(100)}<path d="M58 124 Q80 136 102 124" fill="none" stroke="#fffaf0" stroke-width="5"/>
        <path d="M42 68 Q30 30 60 32 Q70 8 92 22 Q122 12 120 42 Q140 50 118 68 Z" fill="#fffef8" ${C}/><path d="M44 66 H118 V78 H44 Z" fill="#fffef8" ${C}/>`,
      frasi: [['d_cuoco_1', 'Minestra di cavoli! Chi ne vuole?'], ['d_cuoco_2', 'Oggi patate! Evviva le patate!']]},
    {chi: 'un altro detenuto',
      disegno: `<path d="M40 258 V160 H120 V258" fill="#d8d0bc" ${C}/><path d="M40 182 H120 M40 206 H120 M40 230 H120" stroke="#100e10" stroke-width="10"/>
        <path d="M30 176 Q80 124 130 176 L124 206 H36 Z" fill="#d8d0bc" ${C}/><path d="M38 170 H122 M34 190 H126" stroke="#100e10" stroke-width="10"/>
        ${testa(98)}<path d="M88 100 h20" stroke="#0b0a0d" stroke-width="10"/><path d="M64 124 Q80 132 96 122" fill="none" stroke="#fffaf0" stroke-width="5"/>
        <path d="M40 66 Q80 34 120 66 L118 78 H42 Z" fill="#d8d0bc" ${C}/><path d="M44 62 H116 M42 74 H118" stroke="#100e10" stroke-width="8"/>
        <path d="M126 160 L150 92" stroke="#c9ced6" stroke-width="7" stroke-linecap="round"/><ellipse cx="152" cy="84" rx="9" ry="13" fill="#c9ced6" ${C}/>`,
      frasi: [['d_detenuto_1', 'Psst! Hai visto il mio cucchiaio?'], ['d_detenuto_2', 'Ho contato le mattonelle: tantissime!']]},
  ];

  // ---------------- da qui in giù non serve toccare niente ----------------
  const stile = document.createElement('style');
  stile.textContent = `#passa{position:fixed;right:0;top:33vh;width:170px;height:276px;transform:translateX(110%);transition:transform .55s cubic-bezier(.3,1.4,.5,1);pointer-events:none;z-index:1}
  #passa.dentro{transform:translateX(18%)}#passa svg{width:100%;height:100%;transform-origin:50% 100%}#passa.dentro svg{animation:buffo .5s ease-in-out infinite alternate}
  @keyframes buffo{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
  #passa .dice{position:absolute;right:150px;top:34px;width:max-content;max-width:300px;background:#f6efdc;color:#1b1917;border:3px solid #1b1917;border-radius:18px;padding:10px 16px;font-size:20px;display:none}
  #passa .dice::after{content:"";position:absolute;right:-14px;top:20px;border:8px solid transparent;border-left:12px solid #1b1917}`;
  document.head.append(stile);
  const box = document.createElement('div'); box.id = 'passa'; box.innerHTML = '<svg viewBox="0 0 160 260"></svg><div class="dice"></div>';
  addEventListener('DOMContentLoaded', () => document.body.append(box));
  let api = null, ultimo = 0, attesa = 0, prima = -1, giro = 0, adesso = null, clic = 0, nClic = 0;
  const pausa = () => 25000 + Math.random() * 20000;  // uno ogni 25-45 secondi
  function esci() {
    if (!adesso) return;
    const a = adesso; adesso = null; if (a.voce) a.voce.sfuma();
    box.classList.remove('dentro'); box.querySelector('.dice').style.display = 'none'; ultimo = performance.now(); attesa = pausa();
  }
  async function entra() {
    let i; do i = Math.floor(Math.random() * PERSONAGGI.length); while (PERSONAGGI.length > 1 && i === prima);  // mai lo stesso di fila
    prima = i; const P = PERSONAGGI[i], [file, testo] = P.frasi[giro++ % P.frasi.length];
    box.querySelector('svg').innerHTML = P.disegno; const dice = box.querySelector('.dice'); dice.textContent = testo;
    const mio = adesso = {}; box.classList.add('dentro'); window.__distrazioni.viste++;
    await new Promise(ok => setTimeout(ok, 600)); if (adesso !== mio) return;
    mio.voce = api.voce(file); if (!mio.voce) return esci();
    dice.style.display = 'block';
    await Promise.race([mio.voce.fine.then(() => new Promise(ok => setTimeout(ok, 900))), new Promise(ok => setTimeout(ok, 4200))]);
    if (adesso === mio) esci();
  }
  function guarda() {
    const t = performance.now(), n = api.tocchi();
    if (n !== nClic) { nClic = n; clic = t; }
    if (adesso) { if (!api.pensa()) esci(); return; }
    const fermo = t - clic;  // da quanto il bambino non tocca: e' li' che pensa, prima che arrivi la mano dell'aiuto (12 s)
    if (t - ultimo > attesa && api.pensa() && fermo > 2500 && fermo < 7000) entra();
  }
  window.__distrazioni = {
    PERSONAGGI, viste: 0,
    voci: () => PERSONAGGI.flatMap(p => p.frasi.map(f => f[0])),
    avvia(a) { if (api) return; api = a; ultimo = clic = performance.now(); attesa = pausa(); setInterval(guarda, 250); },
    via: esci,  // il gioco parla o cambia scena: il personaggio se ne va subito
  };
})();
