"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { FadeIn } from "@/components/motion";
import { Projects3D } from "@/components/projects-3d";

export function Projects() {
  return (
    <section id="projects" className="px-6 py-28 bg-section/80">
      <div className="mx-auto max-w-5xl">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_280px]">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              04 — Projects
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
              Selected work
            </h2>
            <p className="mt-3 text-sm text-muted">
              Hover & click the phone — it spins faster on interaction.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <Projects3D />
          </FadeIn>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {projects.map((project, index) => (
            <FadeIn key={project.title} delay={index * 0.08}>
              <motion.a
                href="#"
                whileHover={{ y: -4 }}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg dark:hover:shadow-[0_8px_32px_rgba(37,99,235,0.15)]"
              >
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-medium text-foreground group-hover:text-accent">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    size={18}
                    className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  />
                </div>
                <p className="mt-3 flex-1 text-sm text-muted leading-relaxed">
                  {project.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
