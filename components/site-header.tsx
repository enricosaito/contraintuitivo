"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { MASTHEAD_ID } from "@/components/home-masthead"
import { BrandIcon } from "@/components/brand-icon"
import { SeaEdge } from "@/components/sea-edge"
import { SubscribeDialog } from "@/components/subscribe-dialog"
import { ThemeToggle } from "@/components/theme-toggle"
import { Wordmark } from "@/components/wordmark"
import { cn } from "@/lib/utils"

/** Distance scrolled before the bar is allowed to retreat at all. */
const HIDE_AFTER = 96
/** Movement below this is trackpad jitter or rubber-banding, not intent. */
const DEADZONE = 6

/**
 * The bar gets out of the way going down and comes back the moment the reader
 * scrolls up.
 *
 * Direction is all this computes; the movement itself is a CSS transition on
 * the header, so reversing mid-slide retargets from wherever the bar currently
 * sits instead of restarting from the top.
 */
function useHiddenOnScrollDown() {
  const [hidden, setHidden] = React.useState(false)

  React.useEffect(() => {
    let lastY = window.scrollY
    let frame = 0

    const read = () => {
      frame = 0
      const y = window.scrollY
      const delta = y - lastY

      // Leave lastY alone below the deadzone so slow scrolls still accumulate
      // toward a decision rather than being discarded a pixel at a time.
      if (Math.abs(delta) < DEADZONE) return
      lastY = y

      // Near the top the bar always shows: that is where the page starts, and
      // iOS rubber-banding can report a negative offset here.
      setHidden(y > HIDE_AFTER && delta > 0)
    }

    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(read)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return hidden
}

/**
 * Whether the home page's masthead is still on screen. Starts `true` on the
 * home page so the bar does not flash over the masthead before the observer
 * reports in.
 */
function useMastheadInView(onHome: boolean) {
  const [inView, setInView] = React.useState(onHome)

  React.useEffect(() => {
    const masthead = onHome ? document.getElementById(MASTHEAD_ID) : null
    if (!masthead) {
      const frame = requestAnimationFrame(() => setInView(false))
      return () => cancelAnimationFrame(frame)
    }
    const observer = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting)
    )
    observer.observe(masthead)
    return () => observer.disconnect()
  }, [onHome])

  return inView
}

function SiteHeader() {
  const scrolledDown = useHiddenOnScrollDown()
  const pathname = usePathname()
  // A letter's own URL, not the /cartas archive — same test as the footer's.
  const onLetter = /^\/cartas\/[^/]+$/.test(pathname)
  // Na home o masthead faz o papel da barra enquanto está à vista: a barra
  // fica fora da tela, e fora da ordem de Tab (`inert`), e só desce quando
  // ele sai. Por isso ali ela é `fixed` e não `sticky` — não ocupa lugar no
  // fluxo acima do masthead.
  const onHome = pathname === "/"
  const behindMasthead = useMastheadInView(onHome)
  const hidden = scrolledDown || behindMasthead

  return (
    <header
      inert={behindMasthead}
      className={cn(
        onHome ? "fixed inset-x-0 top-0 z-50" : "sticky top-0 z-50",
        // A barra é escura nos dois temas. Os tokens de cor (`--background`,
        // `--foreground`…) são redefinidos dentro de `.dark` em globals.css, e
        // a variante `dark:` casa com qualquer descendente de `.dark`; com a
        // classe aqui, tudo na barra resolve para os valores do escuro, e o
        // ThemeToggle só muda a página embaixo dela (e o próprio ícone).
        // `graphite` sobe um degrau do fundo escuro, para a barra se separar
        // da página no tema escuro.
        "dark graphite",
        // Fundo sólido, a cor da página. Já foi vidro fosco (translúcido, com
        // blur), mas o conteúdo passando por baixo sujava a barra.
        "bg-background",
        // Sem borda embaixo: a barra termina numa onda, a SeaEdge virada que
        // pende dela (no fim do <header>). É a superfície do mar, e o fim da
        // página, que entra no mar pela mesma onda, é o fundo.
        //
        // Ao esconder, a barra sobe a própria altura mais a da onda (h-6 no
        // sm), para que a onda não fique pendurada no topo da tela.
        "transition-transform duration-200 ease-snappy",
        // No mobile, só numa carta. Fora dela a barra fica parada no celular:
        // carrega o botão da newsletter, e lá ele não tem outro lugar onde
        // esteja sempre à mão. Numa carta a tela é pequena demais para dividir
        // com uma barra fixa enquanto se lê, e o convite já está no rodapé;
        // rolar para cima a traz de volta. A onda do mobile é h-4, daí o 1rem.
        hidden
          ? [
              onLetter || behindMasthead
                ? "-translate-y-[calc(100%+1rem)] sm:-translate-y-[calc(100%+1.5rem)]"
                : "sm:-translate-y-[calc(100%+1.5rem)]",
              // Tabbing into a bar parked off-screen would focus something the
              // reader cannot see, so focus brings it back.
              "focus-within:translate-y-0",
              // Sliding the nav on every direction change is exactly what
              // reduced motion is asking us not to do: leave it in place.
              // Except behind the masthead, where showing it would stack two
              // headers; it stays off screen (and, with no transition, just
              // appears once the masthead is gone).
              !behindMasthead && "motion-reduce:translate-y-0",
            ]
          : "translate-y-0",
        "motion-reduce:transition-none"
      )}
    >
      {/* The glass spans the viewport, but its contents sit on the same
          centred max-w-5xl measure as the page sections and the footer, so
          the seal and the button line up with the edges of the text below
          instead of being pinned to the gutters of a wide screen.

          Duas composições, uma por faixa:

          - Mobile: o símbolo e o nome em duas linhas num bloco só, à
            esquerda, e os controles à direita. Uma linha flex.
          - Desktop: o símbolo à esquerda, o nome numa linha no centro e os
            controles à direita, num grid `1fr auto 1fr`, que centra o nome
            seja qual for a largura dos lados.

          `display: none` tira do fluxo o que não é da faixa.

          São 15 letras, então o corpo do nome (`--name`) segue a largura que
          sobra. No mobile o bloco mede ~5.9× o corpo e o resto da linha soma
          ~190px. No desktop, numa linha, o nome mede 6.7× o corpo, e as
          margens, os vãos e o lado dos controles, contado duas vezes porque o
          nome é centrado, somam ~450px. `--btn` é a altura dos botões. */}
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-5 [--btn:32px] [--name:clamp(20px,calc((100vw-190px)/5.9),27px)] sm:grid sm:h-20 sm:grid-cols-[1fr_auto_1fr] sm:px-8 sm:[--btn:40px] sm:[--name:clamp(27px,calc((100vw-450px)/6.8),50px)]">
        {/* Só no desktop; no mobile o símbolo vai junto do nome. */}
        <Link
          href="/"
          aria-label="Contraintuitivo — início"
          tabIndex={-1}
          className="hidden justify-self-start rounded-sm text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:block"
        >
          <BrandIcon className="h-7" />
        </Link>

        {/* Um link só para o símbolo e o nome no mobile: são o mesmo destino, e
            dois links lado a lado para a home seriam duas paradas de Tab para
            o mesmo lugar. (O símbolo do desktop sai da ordem de Tab pelo
            mesmo motivo.) */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-[calc(var(--name)*0.45)] rounded-sm text-[length:var(--name)] text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:justify-self-center"
        >
          <BrandIcon className="h-[1.15em] sm:hidden" />
          <Wordmark stacked className="tracking-normal sm:hidden" />
          <Wordmark className="hidden leading-none tracking-normal sm:inline" />
        </Link>

        {/* Um <div> e não um <nav>: o que fica aqui é um controle de tema e um
            botão que abre um diálogo. Nenhum dos dois navega para lugar
            nenhum, e anunciar um marco de navegação que não leva a nada é pior
            do que não ter marco.

            O tema é um quadrado de `--btn` de lado, então tem a altura do
            botão ao lado. O botão leva `bg-clip-border` porque o Button pinta
            o fundo só dentro da borda transparente de 1px; sem isso o creme
            fica 2px mais baixo que o contorno do quadrado. */}
        <div className="flex items-center gap-2 sm:justify-self-end">
          <ThemeToggle className="size-[var(--btn)] [&_svg]:size-4 sm:[&_svg]:size-[18px]" />
          {/* Nas duas larguras, porque é a ação da página. Em caixa baixa,
              sem o espaçamento largo dos outros botões e na Literata do
              texto, e não na Archivo das etiquetas, para soar como a
              publicação e não gritar numa barra que fica sempre à vista. */}
          <SubscribeDialog className="h-[var(--btn)] gap-1.5 bg-clip-border px-2.5 font-sans text-[0.8125rem] tracking-normal normal-case sm:gap-2 sm:px-4 sm:text-[0.9375rem]" />
        </div>
      </div>

      {/* A onda que termina a barra, pendurada embaixo dela. */}
      <SeaEdge
        flip
        tone="graphite"
        className="absolute inset-x-0 top-full -mt-px"
      />
    </header>
  )
}

export { SiteHeader }
