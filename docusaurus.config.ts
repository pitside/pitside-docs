import { themes as prismThemes } from "prism-react-renderer"
import type { Config } from "@docusaurus/types"
import type * as Preset from "@docusaurus/preset-classic"

// https://docusaurus.io/docs/api/docusaurus-config
const config: Config = {
  title: "Pitside Docs",
  tagline: "A management system built for the FIRST Robotics Competition",
  favicon: "img/logoDark.svg",

  url: "https://docs.pitside.app",
  baseUrl: "/",
  // Serve pages without a trailing slash, as VitePress's cleanUrls did.
  trailingSlash: false,

  organizationName: "pitside",
  projectName: "pitside-docs",

  onBrokenLinks: "throw",

  future: {
    v4: true,
  },

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          // Serve docs from the site root so existing URLs such as /welcome keep working.
          routeBasePath: "/",
          sidebarPath: "./sidebars.ts",
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      "@easyops-cn/docusaurus-search-local",
      {
        hashed: true,
        docsRouteBasePath: "/",
        indexBlog: false,
        searchBarShortcutHint: false,
      },
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      logo: {
        alt: "Pitside",
        src: "img/logoDark.svg",
        srcDark: "img/logoLight.svg",
      },
      items: [
        { to: "/welcome", label: "Docs", position: "right" },
        {
          href: "https://api.docs.pitside.app",
          label: "API Docs",
          position: "right",
        },
        // Placed explicitly so the GitHub icon and theme toggle come after it.
        { type: "search", position: "right" },
        {
          href: "https://github.com/pitside",
          position: "right",
          className: "header-github-link",
          "aria-label": "GitHub",
        },
      ],
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
}

export default config
