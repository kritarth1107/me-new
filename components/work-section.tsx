"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, ExternalLink, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { WorkItem } from "@/data/resume";

export function WorkSection({ work }: { work: WorkItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="grid w-full gap-5">
      {work.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={`${item.company}-${item.start ?? "current"}`} className="grid w-full gap-2">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-md p-0 text-left text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <div className="flex min-w-0 flex-1 items-center gap-x-3">
                <div className="flex size-10 flex-none items-center justify-center overflow-hidden rounded-full border border-border bg-white shadow-sm md:size-12" aria-hidden="true">
                  {item.logoUrl ? <img src={item.logoUrl} alt="" className={`size-full ${["Kavach Care", "Social Ninja"].includes(item.company) ? "object-contain" : "object-cover"}`} /> : <span className="text-[11px] font-bold text-white" style={{ backgroundColor: item.accent }}>{item.monogram}</span>}
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex items-center gap-2 font-semibold leading-none text-foreground">
                    <span className="truncate">{item.company}</span>
                    <span className="relative inline-flex size-3.5 items-center">
                      <ChevronRight className={cn("absolute size-3.5 text-muted-foreground transition-all", isOpen ? "translate-x-0 opacity-0" : "opacity-0 group-hover:translate-x-1 group-hover:opacity-100")} />
                      <ChevronDown className={cn("absolute size-3.5 text-muted-foreground transition-all", isOpen ? "rotate-180 opacity-100" : "opacity-0")} />
                    </span>
                  </div>
                  <span className="text-sm font-normal text-muted-foreground">{item.title}</span>
                </div>
              </div>
              <span className="shrink-0 text-right text-xs tabular-nums text-muted-foreground">{item.start ? `${item.start} – ${item.end}` : item.end}</span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22, ease: "easeInOut" }} className="overflow-hidden">
                  <div className="ml-13 space-y-2 pt-1 text-sm leading-relaxed text-muted-foreground sm:ml-15">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                      <span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5" />{item.location}</span>
                      {item.badges.filter((badge) => !["Full-time", "On-site", "Part-time", "Freelance"].includes(badge)).map((badge) => <span key={badge} className="rounded-md border border-zinc-900 bg-zinc-900 px-2.5 py-0.5 text-white dark:border-white dark:bg-white dark:text-black">{badge}</span>)}
                    </div>
                    <p>{item.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => <span key={tag} className="rounded-md border border-zinc-900 bg-zinc-900 px-2.5 py-1 text-[10px] font-medium text-white dark:border-white dark:bg-white dark:text-black">{tag}</span>)}
                    </div>
                    {item.visitUrl && (
                      <a href={item.visitUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-md border border-transparent bg-black px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/85">
                        Visit site <ExternalLink className="size-3" />
                      </a>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
