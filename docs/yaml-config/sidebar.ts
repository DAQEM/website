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
                "wiki/getting-started/keybindings",
                "wiki/getting-started/using-the-gui",
                "wiki/getting-started/file-management",
            ],
        },
        {
            type: "category",
            label: "File formats",
            collapsed: false,
            items: [
                "wiki/formats/yaml",
                "wiki/formats/json5",
                "wiki/formats/toml",
                "wiki/formats/hocon",
            ],
        },
        {
            type: "category",
            label: "Development",
            collapsed: false,
            link: { type: "doc", id: "wiki/developer/index" },
            items: [
                "wiki/gradle-setup",
                "wiki/developer/config-builder",
                "wiki/developer/config-types",
                "wiki/developer/validation",
                "wiki/developer/reloading",
                "wiki/developer/documents",
            ],
        },
        {
            type: "category",
            label: "Entry reference",
            collapsed: false,
            items: [
                "wiki/developer/entries/primitives",
                "wiki/developer/entries/strings",
                "wiki/developer/entries/lists-maps",
                "wiki/developer/entries/minecraft",
                "wiki/developer/entries/special",
            ],
        },
        { type: "link", label: "Support", href: "/docs/daqem/wiki/support" },
    ],
};

export default sidebar;
