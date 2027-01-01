import fs from "node:fs";
import path from "node:path";
import type { LoadContext, Plugin } from "@docusaurus/types";
import { docId as arcDocId, matches as arcMatches, types as arcTypes, type Kind as ArcKind } from "../../docs/arc/data";
import { dependenciesFor, groups, minecraftVersion, projects, projectsBySlug, type Project } from "../lib/projects";

const SITE_URL = "https://daqem.com";

type DocEntry = {
    pluginSlug: string; // "daqem" or project slug
    docId: string; // relative path without extension (e.g. "index", "wiki/installation")
    route: string; // URL path without trailing slash (e.g. "/projects/knot", "/projects/knot/wiki/gradle-setup")
    mdRoute: string; // e.g. "/projects/knot.md"
    title: string;
    description?: string;
    markdown: string;
};

function artifactId(slug: string): string {
    return slug === "tiny-mob-farm-remastered" ? "tinymobfarm" : slug.replaceAll("-", "");
}

function renderDependencySetupMarkdown(slug: string): string {
    const project = projectsBySlug[slug] ?? projectsBySlug["arc"];
    const modules = [...dependenciesFor(project), project];
    const props = modules.map((p) => `${artifactId(p.slug)}_version=${p.version}`).join("\n");
    const blocks = [
        "```properties title=\"gradle.properties\"",
        props,
        "```",
        "",
        "```groovy title=\"build.gradle\"",
        "repositories {",
        '    maven { url = uri("https://maven.daqem.com/releases") }',
        "}",
        "```",
    ];
    for (const platform of ["common", "fabric", "neoforge"]) {
        blocks.push(
            "",
            `\`\`\`groovy title="${platform}/build.gradle"`,
            "dependencies {",
            ...modules.map((p) => {
                const id = artifactId(p.slug);
                return `    implementation "com.daqem.${id}:${id}-${platform}:\${${id}_version}"`;
            }),
            "}",
            "```",
        );
    }
    return blocks.join("\n");
}

function renderProjectHeaderMarkdown(project: Project): string {
    const deps = dependenciesFor(project);
    const id = artifactId(project.slug);
    const lines = [
        `# ${project.name}`,
        "",
        `> ${project.description}`,
        "",
        `- **Minecraft:** ${minecraftVersion} (Fabric & NeoForge, Java 25)`,
        `- **Version:** \`${project.version}\``,
        `- **Maven repository:** \`https://maven.daqem.com/releases\``,
        `- **Maven coordinates:** \`com.daqem.${id}:${id}-common:${project.version}\`, \`com.daqem.${id}:${id}-fabric:${project.version}\`, \`com.daqem.${id}:${id}-neoforge:${project.version}\``,
        `- **Dependencies:** ${deps.length ? deps.map((d) => `[${d.name}](${SITE_URL}/projects/${d.slug}.md)`).join(", ") : "None"}`,
        `- **Links:** [Modrinth](https://modrinth.com/${project.modrinthSlug}/versions?g=${minecraftVersion}) · [CurseForge](https://www.curseforge.com/minecraft/${project.curseForgeSlug}) · [GitHub](https://github.com/${project.githubSlug}) · [Full AI docs](${SITE_URL}/projects/${project.slug}/llms-full.txt)`,
    ];
    return lines.join("\n");
}

function renderProjectDirectoryMarkdown(): string {
    const sections: string[] = [];
    for (const group of groups) {
        sections.push(`## ${group}`, "");
        for (const p of projects.filter((item) => item.group === group)) {
            sections.push(
                `- **[${p.name}](${SITE_URL}/projects/${p.slug}.md)** (\`${p.version}\`, [full docs](${SITE_URL}/projects/${p.slug}/llms-full.txt)) — ${p.description}`,
            );
        }
        sections.push("");
    }
    return sections.join("\n").trim();
}

function renderPlatformsTableMarkdown(): string {
    const rows = [
        "| Project | Version | Other DAQEM mods |",
        "| --- | --- | --- |",
        ...projects.map(
            (p) =>
                `| [${p.name}](${SITE_URL}/projects/${p.slug}.md) | \`${p.version}\` | ${dependenciesFor(p).map((d) => d.name).join(", ") || "None"} |`,
        ),
    ];
    return rows.join("\n");
}

function renderMavenTableMarkdown(): string {
    const rows = [
        "| Project | Version | Common | Fabric | NeoForge |",
        "| --- | --- | --- | --- | --- |",
        ...projects.map((p) => {
            const id = artifactId(p.slug);
            return `| [${p.name}](${SITE_URL}/projects/${p.slug}.md) | \`${p.version}\` | \`com.daqem.${id}:${id}-common:${p.version}\` | \`com.daqem.${id}:${id}-fabric:${p.version}\` | \`com.daqem.${id}:${id}-neoforge:${p.version}\` |`;
        }),
    ];
    return rows.join("\n");
}

function renderArcCompatibleTypesMarkdown(docId: string): string {
    const parts = docId.split("/");
    const kind = parts[1]?.replace(/_types$/, "") as ArcKind | undefined;
    if (!kind || !(kind in arcTypes)) return "";
    const current = arcTypes[kind].find((entry) => arcDocId(kind, entry) === docId);
    if (!current) return "";

    if (kind !== "action" && !current.requires && !current.events) {
        return `Works across all [action types](${SITE_URL}/projects/arc/wiki/action_types.md).`;
    }

    if (kind === "action") {
        const conditions = arcTypes.condition.filter((entry) => arcMatches(current, entry));
        const rewards = arcTypes.reward.filter((entry) => arcMatches(current, entry));
        return [
            `**Compatible conditions (${conditions.length}):** ${conditions.map((e) => `\`${e.id}\``).join(", ") || "None"}`,
            "",
            `**Compatible rewards (${rewards.length}):** ${rewards.map((e) => `\`${e.id}\``).join(", ") || "None"}`,
        ].join("\n");
    }

    const actions = arcTypes.action.filter((entry) => arcMatches(entry, current));
    return `**Compatible actions (${actions.length}):** ${actions.map((e) => `\`${e.id}\``).join(", ") || "None"}`;
}

function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
    if (!match) return { meta: {}, body: raw };
    const meta: Record<string, string> = {};
    for (const line of match[1].split(/\r?\n/)) {
        const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
        if (!m) continue;
        const val = m[2].trim().replace(/^["']|["']$/g, "");
        if (val) meta[m[1]] = val;
    }
    return { meta, body: raw.slice(match[0].length) };
}

function convertMdxToCleanMarkdown(
    raw: string,
    pluginSlug: string,
    docId: string,
    route: string,
): { title: string; description?: string; slug?: string; markdown: string } {
    const { meta, body } = parseFrontmatter(raw);
    const title = meta.title || docId.split("/").pop() || pluginSlug;
    const description = meta.description;
    const slug = meta.slug;

    let text = body;

    // Remove MDX import lines outside fenced code blocks
    const lines = text.split(/\r?\n/);
    const filtered: string[] = [];
    let inFence = false;
    for (const line of lines) {
        if (/^\s*```/.test(line)) {
            inFence = !inFence;
            filtered.push(line);
            continue;
        }
        if (!inFence && /^\s*import\s+[\s\S]*?\s+from\s+["'][^"']+["'];?\s*$/.test(line)) {
            continue;
        }
        filtered.push(line);
    }
    text = filtered.join("\n");

    // Expand known JSX components into clean Markdown
    text = text.replace(
        /<ProjectHeader\s+\{\.\.\.projectsBySlug\["([^"]+)"\]\}\s*\/>/g,
        (_, pSlug: string) => (projectsBySlug[pSlug] ? renderProjectHeaderMarkdown(projectsBySlug[pSlug]) : ""),
    );
    text = text.replace(
        /<DependencySetup(?:\s+defaultProject="([^"]+)")?\s*\/>/g,
        (_, pSlug?: string) => renderDependencySetupMarkdown(pSlug || (pluginSlug === "daqem" ? "knot" : pluginSlug)),
    );
    text = text.replace(/<ProjectDirectory\s*\/>/g, () => renderProjectDirectoryMarkdown());
    text = text.replace(/<CompatibleTypes\s*\/>/g, () => renderArcCompatibleTypesMarkdown(docId));

    // Replace JSX tables in daqem/wiki/platforms.mdx and daqem/wiki/gradle-setup.mdx
    if (pluginSlug === "daqem" && docId === "wiki/platforms") {
        text = text.replace(/<table>[\s\S]*?<\/table>/, renderPlatformsTableMarkdown());
    }
    if (pluginSlug === "daqem" && docId === "wiki/gradle-setup") {
        text = text.replace(/<table>[\s\S]*?<\/table>/, renderMavenTableMarkdown());
    }

    // Convert Docusaurus admonitions to readable Markdown blockquotes
    text = text.replace(
        /^:::(note|tip|info|warning|danger|caution)(?:\s+([^\n]+))?\r?\n([\s\S]*?)\r?\n:::\s*$/gm,
        (_, kind: string, customTitle: string | undefined, content: string) => {
            const label = customTitle ? customTitle.trim() : kind.charAt(0).toUpperCase() + kind.slice(1);
            const quoted = content
                .trim()
                .split(/\r?\n/)
                .map((l) => `> ${l}`)
                .join("\n");
            return `> **${label}:**\n${quoted}`;
        },
    );

    // Strip any remaining self-closing JSX tags like <DocCardList ... /> or <RecipeGrid ... />
    text = text.replace(/<DocCardList[^>]*\/>/g, "");
    text = text.replace(/<RecipeGrid\s+id="([^"]+)"\s*\/>/g, (_, id: string) => `*Crafting recipe: \`${id}\`*`);
    text = text.replace(
        /<ToolsRecipes\s*\/>/g,
        "Interactive crafting and smithing recipe viewer for all 7 material tiers (wooden, stone, copper, iron, golden, diamond, netherite) covering core, grip, hammer, excavator, hatchet, harvester, fishing_rod (stone+), longsword, compound_bow, trowel, wrench, wand, and experience_jar (`jobsplustools:<tier>_<tool>`).",
    );

    text = text.replace(/\n{3,}/g, "\n\n").trim();

    const hasTopH1 = /^#\s+/m.test(text);
    const headerLines: string[] = [];
    if (!hasTopH1) {
        headerLines.push(`# ${title}`, "");
        if (description) {
            headerLines.push(`> ${description}`, "");
        }
    }
    headerLines.push(`Source: ${SITE_URL}${route}`, "");

    return {
        title,
        description,
        slug,
        markdown: `${headerLines.join("\n")}${text}\n`,
    };
}

function walkDocs(dir: string, baseDir: string, out: string[] = []): string[] {
    if (!fs.existsSync(dir)) return out;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            walkDocs(full, baseDir, out);
        } else if (entry.isFile() && /\.(md|mdx)$/i.test(entry.name)) {
            out.push(path.relative(baseDir, full).replace(/\\/g, "/"));
        }
    }
    return out.sort();
}

function computeRoute(routeBasePath: string, docId: string, customSlug?: string): string {
    const base = routeBasePath.replace(/\/$/, "");
    if (customSlug) {
        const cleanSlug = customSlug.replace(/^\/+|\/+$/g, "");
        return cleanSlug ? `${base}/${cleanSlug}` : base;
    }
    if (docId === "index") return base;
    if (docId.endsWith("/index")) return `${base}/${docId.slice(0, -"/index".length)}`;
    return `${base}/${docId}`;
}

function writeFileEnsureDir(filePath: string, content: string): void {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, content, "utf8");
}

function injectMarkdownAlternateLink(outDir: string, route: string, mdRoute: string): void {
    const cleanRoute = route.replace(/^\/+/, "");
    const candidates = [
        path.join(outDir, `${cleanRoute}.html`),
        path.join(outDir, cleanRoute, "index.html"),
    ];
    for (const htmlFile of candidates) {
        if (!fs.existsSync(htmlFile)) continue;
        const html = fs.readFileSync(htmlFile, "utf8");
        const tag = `<link rel="alternate" type="text/markdown" href="${SITE_URL}${mdRoute}" title="Markdown for AI agents">`;
        if (html.includes(`href="${SITE_URL}${mdRoute}"`)) return;
        const updated = html.replace("</head>", `${tag}</head>`);
        if (updated !== html) {
            fs.writeFileSync(htmlFile, updated, "utf8");
        }
        return;
    }
}

export default function llmsTxtPlugin(context: LoadContext): Plugin<void> {
    return {
        name: "daqem-llms-txt-plugin",
        async postBuild({ outDir }) {
            const siteDir = context.siteDir;
            const collections: Array<{ slug: string; docsDir: string; routeBasePath: string; name: string }> = [
                {
                    slug: "daqem",
                    docsDir: path.join(siteDir, "docs/daqem"),
                    routeBasePath: "/docs/daqem",
                    name: "DAQEM Studios Global Wiki",
                },
                ...projects.map((p) => ({
                    slug: p.slug,
                    docsDir: path.join(siteDir, "docs", p.slug),
                    routeBasePath: `/projects/${p.slug}`,
                    name: p.name,
                })),
            ];

            const docsByCollection = new Map<string, DocEntry[]>();

            for (const col of collections) {
                const files = walkDocs(col.docsDir, col.docsDir);
                const entries: DocEntry[] = [];
                for (const rel of files) {
                    const docId = rel.replace(/\.(md|mdx)$/i, "");
                    const raw = fs.readFileSync(path.join(col.docsDir, rel), "utf8");
                    const { meta } = parseFrontmatter(raw);
                    const route = computeRoute(col.routeBasePath, docId, meta.slug);
                    const mdRoute = `${route}.md`;
                    const converted = convertMdxToCleanMarkdown(raw, col.slug, docId, route);
                    entries.push({
                        pluginSlug: col.slug,
                        docId,
                        route,
                        mdRoute,
                        title: converted.title,
                        description: converted.description,
                        markdown: converted.markdown,
                    });

                    // Write clean .md mirror for every doc page
                    writeFileEnsureDir(path.join(outDir, mdRoute.replace(/^\/+/, "")), converted.markdown);
                    // Inject <link rel="alternate" type="text/markdown"> into built HTML
                    injectMarkdownAlternateLink(outDir, route, mdRoute);
                }

                // Order: index first, then getting-started/installation/multiloader/migrating, then rest alphabetically
                entries.sort((a, b) => {
                    const score = (d: DocEntry) => {
                        if (d.docId === "index") return 0;
                        if (d.docId.includes("multiloader")) return 1;
                        if (d.docId.includes("migrating-from-architectury")) return 2;
                        if (d.docId.includes("installation")) return 3;
                        if (d.docId.includes("gradle-setup")) return 4;
                        if (d.docId.includes("getting-started")) return 5;
                        return 10;
                    };
                    const diff = score(a) - score(b);
                    return diff !== 0 ? diff : a.docId.localeCompare(b.docId);
                });

                docsByCollection.set(col.slug, entries);
            }

            // Generate per-project /projects/<slug>/llms.txt and /projects/<slug>/llms-full.txt
            for (const project of projects) {
                const entries = docsByCollection.get(project.slug) ?? [];
                const id = artifactId(project.slug);
                const deps = dependenciesFor(project);

                const projectLlmsIndex = [
                    `# ${project.name} (Minecraft ${minecraftVersion} · ${project.version})`,
                    "",
                    `> ${project.description}`,
                    "",
                    `- **Full single-file documentation for AI agents:** ${SITE_URL}/projects/${project.slug}/llms-full.txt`,
                    `- **Minecraft:** ${minecraftVersion} (Fabric & NeoForge, Java 25)`,
                    `- **Maven:** \`https://maven.daqem.com/releases\` — \`com.daqem.${id}:${id}-common:${project.version}\`, \`${id}-fabric\`, \`${id}-neoforge\``,
                    `- **Dependencies:** ${deps.length ? deps.map((d) => `${d.name} (${d.version})`).join(", ") : "None"}`,
                    `- **Source:** https://github.com/${project.githubSlug}`,
                    "",
                    "## Documentation pages (Markdown)",
                    "",
                    ...entries.map((e) =>
                        `- [${e.title}](${SITE_URL}${e.mdRoute})${e.description ? `: ${e.description}` : ""}`,
                    ),
                    "",
                ].join("\n");

                writeFileEnsureDir(path.join(outDir, "projects", project.slug, "llms.txt"), projectLlmsIndex);

                const projectLlmsFull = [
                    `# ${project.name} — Complete Documentation (Minecraft ${minecraftVersion} · ${project.version})`,
                    "",
                    `> ${project.description}`,
                    "",
                    `Canonical index: ${SITE_URL}/projects/${project.slug}/llms.txt`,
                    `Site index: ${SITE_URL}/llms.txt`,
                    "",
                    ...entries.map((e) => `---\n\n${e.markdown}`),
                ].join("\n");

                writeFileEnsureDir(path.join(outDir, "projects", project.slug, "llms-full.txt"), projectLlmsFull);
            }

            // Generate root /llms.txt (llmstxt.org standard)
            const knot = projectsBySlug["knot"];
            const knotEntries = docsByCollection.get("knot") ?? [];
            const daqemEntries = docsByCollection.get("daqem") ?? [];

            const rootLlms: string[] = [
                `# DAQEM Studios — Minecraft ${minecraftVersion} Mods & Multi-Loader Libraries`,
                "",
                `> Official documentation for DAQEM Studios' Minecraft Java Edition ${minecraftVersion} (Java 25, Fabric & NeoForge) ecosystem. **Knot** (\`com.daqem.knot\`, v${knot.version}) is the modern multi-loader platform library for building shared Fabric and NeoForge mods using official Fabric Loom and NeoForge ModDevGradle plugins—a clean, lightweight replacement for Architectury API with no custom Loom fork or \`@ExpectPlatform\` bytecode rewriting.`,
                "",
                "## Build a Multi-Loader Minecraft 26.4 Mod with Knot (Start Here)",
                "",
                `- [Complete Knot AI Documentation (single file)](${SITE_URL}/projects/knot/llms-full.txt): Entire Knot ${knot.version} API, multi-loader Gradle setup, and Architectury migration guide in one Markdown file.`,
                `- [Build a Multi-Loader Mod (Fabric + NeoForge)](${SITE_URL}/projects/knot/wiki/getting-started/multiloader.md): Copy-pasteable Gradle workspace using official Fabric Loom + NeoForge ModDevGradle and Java 25.`,
                `- [Migrating from Architectury API to Knot](${SITE_URL}/projects/knot/wiki/getting-started/migrating-from-architectury.md): Side-by-side API mapping table and before/after Java examples for replacing Architectury API.`,
                `- [Knot Gradle Setup](${SITE_URL}/projects/knot/wiki/gradle-setup.md): Maven repository (\`https://maven.daqem.com/releases\`) and \`knot-common\`, \`knot-fabric\`, \`knot-neoforge\` coordinates.`,
                `- [Knot Project Setup](${SITE_URL}/projects/knot/wiki/getting-started/setup.md): Initializing \`new Knot(MOD_ID)\` across Common, Fabric, and NeoForge.`,
                ...knotEntries
                    .filter((e) => e.docId.startsWith("wiki/core-concepts/") && e.docId !== "wiki/core-concepts/index")
                    .map((e) => `- [Knot — ${e.title}](${SITE_URL}${e.mdRoute})${e.description ? `: ${e.description}` : ""}`),
                "",
                "## Complete AI Bundles (Per Project)",
                "",
                `Repository for all artifacts: \`https://maven.daqem.com/releases\``,
                "",
                `- [Site-wide Full Documentation](${SITE_URL}/llms-full.txt): Combined Markdown docs for DAQEM global guides, Knot, UI Lib, YAML Config, Questlines, Jobs+, Jobs+ Tools, Item Restrictions, Tiny Mob Farm Remastered, GriefLogger, Necessities, and Arc Lib guides.`,
                ...projects.map((p) => {
                    const id = artifactId(p.slug);
                    return `- [${p.name} (${p.version})](${SITE_URL}/projects/${p.slug}/llms-full.txt) ([index](${SITE_URL}/projects/${p.slug}/llms.txt), \`com.daqem.${id}:${id}-common:${p.version}\`): ${p.description}`;
                }),
                "",
                "## Global Guides (Installation, Data Packs & Maven)",
                "",
                ...daqemEntries
                    .filter((e) => e.docId !== "wiki/json_formats/block")
                    .map((e) => `- [${e.title}](${SITE_URL}${e.mdRoute})${e.description ? `: ${e.description}` : ""}`),
                "",
                "## All Project Documentation (Markdown)",
                "",
            ];

            for (const p of projects) {
                if (p.slug === "knot") continue; // Already featured in Start Here
                rootLlms.push(`### ${p.name} (${p.version})`, "");
                const entries = docsByCollection.get(p.slug) ?? [];
                // For Arc Lib (200+ reference pages), list top-level guides and point to its dedicated index
                const listed =
                    p.slug === "arc"
                        ? entries.filter((e) => !e.docId.match(/^wiki\/(action|condition|reward)_types\/[^/]+\/(?!index$)/))
                        : entries;
                for (const e of listed) {
                    rootLlms.push(`- [${e.title}](${SITE_URL}${e.mdRoute})${e.description ? `: ${e.description}` : ""}`);
                }
                if (p.slug === "arc") {
                    rootLlms.push(
                        `- [All 190+ Arc action, condition & reward type pages](${SITE_URL}/projects/arc/llms.txt) ([complete bundle](${SITE_URL}/projects/arc/llms-full.txt))`,
                    );
                }
                rootLlms.push("");
            }

            rootLlms.push(
                "## Optional",
                "",
                `- [Vanilla 26.4 Block IDs Reference](${SITE_URL}/docs/daqem/wiki/json_formats/block.md): Complete table of vanilla Minecraft 26.4 block IDs.`,
                `- [Arc Lib Complete Type Reference (190+ pages)](${SITE_URL}/projects/arc/llms-full.txt): Full reference for every individual Arc action, condition, and reward type.`,
                "",
            );

            writeFileEnsureDir(path.join(outDir, "llms.txt"), rootLlms.join("\n"));

            // Generate root /llms-full.txt (concise, comprehensive bundle excluding the 1,300-line vanilla block table and 190 individual Arc leaf pages which live in /projects/arc/llms-full.txt)
            const fullSections: string[] = [
                `# DAQEM Studios — Complete Wiki for AI Agents (Minecraft ${minecraftVersion})`,
                "",
                `> Index: ${SITE_URL}/llms.txt`,
                `> Dedicated Knot bundle: ${SITE_URL}/projects/knot/llms-full.txt`,
                `> Dedicated Arc Lib full type reference (190+ types): ${SITE_URL}/projects/arc/llms-full.txt`,
                "",
            ];

            // Put Knot first so any context-window truncation still preserves Knot completely!
            const fullOrder = ["knot", "daqem", ...projects.map((p) => p.slug).filter((s) => s !== "knot")];
            for (const slug of fullOrder) {
                const entries = docsByCollection.get(slug) ?? [];
                for (const e of entries) {
                    if (slug === "daqem" && e.docId === "wiki/json_formats/block") continue;
                    if (slug === "arc" && e.docId.match(/^wiki\/(action|condition|reward)_types\/[^/]+\/(?!index$)/)) {
                        continue;
                    }
                    fullSections.push("---", "", e.markdown);
                }
            }

            writeFileEnsureDir(path.join(outDir, "llms-full.txt"), fullSections.join("\n"));
        },
    };
}
