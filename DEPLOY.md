# Deploy no Cloudflare Pages

O site é estático (HTML/CSS/JS). As páginas são geradas localmente com
`npm run build` a partir de `data/*.json` e vão para o repositório já prontas,
por isso o Cloudflare não precisa de comando de build. Cada push na branch
`main` publica o site automaticamente.

## 1. Criar o projeto (uma vez só)

1. Crie uma conta grátis em https://dash.cloudflare.com/sign-up
2. No painel: **Workers & Pages** → **Create** → aba **Pages** →
   **Connect to Git**.
3. Autorize o GitHub e escolha o repositório `brunotorres-netizen/7arch`.
4. Configuração do build:
   | Campo | Valor |
   |---|---|
   | Project name | `7arch` (vira `7arch.pages.dev`) |
   | Production branch | `main` |
   | Framework preset | `None` |
   | Build command | *(deixe vazio)* |
   | Build output directory | `/` |
5. **Save and Deploy**. Em cerca de 1 minuto o site fica no ar em
   `https://7arch.pages.dev`.

Cada pull request ou outra branch também ganha uma URL de prévia própria,
boa para mostrar mudanças antes de publicar.

## 2. Conectar o domínio 7arch.com.br

**Opção A (recomendada): DNS na Cloudflare**
1. No painel: **Add a domain** → `7arch.com.br` → plano **Free**.
2. A Cloudflare mostra dois nameservers (ex.: `xxx.ns.cloudflare.com`).
3. No https://registro.br → domínio → **Alterar servidores DNS** → coloque
   os dois nameservers da Cloudflare. A propagação leva de algumas horas
   até 24 h.
4. Se o domínio já tem e-mail (Google Workspace, Zoho, etc.), confira se os
   registros MX e TXT foram importados na aba DNS da Cloudflare **antes**
   de trocar os nameservers.

**Opção B: manter o DNS onde está**
Crie um registro `CNAME` de `www` apontando para `7arch.pages.dev`.
(O domínio raiz `7arch.com.br` sem `www` só funciona bem com a Opção A.)

Depois, em qualquer uma das opções:
**Workers & Pages** → projeto `7arch` → **Custom domains** →
**Set up a custom domain** → adicione `7arch.com.br` e `www.7arch.com.br`.
O certificado SSL é emitido sozinho.

## 3. Formulário (Formspree)

Se o Formspree tiver restrição de domínio, adicione `7arch.com.br` (e
`7arch.pages.dev` para testes) nas configurações do formulário
`mgopedvo`.

## 3b. Atendimento de orçamento (agente no site)

O botão "Solicitar orçamento" abre uma conversa com a assistente do site. Ela roda em
`functions/api/orcamento.js` (Pages Function) e usa o OpenRouter.

No painel do Cloudflare: **Workers & Pages → 7arch → Settings → Variables and Secrets**
(ambiente Production), adicione:

- `OPENROUTER_API_KEY` (tipo **Secret**): a chave do OpenRouter. Obrigatória.
- `OPENROUTER_MODEL` (opcional): padrão `~deepseek/deepseek-flash-latest`.
- `SHEETS_WEBHOOK_URL` (opcional): URL de um Apps Script que grava cada contato numa planilha.
- `FORMSPREE_URL` (opcional): padrão o mesmo formulário do site.

Depois de salvar, faça um novo deploy (ou um push) para a variável valer.
Cada conversa manda no máximo 2 e-mails pelo Formspree: um quando a pessoa deixa o contato
e outro com o resumo e a conversa inteira, ao final. Fotos não são guardadas.

Teste local: `npx wrangler pages dev . --port 8788` com um arquivo `.dev.vars` (já no
.gitignore) contendo `OPENROUTER_API_KEY=...` e `DRY_RUN=1` (não envia e-mail, só loga).

## 4. Se o site estava no GitHub Pages

Depois que o domínio estiver funcionando na Cloudflare, desative em
GitHub → repositório → **Settings** → **Pages**, para não ter dois sites
no ar.

## Limites do plano grátis

- Tráfego ilimitado
- 500 deploys por mês
- Arquivos de até **25 MB** cada (o maior hoje, `images/depoimento.mp4`,
  tem 21 MB). Vídeos maiores que isso precisam ir para YouTube, Vimeo ou
  Cloudflare Stream.
- Até 20.000 arquivos por site

## Cabeçalhos

O arquivo `_headers` na raiz define cabeçalhos de segurança e cache de 7 dias
para `/images/*`. Ao trocar uma imagem por outra de mesmo nome, visitantes
recentes podem ver a versão antiga por até 7 dias. Use um nome novo se
precisar que a troca apareça na hora.
