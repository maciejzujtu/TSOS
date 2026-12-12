import { readdir, readFile, writeFile } from "node:fs/promises"

const root = new URL("../", import.meta.url)
const baseUrl = "https://apps.usos.uj.edu.pl/"
const marker = "<!-- endpoint-audit -->"
const args = process.argv.slice(2)

if (args.some(arg => arg !== "--write")) {
    throw new TypeError("Usage: node scripts/audit-endpoints.mjs [--write]")
}

async function getMetadata(path, params = {}) {
    const url = new URL(path, baseUrl)
    url.search = new URLSearchParams(params).toString()
    const response = await fetch(url, { signal: AbortSignal.timeout(20_000) })
    if (!response.ok) {
        throw new Error(`Metadata request failed: ${response.status} ${url}`)
    }
    return await response.json()
}

function methodLink(path) {
    const parts = path.split("/")
    const name = parts.pop()
    return `[\`${path}\`](${baseUrl}developers/api/${parts.join("/")}/#${name})`
}

function requirements(auth) {
    return [
        `Consumer: ${auth.consumer}`,
        `Token: ${auth.token}`,
        ...(auth.administrative_only ? ["Admin"] : []),
        ...(auth.ssl_required ? ["HTTPS"] : []),
    ].join("; ")
}

const servicesUrl = new URL("src/services/", root)
const localPaths = new Set()
const directories = await readdir(servicesUrl, { withFileTypes: true })
for (const directory of directories.filter(entry => entry.isDirectory())) {
    const source = await readFile(new URL(`${directory.name}/endpoints.ts`, servicesUrl), "utf8")
    // Endpoint definitions use literal paths; avoid counting service calls or documentation.
    for (const match of source.matchAll(/\bpath:\s*["'](services\/[^"']+)["']/g)) {
        if (localPaths.has(match[1])) {
            throw new Error(`Duplicate endpoint definition: ${match[1]}`)
        }
        localPaths.add(match[1])
    }
}

const index = await getMetadata("services/apiref/method_index")
if (!Array.isArray(index) || !index.length || index.some(entry =>
    typeof entry?.name !== "string" || !entry.name.startsWith("services/"))) {
    throw new Error("Unexpected method index response")
}
const remotePaths = new Set(index.map(entry => entry.name))
const missing = [...remotePaths].filter(path => !localPaths.has(path)).sort()
const localOnly = [...localPaths].filter(path => !remotePaths.has(path)).sort()
const details = new Map()
let next = 0
await Promise.all(Array.from({ length: 4 }, async () => {
    while (next < missing.length) {
        const name = missing[next++]
        const method = await getMetadata("services/apiref/method", {
            name,
            fields: "name|deprecated|is_internal|beta|auth_options",
        })
        if (method.name !== name || typeof method.beta !== "boolean" ||
            typeof method.is_internal !== "boolean" ||
            !(method.deprecated === null || typeof method.deprecated === "object") ||
            !Array.isArray(method.auth_options?.scopes)) {
            throw new Error(`Unexpected method metadata: ${name}`)
        }
        details.set(name, method)
    }
}))

const rows = [...details.values()]
const implemented = localPaths.size - localOnly.length
const date = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Warsaw", year: "numeric", month: "2-digit", day: "2-digit",
}).format(new Date())
const lines = [
    "## Generated endpoint inventory",
    "",
    `Checked: ${date} (Europe/Warsaw). Source: [UJ method index](${baseUrl}services/apiref/method_index) and [method metadata](${baseUrl}developers/api/services/apiref/#method).`,
    "",
    `- Published methods: **${remotePaths.size}**.`,
    `- Matching TSOS definitions: **${implemented}** (${(implemented / remotePaths.size * 100).toFixed(1)}%).`,
    `- Missing definitions: **${missing.length}**.`,
    `- Missing nondeprecated, noninternal methods: **${rows.filter(row => !row.deprecated && !row.is_internal).length}**.`,
    `- Missing deprecated methods: **${rows.filter(row => row.deprecated).length}**; beta methods: **${rows.filter(row => row.beta).length}**; internal methods: **${rows.filter(row => row.is_internal).length}**. These flags can overlap.`,
    `- Local definitions absent from this installation's index: **${localOnly.length}**.`,
    "",
    "### Service coverage",
    "",
    "| Service | Defined and published | Published | Missing |",
    "| --- | ---: | ---: | ---: |",
]
const modules = [...new Set([...remotePaths].map(path => path.split("/")[1]))].sort()
for (const module of modules) {
    const paths = [...remotePaths].filter(path => path.split("/")[1] === module)
    const count = paths.filter(path => localPaths.has(path)).length
    lines.push(`| \`${module}\` | ${count} | ${paths.length} | ${paths.length - count} |`)
}

for (const existing of [true, false]) {
    lines.push("", `### ${existing ? "Gaps in existing services" : "Services not yet implemented"}`, "")
    for (const module of modules) {
        const names = missing.filter(path => path.split("/")[1] === module)
        const hasLocal = [...localPaths].some(path => path.split("/")[1] === module)
        if (!names.length || hasLocal !== existing) {
            continue
        }
        lines.push(`#### ${module}`, "", "| Missing method | Status | Requirements | Scopes |", "| --- | --- | --- | --- |")
        for (const name of names) {
            const row = details.get(name)
            const status = [
                ...(row.deprecated ? ["deprecated"] : []),
                ...(row.beta ? ["beta"] : []),
                ...(row.is_internal ? ["internal"] : []),
            ].join(", ") || "current"
            const scopes = row.auth_options.scopes.map(scope => `\`${scope}\``).join(", ") || "—"
            lines.push(`| ${methodLink(name)} | ${status} | ${requirements(row.auth_options)} | ${scopes} |`)
        }
        lines.push("")
    }
}
lines.push("### Deprecated replacements", "", "| Missing deprecated method | Replacement from metadata |", "| --- | --- |")
for (const name of missing.filter(path => details.get(path).deprecated)) {
    const replacement = details.get(name).deprecated.deprecated_by
    lines.push(`| ${methodLink(name)} | ${replacement ? `\`${replacement}\`` : "Consult the official documentation"} |`)
}
if (localOnly.length) {
    lines.push("", "### Local definitions absent upstream", "", ...localOnly.map(path => `- \`${path}\``))
}
const report = `${lines.join("\n").trimEnd()}\n`
if (args.includes("--write")) {
    const target = new URL("docs/remaining-endpoints.md", root)
    const document = await readFile(target, "utf8")
    const position = document.indexOf(marker)
    if (position < 0) {
        throw new Error("Endpoint audit marker is missing; document was not changed")
    }
    await writeFile(target, `${document.slice(0, position)}${marker}\n\n${report}`)
    console.log(`Updated docs/remaining-endpoints.md: ${implemented}/${remotePaths.size} defined, ${missing.length} missing`)
} else {
    console.log(report)
}
