# Guia Supabase Para Leigo

Este guia foi feito para você entender o básico do `Supabase` sem linguagem complicada.

## 1. O que é o Supabase

Pense no `Supabase` como o lugar onde os dados do sistema ficam guardados.

Exemplo:

- cliente cadastrado → fica salvo no Supabase
- processo cadastrado → fica salvo no Supabase
- lançamento financeiro → fica salvo no Supabase

Em resumo:

- o sistema mostra as telas
- o Supabase guarda os dados

## 2. O que você precisa entender

Você não precisa virar especialista em banco de dados agora.

No começo, você só precisa saber fazer 4 coisas:

1. criar uma conta
2. criar um projeto
3. pegar as chaves do projeto
4. usar essas chaves no sistema

## 3. Criando sua conta

Quando você for fazer isso no navegador:

1. entre no site do Supabase
2. clique para criar conta
3. use seu e-mail ou Google

Depois disso, você terá acesso ao painel.

## 4. Criando um projeto

Depois de entrar:

1. clique em `New project`
2. escolha a organização padrão
3. dê um nome para o projeto
4. crie uma senha do banco
5. escolha a região mais próxima do seu público
6. confirme

### Dica importante

Guarde a senha do banco em lugar seguro.

Você pode pensar assim:

- nome do projeto = nome da instalação daquele cliente
- um cliente = um projeto Supabase

Isso é o melhor para o seu modelo atual.

## 5. O que acontece depois

O Supabase cria automaticamente:

- um banco de dados online
- um painel para ver tabelas
- chaves de conexão
- espaço para arquivos no futuro

## 6. Quais informações você vai precisar copiar

Dentro do painel do projeto, você vai procurar:

- `Project URL`
- `anon public key`
- `service role key`

Esses três dados são os principais para o nosso sistema.

## 7. O que significa cada chave

### `Project URL`

É o endereço do seu projeto no Supabase.

Pense como:

- o “endereço do banco”

### `anon public key`

É uma chave pública, usada em partes seguras do frontend quando necessário.

Pense como:

- uma chave de acesso mais limitada

### `service role key`

É uma chave poderosa.

Pense como:

- chave mestra do projeto

## 8. Regra mais importante

### Nunca coloque a `service role key` no frontend

Essa chave deve ficar apenas no lado seguro do sistema.

Em linguagem simples:

- tela do sistema = lugar inseguro
- servidor = lugar seguro

## 9. Onde essas chaves entram no nosso projeto

No projeto novo existe este arquivo:

- `novo-sistema-base/.env.example`

Ele mostra estas variáveis:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

Quando você tiver seu projeto Supabase criado, você vai:

1. copiar esse arquivo
2. criar um arquivo chamado `.env.local` dentro de `novo-sistema-base/apps/web` ou ajustar conforme a configuração do projeto
3. preencher essas variáveis

## 10. O que é tabela

Tabela é como uma planilha organizada.

Exemplo:

### Tabela `clientes`

Cada linha é um cliente.

Colunas podem ser:

- nome
- cpf
- telefone
- email

### Tabela `processos`

Cada linha é um processo.

## 11. O que é schema

Schema é o “desenho do banco”.

No nosso projeto, o desenho inicial está em:

- `novo-sistema-base/supabase/schema.sql`

Esse arquivo diz quais tabelas o banco deve ter.

## 12. Como usar o schema

Depois de criar o projeto Supabase, você vai no painel e procura a área de SQL.

Depois:

1. abre `schema.sql`
2. copia o conteúdo
3. cola no editor SQL do Supabase
4. executa

Isso cria as tabelas iniciais.

## 13. Como pensar no seu modelo de negócio

Para você, o jeito mais saudável é:

- 1 cliente seu = 1 projeto Supabase
- 1 cliente seu = 1 deploy Vercel
- mesma base de código = vários clientes com visuais diferentes

### Decisão que vamos usar agora

Neste começo, todos esses projetos ficarão dentro da sua estrutura.

Ou seja:

- o Supabase será da sua conta
- mas cada cliente terá um projeto separado

Esse modelo é ótimo para início porque une:

- controle
- simplicidade
- separação de dados
- facilidade de suporte

### Por que isso é melhor

- separa os dados
- evita confusão entre clientes
- reduz risco
- facilita suporte

## 14. O que você não precisa fazer agora

Você não precisa agora:

- mexer em política avançada
- entender SQL profundamente
- montar autenticação complexa
- configurar storage avançado

Isso pode vir depois.

## 15. Ordem recomendada para você

### Etapa 1

Criar conta no Supabase

### Etapa 2

Criar um projeto

### Etapa 3

Pegar as chaves

### Etapa 4

Criar as tabelas com o `schema.sql`

### Etapa 5

Me passar que isso foi feito

### Etapa 6

Eu conecto o sistema novo ao Supabase

## 16. O que eu vou precisar de você depois

Quando chegar a hora de conectar, eu vou pedir só isto:

- URL do projeto
- anon key
- confirmação de que o schema foi executado

Você não precisa me mandar a `service role key` em conversa aberta.

## 17. Resumo final

Pense assim:

- `GitHub` = onde o código mora
- `Vercel` = onde o sistema aparece na internet
- `Supabase` = onde os dados ficam guardados
- `VPS` = onde roda o extrator do PJe

Se você entender isso, já está no caminho certo.
