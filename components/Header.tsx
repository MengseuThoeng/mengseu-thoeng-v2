"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig } from "@/config/site";

const links = [
  ["About", "/#about"],
  ["Experience", "/#experience"],
  ["Skills", "/#skills"],
  ["Projects", "/#projects"],
  ["Education", "/#education"],
  ["Gallery", "/#pre-graduation"],
  ["Anime", "/#anime"],
  ["Contact", "/#contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center px-6 lg:px-12">
        <Link href="/#home" className="mr-auto text-[17px] font-semibold tracking-tight">
          {siteConfig.author_surname}
        </Link>
        <nav aria-label="Main" className="mr-4 hidden gap-7 text-[15px] text-muted-foreground lg:flex">
          {links.map(([name, href]) => (
            <Link key={href} href={href} className="transition-colors hover:text-foreground">
              {name}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 grid size-10 place-items-center lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-16 flex h-[calc(100svh-4rem)] flex-col overflow-y-auto bg-background px-6 pt-4 lg:hidden"
        >
          {links.map(([name, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="py-2.5 text-3xl font-semibold tracking-tight">
              {name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
