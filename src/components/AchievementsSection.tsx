import { Trophy } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="torn-edge-top torn-edge-bottom bg-ink py-20 text-ink-foreground sm:py-28"
    >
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
                <h3 className="font-display text-2xl font-extrabold leading-tight">{item.title}</h3>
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
