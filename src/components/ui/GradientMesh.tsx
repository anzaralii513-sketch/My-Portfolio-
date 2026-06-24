import { cn } from "@/lib/utils";

interface GradientMeshProps {
  className?: string;
}

/**
 * Full-bleed animated radial gradient blobs. Drop this as the first
 * child inside any `relative overflow-hidden` container. GPU-only
 * (transform) so no layout cost. CSS handles reduced-motion.
 */
export function GradientMesh({ className }: GradientMeshProps) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      <div className="mesh-blob mesh-blob-1" />
      <div className="mesh-blob mesh-blob-2" />
      <div className="mesh-blob mesh-blob-3" />
    </div>
  );
}
