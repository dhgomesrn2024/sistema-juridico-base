# Issue 002 - Dashboard Core

## Origem

Derivada de `specs/mvp-core.md`.

## Objetivo

Criar o módulo de dashboard do MVP.

## Resultado esperado

- cards de resumo
- área para visão geral
- estado vazio quando não houver dados

## Dependência

- depende da Issue 001

---

## Plan

### Objetivo da execução

Criar o primeiro módulo real do novo sistema: um dashboard simples, profissional e fácil de entender.

### Happy Path

1. usuário entra em `Dashboard`
2. vê cartões com números principais do escritório
3. vê uma seção de visão geral
4. vê uma lista simples de movimentações recentes
5. se não houver dados reais ainda, o sistema mostra conteúdo inicial amigável

### Edge Cases

- sem dados no banco
- conexão com Supabase ainda não configurada
- algum campo financeiro vindo nulo

### Error Scenarios

- falha ao carregar dados do dashboard
- Supabase indisponível

Resposta esperada:

- a tela não quebra
- mostrar dados vazios ou fallback
- manter leitura simples para o usuário

### Decisão técnica

Nesta issue, o módulo será preparado para Supabase, mas usará uma função de dados desacoplada.

Isso permite:

- trocar mock por consulta real depois
- manter o dashboard isolado
- evitar espalhar lógica pela página

### Arquivos a criar

- `apps/web/src/modules/dashboard/types.ts`
- `apps/web/src/modules/dashboard/data/get-dashboard-summary.ts`
- `apps/web/src/modules/dashboard/components/metric-card.tsx`
- `apps/web/src/modules/dashboard/components/recent-activity.tsx`

### Arquivos a modificar

- `apps/web/src/app/(private)/dashboard/page.tsx`

### Critério de pronto

- dashboard modularizado
- página usando componentes do módulo
- texto simples e profissional
- estrutura pronta para ligar no Supabase nas próximas issues
