/* =====================================================================
   LOGO OFICIAL DOUG PHIL: dois anéis orbitais com três esferas
   (vetor com as proporções de logo_dougphil/fundo_tranparente.png; o traço é
   mais grosso porque no menu o símbolo tem só 42 px).
   Substitui o círculo "DP" (.logo-mark) no topo e no rodapé (site.js).
   As linhas seguem a cor do texto, então funciona em fundo claro e escuro.
   A versão antiga (esfera de partículas) está em versoes/portfolio_v27_2026-12-23.
   Incluir logo depois do logo no HTML:  <script src="logo3d.js"></script>
   ===================================================================== */
(function () {
  var SVG = '<svg viewBox="-6 -6 522 562" width="100%" height="100%" fill="none" aria-hidden="true" style="display:block">' +
    '<g stroke="currentColor"><circle cx="255" cy="295" r="250" stroke-width="13"/><circle cx="255" cy="292" r="158" stroke-width="15"/></g>' +
    '<g fill="currentColor"><circle cx="258" cy="42" r="44"/><circle cx="50" cy="298" r="44"/></g>' +
    '<circle cx="412" cy="307" r="34" fill="currentColor" stroke="#E5242A" stroke-width="15"/></svg>';
  window.LOGO_DP = SVG;
  [].forEach.call(document.querySelectorAll('.logo-mark:not([data-logo])'), function (el) {
    el.dataset.logo = '1';
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText += ';width:42px;height:44px;border-radius:0;background:none;box-shadow:none;color:var(--text)';
    el.innerHTML = SVG;
  });
})();
