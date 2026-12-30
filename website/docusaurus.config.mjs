import {
  BASE_URL,
  REPOSITORY_NAME,
  REPOSITORY_URL,
  SITE_ORIGIN,
  SITE_TITLE,
  STRATEGIES_DIRECTORY,
} from "./lib/site.mjs";

const DOCS_PATH = "./generated/docs";

// A strategy page comes from the strategy's README, the others from docs/.
function editUrl({ docPath }) {
  const prefix = `${STRATEGIES_DIRECTORY}/`;
  if (docPath.startsWith(prefix)) {
    const strategy = docPath.slice(prefix.length).replace(/\.md$/, "");

    return `${REPOSITORY_URL}/edit/main/${strategy}/README.md`;
  }

  return `${REPOSITORY_URL}/edit/main/docs/${docPath}`;
}

export default {
  title: SITE_TITLE,
  tagline: "Trading strategies for MetaTrader 5 and 4, with their test results",
  url: SITE_ORIGIN,
  baseUrl: BASE_URL,
  trailingSlash: true,
  future: { faster: { rspackBundler: true, swcJsLoader: true } },
  organizationName: "psyb0t",
  projectName: REPOSITORY_NAME,
  onBrokenLinks: "throw",
  onBrokenAnchors: "throw",
  markdown: { format: "detect", hooks: { onBrokenMarkdownLinks: "throw" } },
  scripts: [{ src: "https://psyb0t.github.io/analytics.js", async: true }],
  staticDirectories: ["generated/static"],
  presets: [
    [
      "classic",
      {
        blog: false,
        sitemap: {
          ignorePatterns: [`${BASE_URL}search`, `${BASE_URL}search/`],
        },
        theme: { customCss: "./src/css/theme.css" },
        docs: {
          path: DOCS_PATH,
          routeBasePath: "/",
          sidebarPath: "./sidebars.mjs",
          editUrl,
        },
      },
    ],
  ],
  themes: [
    [
      "@easyops-cn/docusaurus-search-local",
      {
        docsDir: DOCS_PATH,
        docsRouteBasePath: "/",
        indexBlog: false,
        hashed: true,
      },
    ],
  ],
  themeConfig: {
    navbar: {
      title: "Strategy Workshop strategies",
      items: [
        {
          href: "https://psyb0t.github.io/projects/",
          label: "All projects",
          position: "left",
        },
        { href: REPOSITORY_URL, label: "GitHub", position: "right" },
      ],
    },
    colorMode: { defaultMode: "dark" },
  },
};
