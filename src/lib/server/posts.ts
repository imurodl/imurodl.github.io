import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Marked, type Tokens } from "marked";
import { createCssVariablesTheme, createHighlighter, bundledLanguages } from "shiki";
import { parse } from "yaml";

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  /** ISO time with offset, e.g. 2026-12-26T09:00:00+09:00. */
  date: string;
  topic: string;
};

const dir = process.env.POSTS_DIR ?? "src/posts";

const sources = new Map<string, { meta: PostMeta; body: string }>();

for (const file of existsSync(dir) ? readdirSync(dir) : []) {
  if (!file.endsWith(".md")) continue;
  const slug = file.replace(/\.md$/, "");
  const match = readFileSync(join(dir, file), "utf8").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${file}: no frontmatter`);

  const data = parse(match[1]);
  for (const key of ["title", "description", "date", "topic"]) {
    if (typeof data[key] !== "string") throw new Error(`${file}: "${key}" is missing`);
  }
  const { title, description, date, topic } = data;
  sources.set(slug, { meta: { slug, title, description, date, topic }, body: match[2] });
}

export const posts: PostMeta[] = [...sources.values()]
  .map((s) => s.meta)
  .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

const theme = createCssVariablesTheme({ name: "site", variablePrefix: "--code-" });
const highlighter = createHighlighter({ themes: [theme], langs: [] });

const headingId = (text: string) =>
  text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");

const marked = new Marked({
  async: true,
  async walkTokens(token) {
    if (token.type !== "code") return;
    const code = token as Tokens.Code & { html?: string };
    const shiki = await highlighter;
    const lang = code.lang && code.lang in bundledLanguages ? code.lang : "text";
    if (lang !== "text") await shiki.loadLanguage(lang as keyof typeof bundledLanguages);
    code.html = shiki.codeToHtml(code.text, { lang, theme: "site" });
  },
  renderer: {
    code: (token) => (token as Tokens.Code & { html: string }).html,
    heading({ tokens, depth }) {
      const text = this.parser.parseInline(tokens);
      return `<h${depth} id="${headingId(text)}">${text}</h${depth}>\n`;
    },
    table(token) {
      const row = (cells: Tokens.TableCell[]) =>
        `<tr>${cells.map((cell) => this.tablecell(cell)).join("")}</tr>`;
      return `<div class="table-scroll"><table><thead>${row(token.header)}</thead><tbody>${token.rows.map(row).join("")}</tbody></table></div>\n`;
    },
  },
});

export async function readPost(slug: string) {
  const source = sources.get(slug);
  if (!source) return undefined;

  const index = posts.findIndex((p) => p.slug === slug);
  return {
    meta: source.meta,
    html: await marked.parse(source.body),
    newer: posts[index - 1],
    older: posts[index + 1],
  };
}
