# ROADMAP.md

Este documento registra a evolução planejada do projeto da **Primetech**.

Seu objetivo é deixar claro **em que fase o produto está, qual é o próximo passo e o que ainda não deve ser antecipado**.

O roadmap deve permanecer simples e ser atualizado conforme o projeto evoluir.

## Fase 0 — Bootstrap do projeto

**Status:** em andamento.

Objetivo:

Preparar a base técnica do repositório e da aplicação.

Principais entregas:

- criar o repositório no GitHub;
- criar a aplicação Next.js;
- configurar TypeScript;
- configurar Tailwind CSS;
- definir estrutura inicial do projeto;
- adicionar documentação base;
- configurar lint e formatter;
- preparar fluxo inicial de build e deploy.

Resultado esperado:

```text
Projeto criado
↓
Executando localmente
↓
Base pronta para primeira página
```

---

## Fase 1 — Página inicial / "Em breve"

**Próxima fase.**

Objetivo:

Colocar `primetech.com.br` no ar rapidamente com uma presença digital mínima, responsiva e coerente com a marca.

Escopo:

- logo da Primetech;
- mensagem de lançamento / “Em breve”;
- breve apresentação da empresa;
- identidade visual básica;
- CTA principal para WhatsApp;
- responsividade;
- SEO básico;
- favicon e metadata essenciais.

Também fazem parte desta fase:

- publicação em produção;
- conexão do domínio;
- HTTPS;
- configuração de `www`;
- deploy automático via Git.

Não fazem parte desta fase:

- banco de dados;
- autenticação;
- dashboard;
- CMS;
- formulário persistido;
- Redis;
- filas;
- APIs de negócio.

Resultado esperado:

```text
primetech.com.br
      ↓
Página institucional simples
      ↓
WhatsApp
```

---

## Fase 2 — Landing page institucional

Objetivo:

Substituir a página inicial simples por uma landing page completa, moderna e orientada à conversão.

Direção:

- Revenue Centric Design (RCD);
- clareza da proposta de valor;
- confiança;
- atendimento humanizado;
- transparência;
- boa experiência mobile;
- uso consistente da identidade visual.

Seções previstas:

- header;
- hero;
- diferenciais;
- benefícios;
- segmentos atendidos;
- processo de atendimento;
- economia / retorno;
- prova social;
- depoimentos;
- FAQ;
- CTA final;
- footer.

Nesta fase, a landing page ainda pode funcionar sem banco de dados se não houver necessidade de persistência.

Resultado esperado:

```text
Tráfego
  ↓
Landing page
  ↓
Conversão
  ↓
WhatsApp / contato
```

---

## Fase 3 — Captação e gestão inicial de leads

Objetivo:

Permitir que o site capture dados de potenciais clientes além do WhatsApp.

Possíveis entregas:

- formulário de orçamento;
- formulário de análise;
- validação de dados;
- persistência dos leads;
- banco PostgreSQL;
- envio de e-mail;
- integração com ferramentas comerciais;
- analytics de conversão.

Tecnologias previstas podem ser introduzidas nesta fase:

- Supabase PostgreSQL;
- Drizzle ORM;
- Zod;
- Resend.

Resultado esperado:

```text
Visitante
   ↓
Formulário
   ↓
Lead
   ↓
Banco / e-mail / processo comercial
```

---

## Fase 4 — Conteúdo e aquisição

Objetivo:

Aumentar aquisição orgânica e apoiar campanhas de marketing.

Possíveis entregas:

- novas páginas institucionais;
- páginas por segmento;
- páginas específicas para campanhas;
- conteúdo otimizado para SEO;
- blog;
- integrações com analytics;
- pixels e ferramentas de marketing;
- acompanhamento de conversões.

CMS só deve ser introduzido caso exista necessidade real de publicação por pessoas não técnicas.

---

## Fase 5 — Área autenticada

Objetivo:

Criar funcionalidades que exijam identificação de usuários.

Possíveis entregas:

- cadastro;
- login;
- recuperação de acesso;
- perfil;
- permissões;
- dashboard;
- visualização de informações privadas.

Tecnologia de autenticação prevista:

- Supabase Auth.

Autorização e regras de acesso devem continuar sendo responsabilidade da aplicação.

---

## Fase 6 — Funcionalidades de negócio

Objetivo:

Expandir o site para uma plataforma de apoio ao relacionamento entre Primetech e clientes.

Possíveis funcionalidades:

- simuladores;
- propostas;
- acompanhamento de projetos;
- documentos;
- uploads;
- notificações;
- histórico;
- área administrativa;
- integrações externas.

Essas funcionalidades devem ser introduzidas conforme houver validação de negócio.

---

## Fase 7 — Escala e otimizações

Esta fase só deve existir quando houver necessidade comprovada.

Possíveis evoluções:

- cache distribuído;
- filas;
- processamento assíncrono;
- workers especializados;
- observabilidade avançada;
- otimizações de banco;
- separação de serviços específicos.

Não utilizar Redis, filas ou microserviços apenas por previsão de crescimento.

A regra permanece:

> **complexidade deve ser adicionada somente quando resolver um problema real.**

---

## Estado atual resumido

```text
[EM ANDAMENTO] Fase 0 — Bootstrap
[PRÓXIMA]      Fase 1 — Página "Em breve"
[FUTURA]       Fase 2 — Landing page
[FUTURA]       Fase 3 — Leads
[FUTURA]       Fase 4 — Conteúdo e aquisição
[FUTURA]       Fase 5 — Área autenticada
[FUTURA]       Fase 6 — Funcionalidades de negócio
[SE NECESSÁRIO] Fase 7 — Escala
```

## Regras de manutenção

Este arquivo não deve virar um backlog detalhado.

Use o roadmap para registrar:

- fases;
- objetivos;
- escopo macro;
- estado atual.

Tarefas pequenas e detalhes de implementação devem permanecer fora deste documento.

Quando uma fase for concluída, atualize seu status e ajuste a próxima prioridade.
