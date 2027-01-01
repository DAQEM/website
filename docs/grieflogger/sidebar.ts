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
            link: {
                type: "doc",
                id: "wiki/getting-started/index"
            },
            items: [
                "wiki/getting-started/installation",
                "wiki/getting-started/configuration"
            ]
        },
        {
            type: "category",
            label: "Investigations",
            collapsed: false,
            link: {
                type: "doc",
                id: "wiki/inspecting-lookup/index"
            },
            items: [
                "wiki/inspecting-lookup/inspect-command",
                "wiki/inspecting-lookup/lookup-command",
                "wiki/inspecting-lookup/pages",
                {
                    type: "category",
                    label: "Filters",
                    collapsed: false,
                    link: {
                        type: "doc",
                        id: "wiki/inspecting-lookup/filters/index"
                    },
                    items: [
                        "wiki/inspecting-lookup/filters/action-filter",
                        "wiki/inspecting-lookup/filters/user-filter",
                        "wiki/inspecting-lookup/filters/radius-filter",
                        "wiki/inspecting-lookup/filters/time-filter",
                        "wiki/inspecting-lookup/filters/include-filter",
                        "wiki/inspecting-lookup/filters/exclude-filter"
                    ]
                }
            ]
        },
        {
            type: "category",
            label: "Recorded actions",
            collapsed: false,
            link: {
                type: "doc",
                id: "wiki/player-actions/index"
            },
            items: [
                "wiki/player-actions/block-interactions",
                "wiki/player-actions/item-usage",
                "wiki/player-actions/player-sessions",
                "wiki/player-actions/chat-commands"
            ]
        },
        {
            type: "category",
            label: "Database",
            collapsed: false,
            link: {
                type: "doc",
                id: "wiki/database/index"
            },
            items: [
                "wiki/database/sqlite",
                "wiki/database/mysql"
            ]
        },
        {
            type: "category",
            label: "Development",
            collapsed: false,
            link: {
                type: "doc",
                id: "wiki/development/index"
            },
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
