"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { siteConfig } from "@/config/site";
import { ProjectLinks } from "@/components/ProjectLinks";

const screens = siteConfig.showcase;
const FADE = 0.05;

function useFade(progress: MotionValue<number>, index: number, fadeOut: boolean) {
  const start = index / screens.length;
  const end = (index + 1) / screens.length;
  const last = index === screens.length - 1;
  return useTransform(
    progress,
    index === 0
      ? [end - FADE, end]
      : last || !fadeOut
        ? [start, start + FADE]
        : [start, start + FADE, end - FADE, end],
    index === 0 ? [1, fadeOut ? 0 : 1] : last || !fadeOut ? [0, 1] : [0, 1, 1, 0]
  );
}

function Caption({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const opacity = useFade(progress, index, true);
  return (
    <motion.li style={{ opacity }} className="col-start-1 row-start-1">
      <p className="text-2xl font-semibold tracking-[-0.03em] sm:text-[34px] sm:leading-tight">{screens[index].title}</p>
      <p className="mt-2 leading-relaxed text-muted-foreground sm:mt-3 sm:text-lg">{screens[index].text}</p>
    </motion.li>
  );
}

function Screen({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const screen = screens[index];
  const opacity = useFade(progress, index, false);
  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <Image
        src={screen.image}
        alt={`Kafscope: ${screen.title}`}
        width={screen.width}
        height={screen.width * 0.625}
        quality={90}
        sizes={`(min-width: 1024px) ${screen.width}px, 100vw`}
        className={`absolute top-0 h-auto w-full max-w-none lg:w-(--shot-width) lg:min-w-full ${screen.side === "right" ? "right-0" : "left-0"}`}
        style={{ "--shot-width": `${screen.width}px` } as CSSProperties}
      />
    </motion.div>
  );
}

type Project = (typeof siteConfig.projects)[number];

/** The scene stays pinned while the scroll moves through the product's screens. */
export function Showcase({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <article ref={ref} className="relative bg-secondary" style={{ height: `${screens.length * 90}vh` }}>
      <div className="sticky top-0 flex h-svh flex-col justify-center gap-8 overflow-hidden pt-16 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,9fr)] lg:items-center lg:gap-16 lg:pl-[max(1.5rem,calc((100vw-1080px)/2))]">
        <div className="px-6 lg:px-0">
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <p className="mb-6 text-muted-foreground lg:mb-10">Open-source UI for Apache Kafka</p>
          <ul className="grid">
            {screens.map((s, i) => (
              <Caption key={s.image} index={i} progress={scrollYProgress} />
            ))}
          </ul>
          <ProjectLinks project={project} />
        </div>
        <div className="relative ml-6 aspect-[16/10] overflow-hidden rounded-l-xl shadow-[0_0_0_1px_var(--border),0_30px_80px_#1a2a4a30] lg:ml-0 lg:aspect-auto lg:h-[min(68vh,620px)] lg:rounded-l-2xl">
          {screens.map((s, i) => (
            <Screen key={s.image} index={i} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </article>
  );
}
