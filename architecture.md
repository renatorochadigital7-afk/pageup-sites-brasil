# Arquitetura & Direção de Design — PageUp Sites

## Arquitetura
- Projeto Web gerenciado com starter React 19 + TypeScript + Vite, modo estático e sem servidor ou base de dados; todo o conteúdo é institucional e as chamadas de contato abrem o WhatsApp.
- Página principal com locale determinístico pela rota: `/` em PT-BR e `/pt` em PT-PT. Links de navegação preservam o locale atual; seletor de região alterna entre rotas e usa links HTML estáveis.
- Conteúdo regional em dados TypeScript separados da composição visual para impedir divergência de textos, moeda, recursos e URLs.
- Portfólio mantido como lista única de projetos/URLs, com metadados regionais leves onde as descrições mudam.
- Componentes com fronteiras claras: `SiteHeader`, `Hero`, `ProjectShowcase`, `Services`, `Plans`, `Process`, `ContactFooter`; um só conjunto de dados regional alimenta cards e mensagens de WhatsApp.
- Estilos com CSS existente, sem novas dependências. Imagens de marca em `client/public/images`; fonte variável por Google Fonts com fallback de sistema.
- Sem APIs, autenticação, formulários persistentes, dados pessoais, tracking novo ou integrações externas.

## Design
- **Design Movement:** editorial contemporâneo de estúdio digital, misturando fotografia arquitetónica de campanha, tipografia de revista e interfaces digitais polidas.
- **Core Principles:** (1) clareza luminosa antes de efeitos; (2) ritmo editorial e muito respiro; (3) prova concreta pelo portfólio real; (4) CTAs diretos sem alegações de performance.
- **Color Philosophy:** marfim quente e areia como palco acolhedor, tinta escura suave para legibilidade, azul cobalto como assinatura de energia tecnológica e coral mínimo como acento humano. O fundo é sempre claro; cartões escuros grandes e tema dark ficam fora.
- **Layout Paradigm:** composição assimétrica de revista, hero em duas áreas com texto à esquerda e imagem ampla à direita, secções alternando alinhamentos e faixas de conteúdo de largura controlada; evitar uma sequência monótona de cartões centralizados.
- **Signature Elements:** (1) wordmark PageUp com seta ascendente compacta; (2) linhas finas e numeração editorial para seções/projetos; (3) cápsulas azul-cobalto e pequenos detalhes de brilho/vidro em torno da fotografia, com moderação.
- **Interaction Philosophy:** navegação evidente, links com affordance, alternância regional imediata, hover suave nos projetos e foco de teclado visível. Nada deve competir com leitura ou CTA.
- **Animation:** entrada suave de conteúdo conforme scroll, movimento curto de 180–320 ms, transições de elevação/posição discretas; respeitar `prefers-reduced-motion`, sem parallax obrigatório, vídeo ou efeitos de cursor.
- **Typography System:** DM Sans para interface/corpo e DM Serif Display como contraste editorial em palavras escolhidas nos títulos; títulos grandes, compactos e responsivos, corpo de leitura confortável, rótulos em caixa alta apenas em escala pequena.
- **Brand Essence:** criação de presença digital clara e profissional para pequenas empresas e marcas, através de websites próprios, rápidos e acessíveis. Personalidade: segura, contemporânea, próxima.
- **Brand Voice:** direta, confiante e concreta, sem promessas vagas. Exemplos: “A sua marca merece um site à altura.” / “Do primeiro rascunho ao seu negócio online.”
- **Wordmark & Logo:** tratamento tipográfico original para “PageUp” em DM Sans de peso alto com espaçamento ótico, combinado com um símbolo próprio de seta ascendente desenhada em traço geométrico; não depender de texto rasterizado.
- **Signature Brand Color:** azul cobalto `#315BE8`, usado com parcimónia para CTA principal, pequenos acentos e destaques interativos.

## Responsividade e acessibilidade
- Cabeçalho compacto no telemóvel; menus e âncoras continuam utilizáveis por toque e teclado.
- Grades do portfólio e planos mudam de múltiplas colunas para uma coluna sem overflow.
- Texto alternativo para imagens, landmarks semânticos, contraste AA aproximado, estados `:focus-visible`, links descritivos e modo de movimento reduzido.

## Build e validação
- Usar o comando estático já configurado (`pnpm dev:static`, porta 3000), executar diagnósticos TypeScript e build estático.
- Expor `/manus-routes.json` com as rotas `/` e `/pt` antes da primeira inicialização do dev server e validar JSON por HTTP.
- Preview é apenas rascunho. Publicação e alteração dos domínios atuais estão fora do escopo confirmado.
