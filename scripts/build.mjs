import { writeFileSync } from "node:fs"
import { themePath, themeJSON } from "../src/theme.mjs"

writeFileSync(themePath, themeJSON)
