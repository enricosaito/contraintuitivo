# Contraintuitivo

Uma curadoria de filosofia, literatura, arte e tecnologia. O projeto nasceu como
PRISMA, daí o nome da pasta local e do projeto na Vercel (`prisma-concept`).
Next.js 16 (App Router) + Tailwind v4 + shadcn (`base-nova`).

## Rodando

```bash
npm run dev        # http://localhost:3000
npm run build
npm run lint
npm run typecheck
```

## Vercel

A pasta está ligada ao projeto `prisma-concept` da Vercel (`.vercel/`, fora do
Git). Comandos:

```bash
npm run deploy          # produção
npm run deploy:preview  # URL de preview
npm run env:pull        # baixa as env vars para .env.local
npm run logs            # logs de runtime
```

O projeto **está conectado ao GitHub**: um push na `main` já dispara deploy de
produção sozinho, e cada PR ganha uma URL de preview. Os scripts acima servem
para publicar fora desse fluxo.

## Sistema visual

Uma ideia só: **o claro contra o escuro**. Grafite e giz, nenhuma outra cor. O
que o site tem de cor vem das capas, das imagens e dos vídeos das cartas.

### Cores

Os tokens moram em `app/globals.css` (`:root` e `.dark`). Use sempre o token,
nunca o hex.

| Papel                   | Token                | Claro     | Escuro    |
| ----------------------- | -------------------- | --------- | --------- |
| Fundo da página         | `--background`       | `#f1f0ec` | `#151618` |
| Texto                   | `--foreground`       | `#1c1d1f` | `#f1f0ec` |
| Texto de apoio          | `--muted-foreground` | cinza     | cinza     |
| Acento, foco (`--ring`) | `--accent`           | = texto   | = texto   |
| Barra, igual nos dois   | `.dark.graphite`     | grafite   | grafite   |

- **Sem cor de acento.** Um link se marca pelo sublinhado, não pela cor.
- **Todas as seções no fundo da página.** O masthead da home e a barra são as
  exceções: escuros nos dois temas.
- **A inversão é o destaque.** Aparece no INTUITIVO do nome e no hover do título
  das cartas (`.title-sweep`), em que uma faixa clara cruza o título da direita para a
  esquerda, nos dois temas. Guarde-a para poucos lugares.
- O azul Midnight Navy (`#071D44`), a onda e as linhas do mar saíram em dezembro
  de 2026.

### O nome e o símbolo

- **Nome** (`components/wordmark.tsx`): CONTRA em letra clara e INTUITIVO vazado
  num bloco, em Libre Caslon Text Bold. As letras são contornos, não texto: o
  site não carrega essa fonte. Três montagens em `variant`: `inline` (numa
  linha), `stacked` (empilhado) e `lockup` (empilhado, com o símbolo num
  quadrado ao lado). Dê a largura por classe.
- **Símbolo** (`components/brand-icon.tsx`): um C ao contrário, cortado por um
  traço de 30°. Dê a altura por classe. Segue a cor do texto. Abaixo de ~24px,
  use `small`: o C sem o traço, que nesse tamanho embola.
- **Ícones do navegador:** giz sobre `#151618`, em `app/icon.svg`,
  `app/favicon.ico` (16 a 64px) e `app/apple-icon.png` (180px). O `icon.svg` e
  o `favicon.ico` até 32px usam um desenho próprio, com o traço e os vãos mais
  largos. O Next monta
  as tags sozinho a partir dos nomes.
- **Imagem de compartilhamento:** `app/opengraph-image.png`, 1200×630. A versão
  clara, `public/brand/contraintuitivo-wordmark.png`, é o logo dos dados
  estruturados (`lib/seo.ts`).

### Fontes

Todas do Google Fonts, configuradas em `app/layout.tsx`:

| Fonte          | Classe         | Onde                                           |
| -------------- | -------------- | ---------------------------------------------- |
| Source Serif 4 | `font-heading` | Títulos                                        |
| Literata       | `font-sans`    | Texto das cartas e da interface                |
| Archivo        | `font-label`   | Datas, etiquetas, menu e botões, em caixa alta |

O texto longo tem estilo próprio, `.prose-letter`, em `app/globals.css`.

### Forma e movimento

- **Cantos retos** nos botões e nos campos.
- **Gravuras** (`public/brand/navio.png`, `beleza.png`) são claras sobre
  transparente; no tema claro, `invert` as passa para a tinta.
- **Movimento** curto, com `ease-snappy`, e desligado com
  `prefers-reduced-motion`.

### Componentes instalados e sem uso

Ficaram de versões anteriores e não seguem este sistema: `blur-reveal`,
`flow-button`, `gradient-wave-text`, `highlight`, `label-input`,
`perspective-book`, `signature` e, em `ui/`, `animated-gradient-text`,
`grid-pattern`, `rainbow-button` e `shine-border`.

## Estrutura

| Caminho               | O que é                                      |
| --------------------- | -------------------------------------------- |
| `app/page.tsx`        | Home — nome, publicações, Por quê? e convite |
| `app/cartas/[slug]/`  | Página de leitura (pré-renderizada por slug) |
| `content/cartas/*.md` | **Os textos.** Uma carta = um arquivo        |
| `lib/letters/`        | Modelo, validação e a camada de acesso       |
| `lib/site.ts`         | Nome, tagline, links sociais, itens do menu  |
| `components/`         | Header, footer, cards, formulário, marca     |

## Publicando uma carta nova

Crie um `content/cartas/<slug>.md`, escreva, e troque
`status: draft` por `status: published`. A rota, a home, o arquivo, o sitemap e
as tags de compartilhamento se montam sozinhos a partir do arquivo — o nome
dele é a URL.

```markdown
---
issue: 2
status: draft
date: "2026-10-08"
category: Design
readingMinutes: 6
title: "Título da carta"
dek: "Uma linha que aparece nas listagens."
---

O texto em Markdown, aqui embaixo.
```

**O guia completo está em [`docs/escrever-cartas.md`](docs/escrever-cartas.md)**
— todos os campos, o que é opcional, a convenção de citação e os tamanhos de
imagem. A arquitetura por trás disso está em
[`docs/content-architecture.md`](docs/content-architecture.md).

Antes de publicar, `npm run cartas:check` confere todas as cartas de uma vez —
frontmatter, imagens que não existem, links quebrados, `#` no lugar de `##`, e
assinatura de citação que não vai virar `<cite>`. No fim ele lista o que está no
ar e o que é rascunho.

Enquanto o status for `draft`, a carta não existe para o site publicado. Ela
aparece em `npm run dev` e nos preview deployments da Vercel, que ficam atrás do
login da conta — é assim que se revisa um rascunho no celular. A home mostra a
mais recente primeiro; `/cartas` mantém a ordem cronológica.

> O arquivo já mudou de nome duas vezes: era **Carta** em `/carta`, virou
> **Biblioteca** em `/biblioteca` e agora é **Cartas** em `/cartas`.
> `next.config.ts` redireciona os quatro caminhos antigos com 308 — e aponta os
> dois primeiros direto para `/cartas`, sem encadear um redirect no outro —
> então qualquer link já compartilhado continua funcionando com um salto só.

## A lista (Substack)

A lista e o envio das cartas moram no Substack (`site.substack`, em
`lib/site.ts`). O site não guarda e-mail nenhum: `components/subscribe-form.tsx`
é um formulário GET que abre a página de assinar de lá, em outra aba, com o
e-mail já preenchido, e o leitor confirma ali.

O `?email=` que preenche o campo funciona, mas não é documentado pelo Substack.
Se parar, o leitor só digita o e-mail de novo.

O Substack não tem API pública para publicar: a carta sai primeiro aqui e
depois é colada lá, à mão. O e-mail de boas-vindas também é configurado lá.

## Personalizando

- **Textos do site, Instagram, Substack:** `lib/site.ts`
- **Cores, fontes e marca:** ver [Sistema visual](#sistema-visual).
- **Tema:** claro/escuro seguem o sistema; o botão no header alterna (o atalho
  de tecla `d` do scaffold foi removido).
