import { Trophy } from "lucide-react";
import { ACHIEVEMENTS, ASSETS, BEYOND_INTERESTS } from "@/data/portfolio";

export function AchievementsSection() {
  return (
    <section id="achievements" className="torn-edge-top torn-edge-bottom bg-ink py-20 text-ink-foreground sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Achievements &amp; Highlights
            </p>
            <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight sm:text-6xl">
              A FEW PROUD MOMENTS<span className="text-primary">.</span>
            </h2>
          </div>
          <span className="font-hand text-2xl text-primary">milestones worth framing ★</span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => (
            <div
              key={item.number}
              className={`group flex flex-col justify-between border border-ink-foreground/20 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary ${
                idx === 0 ? "bg-primary text-primary-foreground md:col-span-2 lg:col-span-2" : "bg-ink"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-display text-3xl font-extrabold ${
                    idx === 0 ? "text-primary-foreground/80" : "text-primary"
                  }`}
                >
                  {item.number}
                </span>
                {idx === 0 && <Trophy className="h-6 w-6 text-primary-foreground" />}
              </div>
              <div className="mt-6">
                <h3 className="font-display text-2xl font-extrabold leading-tight">
                  {item.title}
                </h3>
                <p
                  className={`mt-1.5 text-sm ${
                    idx === 0 ? "text-primary-foreground/90" : "text-ink-foreground/75"
                  }`}
                >
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BeyondSection() {
  return (
    <section id="beyond" className="paper-grid border-t border-foreground/15 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Beyond the Checklist
            </p>
            <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
              A LITTLE MORE ABOUT ME<span className="text-primary">.</span>
            </h2>
          </div>
          <span className="font-hand text-2xl text-primary">when I&apos;m not organising events ✎</span>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
            {BEYOND_INTERESTS.map((item, idx) => (
              <div
                key={item.title}
                className={`border border-foreground/20 bg-paper p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-primary ${
                  idx === BEYOND_INTERESTS.length - 1 ? "sm:col-span-2 bg-secondary/70" : ""
                }`}
              >
                <h3 className="font-display text-lg font-extrabold text-foreground">
                  <span className="mr-2 text-primary">✦</span>
                  {item.title}
                </h3>
                <p className="font-hand mt-1 text-xl text-foreground/80">{item.note}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-5 sm:flex-row lg:col-span-5 lg:flex-col">
            <figure className="-rotate-2 bg-paper p-2.5 polaroid-shadow transition-transform duration-300 hover:rotate-0">
              <img
                src={ASSETS.judoDojo}
                alt="Judo dojo tatami mats"
                loading="lazy"
                width={1280}
                height={1024}
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="font-hand mt-2 text-center text-xl text-foreground">
                discipline on the mat
              </figcaption>
            </figure>
            <figure className="rotate-1 bg-paper p-2.5 polaroid-shadow transition-transform duration-300 hover:rotate-0">
              <img
                src={ASSETS.trekkingMountains}
                alt="Mountain ridge at sunrise"
                loading="lazy"
                width={1280}
                height={1024}
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="font-hand mt-2 text-center text-xl text-foreground">
                always ready for the next trail
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}