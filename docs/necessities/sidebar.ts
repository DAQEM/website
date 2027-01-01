import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
    sidebar: [
        {
            type: "doc",
            id: "index",
            label: "Overview"
        },
        {
            type: "category",
            label: "Getting started",
            collapsed: false,
            items: [
                "wiki/getting-started/installation",
                "wiki/getting-started/configuration"
            ]
        },
        {
            type: "category",
            label: "Guides",
            collapsed: false,
            items: [
                "wiki/features/homes",
                "wiki/features/warps",
                "wiki/features/kits"
            ]
        },
        {
            type: "category",
            label: "Commands and permissions",
            collapsed: false,
            items: [
                "wiki/commands/teleportation",
                "wiki/commands/player-management",
                "wiki/commands/world-management",
                "wiki/commands/inventory-utility",
                "wiki/commands/chat"
            ]
        },
        {
            type: "category",
            label: "Development",
            collapsed: false,
            items: [
                "wiki/gradle-setup",
                "wiki/development/api"
            ]
        },
        {
            type: "link",
            label: "Support",
            href: "/docs/daqem/wiki/support"
        }
    ],
};

export default sidebar;
