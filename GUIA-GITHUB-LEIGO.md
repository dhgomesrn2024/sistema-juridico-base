# Guia GitHub Para Leigo

Este guia explica o `GitHub` de um jeito simples, pensando no seu uso real com clientes.

## 1. O que é o GitHub

Pense no `GitHub` como o lugar onde o código do sistema fica guardado com histórico.

Em linguagem simples, ele serve para:

- guardar o projeto na nuvem
- evitar perder código
- acompanhar mudanças
- voltar atrás se algo der errado
- organizar versões para clientes diferentes

## 2. O que é o Git

`Git` é o sistema que controla as mudanças do projeto.

`GitHub` é o site onde esse histórico fica salvo.

Pense assim:

- `Git` = motor de versionamento
- `GitHub` = garagem onde esse histórico fica guardado

## 3. Por que isso é importante para você

No seu modelo de negócio, o GitHub ajuda a:

- ter uma base principal do sistema
- criar versões para cada cliente
- manter histórico profissional
- não depender de arquivos soltos no computador

## 4. Como você vai usar

O uso mais saudável para você será:

- 1 repositório principal para a base do produto
- depois, a partir dessa base, adaptar para cada cliente

## 5. O que é um repositório

Repositório é a pasta principal do projeto no GitHub.

Pense como:

- a casa oficial do código

## 6. O que significa versionar

Versionar é guardar o histórico das mudanças.

Exemplo:

- hoje você cria a tela de clientes
- amanhã cria a tela de processos
- depois arruma um erro

Com GitHub, tudo isso fica registrado.

## 7. O que é commit

`Commit` é como tirar uma foto do projeto naquele momento.

Exemplo de pensamento:

- “terminei o dashboard” → vira um commit
- “adicionei o módulo de clientes” → vira outro commit

## 8. O que é branch

`Branch` é um caminho separado para trabalhar sem bagunçar a base principal.

No começo, você não precisa complicar muito.

Pode pensar assim:

- branch principal = versão oficial do sistema
- branch secundária = área de teste

## 9. Como isso entra no seu modelo de clientes

Estratégia recomendada:

- manter a base principal no GitHub
- quando fechar cliente, partir dessa base

Você pode fazer isso de dois jeitos:

### Jeito 1 — mais simples no começo

- um repositório principal
- clonar localmente para cada cliente

### Jeito 2 — mais profissional depois

- um repositório principal do produto
- um repositório separado por cliente

## 10. Minha recomendação para você agora

No começo:

- 1 repositório principal para a base
- clientes reais podem ter um repositório separado quando o projeto estiver mais maduro

## 11. O que você precisa fazer no GitHub

Você só precisa aprender o básico:

1. criar conta
2. criar repositório
3. enviar o projeto para lá
4. continuar salvando as mudanças

## 12. Criando a conta

Você entra no site do GitHub e cria sua conta.

Se já tiver, ótimo.

## 13. Criando o repositório

Depois de entrar:

1. clique em `New repository`
2. escolha um nome, por exemplo:
   - `sistema-juridico-base`
3. deixe como privado, se quiser manter fechado
4. crie o repositório

## 14. O que significa público ou privado

### Público

Qualquer pessoa pode ver o código.

### Privado

Só você e quem você autorizar podem ver.

Para o seu caso, o mais comum é:

- **privado**

## 15. O que você ganha com isso

- segurança
- histórico
- organização
- aparência profissional
- facilidade para deploy depois na Vercel

## 16. Relação entre GitHub e Vercel

Isso é muito importante:

- você sobe o código no GitHub
- a Vercel lê esse código
- e publica o sistema

Em linguagem simples:

- GitHub guarda
- Vercel publica

## 17. Ordem recomendada para você

### Passo 1

Criar conta no GitHub

### Passo 2

Criar repositório privado da base

### Passo 3

Subir `novo-sistema-base` para esse repositório

### Passo 4

Depois ligar esse repositório à Vercel

## 18. O que você não precisa aprender agora

Você não precisa dominar agora:

- merge complicado
- pull request complexo
- actions avançadas
- workflows avançados

Tudo isso pode vir depois.

## 19. Regra simples para você seguir

Sempre que fizer uma mudança importante no sistema, pense:

- “isso já merece ser salvo no histórico?”

Se a resposta for sim, vale um commit.

## 20. Resumo final

Pense assim:

- `GitHub` = lugar onde o código fica salvo com histórico
- `Vercel` = lugar onde o sistema vai para a internet
- `Supabase` = lugar onde os dados ficam salvos
- `VPS` = lugar do extrator PJe e automações pesadas

Se você entender isso, já está trabalhando de forma muito mais profissional do que a maioria dos iniciantes.

