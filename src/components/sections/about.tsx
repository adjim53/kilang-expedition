import { GOAL, OBJECTIVES } from "@/data/event";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section id="about" className="section bg-sand-100">
      <div className="container">
        <Reveal>
          <p className="eyebrow text-clay-500">Why we climb</p>
          <h2 className="section-title mt-3 max-w-2xl text-forest-900">Core objectives</h2>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <Reveal>
            <div className="h-full rounded-2xl bg-forest-700 p-7 text-white shadow-lift sm:p-10">
              <p className="eyebrow text-amber-400">Our overall goal</p>
              <p className="mt-4 font-display text-2xl font-medium leading-snug sm:text-[1.75rem]">{GOAL}</p>
            </div>
          </Reveal>

          <ol className="grid content-start gap-3">
            {OBJECTIVES.map((objective, i) => (
              <li key={objective}>
                <Reveal delay={i * 0.04}>
                  <div className="flex items-center gap-4 rounded-2xl border border-sand-200 bg-white px-5 py-4 shadow-sm">
                    <span
                      aria-hidden="true"
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-forest-700 font-display text-lg font-semibold text-amber-400"
                    >
                      {i + 1}
                    </span>
                    <span className="text-base font-semibold leading-snug text-forest-900 sm:text-lg">{objective}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
