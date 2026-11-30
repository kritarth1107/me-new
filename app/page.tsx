import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { ProjectShowcase } from "@/components/project-showcase";
import { WorkSection } from "@/components/work-section";
import { WritingTimeline } from "@/components/writing-timeline";
import { DATA } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;

export default function HomePage() {
  return (
    <main className="relative flex min-h-dvh flex-col gap-14">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="flex flex-col justify-between gap-2 gap-y-6 md:flex-row">
            <div className="order-2 flex flex-col gap-2 md:order-1">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={DATA.heroTitle}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 2}>
                <p className="max-w-[600px] text-muted-foreground md:text-lg lg:text-xl">
                  Technical founder &amp; systems engineer. Building AI care
                  infrastructure at{" "}
                  <Link href="https://kavach.care" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline underline-offset-4">
                    Kavach
                  </Link>{" "}
                  and verifiable privacy cores for autonomous agents.
                </p>
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2">
              <span className="relative flex size-24 shrink-0 overflow-hidden rounded-full border shadow-lg ring-4 ring-muted md:size-32">
                <img
                  src={DATA.avatarUrl}
                  alt={DATA.name}
                  className="aspect-square size-full object-cover object-top"
                />
              </span>
            </BlurFade>
          </div>
        </div>
      </section>

      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold">About</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full font-sans text-pretty leading-relaxed text-muted-foreground">
              <p>
                I am a technical founder who has spent nine years building
                infrastructure where trust is the core primitive—from{" "}
                <Link
                  href="https://medium.com/it-chronicles/what-i-learned-building-zkfhe-systems-in-production-42dfe5afcbee"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  zero-knowledge and FHE systems
                </Link>{" "}
                to emergency COVID response architectures. Currently building{" "}
                <Link
                  href="https://kavach.care"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  Kavach CareOS
                </Link>
                , an AI care companion for families in India, alongside
                verifiable privacy and security tooling in Rust, Go, and
                TypeScript. I also share lessons from production systems with
                15,000+ readers on{" "}
                <Link
                  href="https://kritarthagrawal.medium.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  Medium
                </Link>
                .
              </p>
            </div>
          </BlurFade>
        </div>
      </section>

      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">Work Experience</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <WorkSection work={DATA.work} />
          </BlurFade>
        </div>
      </section>

      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">Skills</h2>
          </BlurFade>
          <div className="flex flex-wrap gap-2">
            {DATA.skills.map((skill, idx) => {
              const SkillIcon = skill.icon;
              return (
                <BlurFade
                  key={skill.name}
                  delay={BLUR_FADE_DELAY * 8 + idx * 0.03}
                >
                  <div className="flex h-8 w-fit items-center gap-2 rounded-xl border border-border bg-background px-4 ring-2 ring-border/20">
                    <SkillIcon className="size-4 shrink-0 overflow-hidden rounded object-contain" />
                    <span className="text-sm font-medium text-foreground">
                      {skill.name}
                    </span>
                  </div>
                </BlurFade>
              );
            })}
          </div>
        </div>
      </section>

      <section id="writing">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <WritingTimeline articles={DATA.articles} />
        </BlurFade>
      </section>

      <section id="projects">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <div className="flex min-h-0 flex-col gap-y-8">
            <div className="flex flex-col items-center justify-center gap-y-4">
              <div className="flex w-full items-center">
                <div className="h-px flex-1 bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
                <div className="z-10 rounded-xl border bg-primary px-4 py-1">
                  <span className="text-sm font-medium text-primary-foreground">
                    My Projects
                  </span>
                </div>
                <div className="h-px flex-1 bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
              </div>
              <div className="flex flex-col items-center justify-center gap-y-3 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                  Check out my latest work
                </h2>
                <p className="text-balance text-center text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
                  I build infrastructure across AI agents, cryptography,
                  security tooling, and storage engines. Here are a few systems
                  from my GitHub and active builds.
                </p>
              </div>
            </div>

            <ProjectShowcase projects={DATA.projects} />

            <div className="flex justify-center">
              <Link
                href={DATA.contact.social.GitHub.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-4 py-2 text-xs font-medium text-foreground shadow-xs transition-colors hover:bg-muted"
              >
                Explore all repositories on GitHub
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </BlurFade>
      </section>

      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 12}>
          <div className="relative rounded-xl border p-10">
            <div className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 rounded-xl border bg-primary px-4 py-1">
              <span className="text-sm font-medium text-primary-foreground">
                Contact
              </span>
            </div>
            <div className="absolute inset-x-0 top-0 h-1/2 overflow-hidden rounded-xl">
              <div
                className="size-full"
                style={{
                  maskImage: "linear-gradient(to bottom, black, transparent)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black, transparent)",
                }}
              >
                <FlickeringGrid
                  className="size-full"
                  squareSize={2}
                  gridGap={2}
                  flickerChance={0.12}
                  maxOpacity={0.22}
                />
              </div>
            </div>
            <div className="relative flex flex-col items-center gap-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                Get in Touch
              </h2>
              <p className="mx-auto max-w-lg text-balance text-muted-foreground">
                Want to chat about AI systems, cryptography, or Kavach? Shoot me
                a DM{" "}
                <Link
                  href={DATA.contact.social.X.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm text-blue-500 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  on X / Twitter
                </Link>
                , connect{" "}
                <Link
                  href={DATA.contact.social.LinkedIn.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm text-blue-500 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  on LinkedIn
                </Link>
                , or email me at{" "}
                <Link
                  href={`mailto:${DATA.email}`}
                  className="rounded-sm text-blue-500 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {DATA.email}
                </Link>
                .
              </p>
            </div>
          </div>
        </BlurFade>
      </section>
    </main>
  );
}
