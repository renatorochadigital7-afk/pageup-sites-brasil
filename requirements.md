# Requisitos — PageUp Sites Redesign

## Objetivo
Criar uma versão demonstrativa, editável e responsiva do site PageUp Sites que comunique valor logo no primeiro olhar: aparência clara, moderna, cinematográfica e profissional, com websites reais criados pela própria PageUp como prova central. Este projeto é um rascunho isolado; não alterar nem publicar nos domínios existentes.

## Público e idioma
- Empresas e profissionais que procuram uma presença digital profissional.
- Suportar português do Brasil (PT-BR) e português de Portugal (PT-PT), com alternância explícita de região e vocabulário/moeda correspondente.
- A rota `/` apresenta a edição Brasil; `/pt` apresenta a edição Portugal.
- A composição, os rótulos, os CTAs, os preços e a acessibilidade devem funcionar nas duas regiões.

## Conteúdo e fidelidade
- Preservar serviços, planos e condições do site atual; não inventar funcionalidades, garantias, resultados, números, avaliações ou depoimentos.
- Brasil: Landing Page — R$ 400; OnePage até 6 seções — R$ 600; Site Institucional até 6 páginas — R$ 1.200.
- Portugal: Landing page — € 200; OnePage até 6 secções — € 300; Website institucional até 6 páginas — € 500.
- Preservar os 12 projetos reais e os respetivos domínios: AME Ar-Condicionado, Ponte São João, Smile More Clinic, Vita Sorriso Implantes, Lead Odonto, Moov Vídeo, M Films, Agency Ads, Marckenna Paraguay, Workfreela, Agência Digital Rocha e Hard Metal.
- O hero deve abrir com a captura local de um website real criado pela PageUp, apresentada numa moldura clara de navegador e ligada ao site original. Usar um projeto adequado a cada região: Agency Ads no Brasil e Smile More Clinic em Portugal.
- O portfólio deve tornar as páginas reconhecíveis e visualmente legíveis: cartões maiores, capturas de websites em molduras coerentes e proporção horizontal consistente; cada projeto mantém nome, categoria, número e ligação externa.
- AME e Hard Metal usam fotografias de projeto, não capturas completas de website; identificá-las semanticamente como imagens de projeto e não as enquadrar como se fossem screenshots de páginas.
- Remover a dependência de imagens hero/processo servidas por URLs remotas assíncronas que não renderizaram no Preview. Reutilizar assets locais validados e um gráfico de processo CSS/HTML.
- Manter os benefícios descritos: sites responsivos, rápidos e seguros; alojamento na Vercel; publicação com GitHub; pagamento após o serviço/migração ao domínio na edição BR; conversa inicial sem compromisso na edição PT; informação sobre custo do domínio/serviços externos na edição PT.
- Preservar contato da PageUp por WhatsApp no número já usado: +55 77 98818-0629, com mensagens pré-preenchidas relacionadas à origem/versão/serviço.
- Preservar as etapas existentes: escolher plano/solução, alinhar detalhes e colocar o projeto online.

## Experiência visual e interação
- Direção confirmada: editorial, clara, moderna e cinematográfica, com superfícies claras e contraste azul-cobalto; evitar a estética escura anterior.
- O primeiro ecrã deve mostrar proposta de valor, CTA de projetos e contacto, preço inicial correto e uma captura real de website PageUp em destaque — sem depender de imagem gerada remota.
- O showcase do hero recebe uma animação curta de abertura/entrada, com perspectiva subtil; respeitar `prefers-reduced-motion`.
- Portfólio navegável com pré-visualizações grandes e bem enquadradas, links reais e CTA de contacto; planos comparáveis, processo claro e contacto final.
- Microinterações refinadas, navegação móvel funcional, contraste adequado, foco por teclado e textos alternativos que descrevem corretamente screenshots e fotografias.
- Em ecrãs largos, priorizar uma grelha de duas colunas para permitir leitura das páginas; em telemóveis, empilhar sem overflow e preservar a proporção das capturas.

## Restrições
- Não tocar nos sites publicados, DNS, analytics, domínios, projetos-fonte ou publicações externas.
- Não adicionar formulário com envio, login, armazenamento ou backend; o contacto é via WhatsApp.
- Não publicar nem reivindicar que o rascunho substitui a versão em produção.
