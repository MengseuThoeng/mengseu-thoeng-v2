import type { ReactNode } from "react";
import { Reveal } from "@/components/motion";

export const container = "mx-auto w-full max-w-[1128px] px-6";
export const headingClass = "text-4xl sm:text-[52px] sm:leading-[1.08] font-semibold tracking-[-0.04em] text-balance";

export function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <Reveal className="mb-9 sm:mb-11">
      <h2 className={headingClass}>{children}</h2>
    </Reveal>
  );
}
