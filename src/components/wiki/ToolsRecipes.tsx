import { useState } from "react";
import RecipeGrid from "@site/src/components/minecraft/crafting/recipe-grid";

const TIERS = [
    { id: "wooden", label: "Wooden (Level 1)", hasGrip: true, hasFishingRod: false },
    { id: "stone", label: "Stone (Level 10)", hasGrip: true, hasFishingRod: true },
    { id: "copper", label: "Copper (Level 25)", hasGrip: true, hasFishingRod: true },
    { id: "iron", label: "Iron (Level 40)", hasGrip: true, hasFishingRod: true },
    { id: "golden", label: "Golden (Level 50)", hasGrip: true, hasFishingRod: true },
    { id: "diamond", label: "Diamond (Level 60)", hasGrip: true, hasFishingRod: true },
    { id: "netherite", label: "Netherite (Level 75 · Smithing)", hasGrip: false, hasFishingRod: true },
] as const;

const TOOLS = [
    { id: "hammer", label: "Hammer" },
    { id: "excavator", label: "Excavator" },
    { id: "hatchet", label: "Hatchet" },
    { id: "harvester", label: "Harvester" },
    { id: "fishing_rod", label: "Fishing rod", minStone: true },
    { id: "longsword", label: "Longsword" },
    { id: "compound_bow", label: "Compound bow" },
    { id: "trowel", label: "Trowel" },
    { id: "wrench", label: "Wrench" },
    { id: "wand", label: "Wand" },
    { id: "experience_jar", label: "Experience jar" },
];

export default function ToolsRecipes() {
    const [tierId, setTierId] = useState<(typeof TIERS)[number]["id"]>("iron");
    const tier = TIERS.find((t) => t.id === tierId) ?? TIERS[3];

    const entries: Array<{ id: string; label: string }> = [
        { id: `jobsplustools:${tier.id}_core`, label: "Core" },
        ...(tier.hasGrip ? [{ id: `jobsplustools:${tier.id}_grip`, label: "Grip" }] : []),
        ...TOOLS.filter((tool) => !tool.minStone || tier.hasFishingRod).map((tool) => ({
            id: `jobsplustools:${tier.id}_${tool.id}`,
            label: tool.label,
        })),
    ];

    return (
        <div>
            <div className="mb-6 flex flex-col gap-3 px-1">
                <label htmlFor="jobsplus-tools-tier-select">
                    <strong>Material tier</strong>
                </label>
                <select
                    id="jobsplus-tools-tier-select"
                    className="wiki-select"
                    value={tier.id}
                    onChange={(event) => setTierId(event.target.value as (typeof TIERS)[number]["id"])}
                >
                    {TIERS.map((t) => (
                        <option key={t.id} value={t.id}>
                            {t.label}
                        </option>
                    ))}
                </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {entries.map((entry) => (
                    <div key={entry.id}>
                        <h3 className="mb-2 text-lg">{entry.label}</h3>
                        <RecipeGrid id={entry.id} />
                    </div>
                ))}
            </div>
        </div>
    );
}
