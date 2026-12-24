# Arquitetura & Direção de Design — PageUp Sites Brasil

## Arquitetura
- Projeto Web estático gerenciado, React 19 + TypeScript + Vite, sem servidor ou base de dados; contato por links de WhatsApp.
- Este projeto serve somente `/`, em PT-BR. `/pt` e qualquer alternância Brasil/Portugal não fazem parte dele; Portugal possui projeto/Preview separado.
- Conteúdo brasileiro isolado em `client/src/content/pageup.ts`, com tipos sem locale. A lista canónica tem 12 projetos, URLs reais, categorias e imagens locais; `getPortfolio()` mantém Lead Odonto primeiro no portfólio, enquanto a hero resolve Ponte São João separadamente.
- Componentes de página mantidos: `SiteHeader`, `Hero`, `Portfolio`, `Plans`, `Process` e `SiteFooter`; todos recebem a cópia brasileira. `FloatingWhatsApp` é renderizado no shell de `App` para cobrir todas as rotas públicas Brasil.
- Capturas e fotografias ficam em `client/public/portfolio`. `imageKind` distingue websites de fotografias. Reutilizar a marca PageUp existente em `client/public/brand`; não criar dependência de serviço externo ou nova biblioteca.
- Sem APIs, autenticação, formulários persistentes, dados pessoais ou integrações novas.

## Direções consideradas
- **Neo-brutalismo editorial de estúdio digital (escolhida, 0,08):** composição luminosa de grande escala, tipografia contundente, planos cromáticos elétricos e prova real em primeiro plano.
- **Minimalismo neo-industrial (0,06):** estrutura técnica precisa, superfícies claras e acentos metálicos discretos.
- **Cinema de alto contraste (0,04):** imagens em camadas, títulos de campanha e enquadramentos dramáticos.

## Design escolhido
- **Design Movement:** neo-brutalismo editorial para um estúdio digital — contundente, luminoso, polido e autoral, sem cair no dark mode nem parecer template corporativo.
- **Core Principles:** (1) impacto imediato sem esconder a oferta; (2) projeto real como prova principal; (3) escala, ritmo e contraste em vez de ornamento genérico; (4) conteúdo fiel, acessível e direto.
- **Color Philosophy:** base marfim quase branca e superfícies claras mantêm a página aberta e legível; tinta carvão dá contorno; azul-ultramarino elétrico da PageUp assume os focos interativos; um acento cítrico quente introduz energia. Gradientes luminosos e sombras cromáticas dão profundidade, sem grandes superfícies escuras.
- **Layout Paradigm:** hero assimétrica e quase full-bleed, com copy e browser monumental em tensão visual; número/etiqueta editoriais e formas de cor cruzam a composição. Seções posteriores alternam largura e alinhamento; portfólio apresenta cartões amplos, com variação de escala controlada e sem sacrificar legibilidade.
- **Signature Elements:** (1) moldura-browser ampliada com a captura real da Clínica Ponte São João e domínio reconhecível; (2) numeração de portfólio em tipografia editorial grande; (3) cortes/fitas geométricas ultramarinas e cítricas em planos luminosos.
- **Interaction Philosophy:** navegação imediatamente compreensível; domínios externos visíveis, CTAs claros, microinterações táteis e foco de teclado forte. A captura hero inteira abre o site original numa nova aba.
- **Animation:** abertura única de browser com pequeno deslocamento, escala e profundidade; entradas por scroll leves e hovers curtos em cartões e CTAs. Sem vídeo, parallax obrigatório, cursor customizado ou movimento contínuo; honrar `prefers-reduced-motion`.
- **Typography System:** Space Grotesk para títulos e grandes marcadores editoriais; DM Sans para textos, navegação e interface. Títulos de peso 600–700, tracking negativo e linhas compactas; corpo confortável (16px desktop e 15px mobile), corpo auxiliar/etiquetas/metadados nunca abaixo de 11–12px, botões de 14px ou mais.
- **Brand Essence:** websites claros e personalizados para negócios que precisam apresentar melhor sua marca e seus serviços. Personalidade: ousada, profissional, próxima.
- **Brand Voice:** direta, segura e concreta, sem promessas vagas. Exemplos: “Uma primeira impressão que fica.” / “Veja o que podemos criar para sua marca.”
- **Wordmark & Logo:** preservar a marca e o símbolo PageUp Sites já fornecidos; tipografia de apoio não altera nem recria o logotipo.
- **Signature Brand Color:** ultramarino PageUp `#315BE8`, agora mais presente e combinado a acentos cítricos; a superfície geral permanece clara.

## Composição principal
- **Hero:** copy curta e expressiva, preço de entrada correto de R$ 400, CTAs de projetos e WhatsApp e a captura local real da Clínica Ponte São João (`ponte-sao-joao-20261116.webp`) numa janela de navegador maior, visualmente dominante e ligada a `https://www.pontesaojoao.com.br/`. Identificar claramente a clínica como odontológica; não inventar depoimentos ou resultados.
- **Portfólio:** todos os 12 projetos e links, em cartões visuais grandes com captura em proporção horizontal. AME e Hard Metal mantêm tratamento fotográfico distinto, sem chrome de navegador.
- **Planos:** três opções brasileiras e preços exatos de R$ 400, R$ 600 e R$ 1.200; condições e CTAs preservam o conteúdo existente.
- **Processo:** manter as três etapas e o diagrama CSS/HTML local, sem imagem remota.
- **Contato:** manter WhatsApp +55 77 98818-0629 e as mensagens existentes/preenchidas, sem formulário. Acrescentar botão flutuante fixo, visível e acessível, com mensagem PT-BR já usada no contato, incluindo margem segura em mobile e respiro no rodapé para não cobrir conteúdo.

## Responsividade e acessibilidade
- Cabeçalho compacto e utilizável por toque/teclado; sem seletor regional.
- Browser, cartões e planos adaptam-se a telas pequenas sem overflow; reduzir perspectiva e escala no mobile. A tipografia cresce nos metadados, corpo auxiliar e controles; os textos podem quebrar/refluir em vez de transbordar.
- Alternativas distinguem capturas de websites de fotografias; landmarks semânticos, contraste AA aproximado, estados `:focus-visible` e movimento reduzido.

## Build e validação
- Preservar comandos estáticos existentes (`pnpm dev:static`, porta 3000), diagnósticos TypeScript e `pnpm build:static`.
- `client/public/manus-routes.json` lista apenas `/`; validar resposta HTTP e JSON sem fallback SPA.
- Verificar os 12 links/imagens (Lead Odonto continua no portfólio), viewport desktop e telemóvel, mensagem/telefone do WhatsApp, ausência de overflow horizontal e posição não obstrutiva do botão.
- Preview é rascunho isolado; nenhuma publicação ou alteração de domínio de produção está no escopo.
