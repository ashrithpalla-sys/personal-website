"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/section";

type ExperienceEntry = {
  role: string;
  org: string;
  period: string;
  description: string;
};

const EXPERIENCE: ExperienceEntry[] = [
  {
    role: "Undergraduate Teaching Assistant",
    org: "Brown University",
    period: "Jul 2026 – Present",
    description: "TA for APMA 0260 (Linear Algebra & Multivariable Calculus).",
  },
  {
    role: "AI Engineering & Cybersecurity Member",
    org: "CodePath",
    period: "Jun 2026 – Present",
    description:
      "Shipping AI-assisted apps with full pytest suites; built RAG-DocuBot; strengthened CIA-triad/crypto/network-analysis fundamentals.",
  },
  {
    role: "Software Engineering Tutor",
    org: "Brown IgniteCS",
    period: "Sept 2025 – May 2026",
    description: "Designed and taught a hands-on SWE curriculum for 20–30 middle schoolers at a time.",
  },
  {
    role: "Research Scholar",
    org: "Rutgers NJ Governor's School",
    period: "Jun – Aug 2024",
    description:
      "Microvascular flow-dynamics simulation, published at IEEE MIT URTC 2024; 1st place MINDSTORMS rescue robot.",
  },
  {
    role: "Cofounder",
    org: "Youth STEM Project Group",
    period: "Aug 2024 – Present",
    description: "Scaled a STEM nonprofit to 50+ students in 3 months.",
  },
  {
    role: "Senior Sub-Team Lead",
    org: "FIRST Robotics Team 3515",
    period: "Sept 2021 – Jun 2025",
    description: "Autonomous behaviors + Raspberry Pi CV pipeline; chassis design.",
  },
  {
    role: "Research Scholar",
    org: "Inspirit AI",
    period: "Jul – Sept 2024",
    description: "PyTorch object-detection models, full ML pipeline.",
  },
];

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="relative border-l border-black/10 dark:border-white/15">
        {EXPERIENCE.map((entry, index) => (
          <motion.li
            key={`${entry.org}-${entry.role}`}
            className="relative py-8 pl-8 last:pb-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
          >
            <span className="absolute -left-1.5 top-8 h-3 w-3 rounded-full bg-foreground/70 ring-4 ring-background" />

            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-semibold text-foreground">{entry.role}</h3>
              <span className="font-mono text-xs text-foreground/65">{entry.period}</span>
            </div>
            <p className="text-sm font-medium text-foreground/75">{entry.org}</p>
            <p className="mt-2 leading-relaxed text-foreground/80">{entry.description}</p>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
