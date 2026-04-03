# Guia Branding Para Leigo

Este guia explica como trocar a aparência do sistema para cada advogado sem mexer no motor principal.

## 1. O que significa branding aqui

Branding é a identidade visual do cliente.

No nosso sistema, isso inclui:

- logo em PNG
- nome do escritório
- textos da barra lateral
- textos do cabeçalho
- rodapé
- cores do tema

## 2. Onde isso fica no projeto

Os dados visuais principais estão em:

- `apps/web/src/branding/default/brand.ts`

## 3. O que você pode trocar ali

Nesse arquivo você pode alterar:

- nome do escritório
- nome curto
- textos do sistema
- e-mails e telefone
- cores principais

## 4. Onde entra a logo PNG

O sistema está preparado para procurar a logo aqui:

- `apps/web/public/branding/default/logo.png`

Se esse arquivo existir, ele será usado.

Se não existir, o sistema mostra uma marca simples com a inicial do escritório.

## 5. Recomendação para a logo

- PNG com fundo transparente
- boa resolução
- preferencialmente leve

## 6. Como trocar as cores

No arquivo `brand.ts`, existe uma parte chamada `theme`.

Ali você pode trocar cores como:

- fundo
- texto
- cartões
- bordas
- cor principal
- cor da sidebar
- cor do header
- cor do footer

## 7. Como usar o TweakCN

O melhor jeito de usar o `TweakCN` para o seu projeto é:

- escolher a paleta visual lá
- copiar os tons principais
- trazer esses tons para `brand.ts`

Ou seja:

- o TweakCN inspira as cores
- o nosso sistema aplica as cores

## 8. O que NÃO precisa mudar

Você não precisa reconstruir:

- dashboard
- clientes
- processos
- financeiro

Esses módulos continuam os mesmos.

Você muda só a aparência.

## 9. Como pensar por cliente

Para cada cliente, a ideia é:

1. copiar a base
2. trocar o `brand.ts`
3. trocar a logo PNG
4. publicar

## 10. Resumo final

Pense assim:

- `brand.ts` = cérebro visual do cliente
- `logo.png` = imagem da marca
- sistema principal = lógica do produto

Esse modelo é o que vai te permitir escalar para vários advogados sem bagunçar o projeto.

