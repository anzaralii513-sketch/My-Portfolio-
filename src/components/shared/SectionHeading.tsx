interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

/* Server component — no motion. Each section wraps this in its own motion div. */
export function SectionHeading({ eyebrow, title, description, align = "center" }: Props) {
  const base    = align === "center" ? "text-center" : "text-left";
  const cap     = align === "center" ? "mx-auto" : "";
  const eyeRow  = align === "center" ? "justify-center" : "justify-start";

  return (
    <div className={`mb-14 lg:mb-20 ${base}`}>
      {/* Eyebrow with gradient accent bars */}
      <div className={`mb-3 flex items-center gap-2.5 ${eyeRow}`}>
        <span
          className="h-[2px] w-5 shrink-0 rounded-full"
          style={{ background: "linear-gradient(to right, var(--indigo), var(--violet))" }}
          aria-hidden="true"
        />
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          {eyebrow}
        </p>
        {align === "center" && (
          <span
            className="h-[2px] w-5 shrink-0 rounded-full"
            style={{ background: "linear-gradient(to right, var(--violet), var(--indigo))" }}
            aria-hidden="true"
          />
        )}
      </div>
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
