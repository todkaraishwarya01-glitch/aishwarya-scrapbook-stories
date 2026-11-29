import { ArrowDownRight, Sparkles } from "lucide-react";
import { ASSETS, HERO_HIGHLIGHTS } from "@/data/portfolio";
import { AnimatedHeroTitle } from "./AnimatedHeroTitle";
import { ScrollReveal } from "./ScrollReveal";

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

          {/* Animated oversized editorial name */}
          <div className="relative mb-8 sm:mb-12">
            <AnimatedHeroTitle />
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Profile photo in Pinterest-inspired bounding crop frame */}
            <div className="lg:col-span-5">
              <ScrollReveal animation="rotateIn" delay={650}>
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
              </ScrollReveal>
            </div>

            {/* Right: Tagline, intro, highlights, CTA */}
            <div className="space-y-6 lg:col-span-7">
              <ScrollReveal animation="fadeLeft" delay={500}>
                <blockquote className="font-display text-2xl font-extrabold leading-tight text-foreground sm:text-4xl">
                  &ldquo;Ideas are easy. Making them happen?{" "}
                  <span className="text-primary underline decoration-2 underline-offset-4">
                    That&apos;s my thing.
                  </span>
                  &rdquo;
                </blockquote>
              </ScrollReveal>

              <ScrollReveal animation="fadeUp" delay={750}>
                <p className="max-w-xl text-base leading-relaxed text-foreground/85 sm:text-lg">
                  Engineering student by academics, organiser by instinct, and an explorer by choice.
                  I enjoy bringing people together, coordinating ideas and making things happen.
                </p>
              </ScrollReveal>

              <ScrollReveal animation="fadeUp" delay={900} staggerChildren=".hero-badge" staggerDelay={80}>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  {HERO_HIGHLIGHTS.map((item) => (
                    <span
                      key={item}
                      className="hero-badge inline-flex items-center gap-1.5 border border-foreground/25 bg-paper px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-foreground"
                      style={{ opacity: 0 }}
                    >
                      <Sparkles className="h-3.5 w-3.5 text-primary" />
                      {item}
                    </span>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal animation="fadeUp" delay={1100}>
                <div className="pt-2">
                  <a
                    href="#about"
                    className="inline-flex items-center gap-2.5 bg-ink px-7 py-4 text-sm font-bold uppercase tracking-widest text-ink-foreground transition-all hover:-translate-y-0.5 hover:bg-primary"
                  >
                    Explore My Journey
                    <ArrowDownRight className="h-4 w-4" />
                  </a>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="mt-10 flex justify-center">
            <a
              href="#about"
              className="flex flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-primary"
            >
              <span className="font-hand text-lg">scroll down</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="animate-bounce"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </a>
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
          <ScrollReveal animation="fadeUp">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
                A LITTLE ABOUT ME<span className="text-primary">.</span>
              </h2>
              <span className="font-hand text-2xl text-primary">the story so far ↗</span>
            </div>
          </ScrollReveal>

          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Story columns */}
            <ScrollReveal animation="fadeUp" delay={150} className="lg:col-span-7">
              <div className="space-y-5 text-base leading-relaxed text-foreground/85 sm:text-lg">
                <p className="text-xl font-semibold text-foreground">
                  Give me a stage and I&apos;m happy. Give me a mic and I&apos;m even happier.
                </p>
                <p>
                  It started at school, where being House Captain meant leading from the front: rallying the team on sports day and running the show at Annual Day and Teachers&apos; Day. Then came the Inter-School Science Exhibition, where I was on the organising team and also stepped up with my own project, which won first place. Planning the event and standing on the winners&apos; stage in the same week was a pretty good feeling.
                </p>
                <p>
                  Judo keeps me grounded. I&apos;ve learned to fall, get back up and go again. Trekking and travelling keep me curious, and when things slow down, I sketch, draw, write and read. More recently, I volunteered at the Bit N Build hackathon, where I was happiest in the thick of it.
                </p>
                <div className="border-l-4 border-primary bg-paper p-5">
                  <p className="font-medium text-foreground">
                    Today I&apos;m a first-year engineering student who says yes first and figures it out along the way. The next challenge? Bring it on.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Overlapping scrapbook polaroid collage */}
            <div className="relative lg:col-span-5">
              <div className="grid grid-cols-2 gap-4">
                <ScrollReveal animation="rotateIn" delay={200}>
                  <figure className="-rotate-2 bg-paper p-2.5 polaroid-shadow transition-transform duration-300 hover:rotate-0">
                    <img
                      src={ASSETS.hackathonEvent}
                      alt="Volunteering at a college hackathon"
                      loading="lazy"
                      width={1280}
                      height={896}
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <figcaption className="font-hand mt-2 text-center text-lg text-foreground">
                      on-ground ops
                    </figcaption>
                  </figure>
                </ScrollReveal>

                <ScrollReveal animation="rotateIn" delay={350}>
                  <figure className="mt-6 rotate-2 bg-paper p-2.5 polaroid-shadow transition-transform duration-300 hover:rotate-0">
                    <img
                      src={ASSETS.trekkingMountains}
                      alt="Sahyadri mountain trekking trail"
                      loading="lazy"
                      width={1280}
                      height={1024}
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <figcaption className="font-hand mt-2 text-center text-lg text-foreground">
                      mountain trails
                    </figcaption>
                  </figure>
                </ScrollReveal>

                <ScrollReveal animation="rotateIn" delay={500} className="col-span-2 mx-auto w-4/5">
                  <figure className="-rotate-1 bg-paper p-2.5 polaroid-shadow transition-transform duration-300 hover:rotate-0">
                    <img
                      src={ASSETS.sketchbookArt}
                      alt="Pencil sketches and notebook"
                      loading="lazy"
                      width={1024}
                      height={1024}
                      className="aspect-[16/9] w-full object-cover"
                    />
                    <figcaption className="font-hand mt-2 text-center text-lg text-foreground">
                      sketchbooks &amp; quiet notes
                    </figcaption>
                  </figure>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
