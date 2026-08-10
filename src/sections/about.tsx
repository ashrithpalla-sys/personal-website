"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/section";

const HONORS = [
  "ARML 3x Qualifier",
  "Top 7, NYU Product Management Club National Competition",
  "1st Place, MINDSTORMS Robotics Competition",
  "Published Researcher, IEEE MIT URTC 2024",
];

export function About() {
  return (
    <Section id="about" title="About">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-left"
      >
        <p className="font-mono text-sm text-foreground/65">
          CS + Applied Math @ Brown University · Class of 2029 · GPA 3.88
        </p>

        <div className="mt-5 space-y-4 leading-relaxed text-foreground/80">
          <p>
            I&rsquo;m drawn to problems where the structure underneath
            matters more than the surface. That&rsquo;s taken me from
            published biomedical research to competitive robotics to
            designing my own programming language.
          </p>
          <p>
            I built flow-dynamics simulations of 3D microvascular networks
            that led to published research at the 2024 IEEE MIT
            Undergraduate Research Technology Conference, linking
            blood-flow velocity to early diabetic retinopathy detection.
            I&rsquo;ve engineered autonomous rescue robots that won 1st
            place at MINDSTORMS, and written custom interpreters and game
            engines in ReasonML just to understand how languages work
            from the inside.
          </p>
          <p>
            Right now I&rsquo;m most drawn to AI/ML, backend systems,
            computer vision, and game design — and I believe the real
            skill in this field isn&rsquo;t any one language or
            framework, it&rsquo;s staying committed to adapting as fast
            as the field does.
          </p>
        </div>

        <p className="mt-8 text-xs font-medium uppercase tracking-wide text-foreground/65">
          Honors
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {HONORS.map((honor) => (
            <span
              key={honor}
              className="inline-flex items-center rounded-full border border-black/10 bg-black/[0.03] px-3 py-1 text-xs font-medium text-foreground/75 dark:border-white/15 dark:bg-white/[0.04]"
            >
              {honor}
            </span>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
