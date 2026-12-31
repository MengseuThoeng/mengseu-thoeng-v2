"use client";

import { useRef } from "react";
import { getImageProps } from "next/image";
import { motion, MotionConfig, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/config/site";

const ease = [0.22, 1, 0.36, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay, ease },
});

// The browser picks the version that fits the window's shape, so the framing stays the same on wide
// screens instead of zooming in.
const photo = {
  alt: `${siteConfig.author} in a graduation gown in front of Angkor Wat`,
  fill: true,
  loading: "eager",
  fetchPriority: "high",
} as const;
const { props: tall } = getImageProps({ ...photo, src: siteConfig.hero_image, sizes: "max(100vw, 67vh)" });
const wide = siteConfig.hero_images_wide.map(({ from, image }) => ({
  media: `(min-aspect-ratio: ${from})`,
  ...getImageProps({ ...photo, src: image, sizes: "100vw" }).props,
}));

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // The photo moves closer while the name drifts up into the sky.
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const nameY = useTransform(scrollYProgress, [0, 0.6], [0, -70]);
  const nameOpacity = useTransform(scrollYProgress, [0.1, 0.5], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative h-[calc(100svh-4rem)] min-h-[560px] overflow-hidden">
      <MotionConfig reducedMotion="user">
        <motion.div className="scroll-motion absolute inset-0 origin-[50%_70%]" style={{ scale: photoScale }}>
          <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2, ease }}>
            <picture>
              {wide.map(({ media, srcSet, sizes }) => (
                <source key={media} media={media} srcSet={srcSet} sizes={sizes} />
              ))}
              {/* eslint-disable-next-line jsx-a11y/alt-text -- the alt text is in the shared props */}
              <img {...tall} className="object-cover object-[48%_22%] [@media(min-aspect-ratio:33/20)]:object-center dark:brightness-[.72]" />
            </picture>
          </motion.div>
        </motion.div>
        {/* The sky fades into the page, so the name stays easy to read. */}
        <div className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-background from-25% to-transparent" />
        <motion.div className="scroll-motion relative px-6 pt-6 text-center sm:pt-9" style={{ y: nameY, opacity: nameOpacity }}>
          <motion.h1 {...rise(0.1)} className="text-[clamp(3.5rem,min(9.2vw,calc((100svh-4rem)*0.158)),12rem)] font-semibold leading-none tracking-[-0.05em]">
            {siteConfig.author}
          </motion.h1>
          <motion.p {...rise(0.22)} className="mt-3 text-lg sm:mt-5 sm:text-[23px]">
            {siteConfig.tagline}
          </motion.p>
        </motion.div>
        <motion.div {...rise(0.36)} className="absolute bottom-8 left-6 flex gap-2 font-medium sm:bottom-11 lg:left-12">
          <a href="#projects" className="rounded-full bg-primary px-6 py-3 text-primary-foreground transition-opacity hover:opacity-85">
            View projects
          </a>
          <a href="#contact" className="rounded-full bg-background px-6 py-3 transition-colors hover:bg-secondary">
            Contact me
          </a>
        </motion.div>
      </MotionConfig>
    </section>
  );
}
