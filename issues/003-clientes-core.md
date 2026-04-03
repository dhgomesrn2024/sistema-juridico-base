# Issue 003 - Clientes Core

## Origem

Derivada de `specs/mvp-core.md`.

## Objetivo

Criar o módulo de clientes do MVP.

## Resultado esperado

- listagem
- busca
- cadastro
- edição

## Dependência

- depende da Issue 001

---

## Plan

### Objetivo da execução

Criar o primeiro módulo operacional do sistema, permitindo visualizar, buscar, cadastrar e editar clientes.

### Happy Path

1. usuário entra em `Clientes`
2. vê lista inicial de clientes
3. usa a busca para filtrar por nome, CPF, telefone ou e-mail
4. clica em `Novo cliente` e preenche o formulário
5. salva e o cliente aparece na lista
6. clica em `Editar` em um cliente existente
7. altera os dados e salva

### Edge Cases

- lista vazia
- busca sem resultado
- campos opcionais vazios
- CPF repetido no futuro

### Error Scenarios

- tentativa de salvar sem nome
- tentativa de salvar sem nenhuma informação mínima de contato no futuro

Resposta esperada:

- mensagens simples para o usuário
- formulário não fecha se faltar dado essencial
- tela continua estável

### Decisão técnica

Nesta issue, o módulo de clientes será funcional na interface usando estado local controlado.

Depois, trocaremos a fonte local por Supabase sem reescrever a tela.

### Arquivos a criar

- `apps/web/src/modules/clientes/types.ts`
- `apps/web/src/modules/clientes/data/mock-clientes.ts`
- `apps/web/src/modules/clientes/components/clientes-workspace.tsx`
- `apps/web/src/modules/clientes/components/clientes-table.tsx`
- `apps/web/src/modules/clientes/components/cliente-form-panel.tsx`

### Arquivos a modificar

- `apps/web/src/app/(private)/clientes/page.tsx`
- `apps/web/src/app/globals.css`

### Critério de pronto

- clientes listados
- busca funcionando
- cadastro visual funcionando
- edição visual funcionando
- módulo isolado e pronto para futura integração com Supabase
