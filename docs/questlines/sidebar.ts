import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
    sidebar: [
        {
            type: "doc",
            id: "index",
            label: "Overview",
        },
        {
            type: "category",
            label: "Getting started",
            collapsed: false,
            items: [
                "wiki/installation",
                "wiki/playing",
                "wiki/configuration",
            ],
        },
        {
            type: "category",
            label: "Pack making",
            collapsed: true,
            items: [
                "wiki/first-quest",
                "wiki/editor",
                "wiki/book-format",
                "wiki/objectives",
                "wiki/rewards",
                "wiki/world-blocks",
            ],
        },
        {
            type: "category",
            label: "Server administration",
            collapsed: true,
            items: [
                "wiki/teams-and-stages",
                "wiki/commands",
                "wiki/integrations",
            ],
        },
        {
            type: "category",
            label: "Development",
            collapsed: true,
            items: [
                "wiki/gradle-setup",
                "wiki/api",
            ],
        },
        {
            type: "link",
            label: "Support",
            href: "/docs/daqem/wiki/support",
        },
    ],
};

export default sidebar;
