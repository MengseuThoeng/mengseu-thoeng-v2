import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { container, headingClass } from "@/components/SectionHeading";
import { ThemeToggle } from "@/components/theme-toggle";
import { hasDatabase, readStats, type Row } from "@/lib/stats";
import { hasPassword, isSignedIn } from "@/lib/stats-auth";
import { closeStats } from "./actions";
import { PasswordForm } from "./PasswordForm";
import { VisitorsChart } from "./VisitorsChart";

export const metadata: Metadata = { title: "Visitor stats", robots: { index: false, follow: false } };

const ranges = [7, 30, 90];
const countryNames = new Intl.DisplayNames("en", { type: "region" });
const h2 = "text-[22px] font-semibold tracking-tight";

function Frame({ children, signedIn = false }: { children: ReactNode; signedIn?: boolean }) {
  return (
    <>
      <header className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 px-6 lg:px-12">
        <Link href="/" className="mr-auto text-[17px] font-semibold tracking-tight">
          {siteConfig.author_surname}
        </Link>
        {signedIn && (
          <form action={closeStats}>
            <button type="submit" className="text-[15px] text-muted-foreground transition-colors hover:text-foreground">
              Sign out
            </button>
          </form>
        )}
        <ThemeToggle />
      </header>
      <main className={`${container} pb-20 pt-12`}>
        <h1 className={headingClass}>Visitor stats</h1>
        {children}
      </main>
    </>
  );
}

function Bars({ title, rows, empty }: { title: string; rows: Row[]; empty: string }) {
  return (
    <section>
      <h2 className={h2}>{title}</h2>
      {rows.length === 0 && <p className="mt-4 text-muted-foreground">{empty}</p>}
      <ul className="mt-5 space-y-4">
        {rows.map((row) => (
          <li key={row.name}>
            <p className="flex justify-between gap-4">
              {row.name}
              <b className="font-semibold tabular-nums">{row.count.toLocaleString("en-US")}</b>
            </p>
            <div className="mt-1 h-2 rounded-r bg-chart-1" style={{ width: `${(row.count / rows[0].count) * 100}%` }} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function StatsPage({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  const { days } = await searchParams;
  if (!hasDatabase || !hasPassword) {
    return (
      <Frame>
        <p className="mt-4 text-lg text-muted-foreground">This page isn’t set up yet. The README explains how.</p>
      </Frame>
    );
  }
  if (!(await isSignedIn())) {
    return (
      <Frame>
        <PasswordForm />
      </Frame>
    );
  }

  const length = ranges.find((r) => String(r) === days) ?? 30;
  const stats = await readStats(length).catch((error) => {
    console.error("Could not read the stats", error);
    return null;
  });
  if (!stats) {
    return (
      <Frame signedIn>
        <p className="mt-4 text-lg text-muted-foreground">The database didn’t answer. Reload the page to try again.</p>
      </Frame>
    );
  }

  const numbers = [
    ["Visitors", stats.visits],
    ["Project clicks", stats.clicks.reduce((sum, row) => sum + row.count, 0)],
    ["Contact messages", stats.messages],
  ] as const;
  const countries = stats.countries.map((row) => ({ ...row, name: row.name === "Unknown" ? "Unknown" : (countryNames.of(row.name) ?? row.name) }));
  return (
    <Frame signedIn>
      <p className="mt-3 text-lg text-muted-foreground">Each person counts once a day. Your own visits don’t count while you’re signed in.</p>
      <nav aria-label="Time range" className="-ml-4 mt-7 flex gap-1">
        {ranges.map((r) => (
          <Link
            key={r}
            href={`/stats?days=${r}`}
            aria-current={r === length ? "page" : undefined}
            className="rounded-full px-4 py-2 font-medium transition-colors hover:bg-secondary aria-[current]:bg-primary aria-[current]:text-primary-foreground"
          >
            {r} days
          </Link>
        ))}
      </nav>
      <dl className="mt-10 flex flex-wrap gap-x-20 gap-y-6">
        {numbers.map(([name, value]) => (
          <div key={name} className="flex flex-col-reverse">
            <dt className="text-muted-foreground">{name}</dt>
            <dd className="text-[44px] font-semibold leading-tight tracking-[-0.04em] sm:text-[52px]">{value.toLocaleString("en-US")}</dd>
          </div>
        ))}
      </dl>
      <h2 className={`${h2} mb-5 mt-14`}>Visitors per day</h2>
      <VisitorsChart days={stats.days} />
      <div className="mt-14 grid gap-14 md:grid-cols-[1.25fr_1fr] md:gap-18">
        <Bars title="Most clicked projects" rows={stats.clicks} empty="No clicks in this time." />
        <div className="space-y-12">
          <Bars title="Where they came from" rows={stats.sources} empty="No visitors in this time." />
          <Bars title="Country" rows={countries} empty="No visitors in this time." />
        </div>
      </div>
    </Frame>
  );
}
