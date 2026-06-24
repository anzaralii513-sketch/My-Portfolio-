import type { Metadata } from "next";
import Link from "next/link";
import { Home, FolderOpen } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center overflow-hidden px-6 text-center">

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px]
          -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60"
        style={{
          background: "radial-gradient(circle, var(--glow-primary) 0%, transparent 55%)",
          filter: "blur(60px)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-1/4 h-[400px] w-[400px] rounded-full opacity-40"
        style={{
          background: "radial-gradient(circle, var(--glow-secondary) 0%, transparent 60%)",
          filter: "blur(80px)",
        }}
      />

      {/* Watermark 404 */}
      <p
        className="pointer-events-none select-none font-heading font-black leading-none tracking-tight
          text-[clamp(120px,28vw,240px)] gradient-text opacity-[0.08]"
        aria-hidden="true"
      >
        404
      </p>

      {/* Content — overlaid on the watermark */}
      <div className="-mt-8 relative">
        <p className="mb-3 inline-flex items-center gap-2.5 text-sm font-semibold uppercase tracking-widest text-primary">
          <span className="h-[2px] w-5 shrink-0 rounded-full bg-gradient-to-r from-primary to-violet" aria-hidden="true" />
          Error 404
          <span className="h-[2px] w-5 shrink-0 rounded-full bg-gradient-to-r from-violet to-primary" aria-hidden="true" />
        </p>
        <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-sm leading-relaxed text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className={cn(
              buttonVariants({ size: "lg" }),
              "gap-2",
              "shadow-[0_0_20px_var(--glow-primary)] hover:shadow-[0_0_32px_var(--glow-primary)] transition-shadow duration-200",
            )}
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Go Home
          </Link>
          <Link
            href="/projects"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "gap-2 border-border/80 transition-all duration-200",
              "hover:border-primary/50 hover:bg-primary/5 hover:text-primary",
            )}
          >
            <FolderOpen className="h-4 w-4" aria-hidden="true" />
            View Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
