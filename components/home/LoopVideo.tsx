"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Silent background loop. The poster paints first; the video loads only when
 * the block is near the viewport and the reader allows motion. Small screens
 * and "reduce motion" keep the still.
 */
export function LoopVideo({ src, poster, className = "", eager = false }: { src: string; poster: string; className?: string; eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 640px)").matches;
    if (reduce || small) return;
    if (eager) { setPlay(true); return; }
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setPlay(true); io.disconnect(); } }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, [eager]);

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" fetchPriority={eager ? "high" : "auto"} loading={eager ? "eager" : "lazy"} decoding="async" />
      {play && (
        <video className="absolute inset-0 h-full w-full object-cover animate-fade-in" src={src} poster={poster} autoPlay muted loop playsInline preload="auto" />
      )}
    </div>
  );
}
