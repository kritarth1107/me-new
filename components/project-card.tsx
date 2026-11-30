import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFavicon } from "@/components/site-favicon";
import type { ProjectItem } from "@/data/resume";

function ProjectWordmark({ project }: { project: ProjectItem }) {
  const size = project.title === "PocketHunter" ? "h-9 w-36" :
    project.title === "DoqSeal" ? "h-7 w-28" :
    project.title === "Lurkwire" ? "h-9 w-36" :
    project.title === "Proovs" ? "h-8 w-32" :
    project.title === "Mahajaan" ? "h-6 w-32" :
    project.title === "GraniteDB" ? "h-9 w-40" : "h-10 w-40";

  return (
    <span className={`inline-flex items-center ${size}`}>
      {project.title === "Lurkwire" ? (
        <>
          <img src="/lurkwire-wordmark-dark.svg" alt="Lurkwire" className="size-full object-contain dark:hidden" />
          <img src="/lurkwire-wordmark-light.svg" alt="Lurkwire" className="hidden size-full object-contain dark:block" />
        </>
      ) : project.title === "GraniteDB" ? (
        <img src="/granitedb-wordmark.png" alt="GraniteDB" className="h-9 w-40 object-contain object-left" />
      ) : project.title === "DoqSeal" ? (
        <>
          <img src="/doqseal-logo-light.svg" alt="DoqSeal" className="size-full object-contain dark:hidden" />
          <img src="/doqseal-logo-dark.svg" alt="DoqSeal" className="hidden size-full object-contain dark:block" />
        </>
      ) : project.title === "Proovs" ? (
        <>
          <img src="/proovs-wordmark-light.svg" alt="PROOVS" className="size-full object-contain dark:hidden" />
          <img src="/proovs-wordmark-dark.svg" alt="PROOVS" className="hidden size-full object-contain dark:block" />
        </>
      ) : project.title === "PocketHunter" ? (
        <>
          <img src="/pockethunter-logo-light.png" alt="PocketHunter" className="size-full object-contain dark:hidden" />
          <span className="hidden h-14 w-full items-center rounded-md bg-[#111318] px-3 py-1 dark:inline-flex">
            <img src={project.logoUrl} alt="PocketHunter" className="size-full object-contain" />
          </span>
        </>
      ) : project.title === "Mahajaan" ? (
        <>
          <img src="/mahajaan-logo.svg" alt="Mahajaan" className="size-full object-contain dark:hidden" />
          <img src="/mahajaan-logo-dark.svg" alt="Mahajaan" className="hidden size-full object-contain dark:block" />
        </>
      ) : project.title === "Pocketstore" ? (
        <span className="inline-flex h-9 w-auto items-center gap-2">
          {project.iconUrl ? <img src={project.iconUrl} alt="" className="size-7 object-contain" /> : null}
          <span className="text-base font-semibold tracking-tight">🚀 Pocketstore</span>
        </span>
      ) : project.title === "Junction" && project.iconUrl ? (
        <span className="inline-flex h-8 items-center gap-2">
          <img src={project.iconUrl} alt="" className="size-7 rounded-full object-contain" />
          <span className="text-base font-semibold tracking-tight">Junction</span>
        </span>
      ) : project.logoUrl ? (
        <img src={project.logoUrl} alt={`${project.title} logo`} className="size-full object-contain" />
      ) : project.iconUrl ? (
        <img src={project.iconUrl} alt={`${project.title} logo`} className="size-8 rounded-full object-contain" />
      ) : null}
    </span>
  );
}

function ProjectLinkIcon({ project, href, type }: { project: ProjectItem; href: string; type: string }) {
  if (type === "Source" && project.iconUrl) {
    return <img src={project.iconUrl} alt="" className="size-4 rounded-full object-cover" />;
  }
  return <SiteFavicon href={href} />;
}

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group min-w-0">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="flex min-h-9 items-center text-base font-semibold tracking-tight">
            {project.logoUrl || project.iconUrl ? <ProjectWordmark project={project} /> : project.title}
          </h3>
        </div>
        {project.links.length > 0 && (
          <Link href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`} className="mt-1 shrink-0 text-muted-foreground transition-colors hover:text-foreground">
            <ArrowUpRight className="size-4" />
          </Link>
        )}
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => <span key={tech} className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">{tech}</span>)}
      </div>
      {project.links.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          {project.links.map((link) => <Link key={link.type + link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground/85 transition-colors hover:text-foreground hover:underline hover:underline-offset-4"><ProjectLinkIcon project={project} href={link.href} type={link.type} />{link.type}<ArrowUpRight className="size-3" /></Link>)}
        </div>
      )}
    </article>
  );
}
