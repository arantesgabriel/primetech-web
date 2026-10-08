# ARCHITECTURE.md

Este documento registra as decisões arquiteturais da aplicação da **Primetech**.

Seu objetivo é orientar a evolução técnica do projeto sem antecipar complexidade desnecessária.

## 1. Arquitetura adotada

A aplicação seguirá a abordagem de **monólito modular full-stack**.

Isso significa:

- um único repositório;
- uma única aplicação principal;
- um único fluxo de deploy;
- frontend e backend no mesmo projeto;
- separação interna por responsabilidades e, futuramente, por módulos de negócio.

A aplicação deve permanecer simples enquanto o domínio for simples, mas preparada para crescer sem concentrar todas as responsabilidades em arquivos genéricos.

## 2. Stack principal

Stack definida para o início do projeto:

- **TypeScript**
- **React**
- **Next.js**
- **Tailwind CSS**
- **Cloudflare Workers** para hospedagem
- **GitHub** para versionamento e CI/CD

Tecnologias previstas para fases futuras, somente quando necessárias:

- **PostgreSQL / Supabase**
- **Drizzle ORM**
- **Supabase Auth**
- **Supabase Storage**
- **Zod**
- **Resend**

Não provisionar serviços futuros antes de existir requisito funcional.

## 3. Princípios arquiteturais

Priorizar:

1. simplicidade;
2. baixo acoplamento;
3. responsabilidades claras;
4. código fácil de manter;
5. evolução incremental;
6. infraestrutura proporcional à necessidade atual.

Evitar:

- microserviços prematuros;
- backend separado sem necessidade;
- abstrações sem uso real;
- camadas artificiais;
- dependências adicionadas apenas por conveniência;
- acesso direto a dados a partir da interface.

## 4. Organização da aplicação

No início, a estrutura deve ser simples.

Exemplo:

```text
src/
├── app/
├── components/
├── shared/
└── assets/
```

Conforme funcionalidades de negócio surgirem, criar módulos específicos:

```text
src/
├── app/
├── modules/
│   ├── leads/
│   ├── users/
│   ├── proposals/
│   └── projects/
├── shared/
└── components/
```

Não criar módulos vazios antecipadamente.

Cada módulo deve possuir uma responsabilidade de negócio clara e expor somente o necessário para o restante da aplicação.

## 5. Camadas e fluxo

Quando houver regras de negócio e persistência, o fluxo preferencial será:

```text
UI
 ↓
Server Action / Route Handler
 ↓
Application Service
 ↓
Repository
 ↓
Database
```

Regras importantes:

- componentes React não devem conter regras de negócio relevantes;
- consultas ao banco devem permanecer no servidor;
- integrações externas devem ficar atrás de funções ou adapters próprios;
- validação deve ocorrer na fronteira de entrada dos dados;
- autorização deve ser validada no servidor.

## 6. Server e Client Components

No Next.js:

- prefira **Server Components** por padrão;
- utilize **Client Components** somente quando houver necessidade real de:
  - estado local;
  - eventos de interface;
  - efeitos;
  - APIs do navegador;
  - bibliotecas que dependam do cliente.

Evite transformar grandes áreas da aplicação em Client Components sem necessidade.

## 7. Componentes compartilhados

Componentes reutilizáveis de interface podem ficar em áreas compartilhadas.

Crie abstrações somente quando houver reutilização real.

Evite diretórios ou arquivos genéricos que acumulem responsabilidades, como:

```text
utils.ts
services.ts
helpers.ts
```

Prefira nomes específicos que expressem claramente a responsabilidade do código.

## 8. Dados e persistência

Na fase inicial, a aplicação não terá banco de dados.

Quando houver necessidade de persistência:

```text
Next.js
   ↓
Drizzle
   ↓
PostgreSQL
```

O acesso ao banco deve ficar encapsulado no servidor.

A aplicação não deve depender diretamente de detalhes específicos do provedor de banco quando isso puder ser evitado.

## 9. Autenticação e autorização

Autenticação não faz parte da fase inicial.

Quando necessária, a estratégia prevista é utilizar **Supabase Auth**.

Mesmo com um provedor externo de autenticação:

- regras de autorização pertencem à aplicação;
- permissões devem ser verificadas no servidor;
- componentes visuais não devem ser considerados uma barreira de segurança.

## 10. Arquivos, e-mail e integrações

Quando surgirem requisitos:

- arquivos: **Supabase Storage**;
- e-mails transacionais: **Resend**;
- integrações externas: adapters próprios dentro da aplicação.

Esses serviços devem ser introduzidos somente quando houver uso concreto.

## 11. Cache, filas e serviços separados

Não utilizar inicialmente:

- Redis;
- filas;
- workers dedicados;
- microserviços.

Esses recursos devem ser considerados apenas quando houver necessidade comprovada.

Exemplos:

- **cache distribuído:** alto volume de leituras ou cálculos caros;
- **filas:** tarefas assíncronas, retries, processamento de arquivos ou integrações;
- **serviço separado:** carga, escala ou ciclo de vida muito diferente do restante da aplicação.

A extração de um serviço deve ser consequência de uma necessidade real, não de uma previsão teórica.

## 12. Deploy

A estratégia inicial é:

```text
GitHub
   ↓
Cloudflare
   ↓
Next.js
   ↓
primetechfotovoltaica.com.br
```

O domínio continuará registrado no provedor atual, enquanto a aplicação será publicada na infraestrutura definida para o projeto.

O fluxo de produção deve permanecer simples e automatizado via Git.

## 13. Evolução da arquitetura

A arquitetura deve acompanhar o produto:

```text
Página simples
      ↓
Landing page
      ↓
Leads
      ↓
Banco de dados
      ↓
Área autenticada
      ↓
Dashboard
      ↓
Integrações
```

Cada nova camada deve ser adicionada quando o produto exigir.

A regra principal é:

> **começar simples, preservar limites claros e adicionar complexidade somente quando ela resolver um problema real.**

## 14. Fonte de verdade

Este arquivo deve registrar apenas decisões arquiteturais relevantes.

Use também:

- `README.md` — visão geral;
- `AGENTS.md` — regras para agentes de IA;
- `docs/CONTEXT.md` — contexto de negócio e produto;
- `docs/DESIGN.md` — identidade visual e UI;
- `docs/ROADMAP.md` — evolução planejada.

Quando uma decisão arquitetural importante mudar, este documento deve ser atualizado.

## 15. Landing page e solicitação de análise

A composição e o conteúdo institucional permanecem em Server Components. Um contexto React mantém as escolhas da jornada (segmento, CEP, conta mensal e consumo opcional) e o resultado atual. Mudanças nos inputs invalidam o resultado anterior. Seletores, galeria, navegação mobile, vídeo e preparação da mensagem são Client Components. Movimento usa CSS, IntersectionObserver e requestAnimationFrame, sem dependência adicional.

A solicitação é preparada no navegador, com nome e WhatsApp obrigatórios, e encaminhada ao WhatsApp existente após a revisão do visitante. Não há endpoint de captação ou persistência nem confirmação de recebimento. Uma futura captação no servidor deverá validar os dados na fronteira de entrada.

O vídeo vertical é configurado em `src/shared/config/ceo-story.ts`. A configuração permanece nula até haver mídia e identificação aprovadas; a página mostra uma reserva explícita. A reprodução só começa por ação do visitante.

## 16. Simulador Prime

`src/modules/solar-simulator/domain` concentra tipos, validação, premissas substituíveis e cálculo puro dos cenários. Não depende de React. A interface usa estados TypeScript para perguntas, cálculo, resultado e passagem ao contato; não há XState, endpoint ou persistência.

As projeções representam redução bruta da conta em valores de hoje, com degradação da geração. Premissas e exclusões estão documentadas no cálculo e expostas ao visitante. CEP não determina dados técnicos no MVP. Integrações futuras devem substituir as hipóteses por dados verificados atrás da fronteira do domínio.

O gráfico usa SVG próprio, com consulta por hover/toque e setas do teclado no próprio gráfico, resumo textual e animações desativadas com reduced motion. Testes de domínio usam o runner nativo do Node 24 (`npm test`); não foi adicionada biblioteca.
