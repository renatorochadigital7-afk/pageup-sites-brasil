# Arquitetura & Direção de Design — PageUp Sites

## Arquitetura
- Projeto Web gerenciado com React 19 + TypeScript + Vite, modo estático e sem servidor ou base de dados; conteúdo institucional e chamadas de contacto abrem o WhatsApp.
- Página principal com locale determinístico pela rota: `/` em PT-BR e `/pt` em PT-PT. A navegação preserva o locale e o seletor regional alterna entre rotas estáveis.
- Conteúdo regional em dados TypeScript separados da composição visual para evitar divergência de textos, moeda, recursos e URLs.
- Portfólio como lista única de 12 projetos/URLs, com metadados regionais; `imageKind` distingue capturas de websites de fotografias de projeto. `getPortfolio(locale)` destaca primeiro uma captura web apropriada à região.
- Fronteiras de componentes mantidas: `SiteHeader`, `Hero`, `Portfolio`, `Plans`, `Process`, `SiteFooter`; dados regionais alimentam cartões e mensagens de WhatsApp.
- CSS existente, sem novas dependências. Assets de portfolio são locais em `client/public/portfolio`; logo em `client/public/images`. Não depender de imagens assíncronas remotas no hero ou no processo.
- Sem APIs, autenticação, formulários persistentes, dados pessoais, tracking novo ou integrações externas.

## Design
- **Design Movement:** editorial contemporâneo de estúdio digital — tipografia de revista, interfaces digitais polidas e uma composição luminosa que trata websites reais como peças de campanha.
- **Core Principles:** (1) clareza luminosa antes dos efeitos; (2) prova concreta por projetos reais; (3) ritmo editorial e respiro; (4) CTAs diretos sem alegações de performance.
- **Color Philosophy:** marfim quente e branco como palco acolhedor, tinta suave para legibilidade e azul-cobalto como assinatura tecnológica. O fundo permanece claro; grandes superfícies escuras e tema dark ficam fora.
- **Layout Paradigm:** hero assimétrico com texto à esquerda e uma grande janela de navegador em perspectiva à direita; secções alternam escala e alinhamento, com portfólio de duas colunas para tornar cada screenshot suficientemente grande.
- **Signature Elements:** (1) wordmark PageUp com seta ascendente compacta; (2) moldura de navegador com domínio real e numeração editorial; (3) halo azul muito suave e cartões de detalhe flutuantes, usados com moderação.
- **Interaction Philosophy:** links e domínios legíveis, interação imediata, alternância regional simples, hover discreto e foco de teclado evidente. O screenshot principal abre o website original numa nova aba.
- **Animation:** abertura curta do browser mockup (perspetiva e escala suaves, sem movimento brusco), revelações de conteúdo em 180–320 ms, hover discreto; honrar `prefers-reduced-motion`, sem parallax obrigatório, vídeo ou cursor especial.
- **Typography System:** DM Sans para interface/corpo e DM Serif Display para acentos editoriais; títulos grandes, compactos e responsivos, corpo confortável e rótulos em caixa alta apenas em escala pequena.
- **Brand Essence:** criação de presença digital clara e profissional para pequenas empresas e marcas, através de websites próprios, rápidos e acessíveis. Personalidade: segura, contemporânea, próxima.
- **Brand Voice:** direta, confiante e concreta, sem promessas vagas. Exemplos: “Sua marca merece ser lembrada.” / “A sua marca merece ser lembrada.”
- **Wordmark & Logo:** tratamento tipográfico de “PageUp” em DM Sans de peso alto com espaçamento ótico, combinado com símbolo de seta ascendente geométrica; não depender de texto rasterizado.
- **Signature Brand Color:** azul-cobalto `#315BE8`, usado com parcimónia para CTA, detalhes interativos e brilho ambiental.

## Composição principal
- **Hero:** janela de navegador em CSS exibindo uma captura local real da PageUp; Agency Ads na rota Brasil e Smile More Clinic na rota Portugal. A barra mostra o domínio real do projeto e a legenda identifica nome/categoria. O botão visual navega para o website do cliente.
- **Portfólio:** duas colunas em desktop, uma em mobile; cada website usa uma captura real local em enquadramento horizontal próximo de 16:10, com barra de navegador e URL. Fotografias de AME e Hard Metal mantêm apresentação fotográfica sem falsa moldura de screenshot. Preservar os 12 links.
- **Processo:** substituir a fotografia remota não fiável por um painel gráfico CSS/HTML leve, sem afirmações novas, com hierarquia coerente com as três etapas existentes.
- **Entrada:** manter o preço mínimo regional visível perto do CTA do hero, usando o primeiro plano existente (R$ 400 / € 200); todo texto, preço e moeda continuam ligados aos dados de locale.

## Responsividade e acessibilidade
- Cabeçalho compacto no telemóvel; menu e âncoras utilizáveis por toque e teclado.
- Janelas e grids adaptam-se sem overflow; preservar proporções das capturas e limitar rotações 3D em mobile.
- Texto alternativo distingue screenshots de websites e fotografias; landmarks semânticos, contraste AA aproximado, estados `:focus-visible` e modo de movimento reduzido.

## Build e validação
- Usar os comandos estáticos existentes (`pnpm dev:static`, porta 3000), diagnósticos TypeScript e `pnpm build:static`.
- Manter `/manus-routes.json` com `/` e `/pt`; validar HTTP e JSON.
- Preview é apenas rascunho. Publicação e alteração dos domínios atuais estão fora do escopo.
