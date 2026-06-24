import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

/* ─── Per-element prop shorthands ─── */
type H  = ComponentPropsWithoutRef<"h1">;
type P  = ComponentPropsWithoutRef<"p">;
type A  = ComponentPropsWithoutRef<"a">;
type Li = ComponentPropsWithoutRef<"li">;
type Ul = ComponentPropsWithoutRef<"ul">;
type Ol = ComponentPropsWithoutRef<"ol">;
type Bq = ComponentPropsWithoutRef<"blockquote">;
type Pr = ComponentPropsWithoutRef<"pre">;
type Co = ComponentPropsWithoutRef<"code">;
type St = ComponentPropsWithoutRef<"strong">;
type Em = ComponentPropsWithoutRef<"em">;

/* ─── Styled MDX components matching the teal / navy design system ─── */
export const MdxComponents = {
  h1: (props: H) => (
    <h1
      {...props}
      className={cn(
        "mt-10 mb-4 font-heading text-3xl font-extrabold tracking-tight text-foreground scroll-mt-20",
        props.className,
      )}
    />
  ),

  h2: (props: H) => (
    <h2
      {...props}
      className={cn(
        "mt-10 mb-3 border-b border-border pb-2 font-heading text-2xl font-bold tracking-tight text-foreground scroll-mt-20",
        props.className,
      )}
    />
  ),

  h3: (props: H) => (
    <h3
      {...props}
      className={cn(
        "mt-8 mb-2 font-heading text-xl font-semibold text-foreground scroll-mt-20",
        props.className,
      )}
    />
  ),

  h4: (props: H) => (
    <h4
      {...props}
      className={cn("mt-6 mb-1 font-heading text-lg font-semibold text-foreground", props.className)}
    />
  ),

  p: (props: P) => (
    <p {...props} className={cn("mb-5 leading-relaxed text-muted-foreground", props.className)} />
  ),

  a: ({ href, children, ...props }: A) => (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
      {...props}
    >
      {children}
    </a>
  ),

  ul: (props: Ul) => (
    <ul {...props} className={cn("mb-5 list-disc pl-6 space-y-1.5 text-muted-foreground", props.className)} />
  ),

  ol: (props: Ol) => (
    <ol {...props} className={cn("mb-5 list-decimal pl-6 space-y-1.5 text-muted-foreground", props.className)} />
  ),

  li: (props: Li) => (
    <li {...props} className={cn("leading-relaxed", props.className)} />
  ),

  blockquote: (props: Bq) => (
    <blockquote
      {...props}
      className={cn(
        "my-6 border-l-4 border-primary/60 pl-4 italic text-muted-foreground",
        props.className,
      )}
    />
  ),

  /* Fenced code block wrapper */
  pre: (props: Pr) => (
    <pre
      {...props}
      className={cn(
        "my-6 overflow-x-auto rounded-xl border border-border bg-card px-5 py-4 text-sm leading-relaxed",
        props.className,
      )}
    />
  ),

  /* Inline code vs block code — distinguished by presence of className="language-*" */
  code: ({ className, ...props }: Co) => {
    if (className) {
      /* Inside a <pre> block — language-* class present */
      return (
        <code
          className={cn("font-mono text-sm text-foreground", className)}
          {...props}
        />
      );
    }
    /* Inline code */
    return (
      <code
        className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-sm text-primary"
        {...props}
      />
    );
  },

  hr: () => <hr className="my-8 border-border" />,

  strong: (props: St) => (
    <strong {...props} className={cn("font-semibold text-foreground", props.className)} />
  ),

  em: (props: Em) => (
    <em {...props} className={cn("italic", props.className)} />
  ),
};
