import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

/**
 * CONTRA em letra clara e INTUITIVO vazado num bloco: a segunda palavra vai
 * contra a primeira.
 *
 * Empilhado (`stacked`), as duas linhas têm a mesma largura, a do bloco. Numa
 * linha só, para a barra do desktop, têm o mesmo corpo.
 *
 * É um SVG com texto, e não dois spans, para que o encaixe não dependa das
 * métricas de linha da fonte: tudo está na unidade do viewBox e cresce junto.
 * Dê a largura por classe; a altura acompanha. O bloco é `currentColor` e a
 * palavra dentro dele é o fundo da superfície em volta, então funciona sobre
 * qualquer uma.
 *
 * Os números vêm da tinta da Young Serif, medida com `measureText` a 1000px:
 * CONTRA avança 4809 e pinta de 31 a 4804; INTUITIVO avança 6007 e pinta de 31
 * a 5982; as maiúsculas têm 750 de altura. Se a fonte mudar, meça de novo. O
 * `textLength` é o avanço no corpo usado: segura a largura enquanto a fonte
 * carrega.
 */
function Wordmark({
  stacked,
  className,
}: {
  stacked?: boolean
  className?: string
}) {
  return (
    <>
      <span className="sr-only">{site.name}</span>
      {stacked ? (
        <svg
          aria-hidden
          viewBox="0 0 1000 381"
          fill="currentColor"
          className={cn("block h-auto font-display", className)}
        >
          <text x="-6.5" y="160.5" fontSize="209.5" textLength="1007.5">
            CONTRA
          </text>
          <rect y="191" width="1000" height="190" />
          <text
            x="35.2"
            y="344"
            fontSize="154.6"
            textLength="928.7"
            className="fill-background"
          >
            INTUITIVO
          </text>
        </svg>
      ) : (
        <svg
          aria-hidden
          viewBox="0 0 1132 115"
          fill="currentColor"
          className={cn("block h-auto font-display", className)}
        >
          <text x="-3.1" y="95" fontSize="100" textLength="480.9">
            CONTRA
          </text>
          <rect x="493" width="639" height="115" />
          <text
            x="511.9"
            y="95"
            fontSize="100"
            textLength="600.7"
            className="fill-background"
          >
            INTUITIVO
          </text>
        </svg>
      )}
    </>
  )
}

export { Wordmark }
