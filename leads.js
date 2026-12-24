/* =====================================================================
   leads.js, captação de leads do portfólio
   Base: "Proposta Consolidada do Projeto de Site Portfólio 3D" e
         "Captura de Leads para Portfólio 3D" (De Vitrine a Motor de Vendas).
   Carregado por site.js em todas as páginas. Faz:
   • envio de leads (formulário de contato, newsletter, iscas digitais,
     checklist de prontidão) para o webhook do n8n, CONFIG.endpoint
   • marca como "quente" o lead com orçamento estimado ≥ CONFIG.limiteQuente
   • inscrição na newsletter no rodapé
   • pop-up de saída (exit-intent) oferecendo o Guia de Otimização
   Enquanto CONFIG.endpoint estiver vazio, os leads ficam só neste
   navegador (localStorage "leads"), nada sai do site.
   O token do Hostinger Reach NUNCA entra aqui: quem fala com o Reach é o n8n.
   ===================================================================== */
(function () {
'use strict';
if (window.LEADS) return;

const CONFIG = {
  endpoint: '',          // ex.: 'https://n8n.seudominio.com.br/webhook/leads'
  limiteQuente: 20000,   // R$, igual ao nó IF do Blueprint 1 no n8n
  popupDias: 7,          // depois de fechado, o pop-up de saída some por N dias
  popupAtraso: 8000,     // ms na página antes do pop-up poder aparecer
};

const scriptSrc = (document.currentScript && document.currentScript.src) || '';
const BASE = scriptSrc ? scriptSrc.replace(/[^/]*$/, '') : '';
const url = p => BASE + p;
const ler = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const gravar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const ingles = () => window.IDIOMA && window.IDIOMA() === 'en';

/* faixa de orçamento → valor numérico (o n8n compara com o limite) */
const FAIXAS = { 'ate-5k': 5000, '5k-20k': 20000 - 1, '20k-50k': 50000, '50k+': 80000 };

/* ---------- envio ---------- */
function enviar(dados) {
  const lead = Object.assign({}, dados);
  if (lead.site) return Promise.resolve({ ok: true, spam: true });   // honeypot (anti-spam)
  delete lead.site;
  lead.orcamento_valor = FAIXAS[lead.orcamento] || Number(lead.orcamento_valor) || 0;
  lead.quente = lead.orcamento_valor >= CONFIG.limiteQuente;
  lead.pagina = location.pathname.split('/').slice(-2).join('/');
  lead.idioma = ingles() ? 'en' : 'pt';
  lead.data = new Date().toISOString();
  let fila = []; try { fila = JSON.parse(ler('leads') || '[]'); } catch (e) {}
  fila.push(lead); gravar('leads', JSON.stringify(fila.slice(-50)));
  gravar('lead-capturado', '1');
  if (!CONFIG.endpoint) {
    if (lead.tipo !== 'contato') { // o formulário de contato já abre o WhatsApp sozinho
      const pular = ['data', 'pagina', 'idioma', 'quente', 'orcamento_valor', 'bot-field', 'form-name', 'consentimento'];
      const linhas = Object.entries(lead).filter(([k, v]) => v && !pular.includes(k)).map(([k, v]) => k + ': ' + v);
      window.open('https://wa.me/5511986962829?text=' + encodeURIComponent('Cadastro pelo site\n' + linhas.join('\n')), '_blank', 'noopener');
    }
    return Promise.resolve({ ok: true, local: true });
  }
  return fetch(CONFIG.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead), keepalive: true })
    .then(r => ({ ok: r.ok })).catch(() => ({ ok: false }));
}

/* ---------- CSS ---------- */
const css = document.createElement('style');
css.textContent = `
  .ld-hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;opacity:0}
  .ld-ok{border:1px solid rgba(var(--a1),.45);background:rgba(var(--a1),.08);border-radius:12px;padding:22px 24px;font-family:Inter,system-ui,sans-serif;color:var(--text)}
  .ld-ok b{display:block;font-size:17px;margin-bottom:4px;color:var(--yolk)}
  .ld-ok p{color:var(--muted);font-size:14px;margin:0}
  /* newsletter no rodapé */
  .rod-news{display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap;margin-top:44px;padding:26px 28px;border:1px solid var(--line);border-radius:14px;background:rgba(var(--a1),.04)}
  .rod-news h6{font:600 11px Inter,system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:var(--yolk);margin:0 0 6px}
  .rod-news p{margin:0;font-size:14px;color:var(--muted);max-width:440px}
  .rod-news form{display:flex;gap:8px;flex:1;max-width:460px;min-width:260px}
  .rod-news input[type=email]{flex:1;min-width:0;height:44px;padding:0 14px;border-radius:8px;border:1px solid var(--line);background:rgba(var(--bg-rgb),.6);color:var(--text);font:400 14px Inter,system-ui,sans-serif;outline:none}
  .rod-news input[type=email]:focus{border-color:var(--yolk)}
  .rod-news button{height:44px;padding:0 18px;border-radius:8px;border:0;background:var(--yolk);color:var(--on-acc);font:700 12px Inter,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;cursor:pointer}
  .rod-news button:hover{filter:brightness(1.1)}
  .rod-news .ld-ok{flex:1;max-width:460px;padding:14px 18px}
  /* pop-up de saída */
  .ld-ov{position:fixed;inset:0;z-index:1200;display:grid;place-items:center;padding:20px;background:rgba(0,0,0,.62);backdrop-filter:blur(6px);opacity:0;visibility:hidden;transition:.25s}
  .ld-ov.on{opacity:1;visibility:visible}
  .ld-cx{position:relative;width:min(520px,100%);border:1px solid var(--line);border-radius:18px;padding:38px 34px 30px;font-family:Inter,system-ui,sans-serif;color:var(--text);
    background:radial-gradient(circle at 85% 0%,rgba(var(--a1),.22),transparent 55%),var(--bg-2);box-shadow:0 30px 80px -20px rgba(0,0,0,.7);transform:translateY(12px);transition:.25s}
  .ld-ov.on .ld-cx{transform:none}
  .ld-cx .x{position:absolute;right:14px;top:12px;width:34px;height:34px;border:0;border-radius:50%;background:none;color:var(--muted);font-size:24px;cursor:pointer}
  .ld-cx .x:hover{color:var(--yolk)}
  .ld-cx .tag{font:600 11px Inter,system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:var(--yolk)}
  .ld-cx h3{font:900 30px/1.05 'Inter Tight',Inter,system-ui,sans-serif;text-transform:uppercase;margin:12px 0 12px}
  .ld-cx h3 span{color:var(--yolk)}
  .ld-cx p{color:var(--muted);font-size:15px;margin:0 0 20px}
  .ld-cx ul{margin:0 0 22px 18px;color:var(--text);font-size:14px;display:grid;gap:6px}
  .ld-cx form{display:grid;gap:10px}
  .ld-cx input[type=email],.ld-cx input[type=text]{height:48px;padding:0 14px;border-radius:8px;border:1px solid var(--line);background:rgba(var(--bg-rgb),.6);color:var(--text);font:400 15px Inter,system-ui,sans-serif;outline:none}
  .ld-cx input:focus{border-color:var(--yolk)}
  .ld-cx button[type=submit]{height:50px;border:0;border-radius:8px;background:var(--yolk);color:var(--on-acc);font:800 13px Inter,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;cursor:pointer}
  .ld-cx small{display:block;margin-top:12px;color:var(--muted);font-size:12px;text-align:center}
  .ld-cx small a{text-decoration:underline}
  @media (max-width:600px){ .rod-news{padding:22px 18px} .rod-news form{min-width:0;max-width:none;width:100%} .ld-cx{padding:34px 22px 24px} .ld-cx h3{font-size:25px} }
`;
document.head.appendChild(css);

/* ---------- formulários com data-lead (iscas, checklist, newsletter) ---------- */
const HP = '<input class="ld-hp" name="site" tabindex="-1" autocomplete="off" aria-hidden="true">';
function okBox(titulo, texto) { return `<div class="ld-ok" role="status"><b>${titulo}</b><p>${texto}</p></div>`; }
function prepararForm(form) {
  if (form.dataset.ldPronto) return; form.dataset.ldPronto = '1';
  if (!form.querySelector('[name="site"]')) form.insertAdjacentHTML('afterbegin', HP);
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const d = Object.fromEntries(new FormData(form).entries());
    d.tipo = form.dataset.lead; if (form.dataset.isca) d.isca = form.dataset.isca;
    const bt = form.querySelector('[type="submit"]'); if (bt) bt.disabled = true;
    enviar(d).then(() => {
      const t = ingles() ? 'One last step' : 'Falta só um passo';
      const p = ingles() ? 'Send the message that opened in WhatsApp to finish.' : 'Envie a mensagem que abriu no WhatsApp para concluir.';
      form.outerHTML = okBox(t, p);
      document.dispatchEvent(new CustomEvent('lead-enviado', { detail: d }));
    });
  });
}
function prepararTodos() { document.querySelectorAll('form[data-lead]').forEach(prepararForm); }

/* ---------- formulário de contato da página inicial (#wa-form) ----------
   O whatsapp.js abre a conversa; aqui o mesmo pedido vira lead no n8n. */
const contato = document.getElementById('wa-form');
if (contato) {
  contato.insertAdjacentHTML('afterbegin', HP);
  contato.addEventListener('submit', () => {
    const d = Object.fromEntries(new FormData(contato).entries());
    d.tipo = 'contato'; enviar(d);
  });
}

/* ---------- newsletter no rodapé ---------- */
function newsletter() {
  const grade = document.querySelector('footer.rod .rod-grade');
  if (!grade || document.querySelector('.rod-news')) return !!grade;
  grade.insertAdjacentHTML('afterend', `<div class="rod-news">
    <div><h6>Newsletter</h6><p>Dicas de arte 3D para jogos, bastidores de produção e materiais gratuitos. Um e-mail por mês, sem spam.</p></div>
    <form data-lead="newsletter" data-ok-titulo="Inscrição confirmada!" data-ok-texto="Obrigado. O próximo e-mail chega na sua caixa de entrada.">
      <input type="email" name="email" placeholder="Seu melhor e-mail" aria-label="E-mail" autocomplete="email" required>
      <button type="submit">Inscrever</button>
    </form></div>`);
  prepararTodos();
  return true;
}

/* ---------- pop-up de saída ---------- */
let ov = null;
function popup() {
  if (ov) return;
  ov = document.createElement('div'); ov.className = 'ld-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Material gratuito');
  ov.innerHTML = `<div class="ld-cx">
    <button type="button" class="x" aria-label="Fechar">×</button>
    <span class="tag">Material gratuito</span>
    <h3>Antes de sair, leve o <span>guia</span></h3>
    <p>O Guia do Diretor de Arte para Otimização de Arte para Jogos: o que conferir antes de mandar um asset para a engine.</p>
    <ul><li>Orçamento de polígonos por plataforma</li><li>LODs, texel density e atlas de textura</li><li>PBR e compressão sem perder qualidade</li></ul>
    <form data-lead="isca" data-isca="guia-otimizacao" data-ok-titulo="Guia a caminho!" data-ok-texto="Confira seu e-mail nos próximos minutos (veja também a caixa de promoções).">
      <input type="email" name="email" placeholder="Seu melhor e-mail" aria-label="E-mail" autocomplete="email" required>
      <button type="submit">Quero o guia</button>
    </form>
    <small>Sem spam. Cancele quando quiser. <a href="${url('paginas/isca-guia-otimizacao.html')}">Ver detalhes</a></small></div>`;
  document.body.appendChild(ov);
  prepararTodos();
  const fechar = () => { ov.classList.remove('on'); gravar('popup-saida', String(Date.now())); };
  ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('.x')) fechar(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && ov.classList.contains('on')) fechar(); });
  requestAnimationFrame(() => requestAnimationFrame(() => ov.classList.add('on')));
}
function podePopup() {
  if (ler('lead-capturado')) return false;
  if (document.querySelector('form[data-isca="guia-otimizacao"]')) return false;   // já está na página do guia
  const v = Number(ler('popup-saida') || 0);
  return !v || Date.now() - v > CONFIG.popupDias * 864e5;
}
const inicio = Date.now();
document.addEventListener('mouseout', e => {
  if (e.relatedTarget || e.clientY > 8 || Date.now() - inicio < CONFIG.popupAtraso) return;
  if (document.querySelector('.sp-ov.on, .ck.on')) return;   // busca, login ou cookies abertos
  if (matchMedia('(hover: none)').matches || !podePopup()) return;
  popup();
});

/* ---------- montagem ---------- */
prepararTodos();
if (!newsletter()) setTimeout(newsletter, 300);

window.LEADS = { enviar, popup, CONFIG, prepararTodos };
})();
