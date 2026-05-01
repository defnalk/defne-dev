import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Post = {
  slug: string;
  title: string;
  date: string;        // ISO
  excerpt: string;
  readingTime: string;
  content: string;     // raw mdx
};

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

function wordsPerMinute(text: string, wpm = 220): string {
  const words = text.trim().split(/\s+/).length;
  const mins = Math.max(1, Math.round(words / wpm));
  return `${mins} min read`;
}

export function listSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((f) => f.replace(/\.mdx?$/, ""));
}

export function getPost(slug: string): Post | null {
  const candidates = [
    path.join(POSTS_DIR, `${slug}.mdx`),
    path.join(POSTS_DIR, `${slug}.md`),
  ];
  const file = candidates.find((p) => fs.existsSync(p));
  if (!file) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? new Date().toISOString().slice(0, 10)),
    excerpt: String(data.excerpt ?? content.slice(0, 160).replace(/\s+/g, " ").trim() + "…"),
    readingTime: wordsPerMinute(content),
    content,
  };
}

export function getAllPosts(): Post[] {
  return listSlugs()
    .map(getPost)
    .filter((p): p is Post => !!p)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getLatestPosts(n = 5): Post[] {
  return getAllPosts().slice(0, n);
}
