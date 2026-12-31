import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/motion";
import { container, SectionHeading } from "@/components/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className={`${container} scroll-mt-4 pt-32`}>
      <SectionHeading>Experience</SectionHeading>
      {siteConfig.experience.map((job) => (
        <Reveal key={job.id} className="grid gap-x-10 gap-y-2 border-t py-8 md:grid-cols-[280px_1fr]">
          <p className="text-muted-foreground">
            {job.startDate} to {job.endDate === "Present" ? "now" : job.endDate}
          </p>
          <div className="max-w-[640px]">
            <h3 className="text-[22px] font-semibold leading-snug tracking-tight">{job.position}</h3>
            <p>{job.company}</p>
            <p className="mt-2 leading-relaxed text-muted-foreground">{job.summary}</p>
            <details className="group mt-3">
              <summary className="inline-flex cursor-pointer list-none items-center gap-1 py-1 font-medium [&::-webkit-details-marker]:hidden">
                What I did
                <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
              </summary>
              <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
                {job.description.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
