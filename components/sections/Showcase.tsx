"use client";

import { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { ScrollScale } from "@/components/motion";
import { ProjectLinks, type Project } from "@/components/ProjectLinks";

const screens = siteConfig.showcase;

/** The whole app, with a button for each of its screens. */
export function Showcase({ project }: { project: Project }) {
  const [active, setActive] = useState(0);
  return (
    <article className="bg-secondary px-6 py-14 sm:py-16">
      {/* As wide as possible while the buttons and the whole screen still fit in the window. */}
      <div className="mx-auto w-full max-w-[min(1280px,max(640px,calc((100svh-270px)*1.6)))]">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div>
            <h3 className="text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-[44px]">{project.title}</h3>
            <p className="text-lg text-muted-foreground">Open-source UI for Apache Kafka</p>
          </div>
          <div role="group" aria-label={`Screens of ${project.title}`} className="-mx-3 flex flex-wrap gap-1">
            {screens.map((s, i) => (
              <button
                key={s.tab}
                type="button"
                aria-pressed={active === i}
                onClick={() => setActive(i)}
                className="rounded-full px-3 py-2 font-medium transition-colors hover:bg-background aria-pressed:bg-primary aria-pressed:text-primary-foreground sm:px-4"
              >
                {s.tab}
              </button>
            ))}
          </div>
        </div>
        <ScrollScale className="mt-7">
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-background shadow-[0_0_0_1px_var(--border),0_30px_80px_#1a2a4a30] sm:rounded-2xl">
            {screens.map((s, i) => (
              <Image
                key={s.image}
                src={s.image}
                alt={`${project.title}: ${s.title}`}
                aria-hidden={active !== i}
                fill
                quality={90}
                sizes="(min-width: 1328px) 1280px, 100vw"
                className={`transition-opacity duration-500 ${active === i ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
        </ScrollScale>
        <div className="mt-7 flex flex-wrap items-start justify-between gap-x-10 gap-y-2">
          <div role="status" className="max-w-xl">
            <p className="text-[22px] font-semibold tracking-tight">{screens[active].title}</p>
            <p className="mt-1 text-muted-foreground">{screens[active].text}</p>
          </div>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
