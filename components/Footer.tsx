import { siteConfig } from "@/config/site";
import { container } from "@/components/SectionHeading";

const { social } = siteConfig;
const links = [
  ["GitHub", `https://github.com/${social.github}`],
  ["LinkedIn", social.linkedin],
  ["Telegram", social.telegram],
  ["Facebook", social.facebook],
  ["Instagram", social.instagram],
  ["TikTok", `https://www.tiktok.com/@${social.tiktok}`],
];

export function Footer() {
  return (
    <footer className={`${container} flex flex-wrap gap-x-7 gap-y-3 py-9 text-[15px] text-muted-foreground`}>
      <p className="w-full sm:mr-auto sm:w-auto">
        © {new Date().getFullYear()} {siteConfig.author}
      </p>
      {links.map(([name, href]) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-foreground">
          {name}
        </a>
      ))}
    </footer>
  );
}
