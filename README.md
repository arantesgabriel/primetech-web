# Primetech

Aplicação institucional da **Primetech**, empresa de soluções em energia fotovoltaica.

## Status atual

**Fase 1 — Página temporária “Em breve”: em validação final.**

A aplicação possui a fundação técnica, visual e de deploy. A página temporária está implementada e passa pela última validação técnica antes da publicação.

Banco de dados, autenticação, dashboard e integrações de negócio não fazem parte do estágio atual.

## Stack

- Next.js 16 com App Router;
- React 19;
- TypeScript;
- Tailwind CSS 4;
- Cloudflare Workers via OpenNext;
- GitHub Actions.

## Requisitos

- Node.js 24 LTS;
- npm.

O arquivo `.nvmrc` define a versão de Node.js utilizada pelo projeto.

## Instalação e execução local

```bash
nvm use
npm ci
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

## Scripts

| Script                 | Finalidade                                             |
| ---------------------- | ------------------------------------------------------ |
| `npm run dev`          | Inicia o ambiente local do Next.js                     |
| `npm run build`        | Gera o build de produção                               |
| `npm run start`        | Executa localmente o build do Next.js                  |
| `npm run typecheck`    | Gera os tipos de rota e valida o TypeScript            |
| `npm run lint`         | Executa o ESLint                                       |
| `npm run format`       | Formata os arquivos com Prettier                       |
| `npm run format:check` | Verifica a formatação sem alterar arquivos             |
| `npm run preview`      | Gera e executa o bundle no runtime local da Cloudflare |
| `npm run deploy`       | Gera e publica o Worker na Cloudflare                  |
| `npm run cf-typegen`   | Atualiza os tipos gerados pelo Wrangler                |

## Estrutura

```text
src/
├── app/              # rotas, layouts, metadata e composição
├── components/       # componentes específicos da interface
└── shared/
    ├── config/       # configurações compartilhadas
    └── ui/           # componentes reutilizáveis de UI

public/               # arquivos estáticos
.github/workflows/    # integração contínua
```

Módulos de negócio devem ser criados somente quando funcionalidades reais exigirem.

## Qualidade e CI

A pipeline valida uma instalação limpa seguida de:

```text
typecheck
   ↓
lint
   ↓
build
```

Antes de enviar alterações, execute:

```bash
npm run format:check
npm run typecheck
npm run lint
npm run build
```

## Cloudflare Workers

O projeto está preparado para Cloudflare Workers com `@opennextjs/cloudflare` e Wrangler.

Para testar no runtime local da Cloudflare:

```bash
npm run preview
```

O deploy real ainda exige autenticação, seleção da conta e configuração externa do projeto na Cloudflare. O domínio `primetech.com.br` será conectado em uma fase posterior.

## Documentação

- `AGENTS.md` — regras para agentes de IA;
- `docs/CONTEXT.md` — produto e contexto de negócio;
- `docs/ARCHITECTURE.md` — decisões técnicas;
- `docs/DESIGN.md` — identidade visual e princípios de interface;
- `docs/ROADMAP.md` — fases e evolução planejada.

---

**Primetech — Solução em Energia Fotovoltaica**
