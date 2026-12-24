/* =====================================================================
   SELETORES DE COR, dois botões no rodapé:
   - "Cor": círculo de cores para a cor de destaque (botões, links, degradês)
     + paletas prontas Unreal e Amarelo-ovo.
   - "Background": círculo de cores para o FUNDO do site inteiro
     (--bg, --bg-2, --bg-3, --bg-rgb). Funciona em paralelo com "Cor".
     Se o fundo ficar claro, o texto passa para escuro sozinho.
   As escolhas ficam salvas no navegador e valem para todas as páginas.
   ===================================================================== */
(function () {
  const raiz = document.documentElement;
  const guardar = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} };
  const ler = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };

  /* ---------- cores ---------- */
  function hsv2rgb(h, s, v) { // h 0-360, s/v 0-1
    const f = n => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); };
    return [f(5), f(3), f(1)].map(x => Math.round(x * 255));
  }
  const hex = c => '#' + c.map(x => x.toString(16).padStart(2, '0')).join('').toUpperCase();
  const mix = (a, b, t) => a.map((x, i) => Math.round(x + (b[i] - x) * t));
  const lum = c => (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;

  /* ---------- "Cor": cor de destaque ---------- */
  const VARS_COR = ['--yolk', '--yolk-bright', '--yolk-deep', '--yolk-dark', '--a1', '--a2', '--a3', '--a4',
    '--on-acc', '--estrela-1', '--estrela-2', '--g1', '--g2', '--g3'];
  function paletaCor(h, s, v) {
    const base = hsv2rgb(h, s, v);
    const clara = mix(base, [255, 255, 255], .22);
    const viz1 = hsv2rgb((h + 45) % 360, Math.min(1, s * .9 + .1), v * .9);   // vizinha para o degradê
    const viz2 = hsv2rgb((h + 320) % 360, Math.min(1, s * .9 + .1), v * .95);
    const escura = mix(base, [0, 0, 0], .65);
    return {
      '--yolk': hex(base), '--yolk-bright': hex(clara), '--yolk-deep': hex(viz1), '--yolk-dark': hex(escura),
      '--a1': base.join(','), '--a2': clara.join(','), '--a3': viz1.join(','), '--a4': viz2.join(','),
      '--on-acc': lum(base) > .55 ? '#101014' : '#FFFFFF',
      '--estrela-1': base.join(','), '--estrela-2': mix(base, [255, 255, 255], .8).join(','),
      '--g1': hex(clara), '--g2': hex(viz1), '--g3': hex(viz2),
    };
  }

  /* ---------- "Background": fundo do site ---------- */
  // --text-soft e --ghost-*: só existem no fundo claro; no escuro as páginas usam a cor original (fallback do var())
  const VARS_FUNDO = ['--bg', '--bg-2', '--bg-3', '--bg-rgb', '--text', '--muted', '--line', '--text-soft', '--muted-soft',
    '--ghost-bg', '--ghost-bg-hover', '--ghost-txt', '--ok', '--fail', '--warn', '--opt-bg', '--cyan', '--texto-fundo'];
  function paletaFundo(h, s, v) {
    const bg = hsv2rgb(h, s, v), claro = lum(bg) > .5;
    const alvo = claro ? [0, 0, 0] : [255, 255, 255];           // as camadas 2 e 3 se afastam do fundo
    const p = {
      '--bg': hex(bg), '--bg-2': hex(mix(bg, alvo, .035)), '--bg-3': hex(mix(bg, alvo, .085)), '--bg-rgb': bg.join(','),
      '--text': claro ? '#101014' : '#FFFFFF', '--muted': claro ? '#4F5560' : '#A9AEB8',
      '--line': claro ? 'rgba(0,0,0,.14)' : 'rgba(255,255,255,.12)',
    };
    if (claro) Object.assign(p, {
      '--text-soft': '#3A3F48', '--muted-soft': '#5A606B', '--ghost-bg': 'rgba(0,0,0,.08)', '--ghost-bg-hover': 'rgba(0,0,0,.14)', '--ghost-txt': '#101014',
      '--ok': '#1E8045', '--fail': '#B8322A', '--warn': '#9A5B00', '--opt-bg': hex(bg), '--cyan': '#007C88',   // --cyan: neon do validador
      '--texto-fundo': '#000000',   // parágrafos que eram cinza-claro fixo ficam pretos só no fundo claro
    });
    return p;
  }
  // fundo salvo antes de existir --texto-fundo: recalcula a partir do HSV guardado e aplica já
  try {
    const salvo = JSON.parse(ler('fundo-vars') || 'null'), hsvS = JSON.parse(ler('fundo-hsv') || 'null');
    if (salvo && hsvS && !('--texto-fundo' in salvo)) {
      const novo = paletaFundo(hsvS.h, hsvS.s, hsvS.v);
      if ('--texto-fundo' in novo) {
        guardar('fundo-vars', JSON.stringify(novo));
        Object.entries(novo).forEach(([k, v]) => raiz.style.setProperty(k, v));
      }
    }
  } catch (e) {}

  /* ---------- visual (vale para os dois botões) ---------- */
  const css = document.createElement('style');
  css.textContent = `
    .cor{position:relative;display:inline-flex}
    .cor + .cor{margin-left:22px}
    .cor-btn{display:inline-flex;align-items:center;gap:9px;background:none;border:0;padding:0;cursor:pointer;font:inherit;color:inherit;letter-spacing:inherit}
    .cor-btn:hover{color:var(--text)}
    .cor-bola{width:18px;height:18px;border-radius:50%;flex:none;background:conic-gradient(red,#ff0,lime,cyan,blue,#f0f,red);
      box-shadow:inset -3px -3px 6px rgba(0,0,0,.35),inset 2px 2px 4px rgba(255,255,255,.45),0 0 12px rgba(var(--a1),.5);transition:transform .4s}
    .cor-bola.fundo{background:var(--bg);box-shadow:inset 0 0 0 2px var(--line),inset -3px -3px 6px rgba(0,0,0,.35),0 0 0 1px rgba(255,255,255,.25)}
    .cor-btn:hover .cor-bola,.cor.aberto .cor-bola{transform:rotate(180deg)}
    .cor-seta{font-size:10px;opacity:.6;transition:transform .25s}
    .cor.aberto .cor-seta{transform:rotate(180deg)}
    .cor-menu{position:absolute;top:calc(100% + 18px);right:-20px;width:272px;padding:18px;z-index:200;
      background:rgba(var(--bg-rgb),.97);backdrop-filter:blur(14px);border:1px solid var(--line);border-radius:16px;
      box-shadow:0 30px 60px -20px rgba(0,0,0,.75);opacity:0;visibility:hidden;transform:translateY(-8px);transition:opacity .25s,transform .25s,visibility .25s;
      color:var(--text);font-size:14px;letter-spacing:normal;text-transform:none}
    .rod-tema .cor-menu{top:auto;bottom:calc(100% + 14px);left:0;right:auto}
    .cor.aberto .cor-menu{opacity:1;visibility:visible;transform:none}
    .cor-menu h5{font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);font-weight:600;margin:0 0 12px}
    .roda{position:relative;width:236px;height:236px;margin:0 auto;touch-action:none;cursor:crosshair}
    .roda canvas{width:100%;height:100%;border-radius:50%;display:block;box-shadow:0 0 0 1px var(--line),0 18px 40px -18px rgba(0,0,0,.8)}
    .roda .mira{position:absolute;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;border:3px solid #fff;
      box-shadow:0 0 0 1px rgba(0,0,0,.5),0 4px 10px rgba(0,0,0,.5);pointer-events:none}
    .brilho-cor{display:flex;align-items:center;gap:10px;margin:16px 0 6px;font-size:12px;color:var(--muted)}
    .brilho-cor input{flex:1;-webkit-appearance:none;appearance:none;height:10px;border-radius:10px;outline:none;cursor:pointer}
    .brilho-cor input::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:#fff;border:2px solid rgba(0,0,0,.4);box-shadow:0 2px 6px rgba(0,0,0,.5)}
    .brilho-cor input::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:#fff;border:2px solid rgba(0,0,0,.4)}
    .cor-hex{display:flex;align-items:center;gap:10px;margin-top:10px;font:600 13px ui-monospace,Consolas,monospace;color:var(--text)}
    .cor-hex i{width:26px;height:26px;border-radius:7px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)}
    .cor-hex span{color:var(--muted);font-family:inherit;font-weight:500;margin-left:auto;font-size:11px;letter-spacing:.08em;text-transform:uppercase}
    .cor-sep{height:1px;background:var(--line);margin:16px 0 14px}
    .cor-prontas{display:flex;gap:10px}
    .cor-op{flex:1;display:flex;align-items:center;gap:10px;padding:8px;border-radius:10px;border:1px solid var(--line);background:none;
      color:var(--text);cursor:pointer;font:600 12px Inter,system-ui,sans-serif;transition:.2s}
    .cor-op:hover{background:rgba(127,127,127,.12)}
    .cor-op.on{border-color:var(--yolk);background:rgba(var(--a1),.1)}
    .cor-op i{width:26px;height:26px;border-radius:50%;flex:none;box-shadow:inset -4px -5px 9px rgba(0,0,0,.45)}
  `;
  document.head.appendChild(css);

  /* ---------- um seletor (círculo + brilho + opções prontas) ---------- */
  function criarSeletor(cfg) {
    let hsv = { ...cfg.hsvInicial };
    try { const c = JSON.parse(ler(cfg.chaveHsv)); if (c) hsv = c; } catch (e) {}

    const caixa = document.createElement('div');
    caixa.className = 'cor ' + cfg.classe;
    caixa.innerHTML = `
      <button type="button" class="cor-btn" aria-haspopup="true" aria-expanded="false"><span class="cor-bola ${cfg.bola || ''}"></span>${cfg.titulo}<span class="cor-seta">▾</span></button>
      <div class="cor-menu">
        <h5>Arraste no círculo</h5>
        <div class="roda"><canvas width="472" height="472"></canvas><span class="mira"></span></div>
        <label class="brilho-cor">☀<input type="range" min="${cfg.brilhoMin}" max="${cfg.brilhoMax}" value="100" aria-label="Brilho"></label>
        <div class="cor-hex"><i></i><b></b><span></span></div>
        <div class="cor-sep"></div>
        <h5>${cfg.tituloProntas}</h5>
        <div class="cor-prontas">${cfg.prontas.map(t => `<button type="button" class="cor-op" data-id="${t.id}"><i style="background:${t.esfera}"></i>${t.nome}</button>`).join('')}</div>
      </div>`;

    const btn = caixa.querySelector('.cor-btn');
    const roda = caixa.querySelector('.roda'), cv = roda.querySelector('canvas'), mira = roda.querySelector('.mira');
    const brilho = caixa.querySelector('.brilho-cor input');
    const amostra = caixa.querySelector('.cor-hex i'), txtHex = caixa.querySelector('.cor-hex b'), rotulo = caixa.querySelector('.cor-hex span');

    function aplicar(salvar) {
      const p = cfg.paleta(hsv.h, hsv.s, hsv.v);
      cfg.aoAplicar && cfg.aoAplicar();
      for (const k in p) raiz.style.setProperty(k, p[k]);
      if (salvar) cfg.salvar(p, hsv);
    }
    // desenha o círculo: ângulo = matiz, distância do centro = saturação
    function desenharRoda() {
      const ctx = cv.getContext('2d'), N = cv.width, R = N / 2, img = ctx.createImageData(N, N);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const dx = x - R, dy = y - R, d = Math.hypot(dx, dy), i = (y * N + x) * 4;
        if (d > R) { img.data[i + 3] = 0; continue; }
        const h = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;
        const c = hsv2rgb(h, d / R, Math.max(hsv.v, cfg.rodaMin || 0)); // rodaMin: deixa o círculo visível mesmo com fundo escuro
        img.data[i] = c[0]; img.data[i + 1] = c[1]; img.data[i + 2] = c[2];
        img.data[i + 3] = d > R - 1.5 ? Math.round((R - d) / 1.5 * 255) : 255; // borda suave
      }
      ctx.putImageData(img, 0, 0);
    }
    function marcar() {
      const a = hsv.h * Math.PI / 180, r = hsv.s * 50;
      mira.style.left = (50 + Math.cos(a) * r) + '%'; mira.style.top = (50 + Math.sin(a) * r) + '%';
      const c = hex(hsv2rgb(hsv.h, hsv.s, hsv.v));
      mira.style.background = c; amostra.style.background = c; txtHex.textContent = c;
      brilho.value = Math.round(hsv.v * 100);
      brilho.style.background = `linear-gradient(90deg,#000,${hex(hsv2rgb(hsv.h, hsv.s, 1))})`;
      const at = cfg.atual();
      rotulo.textContent = at === 'custom' ? 'Personalizada' : 'Arraste para criar';
      caixa.querySelectorAll('.cor-op').forEach(o => o.classList.toggle('on', o.dataset.id === at));
    }

    // arrastar no círculo, aplica em tempo real (no máximo 1x por quadro)
    let pend = false;
    function pegar(e) {
      const r = roda.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2;
      hsv.h = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;
      hsv.s = Math.min(1, Math.hypot(dx, dy) / (r.width / 2));
      if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; aplicar(false); marcar(); }); }
    }
    roda.addEventListener('pointerdown', e => { e.preventDefault(); roda.setPointerCapture(e.pointerId); pegar(e); });
    roda.addEventListener('pointermove', e => { if (roda.hasPointerCapture(e.pointerId)) pegar(e); });
    roda.addEventListener('pointerup', () => { aplicar(true); marcar(); });
    brilho.addEventListener('input', () => { hsv.v = brilho.value / 100; desenharRoda(); aplicar(false); marcar(); });
    brilho.addEventListener('change', () => { aplicar(true); marcar(); });

    caixa.querySelectorAll('.cor-op').forEach(o => o.addEventListener('click', () => {
      const t = cfg.prontas.find(x => x.id === o.dataset.id);
      if (t.hsv) { hsv = { ...t.hsv }; desenharRoda(); }
      cfg.escolherPronta(t, hsv, aplicar); marcar();
    }));
    const abrir = v => { caixa.classList.toggle('aberto', v); btn.setAttribute('aria-expanded', v); };
    btn.addEventListener('click', e => { e.stopPropagation(); const v = !caixa.classList.contains('aberto'); fecharTodos(); abrir(v); });
    document.addEventListener('click', e => { if (!caixa.contains(e.target)) abrir(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape') abrir(false); });
    caixa._fechar = () => abrir(false);
    caixa._iniciar = () => { desenharRoda(); marcar(); };
    return caixa;
  }
  const seletores = [];
  const fecharTodos = () => seletores.forEach(c => c._fechar());

  /* ---------- botão "Cor" ---------- */
  const atualCor = () => raiz.dataset.tema === 'ovo' ? 'ovo' : raiz.dataset.tema === 'custom' ? 'custom' : 'unreal';
  seletores.push(criarSeletor({
    classe: 'cor-destaque', titulo: 'Cor', tituloProntas: 'Paletas prontas', brilhoMin: 35, brilhoMax: 100,
    hsvInicial: { h: 200, s: .85, v: 1 }, chaveHsv: 'tema-hsv', paleta: paletaCor, atual: atualCor,
    aoAplicar: () => { raiz.dataset.tema = 'custom'; },
    salvar: (p, hsv) => { guardar('tema', 'custom'); guardar('tema-vars', JSON.stringify(p)); guardar('tema-hsv', JSON.stringify(hsv)); },
    prontas: [
      { id: 'unreal', nome: 'Unreal', esfera: 'radial-gradient(circle at 32% 28%,#fff 0,#9be3ff 10%,#26BBFF 34%,#B665E9 68%,#2AE5B3 100%)' },
      { id: 'ovo', nome: 'Amarelo-ovo', esfera: 'radial-gradient(circle at 32% 28%,#fff8e1 0,#FFC93C 22%,#F6B21B 50%,#D98E04 78%,#8A5A00 100%)' },
    ],
    escolherPronta: t => {
      VARS_COR.forEach(k => raiz.style.removeProperty(k));
      if (t.id === 'ovo') raiz.dataset.tema = 'ovo'; else delete raiz.dataset.tema;
      guardar('tema', t.id); guardar('tema-vars', null);
    },
  }));

  /* ---------- botão "Background" ---------- */
  const atualFundo = () => ler('fundo-pronto') || (ler('fundo-vars') ? 'custom' : 'original');
  seletores.push(criarSeletor({
    classe: 'cor-fundo', titulo: 'Background', bola: 'fundo', tituloProntas: 'Fundos prontos', brilhoMin: 0, brilhoMax: 100, rodaMin: .6,
    hsvInicial: { h: 240, s: .2, v: .08 }, chaveHsv: 'fundo-hsv', paleta: paletaFundo, atual: atualFundo,
    aoAplicar: () => VARS_FUNDO.forEach(k => raiz.style.removeProperty(k)),   // limpa o fundo anterior (ex.: claro → escuro)
    salvar: (p, hsv) => { guardar('fundo-vars', JSON.stringify(p)); guardar('fundo-hsv', JSON.stringify(hsv)); guardar('fundo-pronto', null); },
    prontas: [
      { id: 'original', nome: 'Original', esfera: '#101014' },
      { id: 'claro', nome: 'Claro', esfera: '#F3F2EE', hsv: { h: 45, s: .02, v: .95 } },
    ],
    escolherPronta: (t, hsv, aplicar) => {
      if (t.id === 'original') {   // volta ao fundo do tema (tema.css)
        VARS_FUNDO.forEach(k => raiz.style.removeProperty(k));
        guardar('fundo-vars', null); guardar('fundo-hsv', null); guardar('fundo-pronto', null);
      } else { aplicar(true); guardar('fundo-pronto', t.id); }
    },
  }));

  // onde colocar: no rodapé (montado pelo site.js); página sem esse rodapé usa o menu, como antes
  function montar() {
    const [cor, fundo] = seletores;
    const rodape = document.querySelector('footer.rod .rod-base');
    if (rodape) {
      const linha = document.createElement('div'); linha.className = 'rod-tema';
      linha.append(cor, fundo); rodape.after(linha);
      seletores.forEach(c => c._iniciar());
      return;
    }
    const contato = document.querySelector('.nav-links a[href="#contato"]') || document.querySelector('nav .nav-links');
    if (contato) contato.after(cor);
    else {
      const voltar = document.querySelector('nav .back');
      if (voltar) { cor.style.marginLeft = 'auto'; fundo.style.marginRight = '28px'; voltar.before(cor); }
      else { const alvo = document.querySelector('nav .wrap') || document.querySelector('nav'); if (!alvo) return; alvo.appendChild(cor); }
    }
    cor.after(fundo);
    seletores.forEach(c => c._iniciar());
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
