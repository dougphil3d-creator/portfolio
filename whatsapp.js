/* =====================================================================
   CONTATO PELO WHATSAPP
   Coloque aqui o SEU número, só com números:
   código do país (55) + DDD + número.   Ex: 11 98765-4321  ->  5511987654321
   ===================================================================== */
const WHATSAPP_NUMERO = '5511986962829';
const WHATSAPP_MSG_PADRAO = 'Olá, Doug! Vi seu portfólio e gostaria de conversar sobre um projeto.';
const WHATSAPP_MSG_EN = "Hi, Doug! I saw your portfolio and I'd like to talk about a project."; // usada quando o site está em inglês

(function () {
  const link = txt => `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(txt)}`;
  const configurado = !/^550+$/.test(WHATSAPP_NUMERO);

  function abrir(txt) {
    if (!configurado) {
      alert('O número do WhatsApp ainda não foi configurado.\nAbra o arquivo whatsapp.js e coloque seu número em WHATSAPP_NUMERO.');
      return;
    }
    window.open(link(txt), '_blank', 'noopener');
  }

  const icone = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.5-.5-1-1.1-1.3-1.7-.1-.2 0-.4.1-.5l.4-.5.3-.5v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.6.6-.9 1.4-.9 2.2.1.9.4 1.8 1 2.6 1.1 1.6 2.5 2.9 4.2 3.7.5.2 1 .4 1.4.5.6.2 1.1.2 1.7.1.6-.1 1.6-.7 1.8-1.3.2-.5.2-1 .1-1.1l-.6-.1z"/></svg>';

  // estilos do botão flutuante e do formulário
  const css = document.createElement('style');
  css.textContent = `
    .wa-float{position:fixed;right:24px;bottom:24px;z-index:90;display:flex;align-items:center;gap:10px;
      background:#25D366;color:#fff;border:0;border-radius:40px;padding:14px 20px 14px 16px;font:700 14px Inter,system-ui,sans-serif;
      cursor:pointer;box-shadow:0 10px 30px -8px rgba(37,211,102,.6);transition:.25s}
    .wa-float:hover{transform:translateY(-3px);box-shadow:0 16px 40px -8px rgba(37,211,102,.75)}
    .wa-float svg{width:26px;height:26px}
    .wa-float::before{content:"";position:absolute;inset:0;border-radius:40px;border:2px solid #25D366;animation:waPulse 2.2s infinite}
    @keyframes waPulse{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.25);opacity:0}}
    @media (max-width:600px){.wa-float span{display:none}.wa-float{padding:14px}}

    .wa-form{position:relative;max-width:620px;margin:0 auto 34px;display:grid;gap:12px;text-align:left}
    .wa-form .row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
    .wa-form input,.wa-form select,.wa-form textarea{width:100%;background:rgba(var(--bg-rgb),.7);border:1px solid rgba(var(--a2),.22);
      color:var(--text-soft,#F5EFE2);border-radius:4px;padding:15px 16px;font:400 15px Inter,system-ui,sans-serif;outline:none;transition:.2s}
    .wa-form select option{background:var(--opt-bg,#12100C)}
    .wa-form textarea{min-height:120px;resize:vertical}
    .wa-form input:focus,.wa-form select:focus,.wa-form textarea:focus{border-color:var(--yolk);box-shadow:0 0 0 3px rgba(var(--a1),.15)}
    .wa-form button{justify-content:center;background:#25D366;color:#fff;border:0}
    .wa-form button:hover{background:#2EE574;color:#fff}
    .wa-form button svg{width:20px;height:20px}
    .wa-form small{color:var(--muted-soft,#A79F8C);font-size:13px;text-align:center}
    @media (max-width:600px){.wa-form .row{grid-template-columns:1fr}}
  `;
  document.head.appendChild(css);

  // botão flutuante em todas as páginas
  const b = document.createElement('button');
  b.className = 'wa-float';
  b.title = 'Conversar no WhatsApp';
  b.innerHTML = icone + '<span>WhatsApp</span>';
  const ingles = () => window.IDIOMA && window.IDIOMA() === 'en';   // idioma escolhido no menu (idioma.js)
  b.onclick = () => abrir(ingles() ? WHATSAPP_MSG_EN : WHATSAPP_MSG_PADRAO);
  document.body.appendChild(b);

  // formulário (só existe na página inicial)
  const form = document.getElementById('wa-form');
  if (form) {
    form.querySelector('button').insertAdjacentHTML('afterbegin', icone);
    form.addEventListener('submit', e => {
      e.preventDefault();
      const d = new FormData(form);
      // campos novos (e-mail, empresa, orçamento) entram só se existirem e estiverem preenchidos
      const opc = (rotulo, nome) => { const el = form.elements[nome]; if (!el || !el.value) return '';
        const v = el.tagName === 'SELECT' ? el.options[el.selectedIndex].text : el.value; return `*${rotulo}:* ${v}\n`; };
      const txt = ingles()
        ? `Hi, Doug! I found you through your portfolio.\n\n` +
          `*Name:* ${d.get('nome')}\n` + opc('Email', 'email') + opc('Company', 'empresa') +
          `*Subject:* ${d.get('assunto')}\n` + opc('Budget', 'orcamento') + `\n` +
          `${d.get('mensagem')}`
        : `Olá, Doug! Vim pelo seu portfólio.\n\n` +
          `*Nome:* ${d.get('nome')}\n` + opc('E-mail', 'email') + opc('Empresa', 'empresa') +
          `*Assunto:* ${d.get('assunto')}\n` + opc('Orçamento', 'orcamento') + `\n` +
          `${d.get('mensagem')}`;
      abrir(txt);
    });
  }
})();
