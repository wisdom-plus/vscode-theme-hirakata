import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { palette } from "../src/palette.mjs"
import { theme, themeJSON, themePath } from "../src/theme.mjs"

const manifest = JSON.parse(readFileSync("package.json", "utf8"))
const { colors, tokenColors } = theme

test("VS Code loads the generated theme", () => {
  const [entry] = manifest.contributes.themes
  assert.equal(new URL(entry.path, new URL("../", import.meta.url)).href, themePath.href)
  assert.equal(readFileSync(themePath, "utf8"), themeJSON, "Run npm run build and commit the output")
  assert.equal(manifest.galleryBanner.color, colors["editor.background"])
})

test("all colors use the palette with optional alpha", () => {
  const values = Object.values(palette)
  for (const value of values) assert.match(value, /^#[0-9A-F]{6}$/)
  const used = new Set()
  function check(key, value) {
    assert.match(value, /^#[0-9A-F]{6}([0-9A-F]{2})?$/, key)
    used.add(value.slice(0, 7))
  }
  for (const [key, value] of Object.entries(colors)) check(key, value)
  for (const { name, settings } of tokenColors) {
    for (const key of ["foreground", "background"]) {
      if (key in settings) check(name, settings[key])
    }
  }
  assert.deepEqual(used, new Set(values))
})

test("TextMate selectors are nonempty and unique", () => {
  const seen = new Set()
  for (const { name, scope, settings } of tokenColors) {
    assert.ok(scope?.length && Object.keys(settings).length, name)
    for (const selector of [scope].flat()) {
      assert.ok(selector.trim() && !seen.has(selector), selector)
      seen.add(selector)
    }
  }
})

test("Git and inline edits share line and text highlights", () => {
  for (const [git, edit] of [["inserted", "modified"], ["removed", "original"]]) {
    for (const area of ["Line", "Text"]) {
      const value = colors[`diffEditor.${git}${area}Background`]
      assert.ok(value)
      assert.equal(colors[`inlineEdit.${edit}Changed${area}Background`], value)
    }
  }
})

function luminance(hex) {
  const [r, g, b] = hex.slice(1).match(/../g).map(pair => {
    const c = parseInt(pair, 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

test("core syntax maintains 4.5:1 contrast on normal and active lines", () => {
  for (const scope of ["comment", "entity.name.function", "keyword", "keyword.operator", "constant.numeric", "string"]) {
    const rule = tokenColors.find(rule => [rule.scope].flat().includes(scope))
    const fg = luminance(rule.settings.foreground)
    for (const key of ["editor.background", "editor.lineHighlightBackground"]) {
      const ratio = (fg + 0.05) / (luminance(colors[key]) + 0.05)
      assert.ok(ratio >= 4.5, `${scope} on ${key}: ${ratio.toFixed(2)}`)
    }
  }
})
