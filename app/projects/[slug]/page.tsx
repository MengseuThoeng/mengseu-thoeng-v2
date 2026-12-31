import { Fragment } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projectDetails } from "@/config/project-details";
import { siteConfig } from "@/config/site";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/motion";
import { ProjectLinks } from "@/components/ProjectLinks";
import { container } from "@/components/SectionHeading";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(projectDetails).map((slug) => ({ slug }));

async function load({ params }: Props) {
  const { slug } = await params;
  const details = projectDetails[slug];
  const project = siteConfig.projects.find((p) => p.title === details.title);
  if (!project) throw new Error(`No project is called ${details.title}`);
  return { slug, details, project };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, project } = await load(props);
  const share = { title: project.title, description: project.description, images: [siteConfig.share_image] };
  return {
    title: project.title,
    description: project.description,
    openGraph: { ...share, type: "article", url: `/projects/${slug}`, siteName: siteConfig.author },
    twitter: { ...share, card: "summary_large_image" },
  };
}

const heading = "text-[32px] font-semibold leading-[1.1] tracking-[-0.04em] sm:text-[40px]";
const shot = "w-full rounded-[20px] shadow-[0_0_0_1px_var(--border)]";

export default async function ProjectPage(props: Props) {
  const { details, project } = await load(props);
  return (
    <>
      <Header />
      <main className={`${container} pb-16 pt-10 sm:pt-14`}>
        <div className="mb-10 grid gap-6 sm:mb-13 md:grid-cols-2 md:items-end md:gap-20">
          <h1 className="text-6xl font-semibold tracking-[-0.05em] sm:text-[76px] sm:leading-[1.02]">{project.title}</h1>
          <div>
            <p className="text-lg leading-relaxed text-muted-foreground">{project.description}</p>
            <ProjectLinks project={project} onOwnPage />
          </div>
        </div>
        <Image src={project.image} alt={`Preview of ${project.title}`} width={1280} height={800} quality={90} preload sizes="(min-width: 1128px) 1080px, 100vw" className={shot} />

        <Reveal className="mt-20 grid gap-5 sm:mt-26 md:grid-cols-[340px_1fr] md:gap-15">
          <h2 className={heading}>The problem</h2>
          <p className="text-lg leading-relaxed sm:text-xl">{details.problem}</p>
        </Reveal>
        <Reveal className="mt-20 grid gap-5 sm:mt-26 md:grid-cols-[340px_1fr] md:gap-15">
          <h2 className={heading}>What I built</h2>
          <div className="space-y-4 text-lg leading-relaxed sm:text-xl">
            {details.built.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-20 sm:mt-26">
          <h2 className={heading}>How it works</h2>
          <div className="mt-9 flex flex-col items-center rounded-3xl bg-secondary p-6 md:flex-row md:px-10 md:py-12">
            {details.diagram.map((column, i) => (
              <Fragment key={i}>
                {i > 0 && (
                  <svg viewBox="0 0 48 12" aria-label="connects to" role="img" className="my-5 w-9 shrink-0 rotate-90 md:mx-3 md:my-0 md:w-12 md:rotate-0">
                    <path d="M0 6h40M39 1l8 5-8 5z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                )}
                <ul className="w-full space-y-3.5 md:flex-1">
                  {column.map((part) => (
                    <li key={part.name} className="rounded-2xl bg-background px-5 py-4.5">
                      <p className="text-lg font-semibold tracking-tight">{part.name}</p>
                      <p className="mt-0.5 text-[15px] leading-normal text-muted-foreground">{part.text}</p>
                    </li>
                  ))}
                </ul>
              </Fragment>
            ))}
          </div>
          <p className="mt-4 text-[15px] text-muted-foreground">Built with {project.technologies.join(", ")}</p>
        </Reveal>

        <div className="mt-20 grid gap-x-7 gap-y-12 sm:mt-26 md:grid-cols-2">
          {details.screens.map((s) => (
            <Reveal key={s.image}>
              <Image src={s.image} alt={`${project.title}: ${s.title}`} width={1280} height={800} quality={90} sizes="(min-width: 768px) 530px, 100vw" className={shot} />
              <h3 className="mt-5 text-[22px] font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-1 text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </div>

        <p className="mt-20 text-lg font-medium">
          <Link href="/#projects" className="border-b-[1.5px] border-input py-1 transition-colors hover:border-foreground">
            See all projects
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
