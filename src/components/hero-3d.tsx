"use client";

import dynamic from "next/dynamic";

const SceneCanvas = dynamic(() => import("@/components/three/scene-canvas"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 animate-pulse bg-section/30" />
  ),
});

export function Hero3D() {
  return (
    <div
      className="pointer-events-auto absolute inset-0 z-0 h-full w-full opacity-90"
      aria-hidden
    >
      <SceneCanvas />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--hero-fade-top)] via-transparent to-[var(--hero-fade-bottom)]"
      />
      <p className="pointer-events-none absolute bottom-24 left-1/2 -translate-x-1/2 font-mono text-[10px] text-muted opacity-70">
        Click shapes · drag to explore
      </p>
    </div>
  );
}
