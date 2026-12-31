"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

const linkClass =
  "inline-flex items-center gap-1.5 px-3 py-1.5 border-2 border-black dark:border-white text-xs font-semibold transition-colors";

export function ProjectsUnique() {
  return (
    <section id="projects" className="py-24 bg-white dark:bg-black relative overflow-hidden transition-colors font-sans">
      {/* Background Grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f08_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f08_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2 block">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 text-zinc-950 dark:text-white">
            Featured Projects
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Open-source tools, full-stack web applications and front-end work.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.05 }}
              className={`border-2 border-black dark:border-white bg-white dark:bg-zinc-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)] flex flex-col ${
                project.featured ? "md:col-span-2 lg:col-span-3 lg:flex-row" : ""
              }`}
            >
              <div
                className={`relative aspect-[16/10] overflow-hidden border-black dark:border-white border-b-2 ${
                  project.featured ? "lg:w-3/5 lg:shrink-0 lg:border-b-0 lg:border-r-2" : ""
                }`}
              >
                <Image
                  src={project.image}
                  alt={`Screenshot of ${project.title}`}
                  fill
                  sizes={
                    project.featured
                      ? "(min-width: 1024px) 660px, 100vw"
                      : "(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
                  }
                  className="object-cover object-top"
                />
              </div>

              <div className={`p-6 flex flex-col flex-1 ${project.featured ? "lg:justify-center" : ""}`}>
                <h3 className={`font-bold text-zinc-950 dark:text-white mb-2 ${project.featured ? "text-2xl" : "text-lg"}`}>
                  {project.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[11px] font-mono bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className={`flex flex-wrap gap-2 ${project.featured ? "" : "mt-auto"}`}>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live site`}
                      className={`${linkClass} bg-emerald-400 text-black hover:bg-emerald-300`}
                    >
                      Live site <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} source code on GitHub`}
                    className={`${linkClass} text-zinc-900 dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800`}
                  >
                    <Github className="w-3.5 h-3.5" /> Code
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
