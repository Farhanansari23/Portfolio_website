"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/data";
import { FadeIn } from "@/components/motion";

export function Experience() {
  return (
    <section id="experience" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            03 — Experience
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
            Where I&apos;ve built
          </h2>
        </FadeIn>

        <div className="mt-12 space-y-0">
          {experience.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.1}>
              <motion.article
                whileHover={{ x: 4 }}
                className="group relative border-t border-border py-10 first:border-t-0 md:grid md:grid-cols-[140px_1fr] md:gap-8"
              >
                <p className="font-mono text-sm text-muted">{item.period}</p>
                <div>
                  <h3 className="text-xl font-medium text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted">{item.company}</p>
                  <p className="mt-4 max-w-2xl text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="absolute left-0 top-10 hidden h-px w-0 bg-accent transition-all duration-500 group-hover:w-full md:block" />
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
