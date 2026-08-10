"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export type DemoCredential = {
  label: string;
  value: string;
};

export type Project = {
  name: string;
  stack: string[];
  description: string;
  image: string;
  github?: string;
  demo?: string;
  demoCredentials?: DemoCredential[];
};

type ProjectCardProps = {
  project: Project;
  index: number;
  onHoverImage: (image: string | null) => void;
};

export function ProjectCard({ project, index, onHoverImage }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(pointerY, [0, 1], [7, -7]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-7, 7]), {
    stiffness: 200,
    damping: 20,
  });

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set((event.clientX - rect.left) / rect.width);
    pointerY.set((event.clientY - rect.top) / rect.height);
  }

  function handleMouseLeave() {
    pointerX.set(0.5);
    pointerY.set(0.5);
    onHoverImage(null);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
      style={{ perspective: 800 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => onHoverImage(project.image)}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY }}
        className="rounded-2xl border border-black/10 bg-black/[0.02] p-6 transition-colors hover:border-black/20 dark:border-white/15 dark:bg-white/[0.03] dark:hover:border-white/25"
      >
        <h3 className="text-lg font-semibold text-foreground">{project.name}</h3>

        <div className="mt-2 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-black/10 px-2.5 py-0.5 font-mono text-xs text-foreground/65 dark:border-white/15"
            >
              {tech}
            </span>
          ))}
        </div>

        <p className="mt-4 leading-relaxed text-foreground/80">{project.description}</p>

        <div className="mt-5 flex items-center gap-4 text-sm font-medium">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/75 underline-offset-4 hover:text-foreground hover:underline"
            >
              GitHub
            </a>
          ) : (
            <span aria-disabled="true" className="cursor-not-allowed text-foreground/35">
              GitHub
            </span>
          )}
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/75 underline-offset-4 hover:text-foreground hover:underline"
            >
              Live Demo
            </a>
          ) : (
            <span aria-disabled="true" className="cursor-not-allowed text-foreground/35">
              Live Demo
            </span>
          )}
        </div>

        {project.demoCredentials && (
          <details className="mt-4 text-xs">
            <summary className="cursor-pointer font-medium text-foreground/75 select-none">
              Demo login
            </summary>
            <dl className="mt-2 space-y-1 font-mono">
              {project.demoCredentials.map((cred) => (
                <div key={cred.label} className="flex gap-2">
                  <dt className="text-foreground/65">{cred.label}:</dt>
                  <dd className="text-foreground/85">{cred.value}</dd>
                </div>
              ))}
            </dl>
          </details>
        )}
      </motion.div>
    </motion.div>
  );
}
