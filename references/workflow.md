# Workflow Operacional

## Modelo de produto

Este projeto é um **produto jurídico replicável**, não um sistema feito para um único cliente.

A meta é:
- manter uma base sólida e evoluída neste repositório
- instalar rapidamente para cada novo cliente advogado
- garantir que cada cliente tenha seus dados completamente isolados

---

## Checklist de instalação por cliente

Quando um novo advogado fechar contrato, executar nesta ordem:

### 1. Repositório

- [ ] Criar repositório novo a partir desta base (fork ou clone + novo remote)
- [ ] Nomear o repositório com identidade do cliente (ex: `advocacia-silva`)

### 2. Branding

- [ ] Editar `apps/web/src/branding/default/brand.ts` com:
  - nome do escritório
  - nome curto
  - endereço
  - e-mail e telefone de suporte
  - textos de rodapé
- [ ] Substituir logo em `apps/web/public/branding/default/logo.png`
- [ ] Ajustar paleta de cores no `brand.ts` se o cliente tiver identidade visual própria

### 3. Banco de dados

- [ ] Criar novo projeto no Supabase com nome do cliente
- [ ] Rodar `supabase/schema.sql` no SQL Editor do projeto novo
- [ ] Copiar URL e chaves do projeto

### 4. Variáveis de ambiente

- [ ] Criar `apps/web/.env.local` com as credenciais do projeto Supabase do cliente:
  ```
  NEXT_PUBLIC_SUPABASE_URL=
  NEXT_PUBLIC_SUPABASE_ANON_KEY=
  SUPABASE_SERVICE_ROLE_KEY=
  ```

### 5. Deploy

- [ ] Criar projeto na Vercel apontando para o repositório do cliente
- [ ] Configurar as variáveis de ambiente na Vercel (as mesmas do `.env.local`)
- [ ] Conectar domínio do cliente se houver
- [ ] Verificar que o deploy subiu corretamente

### 6. Validação

- [ ] Abrir o sistema no domínio final
- [ ] Conferir que o branding está correto
- [ ] Testar cadastro de um cliente de teste
- [ ] Confirmar que os dados aparecem no Supabase do cliente

---

## Ciclo de desenvolvimento

```
spec → break → plan → execute
```

Nenhuma funcionalidade entra sem passar por essas quatro etapas.

### Onde cada etapa vive

| Etapa | Arquivo |
|---|---|
| Spec | `specs/` |
| Issues quebradas | `issues/` |
| Plan | Dentro da própria issue |
| Execute | Código em `apps/` |

---

## Duas CLIs em paralelo

Este repositório é desenvolvido simultaneamente por **Claude Code** e **Codex**.

### Por que isso funciona

O ciclo spec → issue → execute torna o trabalho previsível.
Cada issue é uma unidade atômica de trabalho.
Duas CLIs dificilmente vão querer mexer na mesma issue ao mesmo tempo se o trabalho for organizado por issue.

### Regras para coexistência

**Antes de começar uma issue:**
- Checar o estado atual dos arquivos da issue
- Se já houver código diferente do esperado, entender o que foi feito antes de continuar
- Não assumir que o código está igual ao que foi planejado na issue

**Durante a execução:**
- Trabalhar somente nos arquivos listados na issue
- Não refatorar arquivos que não estão no escopo
- Commits pequenos e descritivos

**Depois de executar:**
- Registrar o que foi feito na issue (status, observações)
- Não deixar arquivos modificados fora do escopo da issue

### O que fazer quando há conflito

Se dois agentes mexerem no mesmo arquivo:
1. Ler ambas as versões
2. Manter a lógica mais completa
3. Não apagar trabalho feito sem entender o motivo

---

## Supabase MCP no fluxo de trabalho

O Supabase MCP muda o ciclo de integração com o banco.

**Antes (sem MCP):**
```
escrever código → você testa → erro → volta para Claude → corrige → repete
```

**Agora (com MCP):**
```
Claude verifica o banco → escreve o código já alinhado → você testa → raramente falha
```

Usar o MCP obrigatoriamente antes de:
- Escrever qualquer Server Action ou Route Handler que acesse o banco
- Criar migrations novas
- Refatorar queries existentes

---

## Evolução do template

Sempre que uma melhoria for feita neste repositório base:

- Avaliar se faz sentido replicar para clientes existentes
- Documentar breaking changes no `CHANGELOG.md` (a criar quando houver clientes em produção)
- Manter compatibilidade com o schema base — mudanças de schema exigem migration documentada

### Regra de ouro

Este repositório é o produto.
Cada repositório de cliente é uma instalação do produto.
Melhorias no produto podem (e devem) chegar para os clientes — de forma controlada.
