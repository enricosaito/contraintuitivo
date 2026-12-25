import { cn } from "@/lib/utils"

/**
 * O símbolo do Contraintuitivo: um C ao contrário, cortado por um traço de 30°.
 *
 * O C foi desenhado para a marca a partir da Libre Caslon, a letra do nome, com
 * a abertura mais larga para não ler como um D. Os vãos ao lado do traço são
 * vazados, então o símbolo assenta sobre qualquer fundo.
 *
 * Abaixo de uns 24px de altura o traço embola com o C: use `small`, o C sem
 * traço e com os fios mais grossos.
 *
 * Pintado em `currentColor`, segue a cor do texto em volta. O viewBox é o
 * recorte da tinta: dê a altura por classe e deixe a largura em `w-auto`.
 */
function BrandIcon({
  small,
  className,
  ...props
}: React.ComponentProps<"svg"> & { small?: boolean }) {
  return (
    <svg
      viewBox={small ? "0 0 900 1000" : "0 0 905 1236"}
      aria-hidden="true"
      fill="currentColor"
      className={cn("h-7 w-auto", className)}
      {...props}
    >
      <path d={small ? SMALL : MARK} />
    </svg>
  )
}

const MARK =
  "M151 1043C133 1031 117 1019 101 1006L36 1118L0 1118L0 846L34 846C72 903 124 950 186 983ZM571 315C527 242 462 204 383 204C234 204 108 279 34 390L0 390L0 118L36 118L101 230C176 168 270 118 414 118C501 118 582 139 651 178ZM808 319C866 402 900 505 900 618C900 896 693 1118 414 1118C391 1118 369 1116 349 1114C546 1022 638 874 638 618C638 616 638 615 638 613ZM808 0L905 56L224 1235L127 1179L808 0Z"

const SMALL =
  "M0 272L0 0L48 0L128 138C188 76 270 0 414 0C693 0 900 222 900 500C900 778 693 1000 414 1000C270 1000 188 924 128 862L48 1000L0 1000L0 728L46 728C108 807 234 882 383 882C540 882 610 764 610 500C610 236 540 118 383 118C234 118 108 193 46 272Z"

export { BrandIcon }
