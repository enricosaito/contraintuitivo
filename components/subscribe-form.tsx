import * as React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

/**
 * Shared by the field and the "Assinar" button so the two sit flush. Square,
 * like every button on the site: a rounded field beside a square button would
 * read as two different systems.
 */
const FIELD = "h-10 rounded-none"

/**
 * The button sits flush against the field, one bar on every width — the same
 * on the home page, under a letter and in the full-screen invitation, so the
 * form reads as one piece wherever it appears.
 *
 * A lista mora no Substack, que não tem API para inscrever ninguém. O campo
 * leva o leitor à página de assinar de lá com o e-mail já preenchido
 * (`?email=`, que funciona mas não é documentado: se um dia parar, o leitor só
 * digita de novo), e a confirmação é lá. É um formulário GET comum, sem
 * JavaScript, em outra aba para não tirar ninguém do meio de uma carta.
 */
function SubscribeForm({ className }: { className?: string }) {
  // Unique per form: the home page shows two, and a shared id would point
  // both labels at the first field.
  const fieldId = React.useId()

  return (
    <div className={className}>
      <form
        action={`${site.substack}/subscribe`}
        method="get"
        target="_blank"
        rel="noopener"
        className="flex"
      >
        {/* A placeholder is not an accessible name, so the field keeps a real
            label — just a visually hidden one. */}
        <label htmlFor={fieldId} className="sr-only">
          Seu e-mail
        </label>
        {/* Parado. Aqui já houve uma ShineBorder, um brilho correndo pela
            borda, e o "Assinar" era o arco-íris animado: no lugar exato em que
            se pede o e-mail do leitor, os dois liam como truque de startup e
            custavam confiança. Firmeza aqui é não se mexer. */}
        <div className="min-w-0 flex-1">
          <Input
            id={fieldId}
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="Digite seu email..."
            className={cn(
              FIELD,
              "w-full px-4",
              // Flush against the button, the focus ring spilled over its
              // edge. The caret is the focus cue here.
              "focus-visible:border-input focus-visible:ring-0"
            )}
          />
        </div>
        <Button
          type="submit"
          // `bg-clip-border`: the Button paints its fill inside a transparent
          // 1px border, so beside the field the fill sat a pixel short of its
          // outline at top and bottom. Same fix as the header button.
          className={cn(FIELD, "shrink-0 bg-clip-border px-6 text-xs")}
        >
          Assinar
        </Button>
      </form>
    </div>
  )
}

export { SubscribeForm }
