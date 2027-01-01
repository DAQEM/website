import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
    sidebar: [
        { type: "doc", id: "index", label: "Overview" },
        {
            type: "category",
            label: "Getting started",
            collapsed: false,
            link: { type: "doc", id: "wiki/getting-started/index" },
            items: [
                "wiki/getting-started/installation",
                "wiki/getting-started/multiloader",
                "wiki/getting-started/migrating-from-architectury",
                "wiki/gradle-setup",
                "wiki/getting-started/setup",
            ],
        },
        {
            type: "category",
            label: "Development",
            collapsed: false,
            link: { type: "doc", id: "wiki/core-concepts/index" },
            items: [
                "wiki/core-concepts/registration",
                "wiki/core-concepts/creative-tabs",
                "wiki/core-concepts/events",
                "wiki/core-concepts/storage",
                "wiki/core-concepts/networking",
                "wiki/core-concepts/reloads",
                "wiki/core-concepts/commands",
                "wiki/core-concepts/transfers",
                "wiki/core-concepts/platform-client",
                "wiki/core-concepts/viewers",
            ],
        },
        { type: "link", label: "Support", href: "/docs/daqem/wiki/support" },
    ],
};

export default sidebar;
