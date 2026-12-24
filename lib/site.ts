export const site = {
  name: "Contraintuitivo",
  wordmark: "CONTRAINTUITIVO",
  // Alimenta o título padrão das páginas, montado em app/(site)/layout.tsx.
  // Por morar aqui e não lá, trocar esta linha troca o título em todo lugar
  // que o derive.
  // É o lema, abaixo: um só bordão para a marca.
  tagline: "Aponte contra um mar de problemas",
  description:
    "Contraintuitivo é uma carta semanal onde nos aprofundamos sobre cultura, filosofia, tecnologia e arte — e o que acontece quando essas quatro coisas se atravessam.",
  signature: "Contraintuitivo",
  // O lema, nas palavras do autor. É a versão dele do "to take arms against
  // a sea of troubles" do Hamlet, em português e com "aponte" no lugar de
  // "arms" — então não é citação e não leva crédito, e não deve ser
  // "corrigida" para uma tradução do Shakespeare.
  motto: "Aponte contra um mar de problemas",
  // A linha sob o nome no masthead da home, nas palavras do autor.
  descriptor: "Uma curadoria de filosofia, literatura, arte e tecnologia.",
  // The canonical host, with the `www.` — the apex 308s here, and this feeds
  // `metadataBase`, and the OG tags.
  url: "https://www.contraintuitivo.com.br",
  /** A publicação no Substack, que guarda a lista e envia as cartas. */
  substack: "https://enricosaito.substack.com",
  instagram: "https://instagram.com/o.contraintuitivo",
  instagramHandle: "@o.contraintuitivo",
} as const

/**
 * A única ação da barra, e desde que o link "Início" saiu, a única coisa
 * clicável nela além do nome e do símbolo.
 *
 * Sem `href`: o botão abre o diálogo de assinatura em vez de navegar. O
 * rótulo diz o que o botão oferece, "Newsletter"; o verbo "Assinar" fica
 * para o botão do formulário, dentro do diálogo.
 */
export const navCta = { label: "Newsletter" } as const
