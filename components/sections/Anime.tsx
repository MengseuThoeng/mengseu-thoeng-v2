import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/motion";
import { container, SectionHeading } from "@/components/SectionHeading";

export function Anime() {
  return (
    <section id="anime" className={`${container} scroll-mt-4 pt-32`}>
      <SectionHeading>My top 10 anime</SectionHeading>
      <Reveal>
        <ol className="gap-x-14 md:columns-2">
          {siteConfig.favAnime.map((a) => (
            <li key={a.id} className="flex break-inside-avoid items-baseline gap-4 border-t py-3.5 text-lg font-medium tracking-tight sm:text-xl">
              <span className="w-6 shrink-0 text-muted-foreground">{a.rank}</span>
              {a.title}
              <span className="ml-auto text-base font-normal text-muted-foreground">{a.year}</span>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
