import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

const { publisher, name, version } = JSON.parse(readFileSync("package.json", "utf8"))
assert.equal(publisher + "." + name, "wisdom.hirakata")
assert.match(version, /^\d+\.\d+\.\d+$/)
assert.equal(process.env.GITHUB_REF_NAME, "v" + version, "Tag must match package.json")
const changelog = readFileSync("CHANGELOG.md", "utf8")
assert.equal(changelog.match(/^## .+$/m)?.[0], `## [${version}]`, "Check the latest changelog heading")
