/* =====================================================================
   carrinho.js, carrinho de compras do portfólio (carregado pelo site.js)
   • botões com data-carrinho="<id>" adicionam o produto (data-qtd opcional)
   • ícone no topo com a contagem; gaveta lateral com quantidade (– / +),
     caixa para escolher o que vai pagar agora, remover e total
   • "Finalizar compra" leva os itens escolhidos ao checkout do Sr. Financeiro
   • o carrinho fica salvo neste navegador (localStorage "carrinho")
   ===================================================================== */
(function () {
'use strict';
if (window.CARRINHO) return;

const SERV = (window.SITE && SITE.LOJA && SITE.LOJA.servidor) || 'loja-em-breve';
const CHAVE = 'carrinho', QMAX = 20;
const LOJA_URL = (() => { const s = document.querySelector('script[src$="carrinho.js"]'); return s ? s.src.replace(/carrinho\.js.*$/, 'produtos.html') : 'produtos.html'; })();
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const real = v => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const dolar = v => 'US$ ' + Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const en = () => window.IDIOMA && window.IDIOMA() === 'en';
const T = (pt, eng) => en() ? eng : pt;

/* ---------- dados ---------- */
let itens = [];
try { itens = JSON.parse(localStorage.getItem(CHAVE) || '[]').filter(i => i && i.id && i.qtd > 0); } catch (e) { itens = []; }
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(itens)); } catch (e) {} desenhar(); };
let catalogo = null;
const carregarCatalogo = () => catalogo ? Promise.resolve(catalogo)
  : fetch(SERV + '/api/config').then(r => r.json()).then(c => (catalogo = c.produtos)).catch(() => null);
const prod = id => (catalogo || []).find(p => p.id === id);

function adicionar(id, qtd) {
  qtd = Math.max(1, Math.floor(qtd || 1));
  const i = itens.find(x => x.id === id);
  if (i) { i.qtd = Math.min(QMAX, i.qtd + qtd); i.sel = true; } else itens.push({ id, qtd: Math.min(QMAX, qtd), sel: true });
  salvar();
}

// voltando do pagamento aprovado: tira do carrinho o que foi pago (?pago=id1,id2)
const pago = new URLSearchParams(location.search).get('pago');
if (pago) {
  const ids = pago.split(',');
  itens = itens.filter(i => !ids.includes(i.id));
  try { localStorage.setItem(CHAVE, JSON.stringify(itens)); } catch (e) {}
  history.replaceState(null, '', location.pathname + location.hash);
}

/* ---------- CSS ---------- */
const css = document.createElement('style');
css.textContent = `
  .cr-btn{position:relative;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;flex:none;background:none;border:1px solid var(--line,rgba(255,255,255,.12));color:var(--text,#fff);cursor:pointer;transition:.2s}
  .cr-btn:hover{border-color:var(--yolk,#26BBFF);color:var(--yolk,#26BBFF)}
  .cr-btn svg{width:17px;height:17px}
  .cr-btn .cr-n{position:absolute;top:-5px;right:-5px;min-width:19px;height:19px;padding:0 5px;border-radius:10px;background:var(--yolk,#26BBFF);color:var(--on-acc,#04121C);font:800 11px/19px Inter,system-ui,sans-serif;text-align:center}
  .cr-btn .cr-n:empty{display:none}
  .cr-btn.flutua{position:fixed;left:20px;bottom:24px;z-index:140;width:52px;height:52px;background:rgba(var(--bg-rgb,16,16,20),.92);backdrop-filter:blur(10px)}
  .cr-btn.pula{animation:cr-pula .5s}
  @keyframes cr-pula{30%{transform:scale(1.25)}60%{transform:scale(.92)}}
  .cr-fundo{position:fixed;inset:0;z-index:300;background:rgba(0,0,0,.55);opacity:0;visibility:hidden;transition:.25s}
  .cr-gaveta{position:fixed;top:0;right:0;bottom:0;z-index:301;width:min(430px,100vw);display:flex;flex-direction:column;
    background:var(--bg-2,#16161A);border-left:1px solid var(--line,rgba(255,255,255,.12));box-shadow:-30px 0 60px rgba(0,0,0,.5);
    transform:translateX(100%);transition:transform .3s;font-family:Inter,system-ui,sans-serif;color:var(--text,#fff)}
  .cr-aberto .cr-fundo{opacity:1;visibility:visible}.cr-aberto .cr-gaveta{transform:none}
  .cr-topo{display:flex;align-items:center;justify-content:space-between;padding:22px 22px 14px;border-bottom:1px solid var(--line,rgba(255,255,255,.12))}
  .cr-topo h3{margin:0;font:800 20px 'Inter Tight',Inter,sans-serif;text-transform:uppercase;letter-spacing:.02em}
  .cr-topo small{display:block;color:var(--muted,#aaa);font-size:12px;font-weight:500;text-transform:none;letter-spacing:0;margin-top:2px}
  .cr-x{width:36px;height:36px;border-radius:50%;border:1px solid var(--line,rgba(255,255,255,.12));background:none;color:inherit;font-size:18px;cursor:pointer}
  .cr-x:hover{border-color:var(--yolk,#26BBFF);color:var(--yolk,#26BBFF)}
  .cr-lista{flex:1;overflow:auto;padding:10px 16px}
  .cr-item{display:grid;grid-template-columns:22px 1fr auto;gap:10px 12px;align-items:start;padding:14px 8px;border-bottom:1px solid var(--line,rgba(255,255,255,.08))}
  .cr-item.fora{opacity:.45}
  .cr-item input[type=checkbox]{width:18px;height:18px;margin-top:2px;accent-color:var(--yolk,#26BBFF);cursor:pointer}
  .cr-item b{display:block;font-size:14px;line-height:1.3}
  .cr-item small{display:block;color:var(--muted,#aaa);font-size:12px;margin-top:2px}
  .cr-qtd{display:inline-flex;align-items:center;margin-top:10px;border:1px solid var(--line,rgba(255,255,255,.15));border-radius:8px;overflow:hidden}
  .cr-qtd button{width:30px;height:30px;background:none;border:0;color:inherit;font-size:16px;cursor:pointer}
  .cr-qtd button:hover{background:rgba(var(--a1,38,187,255),.15);color:var(--yolk,#26BBFF)}
  .cr-qtd span{min-width:30px;text-align:center;font-weight:700;font-size:14px}
  .cr-dir{text-align:right}
  .cr-dir .cr-sub{font-weight:800;font-size:15px;white-space:nowrap}
  .cr-rm{margin-top:12px;background:none;border:0;color:var(--muted,#aaa);font-size:12px;cursor:pointer;text-decoration:underline}
  .cr-rm:hover{color:#ff7b7b}
  .cr-vazio{padding:50px 20px;text-align:center;color:var(--muted,#aaa)}
  .cr-vazio a{color:var(--yolk,#26BBFF)}
  .cr-pe{padding:18px 22px 22px;border-top:1px solid var(--line,rgba(255,255,255,.12));background:rgba(0,0,0,.18)}
  .cr-linha{display:flex;justify-content:space-between;align-items:baseline;font-size:13px;color:var(--muted,#aaa);margin-bottom:6px}
  .cr-linha.total{font-size:15px;color:var(--text,#fff);margin:10px 0 14px}
  .cr-linha.total b{font:800 24px 'Inter Tight',Inter,sans-serif}
  .cr-fim{width:100%;padding:15px;border:0;border-radius:10px;background:var(--yolk,#26BBFF);color:var(--on-acc,#04121C);font:800 13px Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;cursor:pointer}
  .cr-fim:disabled{opacity:.4;cursor:not-allowed}
  .cr-nota{margin:10px 0 0;font-size:11px;color:var(--muted,#aaa);text-align:center}
  .cr-aviso{position:fixed;left:50%;bottom:30px;z-index:302;transform:translate(-50%,20px);opacity:0;transition:.3s;pointer-events:none;
    background:var(--bg-3,#202024);border:1px solid var(--yolk,#26BBFF);color:var(--text,#fff);padding:12px 18px;border-radius:30px;font:600 13px Inter,sans-serif}
  .cr-aviso.on{opacity:1;transform:translate(-50%,0)}
`;
document.head.appendChild(css);

/* ---------- ícone ---------- */
const ICO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h2.6l2.4 11.2a1.6 1.6 0 0 0 1.6 1.3h8.7a1.6 1.6 0 0 0 1.6-1.2l1.6-7.3H6.1"/></svg>';
const btn = document.createElement('button');
btn.type = 'button'; btn.className = 'cr-btn'; btn.title = 'Carrinho'; btn.setAttribute('aria-label', 'Carrinho de compras');
btn.innerHTML = ICO + '<span class="cr-n"></span>';
const ut = document.querySelector('nav .ut');
if (ut) ut.insertBefore(btn, ut.querySelector('.ut-conta')); else { btn.classList.add('flutua'); document.body.appendChild(btn); }

/* ---------- gaveta ---------- */
const box = document.createElement('div');
box.innerHTML = `<div class="cr-fundo"></div><aside class="cr-gaveta" role="dialog" aria-label="Carrinho de compras">
  <div class="cr-topo"><h3>Carrinho<small></small></h3><button type="button" class="cr-x" aria-label="Fechar">✕</button></div>
  <div class="cr-lista"></div>
  <div class="cr-pe">
    <div class="cr-linha"><span class="cr-esc"></span><span></span></div>
    <div class="cr-linha total"><span>Total</span><b class="cr-total">R$ 0,00</b></div>
    <button type="button" class="cr-fim">Finalizar compra</button>
    <p class="cr-nota">Pix, cartão de crédito ou boleto · o link para baixar chega no seu e-mail</p>
  </div></aside><div class="cr-aviso" role="status"></div>`;
document.body.appendChild(box);
const lista = box.querySelector('.cr-lista');

function abrir() { document.documentElement.classList.add('cr-aberto'); carregarCatalogo().then(desenhar); }
function fechar() { document.documentElement.classList.remove('cr-aberto'); }
btn.addEventListener('click', abrir);
box.querySelector('.cr-x').addEventListener('click', fechar);
box.querySelector('.cr-fundo').addEventListener('click', fechar);
addEventListener('keydown', e => { if (e.key === 'Escape') fechar(); });

let tAviso;
function aviso(txt) {
  const a = box.querySelector('.cr-aviso'); a.textContent = txt; a.classList.add('on');
  clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove('on'), 2200);
}

function desenhar() {
  const n = itens.reduce((s, i) => s + i.qtd, 0);
  btn.querySelector('.cr-n').textContent = n ? String(n) : '';
  box.querySelector('.cr-topo small').textContent = n ? (n === 1 ? T('1 item', '1 item') : T(n + ' itens', n + ' items')) : '';
  const fim = box.querySelector('.cr-fim');
  if (!itens.length) {
    lista.innerHTML = `<div class="cr-vazio">${T('Seu carrinho está vazio.', 'Your cart is empty.')}<br><br><a href="${LOJA_URL}">${T('Ver produtos', 'See products')}</a></div>`;
    box.querySelector('.cr-total').textContent = real(0); box.querySelector('.cr-esc').textContent = '';
    fim.disabled = true; return;
  }
  if (catalogo === null) { lista.innerHTML = `<div class="cr-vazio">${T('Carregando…', 'Loading…')}</div>`; }
  else {
    // tira itens que saíram do catálogo
    itens = itens.filter(i => prod(i.id));
    lista.innerHTML = itens.map(i => {
      const p = prod(i.id);
      return `<div class="cr-item${i.sel === false ? ' fora' : ''}" data-id="${esc(i.id)}">
        <input type="checkbox" ${i.sel === false ? '' : 'checked'} aria-label="${T('Incluir nesta compra', 'Include in this purchase')}">
        <div><b>${esc(p.nome)}</b><small>${p.precoUSD ? `${dolar(p.precoUSD)} (${real(p.preco)})` : real(p.preco)} ${T('cada', 'each')}${p.tipo === 'servico' ? T(' · por sessão', ' · per session') : ''}</small>
          <div class="cr-qtd"><button type="button" data-d="-1" aria-label="${T('Menos', 'Less')}">–</button><span>${i.qtd}</span><button type="button" data-d="1" aria-label="${T('Mais', 'More')}">+</button></div></div>
        <div class="cr-dir"><div class="cr-sub">${real(p.preco * i.qtd)}</div><button type="button" class="cr-rm">${T('Remover', 'Remove')}</button></div></div>`;
    }).join('');
  }
  const esc_ = itens.filter(i => i.sel !== false && (catalogo === null || prod(i.id)));
  const total = catalogo ? esc_.reduce((s, i) => s + prod(i.id).preco * i.qtd, 0) : 0;
  box.querySelector('.cr-total').textContent = real(total);
  box.querySelector('.cr-esc').textContent = esc_.length < itens.length
    ? T(`${esc_.length} de ${itens.length} produtos escolhidos`, `${esc_.length} of ${itens.length} products selected`)
    : T('Todos os produtos escolhidos', 'All products selected');
  fim.disabled = !esc_.length;
}

lista.addEventListener('click', e => {
  const linha = e.target.closest('.cr-item'); if (!linha) return;
  const i = itens.find(x => x.id === linha.dataset.id); if (!i) return;
  const d = e.target.closest('[data-d]');
  if (d) { i.qtd = Math.min(QMAX, Math.max(1, i.qtd + Number(d.dataset.d))); salvar(); }
  else if (e.target.closest('.cr-rm')) { itens = itens.filter(x => x !== i); salvar(); }
});
lista.addEventListener('change', e => {
  if (e.target.type !== 'checkbox') return;
  const i = itens.find(x => x.id === e.target.closest('.cr-item').dataset.id);
  if (i) { i.sel = e.target.checked; salvar(); }
});

box.querySelector('.cr-fim').addEventListener('click', () => {
  const esc_ = itens.filter(i => i.sel !== false);
  if (!esc_.length) return;
  return window.open('https://wa.me/5511986962829', '_blank', 'noopener'); location.href = SERV + '/checkout.html?itens=' + encodeURIComponent(esc_.map(i => i.id + ':' + i.qtd).join(','))
    + '&voltar=' + encodeURIComponent(location.href.split('#')[0]);
});

/* ---------- botões "Adicionar ao carrinho" em qualquer página ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-carrinho]');
  if (!b) return;
  e.preventDefault();
  adicionar(b.dataset.carrinho, Number(b.dataset.qtd) || 1);
  btn.classList.remove('pula'); void btn.offsetWidth; btn.classList.add('pula');
  carregarCatalogo().then(() => { const p = prod(b.dataset.carrinho); aviso(T('Adicionado ao carrinho', 'Added to cart') + (p ? ': ' + p.nome : '')); });
});

window.CARRINHO = { adicionar, abrir, fechar, itens: () => itens.slice() };
desenhar();
})();
