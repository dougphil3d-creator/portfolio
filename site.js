/* =====================================================================
   site.js, estrutura comum a todas as páginas do portfólio
   • menu superior com submenus (Visão Geral, Startup, Humanos, Roteiro,
     TecArt, Game, Interativo)
   • busca no site (Ctrl+K ou "/")
   • Sign in (conta de demonstração salva no navegador) + área restrita
     do Validador on-line
   • banner de cookies
   • rodapé com os dados da empresa
   Inclua com <script src="site.js"></script> ANTES de idioma.js.
   ===================================================================== */
(function () {
'use strict';

/* ---------- DADOS DA EMPRESA (troque aqui pelos dados reais) ---------- */
const EMPRESA = {
  marca:    'Doug Phil',
  razao:    'Doug Phil',
  cnpj:     '',
  endereco: '',
  cidade:   'São Paulo / SP',
  email:    '',
  telefone: '+55 11 98696-2829',
  whatsapp: '5511986962829',
  horario:  'Seg. a sex., 9h às 18h',
  redes: [['ArtStation', '#'], ['Instagram', '#'], ['LinkedIn', '#'], ['YouTube', '#']],
};

/* ---------- LOJA: servidor de pagamento do Sr. Financeiro (pasta financeiro\) ----------
   Todo elemento com data-comprar="<id do produto>" abre o checkout desse produto.
   Quando o servidor estiver na internet, troque pelo endereço público (https). */
const LOJA = { servidor: BASE_LOJA() };
function BASE_LOJA() { return 'loja-em-breve'; } // sem loja no ar

/* ---------- caminho base (funciona em /, /qa/ e /paginas/) ---------- */
const scriptSrc = (document.currentScript && document.currentScript.src) || '';
const BASE = scriptSrc ? scriptSrc.replace(/[^/]*$/, '') : '';
const url = p => /^(https?:|mailto:|#)/.test(p) ? p : BASE + p;
const aqui = location.pathname.replace(/\/$/, '/index.html');

/* ---------- MENU ---------- */
const MENU = [
  { id: 'visao', nome: 'Visão Geral', itens: [
    { n: '01', t: 'Personagens 3D',   d: 'Galeria de personagens',          h: 'galeria.html#personagem' },
    { n: '02', t: 'Outfit',           d: 'Roupas e tecidos',                h: 'galeria.html#outfit' },
    { n: '03', t: 'Escultura Digital',d: 'Esculturas e action figures',            h: 'galeria.html#escultura' },
    { n: '04', t: '3D WEB',           d: 'Modelos 3D no navegador',         h: 'galeria.html#3dweb' },
    { n: '05', t: 'Validador FBX',    d: 'Validador on-line · requer login',h: 'validador.html', restrito: true },
    { n: '06', t: 'QA',               d: 'Checklist e games',               h: 'qa.html' },
    { n: '07', t: 'Pastas',           d: 'Estrutura de projeto',            h: 'pastas.html' },
    { n: '08', t: 'Conceito',         d: 'Conceito do cliente e orçamento', h: 'conceito.html' },
  ]},
  { id: 'startup', nome: 'Startup', itens: [
    { n: '01', t: 'Começando bem',     d: 'Consultoria para montar seu departamento', h: 'paginas/startup-comecando-bem.html' },
    { n: '02', t: 'Análise de projeto',d: 'Escopo, riscos e prazos',                  h: 'paginas/startup-analise-de-projeto.html' },
    { n: '',   t: 'Viabilidade',       d: 'Custo, retorno e decisão',                 h: 'paginas/startup-viabilidade.html', sub: true },
    { n: '03', t: 'Automação',         d: 'Ferramentas e scripts no pipeline',        h: 'paginas/startup-automacao.html' },
    { n: '04', t: 'Organograma',       d: 'Funções e equipe',                         h: 'paginas/startup-organograma.html' },
    { n: '05', t: 'Implantação',       d: 'Do plano à produção',                      h: 'paginas/startup-implantacao.html' },
  ]},
  { id: 'humanos', nome: 'Humanos', itens: [
    { n: '01', t: 'Feito por Humanos',  d: 'Produtividade com qualidade de vida', h: 'paginas/feito-por-humanos.html' },
    { n: '02', t: 'Pomodoro',           d: 'Contador de foco e pausas',           h: 'performance.html#pomodoro' },
    { n: '03', t: 'Ginástica Laboral',  d: 'Exercícios para a pausa',             h: 'performance.html#ginastica' },
    { n: '04', t: 'O que a IA não faz', d: 'Sentir, perceber, decidir',           h: 'paginas/o-que-a-ia-nao-faz.html' },
  ]},
  { id: 'roteiro', nome: 'Roteiro', itens: [
    { n: '01', t: 'Briefing', d: 'O ponto de partida do projeto', h: 'paginas/roteiro-briefing.html' },
    { n: '02', t: 'Sketch',   d: 'Primeiros desenhos e ideias',   h: 'paginas/roteiro-sketch.html' },
    { n: '03', t: 'Rafe',     d: 'Rascunho de composição',        h: 'paginas/roteiro-rafe.html' },
    { n: '04', t: 'History Telling', d: 'A história por trás do projeto', h: 'paginas/roteiro-history-telling.html' },
  ]},
  { id: 'tecart', nome: 'TecArt', itens: [
    { n: '01', t: 'Pipeline',          d: 'Etapas da produção 3D',      h: 'paginas/tecart-pipeline.html' },
    { n: '02', t: 'Saída de mídia',    d: 'Formatos e entregas',        h: 'paginas/tecart-saida-de-midia.html' },
    { n: '03', t: 'Tipos de projeto',  d: 'Cinema, games, web, varejo', h: 'paginas/tecart-tipos-de-projeto.html' },
    { n: '04', t: 'Direção de arte',   d: 'Linguagem visual e revisão', h: 'paginas/tecart-direcao-de-arte.html' },
  ]},
  { id: 'game', nome: 'Game', itens: [
    { n: '01', t: 'AAA',         d: 'Produção de alto padrão',       h: 'paginas/game-aaa.html' },
    { n: '02', t: 'VR',          d: 'Realidade virtual',             h: 'paginas/game-vr.html' },
    { n: '03', t: 'AR',          d: 'Realidade aumentada',           h: 'paginas/game-ar.html' },
    { n: '04', t: 'Gamificação', d: 'Mecânicas de jogo fora do jogo',h: 'paginas/game-gamificacao.html' },
  ], extra: { titulo: 'Jogue no navegador', itens: [
    { n: '▶', t: 'Neon Clash',         d: 'Luta 1 contra 1',                 h: 'qa/luta.html' },
    { n: '▶', t: 'Neon Runner',        d: 'Arena de tiro',                   h: 'qa/game.html' },
    { n: '▶', t: 'Vila Brisa',         d: 'Construção pintada à mão',        h: 'qa/vila.html' },
    { n: '▶', t: 'Vila Sombria',       d: 'Construção gótica',               h: 'qa/vila-sombria.html' },
    { n: '▶', t: 'Vila Sombria A1',    d: 'Teste do Character A1',           h: 'qa/vila-a1.html' },
    { n: '▶', t: 'Mercado do Deserto', d: 'Exploração no Mercado do Deserto',h: 'qa/mercado.html' },
  ]}},
  { id: 'interativo', nome: 'Interativo', itens: [
    { n: '01', t: 'Simuladores',      d: 'Treinamento e visualização', h: 'paginas/interativo-simuladores.html' },
    { n: '02', t: 'Faça você mesmo',  d: 'Ferramentas e tutoriais',    h: 'paginas/interativo-faca-voce-mesmo.html' },
    { n: '03', t: 'UI e UX',          d: 'Interfaces e experiência',   h: 'paginas/interativo-ui-e-ux.html' },
  ]},
  { id: 'produtos', nome: 'Produtos', itens: [
    { n: '01', t: 'Cena de apresentação', d: 'Cena pronta para apresentar personagens', h: 'produtos.html#cena-apresentacao-personagem' },
    { n: '02', t: 'Todos os produtos',  d: 'Loja de teste · 10 produtos',       h: 'produtos.html' },
    { n: '03', t: 'Downloads digitais', d: 'Texturas, modelos, cursos e kits',  h: 'produtos.html#downloads' },
    { n: '04', t: 'For Lead 1.0', d: 'Plugin para ZBrush', h: 'for-lead.html' },
  ]},
  // direto: o item do menu abre a página, sem submenu
  { id: 'talentos', nome: 'Banco de talentos', direto: true, itens: [
    { n: '01', t: 'Banco de talentos', d: 'Cadastro de artistas para projetos', h: 'banco-de-talentos.html' },
  ]},
];
const LEGAL = [
  { t: 'Política de privacidade', h: 'paginas/privacidade.html' },
  { t: 'Termos de uso',           h: 'paginas/termos.html' },
  { t: 'Política de cookies',     h: 'paginas/cookies.html' },
];

/* ---------- índice da busca ---------- */
const EXTRA_BUSCA = [
  { t: 'For Lead 1.0', d: 'Plugin para ZBrush', h: 'for-lead.html', g: 'Produtos', k: 'zbrush escultura plugin tres vistas psd' },
  { t: 'Início', d: 'Página inicial do portfólio', h: 'index.html', g: 'Site', k: 'home portfolio doug phil' },
  { t: 'Projetos', d: 'Mosaico de projetos', h: 'index.html#projetos', g: 'Site', k: 'portfolio trabalhos pyke puddles hoodie' },
  { t: 'Games', d: 'Games web do portfólio', h: 'index.html#games', g: 'Site', k: 'jogos runner clash vila mercado' },
  { t: 'Sobre', d: 'Bio e currículo', h: 'index.html#sobre', g: 'Site', k: 'biografia curriculo' },
  { t: 'Contato', d: 'Fale comigo pelo WhatsApp', h: 'index.html#contato', g: 'Site', k: 'whatsapp email orcamento' },
  { t: 'Performance', d: 'Pomodoro, água e ginástica laboral', h: 'performance.html', g: 'Humanos', k: 'pomodoro timer agua pausa saude' },
  { t: 'Serviços', d: 'Tutorial, mentoria e consultoria', h: 'servicos.html', g: 'Site', k: 'servicos tutorial mentoria consultoria' },
  { t: 'Insights', d: 'Revista e newsletter', h: 'insights.html', g: 'Site', k: 'materias revista newsletter' },
  { t: 'Guia de Otimização', d: 'Guia gratuito do Diretor de Arte para jogos', h: 'paginas/isca-guia-otimizacao.html', g: 'Materiais gratuitos', k: 'ebook pdf gratis otimizacao polycount lod textura' },
  { t: 'Pacote de Ativos Gratuito', d: 'Asset 3D game-ready para baixar', h: 'paginas/isca-pacote-ativos.html', g: 'Materiais gratuitos', k: 'download gratis asset pack fbx gltf unity unreal' },
  { t: 'Checklist de Prontidão', d: 'Seu projeto está pronto para terceirizar arte?', h: 'paginas/isca-checklist-prontidao.html', g: 'Materiais gratuitos', k: 'terceirizacao outsourcing estudio quiz avaliacao orcamento' },
];
const INDICE = [];
MENU.forEach(m => m.itens.concat(m.extra ? m.extra.itens : []).forEach(i => INDICE.push({ t: i.t, d: i.d, h: i.h, g: m.nome, k: m.extra && m.extra.itens.includes(i) ? 'game jogo jogar' : '' })));
LEGAL.forEach(l => INDICE.push({ t: l.t, d: 'Documento legal', h: l.h, g: 'Legal', k: 'lgpd dados' }));
EXTRA_BUSCA.forEach(e => INDICE.push(e));

/* ---------- traduções (idioma.js lê window.EN_EXTRA) ---------- */
window.EN_EXTRA = Object.assign(window.EN_EXTRA || {}, {
  'Banco de talentos': 'Talent pool', 'Cadastro de artistas para projetos': 'Artist sign-up for projects',
  'Visão Geral': 'Overview', 'Humanos': 'Humans', 'Roteiro': 'Script', 'Interativo': 'Interactive',
  'Personagens 3D': '3D Characters', 'Galeria de personagens': 'Character gallery', 'Roupas e tecidos': 'Clothing and fabrics',
  'Escultura Digital': 'Digital Sculpture', 'Esculturas e action figures': 'Sculptures and action figures', 'Modelos 3D no navegador': '3D models in the browser',
  'Validador FBX': 'FBX Validator', 'Validador on-line · requer login': 'Online validator · sign-in required', 'Checklist e games': 'Checklist and games',
  'Pastas': 'Folders', 'Estrutura de projeto': 'Project structure', 'Conceito': 'Concept', 'Conceito do cliente e orçamento': 'Client concept and quote',
  'Começando bem': 'Starting right', 'Consultoria para montar seu departamento': 'Consulting to build your department',
  'Análise de projeto': 'Project analysis', 'Escopo, riscos e prazos': 'Scope, risks and deadlines', 'Viabilidade': 'Feasibility',
  'Custo, retorno e decisão': 'Cost, return and decision', 'Automação': 'Automation', 'Ferramentas e scripts no pipeline': 'Tools and scripts in the pipeline',
  'Organograma': 'Org chart', 'Funções e equipe': 'Roles and team', 'Implantação': 'Implementation', 'Do plano à produção': 'From plan to production',
  'Feito por Humanos': 'Made by Humans', 'Produtividade com qualidade de vida': 'Productivity with quality of life',
  'Pomodoro': 'Pomodoro', 'Contador de foco e pausas': 'Focus and break timer', 'Ginástica Laboral': 'Workplace Exercises',
  'Exercícios para a pausa': 'Exercises for your break', 'O que a IA não faz': 'What AI doesn’t do', 'Sentir, perceber, decidir': 'Feel, perceive, decide',
  'O ponto de partida do projeto': 'The starting point of the project', 'Primeiros desenhos e ideias': 'First drawings and ideas',
  'Rafe': 'Rough', 'Rascunho de composição': 'Composition rough', 'A história por trás do projeto': 'The story behind the project', 'Etapas da produção 3D': '3D production stages',
  'Saída de mídia': 'Media output', 'Formatos e entregas': 'Formats and deliverables', 'Tipos de projeto': 'Project types',
  'Cinema, games, web, varejo': 'Film, games, web, retail', 'Direção de arte': 'Art direction', 'Linguagem visual e revisão': 'Visual language and review',
  'Produção de alto padrão': 'High-end production', 'Realidade virtual': 'Virtual reality', 'Realidade aumentada': 'Augmented reality',
  'Gamificação': 'Gamification', 'Mecânicas de jogo fora do jogo': 'Game mechanics outside games', 'Simuladores': 'Simulators',
  'Treinamento e visualização': 'Training and visualization', 'Faça você mesmo': 'Do it yourself', 'Ferramentas e tutoriais': 'Tools and tutorials',
  'Jogue no navegador': 'Play in the browser', 'Luta 1 contra 1': '1-on-1 fighting', 'Arena de tiro': 'Shooting arena',
  'Construção pintada à mão': 'Hand-painted building', 'Construção gótica': 'Gothic building', 'Teste do Character A1': 'Character A1 test',
  'Exploração no Mercado do Deserto': 'Exploring the Desert Market', 'Mercado do Deserto': 'Desert Market', 'Vila Sombria A1': 'Vila Sombria A1',
  'UI e UX': 'UI and UX', 'Interfaces e experiência': 'Interfaces and experience',
  'Política de privacidade': 'Privacy policy', 'Termos de uso': 'Terms of use', 'Política de cookies': 'Cookie policy',
  'Preferências de cookies': 'Cookie preferences', 'Documento legal': 'Legal document',
  'Buscar': 'Search', 'Buscar no site': 'Search the site', 'Buscar no site…': 'Search the site…','O que você procura?': 'What are you looking for?',
  'Nenhum resultado. Tente outra palavra.': 'No results. Try another word.', 'Enter abre o primeiro resultado · Esc fecha': 'Enter opens the first result · Esc closes',
  'Entrar': 'Sign in', 'Criar conta': 'Create account', 'Sair': 'Sign out', 'Nome': 'Name', 'E-mail': 'Email', 'Senha': 'Password',
  'Acesse o Validador on-line e as áreas de membros.': 'Access the online Validator and member areas.',
  'Demonstração: a conta fica salva só neste navegador.': 'Demo: the account is stored only in this browser.',
  'Área restrita': 'Restricted area', 'Entre na sua conta para usar o Validador FBX on-line.': 'Sign in to use the online FBX Validator.',
  'Entrar para acessar': 'Sign in to access', 'Voltar ao início': 'Back to home',
  'E-mail ou senha incorretos.': 'Wrong email or password.', 'Este e-mail já tem conta. Use Entrar.': 'This email already has an account. Use Sign in.',
  'Mostrar senha': 'Show password', 'Ocultar senha': 'Hide password', 'Seus dados são confidenciais.': 'Your data is confidential.',
  'Usamos suas informações apenas para criar e acessar a sua conta, com base na LGPD (Brasil) e no GDPR (Europa). Não vendemos seus dados.': 'We use your information only to create and access your account, based on the LGPD (Brazil) and the GDPR (Europe). We do not sell your data.',
  'Ao continuar, você concorda com os': 'By continuing, you agree to the', 'e a': 'and the',
  'Acesso liberado': 'Access granted', 'Ferramentas de produtividade': 'Productivity tools', 'Criador de orçamento': 'Quote builder', 'Só para cadastrados': 'Members only',
  'O criador de orçamento é exclusivo para cadastrados. Entre ou crie a sua conta para usar.': 'The quote builder is for registered members only. Sign in or create your account to use it.', 'Pastas do projeto': 'Project folders', 'QA do modelo': 'Model QA',
  'Preencha todos os campos (senha com 6+ caracteres).': 'Fill in all fields (password 6+ characters).',
  'Usamos cookies': 'We use cookies', 'Aceitar todos': 'Accept all', 'Só essenciais': 'Essentials only', 'Configurar': 'Settings', 'Salvar escolhas': 'Save choices',
  'Usamos cookies e armazenamento local para lembrar seu tema, idioma e login, e, se você permitir, para medir o uso do site.': 'We use cookies and local storage to remember your theme, language and sign-in and, if you allow, to measure site usage.',
  'Essenciais': 'Essential', 'Sempre ativos: login, segurança e esta escolha.': 'Always on: sign-in, security and this choice.',
  'Preferências': 'Preferences', 'Tema de cor, fundo e idioma.': 'Color theme, background and language.',
  'Estatísticas': 'Analytics', 'Medição anônima de visitas (quando houver).': 'Anonymous visit measurement (when available).',
  'Saiba mais': 'Learn more', 'Empresa': 'Company', 'Navegação': 'Navigation', 'Legal': 'Legal', 'Atendimento': 'Contact',
  'Todos os direitos reservados.': 'All rights reserved.', 'Site': 'Site', 'Início': 'Home', 'Projetos': 'Projects',
  'Menu': 'Menu', 'Contato': 'Contact', 'Seg. a sex., 9h às 18h': 'Mon–Fri, 9am–6pm',
  'Produtos': 'Products', 'Consultoria': 'Consulting', 'Sessão on-line de 1 hora': '1-hour online session',
  'Cena de apresentação': 'Presentation scene', 'Cena pronta para apresentar personagens': 'Ready-made scene to present characters',
  'Cena de Apresentação de Personagens': 'Character Presentation Scene', 'Cena pronta': 'Ready-made scene',
  'Cena pronta para apresentar personagens, com luz, fundo, render e a animação de câmera do vídeo: ela começa no corpo inteiro e avança até o rosto. É só colocar o seu modelo e renderizar.': 'A ready-made scene to present characters, with lighting, background, render settings and the camera animation from the video: it starts on the full body and moves in to the face. Just drop in your model and render.',
  'Cena para Blender 5.0 com câmera animada + guia rápido de uso': 'Blender 5.0 scene with animated camera + quick guide',
  'Arquivo da cena para baixar + guia rápido de uso': 'Scene file to download + quick-start guide',
  'Todos os produtos': 'All products', 'Loja de teste · 10 produtos': 'Test store · 10 products',
  'Downloads digitais': 'Digital downloads', 'Texturas, modelos, cursos e kits': 'Textures, models, courses and kits',
  /* captação de leads (leads.js) */
  'Materiais gratuitos': 'Free resources', 'Guia de Otimização': 'Optimization Guide', 'Guia gratuito do Diretor de Arte para jogos': 'Free Art Director guide for games',
  'Pacote de Ativos Gratuito': 'Free Asset Pack', 'Asset 3D game-ready para baixar': 'Game-ready 3D asset to download',
  'Checklist de Prontidão': 'Readiness Checklist', 'Seu projeto está pronto para terceirizar arte?': 'Is your project ready to outsource art?',
  'Newsletter': 'Newsletter', 'Dicas de arte 3D para jogos, bastidores de produção e materiais gratuitos. Um e-mail por mês, sem spam.': '3D game art tips, production behind the scenes and free resources. One email a month, no spam.',
  'Seu melhor e-mail': 'Your best email', 'Inscrever': 'Subscribe', 'Inscrição confirmada!': 'You’re subscribed!',
  'Obrigado. O próximo e-mail chega na sua caixa de entrada.': 'Thank you. The next email will land in your inbox.',
  'Pronto! Cadastro recebido.': 'Done! We got your details.', 'Obrigado. Você vai receber as novidades no seu e-mail.': 'Thank you. You’ll get the news in your inbox.',
  'Material gratuito': 'Free resource', 'Antes de sair, leve o': 'Before you go, grab the', 'guia': 'guide',
  'O Guia do Diretor de Arte para Otimização de Arte para Jogos: o que conferir antes de mandar um asset para a engine.': 'The Art Director’s Guide to Optimizing Game Art: what to check before sending an asset to the engine.',
  'Orçamento de polígonos por plataforma': 'Polygon budget per platform', 'LODs, texel density e atlas de textura': 'LODs, texel density and texture atlases',
  'PBR e compressão sem perder qualidade': 'PBR and compression without losing quality', 'Quero o guia': 'Send me the guide',
  'Guia a caminho!': 'Your guide is on its way!', 'Confira seu e-mail nos próximos minutos (veja também a caixa de promoções).': 'Check your email in the next few minutes (look in the promotions tab too).',
  'Sem spam. Cancele quando quiser.': 'No spam. Unsubscribe anytime.', 'Ver detalhes': 'See details', 'Fechar': 'Close',
  /* formulário de contato */
  'Seu e-mail': 'Your email', 'Empresa ou estúdio (opcional)': 'Company or studio (optional)', 'Orçamento estimado': 'Estimated budget',
  'Até R$ 5 mil': 'Up to R$5k', 'R$ 5 mil a R$ 20 mil': 'R$5k to R$20k', 'R$ 20 mil a R$ 50 mil': 'R$20k to R$50k', 'Acima de R$ 50 mil': 'Over R$50k', 'Ainda não sei': 'Not sure yet',
  'Ambientes e cenários': 'Environments and sets', 'Texturização PBR': 'PBR texturing', 'Terceirização de arte (estúdio)': 'Art outsourcing (studio)',
  'Sua mensagem vai pelo WhatsApp e também fica registrada para eu retornar por e-mail.': 'Your message goes through WhatsApp and is also logged so I can reply by email.',
});

/* ---------- botão Comprar → checkout (Sr. Financeiro) ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-comprar]');
  if (!b) return;
  e.preventDefault();
  const q = Math.max(1, Math.floor(Number(b.dataset.qtd) || 1));
  return window.open('https://wa.me/5511986962829', '_blank', 'noopener'); location.href = LOJA.servidor + '/checkout.html?itens=' + encodeURIComponent(b.dataset.comprar + ':' + q) + '&voltar=' + encodeURIComponent(location.href);
});

/* ---------- CSS ---------- */
const css = document.createElement('style');
css.textContent = `
  .mp-bar{border-top:1px solid var(--line);font-family:Inter,system-ui,sans-serif}
  .mp-bar .wrap{display:flex;align-items:center;justify-content:flex-start;gap:3px;height:48px}
  .mp-bar .wrap > .logo{margin-right:22px;flex:none}
  nav .wrap.mp-l1:not(.com-logo){justify-content:flex-end}
  nav .wrap.mp-l1 .nav-links{display:none}
  .ut-campo{display:flex;align-items:center;gap:8px;height:38px;width:240px;padding:0 8px 0 14px;border-radius:30px;border:1px solid var(--line);
    background:rgba(var(--a1),.05);color:var(--muted);cursor:text;transition:.2s}
  .ut-campo:hover,.ut-campo:focus-within{border-color:var(--yolk);color:var(--yolk)}
  .ut-campo svg{width:15px;height:15px;flex:none}
  .ut-campo input{flex:1;min-width:0;background:none;border:0;outline:0;color:var(--text);font:500 13px Inter,system-ui,sans-serif;cursor:text}
  .ut-campo input::placeholder{color:var(--muted)}
  .ut-campo input::-webkit-search-cancel-button{display:none}
  .ut-campo kbd{font:600 10px Inter,system-ui,sans-serif;color:var(--muted);border:1px solid var(--line);border-radius:6px;padding:3px 6px;flex:none}
  .mp-item{position:relative}
  .mp-btn{display:flex;align-items:center;gap:7px;height:48px;padding:0 12px;white-space:nowrap;background:none;border:0;cursor:pointer;
    font:600 13px Inter,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);transition:color .2s}
  .mp-btn::after{content:"";position:absolute;left:14px;right:14px;bottom:0;height:2px;background:var(--yolk);transform:scaleX(0);transition:transform .25s;transform-origin:left}
  .mp-btn i{font-style:normal;font-size:9px;opacity:.6;transition:transform .25s}
  .mp-item:hover .mp-btn,.mp-item.aberto .mp-btn,.mp-item.atual .mp-btn{color:var(--text)}
  .mp-item:hover .mp-btn::after,.mp-item.aberto .mp-btn::after,.mp-item.atual .mp-btn::after{transform:scaleX(1)}
  .mp-item:hover .mp-btn i,.mp-item.aberto .mp-btn i{transform:rotate(180deg)}
  .mp-drop{position:absolute;left:0;top:100%;min-width:320px;padding:10px;z-index:150;
    background:rgba(var(--bg-rgb),.97);backdrop-filter:blur(16px);border:1px solid var(--line);border-radius:0 0 14px 14px;
    box-shadow:0 30px 60px -20px rgba(0,0,0,.75);opacity:0;visibility:hidden;transform:translateY(-6px);transition:opacity .2s,transform .2s,visibility .2s}
  .mp-item:hover .mp-drop,.mp-item.aberto .mp-drop,.mp-item:has(:focus-visible) .mp-drop{opacity:1;visibility:visible;transform:none}
  /* com o mouse em um menu, os outros somem na hora (nunca um por cima do outro) */
  @media (min-width:961px){ .mp-bar .wrap:has(.mp-item:hover) .mp-item:not(:hover) .mp-drop{opacity:0;visibility:hidden;transition:none} }
  .mp-item:nth-last-child(2) .mp-drop,.mp-item:nth-last-child(3) .mp-drop{left:auto;right:0}
  .mp-drop h6{font:600 11px Inter,system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:var(--yolk);margin:6px 12px 8px}
  .mp-link{display:grid;grid-template-columns:30px 1fr;gap:2px 10px;align-items:baseline;padding:10px 12px;border-radius:9px;transition:background .15s}
  .mp-link:hover,.mp-link:focus{background:rgba(var(--a1),.1);outline:none}
  .mp-link .n{font:800 12px Inter,system-ui,sans-serif;color:var(--yolk);letter-spacing:.04em}
  .mp-link b{font-size:15px;font-weight:700;color:var(--text)}
  .mp-link small{grid-column:2;font-size:12px;color:var(--muted);line-height:1.35}
  .mp-link.sub{margin-left:30px;border-left:1px solid var(--line);border-radius:0 9px 9px 0}
  .mp-link.sub .n::before{content:"↳";color:var(--muted)}
  .mp-link.aqui b{color:var(--yolk)}
  .mp-lock{font-size:11px;margin-left:6px;opacity:.8}
  .mp-drop.largo{min-width:640px}
  .mp-cols{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .mp-extra{border-left:1px solid var(--line);padding-left:8px}
  .mp-extra .n{font-size:10px}
  @media (max-width:960px){ .mp-drop.largo{min-width:0} .mp-cols{grid-template-columns:1fr} .mp-extra{border-left:0;padding-left:0;border-top:1px solid var(--line);padding-top:6px} }

  .ut{display:flex;align-items:center;gap:10px;margin-left:18px;flex:none}
  .ut-busca{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:none;border:1px solid var(--line);color:var(--text);cursor:pointer;transition:.2s}
  .ut-busca:hover{border-color:var(--yolk);color:var(--yolk)}
  .ut-busca svg{width:16px;height:16px}
  .ut-login{display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 16px;border-radius:30px;border:1px solid var(--line);background:none;
    color:var(--text);font:700 12px Inter,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;transition:.2s;white-space:nowrap}
  .ut-login:hover{border-color:var(--yolk);color:var(--yolk)}
  .ut-login .av-ok{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;flex:none;background:#1FB866;color:#fff;box-shadow:0 0 0 2px rgba(31,184,102,.25)}
  .av-ok svg{width:16px;height:16px}
  .ut-conta .lib{display:flex;align-items:center;gap:7px;margin-top:8px;font-size:12px;font-weight:600;color:#2FD67C}
  .ut-conta .lib i{width:8px;height:8px;border-radius:50%;background:#1FB866}
  .ut-sub{border-bottom:1px solid var(--line);margin-bottom:6px;padding-bottom:6px}
  .ut-sub summary{padding:10px 12px;font:700 13px Inter,system-ui,sans-serif;color:var(--yolk);cursor:pointer;white-space:nowrap}
  .ut-sub a{display:block;padding:9px 12px 9px 26px;border-radius:9px;font:600 14px Inter,system-ui,sans-serif;color:var(--text)}
  .ut-sub a:hover{background:rgba(var(--a1),.1)}
  .panel.travado > :not(h3):not(.orc-trava){display:none}
  .orc-trava{text-align:center;padding:22px 10px 10px;color:var(--muted);font-size:14px}
  .orc-trava div{font-size:30px}.orc-trava b{display:block;color:var(--text);font-size:18px;margin:8px 0 6px}.orc-trava .btn{margin-top:18px}
  .ut-conta{position:relative}
  .ut-conta .mp-drop{min-width:220px;right:0;left:auto;top:calc(100% + 10px);border-radius:14px}
  .ut-conta.aberto .mp-drop{opacity:1;visibility:visible;transform:none}
  .ut-conta .mp-drop p{padding:8px 12px 12px;font-size:13px;color:var(--muted);border-bottom:1px solid var(--line);margin-bottom:6px}
  .ut-conta .mp-drop p b{display:block;color:var(--text);font-size:14px}
  .ut-conta .mp-drop button{width:100%;text-align:left;background:none;border:0;color:var(--text);padding:10px 12px;border-radius:9px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}
  .ut-conta .mp-drop button:hover{background:rgba(var(--a1),.1)}
  .ut-menu{display:none}

  /* sobreposições (busca / login) */
  .sp-ov{position:fixed;inset:0;z-index:400;background:rgba(5,5,8,.72);backdrop-filter:blur(8px);display:none;align-items:flex-start;justify-content:center;padding:12vh 20px 20px}
  .sp-ov.on{display:flex}
  .sp-cx{width:min(640px,100%);background:var(--bg-2,#16161a);border:1px solid var(--line);border-radius:16px;box-shadow:0 40px 90px -20px rgba(0,0,0,.85);overflow:hidden;font-family:Inter,system-ui,sans-serif;color:var(--text)}
  .sp-busca{display:flex;align-items:center;gap:12px;padding:16px 20px;border-bottom:1px solid var(--line)}
  .sp-busca svg{width:20px;height:20px;color:var(--yolk);flex:none}
  .sp-busca input{flex:1;background:none;border:0;outline:none;color:var(--text);font:500 19px Inter,system-ui,sans-serif}
  .sp-busca kbd{font:600 11px ui-monospace,Consolas,monospace;color:var(--muted);border:1px solid var(--line);border-radius:6px;padding:3px 7px}
  .sp-res{max-height:52vh;overflow:auto;padding:8px}
  .sp-res a{display:flex;align-items:center;gap:14px;padding:12px 14px;border-radius:10px}
  .sp-res a:hover,.sp-res a.sel{background:rgba(var(--a1),.12)}
  .sp-res a span{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--yolk);font-weight:700;min-width:92px}
  .sp-res a b{display:block;font-size:15px}
  .sp-res a small{color:var(--muted);font-size:13px}
  .sp-vazio,.sp-dica{padding:18px 20px;color:var(--muted);font-size:13px}
  .sp-dica{border-top:1px solid var(--line);padding:10px 20px}

  .lg-cx{width:min(420px,100%);padding:30px}
  .lg-cx h3{font-size:26px;font-weight:800;margin:6px 0 6px}
  .lg-cx > p{color:var(--muted);font-size:14px;margin-bottom:20px}
  .lg-abas{display:flex;gap:4px;padding:4px;border:1px solid var(--line);border-radius:30px;margin-bottom:20px}
  .lg-abas button{flex:1;background:none;border:0;padding:9px;border-radius:30px;color:var(--muted);font:700 12px Inter,system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;cursor:pointer}
  .lg-abas button.on{background:var(--yolk);color:var(--on-acc)}
  .lg-cx label{display:flex;flex-direction:column;gap:6px;font-size:12px;color:var(--muted);margin-bottom:14px}
  .lg-cx input{background:var(--bg);border:1px solid var(--line);border-radius:9px;padding:12px 14px;color:var(--text);font:500 15px Inter,system-ui,sans-serif;outline:none}
  .lg-cx input:focus{border-color:var(--yolk)}
  .lg-cx .ok{width:100%;margin-top:6px;padding:14px;border:0;border-radius:9px;background:var(--yolk);color:var(--on-acc);font:800 13px Inter,system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;cursor:pointer}
  .lg-erro{color:#ff7a7a;font-size:13px;min-height:18px;margin-top:10px}
  .lg-nota{font-size:11px;color:var(--muted);margin-top:14px;opacity:.8}
  .lg-senha{position:relative;display:block}
  .lg-senha input{width:100%;padding-right:48px}
  .lg-senha input::-ms-reveal{display:none}
  .lg-olho{position:absolute;right:4px;top:0;bottom:0;width:40px;display:grid;place-items:center;background:none;border:0;color:var(--muted);cursor:pointer}
  .lg-olho:hover,.lg-olho[aria-pressed="true"]{color:var(--yolk)}
  .lg-olho svg{width:20px;height:20px}
  .lg-olho[aria-pressed="true"] .risco{display:none}
  .lg-priv{display:flex;gap:10px;margin-top:6px;padding-top:14px;border-top:1px solid var(--line);font-size:12px;line-height:1.5;color:var(--muted)}
  .lg-priv b{color:var(--text)} .lg-priv a{color:var(--yolk);text-decoration:underline}
  .lg-x{position:absolute;right:16px;top:14px;background:none;border:0;color:var(--muted);font-size:24px;cursor:pointer}
  .lg-cx{position:relative}

  /* área restrita */
  .restrito{position:fixed;inset:0;z-index:45;display:grid;place-items:center;padding:20px;background:rgba(var(--bg-rgb),.9);backdrop-filter:blur(10px);font-family:Inter,system-ui,sans-serif}
  .restrito div{max-width:460px;text-align:center}
  .restrito .ic{font-size:46px}
  .restrito h2{font-size:clamp(34px,5vw,56px);font-weight:900;text-transform:uppercase;line-height:1;margin:14px 0}
  .restrito p{color:var(--muted);margin-bottom:26px}
  .restrito .acoes{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
  .restrito button,.restrito a{padding:14px 24px;border-radius:6px;font:800 13px Inter,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;border:1px solid var(--line);background:none;color:var(--text)}
  .restrito button{background:var(--yolk);color:var(--on-acc);border-color:var(--yolk)}

  /* banner de cookies */
  .ck{position:fixed;left:24px;bottom:24px;z-index:350;width:min(520px,calc(100vw - 48px));padding:24px;border-radius:16px;
    background:rgba(var(--bg-rgb),.96);backdrop-filter:blur(16px);border:1px solid var(--line);box-shadow:0 30px 70px -20px rgba(0,0,0,.85);
    font-family:Inter,system-ui,sans-serif;color:var(--text);transform:translateY(140%);transition:transform .5s cubic-bezier(.2,.8,.2,1)}
  .ck.on{transform:none}
  .ck h4{display:flex;align-items:center;gap:10px;font-size:17px;font-weight:800;margin-bottom:8px}
  .ck h4 i{width:12px;height:12px;border-radius:50%;background:var(--yolk);box-shadow:0 0 14px var(--yolk)}
  .ck p{font-size:14px;color:var(--muted);line-height:1.55}
  .ck p a{color:var(--yolk);text-decoration:underline}
  .ck .ops{display:none;margin-top:14px;border-top:1px solid var(--line);padding-top:10px}
  .ck.cfg .ops{display:block}
  .ck .ops label{display:flex;gap:12px;align-items:flex-start;padding:8px 0;font-size:13px;color:var(--muted);cursor:pointer}
  .ck .ops input{width:18px;height:18px;accent-color:var(--yolk);margin-top:2px;flex:none}
  .ck .ops b{display:block;color:var(--text);font-size:14px}
  .ck .bts{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
  .ck .bts button{flex:1;min-width:120px;padding:12px 14px;border-radius:8px;border:1px solid var(--line);background:none;color:var(--text);font:700 12px Inter,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;transition:.2s}
  .ck .bts button:hover{border-color:var(--yolk);color:var(--yolk)}
  .ck .bts .pri{background:var(--yolk);border-color:var(--yolk);color:var(--on-acc)}
  .ck .bts .pri:hover{color:var(--on-acc);filter:brightness(1.1)}

  /* rodapé */
  footer.rod{border-top:1px solid var(--line);padding:70px 0 34px;color:var(--muted);font-size:14px;font-family:Inter,system-ui,sans-serif;background:linear-gradient(180deg,transparent,rgba(var(--a1),.03))}
  footer.rod .wrap{display:block}
  .rod-grade{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:40px}
  .rod-marca{display:flex;align-items:center;gap:12px;font-weight:800;letter-spacing:.04em;color:var(--text);margin-bottom:16px;font-size:16px}
  .rod-marca i{width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 35%,var(--yolk-bright),var(--yolk-deep) 70%)}
  .rod-grade h6{font:600 11px Inter,system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:var(--yolk);margin-bottom:16px}
  .rod-grade ul{list-style:none;display:grid;gap:9px}
  .rod-grade a:hover{color:var(--yolk)}
  .rod-emp{line-height:1.7}
  .rod-emp b{color:var(--text);font-weight:600}
  .rod-redes{display:flex;gap:16px;flex-wrap:wrap;margin-top:16px}
  .rod-base{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:50px;padding-top:24px;border-top:1px solid var(--line);font-size:13px}
  .rod-base .leg{display:flex;gap:18px;flex-wrap:wrap}
  .rod-base button{background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:0}
  .rod-base a:hover,.rod-base button:hover{color:var(--yolk)}
  .rod-orig{opacity:.75}
  .rod-tema{display:flex;align-items:center;gap:8px;margin-top:22px;font-size:13px}
  @media (min-width:961px){ .rod-base{padding-right:170px} }

  @media (max-width:1400px){ .mp-bar .wrap{gap:2px} .mp-btn{padding:0 9px;font-size:12px;letter-spacing:.03em} .mp-bar .wrap > .logo{margin-right:12px} }
  @media (max-width:1180px){ .mp-bar .wrap{gap:0} .mp-btn{padding:0 6px;font-size:11px;letter-spacing:0;gap:4px} .ut-login .tx{display:none} .ut-login{padding:0 8px} .ut-campo{width:190px} .ut-campo kbd{display:none} .mp-bar .wrap > .logo{margin-right:10px} }
  @media (max-width:960px){
    .ut-menu{display:grid}
    .mp-bar{display:none;max-height:calc(100vh - 80px);overflow:auto}
    .mp-bar.aberto{display:block;background:rgba(var(--bg-rgb),.97);backdrop-filter:blur(14px)}
    .mp-bar .wrap > .mp-item:first-child{margin-left:0}
    .mp-bar .wrap{flex-direction:column;align-items:stretch;height:auto;padding-top:8px;padding-bottom:16px}
    .mp-btn{height:44px;width:100%;justify-content:space-between}
    .mp-btn::after{display:none}
    .mp-drop{position:static;opacity:1;visibility:visible;transform:none;display:none;box-shadow:none;border-radius:10px;min-width:0;margin-bottom:6px}
    .mp-item.aberto .mp-drop{display:block}
    .mp-item:hover .mp-drop{display:none}.mp-item.aberto:hover .mp-drop{display:block}
    .rod-grade{grid-template-columns:1fr 1fr}
    .ut{margin-left:8px;gap:6px}
    nav .wrap.mp-l1 .cor{display:none}
    nav .wrap.mp-l1.com-logo .idioma-grupo,nav .wrap.mp-l1.com-logo .back{margin-left:auto}
  }
  @media (max-width:600px){
    nav .idioma-grupo .btn,nav .back{display:none}
    .ut-busca{width:34px;height:34px}.ut-login{height:34px;padding:0 6px}
    nav .wrap.mp-l1{padding-left:14px;padding-right:14px} nav .wrap.mp-l1 .logo{gap:7px;font-size:14px} .ut{gap:4px;margin-left:6px}
    .ut-campo{width:34px;height:34px;padding:0;justify-content:center;cursor:pointer}.ut-campo input{display:none}
    .rod-grade{grid-template-columns:1fr} .ck{left:12px;bottom:12px;width:calc(100vw - 24px)} }
`;
document.head.appendChild(css);

/* ---------- utilidades ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ler = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const gravar = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} };
const caminhoDe = h => { try { return new URL(url(h), location.href).pathname; } catch (e) { return ''; } };
const ICO_LUPA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';

/* ---------- sessão (login de demonstração) ---------- */
const sessao = () => { try { return JSON.parse(ler('sessao') || 'null'); } catch (e) { return null; } };
async function hash(txt) {
  try {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('dp-site|' + txt));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  } catch (e) { let h = 0; for (const c of txt) h = (h * 31 + c.charCodeAt(0)) | 0; return 'x' + h; }
}

/* =====================================================================
   1) MENU SUPERIOR
   ===================================================================== */
const nav = document.querySelector('nav');
const linha1 = nav && nav.querySelector('.wrap');
let barra = null;
if (nav && linha1 && !document.body.classList.contains('standalone')) {
  // página inicial: os links antigos saem (o botão Cor se ancora no bloco vazio)
  const links = nav.querySelector('.nav-links');
  if (links) links.innerHTML = '';
  linha1.classList.add('mp-l1');

  barra = document.createElement('div');
  barra.className = 'mp-bar';
  const linkMenu = i => {
    const e = caminhoDe(i.h) === aqui && !i.h.includes('#');
    return `<a class="mp-link${i.sub ? ' sub' : ''}${e ? ' aqui' : ''}" role="menuitem" href="${url(i.h)}"><span class="n">${i.n}</span><b>${esc(i.t)}${i.restrito ? '<span class="mp-lock" title="Requer login">🔒</span>' : ''}</b><small>${esc(i.d)}</small></a>`;
  };
  barra.innerHTML = '<div class="wrap">' + MENU.map(m => {
    const todos = m.itens.concat(m.extra ? m.extra.itens : []);
    const atual = todos.some(i => caminhoDe(i.h) === aqui);
    if (m.direto) return `<div class="mp-item${atual ? ' atual' : ''}" data-id="${m.id}"><a class="mp-btn" href="${url(m.itens[0].h)}">${esc(m.nome)}</a></div>`;
    const col1 = `<h6>${esc(m.nome)}</h6>${m.itens.map(linkMenu).join('')}`;
    const corpo = m.extra
      ? `<div class="mp-cols"><div>${col1}</div><div class="mp-extra"><h6>${esc(m.extra.titulo)}</h6>${m.extra.itens.map(linkMenu).join('')}</div></div>`
      : col1;
    return `<div class="mp-item${atual ? ' atual' : ''}" data-id="${m.id}">
      <button type="button" class="mp-btn" aria-haspopup="true" aria-expanded="false">${esc(m.nome)}<i>▾</i></button>
      <div class="mp-drop${m.extra ? ' largo' : ''}" role="menu">${corpo}</div></div>`;
  }).join('') + '</div>';
  linha1.after(barra);

  // logo (com a interação 3D) na mesma linha do menu, antes de "Visão Geral";
  // no celular a barra fica recolhida, então o logo volta para a 1ª linha
  const logo = linha1.querySelector('.logo');
  if (logo) {
    const mq = matchMedia('(max-width:960px)');
    const posLogo = () => {
      if (mq.matches) { if (logo.parentNode !== linha1) linha1.prepend(logo); linha1.classList.add('com-logo'); }
      else { const w = barra.firstElementChild; if (logo.parentNode !== w) w.prepend(logo); linha1.classList.remove('com-logo'); }
    };
    posLogo();
    mq.addEventListener ? mq.addEventListener('change', posLogo) : mq.addListener(posLogo);
  }

  // submenus nunca saem da tela (com 8 menus o "Game", que é largo, vazava à direita)
  const mqDrop = matchMedia('(max-width:960px)');
  const ajustarDrops = () => barra.querySelectorAll('.mp-item > .mp-drop').forEach(d => {
    d.style.translate = '';
    if (mqDrop.matches) return;
    const r = d.getBoundingClientRect(), vw = document.documentElement.clientWidth;
    let dx = 0;
    if (r.right > vw - 8) dx = vw - 8 - r.right;
    if (r.left + dx < 8) dx = 8 - r.left;
    if (dx) d.style.translate = Math.round(dx) + 'px 0';
  });
  ajustarDrops();
  // a largura do menu muda quando a fonte termina de carregar
  if (document.fonts) { document.fonts.ready.then(ajustarDrops); document.fonts.addEventListener('loadingdone', ajustarDrops); }
  // a barra muda de largura quando a barra de rolagem aparece (conteúdo carregado depois)
  if (window.ResizeObserver) new ResizeObserver(ajustarDrops).observe(barra); else addEventListener('resize', ajustarDrops);

  const itens = [...barra.querySelectorAll('.mp-item')].filter(i => i.querySelector('.mp-drop'));
  const fechar = (exceto) => itens.forEach(i => { if (i !== exceto) { i.classList.remove('aberto'); i.querySelector('.mp-btn').setAttribute('aria-expanded', 'false'); } });
  itens.forEach(it => {
    const b = it.querySelector('.mp-btn');
    it.addEventListener('mouseenter', () => { fechar(it); if (conta) conta.classList.remove('aberto'); if (!mqDrop.matches && barra.contains(document.activeElement) && !it.contains(document.activeElement)) document.activeElement.blur(); });
    it.addEventListener('focusin', () => fechar(it));
    b.addEventListener('click', e => { e.stopPropagation(); if (conta) conta.classList.remove('aberto'); const v = !it.classList.contains('aberto'); fechar(it); it.classList.toggle('aberto', v); b.setAttribute('aria-expanded', v); });
  });
  document.addEventListener('click', e => { if (!barra.contains(e.target)) fechar(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') fechar(); });

  // a página inicial tem nav fixo: o hero desce o equivalente à 2ª linha
  if (getComputedStyle(nav).position === 'fixed') document.documentElement.style.setProperty('--mp-h', '48px');
}

/* =====================================================================
   2) BUSCA
   ===================================================================== */
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const busca = document.createElement('div');
busca.className = 'sp-ov'; busca.setAttribute('role', 'dialog'); busca.setAttribute('aria-label', 'Buscar no site');
busca.innerHTML = `<div class="sp-cx"><div class="sp-busca">${ICO_LUPA}<input type="search" placeholder="O que você procura?" aria-label="Buscar no site" autocomplete="off"><kbd>Esc</kbd></div>
  <div class="sp-res"></div><div class="sp-dica">Enter abre o primeiro resultado · Esc fecha</div></div>`;
const bIn = busca.querySelector('input'), bRes = busca.querySelector('.sp-res');
let sel = 0, achados = [];
function buscar() {
  const q = norm(bIn.value.trim());
  const en = window.IDIOMA && window.IDIOMA() === 'en';
  const tr = s => en && window.EN_EXTRA[s] ? window.EN_EXTRA[s] : s;
  achados = !q ? INDICE.slice(0, 10) : INDICE.filter(i => q.split(/\s+/).every(p => norm([i.t, i.d, i.g, i.k, tr(i.t), tr(i.d)].join(' ')).includes(p))).slice(0, 14);
  sel = 0;
  bRes.innerHTML = achados.length ? achados.map((i, n) => `<a href="${url(i.h)}"${n === 0 ? ' class="sel"' : ''}><span>${esc(i.g)}</span><div><b>${esc(i.t)}</b><small>${esc(i.d)}</small></div></a>`).join('')
    : '<div class="sp-vazio">Nenhum resultado. Tente outra palavra.</div>';
}
function abrirBusca(txt) { if (!busca.isConnected) document.body.appendChild(busca); busca.classList.add('on'); bIn.value = typeof txt === 'string' ? txt : ''; buscar(); setTimeout(() => { bIn.focus(); bIn.setSelectionRange(bIn.value.length, bIn.value.length); }, 30); }
const fecharBusca = () => busca.classList.remove('on');
bIn.addEventListener('input', buscar);
bIn.addEventListener('keydown', e => {
  const as = bRes.querySelectorAll('a');
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!as.length) return; as[sel].classList.remove('sel'); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + as.length) % as.length; as[sel].classList.add('sel'); as[sel].scrollIntoView({ block: 'nearest' }); }
  if (e.key === 'Enter' && as[sel]) { location.href = as[sel].href; fecharBusca(); }
});
busca.addEventListener('click', e => { if (e.target === busca) fecharBusca(); if (e.target.closest('a')) fecharBusca(); });
addEventListener('keydown', e => {
  if (e.key === 'Escape') { fecharBusca(); fecharLogin(); }
  const tag = (e.target.tagName || '').toLowerCase();
  if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !/input|textarea|select/.test(tag) && !e.target.isContentEditable)) { e.preventDefault(); abrirBusca(); }
});

/* =====================================================================
   3) SIGN IN
   ===================================================================== */
const login = document.createElement('div');
login.className = 'sp-ov'; login.setAttribute('role', 'dialog'); login.setAttribute('aria-label', 'Entrar');
login.innerHTML = `<form class="sp-cx lg-cx" novalidate>
  <button type="button" class="lg-x" aria-label="Fechar">×</button>
  <span class="eyebrow" style="font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:var(--yolk);font-weight:600">Sign in</span>
  <h3>Entrar</h3><p>Acesse o Validador on-line e as áreas de membros.</p>
  <div class="lg-abas"><button type="button" class="on" data-m="entrar">Entrar</button><button type="button" data-m="criar">Criar conta</button></div>
  <label class="lg-nome" hidden>Nome<input name="nome" autocomplete="name"></label>
  <label>E-mail<input name="email" type="email" autocomplete="email" required></label>
  <label>Senha<span class="lg-senha"><input name="senha" type="password" autocomplete="current-password" minlength="6" required><button type="button" class="lg-olho" aria-label="Mostrar senha" title="Mostrar senha" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="risco" d="M4 4l16 16"/></svg></button></span></label>
  <button type="submit" class="ok">Entrar</button>
  <div class="lg-erro" aria-live="polite"></div>
  <div class="lg-priv"><span aria-hidden="true">🔒</span><p><b>Seus dados são confidenciais.</b> <span>Usamos suas informações apenas para criar e acessar a sua conta, com base na LGPD (Brasil) e no GDPR (Europa). Não vendemos seus dados.</span><br><span>Ao continuar, você concorda com os</span> <a href="${url('paginas/termos.html')}" target="_blank" rel="noopener">Termos de uso</a> <span>e a</span> <a href="${url('paginas/privacidade.html')}" target="_blank" rel="noopener">Política de privacidade</a>.</p></div>
  <p class="lg-nota">Demonstração: a conta fica salva só neste navegador.</p>
</form>`;
const lgForm = login.querySelector('form'), lgErro = login.querySelector('.lg-erro');
let modo = 'entrar', depoisLogin = null;
// olho: mostra ou esconde a senha digitada
const lgOlho = login.querySelector('.lg-olho');
function verSenha(v) {
  lgForm.senha.type = v ? 'text' : 'password'; lgOlho.setAttribute('aria-pressed', v);
  const t = v ? 'Ocultar senha' : 'Mostrar senha', en = window.IDIOMA && window.IDIOMA() === 'en';
  lgOlho.title = en ? window.EN_EXTRA[t] : t; lgOlho.setAttribute('aria-label', lgOlho.title);
}
lgOlho.addEventListener('click', e => { e.preventDefault(); verSenha(lgForm.senha.type === 'password'); lgForm.senha.focus(); });
function modoLogin(m) {
  modo = m;
  login.querySelectorAll('.lg-abas button').forEach(b => b.classList.toggle('on', b.dataset.m === m));
  login.querySelector('.lg-nome').hidden = m !== 'criar';
  const t = m === 'criar' ? 'Criar conta' : 'Entrar';
  login.querySelector('h3').textContent = t; lgForm.querySelector('.ok').textContent = t;
  lgForm.senha.autocomplete = m === 'criar' ? 'new-password' : 'current-password';
  lgErro.textContent = ''; verSenha(false);
}
function abrirLogin(apos) { depoisLogin = apos || null; if (!login.isConnected) document.body.appendChild(login); modoLogin('entrar'); lgForm.reset(); login.classList.add('on'); setTimeout(() => lgForm.email.focus(), 30); }
function fecharLogin() { login.classList.remove('on'); }
login.querySelector('.lg-x').addEventListener('click', fecharLogin);
login.addEventListener('click', e => { if (e.target === login) fecharLogin(); });
login.querySelectorAll('.lg-abas button').forEach(b => b.addEventListener('click', () => modoLogin(b.dataset.m)));
lgForm.addEventListener('submit', async e => {
  e.preventDefault();
  const email = lgForm.email.value.trim().toLowerCase(), senha = lgForm.senha.value, nome = lgForm.nome.value.trim();
  if (!/^\S+@\S+\.\S+$/.test(email) || senha.length < 6 || (modo === 'criar' && !nome)) { lgErro.textContent = 'Preencha todos os campos (senha com 6+ caracteres).'; return; }
  let contas = {}; try { contas = JSON.parse(ler('contas') || '{}'); } catch (x) {}
  const h = await hash(email + '|' + senha);
  if (modo === 'criar') {
    if (contas[email]) { lgErro.textContent = 'Este e-mail já tem conta. Use Entrar.'; return; }
    contas[email] = { nome, h }; gravar('contas', JSON.stringify(contas));
  } else if (!contas[email] || contas[email].h !== h) { lgErro.textContent = 'E-mail ou senha incorretos.'; return; }
  gravar('sessao', JSON.stringify({ email, nome: contas[email].nome }));
  fecharLogin(); atualizarConta(); liberarRestrito();
  if (depoisLogin) depoisLogin();
});

let conta = null;
// sub aba do menu da conta: nome e página de cada ferramenta
const FERRAMENTAS = [['Criador de orçamento', 'pastas.html#orc'], ['Validador FBX', 'validador.html'], ['QA do modelo', 'qa.html'], ['Pastas do projeto', 'pastas.html'], ['Pomodoro', 'performance.html#pomodoro']];
const BUSTO = '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8.2" r="4.2"/><path d="M3.8 21c.5-4.6 3.9-7 8.2-7s7.700 2.400 8.200 7z"/></svg>';
function atualizarConta() {
  if (!conta) return;
  const s = sessao();
  if (!s) { conta.innerHTML = `<button type="button" class="ut-login"><span>👤</span><span class="tx">Entrar</span></button>`; conta.querySelector('button').onclick = () => abrirLogin(); return; }
  conta.innerHTML = `<button type="button" class="ut-login"><span class="av-ok" role="img" aria-label="Acesso liberado" title="Acesso liberado">${BUSTO}</span><span class="tx">${esc((s.nome || '').split(' ')[0] || 'Conta')}</span></button>
    <div class="mp-drop"><p><b>${esc(s.nome || '')}</b>${esc(s.email)}<span class="lib"><i></i><span>Acesso liberado</span></span></p>
      <details class="ut-sub" open><summary>Ferramentas de produtividade</summary>${FERRAMENTAS.map(([t, h]) => `<a href="${url(h)}">${esc(t)}</a>`).join('')}</details>
      <button type="button" data-a="sair">Sair</button></div>`;
  conta.querySelector('.ut-login').onclick = ev => { conta.classList.toggle('aberto'); };
  conta.querySelector('[data-a="sair"]').onclick = () => { gravar('sessao', null); conta.classList.remove('aberto'); atualizarConta(); travarRestrito(); };
}
document.addEventListener('click', e => { if (conta && !conta.contains(e.target)) conta.classList.remove('aberto'); });

/* área restrita: Validador FBX on-line */
const ehRestrita = /validador\.html$/i.test(aqui) && !document.body.classList.contains('standalone');
// testes: no computador (localhost) o acesso fica liberado; no site publicado continua pedindo login
const ACESSO_LIVRE = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
let veu = null;
// criador de orçamento (pastas.html, bloco 04): só para quem tem conta, inclusive no localhost
function atualizarOrc() {
  const p = document.querySelector('.panel#orc'); if (!p) return;
  const fechado = !sessao(); let av = p.querySelector('.orc-trava');
  p.classList.toggle('travado', fechado);
  if (!fechado) { if (av) av.remove(); return; }
  if (av) return;
  av = document.createElement('div'); av.className = 'orc-trava';
  av.innerHTML = '<div aria-hidden="true">🔒</div><b>Só para cadastrados</b><p>O criador de orçamento é exclusivo para cadastrados. Entre ou crie a sua conta para usar.</p><button type="button" class="btn btn-primary">Entrar para acessar</button>';
  av.querySelector('button').onclick = () => abrirLogin();
  p.appendChild(av);
}
function travarRestrito() {
  atualizarOrc();
  if (!ehRestrita || ACESSO_LIVRE || sessao() || veu) return;
  veu = document.createElement('div'); veu.className = 'restrito';
  veu.innerHTML = `<div><div class="ic">🔒</div><span class="eyebrow">Validador FBX on-line</span><h2>Área restrita</h2>
    <p>Entre na sua conta para usar o Validador FBX on-line.</p>
    <div class="acoes"><button type="button">Entrar para acessar</button><a href="${url('index.html')}">Voltar ao início</a></div></div>`;
  veu.querySelector('button').onclick = () => abrirLogin();
  document.body.appendChild(veu);
}
function liberarRestrito() { atualizarOrc(); if (veu) { veu.remove(); veu = null; } }

/* =====================================================================
   4) COOKIES
   ===================================================================== */
const ck = document.createElement('div');
ck.className = 'ck'; ck.setAttribute('role', 'dialog'); ck.setAttribute('aria-label', 'Usamos cookies');
ck.innerHTML = `<h4><i></i>Usamos cookies</h4>
  <p>Usamos cookies e armazenamento local para lembrar seu tema, idioma e login, e, se você permitir, para medir o uso do site. <a href="${url('paginas/cookies.html')}">Saiba mais</a></p>
  <div class="ops">
    <label><input type="checkbox" checked disabled><span><b>Essenciais</b>Sempre ativos: login, segurança e esta escolha.</span></label>
    <label><input type="checkbox" data-c="preferencias" checked><span><b>Preferências</b>Tema de cor, fundo e idioma.</span></label>
    <label><input type="checkbox" data-c="estatisticas"><span><b>Estatísticas</b>Medição anônima de visitas (quando houver).</span></label>
  </div>
  <div class="bts"><button type="button" data-a="cfg">Configurar</button><button type="button" data-a="ess">Só essenciais</button><button type="button" class="pri" data-a="todos">Aceitar todos</button></div>`;
function salvarCookies(c) { gravar('cookies-consent', JSON.stringify(Object.assign({ essenciais: true, data: new Date().toISOString() }, c))); ck.classList.remove('on'); }
ck.addEventListener('click', e => {
  const a = e.target.closest('button') && e.target.closest('button').dataset.a; if (!a) return;
  if (a === 'todos') salvarCookies({ preferencias: true, estatisticas: true });
  if (a === 'ess') salvarCookies({ preferencias: false, estatisticas: false });
  if (a === 'cfg') { ck.classList.add('cfg'); const b = e.target.closest('button'); b.dataset.a = 'salvar'; b.textContent = 'Salvar escolhas'; }
  else if (a === 'salvar') salvarCookies({ preferencias: ck.querySelector('[data-c="preferencias"]').checked, estatisticas: ck.querySelector('[data-c="estatisticas"]').checked });
});
function abrirCookies() {
  if (!ck.isConnected) document.body.appendChild(ck);
  try { const c = JSON.parse(ler('cookies-consent') || 'null'); if (c) { ck.querySelector('[data-c="preferencias"]').checked = !!c.preferencias; ck.querySelector('[data-c="estatisticas"]').checked = !!c.estatisticas; } } catch (e) {}
  requestAnimationFrame(() => requestAnimationFrame(() => ck.classList.add('on')));
}
window.preferenciasCookies = () => { ck.classList.add('cfg'); const b = ck.querySelector('[data-a="cfg"]'); if (b) { b.dataset.a = 'salvar'; b.textContent = 'Salvar escolhas'; } abrirCookies(); };

/* =====================================================================
   5) RODAPÉ
   ===================================================================== */
document.querySelectorAll('footer').forEach((f, n) => {
  if (n > 0 || f.classList.contains('rod')) return;
  const orig = f.textContent.replace(/©\s*\d{4}\s*Doug Phil\.?\s*·?\s*/, '').replace(/Todos os direitos reservados\.?/, '').replace(/ArtStation|Instagram|LinkedIn|YouTube/g, '').trim();
  f.className = 'rod';
  const col = (titulo, lista) => `<div><h6>${titulo}</h6><ul>${lista.map(([t, h]) => `<li><a href="${url(h)}">${esc(t)}</a></li>`).join('')}</ul></div>`;
  f.innerHTML = `<div class="wrap"><div class="rod-grade">
      <div><div class="rod-marca">${window.LOGO_DP ? `<span style="width:34px;height:36px;flex:none">${window.LOGO_DP}</span>` : '<i></i>'}${esc(EMPRESA.marca.toUpperCase())}</div>
        <div class="rod-emp">São Paulo, Brasil</div>
        </div>
      ${col('Navegação', [['Início', 'index.html'], ...MENU.map(m => [m.nome, m.itens[0].h])])}
      ${col('Legal', LEGAL.map(l => [l.t, l.h]))}
      <div><h6>Atendimento</h6><ul>
        
        <li><a href="https://wa.me/${esc(EMPRESA.whatsapp)}" target="_blank" rel="noopener">${esc(EMPRESA.telefone)}</a></li>
        <li>${esc(EMPRESA.horario)}</li></ul></div>
    </div>
    <div class="rod-base"><span>© ${new Date().getFullYear()} ${esc(EMPRESA.marca)}. Todos os direitos reservados.${orig ? ` <span class="rod-orig">· ${esc(orig)}</span>` : ''}</span>
      <div class="leg">${LEGAL.map(l => `<a href="${url(l.h)}">${esc(l.t)}</a>`).join('')}<button type="button" data-ck>Preferências de cookies</button></div></div></div>`;
  f.querySelector('[data-ck]').addEventListener('click', () => window.preferenciasCookies());
});

/* =====================================================================
   6) MONTAGEM FINAL (depois de tema.js e idioma.js colocarem seus botões)
   ===================================================================== */
function montar() {
  if (linha1 && barra) {
    const ut = document.createElement('div'); ut.className = 'ut';
    ut.innerHTML = `<label class="ut-campo" title="Buscar (Ctrl+K)">${ICO_LUPA}<input type="search" placeholder="Buscar no site…" aria-label="Buscar no site" autocomplete="off"><kbd>Ctrl K</kbd></label><div class="ut-conta"></div>
      <button type="button" class="ut-busca ut-menu" aria-label="Menu" title="Menu">☰</button>`;
    linha1.appendChild(ut);
    // o campo é a porta de entrada: ao clicar ou digitar, abre a busca completa com o texto
    const campo = ut.querySelector('.ut-campo input');
    const irBusca = () => { const v = campo.value; campo.value = ''; campo.blur(); abrirBusca(v); };
    campo.addEventListener('focus', irBusca);
    campo.addEventListener('input', irBusca);
    ut.querySelector('.ut-campo').addEventListener('click', e => { if (e.target !== campo) irBusca(); });
    ut.querySelector('.ut-menu').onclick = () => barra.classList.toggle('aberto');
    conta = ut.querySelector('.ut-conta'); atualizarConta();
  }
  travarRestrito();
  // carrinho de compras (ícone no topo + gaveta), portfolio\carrinho.js
  if (!document.querySelector('script[src$="carrinho.js"]')) { const sc = document.createElement('script'); sc.src = url('carrinho.js'); document.body.appendChild(sc); }
  // captação de leads (newsletter, pop-up de saída, iscas, envio ao n8n), portfolio\leads.js
  if (!document.querySelector('script[src$="leads.js"]')) { const sl = document.createElement('script'); sl.src = url('leads.js'); document.body.appendChild(sl); }
  if (!ler('cookies-consent')) setTimeout(abrirCookies, 600);
  if (location.hash === '#entrar' && !sessao()) abrirLogin();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else setTimeout(montar, 0);

window.SITE = { abrirBusca, abrirLogin, sessao, EMPRESA, MENU, LOJA };
})();
