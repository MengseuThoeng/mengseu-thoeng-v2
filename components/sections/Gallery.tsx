"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ScrollScale } from "@/components/motion";
import { container, SectionHeading } from "@/components/SectionHeading";

const photos = siteConfig.preGraduationPhotos;
const control = "grid size-11 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30";

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const step = (by: number) => setIndex((i) => (i + by + photos.length) % photos.length);

  return (
    <section id="pre-graduation" className={`${container} scroll-mt-4 pt-32`}>
      <SectionHeading>Pre-graduation</SectionHeading>
      <ScrollScale>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {photos.map((photo, i) => (
            <button
              key={photo.id}
              type="button"
              aria-label={`Open ${photo.alt}`}
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
              className="group cursor-zoom-in overflow-hidden rounded-[20px] bg-[#dfe6ee]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={600}
                height={880}
                sizes="(min-width: 1024px) 260px, 50vw"
                className="aspect-[15/22] w-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </button>
          ))}
        </div>
      </ScrollScale>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/90 backdrop:bg-transparent"
      >
        <div className="relative h-full w-full">
          <Image src={photos[index].src} alt={photos[index].alt} fill sizes="100vw" className="object-contain p-4 sm:p-14" />
          <button type="button" onClick={() => dialog.current?.close()} className={`${control} absolute right-4 top-4`} aria-label="Close photo">
            <X className="size-5" />
          </button>
          <button type="button" onClick={() => step(-1)} className={`${control} absolute left-4 top-1/2 -translate-y-1/2`} aria-label="Previous photo">
            <ChevronLeft className="size-5" />
          </button>
          <button type="button" onClick={() => step(1)} className={`${control} absolute right-4 top-1/2 -translate-y-1/2`} aria-label="Next photo">
            <ChevronRight className="size-5" />
          </button>
        </div>
      </dialog>
    </section>
  );
}
