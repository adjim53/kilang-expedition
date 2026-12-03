import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import {
  HISTORY,
  HISTORY_1907,
  HISTORY_AUTHOR,
  HISTORY_BACKGROUND,
  HISTORY_CONCLUSION,
  HISTORY_FACTS,
  HISTORY_MODERN,
  HISTORY_NATURE,
} from "@/data/history";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "A brief history of Kilang Mountain",
  description:
    "Historical, cultural and tourism overview of Kilang Mountain (Pan Kilang, Tangale Peak) in Kaltungo, Gombe State.",
};

function Paragraphs({ items }: { items: readonly string[] }) {
  return (
    <>
      {items.map((p) => (
        <p key={p} className="mt-4 text-base leading-relaxed text-forest-900/80 sm:text-lg">
          {p}
        </p>
      ))}
    </>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-2xl font-semibold leading-tight text-forest-900 sm:text-3xl">{children}</h2>;
}

export default function HistoryPage() {
  return (
    <>
      <SiteHeader solid />
      <main className="bg-sand-50 pb-20 pt-28">
        <article className="container max-w-3xl">
          <header>
            <p className="eyebrow text-clay-500">{HISTORY.place}</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-forest-900 sm:text-5xl">{HISTORY.title}</h1>
            <p className="mt-4 text-lg font-semibold text-forest-900/70">{HISTORY.subtitle}</p>
          </header>

          <dl className="mt-10 grid gap-3 sm:grid-cols-3">
            {HISTORY_FACTS.map((fact) => (
              <div key={fact.value} className="rounded-2xl bg-forest-700 p-5 text-white shadow-lift">
                <dd className="font-display text-3xl font-semibold leading-none text-amber-400">{fact.value}</dd>
                <dt className="mt-3 text-sm font-semibold leading-snug text-forest-100">{fact.caption}</dt>
              </div>
            ))}
          </dl>

          <div className="mt-8">
            <Paragraphs items={HISTORY.intro} />
          </div>

          <section id={HISTORY_BACKGROUND.id} className="mt-12 scroll-mt-24">
            <SectionTitle>{HISTORY_BACKGROUND.title}</SectionTitle>
            <Paragraphs items={HISTORY_BACKGROUND.body} />
          </section>

          <section id={HISTORY_NATURE.id} className="mt-12 scroll-mt-24">
            <SectionTitle>{HISTORY_NATURE.title}</SectionTitle>
            <Paragraphs items={HISTORY_NATURE.body} />
          </section>

          <section id={HISTORY_1907.id} className="mt-12 scroll-mt-24">
            <SectionTitle>{HISTORY_1907.title}</SectionTitle>
            <Paragraphs items={HISTORY_1907.body} />
            <ol className="mt-8 space-y-5 border-l-2 border-amber-500 pl-6">
              {HISTORY_1907.timeline.map((entry) => (
                <li key={entry.date} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-amber-500 ring-4 ring-sand-50"
                  />
                  <p className="eyebrow text-clay-500">{entry.date}</p>
                  <p className="mt-1 text-base font-semibold leading-snug text-forest-900">{entry.event}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id={HISTORY_MODERN.id} className="mt-12 scroll-mt-24">
            <SectionTitle>{HISTORY_MODERN.title}</SectionTitle>
            <Paragraphs items={[HISTORY_MODERN.body]} />
            <ol className="mt-6 grid gap-3">
              {HISTORY_MODERN.objectives.map((objective, i) => (
                <li
                  key={objective}
                  className="flex items-center gap-4 rounded-2xl border border-sand-200 bg-white px-5 py-4 shadow-sm"
                >
                  <span
                    aria-hidden="true"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest-700 font-display text-base font-semibold text-amber-400"
                  >
                    {i + 1}
                  </span>
                  <span className="text-base font-semibold leading-snug text-forest-900">{objective}</span>
                </li>
              ))}
            </ol>
          </section>

          <section id={HISTORY_CONCLUSION.id} className="mt-12 scroll-mt-24">
            <SectionTitle>{HISTORY_CONCLUSION.title}</SectionTitle>
            <Paragraphs items={HISTORY_CONCLUSION.body} />
          </section>

          <footer className="mt-12 rounded-2xl border-l-4 border-amber-500 bg-white p-6 shadow-sm">
            <p className="eyebrow text-clay-500">Written by</p>
            <p className="mt-2 font-display text-2xl font-semibold text-forest-900">{HISTORY_AUTHOR.name}</p>
            <p className="mt-1 text-base font-semibold text-forest-900/80">{HISTORY_AUTHOR.role}</p>
            <p className="mt-1 text-sm text-forest-900/70">{HISTORY_AUTHOR.organisation}</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
              {HISTORY_AUTHOR.phones.map((p) => (
                <li key={p}>
                  <a href={`tel:${p}`} className="inline-flex items-center gap-2 text-forest-700 hover:text-forest-900">
                    <Phone className="h-4 w-4 text-amber-500" /> {p}
                  </a>
                </li>
              ))}
            </ul>
          </footer>

          <p className="mt-8">
            <Link href="/#register" className="font-bold text-forest-700 underline underline-offset-4">
              Register to climb →
            </Link>
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
