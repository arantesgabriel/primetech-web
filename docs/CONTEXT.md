# CONTEXT.md

Este documento concentra o contexto funcional e de negócio da **Primetech**.

Seu objetivo é ajudar pessoas e agentes de IA a entenderem **o que está sendo construído, por que existe e qual é o estágio atual do produto**, sem duplicar decisões técnicas mantidas em `ARCHITECTURE.md`.

## 1. Sobre a Primetech

A Primetech atua no segmento de **energia fotovoltaica / energia solar**.

A empresa foi criada a partir da experiência de mercado de seus fundadores, com o objetivo de corrigir problemas comuns no atendimento tradicional do setor, principalmente falta de clareza, baixa qualidade consultiva e pouca transparência durante o processo comercial.

A proposta da marca é combinar:

- atendimento humano;
- consultoria especializada;
- transparência;
- credibilidade;
- compromisso;
- clareza sobre o que o cliente está adquirindo;
- acesso a diferentes tecnologias;
- recomendação da solução mais adequada para cada realidade.

A comunicação da marca deve transmitir confiança e evitar promessas exageradas ou abordagem comercial agressiva.

## 2. Objetivo do projeto

Este repositório será a base da presença digital da Primetech.

O produto deve começar simples, mas evoluir de forma incremental sem exigir uma reconstrução completa da aplicação.

A experiência digital deve apoiar principalmente:

- apresentação da empresa;
- geração de confiança;
- geração de leads;
- contato com potenciais clientes;
- suporte ao processo comercial;
- futuras funcionalidades relacionadas ao negócio.

## 3. Fase atual

**Fase atual: página inicial / presença digital mínima.**

O primeiro objetivo é publicar rapidamente `primetech.com.br` com uma página responsiva contendo, no mínimo:

- logo da Primetech;
- mensagem de lançamento ou “em breve”;
- breve apresentação da empresa;
- identidade visual básica;
- CTA principal para WhatsApp.

Neste estágio, o site ainda não precisa de:

- banco de dados;
- autenticação;
- dashboard;
- CMS;
- área administrativa;
- APIs de negócio;
- upload de arquivos;
- filas;
- cache distribuído.

Esses recursos devem ser introduzidos somente quando surgirem requisitos reais.

## 4. Próxima evolução esperada

A próxima grande etapa será a implementação da landing page institucional completa.

Ela deverá priorizar princípios de **Revenue Centric Design (RCD)**, com foco em conversão, clareza e redução de objeções.

Seções esperadas incluem:

- hero com proposta de valor;
- diferenciais da Primetech;
- benefícios da energia solar;
- processo de atendimento;
- credibilidade e prova social;
- economia e retorno sobre investimento;
- atendimento consultivo;
- FAQ;
- CTA final;
- formulário de geração de leads.

O WhatsApp continuará sendo um canal importante de conversão.

## 5. Visão futura

O projeto poderá evoluir para incluir:

```text
Site institucional
        ↓
Landing pages
        ↓
Formulários e leads
        ↓
Conteúdo / blog
        ↓
Simuladores
        ↓
Área autenticada
        ↓
Dashboard
        ↓
Propostas e projetos
        ↓
Integrações externas
```

Também podem surgir futuramente:

- cadastro e login;
- perfis e permissões;
- banco de dados;
- APIs;
- armazenamento de arquivos;
- envio de e-mails;
- analytics e ferramentas de marketing;
- acompanhamento de propostas ou projetos;
- funcionalidades administrativas.

Esses itens representam direção de evolução, não escopo imediato.

## 6. Público e experiência esperada

O site deve atender potenciais clientes interessados em soluções fotovoltaicas, incluindo contextos como:

- residencial;
- comercial;
- rural;
- industrial;
- condomínios.

A experiência deve ser:

- simples;
- clara;
- moderna;
- responsiva;
- confiável;
- consultiva;
- orientada à conversão.

A comunicação da Primetech possui direcionamentos distintos conforme o segmento atendido. O contexto rural é associado visualmente à identidade verde da marca, enquanto o contexto residencial utiliza a identidade vermelha. Essa diferenciação deve ajudar a comunicar cada solução sem fragmentar a identidade geral da Primetech.

O visitante deve entender rapidamente:

1. o que a Primetech oferece;
2. por que pode confiar na empresa;
3. quais benefícios pode obter;
4. qual é o próximo passo para falar com a equipe.

## 7. Princípios de produto

Ao avaliar novas funcionalidades, priorize:

1. valor real para o cliente;
2. impacto na geração de leads ou no relacionamento;
3. clareza da experiência;
4. simplicidade de uso;
5. facilidade de manutenção;
6. evolução incremental.

Evite adicionar funcionalidades apenas porque são tecnicamente possíveis.

## 8. Fonte de verdade

Este arquivo deve permanecer focado em **produto, negócio, objetivos e estágio atual**.

Use também:

- `README.md` — visão geral do repositório;
- `AGENTS.md` — instruções para agentes de IA;
- `docs/ARCHITECTURE.md` — decisões técnicas e arquiteturais;
- `docs/DESIGN.md` — identidade visual e padrões de interface;
- `docs/ROADMAP.md` — fases e prioridades do projeto.

Quando o escopo ou o estágio do produto mudar de forma relevante, este documento deve ser atualizado.
