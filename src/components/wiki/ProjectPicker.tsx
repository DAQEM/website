import { useHistory } from "@docusaurus/router";
import { groups, projects } from "@site/src/lib/projects";

export default function ProjectPicker({path, onNavigate}: {path: string; onNavigate?: () => void}) {
    const history = useHistory();
    const slug = path.split("/")[2];
    return (
        <select
            className="wiki-select"
            aria-label="Switch wiki project"
            value={projects.some(p => p.slug === slug) ? slug : ""}
            onChange={event => {
                const value = event.currentTarget.value;
                history.push(value ? `/projects/${value}` : "/docs/daqem");
                onNavigate?.();
            }}
        >
            <option value="">All projects · Wiki</option>
            {groups.map(group => <optgroup key={group} label={group}>
                {projects.filter(p => p.group === group).map(p =>
                    <option key={p.slug} value={p.slug}>{p.name}</option>
                )}
            </optgroup>)}
        </select>
    );
}
