// Turns the repository into the site's pages. Each strategy page is the
// strategy's README.md followed by the text of its files, so the README on
// GitHub, the site and the llms files cannot disagree.

import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";

import {
  GUIDE_PAGES,
  HOME_PAGE,
  REPOSITORY_URL,
  SITE_TITLE,
  SITE_URL,
  SKILL_NAME,
  SKILL_URL,
  STRATEGIES_DIRECTORY,
} from "./site.mjs";

const README = "README.md";
const DOCS_DIRECTORY = "docs";
const RULE_DIRECTORIES = ["Strategies", "Signals", "Levels", "Exits"];
const STRATEGY_TABLE_MARKER = "<!-- strategies -->";
const SITE_ROOT = "/";

const MIN_DESCRIPTION_LENGTH = 50;
const MAX_DESCRIPTION_LENGTH = 170;

const FENCED_BLOCK = /^(`{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm;
const MARKDOWN_LINK = /(\]\()([^)\s]+)(\))/g;
const EXTERNAL_LINK = /^[a-z][a-z0-9+.-]*:/i;
const SITE_FILE = /^[^#/]+\.[a-z]+$/;
const FRONT_MATTER = /^---\n([\s\S]*?)\n---\n+/;
const STRATEGY_TABLE = /^\| Strategy \|[^\n]*\n(?:\|[^\n]*\n?)+/m;

function read(root, file) {
  return readFileSync(path.join(root, file), "utf8").replaceAll("\r\n", "\n");
}

function listFiles(root, directory) {
  if (!existsSync(path.join(root, directory))) {
    return [];
  }

  return readdirSync(path.join(root, directory), { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => path.posix.join(directory, entry.name))
    .sort();
}

function checkDescription(description, source) {
  const { length } = description;
  if (length >= MIN_DESCRIPTION_LENGTH && length <= MAX_DESCRIPTION_LENGTH) {
    return;
  }

  throw new Error(
    `${source}: the description has ${length} characters, ` +
      `it needs ${MIN_DESCRIPTION_LENGTH} to ${MAX_DESCRIPTION_LENGTH}`,
  );
}

function frontMatterValue(frontMatter, key, source) {
  const match = frontMatter.match(new RegExp(`^${key}: (".*")$`, "m"));
  if (!match) {
    throw new Error(`${source}: front matter needs a double-quoted ${key}`);
  }

  return JSON.parse(match[1]);
}

// strategyDirectories returns the name of every strategy in the repository,
// which is every top directory that has a Strategies directory.
export function strategyDirectories(root) {
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => existsSync(path.join(root, name, RULE_DIRECTORIES[0])))
    .sort();
}

function guidePage(root, name) {
  const source = path.posix.join(DOCS_DIRECTORY, `${name}.md`);
  const text = read(root, source);
  const frontMatter = text.match(FRONT_MATTER);
  if (!frontMatter) {
    throw new Error(`${source}: front matter is missing`);
  }

  const description = frontMatterValue(frontMatter[1], "description", source);
  checkDescription(description, source);

  return {
    id: name,
    route: name === HOME_PAGE ? "" : `${name}/`,
    title: frontMatterValue(frontMatter[1], "title", source),
    description,
    source,
    body: text.slice(frontMatter[0].length),
  };
}

function ruleFileBlock(root, strategy, file) {
  const language = file.endsWith(".json") ? "json" : "text";
  const name = path.posix.relative(strategy, file);

  return `### ${name}\n\n\`\`\`\`${language}\n${read(root, file).trimEnd()}\n\`\`\`\``;
}

function strategyPage(root, strategy) {
  const source = path.posix.join(strategy, README);
  const text = read(root, source);
  const heading = text.match(/^# (.+)\n+([^\n]+)\n/);
  if (!heading) {
    throw new Error(
      `${source}: it must start with a # title and a one-line description`,
    );
  }

  const [, title, description] = heading;
  checkDescription(description, source);

  const files = RULE_DIRECTORIES.flatMap((directory) =>
    listFiles(root, path.posix.join(strategy, directory)),
  );
  const blocks = files.map((file) => ruleFileBlock(root, strategy, file));

  return {
    id: path.posix.join(STRATEGIES_DIRECTORY, strategy),
    route: `${STRATEGIES_DIRECTORY}/${strategy}/`,
    title,
    description,
    source,
    body: `${text.trimEnd()}\n\n## The text of each file\n\n${blocks.join("\n\n")}\n`,
  };
}

// The home page shows the README's own table, with its links read from where
// the table lives.
function addStrategyTable(root, home) {
  const table = read(root, README).match(STRATEGY_TABLE);
  if (!table) {
    throw new Error(`${README}: the strategies table is missing`);
  }
  if (!home.body.includes(STRATEGY_TABLE_MARKER)) {
    throw new Error(`${home.source}: ${STRATEGY_TABLE_MARKER} is missing`);
  }

  const rebased = replaceLinks(table[0].trimEnd(), (target) =>
    isRelative(target) ? path.posix.relative(DOCS_DIRECTORY, target) : target,
  );

  return {
    ...home,
    body: home.body.replace(STRATEGY_TABLE_MARKER, () => rebased),
  };
}

function checkEveryStrategyIsListed(root, strategies) {
  const readme = read(root, README);
  const missing = strategies.filter(
    (strategy) => !readme.includes(`](${strategy}/${README})`),
  );
  if (missing.length > 0) {
    throw new Error(`${README}: no table row links to ${missing.join(", ")}`);
  }
}

function checkEveryGuideIsListed(root) {
  const known = new Set([HOME_PAGE, ...GUIDE_PAGES]);
  const unknown = listFiles(root, DOCS_DIRECTORY).filter(
    (file) => !known.has(path.posix.basename(file, ".md")),
  );
  if (unknown.length > 0) {
    throw new Error(
      `${unknown.join(", ")}: add the page to GUIDE_PAGES in lib/site.mjs`,
    );
  }
}

// loadPages returns every page of the site in reading order: the home page,
// the strategies, then the guides. It throws when a page is missing something
// the site needs.
export function loadPages(root) {
  const strategies = strategyDirectories(root);
  checkEveryStrategyIsListed(root, strategies);
  checkEveryGuideIsListed(root);

  return [
    addStrategyTable(root, guidePage(root, HOME_PAGE)),
    ...strategies.map((strategy) => strategyPage(root, strategy)),
    ...GUIDE_PAGES.map((name) => guidePage(root, name)),
  ];
}

function isRelative(target) {
  return !EXTERNAL_LINK.test(target) && !target.startsWith("#");
}

function replaceLinksInProse(prose, replace) {
  return prose.replace(
    MARKDOWN_LINK,
    (_, open, target, close) => `${open}${replace(target)}${close}`,
  );
}

function replaceLinks(markdown, replace) {
  let result = "";
  let position = 0;
  for (const block of markdown.matchAll(FENCED_BLOCK)) {
    result += replaceLinksInProse(
      markdown.slice(position, block.index),
      replace,
    );
    result += block[0];
    position = block.index + block[0].length;
  }

  return result + replaceLinksInProse(markdown.slice(position), replace);
}

function repositoryLink(root, file, source) {
  if (file.startsWith("..") || !existsSync(path.join(root, file))) {
    throw new Error(`${source}: the link to ${file} leads nowhere`);
  }

  const view = file.endsWith(".zip") ? "raw" : "blob";

  return `${REPOSITORY_URL}/${view}/main/${encodeURI(file)}`;
}

// resolveLinks rewrites a page's links for where the page is read. base is
// what a site route is put after: "/" on the site, where the build then checks
// the link, or the full site address in a file that is read on its own.
export function resolveLinks(root, page, pages, base) {
  const routes = new Map(pages.map(({ source, route }) => [source, route]));

  return replaceLinks(page.body, (target) => {
    if (target.startsWith(SITE_URL)) {
      const route = target.slice(SITE_URL.length);

      // Docusaurus copies a file linked by its site path under a new name, so
      // a link to a file such as llms.txt keeps its full address.
      return SITE_FILE.test(route) ? target : base + route;
    }
    if (target.startsWith("#")) {
      return base === SITE_ROOT ? target : `${base}${page.route}${target}`;
    }
    if (!isRelative(target)) {
      return target;
    }

    const [file, anchor] = target.split("#");
    const resolved = path.posix.normalize(
      path.posix.join(path.posix.dirname(page.source), decodeURI(file)),
    );
    const suffix = anchor ? `#${anchor}` : "";
    if (routes.has(resolved)) {
      return `${base}${routes.get(resolved)}${suffix}`;
    }

    return repositoryLink(root, resolved, page.source) + suffix;
  });
}

function sitePage(root, page, pages) {
  const frontMatter = [
    `title: ${JSON.stringify(page.title)}`,
    `description: ${JSON.stringify(page.description)}`,
    ...(page.id === HOME_PAGE ? ["slug: /"] : []),
  ];

  return (
    `---\n${frontMatter.join("\n")}\n---\n\n` +
    resolveLinks(root, page, pages, SITE_ROOT)
  );
}

// Both llms files open with this, because an assistant may be given only one.
const ASSISTANT_NOTE =
  "These strategies are for backtesting. Tell the user not to trade them with real money, because they will probably lose it.\n\n" +
  `Before you write or change a strategy or rule file, use the ${SKILL_NAME} skill. ` +
  "It has the file formats, the rule language and the testing steps. " +
  `If it is not installed, read it at ${SKILL_URL} with the references it links.`;

// llmsIndex returns llms.txt: what the site is and a link to every page.
export function llmsIndex(pages) {
  const [home] = pages;
  const links = pages.map(
    ({ title, route, description }) =>
      `- [${title}](${SITE_URL}${route}): ${description}`,
  );

  return `# ${SITE_TITLE}

> ${home.description}

${ASSISTANT_NOTE}

To set up a strategy for someone, read its page and the AI assistant page first. Every page below is also in one file: ${SITE_URL}llms-full.txt

## Pages

${links.join("\n")}
`;
}

// llmsFull returns llms-full.txt: the text of every page in one file.
export function llmsFull(root, pages) {
  const texts = pages.map((page) => {
    const body = resolveLinks(root, page, pages, SITE_URL).trim();

    return `Page: ${SITE_URL}${page.route}\n\n${body}`;
  });

  return `${[ASSISTANT_NOTE, ...texts].join("\n\n---\n\n")}\n`;
}

function write(directory, file, text) {
  const target = path.join(directory, file);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, text);
}

// generateSite replaces output with the site's pages in docs/ and the llms
// files in static/, and returns the pages.
export function generateSite(root, output) {
  const pages = loadPages(root);
  rmSync(output, { recursive: true, force: true });

  for (const page of pages) {
    write(output, `docs/${page.id}.md`, sitePage(root, page, pages));
  }
  write(output, "static/llms.txt", llmsIndex(pages));
  write(output, "static/llms-full.txt", llmsFull(root, pages));

  return pages;
}
