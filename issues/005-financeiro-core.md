# Issue 005 - Financeiro Core

## Origem

Derivada de `specs/mvp-core.md`.

## Objetivo

Criar o módulo financeiro do MVP.

## Resultado esperado

- listagem de lançamentos
- cadastro de entrada e saída
- resumo financeiro

## Dependência

- depende da Issue 001
- pode vincular a clientes e processos

---

## Plan

### Objetivo da execução

Criar o módulo financeiro com resumo, listagem e cadastro de lançamentos.

### Happy Path

1. usuário entra em `Financeiro`
2. vê resumo de entradas, saídas e pendências
3. vê lista de lançamentos
4. filtra por tipo
5. clica em `Novo lançamento`
6. escolhe se é entrada ou saída
7. informa valor, descrição, data e status
8. salva e o lançamento aparece na lista

### Edge Cases

- sem lançamentos
- filtro sem resultado
- lançamento sem vínculo com cliente ou processo
- valor zero

### Error Scenarios

- tentar salvar sem descrição
- tentar salvar sem valor
- tentar salvar sem data

Resposta esperada:

- mensagem clara para o usuário
- formulário não fecha com dados obrigatórios faltando
- tela continua estável

### Decisão técnica

Nesta issue, o módulo financeiro funcionará com estado local, mas com estrutura preparada para troca futura por Supabase.

### Arquivos a criar

- `apps/web/src/modules/financeiro/types.ts`
- `apps/web/src/modules/financeiro/data/mock-lancamentos.ts`
- `apps/web/src/modules/financeiro/components/financeiro-workspace.tsx`
- `apps/web/src/modules/financeiro/components/financeiro-table.tsx`
- `apps/web/src/modules/financeiro/components/lancamento-form-panel.tsx`

### Arquivos a modificar

- `apps/web/src/app/(private)/financeiro/page.tsx`
- `apps/web/src/app/globals.css`

### Critério de pronto

- resumo financeiro funcional
- listagem de lançamentos funcional
- filtro por tipo funcional
- cadastro visual funcional
- módulo isolado e pronto para futura integração com Supabase
