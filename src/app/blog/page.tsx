import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, Tag, ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Blog",
  description: `Writing on full-stack development, AI engineering, and building things that matter — by ${siteConfig.author.name}.`,
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main>
      {/* Page hero */}
      <div className="section-padding pb-0">
        <div className="container-narrow text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Writing
          </p>
          <h1 className="font-heading text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            Blog
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Thoughts on full-stack development, AI engineering, and lessons from shipping real products.
          </p>
        </div>
      </div>

      {/* Post list */}
      <div className="section-padding pt-12">
        <div className="container-narrow">
          {posts.length === 0 ? (
            <p className="text-center text-muted-foreground">No posts yet. Check back soon.</p>
          ) : (
            <ul className="space-y-5" role="list">
              {posts.map((post) => (
                <li key={post.slug}>
                  <article className="group relative rounded-2xl border border-border bg-card p-6 sm:p-8
                    transition-all duration-300
                    hover:border-primary/40
                    hover:shadow-[0_4px_28px_var(--glow-primary)]">
                    {/* Subtle top-left corner glow on hover */}
                    <div
                      className="pointer-events-none absolute left-0 top-0 h-32 w-32 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{ background: "radial-gradient(ellipse at 10% 10%, var(--glow-primary), transparent 70%)" }}
                      aria-hidden="true"
                    />

                    {/* Meta row */}
                    <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-primary/60" aria-hidden="true" />
                        <time dateTime={post.date}>
                          {new Date(post.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </time>
                      </span>
                      {post.readingTime && (
                        <span className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-primary/60" aria-hidden="true" />
                          {post.readingTime}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h2 className="mb-2 font-heading text-xl font-bold tracking-tight transition-colors duration-200 group-hover:text-primary sm:text-2xl">
                      <Link href={`/blog/${post.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded">
                        {post.title}
                      </Link>
                    </h2>

                    {/* Excerpt */}
                    <p className="mb-4 line-clamp-2 leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>

                    {/* Tags + read link */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      {post.tags.length > 0 && (
                        <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
                          {post.tags.map((tag) => (
                            <li key={tag}>
                              <span className="inline-flex items-center gap-1 rounded-full
                                border border-primary/20
                                bg-gradient-to-r from-primary/10 to-violet/10
                                px-2.5 py-0.5 text-xs font-medium text-primary">
                                <Tag className="h-3 w-3" aria-hidden="true" />
                                {tag}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                      <Link
                        href={`/blog/${post.slug}`}
                        className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-primary
                          transition-colors hover:text-primary/80
                          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                        aria-label={`Read ${post.title}`}
                      >
                        Read more
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}
