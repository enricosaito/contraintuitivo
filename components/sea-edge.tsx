import { cn } from "@/lib/utils"

/**
 * A linha d'água: onde o papel termina e o mar do fim da página começa.
 *
 * Uma faixa no azul-marinho recortada em onda por uma máscara (`.sea-edge` em
 * globals.css), posta logo acima de um bloco `dark navy`. Acima da onda
 * aparece o fundo da página; abaixo, a faixa encosta no azul do bloco, e a
 * página entra no mar por uma onda em vez de uma régua.
 *
 * A máscara se repete com período fixo, e não esticada pela largura: uma onda
 * esticada ficava larga no desktop e espremida no celular.
 *
 * O `-mb-px` faz o bloco de baixo cobrir o último pixel da onda. A junta cai
 * em fração de pixel (o texto acima dá alturas como 549.25px), e sem a
 * sobreposição o antisserrilhado deixava um fio de papel entre os dois azuis.
 *
 * Só ali: já pendeu também da barra, do masthead e do Por quê?, e repetida em
 * toda divisão virava enfeite.
 */
function SeaEdge({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "dark navy sea-edge -mb-px h-4 bg-background sm:h-6",
        className
      )}
    />
  )
}

export { SeaEdge }
