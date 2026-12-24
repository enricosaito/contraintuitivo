import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

/**
 * CONTRA over INTUITIVO, or the whole name on one line, in the display face.
 *
 * At 15 letters the name on one line is small wherever the width is tight, so
 * the masthead, the subscribe screen and the phone bar stack it. CONTRA is
 * then set 1.275x larger, which makes both lines the same width: the ratio is
 * INTUITIVO's advance over CONTRA's in Instrument Serif (3724 and 2921 per
 * 1000), measured with canvas `measureText`. The font size on `className` is
 * INTUITIVO's, and the 0.8 leading leaves about 0.1em between the two rows of
 * capitals. Re-measure both if the display face changes.
 *
 * The stacked lines are hidden from assistive tech, which would read two
 * words; the name is there once, whole.
 */
function Wordmark({
  stacked,
  className,
}: {
  stacked?: boolean
  className?: string
}) {
  if (!stacked)
    return (
      <span className={cn("font-display", className)}>{site.wordmark}</span>
    )

  return (
    <span
      className={cn(
        "inline-block text-center font-display whitespace-nowrap",
        className
      )}
    >
      <span className="sr-only">{site.name}</span>
      <span aria-hidden className="block text-[1.275em] leading-[0.8]">
        CONTRA
      </span>
      <span aria-hidden className="block leading-[0.8]">
        INTUITIVO
      </span>
    </span>
  )
}

export { Wordmark }
