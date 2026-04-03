# Spec: MVP Core Jurídico

## Objetivo

Criar um novo sistema jurídico do zero, limpo e modular, com foco inicial em quatro áreas principais:

- Dashboard
- Clientes
- Processos
- Financeiro

## Público-alvo inicial

- advogado individual
- pequeno escritório

## Objetivo de negócio

Servir como base reaproveitável para futuros sistemas com visuais diferentes, mas com a mesma lógica principal.

## Estratégia técnica do produto

Este MVP será tratado como um template profissional para replicação por cliente.

Diretriz inicial:

- código-base único
- identidade visual trocável
- deploy separado por cliente
- banco separado por cliente

Stack-alvo desta base:

- Next.js
- Supabase
- Vercel
- GitHub

Opcional no futuro:

- VPS para workers e automações pesadas

Decisão atual do projeto:

- a importação PJe será feita com apoio de VPS

## Regras do MVP

- começar simples
- evitar funcionalidades que não sejam essenciais
- manter a base pequena e organizada
- deixar pronto para crescimento por módulos

## Páginas do MVP

### 1. Dashboard

Deve mostrar:

- quantidade total de clientes
- quantidade total de processos
- quantidade de processos ativos
- total financeiro recebido
- total financeiro pendente
- resumo recente de movimentação financeira

### 2. Clientes

Deve permitir:

- listar clientes
- buscar por nome, CPF, telefone ou e-mail
- cadastrar cliente
- editar cliente
- ver dados principais do cliente

Campos mínimos:

- nome
- cpf
- telefone
- email
- endereco
- cidade
- estado
- observacoes

### 3. Processos

Deve permitir:

- listar processos
- buscar por número ou cliente
- cadastrar processo
- editar processo
- vincular processo a cliente

Campos mínimos:

- numero_processo
- cliente_id
- titulo
- area
- status
- data_abertura
- observacoes

Status iniciais:

- ativo
- encerrado
- suspenso

### 4. Financeiro

Deve permitir:

- listar lançamentos
- cadastrar lançamento
- filtrar por tipo
- mostrar resumo de entradas e saídas

Campos mínimos do lançamento:

- tipo (`entrada` ou `saida`)
- descricao
- valor
- data_lancamento
- cliente_id opcional
- processo_id opcional
- status (`pendente` ou `pago`)
- observacoes

## Componentes necessários

- App Shell
- Sidebar
- Header
- Card de métrica
- Tabela padrão
- Formulário padrão
- Modal padrão
- Campo de busca
- Filtros simples

## Behaviors

### Dashboard

- carregar métricas ao abrir a tela
- mostrar estados vazios quando não houver dados

### Clientes

- criar cliente
- editar cliente
- buscar cliente

### Processos

- criar processo
- editar processo
- filtrar processo por status

### Financeiro

- criar lançamento
- listar entradas e saídas
- calcular totais automaticamente

## Não faz parte desta fase

- autenticação avançada
- multi-tenant completo
- integrações com tribunal
- geração de documentos
- notificações automáticas
- workflows complexos

## Funcionalidade próxima após o MVP core

### Importação inicial do PJe

Depois do núcleo inicial, a próxima funcionalidade estratégica será a importação de processos via extrator PJe.

Objetivo:

- ajudar o advogado a migrar para o sistema sem cadastrar tudo manualmente

Estratégia:

- extrator roda em serviço separado
- saída normalizada vira entrada do sistema
- usuário revisa antes de confirmar a importação

## Critérios de qualidade

- código pequeno e organizado
- módulos independentes
- frontend sem lógica crítica
- camada server-side com regras centrais
- interface simples para usuário não técnico
