import Image from "next/image";
import { siteConfig } from "@/config/site";
import { ScrollScale } from "@/components/motion";
import { container, SectionHeading } from "@/components/SectionHeading";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Showcase } from "@/components/sections/Showcase";

export function Projects() {
  const featured = siteConfig.projects.filter((p) => p.featured);
  const others = siteConfig.projects.filter((p) => !p.featured);
  return (
    <section id="projects" className="scroll-mt-4 pt-32">
      <div className={container}>
        <SectionHeading>Projects</SectionHeading>
      </div>
      {featured.map((p) => (
        <Showcase key={p.id} project={p} />
      ))}
      <div className={`${container} grid gap-x-7 gap-y-14 pt-24 md:grid-cols-2`}>
        {others.map((p) => (
          <article key={p.id}>
            <ScrollScale className="mb-5">
              <Image
                src={p.image}
                alt={`Screenshot of ${p.title}`}
                width={1280}
                height={800}
                sizes="(min-width: 768px) 530px, 100vw"
                className="w-full rounded-[20px] shadow-[0_0_0_1px_var(--border)]"
              />
            </ScrollScale>
            <h3 className="text-[22px] font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-1 leading-relaxed text-muted-foreground">{p.description}</p>
            <p className="mt-2 text-[15px] text-muted-foreground">Built with {p.technologies.join(", ")}</p>
            <ProjectLinks title={p.title} demo={p.demo} github={p.github} />
          </article>
        ))}
      </div>
    </section>
  );
}
