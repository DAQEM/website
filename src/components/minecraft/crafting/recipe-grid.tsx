import { MinecraftAssetsRepository } from "@/lib/renderer/minecraft-repository";
import clsx from "clsx";
import React, { useEffect, useState } from "react";
import { MinecraftItem } from "../minecraft-item";

const TAG_FALLBACKS: Record<string, { item: string; label: string }> = {
    "#minecraft:planks": { item: "minecraft:oak_planks", label: "Any Planks" },
    "#minecraft:logs": { item: "minecraft:oak_log", label: "Any Log" },
    "#minecraft:stone_tool_materials": {
        item: "minecraft:cobblestone",
        label: "Stone Tool Material",
    },
    "#minecraft:wooden_tool_materials": {
        item: "minecraft:oak_planks",
        label: "Any Planks",
    },
};

// Helper to format item ID into a readable name for tooltips
const formatItemName = (itemId: string): string => {
    if (!itemId) return "";
    if (itemId in TAG_FALLBACKS) return TAG_FALLBACKS[itemId].label;
    const cleaned = itemId.startsWith("#") ? itemId.slice(1) : itemId;
    const path = cleaned.split(":")[1] || cleaned;
    return path
        .split("_")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
};

// Represents a single item in the grid
interface GridItem {
    id: string;
    label?: string;
    count?: number;
}

const resolveIngredient = (entry: any): GridItem | null => {
    if (!entry) return null;
    const first = Array.isArray(entry) ? entry[0] : entry;
    const rawId =
        typeof first === "string"
            ? first
            : "item" in first
              ? first.item
              : "tag" in first
                ? `#${first.tag.replace(/^#/, "")}`
                : "id" in first
                  ? first.id
                  : null;
    if (!rawId) return null;
    if (rawId in TAG_FALLBACKS) {
        return { id: TAG_FALLBACKS[rawId].item, label: TAG_FALLBACKS[rawId].label };
    }
    return { id: rawId };
};

// Props for the component
interface RecipeGridProps {
    id?: string;
}

const Tooltip: React.FC<{ text: string; children: React.ReactNode }> = ({
    text,
    children,
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    if (!text) {
        return <>{children}</>;
    }

    const handleMouseMove = (e: React.MouseEvent) => {
        setPosition({ x: e.clientX, y: e.clientY });
    };

    return (
        <div
            className="relative"
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
            onMouseMove={handleMouseMove}
        >
            {children}
            {isVisible && (
                <div
                    style={{
                        position: "fixed",
                        top: position.y + 15,
                        left: position.x + 15,
                    }}
                    className={clsx(
                        "whitespace-nowrap bg-[#100010]/94 font-bold",
                        "py-1 px-2 border-4 border-[#3300A1]/31",
                        "z-10 pointer-events-none",
                    )}
                >
                    {text}
                </div>
            )}
        </div>
    );
};

const RecipeGrid: React.FC<RecipeGridProps> = ({ id }) => {
    const [recipe, setRecipe] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(!!id);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (id) {
            setIsLoading(true);
            MinecraftAssetsRepository.getInstance()
                .getRecipe(id)
                .then((data) => {
                    setRecipe(data);
                    setIsLoading(false);
                })
                .catch((err) => {
                    console.error(err);
                    setError(err.message);
                    setIsLoading(false);
                });
        }
    }, [id]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center gap-6 my-4 mc-card w-fit h-[144px]">
                <div className="animate-pulse text-muted-foreground">
                    Loading recipe...
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center gap-6 my-4 mc-card w-fit h-[144px]">
                <div className="text-destructive">
                    Error loading recipe: {error}
                </div>
            </div>
        );
    }

    if (!recipe) {
        return null;
    }

    const gridItems: (GridItem | null)[] = Array(9).fill(null);
    const { type, result } = recipe;

    if (
        type === "minecraft:crafting_shaped" &&
        recipe.pattern &&
        recipe.key
    ) {
        const { pattern, key } = recipe;
        pattern.forEach((row: string, rowIndex: number) => {
            for (let colIndex = 0; colIndex < row.length; colIndex++) {
                const char = row[colIndex];
                if (char !== " " && key[char]) {
                    const gridIndex = rowIndex * 3 + colIndex;
                    const resolved = resolveIngredient(key[char]);
                    if (resolved) {
                        gridItems[gridIndex] = resolved;
                    }
                }
            }
        });
    } else if (
        type === "minecraft:crafting_shapeless" &&
        recipe.ingredients
    ) {
        const { ingredients } = recipe;
        ingredients.forEach((ingredient: any, index: number) => {
            if (index < 9) {
                const resolved = resolveIngredient(ingredient);
                if (resolved) {
                    gridItems[index] = resolved;
                }
            }
        });
    }

    let resultItem: GridItem | null = null;
    if (result) {
        if (typeof result === "string") {
            resultItem = { id: result };
        } else if (typeof result === "object") {
            resultItem = { id: result.id || result.item, count: result.count };
        }
    }

    const renderSlot = (
        item: GridItem | null,
        className?: string,
        itemClassName?: string,
    ) => (
        <Tooltip text={item ? (item.label ?? formatItemName(item.id)) : ""}>
            <div
                className={clsx(
                    "size-10 mc-card-reversed p-0 m-1 flex items-center justify-center relative",
                    className,
                )}
            >
                {item && (
                    <>
                        <MinecraftItem id={item.id} size={32} />
                        {item.count && item.count > 1 && (
                            <span
                                className="absolute right-0.5 bottom-0 text-sm font-bold text-white z-10"
                                style={{ textShadow: "1px 1px 2px black" }}
                            >
                                {item.count}
                            </span>
                        )}
                    </>
                )}
            </div>
        </Tooltip>
    );

    if (type === "minecraft:smithing_transform") {
        const templateItem = resolveIngredient(recipe.template);
        const baseItem = resolveIngredient(recipe.base);
        const additionItem = resolveIngredient(recipe.addition);
        return (
            <div className="flex flex-wrap items-center justify-center gap-3 my-4 mc-card w-fit">
                <div className="flex items-center gap-1">
                    {renderSlot(templateItem)}
                    {renderSlot(baseItem)}
                    <span className="text-xl font-bold text-gray-300 px-1">+</span>
                    {renderSlot(additionItem)}
                </div>
                <div className="size-12">
                    <img
                        src="/img/crafting/arrow.png"
                        alt="Smithing Arrow"
                        className="size-12"
                    />
                </div>
                {renderSlot(resultItem, "size-14", "size-10")}
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center gap-6 my-4 mc-card w-fit">
            <div className="grid grid-cols-3 grid-rows-3">
                {gridItems.map((item, index) => (
                    <React.Fragment key={index}>
                        {renderSlot(item)}
                    </React.Fragment>
                ))}
            </div>
            <div className="size-12">
                <img
                    src="/img/crafting/arrow.png"
                    alt="Crafting Arrow"
                    className="size-12"
                />
            </div>
            {renderSlot(resultItem, "size-14", "size-10")}
        </div>
    );
};

export default RecipeGrid;
