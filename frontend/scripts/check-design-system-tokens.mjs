import { readFileSync, readdirSync } from "node:fs"
import { extname, join, relative, resolve } from "node:path"

const tokenSource = readFileSync(resolve("tokens.css"), "utf8")
const documentationSource = readFileSync(
  resolve("src/app/design-system/_data/core-system.ts"),
  "utf8",
)
const designSystemRoot = resolve("src/app/design-system")

function collectSourceFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) return collectSourceFiles(path)
    return [path]
  })
}

const designSystemFiles = collectSourceFiles(designSystemRoot)
  .filter((path) => [".css", ".tsx"].includes(extname(path)))
const designSystemSources = designSystemFiles.map((path) => ({
  path,
  source: readFileSync(path, "utf8"),
}))
const rootStart = tokenSource.indexOf(":root {")
const rootEnd = tokenSource.indexOf("\n}", rootStart)
const rootSource = tokenSource.slice(rootStart, rootEnd)
const declarations = new Map(
  [...rootSource.matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm)]
    .map(([, token, value]) => [token, value.trim()]),
)

function resolveToken(token, seen = new Set()) {
  if (seen.has(token)) throw new Error(`Circular token alias: ${token}`)

  const value = declarations.get(token)
  if (!value) return undefined

  const alias = value.match(/^var\((--[\w-]+)\)$/)
  if (!alias) return value

  return resolveToken(alias[1], new Set(seen).add(token))
}

function normalize(value) {
  const firstUnit = value.match(/^(.+?) \/ -?\d+(?:\.\d+)?px$/)?.[1] ?? value
  const compact = firstUnit.trim().toLowerCase().replace(/\s+/g, " ")
  const rem = compact.match(/^(-?\d+(?:\.\d+)?)rem$/)

  if (rem) return `${Number(rem[1]) * 16}px`
  if (/^-?\d+(?:\.\d+)?$/.test(compact)) return String(Number(compact))
  if (/^0(?:px|rem)$/.test(compact)) return "0"
  return compact
}

const errors = []
const references = new Set([
  ...(documentationSource.match(/--sys-[\w-]+\*?/g) ?? []),
  ...designSystemSources.flatMap(({ source }) => source.match(/--sys-[\w-]+/g) ?? []),
])

for (const reference of references) {
  const exists = reference.endsWith("*")
    ? [...declarations.keys()].some((token) => token.startsWith(reference.slice(0, -1)))
    : declarations.has(reference)

  if (!exists) errors.push(`Missing token: ${reference}`)
}

let verifiedValues = 0
const documentedValuePattern = /token:\s*"((?:--sys|--color-signal)[\w-]*)",\s*value:\s*"([^"]+)"/g

for (const [, token, documentedValue] of documentationSource.matchAll(documentedValuePattern)) {
  if (!/^(?:-?\d|oklch\(|clamp\()/i.test(documentedValue)) continue

  const sourceValue = resolveToken(token)
  if (!sourceValue) {
    errors.push(`Missing token: ${token}`)
    continue
  }

  verifiedValues += 1
  if (normalize(sourceValue) !== normalize(documentedValue)) {
    errors.push(`${token}: tokens.css=${sourceValue}; docs=${documentedValue}`)
  }
}

const rawColorPattern = /#[\da-f]{3,8}\b|(?:oklch|rgba?|hsla?)\(|(?<![-\w])(?:white|black)(?![-\w])|var\(--color-/gi
const rawTailwindColorPattern = /\b(?:bg|text|border|ring|fill|stroke)-(?:white|black|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)(?:-\d{2,3})?\b/g
const rawRulePattern = /(?:border(?:-(?:top|right|bottom|left|block|inline))?|outline):\s*(?:1px|2px)\b/g
const reverseDependencyPattern = /@\/components\/(?:home|wiki|patterns)(?:\/|["'])|_lab-components/g

for (const { path, source } of designSystemSources) {
  const label = relative(resolve(), path)
  const checks = [
    ["raw color", rawColorPattern],
    ["raw Tailwind color", rawTailwindColorPattern],
    ["raw rule width", rawRulePattern],
    ["reverse dependency", reverseDependencyPattern],
  ]

  for (const [name, pattern] of checks) {
    const matches = [...source.matchAll(pattern)]
    for (const match of matches) {
      const line = source.slice(0, match.index).split("\n").length
      errors.push(`${label}:${line}: ${name}: ${match[0]}`)
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"))
  process.exitCode = 1
} else {
  console.log(`Design-system tokens OK: ${references.size} references, ${verifiedValues} values, ${designSystemFiles.length} source files`)
}
