# Primetech

Site institucional da **Primetech**, empresa de soluções em energia fotovoltaica.

Este repositório será a base técnica para a presença digital da empresa, começando por uma página inicial simples e evoluindo gradualmente para uma landing page completa e futuras funcionalidades de negócio.

## Status atual

**Fase:** início do projeto / bootstrap.

Primeiro objetivo:

- apresentar a marca Primetech;
- exibir uma mensagem inicial de lançamento;
- apresentar brevemente a empresa;
- disponibilizar CTA para WhatsApp;
- garantir responsividade e identidade visual básica;
- publicar o domínio `primetech.com.br`.

A aplicação ainda não possui banco de dados, autenticação, dashboard ou integrações de negócio.

## Stack definida

- **TypeScript**
- **React**
- **Next.js**
- **Tailwind CSS**
- **Cloudflare Workers** para hospedagem
- **GitHub** para versionamento e fluxo de desenvolvimento

Tecnologias como PostgreSQL, Supabase, Drizzle, autenticação, storage e serviços de e-mail serão adicionadas somente quando houver necessidade funcional.

## Arquitetura

O projeto seguirá a abordagem de **monólito modular full-stack**.

A prioridade é manter uma única aplicação simples de desenvolver e operar, mas com separação clara de responsabilidades para permitir crescimento sem transformar o código em um monólito desorganizado.

Princípios iniciais:

- simplicidade antes de abstrações;
- organização por domínio conforme funcionalidades surgirem;
- regras de negócio fora de componentes de UI;
- acesso a dados realizado no servidor;
- evitar dependências e infraestrutura antes da necessidade;
- permitir futura extração de serviços sem exigir reescrita da aplicação.

## Evolução prevista

```text
Página inicial
      ↓
Landing page completa
      ↓
Formulários e leads
      ↓
Banco de dados
      ↓
Área autenticada
      ↓
Dashboard
      ↓
Integrações e novas funcionalidades
```

A evolução deve acontecer de forma incremental, mantendo o mesmo projeto enquanto isso continuar sendo tecnicamente adequado.

## Documentação

A documentação será mantida de forma curta e objetiva.

Arquivos previstos:

- `AGENTS.md` — instruções para agentes de IA que trabalham no repositório;
- `docs/CONTEXT.md` — contexto da Primetech, produto e objetivos;
- `docs/ARCHITECTURE.md` — decisões e regras arquiteturais;
- `docs/DESIGN.md` — identidade visual e princípios de UI/UX;
- `docs/ROADMAP.md` — fases e evolução planejada.

O `README.md` deve permanecer como uma visão geral do projeto, evitando duplicar detalhes mantidos nesses documentos.

## Domínio

Domínio principal:

`https://primetech.com.br`

O domínio já existe e será conectado à aplicação quando a primeira versão estiver pronta para publicação.

---

**Primetech — Solução em Energia Fotovoltaica**
