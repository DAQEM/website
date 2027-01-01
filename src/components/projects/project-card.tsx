import Link from "@docusaurus/Link";

import { minecraftVersion, projectImage, type Project } from "@site/src/lib/projects";

const ProjectCard = (project: Project) => {
    const {name, slug, description} = project;
    return (
        <Link
            to={`/projects/${slug}`}
            className="grid grid-cols-[64px_1fr] md:grid-cols-[96px_1fr] grid-rows-[max-content_max-content] mc-button gap-4 no-underline hover:no-underline text-white"
        >
            <div className="size-16 md:size-24">
                <img
                    src={projectImage(project)}
                    alt=""
                    className="size-full rounded-lg object-contain"
                />
            </div>
            <div>
                <h3 className="m-0 text-2xl md:text-3xl leading-8 text-white">{name}</h3>
                <small className="text-primary-lighter">Minecraft {minecraftVersion} · {project.version}</small>
            </div>
            <p className="m-0 col-span-2 text-base md:text-lg text-gray-200">
                {description}
            </p>
        </Link>
    );
};

export default ProjectCard;
