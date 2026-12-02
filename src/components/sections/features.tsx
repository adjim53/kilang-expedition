import type { ComponentType } from "react";
import {
  Baby,
  Crown,
  Drum,
  Footprints,
  Landmark,
  Mic,
  Mountain,
  Music,
  Stethoscope,
  PawPrint,
} from "lucide-react";
import { BASE_ACTIVITIES_NOTE, FEATURES, type FeatureId } from "@/data/event";
import { Reveal } from "@/components/reveal";
import { Topo } from "@/components/topo";

const ICONS: Record<FeatureId, ComponentType<{ className?: string }>> = {
  lectures: Mic,
  medical: Stethoscope,
  "base-hike": Footprints,
  mountaineering: Mountain,
  "royal-visit": Landmark,
  hero: Crown,
  dances: Drum,
  music: Music,
  rides: PawPrint,
  children: Baby,
};

export function Features() {
  return (
    <section id="features" className="section relative overflow-hidden bg-forest-900 text-white">
      <Topo className="text-white/[0.05]" />
      <div className="container relative">
        <Reveal>
          <p className="eyebrow text-amber-400">Event features</p>
          <h2 className="section-title mt-3 max-w-2xl">More than a climb.</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-forest-100">{BASE_ACTIVITIES_NOTE}</p>
        </Reveal>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => {
            const Icon = ICONS[feature.id];
            return (
              <li key={feature.id}>
                <Reveal delay={i * 0.03}>
                  <div className="flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-amber-400/15 text-amber-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-base font-semibold leading-snug">{feature.title}</span>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
