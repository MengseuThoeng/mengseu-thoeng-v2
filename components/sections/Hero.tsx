"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, MotionConfig, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/config/site";

// Browsers blur tilted images, so the shot is laid out 1.5 times too large and scaled back down.
// The same number is in .hero-shot in globals.css.
const OVERSIZE = 1.5;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // The product shot leans back at first, then stands up to face you as you scroll.
  const rotateX = useTransform(scrollYProgress, [0, 0.4], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.4], [0.86 / OVERSIZE, 1 / OVERSIZE]);

  return (
    <section id="home" ref={ref} className="overflow-x-clip pt-10 text-center sm:pt-14">
      <MotionConfig reducedMotion="user">
        <div className="px-6">
          <motion.div {...rise(0)} className="mx-auto size-24 overflow-hidden rounded-full bg-[#e4e8ee]">
            <Image src={siteConfig.avatar} alt={`Portrait of ${siteConfig.author}`} width={96} height={96} className="mix-blend-multiply" priority />
          </motion.div>
          <motion.h1 {...rise(0.08)} className="mt-5 text-[clamp(3rem,8vw,5.25rem)] font-semibold leading-none tracking-[-0.05em]">
            {siteConfig.author}
          </motion.h1>
          <motion.p {...rise(0.16)} className="mx-auto mt-5 max-w-[640px] text-balance text-lg leading-snug text-muted-foreground sm:text-[23px]">
            {siteConfig.tagline}
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-7 flex items-center justify-center gap-2 font-medium">
            <a href="#projects" className="rounded-full bg-primary px-6 py-3 text-primary-foreground transition-opacity hover:opacity-85">
              View projects
            </a>
            <a href="#contact" className="rounded-full px-5 py-3 transition-colors hover:bg-secondary">
              Contact me
            </a>
          </motion.div>
        </div>
        <motion.div {...rise(0.36)} className="mx-auto mt-12 max-w-[1080px] px-4 sm:mt-14">
          <div className="aspect-[16/10] [perspective:2100px]">
            <motion.div
              style={{ rotateX, scale }}
              className="hero-shot -ml-[25%] w-[150%] origin-top overflow-hidden rounded-[18px] shadow-[0_0_0_1.5px_var(--border),0_45px_120px_#1a2a4a30] sm:rounded-3xl"
            >
              <Image
                src={siteConfig.showcase[0].image}
                alt="Kafscope, an open-source UI for Apache Kafka, showing the messages of a topic"
                width={2880}
                height={1800}
                quality={90}
                sizes="(min-width: 1080px) 1572px, 150vw"
                priority
              />
            </motion.div>
          </div>
        </motion.div>
      </MotionConfig>
    </section>
  );
}
