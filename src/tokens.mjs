import { palette } from "./palette.mjs"

const punctuation = [
  "punctuation.definition.admonition.markdown",
  "punctuation.definition.heading",
  "punctuation.definition.table.vertical-line",
  "punctuation.definition.table.horizontal-line",
  "punctuation.definition.table.alignments",
  "punctuation.definition.bold",
  "punctuation.definition.italic",
  "punctuation.definition.list_item",
  "punctuation.definition.raw",
  "markup.checkbox.markdown",
  "punctuation.definition.list_item.todo.pending",
  "meta.link punctuation.definition",
  "meta.link.inline markup.underline.link",
  "meta.link.reference.markdown constant.other.reference.link.markdown",
  "punctuation.definition.entity.html",
  "meta.separator.markdown",
  "markup.table.markdown punctuation.definition.table.vertical-line.markdown",
  "meta.definition.language.raw.block.fenced.markdown"
]

function admonition(kind, color) {
  const prefix = "markup.admonition.markdown" + (kind ? "." + kind.toLowerCase() : "")
  const suffix = kind ? " (" + kind + ")" : ""
  return [
    {
      name: "Markdown - Admonition Punctuation" + suffix,
      scope: punctuation.map(scope => prefix + " " + scope),
      settings: { foreground: color + "75" }
    },
    {
      name: "Markdown - Admonition Section Type" + suffix,
      scope: prefix + " entity.name.admonition.markdown",
      settings: { fontStyle: "bold", foreground: color }
    },
    {
      name: "Markdown - Admonition Quote" + suffix,
      scope: prefix + " markup.quote punctuation.definition.blockquote.markdown",
      settings: { foreground: color + "35" }
    }
  ]
}

export const tokenColors = [
  {
    name: "Comments",
    scope: [
      "comment",
      "punctuation.definition.comment"
    ],
    settings: {
      fontStyle: "italic",
      foreground: palette.comment
    }
  },
  {
    name: "Liquid/Nunjucks/Jekyll Tags",
    scope: [
      "punctuation.output.jekyll",
      "punctuation.frontmatter.jekyll",
      "punctuation.output.liquid",
      "punctuation.output.njk"
    ],
    settings: {
      foreground: palette.variable
    }
  },
  {
    name: "Jekyll Operators",
    scope: [
      "entity.name.tag.jekyll",
      "entity.name.tag.liquid",
      "entity.name.tag.njk"
    ],
    settings: {
      foreground: palette.mauve,
      fontStyle: "italic"
    }
  },
  {
    name: "Jekyll Variable",
    scope: [
      "punctuation.tag.jekyll",
      "punctuation.tag.liquid",
      "punctuation.tag.njk"
    ],
    settings: {
      foreground: palette.lightGray
    }
  },
  {
    name: "Jekyll Content",
    scope: [
      "variable.other.jekyll",
      "variable.other.liquid",
      "variable.other.njk"
    ],
    settings: {
      foreground: palette.lightGray
    }
  },
  {
    name: "Jekyll arguments",
    scope: [
      "support.function.with-args.jekyll"
    ],
    settings: {
      fontStyle: "italic"
    }
  },
  {
    name: "Javascript JSDoc Symbol",
    scope: "entity.name.type.instance.jsdoc",
    settings: {
      foreground: palette.yellow
    }
  },
  {
    name: "Variable",
    scope: [
      "variable",
      "string constant.other.placeholder"
    ],
    settings: {
      foreground: palette.variable
    }
  },
  {
    name: "Invalid",
    scope: "invalid",
    settings: {
      foreground: palette.red
    }
  },
  {
    name: "Invalid",
    scope: "invalid.deprecated",
    settings: {
      foreground: palette.red
    }
  },
  {
    name: "Keyword, Storage",
    scope: [
      "keyword",
      "storage.type",
      "storage.modifier"
    ],
    settings: {
      foreground: palette.keyword
    }
  },
  {
    name: "Operator, Misc",
    scope: [
      "keyword.operator",
      "constant.other.color",
      "punctuation",
      "meta.tag",
      "punctuation.definition.tag",
      "punctuation.separator.inheritance.php",
      "punctuation.definition.tag.html",
      "punctuation.definition.tag.begin.html",
      "punctuation.definition.tag.end.html",
      "punctuation.section.embedded",
      "keyword.other.template",
      "keyword.other.substitution"
    ],
    settings: {
      foreground: palette.operator
    }
  },
  {
    name: "Tag",
    scope: [
      "entity.name.tag",
      "meta.tag.sgml",
      "markup.deleted.git_gutter"
    ],
    settings: {
      foreground: palette.red
    }
  },
  {
    name: "Function, Special Method, Block Level",
    scope: [
      "entity.name.function",
      "variable.function",
      "support.function",
      "keyword.other.special-method",
      "meta.block-level"
    ],
    settings: {
      foreground: palette.blue
    }
  },
  {
    name: "Other Variable, String Link",
    scope: [
      "support.other.variable",
      "string.other.link"
    ],
    settings: {
      foreground: palette.red
    }
  },
  {
    name: "Number, Constant, Function Argument, Tag Attribute, Embedded",
    scope: [
      "constant.numeric",
      "constant.language",
      "support.constant",
      "constant.character",
      "variable.parameter",
      "keyword.other.unit"
    ],
    settings: {
      foreground: palette.peach
    }
  },
  {
    name: "String, Symbols, Inherited Class, Markup Heading",
    scope: [
      "string",
      "constant.other.symbol",
      "constant.other.key",
      "entity.other.inherited-class",
      "markup.heading",
      "markup.inserted.git_gutter",
      "meta.group.braces.curly constant.other.object.key.js string.unquoted.label.js"
    ],
    settings: {
      foreground: palette.green
    }
  },
  {
    name: "Class, Support",
    scope: [
      "entity.name.class",
      "entity.name.type.class",
      "entity.name.type.module.ruby",
      "entity.name.type.go",
      "entity.name.type.ts",
      "entity.name.type.tsx",
      "entity.name.type.interface.ts",
      "entity.name.type.interface.tsx",
      "entity.name.type.enum.ts",
      "entity.name.type.enum.tsx",
      "entity.name.type.alias.ts",
      "entity.name.type.alias.tsx",
      "entity.name.type.module.ts",
      "entity.name.type.module.tsx",
      "support.type",
      "support.class",
      "support.other.namespace.use.php",
      "meta.use.php",
      "support.other.namespace.php",
      "markup.changed.git_gutter"
    ],
    settings: {
      foreground: palette.green
    }
  },
  {
    name: "Sub-methods",
    scope: [
      "entity.name.module.js",
      "variable.import.parameter.js",
      "variable.other.class.js"
    ],
    settings: {
      foreground: palette.red
    }
  },
  {
    name: "Language methods",
    scope: "variable.language",
    settings: {
      fontStyle: "italic",
      foreground: palette.red
    }
  },
  {
    name: "entity.name.method.js",
    scope: "entity.name.method.js",
    settings: {
      foreground: palette.blue
    }
  },
  {
    name: "meta.method.js",
    scope: [
      "meta.class-method.js entity.name.function.js",
      "variable.function.constructor"
    ],
    settings: {
      foreground: palette.blue
    }
  },
  {
    name: "Attributes",
    scope: "entity.other.attribute-name",
    settings: {
      foreground: palette.indigo
    }
  },
  {
    name: "Inserted",
    scope: "markup.inserted",
    settings: {
      foreground: palette.green
    }
  },
  {
    name: "Deleted",
    scope: "markup.deleted",
    settings: {
      foreground: palette.gitRed
    }
  },
  {
    name: "Changed",
    scope: "markup.changed",
    settings: {
      foreground: palette.indigo
    }
  },
  {
    name: "Regular Expressions",
    scope: "string.regexp",
    settings: {
      foreground: palette.teal
    }
  },
  {
    name: "Escape Characters",
    scope: "constant.character.escape",
    settings: {
      foreground: palette.peach
    }
  },
  {
    name: "URL",
    scope: [
      "*url*",
      "*link*",
      "*uri*"
    ],
    settings: {
      fontStyle: "underline"
    }
  },
  {
    name: "Search Results Nums",
    scope: "constant.numeric.line-number.find-in-files - match",
    settings: {
      foreground: palette.rust
    }
  },
  {
    name: "Search Results Lines",
    scope: "entity.name.filename.find-in-files",
    settings: {
      foreground: palette.green
    }
  },
  {
    name: "Decorators",
    scope: [
      "tag.decorator.js entity.name.tag.js",
      "tag.decorator.js punctuation.definition.tag.js"
    ],
    settings: {
      fontStyle: "italic",
      foreground: palette.steelBlue
    }
  },
  {
    name: "ES7 Bind Operator",
    scope: "source.js constant.other.object.key.js string.unquoted.label.js",
    settings: {
      fontStyle: "italic",
      foreground: palette.gitRed
    }
  },
  {
    name: "JSON Key - Level 8",
    scope: [
      "source.json meta meta meta meta meta meta meta meta meta meta meta meta meta meta meta meta.structure.dictionary.json string.quoted.double.json - meta meta meta meta meta meta meta meta meta meta meta meta meta meta meta meta.structure.dictionary.json meta.structure.dictionary.value.json string.quoted.double.json",
      "source.json meta meta meta meta meta meta meta meta meta meta meta meta meta meta meta meta.structure.dictionary.json punctuation.definition.string - meta meta meta meta meta meta meta meta meta meta meta meta meta meta meta meta.structure.dictionary.json meta.structure.dictionary.value.json punctuation.definition.string"
    ],
    settings: {
      foreground: palette.gitRed + "BF"
    }
  },
  {
    name: "JSON Key - Level 7",
    scope: [
      "source.json meta meta meta meta meta meta meta meta meta meta meta meta meta meta.structure.dictionary.json string.quoted.double.json - meta meta meta meta meta meta meta meta meta meta meta meta meta meta.structure.dictionary.json meta.structure.dictionary.value.json string.quoted.double.json",
      "source.json meta meta meta meta meta meta meta meta meta meta meta meta meta meta.structure.dictionary.json punctuation.definition.string - meta meta meta meta meta meta meta meta meta meta meta meta meta meta.structure.dictionary.json meta.structure.dictionary.value.json punctuation.definition.string"
    ],
    settings: {
      foreground: palette.steelBlue + "BF"
    }
  },
  {
    name: "JSON Key - Level 6",
    scope: [
      "source.json meta meta meta meta meta meta meta meta meta meta meta meta.structure.dictionary.json string.quoted.double.json - meta meta meta meta meta meta meta meta meta meta meta meta.structure.dictionary.json meta.structure.dictionary.value.json string.quoted.double.json",
      "source.json meta meta meta meta meta meta meta meta meta meta meta meta.structure.dictionary.json punctuation.definition.string - meta meta meta meta meta meta meta meta meta meta meta meta.structure.dictionary.json meta.structure.dictionary.value.json punctuation.definition.string"
    ],
    settings: {
      foreground: palette.yellow + "BF"
    }
  },
  {
    name: "JSON Key - Level 5",
    scope: [
      "source.json meta meta meta meta meta meta meta meta meta meta.structure.dictionary.json string.quoted.double.json - meta meta meta meta meta meta meta meta meta meta.structure.dictionary.json meta.structure.dictionary.value.json string.quoted.double.json",
      "source.json meta meta meta meta meta meta meta meta meta meta.structure.dictionary.json punctuation.definition.string - meta meta meta meta meta meta meta meta meta meta.structure.dictionary.json meta.structure.dictionary.value.json punctuation.definition.string"
    ],
    settings: {
      foreground: palette.indigo + "BF"
    }
  },
  {
    name: "JSON Key - Level 4",
    scope: [
      "source.json meta meta meta meta meta meta meta meta.structure.dictionary.json string.quoted.double.json - meta meta meta meta meta meta meta meta.structure.dictionary.json meta.structure.dictionary.value.json string.quoted.double.json",
      "source.json meta meta meta meta meta meta meta meta.structure.dictionary.json punctuation.definition.string - meta meta meta meta meta meta meta meta.structure.dictionary.json meta.structure.dictionary.value.json punctuation.definition.string"
    ],
    settings: {
      foreground: palette.coral
    }
  },
  {
    name: "JSON Key - Level 3",
    scope: [
      "source.json meta meta meta meta meta meta.structure.dictionary.json string.quoted.double.json - meta meta meta meta meta meta.structure.dictionary.json meta.structure.dictionary.value.json string.quoted.double.json",
      "source.json meta meta meta meta meta meta.structure.dictionary.json punctuation.definition.string - meta meta meta meta meta meta.structure.dictionary.json meta.structure.dictionary.value.json punctuation.definition.string"
    ],
    settings: {
      foreground: palette.gitRed
    }
  },
  {
    name: "JSON Key - Level 2",
    scope: [
      "source.json meta meta meta meta.structure.dictionary.json string.quoted.double.json - meta meta meta meta.structure.dictionary.json meta.structure.dictionary.value.json string.quoted.double.json",
      "source.json meta meta meta meta.structure.dictionary.json punctuation.definition.string - meta meta meta meta.structure.dictionary.json meta.structure.dictionary.value.json punctuation.definition.string"
    ],
    settings: {
      foreground: palette.steelBlue
    }
  },
  {
    name: "JSON Key - Level 1",
    scope: [
      "source.json meta meta.structure.dictionary.json string.quoted.double.json - meta meta.structure.dictionary.json meta.structure.dictionary.value.json string.quoted.double.json",
      "source.json meta meta.structure.dictionary.json punctuation.definition.string - meta meta.structure.dictionary.json meta.structure.dictionary.value.json punctuation.definition.string"
    ],
    settings: {
      foreground: palette.yellow
    }
  },
  {
    name: "JSON Key - Level 0",
    scope: [
      "source.json meta.structure.dictionary.json string.quoted.double.json - meta.structure.dictionary.json meta.structure.dictionary.value.json string.quoted.double.json",
      "source.json meta.structure.dictionary.json punctuation.definition.string - meta.structure.dictionary.json meta.structure.dictionary.value.json punctuation.definition.string"
    ],
    settings: {
      foreground: palette.indigo
    }
  },
  {
    name: "Markdown - Plain",
    scope: [
      "text.html.markdown",
      "punctuation.definition.list_item.markdown"
    ],
    settings: {
      foreground: palette.variable
    }
  },
  {
    scope: "punctuation.definition.list.begin.markdown",
    settings: {
      foreground: palette.steelBlue
    }
  },
  {
    name: "Markdown - Markup Raw Inline",
    scope: "text.html.markdown markup.raw.inline",
    settings: {
      foreground: palette.variable
    }
  },
  {
    name: "Markdown - Line Break",
    scope: "text.html.markdown meta.dummy.line-break",
    settings: {
      foreground: palette.rose + "50"
    }
  },
  {
    name: "Markdown - Heading",
    scope: [
      "markdown.heading",
      "markup.heading | markup.heading entity.name",
      "markup.heading.markdown punctuation.definition.heading.markdown"
    ],
    settings: {
      foreground: palette.crimson
    }
  },
  {
    name: "Markup - Italic",
    scope: [
      "markup.italic",
      "markup.italic string"
    ],
    settings: {
      fontStyle: "italic"
    }
  },
  {
    name: "Markup - Bold",
    scope: [
      "markup.bold",
      "markup.bold string"
    ],
    settings: {
      fontStyle: "bold"
    }
  },
  {
    name: "Markup - Bold & Italic",
    scope: [
      "markup.bold markup.italic",
      "markup.italic markup.bold",
      "markup.quote markup.bold",
      "markup.bold markup.italic string",
      "markup.italic markup.bold string",
      "markup.quote markup.bold string"
    ],
    settings: {
      fontStyle: "bold italic"
    }
  },
  {
    name: "Markup - Underline",
    scope: "markup.underline",
    settings: {
      fontStyle: "underline",
      foreground: palette.green
    }
  },
  {
    name: "Markdown - Blockquote",
    scope: "markup.quote punctuation.definition.blockquote.markdown",
    settings: {
      fontStyle: "",
      foreground: palette.rose + "16"
    }
  },
  {
    name: "Markup - Quote",
    scope: "markup.quote",
    settings: {
      fontStyle: "italic",
      foreground: palette.muted
    }
  },
  {
    name: "Markdown - Link",
    scope: "string.other.link.title.markdown",
    settings: {
      foreground: palette.steelBlue
    }
  },
  {
    name: "Markdown - Link Description",
    scope: "string.other.link.description.title.markdown",
    settings: {
      foreground: palette.indigo
    }
  },
  {
    name: "Markdown - Link Anchor",
    scope: "constant.other.reference.link.markdown",
    settings: {
      foreground: palette.yellow
    }
  },
  {
    name: "Markup - Raw Block",
    scope: "markup.raw.block",
    settings: {
      foreground: palette.variable + "CC"
    }
  },
  {
    name: "Markdown - Fenced Code Block Variable",
    scope: [
      "markup.raw.block.fenced.markdown",
      "punctuation.section.class.end"
    ],
    settings: {
      foreground: palette.variable
    }
  },
  {
    name: "Markdown - Fenced Bode Block Punctuation",
    scope: [
      "punctuation.definition.fenced.markdown",
      "meta.definition.language.raw.block.fenced.markdown"
    ],
    settings: {
      fontStyle: "",
      foreground: palette.rose + "50"
    }
  },
  {
    name: "Markdown - Fenced Language",
    scope: "variable.language.fenced.markdown",
    settings: {
      fontStyle: "",
      foreground: palette.muted
    }
  },
  {
    name: "Markdown - Separator",
    scope: "meta.separator",
    settings: {
      fontStyle: "bold",
      foreground: palette.muted
    }
  },
  {
    name: "Markup - Table",
    scope: "markup.table",
    settings: {
      foreground: palette.variable + "CC"
    }
  },
  {
    name: "Markdown - Punctuation Definition",
    scope: [
      "text.html.markdown punctuation.definition",
      "text.html.markdown.note punctuation.definition.list_item.markdown",
      "markup.table.markdown punctuation.definition.table.vertical-line.markdown",
      "text.html.markdown markup.checkbox.markdown"
    ],
    settings: {
      fontStyle: "",
      foreground: palette.rose + "50"
    }
  },
  {
    name: "Markdown - HTML Punctuation Definition",
    scope: "text.html.markdown meta.disable-markdown punctuation.definition",
    settings: {
      foreground: palette.teal
    }
  },
  {
    name: "Markdown - TODO Done",
    scope: "punctuation.definition.list_item.todo.done",
    settings: {
      foreground: palette.green
    }
  },
  {
    name: "Markdown - TODO Cancelled",
    scope: "punctuation.definition.list_item.todo.cancelled",
    settings: {
      foreground: palette.gitRed
    }
  },
  {
    name: "Markdown - TODO GitHub Checkbox",
    scope: "markup.checkbox.markdown markup.checkbox.checked_symbol.markdown",
    settings: {
      foreground: palette.green
    }
  },
  {
    name: "Markdown - Admonition Section Title",
    scope: "markup.admonition.markdown string.other.admonition.title.markdown",
    settings: {
      fontStyle: "bold",
      foreground: palette.variable
    }
  },
  ...admonition("", palette.violet),
  ...admonition("Hint", palette.steelBlue),
  ...admonition("Warning", palette.yellow),
  ...admonition("Danger", palette.gitRed),
  ...admonition("Attention", palette.green)
]
