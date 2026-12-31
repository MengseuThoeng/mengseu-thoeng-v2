import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Reveal, ScrollScale, ScrollText } from "@/components/motion";
import { container, headingClass } from "@/components/SectionHeading";

export function About() {
  const { about } = siteConfig;
  return (
    <section id="about" className={`${container} grid scroll-mt-16 items-center gap-10 pt-32 sm:pt-44 md:grid-cols-[2fr_3fr] md:gap-16`}>
      <ScrollScale>
        <Image
          src={about.image}
          alt={`${siteConfig.author} in a white shirt and green graduation sash`}
          width={800}
          height={1000}
          sizes="(min-width: 768px) 420px, 100vw"
          className="aspect-[4/5] w-full rounded-[20px] object-cover object-[50%_20%]"
        />
      </ScrollScale>
      <div>
        <h2 className={headingClass}>
          <ScrollText text={about.headline} />
        </h2>
        <Reveal className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed">
          {about.description.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
