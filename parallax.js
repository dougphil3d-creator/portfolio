/* =====================================================================
   PARALLAX, as imagens se movem mais devagar que a página ao rolar.
   Para mudar a intensidade, altere FORCA (0.10 = suave, 0.25 = forte).
   Desliga sozinho para quem ativou "reduzir movimento" no sistema.
   ===================================================================== */
(function () {
  const FORCA = 0.18;
  const ALVOS = '.feature-media .art, .card .art, .story .art > div';

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // a imagem fica um pouco maior que a moldura, para sobrar espaço ao se mover
  const css = document.createElement('style');
  css.textContent = `
    .feature-media .art, .card .art, .story .art > div { inset: -14% 0 !important; will-change: translate; }
  `;
  document.head.appendChild(css);

  const els = [...document.querySelectorAll(ALVOS)];
  let pendente = false;

  function atualizar() {
    pendente = false;
    const meio = innerHeight / 2;
    for (const el of els) {
      const moldura = el.parentElement.getBoundingClientRect();
      if (moldura.bottom < -100 || moldura.top > innerHeight + 100) continue; // fora da tela
      const distancia = (moldura.top + moldura.height / 2) - meio;
      const max = moldura.height * 0.13; // nunca passa da sobra de 14%
      const y = Math.max(-max, Math.min(max, -distancia * FORCA));
      el.style.translate = `0 ${y.toFixed(1)}px`;
    }
  }
  function pedir() { if (!pendente) { pendente = true; requestAnimationFrame(atualizar); } }

  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir);
  // a página Insights recria os cards ao buscar/filtrar
  const grade = document.getElementById('grid');
  if (grade) new MutationObserver(() => { els.length = 0; els.push(...document.querySelectorAll(ALVOS)); pedir(); })
    .observe(grade, { childList: true });
  pedir();
})();
