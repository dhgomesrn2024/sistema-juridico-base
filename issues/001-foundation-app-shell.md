# Issue 001 - Foundation App Shell

## Origem

Derivada de `specs/mvp-core.md`.

## Objetivo

Criar a fundação visual e estrutural do novo sistema.

## Resultado esperado

- layout principal pronto
- navegação lateral pronta
- cabeçalho pronto
- páginas vazias iniciais para dashboard, clientes, processos e financeiro
- base de componentes reutilizáveis pronta para crescimento

## Escopo

- shell da aplicação
- rotas principais do MVP
- tema base
- pasta modular inicial

## Fora de escopo

- regras de negócio completas
- integração real com banco
- CRUD definitivo

---

## Plan

### Objetivo da execução

Criar a base limpa do projeto novo, sem reaproveitar a bagunça do sistema antigo.

### Stack proposta

- `apps/web`: Next.js + TypeScript
- `supabase`: PostgreSQL + auth futura + storage futuro
- `vercel`: deploy principal
- `github`: versionamento
- `apps/worker`: reservado para futura automação em VPS

Motivo:

- profissional para entrega a cliente
- rápida para publicar
- fácil de replicar por advogado
- pronta para crescer com segurança

### Happy Path

1. usuário abre o sistema
2. vê menu lateral com os 4 módulos
3. clica em cada módulo e entra em uma página própria
4. cada página já tem layout base, título e área de conteúdo
5. frontend conversa com camada server-side segura
6. camada segura conversa com Supabase

### Edge Cases

- rota inexistente deve cair em página simples de "não encontrado"
- Supabase indisponível deve mostrar mensagem amigável no frontend
- páginas sem dados devem mostrar estado vazio, não tela quebrada
- navegação deve funcionar mesmo sem registros cadastrados

### Error Scenarios

- falha ao carregar dados
- resposta inválida do servidor
- recurso ainda não implementado

Resposta esperada:

- mensagem clara ao usuário
- log técnico na camada server-side
- sem travar a interface inteira

### Banco de dados inicial

Nesta issue, só definir as tabelas-base no Supabase.

#### Tabela `clientes`

- `id`
- `nome`
- `cpf`
- `telefone`
- `email`
- `endereco`
- `cidade`
- `estado`
- `observacoes`
- `created_at`
- `updated_at`

#### Tabela `processos`

- `id`
- `cliente_id`
- `numero_processo`
- `titulo`
- `area`
- `status`
- `data_abertura`
- `observacoes`
- `created_at`
- `updated_at`

#### Tabela `lancamentos_financeiros`

- `id`
- `tipo`
- `descricao`
- `valor`
- `data_lancamento`
- `status`
- `cliente_id`
- `processo_id`
- `observacoes`
- `created_at`
- `updated_at`

### Estrutura de pastas alvo da execução

```text
novo-sistema-base/
  apps/
    web/
    worker/
  supabase/
  references/
  specs/
  issues/
```

### Arquivos a criar

#### Projeto raiz

- `novo-sistema-base/package.json`
- `novo-sistema-base/.gitignore`

#### Frontend / camada server-side

- `novo-sistema-base/apps/web/package.json`
- `novo-sistema-base/apps/web/tsconfig.json`
- `novo-sistema-base/apps/web/next.config.ts`
- `novo-sistema-base/apps/web/src/app/layout.tsx`
- `novo-sistema-base/apps/web/src/app/page.tsx`
- `novo-sistema-base/apps/web/src/app/globals.css`
- `novo-sistema-base/apps/web/src/app/(private)/dashboard/page.tsx`
- `novo-sistema-base/apps/web/src/app/(private)/clientes/page.tsx`
- `novo-sistema-base/apps/web/src/app/(private)/processos/page.tsx`
- `novo-sistema-base/apps/web/src/app/(private)/financeiro/page.tsx`
- `novo-sistema-base/apps/web/src/components/layout/app-shell.tsx`
- `novo-sistema-base/apps/web/src/components/layout/sidebar.tsx`
- `novo-sistema-base/apps/web/src/components/layout/header.tsx`
- `novo-sistema-base/apps/web/src/lib/supabase/server.ts`
- `novo-sistema-base/apps/web/src/lib/supabase/client.ts`

#### Supabase

- `novo-sistema-base/supabase/schema.sql`
- `novo-sistema-base/supabase/README.md`

#### Worker futuro

- `novo-sistema-base/apps/worker/README.md`

### Arquivos a modificar

- nenhum, porque a proposta é começar limpo

### Critério de pronto da issue

- novo projeto separado do legado
- frontend sobe com 4 páginas base
- integração-base com Supabase preparada
- banco inicial documentado
- estrutura pronta para receber issues 002 a 005
