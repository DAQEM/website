import ProjectCard from "@site/src/components/projects/project-card";
import { groups, projects } from "@site/src/lib/projects";

export default function ProjectDirectory() {
    return groups.map(group => (
        <section key={group} className="mb-10">
            <h2>{group}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-1">
                {projects.filter(p => p.group === group).map(project => (
                    <ProjectCard key={project.slug} {...project} />
                ))}
            </div>
        </section>
    ));
}
