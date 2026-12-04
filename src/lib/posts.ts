import fs from "node:fs";
import path from "node:path";
import { markdownToHtml, type Heading } from "./markdown";

// Journal articles live in /content/journal as Markdown files.
// The file name (without .md) is the URL: /journal/<file-name>.

const DIR = path.join(process.cwd(), "content", "journal");

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  project?: string; // slug of a project in src/data/projects.ts
  draft: boolean;
  readingMinutes: number;
}

export interface Post extends PostMeta {
  html: string;
  headings: Heading[];
}

function parseFrontmatter(raw: string) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { data: {} as Record<string, string>, body: raw };
  const data: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (m) data[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
  }
  return { data, body: match[2] };
}

function read(file: string): Post {
  const slug = file.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(DIR, file), "utf8").replace(/\r\n/g, "\n");
  const { data, body } = parseFrontmatter(raw);
  const words = body.split(/\s+/).filter(Boolean).length;
  const { html, headings } = markdownToHtml(body);
  return {
    slug,
    title: data.title ?? slug,
    description: data.description ?? "",
    date: data.date ?? "",
    tags: (data.tags ?? "")
      .replace(/^\[|\]$/g, "")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean),
    project: data.project || undefined,
    draft: data.draft === "true",
    readingMinutes: Math.max(1, Math.round(words / 220)),
    html,
    headings,
  };
}

/** Drafts are visible with `npm run dev`, hidden on the live site. */
const showDrafts = process.env.NODE_ENV !== "production";

export function getAllPosts(): Post[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(read)
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export { formatDate } from "./format";

/** Article info without the body, for lists (smaller to send to the browser). */
export function toMeta(p: Post): PostMeta {
  const { html: _html, headings: _headings, ...meta } = p;
  return meta;
}
