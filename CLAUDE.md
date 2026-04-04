# CLAUDE.md — novo-sistema-base

Arquivo lido automaticamente pelo Claude Code em toda sessão neste projeto.

---

## O que é este projeto

Sistema jurídico replicável para advogados e pequenos escritórios.

Não é um sistema único para um único cliente.
É um produto — uma base profissional que será instalada para vários advogados.

---

## Ambiente de desenvolvimento

### Duas CLIs trabalhando em paralelo

Este projeto é desenvolvido simultaneamente por duas ferramentas de IA:

- **Claude Code** — esta ferramenta
- **Codex** — CLI da OpenAI

As duas podem mexer no mesmo repositório em momentos diferentes.

Regras para evitar conflito:

- Nunca iniciar trabalho em uma issue sem verificar se ela já foi tocada por outra CLI
- O estado atual do código é sempre a fonte de verdade — não assuma nada, leia os arquivos
- Antes de criar ou modificar um arquivo, verificar se ele já existe e está diferente do esperado
- Commits devem ser atômicos e descritivos para que ambas as CLIs consigam entender o histórico

### Supabase MCP

O Supabase MCP está configurado neste ambiente.

Isso significa que Claude Code pode:
- Verificar tabelas e schema diretamente
- Rodar migrations
- Checar dados reais antes de escrever código

Use antes de implementar qualquer integração com banco. Não escreva código às cegas.

### Credenciais

Credenciais reais estão em `apps/web/.env.local` (não versionado).
O arquivo `.env.example` mostra as variáveis necessárias.

Projeto Supabase: `sistema-juridico-base` (ref: `mqntjvkxsrxzymilslhk`)

---

## Modelo de negócio

### Para cada cliente advogado

Quando um novo advogado contratar o sistema:

1. Clonar este repositório base
2. Alterar `apps/web/src/branding/default/brand.ts` com dados do cliente
3. Trocar logo em `apps/web/public/branding/default/logo.png`
4. Criar novo projeto no Supabase
5. Rodar `supabase/schema.sql` no projeto novo
6. Preencher `.env.local` com credenciais do projeto novo
7. Criar deploy na Vercel apontando para o repositório do cliente
8. Conectar domínio do cliente se houver

Cada cliente terá:
- Repositório separado (ou fork da base)
- Projeto Supabase separado (dados isolados)
- Deploy Vercel separado

Isso garante isolamento total de dados entre clientes.

### O que é compartilhado

- O código-base (template evoluído neste repositório)
- O schema do banco (mesma estrutura para todos)
- Os componentes e a lógica de negócio central

### O que é por cliente

- Branding (nome, logo, cores, textos)
- Banco de dados (Supabase separado)
- Deploy (URL e domínio próprios)

---

## Workflow de desenvolvimento

O projeto segue o ciclo:

```
spec → break → plan → execute
```

Nunca implementar sem spec e issue documentada.

### Quando Claude Code recebe uma tarefa

1. Ler a issue correspondente em `issues/`
2. Ler os arquivos afetados antes de mexer em qualquer coisa
3. Usar Supabase MCP para verificar estado real do banco quando relevante
4. Implementar somente o que está no escopo da issue
5. Não criar arquivos além dos previstos na issue
6. Não refatorar o que não foi pedido

---

## Stack

- `apps/web` — Next.js 15 + React 19 + TypeScript
- `supabase/` — PostgreSQL via Supabase
- Deploy — Vercel
- Worker futuro — VPS Hostinger (apenas para PJe e automações pesadas)

### Princípio arquitetural central

**Thin Client, Fat Server.**

O frontend nunca acessa o Supabase diretamente com lógica crítica.
Todo acesso ao banco passa pela camada server-side do Next.js (Server Actions ou Route Handlers).
Chaves secretas ficam apenas no servidor.

---

## Módulos do MVP

| Módulo | Issue | Status |
|---|---|---|
| Foundation / App Shell | 001 | Implementado com mock |
| Dashboard | 002 | Implementado com mock |
| Clientes | 003 | Implementado com mock |
| Processos | 004 | Implementado com mock |
| Financeiro | 005 | Implementado com mock |
| Importação PJe | 006 | Fundação definida |

Próximo passo: conectar cada módulo ao Supabase real, substituindo os mocks.
Ordem recomendada: Clientes → Processos → Financeiro → Dashboard (depende dos anteriores).

---

## Convenções

- Pastas: kebab-case
- Arquivos de módulo: kebab-case
- Componentes React: PascalCase
- Funções: camelCase
- Banco de dados: snake_case
- CSS: classes semânticas no `globals.css`, sem biblioteca externa de UI

---

## O que não fazer

- Não usar Tailwind (o projeto usa CSS próprio em `globals.css`)
- Não instalar bibliotecas de componentes (shadcn, MUI, etc.) sem decisão explícita
- Não criar multi-tenant agora — a estratégia atual é um deploy por cliente
- Não mover lógica de negócio para o frontend
- Não expor `SUPABASE_SERVICE_ROLE_KEY` no cliente
