import { ThemeClassNames } from "@docusaurus/theme-common";
import {
    useAnnouncementBar,
    useScrollPosition,
} from "@docusaurus/theme-common/internal";
import { translate } from "@docusaurus/Translate";
import type { Props } from "@theme/DocSidebar/Desktop/Content";
import DocSidebarItems from "@theme/DocSidebarItems";
import clsx from "clsx";
import { type ReactNode, useState } from "react";

import { Button } from "@/components/ui/button";
import ProjectPicker from "@site/src/components/wiki/ProjectPicker";
import { projectsBySlug } from "@site/src/lib/projects";
import styles from "./styles.module.css";

function useShowAnnouncementBar() {
    const { isActive } = useAnnouncementBar();
    const [showAnnouncementBar, setShowAnnouncementBar] = useState(isActive);

    useScrollPosition(
        ({ scrollY }) => {
            if (isActive) {
                setShowAnnouncementBar(scrollY === 0);
            }
        },
        [isActive],
    );
    return isActive && showAnnouncementBar;
}

export default function DocSidebarDesktopContent({
    path,
    sidebar,
    className,
}: Props): ReactNode {
    const showAnnouncementBar = useShowAnnouncementBar();

    const project = projectsBySlug[path.split("/")[2]];

    return (
        <div
            className={clsx("flex flex-col", className)}
            style={{
                // 1. Constrain the total height to the viewport minus the header
                height: "calc(100vh - var(--ifm-navbar-height))",
                // 2. Ensure the sidebar stays sticky on the screen
                position: "sticky",
                top: "var(--ifm-navbar-height)",
            }}
        >
            <div className="wiki-picker">
                <ProjectPicker path={path} />
                <small>Minecraft 26.4{project && ` · ${project.version}`}</small>
            </div>

            {/* Scrollable Navigation Menu */}
            <nav
                aria-label={translate({
                    id: "theme.docs.sidebar.navAriaLabel",
                    message: "Docs sidebar",
                    description: "The ARIA label for the sidebar navigation",
                })}
                className={clsx(
                    "menu thin-scrollbar",
                    styles.menu,
                    showAnnouncementBar && styles.menuWithAnnouncementBar,
                )}
                style={{
                    // 3. FORCE the nav to take only available space and scroll
                    flex: "1 1 0px",
                    overflowY: "auto",
                    overflowX: "hidden",
                }}
            >
                <ul
                    className={clsx(
                        ThemeClassNames.docs.docSidebarMenu,
                        "menu__list",
                    )}
                >
                    <DocSidebarItems
                        items={sidebar}
                        activePath={path}
                        level={1}
                    />
                </ul>
            </nav>

            <div className="p-4 bg-card-background border-t border-border mt-auto shrink-0 flex flex-col gap-4">
                <p className="text-sm m-0">
                    Need a server for{" "}
                    <strong>{project?.name || "Minecraft"}</strong>?
                </p>
                <Button variant="default" size="sm" asChild className="w-full">
                    <a
                        href="https://bisecthosting.com/DAQEM?r=Sidebar"
                        target="_blank"
                        rel="sponsored noopener noreferrer"
                    >
                        Use code <span>'DAQEM'</span> (25% off)
                    </a>
                </Button>
                <p className="text-xs text-gray-400 m-0">
                    Affiliate partner link — supports DAQEM Studios at no extra cost.
                </p>
            </div>
        </div>
    );
}
