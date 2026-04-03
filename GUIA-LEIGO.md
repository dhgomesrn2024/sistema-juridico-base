# Guia Simples

Este arquivo explica o projeto novo em linguagem simples.

## O que é cada parte

### `GitHub`

É onde o código fica salvo com histórico.

Pense como:

- backup profissional
- histórico de mudanças
- lugar central do projeto

### `Vercel`

É onde o site vai ficar publicado.

Pense como:

- a hospedagem da parte visual do sistema
- o lugar onde o cliente acessa o sistema pela internet

### `Supabase`

É onde os dados vão ficar guardados.

Pense como:

- o banco de dados online
- onde ficam clientes, processos e financeiro

### `VPS`

É um servidor mais "livre" e mais avançado.

Você provavelmente só vai usar quando precisar de:

- robôs
- automações longas
- tarefas que ficam rodando o tempo inteiro

## O que foi criado agora

Foi criada uma base nova chamada `novo-sistema-base`.

Ela já tem:

- estrutura do projeto
- páginas iniciais
- menu lateral
- cabeçalho
- ligação preparada para Supabase
- schema inicial do banco

## O que ainda não foi feito

Ainda não ligamos dados reais.

Ou seja:

- a cara do sistema já começou
- a estrutura já está organizada
- mas o banco ainda não está conectado de verdade

## Ordem recomendada daqui pra frente

1. criar repositório no GitHub
2. subir esse projeto para o GitHub
3. criar projeto no Supabase
4. colocar as variáveis no projeto
5. criar deploy na Vercel
6. começar as próximas issues

## Guias complementares

- `GUIA-GITHUB-LEIGO.md` → explica onde o código do sistema fica guardado
- `GUIA-SUPABASE-LEIGO.md` → explica o banco do sistema de forma simples
- `GUIA-VERCEL-LEIGO.md` → explica como o sistema vai para a internet
- `GUIA-VPS-HOSTINGER-LEIGO.md` → explica como pensar a VPS da Hostinger no seu projeto
- `PLANO-DE-IMPLANTACAO.md` → junta tudo em ordem prática para implantação cliente por cliente
- `GUIA-BRANDING-LEIGO.md` → explica como trocar logo, cores, barra e rodapé por cliente

## Regra mais importante

Não vamos mais crescer em cima do sistema antigo.

O novo projeto será a base profissional daqui para frente.

## Decisão de infraestrutura neste momento

Vamos trabalhar assim:

- a conta principal de infraestrutura será sua
- cada cliente terá um projeto separado no Supabase
- cada cliente terá um deploy separado do sistema

Isso significa que:

- você mantém o controle técnico
- os dados de um cliente não se misturam com os de outro
- depois poderemos migrar para infraestrutura própria do cliente, se fizer sentido
