/**
 * The site palette, flattened to hex for email.
 *
 * Mail clients are years behind the browser: no oklch, no custom properties,
 * no media queries worth relying on. These are the light-theme tokens from
 * `app/globals.css` converted once, so the letter that lands in an inbox is
 * the same graphite on chalk as the site. Keep them in step by hand.
 */
export const email = {
  background: "#f1f0ec", // --background
  paper: "#f9f8f6", // --card
  foreground: "#1c1d1f", // --foreground, o grafite
  muted: "#56585b", // --muted-foreground
  secondary: "#e4e3de", // --secondary
  border: "#d2d1cc", // --border
  accent: "#0f3880", // --accent
  navy: "#071d44", // .navy, o azul da marca
} as const

/** Georgia is the only high-contrast serif that is safe everywhere. */
export const serif = "Georgia, 'Times New Roman', Times, serif"
export const sans =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif"
export const mono =
  "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Courier New', monospace"
