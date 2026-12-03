import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HISTORY, HISTORY_FACTS } from "@/data/history";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

/** Home-page introduction to the mountain's history; the full text lives on /history. */
export function History() {
  return (
    <section id="history" className="section bg-white">
      <div className="container grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
        <Reveal>
          <p className="eyebrow text-clay-500">About Kilang Mountain</p>
          <h2 className="section-title mt-3 text-forest-900">A mountain with a history.</h2>
          <p className="mt-5 text-lg leading-relaxed text-forest-900/75">{HISTORY.summary}</p>
          <div className="mt-8">
            <Button asChild variant="forest">
              <Link href="/history">
                Read the full history <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </Reveal>

        <ul className="grid gap-3">
          {HISTORY_FACTS.map((fact, i) => (
            <li key={fact.value}>
              <Reveal delay={i * 0.05}>
                <div className="flex items-center gap-5 rounded-2xl border border-sand-200 bg-sand-50 px-6 py-5">
                  <p className="w-32 shrink-0 whitespace-nowrap font-display text-2xl font-semibold leading-none text-forest-700 sm:w-48 sm:text-4xl">
                    {fact.value}
                  </p>
                  <p className="text-sm font-semibold leading-snug text-forest-900/80 sm:text-base">{fact.caption}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
