# Plano de Implantação

Este documento junta tudo em uma ordem prática para você operar o projeto sem se perder.

Ele foi pensado para o seu modelo atual:

- você é dono da infraestrutura principal
- cada cliente terá um projeto separado no Supabase
- cada cliente terá um deploy separado
- a VPS da Hostinger ficará para o extrator PJe e automações pesadas

---

## 1. Visão geral da arquitetura

Pense assim:

- `GitHub` = guarda o código
- `Vercel` = publica o sistema
- `Supabase` = guarda os dados
- `VPS Hostinger` = roda o extrator PJe e tarefas pesadas

Resumo simples:

- sistema principal fica leve
- banco fica organizado
- robô pesado fica separado

---

## 2. Modelo operacional escolhido

### Regra principal

- 1 cliente = 1 projeto Supabase
- 1 cliente = 1 projeto Vercel
- mesma base de código = vários clientes

### O que isso significa na prática

Você não vai criar um sistema novo do zero para cada cliente.

Você vai:

1. usar a mesma base principal
2. adaptar visual e configurações do cliente
3. criar banco separado
4. criar deploy separado

---

## 3. Ordem correta de implantação

### Etapa 1 — Base do produto

Objetivo:

- manter a base principal limpa e organizada

Checklist:

- manter o projeto em `novo-sistema-base`
- manter o repositório principal no GitHub
- seguir `spec`, `break`, `plan` e `execute`

### Etapa 2 — Cliente novo fechado

Quando entrar um cliente novo:

1. criar uma cópia de trabalho da base
2. ajustar identidade visual do cliente
3. criar projeto Supabase novo para esse cliente
4. criar projeto Vercel novo para esse cliente
5. configurar domínio, se houver

### Etapa 3 — Importação inicial do PJe

1. rodar extrator na VPS
2. gerar `processos_normalizados.json`
3. enviar arquivo pela área de importação do sistema
4. revisar prévia
5. confirmar importação

### Etapa 4 — Entrega operacional

1. testar telas principais
2. validar banco do cliente
3. validar deploy do cliente
4. validar importação inicial
5. entregar acesso

---

## 4. Fluxo de infraestrutura por cliente

### Para cada cliente você cria

#### GitHub

No começo, pode manter tudo no repositório principal da base.

Mais tarde, se quiser, pode criar repositório próprio por cliente.

#### Supabase

Criar um projeto novo.

Exemplo de pensamento:

- `advogado-joao-db`
- `escritorio-maria-db`

#### Vercel

Criar um projeto novo apontando para a base daquele cliente.

Exemplo:

- `advogado-joao-app`
- `escritorio-maria-app`

#### VPS Hostinger

Não precisa criar uma VPS por cliente neste momento.

Pode usar a mesma VPS sua, desde que:

- organize as pastas por cliente
- não misture arquivos
- mantenha controle das execuções

---

## 5. Fluxo técnico resumido

### Desenvolvimento

1. você altera o sistema base
2. salva no GitHub

### Publicação

1. a Vercel publica o projeto do cliente

### Banco

1. o Supabase do cliente guarda os dados

### Importação PJe

1. a VPS roda o extrator
2. o sistema recebe o arquivo

---

## 6. O que fazer primeiro na prática

Se você fosse começar hoje do zero, a ordem mais segura seria:

### Passo 1

Criar conta e repositório no GitHub

### Passo 2

Criar conta e projeto no Supabase

### Passo 3

Rodar o schema inicial do banco

### Passo 4

Criar conta/projeto na Vercel

### Passo 5

Conectar Vercel ao GitHub

### Passo 6

Colocar as variáveis do Supabase na Vercel

### Passo 7

Preparar a VPS da Hostinger para o extrator PJe

---

## 7. Variáveis e dados que você vai precisar guardar

### Do Supabase

- Project URL
- anon public key
- service role key

### Da Vercel

- nome do projeto
- domínio publicado

### Da VPS Hostinger

- IP do servidor
- usuário SSH
- senha ou chave SSH

### Regra importante

Esses dados precisam ficar organizados por cliente.

Sugestão prática:

- uma pasta ou documento interno por cliente

---

## 8. Estrutura operacional recomendada por cliente

Você pode pensar assim:

```text
Cliente X
  - nome do projeto Supabase
  - URL do projeto Supabase
  - nome do projeto Vercel
  - domínio
  - pasta de saída da importação PJe
  - status da implantação
```

---

## 9. Fluxo de implantação de um cliente real

### Exemplo simples

1. cliente fecha com você
2. você cria projeto Supabase dele
3. você cria projeto Vercel dele
4. aplica identidade visual dele
5. roda extrator PJe na VPS
6. importa os processos
7. revisa tudo
8. entrega o sistema funcionando

---

## 10. O que não fazer agora

Para não complicar cedo demais, não fazer agora:

- multi-tenant completo
- banco compartilhado entre clientes
- automação total do PJe direto no painel
- infraestrutura própria por cliente logo de saída

---

## 11. Evolução futura

Quando o produto estiver mais maduro, você pode evoluir para:

- infraestrutura própria do cliente
- automação mais forte entre VPS e sistema
- onboarding mais automático
- painel central de gestão dos seus clientes

Mas isso vem depois.

---

## 12. Regra de ouro

Para agora, a regra é:

- manter simples
- manter separado por cliente
- manter a base limpa
- crescer por etapas

---

## 13. Próximo passo recomendado

Agora, a sequência ideal para você é:

1. GitHub
2. Supabase
3. Vercel
4. VPS Hostinger

Quando você começar a criar essas contas/projetos, eu posso ir te guiando passo a passo.

