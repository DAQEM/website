import type * as DocsPlugin from "@docusaurus/plugin-content-docs";
import type * as Preset from "@docusaurus/preset-classic";
import type { Config } from "@docusaurus/types";
import { themes as prismThemes } from "prism-react-renderer";
import { projects } from "./src/lib/projects";

const config: Config = {
    title: "DAQEM Studios",
    tagline: "Dive into a world of wonder.",
    favicon: "img/favicon.ico",
    future: {
        v4: true,
    },
    url: "https://daqem.com",
    baseUrl: "/",
    onBrokenLinks: "throw",
    onBrokenAnchors: "throw",
    trailingSlash: false,
    markdown: {
        hooks: {
            onBrokenMarkdownLinks: "throw",
            onBrokenMarkdownImages: "throw",
        },
    },
    i18n: {
        defaultLocale: "en",
        locales: ["en"],
    },
    presets: [
        [
            "classic",
            {
                docs: false,
                blog: {
                    showReadingTime: true,
                    blogTitle: "DAQEM Studios News",
                    blogDescription:
                        "The latest news and updates from DAQEM Studios about our Minecraft mods and projects.",
                    blogSidebarTitle: "Recent News",
                    routeBasePath: "news",
                    path: "blog",
                    feedOptions: {
                        type: ["rss", "atom"],
                        xslt: true,
                        title: "DAQEM Studios News Feed",
                        description:
                            "The latest news and updates from DAQEM Studios about our Minecraft mods and projects.",
                        copyright: `Copyright © ${new Date().getFullYear()} DAQEM Studios.`,
                    },
                    onInlineTags: "warn",
                    onInlineAuthors: "warn",
                    onUntruncatedBlogPosts: "warn",
                },
                theme: {
                    customCss: "./src/css/custom.css",
                },
                sitemap: {
                    changefreq: "weekly",
                    priority: 0.5,
                    ignorePatterns: ["/tags/**"],
                    filename: "sitemap.xml",
                },
            } satisfies Preset.Options,
        ],
    ],

    headTags: [
        {
            tagName: "link",
            attributes: {
                rel: "alternate",
                type: "text/plain",
                href: "https://daqem.com/llms.txt",
                title: "DAQEM Studios Documentation Index for AI Agents (llms.txt)",
            },
        },
        {
            tagName: "link",
            attributes: {
                rel: "alternate",
                type: "text/plain",
                href: "https://daqem.com/llms-full.txt",
                title: "DAQEM Studios Complete Documentation for AI Agents (llms-full.txt)",
            },
        },
        {
            tagName: "script",
            attributes: {
                type: "application/ld+json",
            },
            innerHTML: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "DAQEM Studios",
                url: "https://daqem.com",
                logo: "https://daqem.com/img/icon.png",
                sameAs: [
                    "https://github.com/DAQEM",
                    "https://modrinth.com/organization/daqem-studios",
                    "https://www.curseforge.com/members/daqem",
                    "https://daqem.com/discord",
                ],
            }),
        },
    ],
    themeConfig: {
        metadata: [
            {
                name: "keywords",
                content:
                    "minecraft 26.4, minecraft mods, daqem, knot, multi-loader minecraft mod, fabric, neoforge, architectury alternative, questlines, jobsplus, jobs+, grieflogger, arc lib, yaml config, ui lib, item restrictions",
            },
            {
                name: "description",
                content:
                    "Official Minecraft 26.4 documentation for DAQEM Studios: Knot (multi-loader Fabric & NeoForge library), Questlines, Jobs+, GriefLogger, Arc Lib, YAML Config, and UI Lib.",
            },
        ],
        image: "img/social-card.jpg",
        colorMode: {
            defaultMode: "dark",
            disableSwitch: true,
        },
        navbar: {
            logo: {
                alt: "DAQEM Studios Logo",
                src: "img/logo.svg",
                srcDark: "img/logo-dark.svg",
                width: 1040 / 8,
                height: 448 / 8,
                href: "/",
            },
            items: [
                {
                    to: "/#projects",
                    label: "Projects",
                    position: "right",

                },
                { to: "/docs/daqem", label: "Wiki", position: "right", activeBaseRegex: "^/(projects/|docs/daqem)" },
                { to: "/news", label: "News", position: "right" },
                {
                    to: "https://maven.daqem.com",
                    label: "Maven",
                    position: "right",
                },
            ],
        },
        footer: {
            links: [
                {
                    title: "Projects",
                    items: [
                        ...projects
                            .map((project) => ({
                                label: project.name,
                                to: `/projects/${project.slug}`,
                            }))
                            .slice(0, 5),
                        {
                            label: "All Projects",
                            to: "/#projects",
                        },
                    ],
                },
                {
                    title: "Community",
                    items: [
                        {
                            label: "Discord",
                            href: "https://daqem.com/discord",
                        },
                        {
                            label: "GitHub",
                            href: "https://github.com/DAQEM",
                        },
                        {
                            label: "CurseForge",
                            href: "https://www.curseforge.com/members/daqem",
                        },
                        {
                            label: "Modrinth",
                            href: "https://modrinth.com/organization/daqem-studios",
                        },
                        {
                            label: "Ko-fi",
                            href: "https://ko-fi.com/daqem",
                        },
                        {
                            label: "AI Docs (llms.txt)",
                            to: "pathname:///llms.txt",
                        },
                    ],
                },
                {
                    title: "Legal",
                    items: [
                        {
                            label: "Privacy Policy",
                            to: "/privacy-policy",
                        },
                        {
                            label: "Terms of Service",
                            to: "/terms-of-service",
                        },
                        {
                            html: '<button type="button" data-open-cookie-settings class="footer__link-item bg-transparent border-0 p-0 cursor-pointer text-inherit font-inherit">Cookie Settings</button>',
                        },
                    ],
                },
            ],
            copyright:
                "NOT AN OFFICIAL MINECRAFT SERVICE. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.",
        },
        prism: {
            theme: prismThemes.github,
            darkTheme: prismThemes.dracula,
            additionalLanguages: ["java", "yaml", "groovy", "properties"],
        },
        tableOfContents: {
            maxHeadingLevel: 5,
        },
        announcementBar: {
            id: "bisect_hosting_partner",
            content: `Partnered with <strong class="text-white">BisectHosting</strong> (affiliate)! Use code <span class="font-mono bg-white/10 px-1 rounded mx-1 text-base">DAQEM</span> for <strong class="text-green-400">25% OFF</strong>. <a href="https://bisecthosting.com/DAQEM?r=AnnouncementBar" target="_blank" rel="sponsored noopener noreferrer" class="underline decoration-blue-400 hover:text-blue-300 mx-2 font-bold">Get Server</a> <button id="bisect-learn-more" class="underline decoration-zinc-400 hover:text-white cursor-pointer bg-transparent border-0 p-0 text-inherit font-medium">Learn More</button>`,
            backgroundColor: "var(--ifm-color-primary)",
            textColor: "#ffffff",
            isCloseable: true,
        },
    } satisfies Preset.ThemeConfig,
    plugins: [
        "./src/plugins/webpack-alias.ts",
        "./src/plugins/tailwind-plugin.ts",
        "./src/plugins/llms-txt-plugin.ts",
        [
            "@docusaurus/plugin-content-docs",
            {
                id: "default",
                path: "docs/daqem",
                routeBasePath: "/docs/daqem",
                sidebarPath: "docs/daqem/sidebar.ts",
                sidebarCollapsed: false,
                editUrl: "https://github.com/DAQEM/website/tree/main/",
            } satisfies Partial<DocsPlugin.PluginOptions>,
        ],
        ...projects.map((project) => [
            "@docusaurus/plugin-content-docs",
            {
                id: project.slug,
                path: `docs/${project.slug}`,
                routeBasePath: `/projects/${project.slug}`,
                sidebarPath: `docs/${project.slug}/sidebar.ts`,
                sidebarCollapsed: false,
                editUrl: "https://github.com/DAQEM/website/tree/main/",
            } satisfies Partial<DocsPlugin.PluginOptions>,
        ]),
        [
            "@docusaurus/plugin-pwa",
            {
                debug: process.env.NODE_ENV !== "production",
                offlineModeActivationStrategies: [
                    "appInstalled",
                    "standalone",
                    "queryString",
                ],
                pwaHead: [
                    {
                        tagName: "link",
                        rel: "icon",
                        href: "/img/icon.png",
                    },
                    {
                        tagName: "link",
                        rel: "manifest",
                        href: "/manifest.json",
                    },
                    {
                        tagName: "meta",
                        name: "theme-color",
                        content: "rgb(0, 115, 255)",
                    },
                    {
                        tagName: "meta",
                        name: "apple-mobile-web-app-capable",
                        content: "yes",
                    },
                    {
                        tagName: "meta",
                        name: "apple-mobile-web-app-status-bar-style",
                        content: "#000",
                    },
                    {
                        tagName: "link",
                        rel: "apple-touch-icon",
                        href: "/img/icon.png",
                    },
                    {
                        tagName: "link",
                        rel: "mask-icon",
                        href: "/img/icon.svg",
                        color: "rgb(0, 115, 255)",
                    },
                    {
                        tagName: "meta",
                        name: "msapplication-TileImage",
                        content: "/img/icon.png",
                    },
                    {
                        tagName: "meta",
                        name: "msapplication-TileColor",
                        content: "#000",
                    },
                ],
            },
        ],
    ],
    themes: [
        [
            require.resolve("@easyops-cn/docusaurus-search-local"),
            /** @type {import("@easyops-cn/docusaurus-search-local").PluginOptions} */
            {
                hashed: true,
                indexBlog: false,
                explicitSearchResultPath: true,
                language: ["en"],
                searchBarShortcutKeymap: "/",
                docsRouteBasePath: [
                    "/docs/daqem",
                    ...projects.map((project) => `/projects/${project.slug}`),
                ],
            },
        ],
    ],
};

export default config;
