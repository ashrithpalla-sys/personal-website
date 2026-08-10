"use client";

import { motion } from "framer-motion";
import { NodeGraph } from "@/components/node-graph";

export function Home() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen scroll-mt-16 flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.3] dark:opacity-[0.22]">
        <NodeGraph />
      </div>

      <motion.div
        className="relative z-10 flex max-w-2xl flex-col items-center"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className="font-mono text-sm text-foreground/65">Ashrith Palla</p>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          Builder. Researcher. Programmer.
        </h1>

        <p className="mt-5 max-w-xl text-balance text-foreground/65">
          I care about systems that are elegant underneath — a minimax AI
          evaluating a game tree, a microvascular network simulating blood
          flow, a Racket interpreter parsing its own syntax.
        </p>
      </motion.div>
    </section>
  );
}
