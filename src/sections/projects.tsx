"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { Section } from "@/components/section";
import { ProjectCard, type Project } from "@/components/project-card";

const PROJECTS: Project[] = [
  {
    name: "Pinpoint",
    stack: ["Python", "React", "TypeScript", "SQLite", "Web Scraping"],
    description:
      "Deliver real-time product matches from a single clothing screenshot, by building a computer-vision and web-scraping pipeline cached instantly in SQLite for repeat scans. Enabled users to sort matches by accuracy or price and revisit past searches with a persistent-history React/TypeScript interface.",
    image: "/images/pinpoint-preview.svg",
    github: "https://github.com/ashrithpalla-sys/Pinpoint",
  },
  {
    name: "Clinic-OS",
    stack: ["Python", "FastAPI", "Next.js", "LangGraph", "LangChain", "Supabase", "PostgreSQL"],
    description:
      "A full-stack healthcare coordination platform with secure patient/clinician portals for scheduling, intake, messaging, records, and care plans. 13 specialized Gemma agents automate administrative workflows with human approval required on every clinical decision — top-ranked project at the Build with Gemma NYC Hackathon, validated by 19 automated backend tests.",
    image: "/images/clinicos-preview.svg",
    github: "https://github.com/ashrithpalla-sys/clinic-os",
    demo: "https://clinic-os-sharm.vercel.app/login",
    demoCredentials: [
      { label: "Patient", value: "patient.demo@example.com" },
      { label: "Doctor", value: "doctor.demo@example.com" },
      { label: "Password", value: "ClinicOS-Demo-2026!" },
    ],
  },
];

export function Projects() {
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springX = useSpring(cursorX, { stiffness: 150, damping: 20, mass: 0.5 });
  const springY = useSpring(cursorY, { stiffness: 150, damping: 20, mass: 0.5 });

  useEffect(() => {
    if (!hoveredImage) return;

    function handleMouseMove(event: MouseEvent) {
      cursorX.set(event.clientX + 24);
      cursorY.set(event.clientY + 24);
    }

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [hoveredImage, cursorX, cursorY]);

  return (
    <Section id="projects" title="Projects" maxWidthClassName="max-w-4xl">
      <div className="grid gap-6 sm:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} onHoverImage={setHoveredImage} />
        ))}
      </div>

      <AnimatePresence>
        {hoveredImage && (
          <motion.div
            className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-[140px] w-[200px] overflow-hidden rounded-xl border border-black/10 shadow-xl sm:block dark:border-white/15"
            style={{ x: springX, y: springY, rotate: -4 }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.2 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={hoveredImage} alt="" decoding="async" className="h-full w-full object-cover" />
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
