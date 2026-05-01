import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata = { title: "Writing" };

function fmt(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export default function WritingArchive() {
  const posts = getAllPosts();
  return (
    <main className="relative z-10 mx-auto max-w-3xl px-6 py-24 md:py-32">
      <Link
        href="/"
        className="text-xs uppercase tracking-widest2 text-steam-300/60 hover:text-steam-100"
      >
        ← Home
      </Link>
      <h1 className="mt-8 text-4xl md:text-5xl font-light text-steam-50">Writing</h1>
      <ul className="mt-12 divide-y divide-white/5 border-y border-white/5">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/writing/${p.slug}`}
              className="grid grid-cols-[1fr_auto] md:grid-cols-[120px_1fr_auto] gap-4 md:gap-8 py-6 items-baseline hover:bg-white/[0.02] px-2 md:px-4 -mx-2 md:-mx-4 rounded-xl"
            >
              <time className="hidden md:block text-xs uppercase tracking-widest2 text-steam-300/50">
                {fmt(p.date)}
              </time>
              <div>
                <h2 className="text-lg md:text-xl text-steam-50">{p.title}</h2>
                <p className="text-sm text-steam-300/65 mt-1 line-clamp-2">{p.excerpt}</p>
              </div>
              <span className="text-xs uppercase tracking-widest2 text-steam-300/50 whitespace-nowrap">
                {p.readingTime}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
