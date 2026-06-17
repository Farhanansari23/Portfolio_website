"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-muted">
          © {year} {profile.name}. Built with Next.js, Framer Motion & Three.js.
        </p>
        <motion.p
          className="font-mono text-xs text-muted"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Flutter · Dart · Firebase · Node.js
        </motion.p>
      </div>
    </footer>
  );
}
