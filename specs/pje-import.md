# Spec: Importação PJe

## Objetivo

Permitir que um advogado traga sua base inicial de processos para o sistema usando o extrator PJe existente.

## Contexto

Já existe um extrator externo em Python com Playwright que:

- faz login no PJe
- navega no acervo
- coleta processos
- normaliza dados
- gera arquivos `.json` e `.csv`

Esse extrator não deve ficar dentro do frontend principal.

## Decisão arquitetural

O extrator funcionará como serviço separado em VPS.

O sistema principal continuará em:

- Next.js
- Supabase
- Vercel

O serviço PJe ficará na VPS.

## Fluxo do usuário

1. advogado entra no sistema
2. acessa a área de importação PJe
3. informa dados necessários ou escolhe um perfil já configurado
4. dispara a importação
5. o sistema envia a solicitação para o serviço na VPS
6. a VPS roda o extrator
7. a VPS devolve o resultado normalizado
8. o sistema mostra prévia da importação
9. advogado confirma
10. sistema salva clientes e processos no banco

## Primeira versão recomendada

Para simplificar, a primeira versão pode funcionar assim:

- você roda o extrator na VPS
- gera `processos_normalizados.json`
- sistema faz upload/importação desse arquivo

Depois evoluímos para disparo automático pelo painel.

## Vantagem dessa abordagem

- menos risco técnico
- mais fácil validar
- mantém o sistema principal limpo
- separa bem frontend, banco e automação pesada

## O que será importado

Campos principais do arquivo normalizado:

- `numero_processo`
- `classe_judicial`
- `assunto`
- `orgao_julgador`
- `valor_numerico`
- `distribuicao_iso`
- `polo_ativo`
- `polo_passivo`
- `advogados`
- `movimentacoes`
- `url`
- `tribunal`

## O que o sistema deve fazer com isso

### Clientes

Extrair ou sugerir criação de cliente com base principalmente em:

- polo ativo
- polo passivo
- partes relacionadas

### Processos

Criar processos com base em:

- número do processo
- título sugerido
- área
- data de abertura
- valor da causa
- vara/órgão julgador
- tribunal
- observações

## Regra importante

A importação deve ser assistida.

Ou seja:

- o sistema mostra prévia
- o advogado confere
- só depois grava definitivamente

## Não entra na primeira versão

- sincronização contínua automática
- login direto no PJe pelo painel principal
- captura em tempo real pelo navegador do usuário
- reconciliação jurídica avançada de partes

