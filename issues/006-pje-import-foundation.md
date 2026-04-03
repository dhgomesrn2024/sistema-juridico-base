# Issue 006 - PJe Import Foundation

## Origem

Derivada de `specs/pje-import.md`.

## Objetivo

Criar a fundação do módulo de importação PJe no novo sistema.

## Resultado esperado

- área de importação PJe prevista no produto
- modelo de dados para importação
- fluxo inicial pensado para arquivo normalizado
- arquitetura separando sistema principal e worker em VPS

## Dependência

- depende do núcleo inicial do sistema
- usa o extrator externo como fonte de dados

---

## Plan

### Objetivo da execução

Criar a fundação do fluxo de importação sem ainda automatizar toda a execução do extrator.

### Primeira versão escolhida

Versão 1 do módulo:

- importação por arquivo `processos_normalizados.json`
- revisão antes de salvar
- estrutura pronta para depois conectar à VPS

### Happy Path

1. usuário entra na área de importação PJe
2. envia arquivo normalizado
3. sistema lê o conteúdo
4. mostra prévia da importação
5. usuário confirma
6. dados são preparados para virar clientes e processos

### Edge Cases

- arquivo vazio
- arquivo inválido
- campos faltando
- processo repetido

### Error Scenarios

- JSON malformado
- campos obrigatórios ausentes
- arquivo enviado no formato errado

### Arquivos previstos para esta linha futura

- `apps/web/src/modules/pje-import/...`
- `apps/worker/...`
- `supabase/...` para tabelas de importação

### Critério de pronto desta fundação

- arquitetura definida
- spec criada
- issue pronta para implementação futura
