import type { Metadata } from "next";
import { notFound }    from "next/navigation";
import Link            from "next/link";
import { MDXRemote }   from "next-mdx-remote/rsc";
import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react";
import { getAllSlugs, getPostSource } from "@/lib/blog";
import { MdxComponents } from "@/components/blog/MdxComponents";
import { siteConfig }   from "@/data/site";

/* ── Pre-render all known slugs at build time ── */
export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

/* ── Per-post SEO metadata ── */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  let frontmatter;
  try {
    ({ frontmatter } = getPostSource(slug));
  } catch {
    return { title: "Post not found" };
  }

  const url = `${siteConfig.url}/blog/${slug}`;

  return {
    title: frontmatter.title,
    description: frontmatter.excerpt,
    authors: [{ name: siteConfig.author.name }],
    openGraph: {
      type:        "article",
      url,
      title:       frontmatter.title,
      description: frontmatter.excerpt,
      publishedTime: new Date(frontmatter.date).toISOString(),
      authors:     [siteConfig.author.name],
    },
    twitter: {
      card:        "summary_large_image",
      title:       frontmatter.title,
      description: frontmatter.excerpt,
    },
    alternates: { canonical: url },
  };
}

/* ── Blog post page ── */
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let source: string;
  let frontmatter: { title: string; date: string; excerpt: string; tags: string[] };
  let rt: string;

  try {
    const post = getPostSource(slug);
    source      = post.source;
    frontmatter = post.frontmatter;
    rt          = post.readingTime;
  } catch {
    notFound();
  }

  return (
    <main>
      {/* Back link */}
      <div className="section-padding pb-0">
        <div className="container-narrow">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground
              transition-colors hover:text-primary
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden="true" />
            All posts
          </Link>
        </div>
      </div>

      {/* Article */}
      <article className="section-padding pt-8" aria-label={frontmatter.title}>
        <div className="container-narrow">

          {/* Header */}
          <header className="mb-10 pb-8"
            style={{
              borderBottom: "1px solid oklch(0.558 0.258 272 / 0.15)",
            }}>
            {/* Meta */}
            <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-primary/70" aria-hidden="true" />
                <time dateTime={frontmatter.date}>
                  {new Date(frontmatter.date).toLocaleDateString("en-US", {
                    year:  "numeric",
                    month: "long",
                    day:   "numeric",
                  })}
                </time>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-primary/70" aria-hidden="true" />
                {rt}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {frontmatter.title}
            </h1>

            {/* Excerpt */}
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {frontmatter.excerpt}
            </p>

            {/* Tags */}
            {frontmatter.tags.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tags">
                {frontmatter.tags.map((tag) => (
                  <li key={tag}>
                    <span className="inline-flex items-center gap-1.5 rounded-full
                      border border-primary/20
                      bg-gradient-to-r from-primary/10 to-violet/10
                      px-3 py-1 text-xs font-medium text-primary">
                      <Tag className="h-3 w-3" aria-hidden="true" />
                      {tag}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </header>

          {/* MDX body */}
          <div className="prose-custom max-w-none">
            <MDXRemote
              source={source}
              components={MdxComponents}
              options={{ parseFrontmatter: true }}
            />
          </div>

          {/* Footer nav */}
          <footer className="mt-14 border-t border-border pt-8">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary
                transition-colors hover:text-primary/80
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden="true" />
              Back to all posts
            </Link>
          </footer>

        </div>
      </article>
    </main>
  );
}
