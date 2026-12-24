"use client"

import { usePathname } from "next/navigation"

import { SubscribeForm } from "@/components/subscribe-form"

/** A letter's own URL: /cartas/<slug>, but not the /cartas archive above it. */
const LETTER_ROUTE = /^\/cartas\/[^/]+$/

function SiteFooter() {
  const pathname = usePathname()

  const afterALetter = LETTER_ROUTE.test(pathname)

  return (
    <footer className="pt-16 sm:pt-24">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-5 py-10 sm:px-8">
        {/* O campo de assinar, logo acima do copyright: uma carta acaba no
              próprio texto, sem um bloco de "gostou?" depois dele, e o convite
              fica aqui. Só sob uma carta, porque a pergunta é sobre ela — na
              home a seção logo acima já traz o formulário, e no arquivo e nas
              páginas de erro não há carta de que gostar. */}
        {!afterALetter ? null : (
          <div className="mb-12 w-full max-w-md text-center sm:mb-16">
            {/* Na mesma voz do convite da home: a serifa dos títulos, não a
                  etiqueta em caixa alta. */}
            <h2 className="font-heading text-xl font-medium">
              Gostou dessa carta e quer mais?
            </h2>
            <SubscribeForm className="mt-5 text-left" />
          </div>
        )}

        <p className="text-center font-label text-sm font-medium tracking-[0.16em] text-muted-foreground/70 uppercase">
          © 2027 O Contraintuitivo
        </p>
      </div>
    </footer>
  )
}

export { SiteFooter }
