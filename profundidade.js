/* =====================================================================
   PROFUNDIDADE 3D NO SCROLL
   - Apresentação: ao rolar, o título recua para dentro da tela e a
     imagem de fundo se aproxima (efeito de câmera atravessando a cena).
   - Destaques: a imagem chega inclinada e "deita" de frente ao centro.
   - Projetos: os cards formam uma parede curva que se endireita no meio
     da tela, e inclinam seguindo o mouse, com um brilho de luz.
   Para mudar a intensidade, altere INTENSIDADE (0.5 = suave, 1.5 = forte).
   Desliga sozinho para quem ativou "reduzir movimento" no sistema.
   ===================================================================== */
(function () {
  const INTENSIDADE = 1;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const temMouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const K = INTENSIDADE;

  const css = document.createElement('style');
  css.textContent = `
    .hero{perspective:1100px}
    .hero-bg{position:absolute;inset:0;background:var(--bg) url(imagem_meta_v2/personagens/character-a1-apresentacao-mercado-do-deserto_dougphil.jpg) center 30%/cover no-repeat;will-change:scale,translate}
    #stage{will-change:scale,opacity}
    .hero .wrap{transform-origin:30% 100%;will-change:rotate,scale,translate,opacity}
    .feature .wrap{perspective:1400px}
    .feature-media{transform-origin:50% 100%;will-change:rotate,scale}
    .grid{perspective:1600px;transform-style:preserve-3d}
    .card{will-change:rotate,translate;transform-style:preserve-3d}
    .card .brilho{position:absolute;inset:0;z-index:3;pointer-events:none;opacity:0;transition:opacity .4s;
      background:radial-gradient(circle at var(--mx,50%) var(--my,50%),rgba(var(--a2),.28),rgba(var(--a2),0) 55%);mix-blend-mode:screen}
    .card:hover .brilho{opacity:1}
    .card:hover{box-shadow:0 40px 80px -30px rgba(var(--a1),.35)}
  `;
  document.head.appendChild(css);

  // camada da imagem de fundo da apresentação (antes ficava no próprio .hero)
  const hero = document.querySelector('.hero');
  let heroBg = null;
  if (hero) {
    heroBg = document.createElement('div');
    heroBg.className = 'hero-bg';
    hero.prepend(heroBg);
    hero.style.background = 'var(--bg)';
  }
  const stage = document.getElementById('stage');
  const heroWrap = hero && hero.querySelector('.wrap');
  const medias = [...document.querySelectorAll('.feature-media')];
  const cards = [...document.querySelectorAll('.grid .card')];

  // cada card guarda a inclinação do mouse, suavizada a cada quadro
  const mouse = new Map(cards.map(c => [c, { x: 0, y: 0, tx: 0, ty: 0 }]));
  cards.forEach(c => {
    const b = document.createElement('div'); b.className = 'brilho'; c.appendChild(b);
    if (!temMouse) return;
    c.addEventListener('mousemove', e => {
      const r = c.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      const m = mouse.get(c); m.tx = (px - .5) * 2; m.ty = (py - .5) * 2;
      c.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      c.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      acordar();
    });
    c.addEventListener('mouseleave', () => { const m = mouse.get(c); m.tx = 0; m.ty = 0; acordar(); });
  });

  const lim = (v, a, b) => Math.max(a, Math.min(b, v));
  let rodando = false;

  function quadro() {
    let mexendo = false;
    const H = innerHeight, meio = H / 2;

    // 1. apresentação, câmera atravessando a cena
    if (hero) {
      const p = lim(scrollY / hero.offsetHeight, 0, 1);
      heroBg.style.scale = (1 + .28 * p * K).toFixed(4);
      heroBg.style.translate = `0 ${(p * 18 * K).toFixed(2)}%`;
      if (stage) { stage.style.scale = (1 + .9 * p * K).toFixed(4); stage.style.opacity = (1 - p * .9).toFixed(3); }
      if (heroWrap) {
        heroWrap.style.rotate = `x ${(p * 28 * K).toFixed(2)}deg`;
        heroWrap.style.scale = (1 - p * .22 * K).toFixed(4);
        heroWrap.style.translate = `0 ${(-p * 120 * K).toFixed(1)}px ${(-p * 260 * K).toFixed(1)}px`;
        heroWrap.style.opacity = lim(1 - p * 1.4, 0, 1).toFixed(3);
      }
    }

    // 2. destaques, a imagem chega deitada e fica de frente no centro
    for (const m of medias) {
      const r = m.getBoundingClientRect();
      if (r.bottom < -200 || r.top > H + 200) continue;
      const d = lim(((r.top + r.height / 2) - meio) / H, -1, 1); // -1 acima, 0 centro, 1 abaixo
      m.style.rotate = `x ${(d * 7 * K).toFixed(2)}deg`;
      m.style.scale = (1 - Math.abs(d) * .03 * K).toFixed(4);
    }

    // 3. projetos, parede curva + inclinação pelo mouse
    const W = innerWidth;
    for (const c of cards) {
      if (c.offsetParent === null) continue; // card escondido pelo filtro
      const r = c.getBoundingClientRect();
      if (r.bottom < -200 || r.top > H + 200) continue;
      const dy = lim(((r.top + r.height / 2) - meio) / H, -1, 1);
      const dx = lim(((r.left + r.width / 2) - W / 2) / (W / 2), -1, 1);
      const m = mouse.get(c);
      m.x += (m.tx - m.x) * .12; m.y += (m.ty - m.y) * .12;
      if (Math.abs(m.tx - m.x) > .002 || Math.abs(m.ty - m.y) > .002) mexendo = true;

      // ângulos em graus: rx inclina para frente/trás, ry gira para os lados
      const rx = (dy * 16 * K) - m.y * 9;
      const ry = (-dx * 10 * K * (1 - Math.abs(dy) * .3)) + m.x * 11;
      const ang = Math.hypot(rx, ry);
      c.style.rotate = ang < .01 ? '0deg' : `${(rx / ang).toFixed(4)} ${(ry / ang).toFixed(4)} 0 ${ang.toFixed(2)}deg`;
      const z = -Math.abs(dy) * 180 * K + Math.hypot(m.x, m.y) * 30;
      c.style.translate = `0 0 ${z.toFixed(1)}px`;
    }

    if (mexendo) requestAnimationFrame(quadro); else rodando = false;
  }

  function acordar() { if (!rodando) { rodando = true; requestAnimationFrame(quadro); } }
  addEventListener('scroll', acordar, { passive: true });
  addEventListener('resize', acordar);
  document.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => setTimeout(acordar, 50)));
  acordar();
})();
