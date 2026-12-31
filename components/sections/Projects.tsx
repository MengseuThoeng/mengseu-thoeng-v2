"use client";

import { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { ScrollScale } from "@/components/motion";
import { container, SectionHeading } from "@/components/SectionHeading";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Showcase } from "@/components/sections/Showcase";

const { projects } = siteConfig;
const filters = ["All", "Web", "Bots", "Open source"];

export function Projects() {
  const [filter, setFilter] = useState("All");
  const all = filter === "All";
  const shown = all ? projects : projects.filter((p) => p.type === filter);
  const cards = all ? shown.filter((p) => !p.featured) : shown;
  return (
    <section id="projects" className="scroll-mt-4 pt-32">
      <div className={container}>
        <SectionHeading>Projects</SectionHeading>
        <div role="group" aria-label="Filter projects" className="-ml-4 mb-10 flex flex-wrap gap-1">
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
              className="rounded-full px-4 py-2 font-medium transition-colors hover:bg-secondary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {name}
              <span className="ml-1.5 opacity-65">{name === "All" ? projects.length : projects.filter((p) => p.type === name).length}</span>
            </button>
          ))}
        </div>
      </div>
      {all && projects.filter((p) => p.featured).map((p) => <Showcase key={p.id} project={p} />)}
      <div className={`${container} grid gap-x-7 gap-y-14 md:grid-cols-2 ${all ? "pt-24" : ""}`}>
        {cards.map((p) => (
          <article key={p.id}>
            <ScrollScale className="mb-5">
              <Image
                src={p.image}
                alt={`Preview of ${p.title}`}
                width={1280}
                height={800}
                quality={90}
                sizes="(min-width: 768px) 530px, 100vw"
                className="w-full rounded-[20px] shadow-[0_0_0_1px_var(--border)]"
              />
            </ScrollScale>
            <h3 className="text-[22px] font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-1 leading-relaxed text-muted-foreground">{p.description}</p>
            <p className="mt-2 text-[15px] text-muted-foreground">Built with {p.technologies.join(", ")}</p>
            <ProjectLinks project={p} />
          </article>
        ))}
      </div>
    </section>
  );
}
