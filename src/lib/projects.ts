export const minecraftVersion = "26.4";
export const groups = ["Gameplay", "Server tools", "Libraries"] as const;

export type Project = {
    name: string;
    description: string;
    slug: string;
    group: (typeof groups)[number];
    version: string;
    dependencies: string[];
    githubSlug: string;
    curseForgeSlug: string;
    modrinthSlug: string;
    image?: string;
};

// Keep the catalog, wiki, dependency examples and project links on the same release.
export const projects: Project[] = [
    {
        name: "Questlines",
        slug: "questlines",
        group: "Gameplay",
        description: "Follow a quest book, build branching quests in game and share progress with a party.",
        version: "23.0.0",
        dependencies: ["arc"],
        githubSlug: "DAQEM/Questlines",
        curseForgeSlug: "mc-mods/questlines",
        modrinthSlug: "mod/questlines",
    },
    {
        name: "Jobs+",
        slug: "jobsplus",
        group: "Gameplay",
        description: "Choose a job, earn coins and unlock power-ups as you mine, build, farm or explore.",
        version: "23.3.0",
        dependencies: ["item-restrictions"],
        githubSlug: "DAQEM/JobsPlus",
        curseForgeSlug: "mc-mods/jobsplus",
        modrinthSlug: "mod/jobsplus",
    },
    {
        name: "Jobs+ Tools",
        slug: "jobsplus-tools",
        group: "Gameplay",
        description: "Mine a tunnel with a hammer, build with a trowel or store experience in a jar.",
        version: "23.1.1",
        dependencies: ["knot"],
        image: "/img/jobsplus-tools/diamond_hammer.png",
        githubSlug: "DAQEM/JobsPlusTools",
        curseForgeSlug: "mc-mods/jobsplustools",
        modrinthSlug: "mod/jobsplustools",
    },
    {
        name: "Tiny Mob Farm Remastered",
        slug: "tiny-mob-farm-remastered",
        group: "Gameplay",
        description: "Capture a mob with a lasso and collect its drops from a single-block farm.",
        version: "23.1.1",
        dependencies: ["yaml-config"],
        githubSlug: "DAQEM/TinyMobFarmRemastered",
        curseForgeSlug: "mc-mods/tiny-mob-farm-remastered",
        modrinthSlug: "mod/tiny-mob-farm-remastered",
    },
    {
        name: "Item Restrictions",
        slug: "item-restrictions",
        group: "Gameplay",
        description: "Control who can craft and use items with rules based on quests, jobs or other conditions.",
        version: "23.3.0",
        dependencies: ["arc"],
        githubSlug: "DAQEM/ItemRestrictions",
        curseForgeSlug: "mc-mods/item-restrictions",
        modrinthSlug: "mod/item-restrictions",
    },
    {
        name: "GriefLogger",
        slug: "grieflogger",
        group: "Server tools",
        description: "Inspect a block or search the server history to find out who changed it and when.",
        version: "23.1.1",
        dependencies: ["yaml-config"],
        githubSlug: "DAQEM/GriefLogger",
        curseForgeSlug: "mc-mods/grieflogger",
        modrinthSlug: "mod/grieflogger",
    },
    {
        name: "Necessities",
        slug: "necessities",
        group: "Server tools",
        description: "Manage homes, warps, kits and everyday server tasks with commands and permissions.",
        version: "23.1.1",
        dependencies: ["yaml-config"],
        githubSlug: "DAQEM/Necessities",
        curseForgeSlug: "mc-mods/necessities",
        modrinthSlug: "mod/necessities-mod",
    },
    {
        name: "Arc Lib",
        slug: "arc",
        group: "Libraries",
        description: "Connect game events to conditions and rewards in a data pack or mod.",
        version: "23.4.1",
        dependencies: ["yaml-config"],
        githubSlug: "DAQEM/ArcLib",
        curseForgeSlug: "mc-mods/arc",
        modrinthSlug: "mod/arc",
    },
    {
        name: "Knot",
        slug: "knot",
        group: "Libraries",
        description: "Share registration, networking, events and game data between Fabric and NeoForge.",
        version: "23.6.1",
        dependencies: [],
        githubSlug: "DAQEM/Knot",
        curseForgeSlug: "mc-mods/knot",
        modrinthSlug: "mod/knot",
    },
    {
        name: "UI Lib",
        slug: "ui-lib",
        group: "Libraries",
        description: "Build Minecraft screens, widgets and movable HUD elements.",
        version: "23.2.0",
        dependencies: [],
        githubSlug: "DAQEM/UILib",
        curseForgeSlug: "mc-mods/ui",
        modrinthSlug: "mod/ui-lib",
    },
    {
        name: "YAML Config",
        slug: "yaml-config",
        group: "Libraries",
        description: "Define settings, validate values and give players an in-game configuration screen.",
        version: "23.4.0",
        dependencies: ["knot", "ui-lib"],
        githubSlug: "DAQEM/YamlConfig",
        curseForgeSlug: "mc-mods/yaml-config",
        modrinthSlug: "mod/yaml-config",
    },
];

export const projectsBySlug: Record<string, Project> = Object.fromEntries(
    projects.map(project => [project.slug, project]),
);

export function projectImage(project: Project) {
    return project.image ?? `/img/projects/${project.slug}.webp`;
}

// Include transitive requirements once, in installation order.
export function dependenciesFor(project: Project): Project[] {
    const required = new Set<Project>();
    function visit(current: Project) {
        for (const slug of current.dependencies) {
            const dependency = projectsBySlug[slug];
            if (!required.has(dependency)) {
                visit(dependency);
                required.add(dependency);
            }
        }
    }
    visit(project);
    return [...required];
}
