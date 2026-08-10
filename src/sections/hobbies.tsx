"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/section";

type Hobby = {
  name: string;
  blurb: string;
};

const HOBBIES: Hobby[] = [
  {
    name: "Cricket",
    blurb:
      "Grew up watching with my family — Virat Kohli and Ravindra Jadeja are my guys. Played in the park with friends every summer growing up, and now play as an all-rounder for the Brown University Cricket Club.",
  },
  {
    name: "Chess",
    blurb:
      "Learned from my dad at 6, then got hooked for real during the pandemic playing online. Competed through high school with the Chess Kings & Queens Academy — 3rd U1000 at 2022 USATE (with the tournament's biggest upset), 2nd U1000 in 2023, 3rd U1200 in 2024.",
  },
  {
    name: "Basketball, Volleyball & Pickleball",
    blurb: "Whatever's in season with friends over the summer — just good fun.",
  },
  {
    name: "Gym",
    blurb: "Picked this up recently — love watching the progress add up, and the soreness that proves it.",
  },
  {
    name: "Poker",
    blurb:
      "Low-stakes Texas hold'em with friends on summer nights — half the fun is trying to read the table.",
  },
];

export function Hobbies() {
  return (
    <Section id="hobbies" title="Hobbies" maxWidthClassName="max-w-4xl">
      <div className="grid gap-4 sm:grid-cols-2">
        {HOBBIES.map((hobby, index) => (
          <motion.div
            key={hobby.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
            className="rounded-2xl border border-black/10 bg-black/[0.02] p-5 dark:border-white/15 dark:bg-white/[0.03]"
          >
            <h3 className="font-semibold text-foreground">{hobby.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/75">{hobby.blurb}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
