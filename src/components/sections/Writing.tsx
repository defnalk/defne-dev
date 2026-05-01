import Link from "next/link";
import { getLatestPosts } from "@/lib/posts";
import { Section } from "./Section";

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export default function Writing() {
  const posts = getLatestPosts(5);

  return (
    <Section id="writing" eyebrow="05 / Writing">
      <div className="flex items-end justify-between gap-6 mb-10">
        <h2 className="text-3xl md:text-4xl font-light text-steam-50 max-w-xl">
          Notes, mostly half-finished, occasionally useful.
        </h2>
        <Link
          href="/writing"
          className="hidden md:inline text-xs uppercase tracking-widest2 text-steam-300/70 hover:text-steam-100"
        >
          Archive →
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="text-steam-300/60 text-sm">
          Drop MDX files into <code className="text-steam-50">content/posts/</code> and they&rsquo;ll appear here.
        </p>
      ) : (
        <ul className="divide-y divide-white/5 border-y border-white/5">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/writing/${p.slug}`}
                className="group grid grid-cols-[1fr_auto] md:grid-cols-[110px_1fr_auto] gap-4 md:gap-8 py-6 items-baseline hover:bg-white/[0.02] transition-colors px-2 md:px-4 -mx-2 md:-mx-4 rounded-xl"
              >
                <time className="hidden md:block text-xs uppercase tracking-widest2 text-steam-300/50">
                  {formatDate(p.date)}
                </time>
                <div>
                  <h3 className="text-lg md:text-xl text-steam-50 group-hover:text-white">{p.title}</h3>
                  <p className="text-sm text-steam-300/65 mt-1 line-clamp-2 max-w-2xl">{p.excerpt}</p>
                </div>
                <span className="text-xs uppercase tracking-widest2 text-steam-300/50 whitespace-nowrap">
                  {p.readingTime}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
