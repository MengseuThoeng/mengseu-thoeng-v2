const linkClass = "border-b-[1.5px] border-input py-1 transition-colors hover:border-foreground";

export function ProjectLinks({ title, demo, github }: { title: string; demo: string; github: string }) {
  if (!demo && !github) return null;
  const demoLabel = demo.startsWith("https://t.me/") ? "Open in Telegram" : "Live site";
  return (
    <p className="mt-3 flex gap-5 font-medium">
      {demo && (
        <a href={demo} target="_blank" rel="noopener noreferrer" className={linkClass} aria-label={`${demoLabel}: ${title}`}>
          {demoLabel}
        </a>
      )}
      {github && (
        <a href={github} target="_blank" rel="noopener noreferrer" className={linkClass} aria-label={`Code of ${title} on GitHub`}>
          Code
        </a>
      )}
    </p>
  );
}
