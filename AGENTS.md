# AGENTS.md

Este arquivo define como agentes de IA devem trabalhar no repositório da **Primetech**.

O objetivo é manter as implementações consistentes, simples e alinhadas à arquitetura do projeto, sem introduzir complexidade prematura.

## 1. Antes de alterar o código

Antes de implementar qualquer tarefa relevante:

1. leia este arquivo;
2. consulte `docs/CONTEXT.md` para entender o produto e o estágio atual;
3. consulte `docs/ARCHITECTURE.md` para decisões e limites técnicos;
4. consulte `docs/DESIGN.md` para alterações de interface;
5. consulte `docs/ROADMAP.md` quando a tarefa envolver escopo ou evolução do produto.

Se algum desses arquivos ainda não existir, não invente seu conteúdo.

## 2. Princípios do projeto

Priorize, nesta ordem:

1. simplicidade;
2. clareza;
3. manutenção;
4. consistência;
5. boa experiência de desenvolvimento;
6. performance;
7. escalabilidade quando houver necessidade real.

Evite soluções “enterprise” para problemas que ainda não existem.

## 3. Arquitetura

A aplicação seguirá um **monólito modular full-stack com Next.js, React e TypeScript**.

Regras principais:

- mantenha uma única aplicação enquanto isso continuar adequado;
- organize funcionalidades por domínio conforme o projeto crescer;
- não coloque regras de negócio em componentes de UI;
- mantenha acesso a dados e operações sensíveis no servidor;
- prefira interfaces claras entre módulos;
- não crie abstrações ou camadas sem necessidade concreta;
- não introduza microserviços, Redis, filas, banco, autenticação ou infraestrutura adicional antecipadamente.

Quando uma nova funcionalidade justificar um módulo, ela deve possuir responsabilidade clara e limites bem definidos.

## 4. Implementação

Ao escrever código:

- use TypeScript;
- evite `any`, salvo quando tecnicamente necessário e justificável;
- prefira código simples e explícito;
- reutilize componentes somente quando houver reutilização real;
- evite arquivos genéricos como `utils.ts` ou `services.ts` acumulando responsabilidades;
- prefira Server Components por padrão;
- use Client Components apenas quando houver necessidade de estado, efeitos ou APIs do navegador;
- valide dados recebidos no servidor;
- nunca exponha secrets ou variáveis privadas ao cliente;
- não adicione dependências sem benefício claro.

## 5. Interface

Alterações visuais devem respeitar `docs/DESIGN.md`.

Não introduza arbitrariamente:

- novas cores;
- novas tipografias;
- padrões diferentes de espaçamento;
- novos estilos de botões;
- novos padrões de cards;
- animações excessivas.

A experiência deve permanecer responsiva, acessível, clara e orientada à conversão.

## 6. Escopo das tarefas

Implemente somente o necessário para atender à solicitação atual.

Não aproveite uma tarefa para:

- refatorar áreas não relacionadas;
- instalar ferramentas futuras;
- criar funcionalidades não solicitadas;
- reorganizar todo o projeto;
- alterar decisões arquiteturais existentes.

Se uma mudança estrutural relevante parecer necessária, apresente a justificativa antes de executá-la.

## 7. Qualidade

Antes de considerar uma tarefa concluída:

- verifique erros de TypeScript;
- execute lint e testes existentes aplicáveis;
- valide o build quando a alteração puder afetá-lo;
- verifique responsividade quando houver mudança de UI;
- remova código morto, logs temporários e comentários desnecessários.

Use sempre os comandos definidos no próprio projeto. Não invente scripts inexistentes.

## 8. Documentação

A documentação deve permanecer curta e útil.

Atualize os arquivos de documentação somente quando a implementação alterar de fato:

- contexto ou escopo do produto;
- arquitetura;
- decisões técnicas;
- padrões visuais;
- roadmap.

Evite duplicar a mesma informação em múltiplos arquivos.

O `README.md` deve continuar sendo apenas a visão geral do repositório.

## 9. Decisões em caso de dúvida

Quando houver mais de uma solução válida, escolha a que:

- adiciona menos complexidade;
- utiliza melhor o que já existe no projeto;
- é mais fácil de manter;
- preserva possibilidade de evolução futura;
- evita dependências desnecessárias.

Se a decisão tiver impacto arquitetural significativo, não assuma silenciosamente: registre ou solicite validação.
