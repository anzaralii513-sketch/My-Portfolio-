interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

/* Server component — no motion. Each section wraps this in its own motion div. */
export function SectionHeading({ eyebrow, title, description, align = "center" }: Props) {
  const base = align === "center" ? "text-center" : "text-left";
  const cap = align === "center" ? "mx-auto" : "";

  return (
    <div className={`mb-14 lg:mb-20 ${base}`}>
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-heading font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className={`mt-4 max-w-2xl leading-relaxed text-muted-foreground ${cap}`}>
          {description}
        </p>
      )}
    </div>
  );
}
