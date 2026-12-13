const lightCodeTheme = require('prism-react-renderer/themes/github');
const darkCodeTheme = require('prism-react-renderer/themes/dracula');
const fs = require('fs');
const remarkGwbbcodePath = require.resolve('./plugins/remark-gwbbcode');
const remarkGwbbcode = require(remarkGwbbcodePath);
const gwbbcodeHydratorPath = require.resolve('./src/clientModules/gwbbcodeHydrator');
const localeRedirectPath = require.resolve('./src/clientModules/localeRedirect');

/** @type {import('@docusaurus/types').Config} */
const config = {
    title: 'Zen',
    tagline: 'Speed clear tactics, builds, and community resources',
    url: 'https://zen-guild.github.io',
    baseUrl: '/',
    i18n: {
        defaultLocale: 'en',
        locales: ['en', 'fr'],
        localeConfigs: {
            en: {
                label: 'English',
                htmlLang: 'en',
            },
            fr: {
                label: 'Français',
                htmlLang: 'fr',
            },
        },
    },
    headTags: [
        {
            tagName: 'link',
            attributes: {
                rel: 'preload',
                href: '/img/margo.png',
                as: 'image',
                fetchpriority: 'high',
            },
        },
    ],
    onBrokenLinks: 'warn',
    onBrokenMarkdownLinks: 'warn',
    favicon: 'img/zen-icon.png',
    organizationName: 'zen-guild',
    projectName: 'zen-guild.github.io',
    presets: [
        [
            '@docusaurus/preset-classic',
            {
                docs: {
                    sidebarPath: require.resolve('./sidebars.js'),
                    routeBasePath: 'tactics',
                    editUrl: 'https://github.com/zen-guild/zen-guild.github.io/tree/main/',
                    remarkPlugins: [[remarkGwbbcode, { cacheKey: fs.statSync(remarkGwbbcodePath).mtimeMs }]],
                },
                theme: {
                    customCss: require.resolve('./src/css/custom.css'),
                },
            },
        ],
    ],
    markdown: {
        mermaid: true,
    },
    themes: ['@docusaurus/theme-mermaid'],
    plugins: [
        function gwbbcodeClientPlugin() {
            return {
                name: 'gwbbcode-client-plugin',
                getClientModules() {
                    return [gwbbcodeHydratorPath, localeRedirectPath];
                },
            };
        },
    ],
    themeConfig: {
        image: 'img/zen-banner.png',
        docs: {
            sidebar: {
                autoCollapseCategories: true,
            },
        },
        colorMode: {
            defaultMode: 'dark',
            disableSwitch: true,
            respectPrefersColorScheme: false,
        },
        navbar: {
            title: 'Zen',
            items: [
                {
                    type: 'search',
                    position: 'right',
                },
                {
                    to: '/guild-emblem-designer',
                    label: 'Cape Designer',
                    position: 'right',
                },
                {
                    to: '/about',
                    label: 'About',
                    position: 'right',
                },
                {
                    href: 'https://discord.gg/EZm8W3t5AZ',
                    label: 'Discord',
                    position: 'right',
                },
                {
                    type: 'localeDropdown',
                    position: 'right',
                },
            ],
        },
        footer: {
            style: 'dark',
            copyright: `© ${new Date().getFullYear()} Zen Guild`,
        },
        prism: {
            theme: lightCodeTheme,
            darkTheme: darkCodeTheme,
        },
    },
};

module.exports = config;
