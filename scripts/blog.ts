// Drafts live in the private vault; this repo only ever gets published posts.
//
//   bun run publish-next             publish the next ready draft (commits and pushes)
//   bun run publish-next --dry-run   show which one it is and run the checks
//   bun run drafts                   read the drafts in the site's design, locally
import { $ } from "bun";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { parse, stringify } from "yaml";

const VAULT = process.env.VAULT_DIR ?? join(homedir(), "projects/vault");
const DRAFTS = join(VAULT, "30_projects/personal-projects/writing/blog");
const PRIVATE_WORDS = join(DRAFTS, "private-words.md");

type Draft = {
  slug: string;
  file: string;
  raw: string;
  body: string;
  data: Record<string, unknown>;
};

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

function split(raw: string, name: string) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return undefined;
  try {
    return { data: parse(match[1]) as Draft["data"], body: match[2].trim() + "\n" };
  } catch (error) {
    fail(`${name}: the frontmatter is not valid YAML. ${(error as Error).message}`);
  }
}

function readDrafts(): Draft[] {
  if (!existsSync(DRAFTS)) fail(`No drafts folder at ${DRAFTS}`);
  return readdirSync(DRAFTS)
    .filter((name) => name.endsWith(".md"))
    .flatMap((name) => {
      const file = join(DRAFTS, name);
      const raw = readFileSync(file, "utf8");
      const parts = split(raw, name);
      if (typeof parts?.data.order !== "number") return [];
      return [{ slug: name.replace(/\.md$/, ""), file, raw, ...parts }];
    })
    .sort((a, b) => (a.data.order as number) - (b.data.order as number));
}

/** Only these fields leave the vault; sources and notes stay there. */
function toPost({ data, body }: Draft, date: string) {
  const { title, description, topic, series } = data;
  return `---\n${stringify({ title, description, date, topic, series })}---\n\n${body}`;
}

function problems(draft: Draft, slugs: Set<string>) {
  const { title, description, topic, approval } = draft.data;
  const text = `${draft.slug}\n${title}\n${description}\n${draft.body}`;
  const found: string[] = [];

  for (const [key, value] of Object.entries({ title, description, topic }))
    if (typeof value !== "string" || !value) found.push(`"${key}" is missing`);
  if (approval === "needed") found.push("the company has not approved it");
  const prose = text.replace(/^```[\s\S]*?^```/gm, "").replace(/`[^`\n]*`/g, "");
  if (/\[\[|<!--|\bTODO\b/.test(prose)) found.push("it has a wiki link, a comment or a TODO");
  for (const [, slug] of draft.body.matchAll(/\]\(\/blog\/(?!series\/)([^/#)]+)/g))
    if (!slugs.has(slug)) found.push(`it links to /blog/${slug}/, which does not exist`);
  if (/01\d-?\d{3,4}-?\d{4}|\b0\d{1,2}-\d{3,4}-\d{4}\b/.test(text)) found.push("it has a phone number");
  if (/[^\x20-\x7e]/.test(String(title))) found.push("the title has characters the preview card cannot draw");

  if (!existsSync(PRIVATE_WORDS)) found.push(`the private word list is missing (${PRIVATE_WORDS})`);
  else
    for (const line of split(readFileSync(PRIVATE_WORDS, "utf8"), "private-words.md")?.body.split("\n") ?? []) {
      const word = line.match(/^- (.+)$/)?.[1].trim();
      if (word && text.toLowerCase().includes(word.toLowerCase())) found.push(`it contains "${word}"`);
    }
  return found;
}

function nowInSeoul() {
  return new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 19) + "+09:00";
}

async function publish(dryRun: boolean) {
  if (!dryRun) {
    const branch = (await $`git branch --show-current`.text()).trim();
    if (branch !== "main") fail(`Publishing goes out from main; this is ${branch}.`);
    if ((await $`git status --porcelain`.text()).trim()) fail("The site repo has uncommitted changes.");
    await $`git pull --ff-only`.quiet();
    await $`git pull --rebase --autostash`.cwd(VAULT).quiet();
  }

  const drafts = readDrafts();
  const slugs = new Set(drafts.map((d) => d.slug));
  let next: Draft | undefined;
  for (const draft of drafts.filter((d) => d.data.status === "ready")) {
    const found = problems(draft, slugs);
    if (!found.length) {
      next = draft;
      break;
    }
    console.log(`Skipped ${draft.slug}: ${found.join("; ")}`);
  }
  if (!next) fail("No draft is ready to publish.");

  console.log(`${dryRun ? "Next" : "Publishing"}: ${next.data.title}`);
  if (dryRun) return;

  const date = nowInSeoul();
  const target = `src/posts/${next.slug}.md`;
  if (existsSync(target)) fail(`${target} is already published.`);
  mkdirSync("src/posts", { recursive: true });
  writeFileSync(target, toPost(next, date));

  // The build follows every link on the site, so a dead internal link stops here.
  const build = await $`bun install --frozen-lockfile && bun run check && bun run build`.quiet().nothrow();
  if (build.exitCode !== 0) {
    rmSync(target);
    fail(`Not published, the build failed:\n${build.stderr}${build.stdout}`);
  }

  await $`git add ${target}`;
  await $`git commit -q -m ${`post: ${next.data.title}`}`;
  await $`git push -q origin main`;

  writeFileSync(
    next.file,
    next.raw.replace(/^status: ready$/m, `status: published\npublished: ${date.slice(0, 10)}`),
  );
  await $`git add ${next.file}`.cwd(VAULT);
  await $`git commit -q -m ${`docs: mark blog post ${next.slug} as published`} -- ${next.file}`.cwd(VAULT);
  await $`git push -q origin main`.cwd(VAULT);

  console.log(`Live in a minute or two: https://murod.me/blog/${next.slug}/`);
}

async function preview() {
  rmSync(".drafts", { recursive: true, force: true });
  mkdirSync(".drafts");
  // Dated one day apart, in publishing order.
  for (const draft of readDrafts()) {
    const day = new Date(Date.now() + (draft.data.order as number) * 86_400_000);
    writeFileSync(`.drafts/${draft.slug}.md`, toPost(draft, day.toISOString()));
  }
  await $`bun run dev --open /blog/`.env({ ...process.env, POSTS_DIR: ".drafts" });
}

if (process.argv[2] === "publish") await publish(process.argv.includes("--dry-run"));
else if (process.argv[2] === "preview") await preview();
else fail("Use: blog.ts publish [--dry-run] | preview");
