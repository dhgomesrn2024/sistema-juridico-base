# Guia Vercel Para Leigo

Este guia explica a `Vercel` de forma simples, pensando no seu uso prático com clientes.

## 1. O que é a Vercel

Pense na `Vercel` como o lugar onde o sistema fica publicado na internet.

Em linguagem simples:

- `GitHub` guarda o código
- `Vercel` coloca o sistema no ar

## 2. O que ela faz no seu projeto

No seu caso, a Vercel vai servir para:

- publicar a interface do sistema
- atualizar o site quando o código mudar
- manter um endereço para cada cliente

## 3. Relação entre GitHub e Vercel

Isso é o ponto mais importante.

O fluxo normal é:

1. você sobe o código no `GitHub`
2. conecta o repositório na `Vercel`
3. a `Vercel` publica o sistema

Pense assim:

- GitHub = armário do código
- Vercel = vitrine do sistema

## 4. Por que faz sentido para você

Porque você quer:

- entregar sistemas para advogados
- subir rápido
- manter padrão profissional
- ter um deploy por cliente

## 5. O que é deploy

`Deploy` é o ato de colocar o sistema no ar.

Em palavras simples:

- no seu computador o sistema está em desenvolvimento
- depois do deploy ele fica acessível pela internet

## 6. Como você vai usar

Estratégia recomendada para você:

- 1 cliente = 1 projeto na Vercel
- 1 cliente = 1 Supabase separado
- mesmo código-base = sistemas diferentes com identidade visual diferente

## 7. O que você precisa fazer na prática

Você só precisa aprender o básico:

1. criar conta
2. conectar ao GitHub
3. importar o projeto
4. configurar as variáveis do ambiente
5. publicar

## 8. Criando conta

Você entra no site da Vercel e cria sua conta.

O mais comum é entrar usando a conta do GitHub.

## 9. Importando o projeto

Depois de entrar:

1. clique em `Add New`
2. escolha `Project`
3. selecione o repositório no GitHub
4. importe o projeto

## 10. O que a Vercel vai pedir

Ela normalmente vai pedir:

- qual pasta é o projeto
- quais variáveis de ambiente existem

No nosso caso, isso será importante principalmente para o `Supabase`.

## 11. O que são variáveis de ambiente

São informações que o sistema precisa para funcionar, mas que não devem ficar escritas diretamente no código.

Exemplo:

- URL do Supabase
- chave pública do Supabase
- chave segura do Supabase

## 12. Onde isso entra

No nosso projeto novo, essas informações aparecem no arquivo:

- `novo-sistema-base/.env.example`

Na Vercel, você vai colocar essas mesmas informações no painel do projeto.

## 13. O que acontece depois do deploy

Depois que a Vercel publica, ela gera um endereço.

Exemplo de ideia:

- `cliente-x.vercel.app`

Depois, se quiser, você pode usar domínio próprio.

## 14. Como isso funciona com clientes

No seu modelo atual, o mais saudável é:

- cada cliente com um projeto separado na Vercel

Isso ajuda em:

- organização
- isolamento
- suporte
- atualização independente

## 15. O que você ganha com isso

- deploy rápido
- padrão profissional
- menos dor de cabeça
- facilidade de manutenção

## 16. O que você não precisa aprender agora

Você não precisa dominar agora:

- CDN
- edge functions
- observabilidade avançada
- otimizações finas

Primeiro o importante é publicar o sistema.

## 17. Ordem recomendada para você

### Passo 1

Criar conta na Vercel

### Passo 2

Conectar sua conta do GitHub

### Passo 3

Importar o projeto novo

### Passo 4

Colocar as variáveis do Supabase

### Passo 5

Publicar

## 18. Como isso conversa com o resto

Pense assim:

- `GitHub` = salva o código
- `Vercel` = publica o sistema
- `Supabase` = salva os dados
- `VPS` = roda o extrator do PJe

## 19. Regra simples para o seu caso

Sempre pense:

- um cliente real = um deploy separado

Isso evita confusão e te deixa trabalhar de forma mais profissional.

## 20. Resumo final

Você não precisa ver a Vercel como algo complicado.

Pense só nisso:

- você cria o sistema
- salva no GitHub
- a Vercel coloca no ar

Isso já é o suficiente para começar com segurança.

