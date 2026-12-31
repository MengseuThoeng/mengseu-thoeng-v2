import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/motion";
import { container, SectionHeading } from "@/components/SectionHeading";

export function Education() {
  return (
    <section id="education" className={`${container} scroll-mt-4 pt-32`}>
      <SectionHeading>Education</SectionHeading>
      {siteConfig.education.map((item) => (
        <Reveal key={item.id} className="grid gap-x-10 gap-y-2 border-t py-8 md:grid-cols-[280px_1fr]">
          <p className="text-muted-foreground">
            {item.startDate} to {item.endDate}
          </p>
          <div className="max-w-[640px]">
            <h3 className="text-[22px] font-semibold leading-snug tracking-tight">{item.degree}</h3>
            <p>{item.institution}</p>
            <p className="mt-2 leading-relaxed text-muted-foreground">{item.description}</p>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
