import assert from "node:assert/strict";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, test } from "node:test";

import { generateSite } from "../lib/content.mjs";
import {
  GUIDE_PAGES,
  REPOSITORY_URL,
  SITE_URL,
  SKILL_URL,
} from "../lib/site.mjs";

const DESCRIPTION =
  "A description that is long enough for a search result to show it whole.";

let root;
let output;

function put(file, text) {
  const target = path.join(root, file);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, text);
}

function generated(file) {
  return readFileSync(path.join(output, file), "utf8");
}

function guide(title, body) {
  return `---\ntitle: "${title}"\ndescription: "${DESCRIPTION}"\n---\n\n# ${title}\n\n${body}\n`;
}

beforeEach(() => {
  root = mkdtempSync(path.join(tmpdir(), "strategies-site-"));
  output = path.join(root, "website/generated");

  put(
    "README.md",
    "# Strategies\n\n| Strategy | Download |\n| --- | --- |\n" +
      "| [Cross](cross-m5/README.md) | [zip](cross-m5/cross-m5.zip) |\n\nMore text.\n",
  );
  put("docs/index.md", guide("Home", "<!-- strategies -->"));
  for (const name of GUIDE_PAGES) {
    put(`docs/${name}.md`, guide(name, "[Home](index.md)"));
  }
  put(
    "cross-m5/README.md",
    `# Cross on M5\n\n${DESCRIPTION}\n\n[zip](cross-m5.zip) ` +
      `[steps](${SITE_URL}load-a-strategy/#install) [rules](#rules) ` +
      `[index](${SITE_URL}llms.txt) ` +
      "[video](https://example.com/v)\n\n## Rules\n\n" +
      "```text\n[kept](as-it-is.md)\n```\n",
  );
  put("cross-m5/cross-m5.zip", "zip");
  put("cross-m5/Strategies/Cross M5.json", '{"name": "Cross M5"}\n');
  put("cross-m5/Signals/Up.txt", "# Turns up.\r\nM5.close > M5.open\r\n");
});

afterEach(() => rmSync(root, { recursive: true, force: true }));

test("a strategy page is its README with the text of its files", () => {
  generateSite(root, output);

  const page = generated("docs/strategies/cross-m5.md");
  assert.match(page, /^---\ntitle: "Cross on M5"\n/);
  assert.ok(page.includes(`description: ${JSON.stringify(DESCRIPTION)}`));
  assert.ok(
    page.includes(
      '### Strategies/Cross M5.json\n\n````json\n{"name": "Cross M5"}\n````',
    ),
  );
  assert.ok(
    page.includes(
      "### Signals/Up.txt\n\n````text\n# Turns up.\nM5.close > M5.open\n````",
    ),
  );
});

test("links on the site go to pages, and to GitHub for other files", () => {
  generateSite(root, output);

  const page = generated("docs/strategies/cross-m5.md");
  assert.ok(
    page.includes(`[zip](${REPOSITORY_URL}/raw/main/cross-m5/cross-m5.zip)`),
  );
  assert.ok(page.includes("[steps](/load-a-strategy/#install)"));
  assert.ok(page.includes(`[index](${SITE_URL}llms.txt)`));
  assert.ok(page.includes("[rules](#rules)"));
  assert.ok(page.includes("[video](https://example.com/v)"));
  assert.ok(page.includes("[kept](as-it-is.md)"));

  const home = generated("docs/index.md");
  assert.ok(home.includes("slug: /"));
  assert.ok(home.includes("| [Cross](/strategies/cross-m5/) |"));
  assert.ok(!home.includes("More text."));
});

test("llms.txt links every page and llms-full.txt holds them all", () => {
  generateSite(root, output);

  const routes = [
    "",
    "strategies/cross-m5/",
    ...GUIDE_PAGES.map((n) => `${n}/`),
  ];
  const index = generated("static/llms.txt");
  const full = generated("static/llms-full.txt");
  for (const route of routes) {
    assert.ok(index.includes(`](${SITE_URL}${route}): ${DESCRIPTION}`), route);
    assert.ok(full.includes(`Page: ${SITE_URL}${route}\n`), route);
  }
  for (const text of [index, full]) {
    assert.ok(text.includes(SKILL_URL));
  }
  assert.ok(full.includes(`[steps](${SITE_URL}load-a-strategy/#install)`));
  assert.ok(full.includes(`[rules](${SITE_URL}strategies/cross-m5/#rules)`));
  assert.ok(full.includes('{"name": "Cross M5"}'));
});

test("a page that no longer exists is gone after the next run", () => {
  generateSite(root, output);
  put("website/generated/docs/strategies/removed.md", "old");
  generateSite(root, output);

  assert.ok(!existsSync(path.join(output, "docs/strategies/removed.md")));
});

const BROKEN = [
  {
    name: "a link to a missing file",
    file: "docs/index.md",
    text: guide("Home", "<!-- strategies -->\n\n[gone](missing.md)"),
    error: /docs\/index\.md: the link to docs\/missing\.md leads nowhere/,
  },
  {
    name: "a link out of the repository",
    file: "docs/index.md",
    text: guide("Home", "<!-- strategies -->\n\n[out](../../secret.md)"),
    error: /leads nowhere/,
  },
  {
    name: "a strategy the README does not list",
    file: "other-h1/Strategies/Other.json",
    text: "{}",
    error: /README\.md: no table row links to other-h1/,
  },
  {
    name: "a guide the site does not list",
    file: "docs/extra.md",
    text: guide("Extra", "Text"),
    error: /docs\/extra\.md: add the page to GUIDE_PAGES/,
  },
  {
    name: "a strategy description that is too short",
    file: "cross-m5/README.md",
    text: "# Cross on M5\n\nToo short.\n\nText\n",
    error: /cross-m5\/README\.md: the description has 10 characters/,
  },
  {
    name: "a strategy README without a title",
    file: "cross-m5/README.md",
    text: "Text only\n",
    error: /must start with a # title/,
  },
  {
    name: "a home page without the table marker",
    file: "docs/index.md",
    text: guide("Home", "Text"),
    error: /<!-- strategies --> is missing/,
  },
  {
    name: "a README without the table",
    file: "README.md",
    text: "# Strategies\n\n[Cross](cross-m5/README.md)\n",
    error: /the strategies table is missing/,
  },
];

for (const { name, file, text, error } of BROKEN) {
  test(`${name} stops the build`, () => {
    put(file, text);
    assert.throws(() => generateSite(root, output), error);
  });
}
