import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";
import { docId, types, type Kind, type Entry } from "./data";
type SidebarItemConfig = Extract<SidebarsConfig[string], unknown[]>[number];

function reference(kind: Kind): SidebarItemConfig {
    const categories = new Set(types[kind].map((entry) => entry.category));
    const document = (entry: Entry) => ({
        type: "doc" as const,
        id: docId(kind, entry),
        label: entry.title,
    });
    const items: SidebarItemConfig[] = [];
    for (const category of categories) {
        const docs = types[kind].filter((entry) => entry.category === category).map(document);
        if (!category) {
            items.push(...docs);
            continue;
        }
        items.push({
            type: "category",
            label: category[0].toUpperCase() + category.slice(1),
            link: { type: "doc", id: `wiki/${kind}_types/${category}/index` },
            collapsed: true,
            items: docs,
        });
    }
    return {
        type: "category",
        label: `${kind[0].toUpperCase()}${kind.slice(1)} types`,
        link: { type: "doc", id: `wiki/${kind}_types/index` },
        collapsed: true,
        items,
    };
}

const sidebar: SidebarsConfig = {
    sidebar: [
        { type: "doc", id: "index", label: "Overview" },
        {
            type: "category",
            label: "Getting started",
            collapsed: false,
            items: ["wiki/installation", "wiki/actions/index"],
        },
        {
            type: "category",
            label: "Guides",
            collapsed: false,
            items: ["wiki/action_holders/index", "wiki/troubleshooting"],
        },
        {
            type: "category",
            label: "Reference",
            collapsed: false,
            items: [
                "wiki/json_formats/index",
                "wiki/action_data/index",
                reference("action"),
                reference("condition"),
                reference("reward"),
                "wiki/number-providers",
            ],
        },
        {
            type: "category",
            label: "Development",
            collapsed: false,
            items: ["wiki/gradle-setup", "wiki/development"],
        },
        { type: "link", label: "Support", href: "/docs/daqem/wiki/support" },
    ],
};

export default sidebar;
