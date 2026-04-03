# Issue 004 - Processos Core

## Origem

Derivada de `specs/mvp-core.md`.

## Objetivo

Criar o módulo de processos do MVP.

## Resultado esperado

- listagem
- busca
- cadastro
- edição
- filtro por status

## Dependência

- depende da Issue 001
- usa clientes como vínculo

---

## Plan

### Objetivo da execução

Criar o módulo de processos com listagem, busca, criação, edição e filtro por status.

### Happy Path

1. usuário entra em `Processos`
2. vê lista de processos existentes
3. usa busca por número, cliente ou título
4. usa filtro por status
5. clica em `Novo processo`
6. preenche o formulário e vincula a um cliente
7. salva e o processo aparece na lista
8. pode editar um processo já existente

### Edge Cases

- lista vazia
- busca sem resultado
- processo sem observações
- cliente ainda não selecionado

### Error Scenarios

- tentativa de salvar sem número do processo
- tentativa de salvar sem cliente vinculado
- tentativa de salvar sem título

Resposta esperada:

- mensagem clara para o usuário
- formulário não fecha com dados obrigatórios faltando
- página continua estável

### Decisão técnica

Nesta issue, o módulo de processos será funcional com estado local, preparado para futura troca por Supabase.

### Arquivos a criar

- `apps/web/src/modules/processos/types.ts`
- `apps/web/src/modules/processos/data/mock-processos.ts`
- `apps/web/src/modules/processos/components/processos-workspace.tsx`
- `apps/web/src/modules/processos/components/processos-table.tsx`
- `apps/web/src/modules/processos/components/processo-form-panel.tsx`

### Arquivos a modificar

- `apps/web/src/app/(private)/processos/page.tsx`

### Critério de pronto

- processos listados
- busca funcionando
- filtro por status funcionando
- cadastro visual funcionando
- edição visual funcionando
- vínculo com cliente já representado no módulo
