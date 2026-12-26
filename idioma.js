/* =====================================================================
   IDIOMA, PORTUGUÊS / INGLÊS
   - Coloca o seletor "PT | EN" no menu superior de cada página.
   - A escolha do visitante fica salva e vale para todas as páginas.
   - Primeira visita: inglês se o navegador do visitante não for em português.
   - Também dá para abrir direto em inglês com ?lang=en no endereço.

   COMO TRADUZIR UM TEXTO NOVO
   Acrescente uma linha em EN abaixo:  'Texto em português': 'English text',
   O texto em português deve ser igual ao que aparece na página
   (sem espaços no começo/fim). Textos sem tradução continuam em português.
   ===================================================================== */
(function () {
const EN = {
  /* ---------- títulos das abas do navegador ---------- */
  'Doug Phil | Artista 3D': 'Doug Phil | 3D Artist',
  'Galeria 3D | Doug Phil': '3D Gallery | Doug Phil',
  'Serviços | Doug Phil': 'Services | Doug Phil',
  'Insights Nº 01, Dezembro 2026': 'Insights No. 01, December 2026',

  /* ---------- etapas (aba Outfit) ---------- */
  'Construção': 'Construction', 'Moldes, costuras e malha. A peça é montada em 3D no corpo do modelo.': 'Patterns, seams and mesh. The garment is assembled in 3D on the model.',
  'Animação': 'Animation', 'O modelo caminha e o tecido reage a cada passo, com peso e caimento.': 'The model walks and the fabric reacts to every step, with weight and drape.',
  'Finalização e entrega': 'Finishing and delivery', 'Materiais, luz e render. A peça sai pronta para vídeo, imagem ou 3D interativo.': 'Materials, light and render. The garment leaves ready for video, stills or interactive 3D.',

  'Vestido Amarelo': 'Yellow Dress', 'Vestido longo': 'Long dress', 'Vestido tomara que caia com saia longa. Gire e veja o tecido acompanhar cada passo.': 'Strapless dress with a long skirt. Rotate it and watch the fabric follow every step.',
  'Saia Azul': 'Blue Skirt', 'Blusa e saia': 'Top and skirt', 'Blusa branca de manga longa com minissaia de pregas em tecido simulado.': 'White long-sleeve top with a pleated mini skirt in simulated fabric.',
  'Capa Vermelha': 'Red Cape', 'Macacão e capa': 'Jumpsuit and cape', 'Macacão grafite com capa aberta. A capa balança com o caminhar.': 'Graphite jumpsuit with an open cape that sways with the walk.',
  '≈40 mil': '≈40k',
  '≈33 mil': '≈33k',

  /* ---------- menu e comuns ---------- */
  'Destaques': 'Highlights', 'Projetos': 'Projects', 'Sobre': 'About', 'Contato': 'Contact',
  'Fale comigo': 'Talk to me', '← Voltar ao portfólio': '← Back to portfolio',
  'Conversar no WhatsApp': 'Chat on WhatsApp', 'Fechar': 'Close',

  /* ---------- página inicial ---------- */
  'Portfólio 2026 · Artista 3D full time': 'Portfolio 2026 · Full-time 3D Artist',
  'Mundos 3D': '3D Worlds',
  'Personagens, ambientes e experiências interativas criados com fidelidade cinematográfica e performance. Vou da criação à implantação do seu projeto.':
    'Characters, environments and interactive experiences built with cinematic fidelity and performance. I take your project from creation to deployment.',
  'Ver projetos': 'View projects', 'Assistir showreel': 'Watch showreel', 'Ativar som': 'Turn sound on', 'Role': 'Scroll',
  'Do conceito ao treinamento, da criação à simulação imersiva.': 'From concept to training, from creation to immersive simulation.',
 "Ver esculturas": "See sculptures",
 "Ver cenas": "See scenes",
 "Ver jogos": "See games",
 "Por onde começar": "Where to start",
 "O que você procura?": "What are you looking for?",
 "Escolha o caminho e vá direto ao que interessa. Não precisa entender de 3D para começar.": "Choose your path and go straight to what matters. You don’t need to know 3D to get started.",
 "Para empresas": "For companies",
 "Quero contratar um freelancer para um projeto": "I want to hire a freelancer for a project",
 "Conte a sua ideia": "Share your idea",
 "Diga com as suas palavras o que você precisa e para quando.": "Tell me in your own words what you need and by when.",
 "Receba uma proposta": "Get a proposal",
 "Você recebe o que será feito, o prazo e o valor.": "You receive what will be done, the deadline and the price.",
 "Acompanhe e aprove": "Follow and approve",
 "Você vê cada etapa antes da entrega final.": "You see every stage before final delivery.",
 "Pedir proposta": "Request a proposal",
 "Para recrutadores": "For recruiters",
 "Estou avaliando um artista": "I am evaluating an artist",
 "Função": "Role",
 "Artista 3D generalista": "3D generalist artist",
 "São Paulo, Brasil": "São Paulo, Brazil",
 "Contrato": "Contract",
 "Principais ferramentas": "Main tools",
 "ZBrush, Blender, Maya, Marvelous Designer, Substance Painter, MetaHuman e Unreal Engine": "ZBrush, Blender, Maya, Marvelous Designer, Substance Painter, MetaHuman and Unreal Engine",
 "Ver experiência": "See experience",
 "Ver trabalhos": "See work",
 "Especialidades": "Specialties",
 "Três áreas do meu trabalho, com exemplos de cada uma.": "Three areas of my work, with examples of each.",
 "Ampliar imagem": "Enlarge image",
 "Imagem anterior": "Previous image",
 "Próxima imagem": "Next image",
 "Pausar carrossel": "Pause carousel",
 "Continuar carrossel": "Resume carousel",
 'O que eu faço': 'What I do',
  'Eu transformo ideias em': 'I turn ideas into', 'mundos 3D vivos': 'living 3D worlds',
  ', dos primeiros polígonos ao último frame renderizado.': ', from the first polygons to the final rendered frame.',
  'Modelagem & Escultura': 'Modeling & Sculpting',
  'Personagens e props com topologia limpa, prontos para animação e para jogos.': 'Characters and props with clean topology, ready for animation and games.',
  'Iluminação & Look Dev': 'Lighting & Look Dev',
  'Materiais, luz e atmosfera que contam a história de cada cena.': 'Materials, light and atmosphere that tell the story of every scene.',
  'Tempo real & Interativo': 'Real-time & Interactive',
  'Cenas otimizadas para game engines, cinemáticas e experiências imersivas.': 'Scenes optimized for game engines, cinematics and immersive experiences.',
  'Projeto em destaque · 01': 'Featured project · 01', 'Projeto em destaque · 02': 'Featured project · 02', 'Projeto em destaque · 03': 'Featured project · 03',
  'Personagens': 'Characters', 'Detalhe sem limites': 'Detail without limits',
  'Esculturas de alta resolução levadas para o tempo real sem perder a riqueza de detalhes. Cada personagem é pensado para expressão, silhueta e performance.':
    'High-resolution sculpts brought to real time without losing their rich detail. Every character is designed for expression, silhouette and performance.',
  'personagens entregues': 'characters delivered', 'polígonos na maior escultura': 'polygons in the largest sculpt',
  'Ver personagens →': 'View characters →',
  'Iluminação': 'Lighting', 'Luz que conta histórias': 'Light that tells stories',
  'Iluminação global dinâmica, reflexos e atmosfera volumétrica para criar cenas que reagem e emocionam, de um pôr do sol dourado a uma caverna iluminada por tochas.':
    'Dynamic global illumination, reflections and volumetric atmosphere to create scenes that react and move people, from a golden sunset to a torch-lit cave.',
  'em cenas interativas': 'in interactive scenes', 'renders cinematográficos': 'cinematic renders', 'Ver ambientes →': 'View environments →',
  'Animação': 'Animation', 'Movimento com alma': 'Motion with soul',
  'Rigging, animação e personagens falantes com sincronia labial, trazendo vida e personalidade para cada criação.':
    'Rigging, animation and talking characters with lip sync, bringing life and personality to every creation.',
  'animações produzidas': 'animations produced', 'curtas e cinemáticas': 'shorts and cinematics', 'Ver animações →': 'View animations →',
  'Trabalhos selecionados': 'Selected work',
  'Character A1 · Mercado do Deserto': 'Character A1 · Desert Market',
  'Personagem em cena': 'Character in the scene', 'Painel holográfico': 'Holographic panel',
  'Análise da criatura': 'Creature analysis', 'Ficha completa': 'Full spec sheet',
  'Role a página para avançar o vídeo.': 'Scroll the page to move the video forward.',
  'Uma seleção de trabalhos pessoais e comerciais. Clique em um projeto para ver os detalhes.': 'A selection of personal and commercial work. Click a project to see the details.',
  'Todos': 'All', 'Escultura': 'Sculpture', 'Personagem': 'Character', 'Personagem · Fan art': 'Character · Fan art',
  'Coleção LETØZ': 'LETØZ Collection',
  'Hoodies modelados no Marvelous Designer e renderizados no Blender.': 'Hoodies modeled in Marvelous Designer and rendered in Blender.',
  'Mercado do deserto': 'Desert market',
  'Personagem alienígena com figurino em couro e metal, em cena cinematográfica.': 'Alien character with a leather and metal costume, in a cinematic scene.',
  'Hoodie, Estudo de tecido': 'Hoodie, Fabric study', 'Dobras, costuras e caimento em três poses.': 'Folds, seams and drape in three poses.',
  'Escultura high poly no ZBrush, vista em três ângulos.': 'High-poly ZBrush sculpt, seen from three angles.',
  'Hoodie, Luz de estúdio': 'Hoodie, Studio light', 'Leitura de tecido e volume sob luz suave.': 'Fabric and volume read under soft light.',
  'Estudo de cabeça': 'Head study', 'Likeness e shader de pele em quatro vistas.': 'Likeness and skin shader in four views.',
  'Hoodie, Variações de material': 'Hoodie, Material variations', 'Mesmo molde, acabamentos e luz diferentes.': 'Same pattern, different finishes and lighting.',
  'Pyke, Guerreiro': 'Pyke, Warrior',
  'Character sheet: frente, perfil, costas e 3/4, com detalhes de blaster e fivelas.': 'Character sheet: front, profile, back and 3/4, with blaster and buckle details.',
  'Pyke, Selva': 'Pyke, Jungle', 'Variação de figurino em cena de ação.': 'Costume variation in an action scene.',
  'Puddles, Escultura facial': 'Puddles, Facial sculpt', 'Frontal, perfil e 3/4, com detalhes de maquiagem esculpida.': 'Front, profile and 3/4, with sculpted makeup details.',
  'Puddles, Figurino': 'Puddles, Costume', 'Gola plissada, coroa com LED e paleta de cores.': 'Pleated collar, LED crown and color palette.',
  'Pyke, Busto': 'Pyke, Bust', 'Escultura de cabeça com escamas em quatro vistas.': 'Scaled head sculpt in four views.',
  'Pyke, Guerreira': 'Pyke, Warrior (female)', 'Character sheet com paleta quente em quatro vistas.': 'Character sheet with a warm palette in four views.',
  'anos de experiência': 'years of experience', 'projetos concluídos': 'projects completed', 'clientes atendidos': 'clients served', 'prêmios e destaques': 'awards and features',
  'Ferramentas que eu uso': 'Tools I use',
  'Sobre mim': 'About me', 'Olá, eu sou Doug': "Hi, I'm Doug",
  'Sou artista 3D generalista, com mais de uma década de experiência. Especialista em escultura digital, retopologia otimizada, UV, texturização PBR e Unreal Engine para personagens.':
    "I'm a generalist 3D artist with over a decade of experience, specializing in digital sculpting, optimized retopology, UVs, PBR texturing and Unreal Engine for characters.",
  'Uno técnicas hard surface e orgânicas com estudo de anatomia, e gosto de processos não destrutivos, com entregas previsíveis e foco em qualidade, de personagens game-ready a avatares com MetaHuman e IA.':
    'I combine hard-surface and organic techniques with anatomy study, and I like non-destructive processes with predictable delivery and a focus on quality, from game-ready characters to MetaHuman and AI avatars.',
  'Sou Douglas Phillipps Pereira, artista 3D generalista de São Paulo, com mais de uma década de experiência. Especialista em escultura digital, retopologia otimizada, UV, texturização PBR e Unreal Engine para personagens.':
    "I'm Douglas Phillipps Pereira, a generalist 3D artist from São Paulo with over a decade of experience, specializing in digital sculpting, optimized retopology, UVs, PBR texturing and Unreal Engine for characters.",
  'Uno técnicas hard surface e orgânicas com domínio de anatomia, resolvo problemas com atenção aos detalhes e otimizo processos criativos, artísticos e técnicos. Gosto de fluxos não destrutivos, com entregas previsíveis e foco em qualidade, de personagens game-ready a avatares com MetaHuman e IA.':
    'I combine hard-surface and organic techniques with strong anatomy knowledge, solve problems with attention to detail and optimize creative, artistic and technical processes. I like non-destructive workflows with predictable delivery and a focus on quality, from game-ready characters to MetaHuman and AI avatars.',
  'Tenho boa comunicação, equilibro várias tarefas e me adapto rápido à cultura e aos processos de cada empresa. Quer saber mais? Podemos marcar uma conversa a qualquer momento.':
    'I communicate well, balance multiple tasks and quickly adapt to each company’s culture and processes. Want to know more? We can schedule a call at any time.',
  'Formação': 'Education', 'Habilidades': 'Skills', 'Softwares': 'Software',
  'UNIP, Universidade Paulista': 'UNIP, Universidade Paulista', 'Publicidade, Marketing e Comunicação Digital': 'Advertising, Marketing and Digital Communication',
  'Saga, Game e Animação': 'Saga, Games and Animation', 'Personagens para games e animação; pipeline de jogos com UDK': 'Characters for games and animation; game pipeline with UDK',
  'Rafa Souza, Anatomia para escultores': 'Rafa Souza, Anatomy for sculptors', 'Anatomia, direção de arte, likeness, hair cards e hard surface': 'Anatomy, art direction, likeness, hair cards and hard surface',
  'Mentoria com Rafa Souza, Projeto DC Lobo': 'Mentorship with Rafa Souza, DC Lobo project', 'Escultura para action figures, render e impressão': 'Sculpting for action figures, rendering and printing',
  'Personagens para Unreal Engine 5.7, MetaHuman 5.6 e shaders': 'Characters for Unreal Engine 5.7, MetaHuman 5.6 and shaders',
  'Hard surface para personagens': 'Hard surface for characters',
  'Mentor de alunos online: correções, feedback e orientação artística': 'Online student mentor: corrections, feedback and artistic guidance',
  'Escultura digital': 'Digital sculpting', 'Retopologia e UV': 'Retopology and UV', 'Textura PBR': 'PBR texturing', 'Shader e luz': 'Shaders and lighting',
  'Roupas e acessórios': 'Clothing and accessories', 'Anatomia': 'Anatomy', 'IA aplicada ao 3D': 'AI applied to 3D', 'Cinemáticas e simulações': 'Cinematics and simulations',
  'Simuladores, reconstituição criminal, games, filmes e liderança de equipe': 'Simulators, crime scene reconstruction, games, films and team leadership', 'Freelancer PJ': 'Freelancer (own company)',
 '2026 até hoje': '2026 to present', 'Jun a dez de 2026': 'Jun to Dec 2026', '2024 a 2025': '2024 to 2025',
  'Personagens e avatares falantes (ARKit, Blend Shapes, MetaHuman, UE5)': 'Characters and talking avatars (ARKit, Blend Shapes, MetaHuman, UE5)',
  'Samurai Corp · Silicon Valley / Nova York': 'Samurai Corp · Silicon Valley / New York',
  'Personagens game-ready para o jogo A.I.L.A': 'Game-ready characters for the game A.I.L.A',
  'Personagens estilizados do jogo Cobra Kai (série Netflix)': 'Stylized characters for the Cobra Kai game (Netflix series)',
  'Vamos criar': "Let's create", 'juntos?': 'together?',
  'Tem um projeto em mente? Me mande uma mensagem pelo WhatsApp e vamos conversar.': "Have a project in mind? Send me a WhatsApp message and let's talk.",
  'Seu nome': 'Your name', 'Orçamento de projeto': 'Project quote', 'Personagem 3D': '3D Character', 'Escultura digital': 'Digital sculpting', 'Outro assunto': 'Other subject',
  'Conte um pouco sobre o seu projeto...': 'Tell me a little about your project...',
  'Enviar pelo WhatsApp': 'Send via WhatsApp',
  'A mensagem abre no WhatsApp já preenchida, é só tocar em enviar.': 'The message opens in WhatsApp already filled in, just tap send.',
  'Enviar e-mail': 'Send email', 'Baixar currículo': 'Download résumé',
  '© 2026 Doug Phil. Todos os direitos reservados.': '© 2026 Doug Phil. All rights reserved.',

  /* ---------- galeria 3D ---------- */
  'Escultura Digital': 'Digital Sculpting',
  'Arraste um arquivo .glb aqui': 'Drop a .glb file here',
  'Arraste um .glb ou .fbx aqui': 'Drop a .glb or .fbx here', 'Carregar .glb ou .fbx do computador': 'Load a .glb or .fbx from your computer',
  'com as texturas, para pré-visualizar e ver a ficha técnica': 'with its textures, to preview it and see the tech sheet',
  'Lendo o modelo para montar a ficha técnica…': 'Reading the model to build the tech sheet…',
  'Convertendo FBX → GLB…': 'Converting FBX → GLB…',
  'Não foi possível carregar o modelo': "The model couldn't be loaded",
  'Verifique o caminho do arquivo .glb ou abra o site por um servidor (veja as instruções no código).': 'Check the .glb file path or open the site through a server (see the instructions in the code).',
  'Visualizador 3D não carregou': "The 3D viewer didn't load",
  'É preciso estar conectado à internet para carregar o visualizador.': 'An internet connection is needed to load the viewer.',
  'Girar': 'Rotate', 'Argila': 'Clay', 'Fundo': 'Background', 'Centralizar': 'Reset view', 'Tela cheia': 'Fullscreen',
  'Girar automaticamente': 'Auto-rotate', 'Ver sem texturas, como argila': 'View without textures, as clay', 'Trocar fundo': 'Change background',
  'Voltar a câmera': 'Reset camera',
  'Sobre o modelo': 'About the model', 'Modelos desta aba': 'Models in this tab',
  'Carregar .glb do computador': 'Load a .glb from your computer', 'para pré-visualizar aqui': 'to preview it here',
  '© 2026 Doug Phil · Galeria 3D': '© 2026 Doug Phil · 3D Gallery',
  'Aba 01 · Visualizador interativo': 'Tab 01 · Interactive viewer',
  'Personagem ': 'Character ',
  'Gire, aproxime e explore os personagens em tempo real, direto no navegador. Arraste para girar, use a roda do mouse para aproximar.':
    'Rotate, zoom and explore the characters in real time, right in your browser. Drag to rotate, use the mouse wheel to zoom.',
  'Robô Expressivo': 'Expressive Robot', 'Personagem animado': 'Animated character',
  'Personagem estilizado com várias animações. Use o seletor na barra para trocar a animação.': 'Stylized character with several animations. Use the selector in the bar to change the animation.',
  'Rig': 'Rig', 'Completo': 'Full', 'Animações': 'Animations',
  'Astronauta': 'Astronaut', 'Personagem realista': 'Realistic character',
  'Personagem com materiais PBR, pronto para tempo real.': 'Character with PBR materials, ready for real time.',
  'Formato': 'Format', 'Texturas': 'Textures', 'Modelagem': 'Modeling', 'Texturização': 'Texturing',
  'Aba 02 · Roupas e acessórios': 'Tab 02 · Clothing and accessories',
  'Roupas, armaduras e acessórios criados para os personagens, tecidos, costuras e materiais vistos de perto.':
    'Clothing, armor and accessories made for the characters, fabrics, seams and materials up close.',
  'Traje Espacial': 'Space Suit', 'Outfit completo': 'Full outfit',
  'Troque pelo seu outfit. Use o modo Argila para mostrar o volume das dobras sem textura.': 'Replace it with your outfit. Use Clay mode to show the volume of the folds without textures.',
  'Peças': 'Pieces', 'Tecido': 'Fabric', 'Simulado': 'Simulated',
  'Uniforme de Época': 'Period Uniform',
  'Exemplo de roupa com textura detalhada. Substitua pelo seu arquivo.': 'Example of clothing with detailed textures. Replace it with your file.',
  'Roupas': 'Clothing',
  'Aba 03 · Escultura digital': 'Tab 03 · Digital sculpting',
  'Escultura ': 'Digital ', 'Digital': 'Sculpting',
  'Formas, anatomia e detalhes esculpidos digitalmente. O modo Argila já vem ligado para valorizar o volume da escultura.':
    'Digitally sculpted forms, anatomy and details. Clay mode is on by default to highlight the volume of the sculpt.',
  'Cavalo': 'Horse',
  'Exemplo de escultura. Troque pelo seu sculpt exportado em .glb (de preferência com a malha decimada).': 'Example sculpt. Replace it with your sculpt exported as .glb (preferably with a decimated mesh).',
  'Software': 'Software', 'Malha': 'Mesh', 'Decimada': 'Decimated', 'Anatomia': 'Anatomy',
  'Busto': 'Bust',
  'Use o botão Argila para alternar entre a versão texturizada e a escultura pura.': 'Use the Clay button to switch between the textured version and the pure sculpt.',
  'Detalhe': 'Detail', 'Alto': 'High', 'Retrato': 'Portrait',
  'Aba 04 · Cenas 3D na web': 'Tab 04 · 3D scenes on the web',
  'Cenas exportadas do Blender em .glb (texturas embutidas) e exibidas em tempo real no navegador. Arraste para girar, use a roda do mouse para aproximar.':
    'Scenes exported from Blender as .glb (embedded textures) and shown in real time in the browser. Drag to rotate, use the mouse wheel to zoom.',
  'Mercado do Deserto': 'Desert Market', 'Cena · Plano inteiro': 'Scene · Long shot',
  'Cena completa do mercado: chão, barracas, tendas, prédios, personagens e props, exportada do Blender como um único arquivo .glb.':
    'The full market scene: ground, stalls, tents, buildings, characters and props, exported from Blender as a single .glb file.',
  'Triângulos': 'Triangles', '≈39 mil': '≈39k', 'Arquivo': 'File', '11 · embutidas': '11 · embedded',
  'Cenário': 'Environment',
  /* render final e passes (galeria, aba 3DWEB) */
  'Render final · Cycles': 'Final render · Cycles', 'Render final': 'Final render', 'e passes': 'and passes',
  'A mesma câmera renderizada em Cycles, com balanço de branco medido num cartão cinza 18% posicionado no personagem. Clique nos passes para comparar.':
    'The same camera rendered in Cycles, with white balance measured on an 18% gray card placed at the character. Click the passes to compare.',
  'Beauty com AgX e balanço de branco corrigido': 'Beauty with AgX and corrected white balance',
  'Oclusão de ambiente': 'Ambient occlusion', 'Normais no espaço da câmera': 'Camera-space normals',
  'ID de material (Cryptomatte)': 'Material ID (Cryptomatte)',
  'Motor': 'Engine', 'Amostras': 'Samples', '512 · denoise': '512 · denoised', 'Resolução': 'Resolution',
  'Balanço de branco': 'White balance', 'Cartão cinza 18%': '18% gray card',
  /* seletores do menu: Cor e Background (tema.js) */
  'Background': 'Background', 'Fundos prontos': 'Preset backgrounds', 'Original': 'Original', 'Claro': 'Light',
  'Arraste no círculo': 'Drag on the wheel', 'Paletas prontas': 'Preset palettes',
  'Personalizada': 'Custom', 'Arraste para criar': 'Drag to create', 'Brilho': 'Brightness',
  /* mosaico de projetos (index, lista PROJETOS) */
  'Render': 'Render', 'Cena': 'Scene', 'Técnico': 'Technical', 'Ver mais projetos': 'See more projects',
  'Anterior': 'Previous', 'Próximo': 'Next', 'Fechar': 'Close',
  'Mercado do Deserto, Render final': 'Desert Market, Final render',
  'Cycles com balanço de branco medido num cartão cinza 18%.': 'Cycles with white balance measured on an 18% gray card.',
  'Retrato, Bigode e cavanhaque': 'Portrait, Mustache and goatee',
  'Pele, barba e cabelo crespo com luz de recorte quente.': 'Skin, beard and curly hair with warm rim light.',
  'Projetos pessoais': 'Personal projects',
  'Bolsa matelassê, Render': 'Quilted handbag, Render', 'Couro vermelho com costura diagonal, alças laranja e zíper metálico.': 'Red leather with diagonal stitching, orange straps and a metal zipper.',
  'Coelho Guerreiro, Anatomia e armadura': 'Rabbit Warrior, Anatomy and armor', 'Escultura em duas etapas: a anatomia e a armadura por cima.': 'Sculpted in two stages: the anatomy, then the armor on top.',
  'Coelho Guerreiro, Etapas': 'Rabbit Warrior, Stages', 'Corpo, armadura completa e variação mais leve, em três quartos.': 'Body, full armor and a lighter variation, in three-quarter view.',
  'Concept art': 'Concept art',
  'países atendidos': 'countries served', 'Clique na imagem para ver em tamanho real': 'Click the image to see it at full size',
  '6 jogos · sem instalar nada': '6 games · nothing to install', 'Ver os jogos': 'See the games', 'Fechar a lista': 'Close the list', 'Scripts 3D': '3D Scripts',  'Concept art · Modelo 3D': 'Concept art · 3D model', 'Do concept ao 3D': 'From concept to 3D',
  'Cada folha de concept virou um modelo texturizado. Arraste para girar e use a roda do mouse para aproximar.': 'Each concept sheet became a textured model. Drag to rotate and use the mouse wheel to zoom.',
  'Caixas militares': 'Military crates', 'Caixas de carga desgastadas em hard surface.': 'Worn hard-surface cargo crates.',
  'Especiarias': 'Spices', 'Tigelas, sacos de juta e potes com temperos.': 'Bowls, burlap sacks and pots with spices.',
  'Tecidos e tendas': 'Fabrics and tents', 'Toldos, tapetes e mantas para o cenário de mercado.': 'Awnings, rugs and blankets for the market set.',
  '150 mil triângulos · texturas 2K · 2,3 MB': '150K triangles · 2K textures · 2.3 MB', '150 mil triângulos · texturas 2K · 2,0 MB': '150K triangles · 2K textures · 2.0 MB',
  'Concept, Tecidos e tendas': 'Concept, Fabrics and tents', 'Toldos, tapetes estampados, mantas dobradas e rolos de juta para cenário de mercado.': 'Awnings, patterned rugs, folded blankets and burlap rolls for a market set.',
  'Concept, Especiarias': 'Concept, Spices', 'Tigelas, sacos de juta e potes de cerâmica com temperos coloridos.': 'Bowls, burlap sacks and clay pots with colorful spices.',
  'Concept, Props de mercado': 'Concept, Market props', 'Folha de props: caixas metálicas, especiarias, toldo, tecidos e juta.': 'Prop sheet: metal crates, spices, awning, fabrics and burlap.',
  'Concept, Caixas militares': 'Concept, Military crates', 'Variações de caixas de carga desgastadas, empilhadas, abertas e um cilindro.': 'Variations of worn cargo crates, stacked, open, plus a canister.',
  'Logo Doug Phil, 3D': 'Doug Phil Logo, 3D', 'Marca pessoal em relevo com anéis orbitais e sombra projetada na parede de tijolos.': 'Personal brand in relief with orbital rings and a shadow cast on a brick wall.',
  'Sala do Mago, Diorama': 'Wizard Room, Diorama', 'Cenário estilizado com estante, poções e luz de velas.': 'Stylized set with bookshelf, potions and candlelight.',
  'Outfit': 'Outfit', 'Vestido de babados': 'Ruffled dress', 'Simulação de tecido com camadas de babado e poá.': 'Cloth simulation with ruffle layers and polka dots.',
  'Retrato, Cabelo crespo': 'Portrait, Curly hair', 'Vista frontal com expressão e cabelo volumoso.': 'Front view with expression and voluminous hair.',
  'Retrato, Clay render': 'Portrait, Clay render', 'Leitura da escultura sem textura de pele.': 'Reading the sculpt without skin texture.',
  'Outfit de inverno': 'Winter outfit', 'Casaco, cachecol xadrez, calça e gorro em tecido simulado.': 'Coat, plaid scarf, trousers and beanie in simulated cloth.',
  'Sala do Mago, Detalhe': 'Wizard Room, Detail', 'Estante, livros e frascos em close.': 'Bookshelf, books and flasks up close.',
  'Aila, Boss': 'Aila, Boss', 'Criatura com asas membranosas, tentáculos e pele em camadas.': 'Creature with membranous wings, tentacles and layered skin.',
  'Fan art': 'Fan art','Ciborgue Sci-Fi': 'Sci-Fi Cyborg', 'Armadura com desgaste, implantes faciais e pele com tatuagem.': 'Worn armor, facial implants and tattooed skin.',
  'Busto alienígena, Turnaround': 'Alien bust, Turnaround', 'Escultura digital no ZBrush em quatro vistas.': 'Digital sculpture in ZBrush, four views.',
  'Sereia, Estatueta': 'Mermaid, Statuette', 'Escultura para impressão 3D com base e âncora.': 'Sculpture for 3D printing with base and anchor.',
  'Action figure': 'Action figure', 'Estátua, Action figure': 'Statue, Action figure', 'Diorama com personagem, correntes e base de caveiras.': 'Diorama with character, chains and a skull base.',
  'Jaqueta puffer, Amarelo e cinza': 'Puffer jacket, Yellow and gray', 'Turnaround em cinco vistas com tecido acolchoado.': 'Five-view turnaround with quilted fabric.',
  'Jaqueta puffer, Listras': 'Puffer jacket, Stripes', 'Variação de cor com faixas vermelhas e brancas.': 'Color variation with red and white stripes.',
  'Jaqueta puffer, Branca': 'Puffer jacket, White', 'Versão de clube com faixas nas mangas.': 'Club version with sleeve stripes.',
  'Jaqueta puffer, Número 35': 'Puffer jacket, Number 35', 'Frente e costas com número bordado.': 'Front and back with embroidered number.',
  'Guerreira de tranças': 'Braided warrior', 'Escultura digital estilizada com pele, tecidos e dois martelos.': 'Stylized digital sculpture with fur, fabrics and two hammers.',
  'Moletom e saia pregueada': 'Hoodie and pleated skirt', 'Tecido simulado em pose de dança com fundo amarelo.': 'Simulated cloth in a dance pose on a yellow background.',
  'Moletom com capuz': 'Hoodie','Simulação de tecido em três vistas.': 'Cloth simulation in three views.',
  'Moletom, Capuz cinza': 'Hoodie, Gray hood', 'Costas, frente e perfil.': 'Back, front and side.',
  'Moletom, Capuz cinza (variação)': 'Hoodie, Gray hood (variation)', 'Ajuste de caimento do capuz.': 'Hood drape adjustment.',
  'Blusa raglan, Variações de cor': 'Raglan top, Color variations', 'Quatro cores do mesmo modelo com capuz.': 'Four colors of the same hooded model.',
  'Pyke, Concept sheet': 'Pyke, Concept sheet', 'Guerreira em quatro vistas com detalhes de equipamento.': 'Female warrior in four views with gear details.',
  'Pyke, Variação de cor': 'Pyke, Color variation', 'Mesmo concept com paleta laranja.': 'Same concept with an orange palette.',
  'Puddles, Concept sheet': 'Puddles, Concept sheet', 'Figurino, coroa, gola e paleta de cores.': 'Costume, crown, ruff and color palette.',
  'Puddles, Face sculpt sheet': 'Puddles, Face sculpt sheet', 'Frente, perfil e 3/4 com detalhes da maquiagem.': 'Front, profile and 3/4 with makeup details.',
  'Character A1, Close-up': 'Character A1, Close-up',
  'Retrato em 85 mm com a luz de recorte do fim de tarde.': '85 mm portrait with late-afternoon rim light.',
  'Passes de render': 'Render passes',
  'Beauty, AO, normal e ID de material da mesma câmera.': 'Beauty, AO, normal and material ID from the same camera.',
  'Character A1, Perfil': 'Character A1, Profile',
  'Órbita da cabeça: leitura de silhueta e crista.': 'Head orbit: reading the silhouette and crest.',
  'Mercado do Deserto, Plano geral': 'Desert Market, Wide shot',
  'Rua de barracas com névoa volumétrica e contraluz.': 'A street of stalls with volumetric fog and backlight.',
  'Detalhe, Braçadeira': 'Detail, Bracer',
  'Plano detalhe de couro e metal gasto.': 'Extreme close-up of worn leather and metal.',
  'Contra-plongée': 'Low angle',
  'Câmera baixa em 24 mm, com naves alienígenas low poly no céu.': 'Low 24 mm camera, with low-poly alien ships in the sky.',
  'Retopologia, 111 mil triângulos': 'Retopology, 111k triangles',
  'QuadriFlow no Blender: 99,8% de quads e malha sem erros.': 'QuadriFlow in Blender: 99.8% quads and a clean mesh.',
  'Bake de normal 4K': '4K normal bake',
  'Detalhe do high poly transferido para o low poly de jogo.': 'High-poly detail transferred onto the game-ready low poly.',
  'Sobre o ombro': 'Over the shoulder',
  'O perfil do personagem diante da barraca de especiarias.': 'The character’s profile in front of the spice stall.',
  'Character A1, Plano médio': 'Character A1, Medium shot',
  'Figurino em couro, gola mostarda e braçadeiras.': 'Leather costume, mustard collar and bracers.',
  'Plano de corte, Especiarias': 'Cutaway, Spices',
  'Detalhe de cenário com cor e luz quente.': 'Set detail with warm color and light.',
  'Ângulo holandês': 'Dutch angle',
  'Câmera inclinada 15° para dar tensão ao plano.': 'Camera tilted 15° to add tension to the shot.',
  'Bake de AO 4K': '4K AO bake',
  'Oclusão de ambiente gerada a partir do high poly.': 'Ambient occlusion generated from the high poly.',
  'Pré-visualização local': 'Local preview', 'Tamanho': 'Size', 'Local': 'Local',
  'Arquivo carregado do seu computador. Ele só aparece para você, para publicar, coloque-o na pasta modelos e adicione à lista no código.':
    'File loaded from your computer. Only you can see it, to publish it, put it in the models folder and add it to the list in the code.',

  /* ---------- serviços ---------- */
  'Tutorial': 'Tutorial', 'Mentoria': 'Mentoring', 'Consultoria': 'Consulting',
  'Aprenda no seu ritmo': 'Learn at your own pace', 'Tutoriais': 'Tutorials',
  'Aulas práticas de modelagem, escultura, rigging e tempo real, do básico ao fluxo profissional.': 'Hands-on lessons in modeling, sculpting, rigging and real time, from the basics to a professional workflow.',
  'Conteúdo em construção': 'Content in progress',
  'Modelagem de personagem': 'Character modeling', 'Exportação .glb para web': '.glb export for the web',
  'Descrição a definir.': 'Description coming soon.', 'Tópico': 'Topic',
  'Acompanhamento individual': 'One-on-one guidance',
  'Orientação direta para acelerar sua evolução como artista 3D: portfólio, técnica e carreira.': 'Direct guidance to speed up your growth as a 3D artist: portfolio, technique and career.',
  'Sessão avulsa': 'Single session', 'Mentoria mensal': 'Monthly mentoring', 'Revisão de portfólio': 'Portfolio review',
  'Duração': 'Duration', 'Valor': 'Price',
  'Para empresas e estúdios': 'For companies and studios',
  'Apoio técnico para pipelines 3D, avatares em tempo real e integração com engines e web.': 'Technical support for 3D pipelines, real-time avatars and integration with engines and the web.',
  'Diagnóstico de pipeline': 'Pipeline assessment', 'Avatares e personagens': 'Avatars and characters', 'Otimização para tempo real': 'Real-time optimization',
  'Entrega': 'Deliverable', 'Prazo': 'Timeline',
  'Ficou com': 'Any', 'dúvida?': 'questions?',
  'Fale comigo pelo WhatsApp e eu te explico como funciona.': "Message me on WhatsApp and I'll explain how it works.",
  'Entrar em contato': 'Get in touch', '© 2026 Doug Phil · Serviços': '© 2026 Doug Phil · Services',

  /* ---------- insights ---------- */
  'Edição Nº 01': 'Issue No. 01', 'Edição Nº 02': 'Issue No. 02',
  'Casos reais do 3D em tempo real': 'Real cases from real-time 3D', 'Dezembro 2026': 'December 2026',
  'Matérias': 'Stories', '& Matérias': '& Stories',
  'O que deu certo, o que deu errado, e o que aprendi com cada projeto.': 'What went right, what went wrong, and what I learned from each project.',
  'Buscar matérias, ferramentas, temas...': 'Search stories, tools, topics...',
  'Sucesso': 'Success', 'Fracasso': 'Failure', 'Insight': 'Insight',
  'Nesta edição': 'In this issue', 'Nenhuma matéria encontrada para essa busca.': 'No stories found for this search.',
  'Revista mensal · grátis': 'Monthly magazine · free', 'Receba a próxima edição em PDF.': 'Get the next issue as a PDF.',
  'Cadastro rápido': 'Quick sign-up', 'Assine em 10 segundos': 'Subscribe in 10 seconds',
  'Só e-mail e WhatsApp. Você recebe um aviso curto quando sair uma edição nova ou uma atualização no site.':
    "Just email and WhatsApp. You'll get a short note when a new issue or a site update comes out.",
  'E-mail': 'Email', 'voce@email.com': 'you@email.com',
  'Aceito receber a revista e avisos por e-mail e WhatsApp. Posso cancelar quando quiser.': 'I agree to receive the magazine and updates by email and WhatsApp. I can cancel anytime.',
  'Quero receber': 'Sign me up', 'Enviando...': 'Sending...',
  '1 edição por mês': '1 issue per month', 'Leitura de ~2 min': '~2 min read', 'Sem spam': 'No spam',
  'Cadastro feito!': "You're signed up!", 'Você vai receber a próxima edição no seu e-mail e WhatsApp.': "You'll get the next issue by email and WhatsApp.",
  'Edições em PDF': 'PDF issues', 'Edição Nº 01 · Dez 2026': 'Issue No. 01 · Dec 2026', 'Edição Nº 02 · Jan 2027': 'Issue No. 02 · Jan 2027',
  'Nº 01': 'No. 01', 'Nº 02': 'No. 02', '· Leitura de ~2 min': '· ~2 min read', '· Em produção': '· In production', 'Em breve': 'Coming soon',
  '© 2026 Doug Phil · Insights & Matérias': '© 2026 Doug Phil · Insights & Stories',
  'Caso de sucesso': 'Success story', 'Caso de fracasso': 'Failure story',
  'Por': 'By', 'Em 10 segundos': 'In 10 seconds', 'A lição': 'The lesson',
  '“Todo fracasso bem documentado vira o atalho do próximo projeto.”': '“Every well-documented failure becomes a shortcut for the next project.”',
  'Como um avatar de 55 MB virou uma experiência leve na web': 'How a 55 MB avatar became a lightweight web experience',
  'Otimização, texturas e um formato .glb bem pensado mudaram o resultado do projeto.': 'Optimization, textures and a well-planned .glb format changed the outcome of the project.',
  'O avatar era pesado demais para celular. Reduzindo texturas e malha, ele passou a abrir rápido sem perder qualidade visível.':
    'The avatar was too heavy for phones. By reducing textures and mesh, it started loading fast with no visible loss of quality.',
  '[Exemplo] O cliente queria um avatar interativo direto no navegador, mas o arquivo original tinha mais de 50 MB e travava em celulares mais simples.':
    '[Example] The client wanted an interactive avatar right in the browser, but the original file was over 50 MB and froze on lower-end phones.',
  'O desafio': 'The challenge',
  'Texturas em 4K para cada parte do corpo, malha muito densa e animações que não seriam usadas no site.': '4K textures for every body part, a very dense mesh and animations the site would never use.',
  'O que foi feito': 'What we did',
  'As texturas foram reduzidas e combinadas, a malha foi simplificada nas áreas que a câmera quase não mostra e só as animações essenciais ficaram no arquivo.':
    'Textures were reduced and combined, the mesh was simplified where the camera barely looks, and only the essential animations stayed in the file.',
  'O resultado': 'The result',
  'O avatar passou a carregar em poucos segundos e a girar de forma suave, inclusive no celular.': 'The avatar now loads in a few seconds and rotates smoothly, even on phones.',
  'Para a web, o melhor modelo é o que abre rápido, não o que tem mais polígonos.': 'On the web, the best model is the one that opens fast, not the one with the most polygons.',
  'Como ganhar duas semanas no cronograma.': 'How to gain two weeks on the schedule.',
  'Um pequeno ajuste no planejamento que transforma imprevisto em prazo folgado.': 'A small planning tweak that turns surprises into breathing room.',
  'Colocar o personagem em movimento logo no início do projeto, e não só no fim, revela ajustes cedo e pode poupar até duas semanas.':
    'Putting the character in motion at the start of the project, not just at the end, reveals fixes early and can save up to two weeks.',
  '[Exemplo] Num projeto recente, os ajustes de movimento do personagem apareceram só na reta final. Corrigir tudo ali consumiu duas semanas que não estavam no cronograma.':
    "[Example] On a recent project, the character's motion fixes only showed up at the very end. Fixing everything then took two weeks that weren't in the schedule.",
  'A oportunidade': 'The opportunity',
  'O aprendizado foi sobre planejamento: quanto mais tarde um teste acontece, mais caro fica qualquer ajuste. Ninguém errou sozinho, o processo é que deixava o teste para o fim.':
    'The lesson was about planning: the later a test happens, the more expensive any fix becomes. Nobody failed alone, the process left testing for the end.',
  'O que fazemos diferente agora': 'What we do differently now',
  'Logo nos primeiros dias, o personagem já é testado com as poses e movimentos mais exigentes do projeto. Os ajustes viram pequenas tarefas do dia a dia, e não uma corrida no fim.':
    "In the first few days, the character is already tested with the project's most demanding poses and moves. Fixes become small everyday tasks, not a race at the end.",
  'Entregas mais tranquilas, menos retrabalho e prazo com folga para o que realmente importa: o acabamento.': 'Calmer deliveries, less rework and time to spare for what really matters: the finish.',
  'Teste cedo e em movimento: o ajuste que custa uma hora no início custa uma semana no fim.': 'Test early and in motion: the fix that costs an hour at the start costs a week at the end.',
  'Outfit com tecido simulado em metade do tempo': 'Simulated-fabric outfits in half the time',
  'Uma biblioteca de moldes reaproveitáveis acelerou a produção.': 'A library of reusable patterns sped up production.',
  'Criar moldes base reutilizáveis cortou pela metade o tempo de produção de cada roupa nova.': 'Creating reusable base patterns cut the production time of each new garment in half.',
  '[Exemplo] Cada roupa nova começava do zero. Montei uma biblioteca de moldes base que se adaptam a diferentes corpos.':
    '[Example] Every new garment started from scratch. I built a library of base patterns that adapt to different bodies.',
  'Resultado': 'Result',
  'Novas peças passaram a ser produzidas na metade do tempo, com mais consistência entre os personagens.': 'New pieces are now made in half the time, with more consistency across characters.',
  'O que você repete toda semana merece virar um molde.': 'Whatever you repeat every week deserves to become a pattern.',
  'A escultura perfeita que o cliente não aprovou': "The perfect sculpt the client didn't approve",
  'Detalhe demais, alinhamento de menos.': 'Too much detail, too little alignment.',
  'Muitas horas foram gastas em detalhes antes de validar a forma geral com o cliente, que pediu outra direção.':
    'Many hours went into details before the overall shape was validated with the client, who asked for a different direction.',
  '[Exemplo] Passei dias refinando poros e rugas antes de mostrar a silhueta para o cliente.': '[Example] I spent days refining pores and wrinkles before showing the silhouette to the client.',
  'O problema': 'The problem',
  'O cliente queria um estilo mais estilizado. Todo o detalhamento foi descartado.': 'The client wanted a more stylized look. All the detailing was thrown away.',
  'Aprove a forma geral primeiro. Detalhe vem depois.': 'Get the overall shape approved first. Detail comes later.',
  '3 perguntas para fazer antes de começar qualquer personagem': '3 questions to ask before starting any character',
  'Uma checklist simples que evita a maioria dos retrabalhos.': 'A simple checklist that prevents most rework.',
  'Onde ele vai rodar? Que animações precisa? Quem aprova cada etapa? Responder isso antes evita retrabalho.':
    'Where will it run? Which animations does it need? Who approves each stage? Answering this up front avoids rework.',
  '[Exemplo] Depois de vários projetos, percebi que os problemas quase sempre vinham de perguntas que ninguém fez no começo.':
    '[Example] After many projects, I noticed the problems almost always came from questions nobody asked at the start.',
  '1. Onde ele vai rodar?': '1. Where will it run?',
  'Celular, computador, engine de jogo ou vídeo mudam tudo.': 'Phone, computer, game engine or video changes everything.',
  '2. Quais animações ele precisa?': '2. Which animations does it need?',
  'Isso define o rig e o peso final.': 'That defines the rig and the final file size.',
  '3. Quem aprova cada etapa?': '3. Who approves each stage?',
  'Saber isso evita surpresas na entrega.': 'Knowing this avoids surprises at delivery.',
  'Cinco minutos de perguntas economizam dias de trabalho.': 'Five minutes of questions save days of work.',

  /* ---------- validador FBX (aba 05), textos gerados pela página já vêm em PT/EN no próprio validador.html ---------- */
  'Validador FBX | Doug Phil': 'FBX Validator | Doug Phil', 'Validador FBX': 'FBX Validator',
  'Ferramenta Nº 05': 'Tool No. 05', 'Pipeline 3D · Mobile · Web · Games · Cinema': '3D pipeline · Mobile · Web · Games · Film',
  'Grátis · roda no navegador': 'Free · runs in your browser', 'Validador': 'Validator',
  'Arraste o modelo, receba o diagnóstico, e a aula do Prof. Vértice.': 'Drop the model, get the diagnosis, and a lesson from Prof. Vértice.',
  'Matéria de capa · Diagnóstico': 'Cover story · Diagnosis', 'Seu modelo está pronto para': 'Is your model ready to', 'publicar': 'publish',
  'Poly count, materiais, texturas, rig, blend shapes ARKit e visemas, conferidos em segundos, sem enviar o arquivo para nenhum servidor.':
    'Poly count, materials, textures, rig, ARKit blend shapes and visemes, checked in seconds, without uploading the file anywhere.',
  'Arraste aqui o .fbx, junto com as texturas ou a pasta inteira do projeto.': 'Drop the .fbx here, together with its textures or the whole project folder.',
  'Escolher arquivos': 'Choose files', 'Escolher pasta': 'Choose folder', 'Limpar': 'Clear', 'FBX analisado:': 'Analyzed FBX:',
  'Professor de pipeline 3D': '3D pipeline teacher', 'Outra dica': 'Another tip',
  'Ficha técnica': 'Tech specs', 'Malhas': 'Meshes', 'Materiais e texturas': 'Materials & textures', 'Rig e rosto': 'Rig & face',
  'Onde usar este arquivo': 'Where to use this file', 'A aula do Prof. Vértice': "Prof. Vértice's lesson", 'Requisitos': 'Requirements',
  'Seu modelo': 'Your model', 'Dados': 'Stats', 'Baixar .glb': 'Download .glb',
  'AO VIVO': 'LIVE', 'Arraste para girar · clique nele': 'Drag to rotate · click him', 'Acenar': 'Wave', 'Dica': 'Tip',
  'Girar': 'Spin', 'Centralizar': 'Recenter', 'Tela cheia': 'Fullscreen',
  'Tipo de asset': 'Asset type', 'Validar requisitos': 'Validate', 'Exportar relatório': 'Export report',
  'Limites por plataforma e convenções de nome': 'Per-platform limits and naming conventions',
  '© 2026 Doug Phil · Validador FBX, o arquivo é lido só no seu navegador.': '© 2026 Doug Phil · FBX Validator, the file is read only in your browser.',

  /* ---------- edição em PDF ---------- */
  'Salvar em PDF': 'Save as PDF', 'Voltar para Insights': 'Back to Insights',
  'Doug Phil · 3D em tempo real': 'Doug Phil · Real-time 3D', 'Dez 2026': 'Dec 2026',
  '⏱ Leitura completa: 2 min · Só os resumos: 30 s': '⏱ Full read: 2 min · Summaries only: 30 s',
  'Editorial': 'Editorial', 'Errar rápido, aprender mais rápido ainda': 'Fail fast, learn even faster',
  '[Exemplo] Esta revista nasce para registrar, de forma curta e honesta, os bastidores dos meus projetos 3D. Cada edição traz casos de sucesso e de fracasso, sempre com a lição que ficou. Leia só os resumos em negrito se estiver com pressa, eles contam a história inteira em poucos segundos.':
    "[Example] This magazine is here to record, briefly and honestly, the behind-the-scenes of my 3D projects. Each issue brings success and failure stories, always with the lesson learned. In a hurry? Read just the bold summaries, they tell the whole story in a few seconds.",
  'Doug Phil': 'Doug Phil',
  'Avatar de 55 MB leve na web': 'A 55 MB avatar, light on the web', 'Otimização que fez o modelo abrir rápido no celular.': 'Optimization that made the model open fast on phones.',
  'Duas semanas a mais no cronograma': 'Two extra weeks on the schedule', 'Testar cedo transforma imprevisto em folga.': 'Testing early turns surprises into slack.',
  'Outfit na metade do tempo': 'Outfits in half the time', 'Moldes reaproveitáveis aceleram a produção.': 'Reusable patterns speed up production.',
  '3 perguntas antes de começar': '3 questions before you start', 'A checklist que evita retrabalho.': 'The checklist that prevents rework.',
  'Insights Nº 01': 'Insights No. 01', 'dougphil · portfólio': 'dougphil · portfolio',
  'Os casos': 'The cases', 'do mês': 'of the month', 'Resumo em negrito = 10 segundos': 'Bold summary = 10 seconds',
  '01 · Sucesso': '01 · Success', '02 · Insight': '02 · Insight', '03 · Sucesso': '03 · Success', '04 · Insight': '04 · Insight',
  'O avatar era pesado demais para celular. Reduzindo texturas e malha, passou a abrir rápido sem perder qualidade visível.':
    'The avatar was too heavy for phones. By reducing textures and mesh, it started loading fast with no visible loss of quality.',
  '[Exemplo] Texturas em 4K, malha densa e animações sem uso travavam o site. Combinei texturas, simplifiquei áreas pouco vistas e mantive só as animações essenciais.':
    '[Example] 4K textures, a dense mesh and unused animations were freezing the site. I combined textures, simplified rarely seen areas and kept only the essential animations.',
  'Para a web, o melhor modelo é o que abre rápido.': 'On the web, the best model is the one that opens fast.',
  'Colocar o personagem em movimento logo no início revela ajustes cedo e pode poupar até duas semanas.': 'Putting the character in motion right at the start reveals fixes early and can save up to two weeks.',
  '[Exemplo] Os ajustes de movimento apareciam só na reta final. Trazer esse teste para os primeiros dias transformou correria em pequenas tarefas do dia a dia.':
    '[Example] Motion fixes only showed up at the very end. Moving that test to the first days turned a rush into small everyday tasks.',
  'O ajuste que custa uma hora no início custa uma semana no fim.': 'The fix that costs an hour at the start costs a week at the end.',
  'Moldes base reutilizáveis cortaram pela metade o tempo de cada roupa nova.': 'Reusable base patterns cut the time of each new garment in half.',
  '[Exemplo] Cada roupa começava do zero. Uma biblioteca de moldes que se adaptam a corpos diferentes trouxe velocidade e consistência.':
    '[Example] Every garment started from scratch. A library of patterns that adapt to different bodies brought speed and consistency.',
  '3 perguntas antes de começar qualquer personagem': '3 questions before starting any character',
  'Onde ele vai rodar? Que animações precisa? Quem aprova cada etapa?': 'Where will it run? Which animations does it need? Who approves each stage?',
  '[Exemplo] Quase todo retrabalho que vivi veio de uma dessas perguntas sem resposta no início do projeto.': '[Example] Almost all the rework I have faced came from one of these questions left unanswered at the start of a project.',
  'Cinco minutos de perguntas economizam dias.': 'Five minutes of questions save days.',
  'Quer ver os modelos em 3D?': 'Want to see the models in 3D?',
  'Gire e explore os personagens direto no navegador, na galeria do portfólio.': 'Rotate and explore the characters right in your browser, in the portfolio gallery.',
  'Acesse o portfólio →': 'Visit the portfolio →', 'Próxima edição: Janeiro 2027': 'Next issue: January 2027',

  /* ---- QA 3D (aba 06) ---- */
  'QA 3D | Doug Phil': '3D QA | Doug Phil', 'Aba 06 · Controle de qualidade': 'Tab 06 · Quality control',
  'Checklist do modelo na web: carregue o arquivo, confira cada item com o modelo girando ao lado e exporte o relatório.':
    'Web model checklist: load the file, check each item with the model spinning alongside, and export the report.',
  'Modelo em teste': 'Model under test', 'Carregar .glb ou .fbx': 'Load .glb or .fbx', 'Modelo do site': 'Site model',
  'Ficha do teste': 'Test sheet', 'Projeto': 'Project', 'Responsável': 'Owner', 'Data': 'Date', 'Plataforma': 'Platform',
  'Navegador': 'Browser', 'Web (desktop)': 'Web (desktop)', 'Mobile': 'Mobile',
  'Ex.: Avatar, site': 'E.g.: Avatar, website', 'Nome': 'Name',
  'Observações gerais': 'General notes', 'Anote o que precisa ser corrigido…': 'Write down what needs fixing…',
  'Refazer automáticos': 'Redo automatic checks', 'Limpar checklist': 'Clear checklist',
  'Verifique o arquivo ou abra o site por um servidor.': 'Check the file or open the site through a server.',
  '© 2026 Doug Phil · QA 3D': '© 2026 Doug Phil · 3D QA', 'QA': 'QA',
  'Teste técnico': 'Tech test',
  /* ---- Game (aba 08) ---- */
  'Game | Doug Phil': 'Game | Doug Phil', 'Game': 'Game', 'Aba 06 · QA · Protótipo jogável': 'Tab 06 · QA · Playable prototype', 'Checklist': 'Checklist',
  'Um game simples no navegador: personagem low poly em estilo cyber numa arena neon. Desvie dos drones e acerte o máximo que conseguir.':
    'A simple browser game: a cyber-style low poly character in a neon arena. Dodge the drones and hit as many as you can.',
  '© 2026 Doug Phil · Game': '© 2026 Doug Phil · Game',
  /* ---- Game de luta (QA › Luta) e seção Games da página inicial ---- */
  'Luta | Doug Phil': 'Fight | Doug Phil', 'Luta': 'Fight', 'Aba 06 · QA · Game de luta': 'Tab 06 · QA · Fighting game',
  'Luta 1 contra 1 entre dois lutadores low poly cyber. Barra de vida, barra de energia e um golpe especial quando a energia enche. Vence quem ganhar 2 rounds.':
    'A 1-on-1 fight between two cyber low poly fighters. Health bar, energy bar and a special move when energy is full. First to win 2 rounds takes it.',
  '© 2026 Doug Phil · Game de luta': '© 2026 Doug Phil · Fighting game',
  'Jogue no navegador': 'Play in your browser', 'Games': 'Games',
  'Protótipos jogáveis feitos com personagens low poly em estilo cyber. Abrem direto no navegador, sem instalar nada.':
    'Playable prototypes with cyber-style low poly characters. They run right in the browser, nothing to install.',
  'Game de luta · 1 contra 1': 'Fighting game · 1 on 1',
  'Barra de vida, barra de energia, golpe especial e efeitos em cada acerto. Vence quem ganhar 2 rounds.':
    'Health bar, energy bar, special move and effects on every hit. First to win 2 rounds takes it.',
  'Jogar agora →': 'Play now →', 'Arena · tiro': 'Arena · shooter',
  'Pule com espaço, mire com o mouse e derrube os drones.': 'Jump with space, aim with the mouse and take down the drones.',
  /* ---- Game de construção (QA › Vila) ---- */
  'Vila | Doug Phil': 'Village | Doug Phil', 'Vila': 'Village', 'Aba 06 · QA · Game de construção': 'Tab 06 · QA · Building game',
  'Comece com uma cabana, corte árvores para juntar madeira e vá erguendo casas, hortas, serraria e celeiro. Visual 2D pintado à mão, gerado direto no navegador.':
    'Start with a cabin, chop trees to gather wood and raise houses, farm plots, a sawmill and a barn. Hand-painted 2D look, generated right in the browser.',
  '© 2026 Doug Phil · Game de construção': '© 2026 Doug Phil · Building game',
  'Construção · estilo pintado à mão': 'Building · hand-painted style',
  'Comece com uma cabana, corte árvores, junte madeira e construa casas, hortas, serraria e celeiro.':
    'Start with a cabin, chop trees, gather wood and build houses, farm plots, a sawmill and a barn.',
  'Aproximar': 'Zoom in', 'Afastar': 'Zoom out', 'Recomeçar a vila': 'Restart the village',
  /* ---- Game de construção gótico (QA › Sombria) ---- */
  'Vila Sombria | Doug Phil': 'Gloom Village | Doug Phil', 'Sombria': 'Gloom', 'Vila Sombria': 'Gloom Village',
  'Aba 06 · QA · Game de construção gótico': 'Tab 06 · QA · Gothic building game',
  'A mesma vila, agora numa versão gótica e caprichosa: casas tortas com telhados listrados, árvores em espiral, abóboras e moradores pálidos de olhos grandes, sob a lua e a névoa.':
    'The same village, now in a gothic, whimsical take: crooked houses with striped roofs, spiral trees, pumpkins and pale big-eyed folk under the moon and the fog.',
  '© 2026 Doug Phil · Vila Sombria': '© 2026 Doug Phil · Gloom Village',
  /* ---- Cópia com moradores no design do Character A1 (QA › A1) ---- */
  'Vila Sombria A1 | Doug Phil': 'Gloom Village A1 | Doug Phil', 'Vila Sombria A1': 'Gloom Village A1',
  'Aba 06 · QA · Game de construção · teste de personagem': 'Tab 06 · QA · Building game · character test',
  'A mesma Vila Sombria, agora habitada pela espécie do Character A1 do Projeto em destaque 02: cabeça verde pontuda com crista para trás, gola ocre larga, túnica marrom, cinto e braçadeiras de metal.':
    'The same Gloom Village, now home to the species of Character A1 from Featured project 02: pointed green head with a swept-back crest, wide ochre collar, brown tunic, belt and metal bracers.',
  '© 2026 Doug Phil · Vila Sombria A1': '© 2026 Doug Phil · Gloom Village A1',
  'Construção · teste de personagem': 'Building · character test',
  /* ---- Game de exploração no Mercado do Deserto (QA › Mercado) ---- */
  'Mercado | Doug Phil': 'Market | Doug Phil', 'Mercado': 'Market', 'Mercado do Deserto': 'Desert Market', 'Mercado do': 'Desert',
  'Deserto': 'Market', 'Aba 06 · QA · Game de exploração': 'Tab 06 · QA · Exploration game',
  'Uma tempestade de areia danificou sua espaçonave. Ande pela feira do Mercado do Deserto, converse com os vendedores, siga o sinal do scanner e encontre o cristal de ignição para voltar a voar.':
    'A sandstorm damaged your spaceship. Walk through the Desert Market fair, talk to the vendors, follow the scanner signal and find the ignition crystal to fly again.',
  '© 2026 Doug Phil · Mercado do Deserto': '© 2026 Doug Phil · Desert Market',
  'Exploração · cenário do Mercado do Deserto': 'Exploration · Desert Market scene',
  'Ande pela feira, converse com os vendedores e siga o scanner até o cristal de ignição da sua espaçonave.':
    'Walk the fair, talk to the vendors and follow the scanner to your spaceship\'s ignition crystal.',
  'Andar para a esquerda': 'Walk left', 'Andar para a direita': 'Walk right', 'Falar / usar': 'Talk / use', 'Escanear': 'Scan', 'Recomeçar': 'Restart',
  'A Vila Sombria habitada pela espécie do Character A1: cabeça verde pontuda, gola ocre e braçadeiras de metal.':
    'The Gloom Village inhabited by the Character A1 species: pointed green head, ochre collar and metal bracers.',
  'Construção · gótico pintado à mão': 'Building · hand-painted gothic',
  'A versão noturna da vila: casas tortas, árvores em espiral, abóboras e moradores esquisitos sob a lua.':
    'The night version of the village: crooked houses, spiral trees, pumpkins and odd little folk under the moon.',
  /* ---- Pastas › 04 Orçamento de horas ---- */
  'Orçamento de horas': 'Hours budget', 'Valor da hora (R$)': 'Hourly rate (R$)', 'Horas estimadas': 'Estimated hours',
  'Previsão do orçamento': 'Estimated budget', 'E-mail': 'E-mail', 'Enviar orçamento': 'Send quote',
  'Ex.: 120': 'E.g.: 120', 'Ex.: 40': 'E.g.: 40', 'cliente@exemplo.com': 'client@example.com',
  'O botão abre o seu programa de e-mail com o orçamento já escrito, junto com o nome do projeto, o cliente e o briefing.':
    'The button opens your e-mail app with the quote already written, along with the project name, the client and the brief.',
  'Orçamento nº': 'Quote no.', 'Ordem de serviço': 'Service order', 'Nome do cliente': 'Client name', 'Nome ou empresa': 'Name or company',
  'Telefone': 'Phone', 'Briefing e conceito': 'Brief and concept', 'Gerar PDF e enviar orçamento': 'Build PDF and send quote',
  'Gera o PDF com número, ordem de serviço, dados do cliente, valores, briefing e imagens de conceito. O PDF é baixado, salvo na pasta do projeto (00_Orcamentos) e o seu e-mail abre com a mensagem pronta para o cliente; é só anexar o PDF.':
    'Builds the PDF with number, service order, client details, pricing, brief and concept images. The PDF is downloaded, saved to the project folder (00_Orcamentos) and your e-mail opens with the message ready for the client; just attach the PDF.',
  /* ---- Aba 08 · Conceito ---- */
  'Conceito | Doug Phil': 'Concept | Doug Phil', 'Conceito': 'Concept', 'ceito': 'cept', 'Aba 08 · Conceito do cliente': 'Tab 08 · Client concept',
  'Envie as imagens de referência do projeto. Cada imagem é salva na pasta de referências do projeto e já entra no orçamento, junto do briefing.':
    'Send the project reference images. Each image is saved to the project reference folder and goes straight into the quote, next to the brief.',
  'Pasta de referências': 'Reference folder', 'Imagens de conceito': 'Concept images', 'Arraste as imagens aqui': 'Drop the images here',
  'ou clique para escolher · JPG, PNG, WEBP': 'or click to choose · JPG, PNG, WEBP', 'No orçamento': 'In the quote',
  'Ir para o orçamento →': 'Go to the quote →', '© 2026 Doug Phil · Conceito do cliente': '© 2026 Doug Phil · Client concept',
  'Análise do conceito': 'Concept analysis', 'Personagens': 'Characters', 'Elementos / personagem': 'Items / character',
  'Objetos do cenário': 'Set objects', 'Lente (mm)': 'Lens (mm)', 'Criar cena blocada no Blender': 'Build blockout scene in Blender',
  'Pela análise do conceito': 'From the concept analysis', 'Usar horas sugeridas': 'Use suggested hours',
  /* ---- Pastas do projeto (aba 07) ---- */
  'Pastas do Projeto | Doug Phil': 'Project Folders | Doug Phil', 'Pastas': 'Folders',
  'Aba 07 · Início do projeto': 'Tab 07 · Project kickoff', 'do projeto': 'for the project',
  'Preencha o formulário e crie a estrutura de pastas do projeto de uma vez, já organizada por etapa e tipo de arquivo.':
    'Fill in the form and create the whole project folder structure at once, organized by stage and file type.',
  'Prévia da estrutura': 'Structure preview', 'Projeto': 'Project', 'Nome do projeto': 'Project name',
  'Nome da pasta': 'Folder name', 'Tipo de projeto': 'Project type', 'Tipo de arquivo': 'File type',
  'Personagem 3D': '3D Character', 'Prop / Asset': 'Prop / Asset', 'Cenário': 'Environment', 'Web / GLB': 'Web / GLB', 'Em branco': 'Blank',
  'Cliente': 'Client', 'Opcional': 'Optional', 'Briefing': 'Brief',
  'Ex.: Formulario Briefing': 'E.g.: Formulario Briefing', 'Igual ao nome do projeto': 'Same as the project name',
  'Objetivo, referências, prazo, entrega…': 'Goal, references, deadline, deliverables…',
  'Subpastas e softwares': 'Subfolders and software', 'Padrão:': 'Pattern:', 'Subpasta': 'Subfolder', 'Software': 'Software',
  '+ Adicionar subpasta': '+ Add subfolder',
  'Deixe o software vazio para criar só a subpasta. Repita a subpasta para ter mais de um software nela. Os tipos de arquivo vão para o LEIAME.':
    'Leave software empty to create just the subfolder. Repeat a subfolder to put more than one software in it. File types go into the README.',
  'Arquivos extras': 'Extra files', 'LEIAME.md na pasta do projeto': 'LEIAME.md (README) in the project folder',
  'Briefing, fluxo e tabela de pastas com os tipos de arquivo.': 'Brief and a folder table with file types.',
  'Um LEIA.txt dentro de cada pasta': 'A LEIA.txt (read me) inside each folder', 'Lembra quais tipos de arquivo vão ali.': 'Reminds which file types go there.',
  'Criar pastas': 'Create folders', 'Baixar .zip': 'Download .zip', 'Baixar script .ps1': 'Download .ps1 script',
  '© 2026 Doug Phil · Pastas do projeto': '© 2026 Doug Phil · Project folders',
};

/* Textos do Ateliê 3D · Outfit */
Object.assign(EN, {
  'Apresentação':'Presentation', 'Editorial 3D · argila':'3D editorial · clay', 'Editar ficha':'Edit sheet',
  'Ficha de coleção · detalhes':'Collection sheet · details', 'Zíper azul · fundo claro':'Blue zipper · light background',
  'Renda & tricô · fundo neutro':'Lace & knit · neutral background', 'Cartaz rosa · tipografia':'Pink poster · typography',
  'Streetwear · cartaz tipográfico':'Streetwear · typographic poster', 'Estúdio · fundo transparente':'Studio · transparent background',
  'Fundo da ficha':'Sheet background', 'Editorial azul':'Blue editorial', 'Editorial cinza':'Gray editorial', 'Holográfico':'Holographic', 'Clássico':'Classic',
  'Brilho holográfico':'Holographic brightness', 'Modelos de apresentação':'Presentation models', 'Ficha de coleção':'Collection sheet',
  'Hoodie azul com zíper':'Blue zip hoodie', 'Vestido de renda com saia marrom':'Lace dress with brown skirt',
  'Hoodie de cartaz rosa':'Pink poster hoodie', 'Hoodie vermelho streetwear':'Red streetwear hoodie',
  'Zíper azul':'Blue zipper', 'Produto · fundo claro':'Product · light background', 'Renda & tricô':'Lace & knit',
  'Coleção · fundo neutro':'Collection · neutral background', 'Cartaz rosa':'Pink poster',
  'Editorial · tipografia':'Editorial · typography', 'Cartaz · vermelho e preto':'Poster · red and black',
  'ATELIÊ 3D':'3D ATELIER', 'ROUPAS 3D · MARVELOUS':'3D CLOTHING · MARVELOUS',
  'Peça':'Garment', 'Mockups 2D':'2D mockups', 'Vestido de renda':'Lace dress', 'Hoodie com zíper':'Zip hoodie',
  'Hoodie clássico':'Classic hoodie', 'Clothes 3D · roupa atual do Marvelous':'Clothes 3D · current Marvelous garment',
  'Camada 3D opcional':'Optional 3D layer', 'Abrir outro GLB':'Open another GLB', 'Usar roupa do Marvelous':'Use Marvelous garment',
  'Mostrar vestido original atrás':'Show original dress behind', 'Abrir GLB local':'Open local GLB',
  'Conectar pasta do Marvelous':'Connect Marvelous folder', 'Rotação automática':'Auto-rotation',
  'Selecione um GLB ou conecte uma pasta. Os arquivos ficam neste dispositivo.':'Select a GLB or connect a folder. Files stay on this device.',
  'Inspiração':'Inspiration', 'Zoom da inspiração':'Inspiration zoom', 'Paleta':'Palette', 'Sem cor':'No tint',
  'Tecidos':'Fabrics', 'Tecidos · visualização 3D':'Fabrics · 3D view', 'Visualização 3D':'3D view',
  'Material original':'Original material', 'Material':'Material', 'Pontos':'Points',
  'Escolher xadrez ou listras':'Choose checks or stripes', 'Zerar configurações':'Reset settings',
  'Peça da coleção':'Collection garment', 'Modelo 3D local':'Local 3D model',
  'Roupa 3D. Arraste para girar e use a roda para aproximar.':'3D garment. Drag to rotate and use the wheel to zoom.',
  'Detalhes':'Details', 'Modo de exibição':'Display mode', 'Velocidade':'Speed', 'Escala':'Scale',
  'Horizontal':'Horizontal', 'Vertical':'Vertical', 'Enquadrar no vestido':'Fit to dress',
  'Gola e acabamento':'Collar and finish', 'Cintura e textura':'Waist and texture', 'Detalhe do tecido':'Fabric detail',
  'Vista geral':'Overview', 'Cintura e costuras':'Waist and seams', 'Detalhe da calça':'Trouser detail',
  'Capuz e zíper':'Hood and zipper', 'Tecido e costura':'Fabric and stitching', 'Punhos e acabamento':'Cuffs and finish',
  'Capuz e cordões':'Hood and drawstrings', 'Estampa e tecido':'Print and fabric', 'Bolso e acabamento':'Pocket and finish',
  'Detalhe superior':'Upper detail', 'Detalhe central':'Middle detail', 'Detalhe inferior':'Lower detail',
  'Título':'Title', 'Chamada':'Heading', 'Texto inferior':'Footer text', 'Texto grande de fundo':'Large background text',
  'Chamada superior':'Top heading', 'Chamada inferior':'Bottom heading', 'Mostrar logo ou estampa':'Show logo or print',
  'Logo ou estampa':'Logo or print', 'Remover fundo branco do logo':'Remove white logo background', 'Aplicação':'Application',
  'Logo único':'Single logo', 'Trama repetida':'Repeating pattern', 'Cor do logo Doug Phil':'Doug Phil logo color',
  'Automática':'Automatic', 'Escuro':'Dark', 'Claro':'Light', 'Cor da blusa':'Garment color', 'Cor original':'Original color',
  'Cor única':'Single color', 'Degradê de duas cores':'Two-color gradient', 'Duas cores por partes':'Two colors by panel',
  'Cor principal':'Primary color', 'Cor secundária':'Secondary color', 'Textura do tecido':'Fabric texture',
  'Malha de algodão':'Cotton jersey', 'Tecido elástico':'Stretch fabric', 'Couro':'Leather', 'Trocar textura':'Change texture',
  'Intensidade da textura':'Texture strength', 'Escala da textura':'Texture scale', 'Mapas de tecido':'Fabric maps',
  'Escolher padrão':'Choose pattern', 'Sem padrão aplicado':'No pattern applied', 'Escala do padrão':'Pattern scale',
  'Intensidade do padrão':'Pattern strength', 'Remover padrão':'Remove pattern', 'Tamanho':'Size', 'Rotação':'Rotation',
  'Posição horizontal':'Horizontal position', 'Posição vertical':'Vertical position', 'Opacidade':'Opacity',
  'Baixar PNG':'Download PNG', 'Arraste a estampa na prévia para mover. Seus arquivos ficam neste navegador.':
    'Drag the print in the preview to move it. Your files stay in this browser.',
  'Biblioteca de tecidos':'Fabric library', 'Apresentação':'Presentation', 'Peça e cor':'Garment and color',
  'Tecidos e padrões':'Fabrics and patterns', 'Logo e estampa':'Logo and print', 'Exportação':'Export',
  'ESTILO EM CADA PASSO':'STYLE YOUR JOURNEY', 'NOVIDADE':'NEW ARRIVAL',
  'INSPIRAÇÃO':'INSPIRATION', 'PALETA':'PALETTE', 'TECIDOS':'FABRICS', 'DETALHES':'DETAILS',
  'RENDA & TRICÔ':'LACE & KNIT', 'ATELIÊ 3D · OUTFIT':'3D ATELIER · OUTFIT',
  'Malha':'Jersey', 'Jeans':'Denim', 'Fleece':'Fleece', 'Original':'Original',
  'Carregando visualização…':'Loading view…', 'Abrindo roupa do Marvelous…':'Opening Marvelous garment…',
  'Escolha um arquivo GLB.':'Choose a GLB file.', 'Não foi possível abrir o arquivo.':"Couldn’t open the file.",
  'Arraste para girar. Use a roda para aproximar.':'Drag to rotate. Use the wheel to zoom.',
  'Não foi possível exibir este GLB.':"Couldn’t display this GLB.",
  'Todas as configurações foram zeradas.':'All settings have been reset.',
  'Aguarde a camada 3D carregar.':'Please wait for the 3D layer to load.',
  'Aguarde a base carregar.':'Please wait for the base to load.',
  'Não foi possível capturar a camada 3D.':"Couldn’t capture the 3D layer.",
  'Não foi possível carregar o modelo.':"Couldn’t load the model.", 'Estampa carregada.':'Print loaded.',
  'Não foi possível ler a imagem.':"Couldn’t read the image.", 'Falha ao exportar.':'Export failed.',
  'Xadrez clássico':'Classic check', 'Tartã diagonal':'Diagonal tartan', 'Listra areia':'Sand stripe',
  'Tartã escuro':'Dark tartan', 'Xadrez campo':'Country check', 'Listra fina':'Fine stripe',
  'Tartã contrastado':'Contrast tartan', 'Tartã sálvia':'Sage tartan', 'Xadrez oliva':'Olive check',
  'Listra militar':'Military stripe', 'Tartã fechado':'Dense tartan', 'Quadriculado café':'Coffee check',
  'Xadrez bege':'Beige check', 'Losango claro':'Light diamond', 'Listra chocolate':'Chocolate stripe',
  'Prévia do hoodie com estampa':'Hoodie print preview', 'Prévia da apresentação de moda':'Fashion presentation preview',
  'Escolher xadrez ou listras':'Choose checks or stripes'
});

/* textos montados com números e datas */
/* textos extras de site.js e das páginas novas (window.EN_EXTRA) */
Object.assign(EN, window.EN_EXTRA || {});

const REGRAS = [
  [/\bmin de leitura\b/g, 'min read'], [/^(\d+) matéria$/, '$1 story'], [/^(\d+) matérias$/, '$1 stories'],
  [/^Nº (\d+)$/, 'No. $1'], [/\bDez\b/g, 'Dec'], [/\bOut\b/g, 'Oct'], [/\bJan\b/g, 'Jan'], [/\bNov\b/g, 'Nov'],
];

const ATRIBUTOS = ['placeholder', 'title', 'aria-label', 'label'];
const ORIGINAL = new WeakMap();      // texto original de cada nó traduzido
const ATTR_ORIG = new WeakMap();
let lang = 'pt';

function traduzir(txt){
  if (EN[txt] !== undefined) return EN[txt];
  const t = txt.trim(); if (!t) return null;
  if (EN[t] !== undefined) return txt.replace(t, EN[t]);
  let r = t; for (const [re, sub] of REGRAS) r = r.replace(re, sub);
  return r !== t ? txt.replace(t, r) : null;
}

function percorrer(raiz){
  if (raiz.nodeType === 3) return trocarTexto(raiz);
  if (raiz.nodeType !== 1 || raiz.closest?.('script,style,.idioma')) return;
  const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, {
    acceptNode: n => n.parentElement && !n.parentElement.closest('script,style,.idioma') ? 1 : 2 });
  const nos = []; while (w.nextNode()) nos.push(w.currentNode);
  nos.forEach(trocarTexto);
  [raiz, ...raiz.querySelectorAll('[placeholder],[title],[aria-label]')].forEach(trocarAttr);
}
function trocarTexto(n){
  if (lang === 'en') {
    if (ORIGINAL.has(n)) return;
    const t = traduzir(n.data); if (t === null) return;
    ORIGINAL.set(n, n.data); n.data = t;
  } else if (ORIGINAL.has(n)) { n.data = ORIGINAL.get(n); ORIGINAL.delete(n); }
}
function trocarAttr(el){
  if (!el.getAttribute) return;
  let o = ATTR_ORIG.get(el);
  for (const a of ATRIBUTOS) {
    if (!el.hasAttribute(a)) continue;
    if (lang === 'en') {
      if (o && o[a] !== undefined) continue;
      const t = traduzir(el.getAttribute(a)); if (t === null) continue;
      if (!o) ATTR_ORIG.set(el, o = {});
      o[a] = el.getAttribute(a); el.setAttribute(a, t);
    } else if (o && o[a] !== undefined) { el.setAttribute(a, o[a]); delete o[a]; }
  }
}

const tituloPT = document.title;
function aplicar(novo){
  lang = novo;
  try { localStorage.setItem('idioma', lang); } catch (e) {}
  document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
  document.title = lang === 'en' ? (EN[tituloPT] || tituloPT) : tituloPT;
  percorrer(document.body);
  document.querySelectorAll('.idioma button').forEach(b => {
    const on = b.dataset.lang === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
  });
  // avisa as páginas (ex.: a loja converte os preços para dólar)
  document.dispatchEvent(new CustomEvent('idioma', { detail: lang }));
}

/* conteúdo que as páginas criam depois (galeria, matérias...) também é traduzido */
new MutationObserver(ms => { if (lang !== 'en') return;
  ms.forEach(m => m.addedNodes.forEach(percorrer)); })
  .observe(document.body, { childList: true, subtree: true });

/* ---------- seletor PT | EN no menu ---------- */
const css = document.createElement('style');
css.textContent = `
  .idioma{display:inline-flex;align-items:center;gap:2px;padding:3px;border:1px solid rgba(var(--a2),.28);border-radius:30px;background:rgba(var(--bg-rgb),.55);flex:none}
  .idioma button{background:none;border:0;color:var(--muted-soft,#A79F8C);font:700 11px Inter,system-ui,sans-serif;letter-spacing:.12em;padding:6px 10px;border-radius:30px;cursor:pointer;transition:.2s}
  .idioma button:hover{color:var(--text-soft,#F5EFE2)}
  .idioma button.on{background:var(--yolk);color:var(--on-acc)}
  .idioma-grupo{display:flex;align-items:center;gap:18px}
  @media (max-width:600px){
    nav .logo{white-space:nowrap}
    .idioma-grupo{gap:8px}
    .idioma button{padding:5px 7px;font-size:10px;letter-spacing:.08em}
    .idioma-grupo .btn{padding:10px 12px;font-size:11px;white-space:nowrap}
    .idioma-grupo .back{font-size:12px;white-space:nowrap}
  }
`;
document.head.appendChild(css);

const sel = document.createElement('div');
sel.className = 'idioma'; sel.setAttribute('role', 'group'); sel.setAttribute('aria-label', 'Idioma / Language');
sel.innerHTML = '<button type="button" data-lang="pt" title="Português">PT</button><button type="button" data-lang="en" title="English">EN</button>';
sel.addEventListener('click', e => { const b = e.target.closest('button'); if (b && b.dataset.lang !== lang) aplicar(b.dataset.lang); });

const nav = document.querySelector('nav');
const cta = nav && nav.querySelector('.idioma-lugar');              // página inicial: lugar reservado no menu
const back = document.querySelector('nav .back, .bar a');           // outras páginas: ao lado de "Voltar"
if (cta) {
  const g = document.createElement('div'); g.className = 'idioma-grupo';
  cta.replaceWith(g); g.append(sel, cta);
} else if (back && back.closest('nav')) {
  const g = document.createElement('div'); g.className = 'idioma-grupo';
  back.replaceWith(g); g.append(back, sel);
} else if (back) { back.after(sel); }
else document.body.prepend(sel);

/* idioma inicial: escolha salva > ?lang= > idioma do navegador */
let inicial = new URLSearchParams(location.search).get('lang');
try { inicial = inicial || localStorage.getItem('idioma'); } catch (e) {}
if (!inicial) inicial = /^pt/i.test(navigator.language || 'pt') ? 'pt' : 'en';
aplicar(inicial === 'en' ? 'en' : 'pt');

window.IDIOMA = () => lang;
window.TRADUZIR_SITE = txt => lang === 'en' ? (traduzir(txt) ?? txt) : txt;
})();
