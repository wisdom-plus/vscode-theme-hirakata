import { colors } from "./colors.mjs"
import { tokenColors } from "./tokens.mjs"

export const theme = {
  name: "Hirakata",
  semanticHighlighting: true,
  type: "dark",
  tokenColors,
  colors
}

export const themePath = new URL("../themes/hirakata-color-theme.json", import.meta.url)
export const themeJSON = JSON.stringify(theme, null, 2) + "\n"
