/* =====================================================================
   MENU DE ABAS VERTICAL (Galeria, Validador, QA, Pastas, Conceito, games)
   - Transforma a fileira de abas (nav .tabs) em um menu suspenso:
     o botão "01 Personagem 3D" abre a lista vertical, com 02…08 como
     submenu dentro do 01. Ao lado do botão aparece a aba atual (› 08 Conceito).
   - O HTML das abas continua igual em cada página; basta incluir este
     arquivo logo depois do </nav>:  <script src="menu-abas.js"></script>
   - Os links continuam com a classe "tab" (a Galeria troca a aba ativa por ela).
   ===================================================================== */
(function () {
  var box = document.querySelector('nav .tabs') || document.getElementById('tabs');
  if (!box || box.dataset.menuV) return;
  var tabs = [].slice.call(box.querySelectorAll('a.tab'));
  if (tabs.length < 2) return;

  if (!document.getElementById('menu-abas-css')) {
    var css = document.createElement('style');
    css.id = 'menu-abas-css';
    css.textContent = [
      '.menu-v{position:relative;display:flex;align-items:center;gap:14px;padding-top:10px;padding-bottom:14px;overflow:visible}',
      '.menu-v .gatilho{display:inline-flex;align-items:center;gap:10px;padding:10px 16px;border:1px solid var(--line);border-radius:var(--radius,4px);background:var(--bg-2);color:var(--text);font:inherit;font-size:14px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;transition:border-color .2s,color .2s}',
      '.menu-v .gatilho:hover,.menu-v.aberto .gatilho{border-color:var(--yolk);color:var(--yolk)}',
      '.menu-v .gatilho .n{font-size:11px;color:var(--yolk-dark)}',
      '.menu-v .seta{display:inline-block;font-size:10px;transition:transform .25s}',
      '.menu-v.aberto .seta{transform:rotate(180deg)}',
      '.menu-v .atual{font-size:14px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--yolk);white-space:nowrap}',
      '.menu-v .atual[hidden]{display:none}',
      '.menu-v .atual .sep{color:var(--muted);margin-right:10px}',
      '.menu-v .atual .n{font-size:11px;color:var(--yolk-dark);margin-right:8px}',
      '.menu-v .painel{position:absolute;top:calc(100% - 6px);left:var(--menu-v-x,40px);min-width:300px;padding:8px;border:1px solid var(--line);border-radius:var(--radius,4px);background:rgba(var(--bg-rgb),.97);backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.55);opacity:0;visibility:hidden;transform:translateY(-6px);transition:opacity .2s,transform .2s,visibility .2s;z-index:60}',
      '.menu-v.aberto .painel{opacity:1;visibility:visible;transform:none}',
      '.menu-v .painel a.tab{display:flex;align-items:center;padding:11px 14px;border-radius:var(--radius,4px);font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);white-space:nowrap;transition:background .15s,color .15s}',
      '.menu-v .painel a.tab::after{display:none}',
      '.menu-v .painel a.tab:hover,.menu-v .painel a.tab:focus-visible{background:var(--bg-3);color:var(--text);outline:none}',
      '.menu-v .painel a.tab .n{font-size:11px;color:var(--yolk-dark);margin-right:10px;min-width:18px}',
      '.menu-v .painel a.tab.raiz{color:var(--text)}',
      '.menu-v .sub{margin:4px 0 2px 22px;padding-left:10px;border-left:1px solid var(--line)}',
      '.menu-v .painel a.tab.active{color:var(--yolk);background:rgba(var(--a1),.08)}',
      '@media (max-width:700px){.menu-v .painel{left:20px;right:20px;min-width:0}}'
    ].join('\n');
    document.head.appendChild(css);
  }

  box.dataset.menuV = '1';
  box.classList.remove('tabs');
  box.classList.add('menu-v');
  var pad = parseFloat(getComputedStyle(box).paddingLeft) || 40;
  box.style.setProperty('--menu-v-x', pad + 'px');

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'gatilho';
  btn.setAttribute('aria-haspopup', 'true');
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = tabs[0].innerHTML + ' <span class="seta" aria-hidden="true">▼</span>';

  var atual = document.createElement('span');
  atual.className = 'atual';

  var painel = document.createElement('div');
  painel.className = 'painel';
  painel.id = 'menu-v-painel';
  btn.setAttribute('aria-controls', painel.id);

  var sub = document.createElement('div');
  sub.className = 'sub';
  tabs[0].classList.add('raiz');
  painel.appendChild(tabs[0]);
  tabs.slice(1).forEach(function (t) { sub.appendChild(t); });
  painel.appendChild(sub);

  box.textContent = '';
  box.appendChild(btn);
  box.appendChild(atual);
  box.appendChild(painel);

  function mostrarAtual() {
    var a = null;
    tabs.forEach(function (t) {
      var on = t.classList.contains('active');
      if (on) { a = t; t.setAttribute('aria-current', 'page'); } else t.removeAttribute('aria-current');
    });
    if (!a || a === tabs[0]) { atual.hidden = true; return; }
    atual.hidden = false;
    atual.innerHTML = '<span class="sep">›</span>' + a.innerHTML;
  }
  mostrarAtual();
  if (window.MutationObserver) {
    new MutationObserver(mostrarAtual).observe(painel, { subtree: true, attributes: true, attributeFilter: ['class'], childList: true, characterData: true });
  }

  function abrir(s) {
    box.classList.toggle('aberto', s);
    btn.setAttribute('aria-expanded', s ? 'true' : 'false');
  }
  btn.addEventListener('click', function (e) { e.stopPropagation(); abrir(!box.classList.contains('aberto')); });
  painel.addEventListener('click', function (e) { if (e.target.closest('a')) abrir(false); });
  document.addEventListener('click', function (e) { if (!box.contains(e.target)) abrir(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && box.classList.contains('aberto')) { abrir(false); btn.focus(); }
  });
})();
