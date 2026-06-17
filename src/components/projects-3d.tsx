"use client";

import dynamic from "next/dynamic";

const ProjectsCanvas = dynamic(
  () => import("@/components/three/projects-canvas"),
  { ssr: false }
);

export function Projects3D() {
  return (
    <div className="relative hidden h-72 w-full lg:block lg:h-80">
      <div className="pointer-events-auto absolute inset-0">
        <ProjectsCanvas />
      </div>
      <p className="pointer-events-none absolute -bottom-6 left-0 font-mono text-[10px] text-muted">
        Hover · click to spin
      </p>
    </div>
  );
}
