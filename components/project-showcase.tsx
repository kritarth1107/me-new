"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ProjectItem } from "@/data/resume";
import { ProjectCard } from "@/components/project-card";

export function ProjectShowcase({ projects }: { projects: ProjectItem[] }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative w-full">
      <div aria-hidden="true" className="absolute bottom-4 left-[13px] top-4 w-px bg-border" />
      <div className="flex w-full flex-col gap-7">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : (index % 2) * 0.08, ease: "easeOut" }}
            className="relative min-w-0 pl-11"
          >
            <span className="absolute left-0 top-0.5 z-10 flex size-7 items-center justify-center overflow-hidden rounded-full border bg-background shadow-sm">
              {project.iconUrl ? (
                <img src={project.iconUrl} alt="" className="size-full object-cover" />
              ) : project.logoUrl ? (
                <img src={project.logoUrl} alt="" className="size-4 object-contain" />
              ) : (
                <span className="size-2 rounded-full bg-primary" />
              )}
            </span>
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
