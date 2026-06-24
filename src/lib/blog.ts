import fs   from "fs";
import path from "path";
import type { BlogPost } from "@/types";

const BLOG_DIR = path.join(process.cwd(), "src/content/blog");

/* ── Frontmatter shape for our posts ── */
export interface PostFrontmatter {
  title:   string;
  date:    string;
  excerpt: string;
  tags:    string[];
}

/* ── Regex-based YAML frontmatter parser (avoids MDX compilation overhead in lists) ── */
function parseFrontmatter(raw: string): { frontmatter: PostFrontmatter; body: string } {
  const match = /^---\r?\n([\s\S]+?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!match) throw new Error("Missing frontmatter");
  const fm   = match[1];
  const body = match[2];

  const str = (key: string) =>
    new RegExp(`^${key}:\\s*["'](.+?)["']\\s*$`, "m").exec(fm)?.[1] ??
    new RegExp(`^${key}:\\s*(.+?)\\s*$`,         "m").exec(fm)?.[1] ??
    "";

  /* Parse inline array: tags: ["A", "B", "C"] */
  const tagsLine = /^tags:\s*\[([^\]]+)\]/m.exec(fm)?.[1] ?? "";
  const tags = tagsLine
    .split(",")
    .map((t) => t.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);

  return {
    frontmatter: { title: str("title"), date: str("date"), excerpt: str("excerpt"), tags },
    body,
  };
}

/* ── Reading time: words in body ÷ 200 wpm ── */
function readingTime(body: string): string {
  const words = body.trim().split(/\s+/).length;
  const mins  = Math.max(1, Math.round(words / 200));
  return `${mins} min read`;
}

/* ── Public API ── */

export function getAllSlugs(): string[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getAllPosts(): BlogPost[] {
  return getAllSlugs()
    .map((slug) => {
      const raw = fs.readFileSync(path.join(BLOG_DIR, `${slug}.mdx`), "utf8");
      const { frontmatter, body } = parseFrontmatter(raw);
      return {
        slug,
        title:       frontmatter.title,
        date:        frontmatter.date,
        excerpt:     frontmatter.excerpt,
        tags:        frontmatter.tags,
        readingTime: readingTime(body),
      } satisfies BlogPost;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostSource(slug: string): { source: string; frontmatter: PostFrontmatter; readingTime: string } {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) throw new Error(`Post not found: ${slug}`);
  const raw = fs.readFileSync(filePath, "utf8");
  const { frontmatter, body } = parseFrontmatter(raw);
  return { source: raw, frontmatter, readingTime: readingTime(body) };
}
