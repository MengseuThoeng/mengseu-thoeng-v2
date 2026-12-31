"use client";

import { useRef, type ReactNode } from "react";
import { motion, MotionConfig, useScroll, useTransform, type MotionValue } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

/** Rises into place once, the first time it is seen. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: 0.9, delay, ease }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

/** Grows to full size as it scrolls into view. */
export function ScrollScale({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  return (
    <div ref={ref} className={className}>
      <motion.div className="scroll-motion" style={{ scale }}>
        {children}
      </motion.div>
    </div>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span className="scroll-motion" style={{ opacity }}>
      {children}
    </motion.span>
  );
}

/** Text that lights up word by word with the scroll. */
export function ScrollText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.5"] });
  const words = text.split(" ");
  return (
    <span ref={ref} className="block">
      {words.map((word, i) => (
        <span key={i}>
          <Word progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {word}
          </Word>{" "}
        </span>
      ))}
    </span>
  );
}
