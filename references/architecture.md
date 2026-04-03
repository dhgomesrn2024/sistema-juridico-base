# Architecture

## 1. Objetivo do produto

Criar uma base de software jurídico reutilizável para vários advogados e escritórios.

Essa base deve permitir:

- manter a mesma lógica central do sistema
- trocar a aparência visual com baixo esforço
- crescer por módulos, sem virar um projeto confuso
- entregar uma instalação profissional para cada cliente

## 2. Princípios obrigatórios

### Thin Client, Fat Server

O frontend apenas:

- mostra telas
- recebe ações do usuário
- envia intenções
- renderiza respostas

A camada segura do sistema sempre concentra:

- regras de negócio
- validações críticas
- permissões
- consistência de dados
- auditoria futura

Neste projeto, `Supabase` não significa deixar o navegador mandar direto no coração do sistema.

Regra:

- frontend fala com camada segura
- camada segura fala com Supabase
- chaves sensíveis ficam apenas no servidor

### Template first, cliente depois

Este produto será tratado como uma base profissional replicável.

Fluxo recomendado:

1. manter um projeto-base limpo
2. fechar um cliente
3. clonar a base
4. aplicar identidade visual daquele cliente
5. subir banco e deploy separados para aquele cliente

Isso é melhor do que tentar fazer um sistema gigante único logo no começo.

### Isolamento de comportamentos

Cada módulo deve viver isolado.

Exemplo no frontend:

```text
src/modules/clientes/
  list/
  create/
  edit/
```

Exemplo da camada segura:

```text
src/modules/clientes/
  routes/
  service/
  repository/
  schemas/
```

Uma alteração em `clientes` não deve exigir mexer em `processos` ou `financeiro`.

### Segurança

- nunca colocar chave secreta no frontend
- permissões sempre validadas na camada server-side
- frontend nunca será tratado como ambiente confiável

## 3. Escopo do MVP

O MVP inicial terá somente:

- Dashboard
- Clientes
- Processos
- Financeiro

Não entra agora:

- intimações
- documentos avançados
- sistema prisional
- integrações externas complexas
- multiusuário completo

## 4. Stack recomendada

### Recomendação principal para o seu caso

- `GitHub` para versionamento
- `Next.js` no frontend e camada server-side
- `Supabase` para banco, autenticação futura e storage futuro
- `Vercel` para deploy principal
- `VPS` apenas quando houver necessidade real de worker, fila, automação pesada ou serviços longos

### Por que esta é a melhor combinação

Porque você quer:

- criar sistemas para vários advogados
- adaptar visual com rapidez
- instalar para cliente e deixar funcionando
- manter um padrão profissional

Essa combinação entrega:

- velocidade de desenvolvimento
- deploy simples
- banco profissional
- fácil replicação por cliente
- base pronta para crescer com segurança

## 5. Estratégia recomendada por fase

### Fase 1 - Agora

Melhor opção:

- Next.js + Supabase + Vercel + GitHub

### Fase 2 - Crescimento

Adicionar:

- worker em VPS para tarefas longas
- monitoramento
- backup e automações

### Uso confirmado para este projeto

Neste projeto, o uso de `VPS` deixa de ser apenas futuro opcional e passa a ser a estratégia certa para o módulo de importação PJe.

Motivo:

- o extrator usa navegador automatizado
- exige sessão real de login
- depende de Playwright
- não combina bem com ambiente serverless da Vercel

## 6.1. Papel da VPS neste produto

Em linguagem simples:

- `Vercel` hospeda o sistema principal
- `Supabase` guarda os dados
- `VPS` roda os serviços mais pesados e especiais

No nosso caso, a VPS será usada para:

- extrator PJe
- futuras automações longas
- tarefas de importação
- workers de processamento

## 6.2. Regra do módulo PJe

O extrator PJe não deve viver dentro do frontend principal.

Também não deve depender da Vercel para executar a automação.

Ele deve funcionar como um serviço separado, controlado pelo sistema.

Fluxo ideal:

1. advogado pede importação no sistema
2. sistema cria uma solicitação de importação
3. serviço na VPS executa o extrator
4. serviço normaliza os dados
5. sistema mostra prévia da importação
6. advogado confirma
7. sistema salva no banco

### Fase 3 - Escala maior

Reavaliar:

- multi-tenant real
- painel administrativo mestre
- automações por cliente

## 6. Estratégia de cliente

Para o seu modelo atual, a melhor opção não é multi-tenant logo no começo.

Melhor caminho:

- um template principal
- um projeto Supabase por cliente
- um deploy Vercel por cliente
- uma configuração visual por cliente

Vantagens:

- isolamento entre clientes
- menos risco jurídico e operacional
- manutenção mais previsível
- entrega mais simples

### Decisão atual do negócio

Neste momento, a estratégia oficial será:

- desenvolvimento na sua estrutura
- produção usando sua conta principal de infraestrutura
- um projeto Supabase novo para cada cliente
- um deploy novo para cada cliente

Em linguagem simples:

- o cliente ainda não terá a própria infraestrutura
- mas os dados dele ficarão separados dos outros clientes

Isso cria um meio-termo muito saudável:

- você mantém controle operacional
- cada cliente fica isolado
- o sistema continua escalável

Quando o produto amadurecer, será possível evoluir para entrega definitiva com infraestrutura do próprio cliente.

## 7. Arquitetura funcional do MVP

### Dashboard

Mostra números resumidos do sistema:

- total de clientes
- total de processos
- processos ativos
- valores recebidos
- valores pendentes

### Clientes

Permite:

- listar
- buscar
- cadastrar
- editar
- visualizar dados principais

### Processos

Permite:

- listar
- buscar
- cadastrar
- editar
- vincular a cliente
- informar situação processual

### Financeiro

Permite:

- registrar lançamentos
- separar entrada e saída
- ver resumo financeiro
- vincular lançamento a cliente ou processo quando necessário

## 8. Estrutura de pastas alvo

```text
novo-sistema-base/
  references/
    architecture.md
  specs/
    mvp-core.md
  issues/
    001-foundation-app-shell.md
    002-dashboard-core.md
    003-clientes-core.md
    004-processos-core.md
    005-financeiro-core.md
```

Quando começarmos a implementação real, a estrutura sugerida será:

```text
apps/
  web/
  worker/
packages/
  ui/
  shared/
supabase/
```

No futuro próximo, `apps/worker/` será o lugar natural para a lógica do importador PJe do lado do produto.

## 9. Convenções de nomenclatura

- pastas: kebab-case
- arquivos de módulo: kebab-case
- componentes React: PascalCase
- funções: camelCase
- nomes de banco: snake_case

## 10. Design system base

O design deve seguir estes princípios:

- visual profissional
- leitura simples para leigo
- foco em telas administrativas
- consistência entre cards, tabelas e formulários
- tema visual trocável no futuro

Para isso, separar:

- tokens visuais
- layout principal
- componentes reutilizáveis
- módulos de negócio

## 11. Regra de crescimento

Nova funcionalidade só entra quando existir:

1. spec
2. issue quebrada
3. plan aprovado
4. execução limitada ao escopo

Sem isso, não implementar.
