import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import { dependenciesFor, minecraftVersion, projectImage, type Project } from "@site/src/lib/projects";

export default function ProjectHeader(project: Project) {
    const dependencies = dependenciesFor(project);
    const source = `https://github.com/${project.githubSlug}`;
    const isKnot = project.slug === "knot";
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: project.name,
        description: isKnot
            ? "Modern Minecraft 26.4 multi-loader platform library for Fabric and NeoForge (Java 25). Clean replacement for Architectury API using official Fabric Loom and NeoForge ModDevGradle plugins."
            : project.description,
        version: project.version,
        programmingLanguage: "Java",
        runtimePlatform: `Minecraft Java Edition ${minecraftVersion} (Fabric, NeoForge)`,
        url: `https://daqem.com/projects/${project.slug}`,
        codeRepository: source,
        author: {
            "@type": "Organization",
            name: "DAQEM Studios",
            url: "https://daqem.com",
        },
        ...(isKnot
            ? {
                  keywords: [
                      "Minecraft multi-loader",
                      "Minecraft 26.4",
                      "Fabric",
                      "NeoForge",
                      "Java 25",
                      "Architectury API alternative",
                      "Knot",
                  ],
              }
            : {}),
    };
    return (
        <header className="wiki-project">
            <Head>
                <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
                <link
                    rel="alternate"
                    type="text/plain"
                    href={`https://daqem.com/projects/${project.slug}/llms-full.txt`}
                    title={`${project.name} Full AI Documentation`}
                />
            </Head>
            <div className="wiki-identity">
                <img src={projectImage(project)} alt="" width="88" height="88" />
                <div>
                    <div className="wiki-eyebrow">
                        Minecraft {minecraftVersion} · {project.version}
                    </div>
                    <h1>{project.name}</h1>
                    <p>{project.description}</p>
                </div>
            </div>
            <div className="wiki-links">
                <Link to="/docs/daqem/wiki/platforms">Installation</Link>
                <a href={`https://modrinth.com/${project.modrinthSlug}/versions?g=${minecraftVersion}`}>Modrinth</a>
                <a href={`https://www.curseforge.com/minecraft/${project.curseForgeSlug}`}>CurseForge</a>
                <a href={source}>Source</a>
                <a href={`${source}/issues`}>Issues</a>
                <Link to={`pathname:///projects/${project.slug}/llms-full.txt`}>AI Docs (llms-full.txt)</Link>
            </div>
            {dependencies.length > 0 && <div>
                <strong>Dependencies</strong>{" "}
                {dependencies.map((dep, i) => <span key={dep.slug}>
                    {i > 0 && ", "}<Link to={`/projects/${dep.slug}`}>{dep.name}</Link>
                </span>)}
            </div>}
        </header>
    );
}
