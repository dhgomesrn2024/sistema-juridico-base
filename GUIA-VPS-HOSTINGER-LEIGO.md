# Guia VPS Para Leigo (Hostinger)

Este guia foi feito pensando em você, que usa `Hostinger` e quer entender a `VPS` sem linguagem complicada.

## 1. O que é uma VPS

Pense na `VPS` como um computador ligado 24 horas na internet, só que remoto.

Em linguagem simples:

- ele não é seu notebook
- ele fica online o tempo todo
- você usa para rodar coisas mais pesadas e contínuas

## 2. No seu projeto, para que a VPS serve

No seu caso, a VPS não será o lugar principal do sistema.

Ela será usada para tarefas especiais, como:

- extrator do PJe
- automações futuras
- processos mais pesados
- coisas que não combinam com a Vercel

## 3. Como pensar o seu sistema completo

Pense assim:

- `GitHub` = guarda o código
- `Vercel` = publica o sistema na internet
- `Supabase` = guarda os dados
- `VPS Hostinger` = roda o extrator PJe e os serviços pesados

## 4. Por que não usar só a VPS para tudo

Você até poderia, mas não é o melhor começo.

Se usar tudo na VPS logo de cara, você terá mais trabalho com:

- deploy manual
- configuração do servidor
- SSL
- banco
- backups
- manutenção geral

Por isso, no seu caso, o melhor é dividir:

- sistema principal na Vercel
- banco no Supabase
- extrator pesado na VPS

## 5. O que a VPS vai fazer no seu caso

### Função principal agora

Rodar o extrator PJe.

Fluxo simples:

1. você acessa a VPS
2. roda o extrator
3. o extrator gera o arquivo normalizado
4. o sistema lê esse arquivo

## 6. O que é SSH

`SSH` é a forma de entrar na sua VPS por terminal.

Pense como:

- uma porta de acesso técnico ao servidor

## 7. O que você normalmente recebe na Hostinger

Quando cria uma VPS, a Hostinger normalmente te dá:

- IP do servidor
- usuário de acesso
- senha ou chave SSH

Essas informações são o que você usa para entrar na máquina.

## 8. O que você vai precisar aprender primeiro

No começo, só precisa saber:

1. como entrar na VPS
2. como instalar o que precisa
3. como subir o extrator
4. como rodar o extrator

## 9. O que você vai instalar nessa VPS

Para o extrator PJe, o mais provável é precisar de:

- Python
- Playwright
- navegador Chromium
- dependências do sistema

## 10. O que é bom nessa escolha

Como o extrator usa navegador automatizado, a VPS faz muito mais sentido do que a Vercel.

Isso porque a Vercel é ótima para site e painel, mas não para automação pesada com navegador.

## 11. Como pensar por cliente

No seu modelo atual, não precisa ter uma VPS por cliente.

Você pode ter:

- uma VPS sua
- rodando o extrator para vários clientes

Mas atenção:

- os arquivos e execuções precisam ficar organizados
- o resultado final de cada cliente deve ser separado

## 12. Regra de organização recomendada

Na VPS, pense assim:

- uma pasta principal do extrator
- uma pasta de saída por cliente ou por execução

Exemplo de ideia:

```text
/srv/extrator-pje/
/srv/extrator-pje/clientes/cliente-a/
/srv/extrator-pje/clientes/cliente-b/
```

## 13. O que você não precisa fazer agora

Você não precisa agora:

- aprender Docker
- configurar Kubernetes
- fazer fila distribuída
- montar arquitetura complexa

Primeiro, o importante é colocar o extrator para rodar de forma estável.

## 14. O que você precisa fazer depois

Quando chegar a hora prática da VPS, a ordem boa é:

1. criar ou acessar a VPS na Hostinger
2. entrar nela por SSH
3. instalar ambiente do extrator
4. copiar o extrator para lá
5. testar a execução
6. organizar a saída por cliente

## 15. Como isso conversa com o sistema novo

Na primeira versão:

- o extrator roda na VPS
- gera `processos_normalizados.json`
- você envia esse arquivo pela tela de importação do sistema

Na segunda versão:

- o sistema principal poderá conversar com a VPS
- pedir a execução do extrator
- receber o retorno automaticamente

## 16. O que é o melhor caminho agora

Para agora, o caminho mais inteligente é:

- não automatizar tudo de uma vez
- primeiro validar o processo com upload do arquivo
- depois ligar sistema e VPS

## 17. Resumo final

Pense assim:

- `GitHub` = código
- `Vercel` = sistema publicado
- `Supabase` = dados
- `Hostinger VPS` = robô do PJe e automações pesadas

## 18. Regra mais importante

A VPS deve ser tratada como o lugar do trabalho pesado.

Ela não substitui o resto da arquitetura.

Ela complementa.

