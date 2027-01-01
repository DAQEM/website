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
                "wiki/getting-started/quick-start"
            ]
        },
        {
            type: "category",
            label: "Guides",
            collapsed: false,
            items: [
                "wiki/items/lasso",
                "wiki/blocks/farm-tiers",
                "wiki/blocks/automation"
            ]
        },
        {
            type: "category",
            label: "Reference",
            collapsed: false,
            items: [
                "wiki/configuration/index"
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
