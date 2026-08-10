"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/section";

export function Currently() {
  return (
    <Section id="currently" title="Currently">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-left"
      >
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-xs font-medium uppercase tracking-wide text-foreground/65">
            Active
          </span>
        </div>

        <p className="mt-4 max-w-2xl leading-relaxed text-foreground/80">
          TAing linear algebra at Brown, deepening my AI engineering and
          cybersecurity skills through CodePath, and looking for a Summer
          2027 SWE/AI-ML internship — ideally somewhere that values
          curiosity as much as ability.
        </p>
      </motion.div>
    </Section>
  );
}
