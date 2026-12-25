"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/** A photo, or the first letter on the club pattern when there is no photo yet. */
export function PlaceholderBox({ className, label, ratio = "aspect-square", src, alt }: {
  className?: string; label?: string; ratio?: string; src?: string; alt?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (src && !failed) {
    return (
      <div className={cn(ratio, "relative overflow-hidden rounded-lg", className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt ?? label ?? ""} className="h-full w-full object-cover" onError={() => setFailed(true)} />
      </div>
    );
  }
  return (
    <div aria-hidden="true" className={cn(ratio, "relative flex items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-ink to-void", className)}>
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(115deg,transparent_0_26px,rgba(215,245,44,0.05)_26px_28px)]" />
      <span className="relative font-display text-6xl font-bold uppercase text-volt/80">{(label ?? "V").trim().charAt(0)}</span>
    </div>
  );
}
