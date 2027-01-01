import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
    sidebar: [
        { type: "doc", id: "index", label: "Overview" },
        {
            type: "category",
            label: "Getting started",
            collapsed: false,
            items: [
                "wiki/getting-started",
                "wiki/gradle-setup",
                "wiki/what-is-not",
            ],
        },
        {
            type: "category",
            label: "Screens",
            collapsed: false,
            items: [
                "wiki/screens/abstract-screen",
                "wiki/screens/container-screen",
                "wiki/screens/layers",
                "wiki/patterns/screen-state",
                "wiki/backgrounds",
            ],
        },
        {
            type: "category",
            label: "Components",
            collapsed: false,
            link: { type: "doc", id: "wiki/components/index" },
            items: [
                "wiki/components/layout",
                "wiki/components/text",
                "wiki/components/visual",
            ],
        },
        {
            type: "category",
            label: "Widgets",
            collapsed: false,
            link: { type: "doc", id: "wiki/widgets/index" },
            items: [
                "wiki/widgets/input",
                "wiki/widgets/scrolling",
                "wiki/widgets/pickers",
            ],
        },
        {
            type: "category",
            label: "Advanced views",
            collapsed: false,
            items: [
                "wiki/skill-tree",
                "wiki/graph",
                "wiki/hud",
            ],
        },
        { type: "link", label: "Support", href: "/docs/daqem/wiki/support" },
    ],
};

export default sidebar;
