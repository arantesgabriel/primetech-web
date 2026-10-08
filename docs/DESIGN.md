# DESIGN.md

Este documento define os princípios visuais e de experiência da **Primetech**.

Seu objetivo é manter consistência entre páginas e componentes, especialmente durante implementações realizadas com apoio de IA.

Não é um substituto para o design final da landing page. Decisões ainda não aprovadas visualmente não devem ser inventadas ou tratadas como definitivas.

## 1. Direção visual

A interface da Primetech deve transmitir:

- confiança;
- transparência;
- modernidade;
- tecnologia;
- atendimento humano;
- qualidade;
- simplicidade;
- profissionalismo.

A experiência deve parecer atual e premium, sem transmitir excesso de complexidade ou aparência experimental.

O design deve equilibrar:

```text
Tecnologia + Humanização + Conversão
```

## 2. Sistema de cores da marca

A Primetech possui uma **paleta global única**, formada por cores neutras, verdes e vermelhos.

Todas essas cores podem ser utilizadas em qualquer página ou seção da experiência, desde que exista intenção visual clara e boa hierarquia.

A associação entre cores e segmentos deve ser entendida como **preferência de protagonismo**, e não como exclusividade.

### 2.1. Paleta global

```text
#000000  Preto
#FAFAFA  Off-white

#15FF9E  Verde Primetech principal
#01D379  Verde Primetech secundário

#EC3B3B  Vermelho Primetech principal
#CC0D23  Vermelho Primetech secundário
```

Todas as seis cores pertencem à identidade da Primetech.

Nenhuma página precisa se limitar apenas a preto e off-white por não possuir um segmento específico.

---

### 2.2. Preto — `#000000`

Uso recomendado:

- fundos de alto contraste;
- header e footer;
- textos principais sobre superfícies claras;
- cards escuros;
- áreas institucionais;
- composições premium;
- base visual para destacar verde e vermelho.

---

### 2.3. Off-white — `#FAFAFA`

Uso recomendado:

- fundos claros;
- superfícies;
- áreas de respiro;
- textos sobre fundos escuros;
- seções institucionais;
- contraste com verde e vermelho.

---

### 2.4. Verde Primetech

```text
#15FF9E  Verde principal
#01D379  Verde secundário
```

Os verdes fazem parte da identidade global da Primetech e possuem **maior associação visual com o segmento Rural**.

Essa associação não impede seu uso em páginas residenciais, institucionais ou multissegmento.

#### Verde principal — `#15FF9E`

Uso recomendado:

- CTAs;
- palavras de destaque;
- indicadores;
- badges;
- ícones;
- elementos de conversão;
- gráficos;
- detalhes de maior prioridade.

Por possuir alta intensidade visual, deve ser utilizado com equilíbrio.

#### Verde secundário — `#01D379`

Uso recomendado:

- hover;
- gradientes;
- bordas;
- superfícies;
- ícones secundários;
- elementos complementares;
- variações de CTA.

#### Associação preferencial

Quando a comunicação tiver foco **Rural**, os verdes devem receber maior protagonismo visual.

Podem reforçar associações como:

- campo;
- produção;
- sustentabilidade;
- eficiência;
- crescimento;
- tecnologia aplicada ao agronegócio.

---

### 2.5. Vermelho Primetech

```text
#EC3B3B  Vermelho principal
#CC0D23  Vermelho secundário
```

Os vermelhos fazem parte da identidade global da Primetech e possuem **maior associação visual com o segmento Residencial**.

Essa associação não impede seu uso em páginas rurais, institucionais ou multissegmento.

#### Vermelho principal — `#EC3B3B`

Uso recomendado:

- CTAs;
- palavras de destaque;
- badges;
- ícones;
- elementos de conversão;
- indicadores;
- destaques de maior prioridade.

O vermelho deve transmitir presença, energia e decisão sem gerar aparência constante de alerta.

#### Vermelho secundário — `#CC0D23`

Uso recomendado:

- hover;
- gradientes;
- bordas;
- fundos de destaque;
- elementos complementares;
- variações de CTA.

#### Associação preferencial

Quando a comunicação tiver foco **Residencial**, os vermelhos devem receber maior protagonismo visual.

Podem reforçar associações como:

- proximidade;
- energia;
- decisão;
- impacto;
- modernidade;
- presença.

---

### 2.6. Relação entre cores e segmentos

A regra de uso é:

```text
Paleta global Primetech
├── Preto
├── Off-white
├── Verdes
└── Vermelhos

Rural
└── preferência de protagonismo para verdes

Residencial
└── preferência de protagonismo para vermelhos

Institucional / multissegmento
└── toda a paleta pode ser utilizada livremente
```

**Preferência não significa exclusividade.**

Uma página Rural pode utilizar vermelho.  
Uma página Residencial pode utilizar verde.  
Uma landing page institucional pode utilizar preto, off-white, verde e vermelho na mesma composição.

O objetivo é preservar coerência visual, não restringir artificialmente a paleta.

---

### 2.7. Combinação de verde e vermelho

Verde e vermelho podem coexistir na mesma:

- página;
- seção;
- card;
- composição;
- campanha.

Isso é permitido quando existe intenção visual clara.

Evite apenas distribuições arbitrárias em que as cores competem sem hierarquia.

Exemplo ruim:

```text
CTA principal → vermelho
CTA secundário → verde
Título → vermelho
Badge → verde
Card → vermelho
Ícone → verde
```

sem qualquer lógica de prioridade.

Exemplo adequado:

```text
Hero
├── fundo preto
├── headline off-white
├── destaque verde
├── detalhe gráfico vermelho
└── CTA vermelho

Seção institucional
├── fundo off-white
├── textos pretos
├── ícones verdes
└── detalhes vermelhos

Soluções
├── Rural → maior protagonismo verde
└── Residencial → maior protagonismo vermelho
```

A direção de arte deve determinar qual cor lidera cada composição.

---

### 2.8. Outros segmentos

Até que exista uma decisão oficial, não atribua uma cor exclusiva a:

- comercial;
- industrial;
- condomínios;
- outras futuras soluções.

Esses segmentos podem utilizar toda a paleta Primetech.

Não associe automaticamente comercial ou industrial a uma cor apenas por similaridade com Rural ou Residencial.

---

### 2.9. Cores auxiliares

Neutros adicionais podem ser utilizados para:

- textos secundários;
- bordas;
- divisores;
- fundos intermediários;
- estados desabilitados;
- feedbacks de interface.

Cores semânticas de sistema também podem existir para:

- sucesso;
- atenção;
- erro;
- informação.

Essas cores devem ser diferenciadas das cores de marca.

Em especial, o vermelho da Primetech não deve ser utilizado automaticamente como cor de erro.

Tokens auxiliares definitivos devem ser definidos na implementação conforme o design evoluir.

## 3. Tipografia

A tipografia deve ser:

- moderna;
- legível;
- profissional;
- adequada para interfaces digitais;
- consistente em toda a aplicação.

Enquanto uma família tipográfica definitiva não estiver aprovada, não adote fontes diferentes por seção ou componente.

A hierarquia deve deixar clara a diferença entre:

- headline;
- título de seção;
- subtítulo;
- texto de apoio;
- labels;
- microcopy.

Evite excesso de pesos, tamanhos ou estilos tipográficos.

## 4. Layout

A página deve priorizar:

- boa hierarquia visual;
- respiro entre seções;
- leitura rápida;
- alinhamento consistente;
- largura de conteúdo controlada;
- escaneabilidade.

Use grids e containers consistentes.

Evite seções excessivamente densas ou componentes competindo pela atenção do usuário.

A alternância entre áreas claras e escuras pode ser utilizada para organizar a narrativa da página, desde que exista continuidade visual.

## 5. Responsividade

Toda interface deve funcionar adequadamente em:

- desktop;
- tablet;
- mobile.

Desktop não deve ser simplesmente reduzido para mobile.

No mobile:

- reorganize o conteúdo quando necessário;
- preserve a prioridade dos CTAs;
- evite textos excessivamente largos;
- mantenha áreas clicáveis confortáveis;
- remova elementos puramente decorativos quando prejudicarem clareza ou performance.

A experiência principal deve permanecer completa em qualquer tamanho de tela porém dê prioridade ao mobile-first.

## 6. Componentes

Componentes devem seguir padrões consistentes de:

- espaçamento;
- bordas;
- radius;
- sombras;
- estados;
- tipografia;
- interação.

Antes de criar um novo padrão visual, verifique se um componente existente pode atender à necessidade.

Evite criar múltiplas versões visualmente diferentes do mesmo elemento sem justificativa.

Exemplos:

```text
Button
Card
Input
Section
Badge
CTA
Header
Footer
Accordion
```

Tokens visuais definitivos de spacing, radius e sombras devem ser centralizados na implementação quando forem aprovados.

## 7. CTAs e conversão

A interface seguirá princípios de **Revenue Centric Design (RCD)**.

O CTA principal deve ser facilmente identificado.

Prioridade funcional inicial:

```text
CTA primário
→ solicitar orçamento / análise / simulação

CTA secundário
→ WhatsApp
```

A cor do CTA deve ser escolhida com base em contraste, hierarquia e intenção visual.

Preferências de segmento:

```text
Rural       → preferência por verde
Residencial → preferência por vermelho
Institucional / multissegmento → qualquer cor da paleta
```

Essas preferências não são obrigatórias.

A direção visual da página pode justificar um CTA em outra cor da paleta quando isso melhorar:

- contraste;
- hierarquia;
- legibilidade;
- conversão;
- coerência da composição.

Regras:

- evite múltiplos CTAs com o mesmo peso visual;
- use textos objetivos;
- deixe claro o próximo passo;
- posicione CTAs em momentos relevantes da jornada;
- não utilize pressão artificial ou mensagens enganosas.

A conversão deve ser consequência de clareza e confiança.

## 8. Conteúdo e hierarquia

Cada seção deve responder a uma pergunta do visitante.

Exemplo de fluxo:

```text
O que a Primetech faz?
        ↓
Por que devo confiar?
        ↓
O que ganho com isso?
        ↓
Como funciona?
        ↓
Quanto posso economizar?
        ↓
O que outros clientes dizem?
        ↓
Quais dúvidas ainda tenho?
        ↓
Como entro em contato?
```

Evite blocos genéricos sem função clara na jornada.

## 9. Imagens e ícones

Imagens devem reforçar:

- energia solar;
- qualidade técnica;
- confiança;
- atendimento consultivo;
- aplicações reais;
- pessoas e projetos.

Em conteúdos segmentados:

**Rural**

Priorize imagens relacionadas a:

- propriedades rurais;
- agronegócio;
- produção;
- equipamentos;
- galpões;
- sistemas solares em áreas rurais.

**Residencial**

Priorize imagens relacionadas a:

- residências;
- famílias;
- conforto;
- arquitetura;
- economia doméstica;
- telhados e sistemas fotovoltaicos residenciais.

Essas recomendações não impedem combinações quando a página abordar mais de um segmento.

Prefira imagens com aparência natural e profissional.

Evite:

- bancos de imagem excessivamente genéricos;
- excesso de efeitos;
- imagens sem relação com o conteúdo;
- visual futurista que comprometa credibilidade.

Ícones devem possuir uma linguagem visual consistente.

## 10. Animações

Animações devem ser sutis e funcionais.

Use quando ajudarem a:

- indicar interação;
- reforçar hierarquia;
- melhorar transições;
- apresentar conteúdo progressivamente.

Evite:

- animações constantes sem função;
- movimentos que distraiam do CTA;
- efeitos pesados;
- dependências grandes apenas para animações simples.

Respeite preferências de redução de movimento quando aplicável.

## 11. Acessibilidade

A interface deve buscar:

- contraste adequado;
- navegação por teclado;
- estados de foco visíveis;
- textos alternativos em imagens relevantes;
- labels em campos;
- estrutura semântica;
- botões e links corretamente identificados.

Não dependa somente de cor para comunicar significado.

A diferenciação de segmento nunca deve depender exclusivamente da cor; textos, contexto e conteúdo também devem deixar claro o foco da experiência.

## 12. Consistência durante uso de IA

Agentes de IA não devem alterar arbitrariamente:

- paleta;
- tipografia;
- estilo de botões;
- radius;
- espaçamento;
- linguagem de cards;
- padrões de formulário;
- direção visual.

Regra obrigatória:

```text
Toda a paleta Primetech está disponível globalmente.

Rural:
preferência de protagonismo para verdes.

Residencial:
preferência de protagonismo para vermelhos.

Preferência não representa exclusividade.
```

Agentes de IA podem utilizar verde e vermelho juntos quando isso fizer sentido visualmente.

Não devem interpretar este documento como uma regra para produzir páginas apenas em preto e off-white quando não houver segmento definido.

Quando uma tarefa exigir um padrão ainda não definido, prefira reutilizar o que já existe.

Se a mudança representar uma nova decisão visual relevante, ela deve ser validada antes de se tornar um novo padrão.

## 13. Implementação da landing page

- Fotografia em grandes molduras, composição editorial assimétrica e alternância entre preto e off-white. Solsars/Odama orienta a composição; CleanMax, BHVL e Sunscanner orientam movimento e interação, preservando a marca Primetech.
- Manrope variável local, container de 1240px, grid de 12 colunas com gap de 24px e gutters de 20/32/48px, molduras de 12px e controles com área mínima de 44px. Verde lidera a conversão; vermelho destaca o residencial, verde destaca o rural.
- Header preto e sticky no topo; ao rolar, permanece centralizado em uma ilha mais estreita: off-white sobre fundos escuros e verde ao cruzar a seção branca, com wordmark e navegação pretos e CTA escuro.
- Hero com fotografia ilustrativa, headline preservada e seletor compacto. Segmentos em uma única galeria: faixas expansíveis no desktop e trilho horizontal com snap e setas no mobile. Hover antecipa; seleção persiste com texto e check.
- Processo com introdução sticky no desktop e fluxo natural no mobile. História humana em composição editorial com reserva vertical 9:16, até 440px de largura, até receber o vídeo real do CEO.
- Motion específico por seção: entrada de texto, acomodação da fotografia, respostas a hover/foco e progresso do processo. Conteúdo visível por padrão; reduced motion desativa deslocamentos e animações. Sem cursor customizado ou bloqueio de rolagem.
- Explorador de tecnologia é educativo e sinaliza o controle arrastável. O hero prioriza “Simular minha economia”. O Simulador Prime apresenta uma pergunta por vez, intervalo de redução bruta e resultado compacto (Prime Impact Card) com gráfico antes do contato. Contexto nas colunas 1–4 e pergunta nas colunas 5–12 do simulador desktop; no mobile, apenas progresso e pergunta. Sem tela inicial ou revisão obrigatória. Prime Impact Card com faixa financeira dominante, curva do cenário cauteloso sem eixo Y e CTA interno. Horizontes de 5/10/20/25 anos, hover/toque e consulta textual por teclado, sem segundo slider temporal. O formulário também funciona sem escolhas anteriores e prepara uma mensagem revisável para envio no WhatsApp.
- Fotografias identificadas como ilustrativas. Cases são omitidos enquanto não houver projetos autorizados; sem depoimentos, projetos, métricas ou retorno inventados.

## 14. Fonte de verdade

Este arquivo deve permanecer focado em **identidade visual, UI, UX e conversão**.

Use também:

- `README.md` — visão geral;
- `AGENTS.md` — regras para agentes de IA;
- `docs/CONTEXT.md` — produto e negócio;
- `docs/ARCHITECTURE.md` — decisões técnicas;
- `docs/ROADMAP.md` — fases do projeto.

Atualize este documento somente quando uma decisão visual relevante se tornar um padrão do produto.
