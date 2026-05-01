import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPost, listSlugs } from "@/lib/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return listSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main className="relative z-10 mx-auto max-w-2xl px-6 py-24 md:py-32">
      <Link
        href="/#writing"
        className="text-xs uppercase tracking-widest2 text-steam-300/60 hover:text-steam-100"
      >
        ← Back
      </Link>
      <article className="mt-8">
        <header className="mb-10">
          <div className="text-xs uppercase tracking-widest2 text-steam-300/60 mb-3">
            {new Date(post.date).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}{" "}
            · {post.readingTime}
          </div>
          <h1 className="text-3xl md:text-5xl font-light text-steam-50 leading-tight">
            {post.title}
          </h1>
        </header>
        <div className="prose prose-invert prose-lg max-w-none prose-headings:font-light prose-a:text-accent-cool">
          <MDXRemote source={post.content} />
        </div>
      </article>
    </main>
  );
}
