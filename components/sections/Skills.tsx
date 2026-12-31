import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/motion";
import { container, SectionHeading } from "@/components/SectionHeading";

const { skills } = siteConfig;
const groups = [
  ["Languages", skills.languages],
  ["Backend", skills.backend],
  ["Frontend", skills.frontend],
  ["Databases", skills.databases],
  ["Tools", skills.tools],
] as const;

export function Skills() {
  return (
    <section id="skills" className={`${container} scroll-mt-4 pt-32`}>
      <SectionHeading>Skills</SectionHeading>
      {groups.map(([name, items]) => (
        <Reveal key={name} className="grid items-baseline gap-x-10 gap-y-1 border-t py-5 md:grid-cols-[280px_1fr]">
          <h3 className="text-lg text-muted-foreground sm:text-[22px]">{name}</h3>
          <p className="text-xl font-medium leading-snug tracking-tight sm:text-[26px]">{items.map((s) => s.name).join(", ")}</p>
        </Reveal>
      ))}
    </section>
  );
}
