import { ImageResponse } from "next/og";
import { getAllSlugs, getPostSource } from "@/lib/blog";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let title = "Blog Post";
  let excerpt = "";
  let date = "";
  let tags: string[] = [];

  try {
    const { frontmatter } = getPostSource(slug);
    title   = frontmatter.title;
    excerpt = frontmatter.excerpt;
    date    = new Date(frontmatter.date).toLocaleDateString("en-US", {
      year: "numeric", month: "long", day: "numeric",
    });
    tags    = frontmatter.tags.slice(0, 3);
  } catch {
    /* fallback to defaults above */
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "64px 80px",
          background: "linear-gradient(135deg, #0d0d14 0%, #12121e 60%, #0a1818 100%)",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Top teal gradient bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: "linear-gradient(90deg, #20d4c8, #0ea5e9)",
          }}
        />

        {/* Decorative glow */}
        <div
          style={{
            position: "absolute",
            bottom: -200,
            right: -200,
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(32,212,200,0.1) 0%, transparent 65%)",
          }}
        />

        {/* "Blog" label + author */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 40 }}>
          <span style={{ fontSize: 16, color: "#20d4c8", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" }}>
            Anzar Ali
          </span>
          <span style={{ fontSize: 16, color: "#3a3a50" }}>·</span>
          <span style={{ fontSize: 16, color: "#3a3a50", fontWeight: 500 }}>
            Blog
          </span>
          {date && (
            <>
              <span style={{ fontSize: 16, color: "#3a3a50" }}>·</span>
              <span style={{ fontSize: 16, color: "#3a3a50" }}>{date}</span>
            </>
          )}
        </div>

        {/* Post title */}
        <div
          style={{
            fontSize: title.length > 50 ? 48 : 56,
            fontWeight: 800,
            color: "#f0f0f5",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            maxWidth: 900,
            flex: 1,
          }}
        >
          {title}
        </div>

        {/* Excerpt */}
        {excerpt && (
          <div
            style={{
              fontSize: 20,
              color: "#6b6b80",
              lineHeight: 1.5,
              maxWidth: 780,
              marginTop: 20,
              marginBottom: 32,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {excerpt}
          </div>
        )}

        {/* Tags */}
        {tags.length > 0 && (
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#20d4c8",
                  background: "rgba(32,212,200,0.1)",
                  borderRadius: 24,
                  padding: "5px 14px",
                  letterSpacing: "0.02em",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    ),
    { ...size },
  );
}
