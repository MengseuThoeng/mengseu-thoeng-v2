"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/motion";
import { container, headingClass } from "@/components/SectionHeading";

const handle = siteConfig.social.tiktok;
const profile = `https://www.tiktok.com/@${handle}`;

/** TikTok's own profile box. Its script fills the blockquote, and only loads when someone scrolls near it. */
export function TikTok() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let script: HTMLScriptElement | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        script = document.createElement("script");
        script.src = "https://www.tiktok.com/embed.js";
        script.async = true;
        document.body.append(script);
      },
      { rootMargin: "600px" },
    );
    if (box.current) observer.observe(box.current);
    return () => {
      observer.disconnect();
      script?.remove();
    };
  }, []);

  return (
    <section id="tiktok" className={`${container} grid scroll-mt-4 items-center gap-10 pt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,620px)] lg:gap-14`}>
      <Reveal>
        <h2 className={headingClass}>I’m on TikTok too</h2>
        <p className="mt-5 text-lg text-muted-foreground sm:text-xl">@{handle}</p>
        <a
          href={profile}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-block rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-85"
        >
          Follow on TikTok
        </a>
      </Reveal>
      <div ref={box} className="grid min-h-[420px] w-full min-w-0 max-w-[780px] place-items-center overflow-hidden rounded-2xl bg-secondary">
        <blockquote
          className="tiktok-embed w-full text-center"
          cite={profile}
          data-unique-id={handle}
          data-embed-type="creator"
          style={{ maxWidth: 780, minWidth: 288, margin: 0 }}
        >
          <section>
            <a href={`${profile}?refer=creator_embed`} target="_blank" rel="noopener noreferrer" className="text-muted-foreground">
              See my videos on TikTok
            </a>
          </section>
        </blockquote>
      </div>
    </section>
  );
}
