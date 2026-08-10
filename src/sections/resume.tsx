"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/section";

export function Resume() {
  return (
    <Section id="resume" title="Resume">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-left"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-foreground/65">Ashrith Palla — Résumé (PDF)</p>
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
          >
            Download Resume
          </a>
        </div>

        <div className="mt-5 overflow-hidden rounded-2xl border border-black/10 dark:border-white/15">
          <object data="/resume.pdf" type="application/pdf" className="h-[600px] w-full sm:h-[760px]">
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
              <p className="text-foreground/65">
                The résumé preview will appear here once it&rsquo;s uploaded.
              </p>
              <a
                href="/resume.pdf"
                download
                className="text-sm font-medium text-foreground/80 underline-offset-4 hover:text-foreground hover:underline"
              >
                Download Resume
              </a>
            </div>
          </object>
        </div>
      </motion.div>
    </Section>
  );
}
