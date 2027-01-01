import { useHistory, useLocation } from "@docusaurus/router";
import CodeBlock from "@theme/CodeBlock";
import { dependenciesFor, projects, projectsBySlug } from "@site/src/lib/projects";

export default function DependencySetup({ defaultProject = "arc" }: { defaultProject?: string }) {
    const history = useHistory();
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const requested = params.get("project");
    const project = projects.find(p => p.slug === requested) ?? projectsBySlug[defaultProject];
    const modules = [...dependenciesFor(project), project];
    const artifact = (slug: string) => slug === "tiny-mob-farm-remastered"
        ? "tinymobfarm" : slug.replaceAll("-", "");
    const properties = modules.map(p => `${artifact(p.slug)}_version=${p.version}`).join("\n");
    const repositories = [
        "repositories {",
        '    maven { url = uri("https://maven.daqem.com/releases") }',
        "}",
    ].join("\n");
    return (
        <div>
            <div className="mb-6 flex flex-col gap-3 px-1">
                <label htmlFor="dependency-project-select">
                    <strong>Project for Minecraft 26.4</strong>
                </label>
                <select
                    id="dependency-project-select"
                    className="wiki-select"
                    value={project.slug}
                    onChange={event => history.replace({search: `?project=${event.target.value}`})}
                >
                    {projects.map(p => <option key={p.slug} value={p.slug}>{p.name} · {p.version}</option>)}
                </select>
            </div>
            <CodeBlock language="properties" title="gradle.properties">{properties}</CodeBlock>
            <CodeBlock language="groovy" title="build.gradle">{repositories}</CodeBlock>
            {["common", "fabric", "neoforge"].map(platform => {
                const dependencies = modules.map(p => {
                    const id = artifact(p.slug);
                    return `    implementation "com.daqem.${id}:${id}-${platform}:\${${id}_version}"`;
                });
                return <CodeBlock key={platform} language="groovy" title={`${platform}/build.gradle`}>
                    {["dependencies {", ...dependencies, "}"].join("\n")}
                </CodeBlock>;
            })}
        </div>
    );
}
