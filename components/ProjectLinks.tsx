"use client";

import Link from "next/link";
import { projectPage } from "@/config/project-details";
import type { siteConfig } from "@/config/site";
import { track } from "@/lib/track";

export type Project = (typeof siteConfig.projects)[number];

const linkClass = "border-b-[1.5px] border-input py-1 transition-colors hover:border-foreground";

export function ProjectLinks({ project, onOwnPage = false }: { project: Project; onOwnPage?: boolean }) {
  const { title, demo, github } = project;
  const page = onOwnPage ? undefined : projectPage(title);
  if (!demo && !github && !page) return null;
  const demoLabel =
    "demo_label" in project && project.demo_label
      ? project.demo_label
      : demo.startsWith("https://t.me/")
        ? "Open in Telegram"
        : "Live site";
  const onClick = () => track({ type: "click", project: title });
  return (
    <p className="mt-3 flex gap-5 font-medium">
      {page && (
        <Link href={page} onClick={onClick} className={linkClass} aria-label={`How ${title} works`}>
          How it works
        </Link>
      )}
      {demo && (
        <a href={demo} onClick={onClick} target="_blank" rel="noopener noreferrer" className={linkClass} aria-label={`${demoLabel}: ${title}`}>
          {demoLabel}
        </a>
      )}
      {github && (
        <a href={github} onClick={onClick} target="_blank" rel="noopener noreferrer" className={linkClass} aria-label={`Code of ${title} on GitHub`}>
          Code
        </a>
      )}
    </p>
  );
}
