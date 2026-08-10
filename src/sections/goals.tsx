"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/section";

type Goal = {
  label: string;
  description: string;
};

const GOALS: Goal[] = [
  {
    label: "Short-term",
    description: "Land a Summer 2027 internship on a team that invests in growth, not just output.",
  },
];

export function Goals() {
  return (
    <Section id="goals" title="Goals">
      <div className="space-y-6 text-left">
        {GOALS.map((goal, index) => (
          <motion.div
            key={goal.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
          >
            <p className="text-xs font-medium uppercase tracking-wide text-foreground/65">
              {goal.label}
            </p>
            <p className="mt-2 max-w-2xl leading-relaxed text-foreground/80">
              {goal.description}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
