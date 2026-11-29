import { ArrowDownRight, Sparkles } from "lucide-react";
import { ASSETS, HERO_HIGHLIGHTS } from "@/data/portfolio";
import peacockPainting from "@/assets/peacock-painting.jpg.asset.json";
import kalsubaiSummit from "@/assets/kalsubai-summit.jpg.asset.json";
import scienceExhibitionAward from "@/assets/science-exhibition-award.jpg.asset.json";

export function HeroAndAbout() {
  return (
    <>
      {/* SECTION 1: HOME */}
      <section id="home" className="paper-grid relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Editorial top strip */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-foreground/20 pb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            <span>Electronics &amp; Computer Science · FR.CRCE</span>
            <span>Portfolio · 2026</span>
          </div>

          {/* Oversized editorial name */}
          <div className="relative mb-8 sm:mb-12">
            <h1 className="font-display text-5xl font-extrabold leading-[0.92] tracking-tight text-foreground sm:text-7xl lg:text-[6.2rem]">
              AISHWARYA
              <span className="block text-primary">TODKAR</span>
            </h1>
            <p className="font-hand mt-2 inline-flex items-center gap-1.5 text-2xl font-semibold text-foreground/80 sm:text-3xl">
              <span aria-hidden="true">↳</span> organiser by instinct, explorer by choice
            </p>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Profile photo in Pinterest-inspired bounding crop frame */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm lg:mx-0">
                <div className="relative border-2 border-primary bg-paper p-2.5 polaroid-shadow">
                  {/* Crop-box corner handles */}
                  <span className="absolute -top-1.5 -left-1.5 h-3 w-3 border-2 border-primary bg-paper" />
                  <span className="absolute -top-1.5 -right-1.5 h-3 w-3 border-2 border-primary bg-paper" />
                  <span className="absolute -bottom-1.5 -left-1.5 h-3 w-3 border-2 border-primary bg-paper" />
                  <span className="absolute -bottom-1.5 -right-1.5 h-3 w-3 border-2 border-primary bg-paper" />

                  <img
                    src={ASSETS.profilePortrait}
                    alt="Aishwarya Todkar"
                    width={1024}
                    height={1280}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                  <div className="mt-2.5 flex items-center justify-between px-1">
                    <span className="font-hand text-xl text-foreground">Hi, I&apos;m Aishwarya!</span>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                      Mumbai, IN
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Tagline, intro, highlights, CTA */}
            <div className="space-y-6 lg:col-span-7">
              <blockquote className="font-display text-2xl font-extrabold leading-tight text-foreground sm:text-4xl">
                &ldquo;Ideas are easy. Making them happen?{" "}
                <span className="text-primary underline decoration-2 underline-offset-4">
                  That&apos;s my thing.
                </span>
                &rdquo;
              </blockquote>

              <p className="max-w-xl text-base leading-relaxed text-foreground/85 sm:text-lg">
                Engineering student by academics, organiser by instinct, and an explorer by choice.
                I enjoy bringing people together, coordinating ideas and making things happen.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {HERO_HIGHLIGHTS.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 border border-foreground/25 bg-paper px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-foreground"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                    {item}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <a
                  href="#about"
                  className="inline-flex items-center gap-2.5 bg-ink px-7 py-4 text-sm font-bold uppercase tracking-widest text-ink-foreground transition-all hover:-translate-y-0.5 hover:bg-primary"
                >
                  Explore My Journey
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Torn-paper black editorial contrast band */}
      <div className="torn-edge-top torn-edge-bottom bg-ink py-10 text-ink-foreground sm:py-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <p className="font-display text-xl font-extrabold uppercase tracking-wider sm:text-2xl">
            BRINGING PEOPLE TOGETHER <span className="text-primary">✦</span> MAKING EVENTS HAPPEN
          </p>
          <span className="font-hand text-2xl text-primary">behind the scenes &amp; on the floor</span>
        </div>
      </div>

      {/* SECTION 2: ABOUT ME */}
      <section id="about" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
              A LITTLE ABOUT ME<span className="text-primary">.</span>
            </h2>
            <span className="font-hand text-2xl text-primary">the story so far ↗</span>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Story columns */}
            <div className="space-y-5 text-base leading-relaxed text-foreground/85 sm:text-lg lg:col-span-7">
              <p className="text-xl font-semibold text-foreground">
                Give me a stage and I&apos;m happy. Give me a mic and I&apos;m even happier.
              </p>
              <p>
                It started at school, where being House Captain meant leading from the front: rallying the team on sports day and running the show at Annual Day and Teachers&apos; Day. Then came the Inter-School Science Exhibition, where I was on the organising team and also stepped up with my own project, which won first place. Planning the event and standing on the winners&apos; stage in the same week was a pretty good feeling.


                Judo keeps me grounded. I&apos;ve learned to fall, get back up and go again. Trekking and travelling keep me curious, and when things slow down, I sketch, draw, write and read. More recently, I volunteered at the Bit N Build hackathon, where I was happiest in the thick of it.
              </p>
              <p>
                
              </p>
              <p>
                
              </p>
              <div className="border-l-4 border-primary bg-paper p-5">
                <p className="font-medium text-foreground">
                  Today I&apos;m a first-year engineering student who says yes first and figures it out along the way. The next challenge? Bring it on.
                </p>
              </div>
            </div>

            {/* Overlapping scrapbook polaroid collage */}
            <div className="relative lg:col-span-5">
              <div className="grid grid-cols-2 gap-4">
                <figure className="-rotate-2 bg-paper p-2.5 polaroid-shadow transition-transform duration-300 hover:rotate-0">
                  <img
                    src={peacockPainting.url}
                    alt="Colourful peacock painting in progress"
                    loading="lazy"
                    width={1094}
                    height={1435}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="font-hand mt-2 text-center text-lg text-foreground">
                    pencil &amp; paint
                  </figcaption>
                </figure>

                <figure className="mt-6 rotate-2 bg-paper p-2.5 polaroid-shadow transition-transform duration-300 hover:rotate-0">
                  <img
                    src={kalsubaiSummit.url}
                    alt="At the Kalsubai summit shrine with a friend"
                    loading="lazy"
                    width={1280}
                    height={591}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="font-hand mt-2 text-center text-lg text-foreground">
                    mountain trails
                  </figcaption>
                </figure>

                <figure className="col-span-2 mx-auto w-4/5 -rotate-1 bg-paper p-2.5 polaroid-shadow transition-transform duration-300 hover:rotate-0">
                  <img
                    src={scienceExhibitionAward.url}
                    alt="Receiving the first-place award at the Inter-School Science Exhibition"
                    loading="lazy"
                    width={1024}
                    height={576}
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <figcaption className="font-hand mt-2 text-center text-lg text-foreground">
                    winners&apos; stage
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}