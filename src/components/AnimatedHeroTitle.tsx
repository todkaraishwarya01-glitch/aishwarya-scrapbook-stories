import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";
import { BlurText } from "./BlurText";

export function AnimatedHeroTitle() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const scribbleRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (titleRef.current) {
      const spans = titleRef.current.querySelectorAll(".letter");
      animate(spans, {
        opacity: [0, 1],
        translateY: [55, 0],
        rotateZ: () => Math.round((Math.random() - 0.5) * 18),
        delay: stagger(45, { start: 180 }),
        ease: "outElastic(1, .65)",
        duration: 1300,
      });
    }

    if (scribbleRef.current) {
      const len = scribbleRef.current.getTotalLength();
      scribbleRef.current.style.strokeDasharray = `${len}`;
      scribbleRef.current.style.strokeDashoffset = `${len}`;
      animate(scribbleRef.current, {
        strokeDashoffset: [len, 0],
        delay: 1000,
        duration: 900,
        ease: "inOutQuad",
      });
    }

    animate(".hero-float", {
      translateY: () => Math.round((Math.random() - 0.5) * 28),
      translateX: () => Math.round((Math.random() - 0.5) * 18),
      rotate: () => Math.round((Math.random() - 0.5) * 30),
      duration: () => 2600 + Math.round(Math.random() * 1800),
      delay: stagger(220),
      alternate: true,
      loop: true,
      ease: "inOutSine",
    });
  }, []);

  const name = "AISHWARYA";
  const surname = "TODKAR";

  return (
    <div className="relative">
      {/* Floating doodle emojis & hand-drawn SVG accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="hero-float absolute left-[6%] top-[6%] text-4xl opacity-20 sm:text-5xl">
          📝
        </span>
        <span className="hero-float absolute right-[10%] top-[14%] text-4xl opacity-20 sm:text-5xl">
          🎨
        </span>
        <span className="hero-float absolute bottom-[18%] left-[14%] text-4xl opacity-20 sm:text-5xl">
          📚
        </span>
        <span className="hero-float absolute right-[6%] top-[52%] text-4xl opacity-20 sm:text-5xl">
          🥋
        </span>
        <span className="hero-float absolute bottom-[10%] right-[24%] text-4xl opacity-20 sm:text-5xl">
          ⛰️
        </span>

        <svg
          className="hero-float absolute right-[20%] top-[8%] h-20 w-20 opacity-15 sm:h-24 sm:w-24"
          viewBox="0 0 100 100"
        >
          <circle
            cx="50"
            cy="50"
            r="38"
            fill="none"
            stroke="oklch(0.595 0.168 35)"
            strokeWidth="1.5"
            strokeDasharray="6,6"
          />
        </svg>
      </div>

      {/* Animated oversized editorial name */}
      <h1
        ref={titleRef}
        className="font-display relative z-10 text-5xl font-extrabold leading-[0.92] tracking-tight text-foreground sm:text-7xl lg:text-[6.2rem]"
      >
        {name.split("").map((char, i) => (
          <span key={`n-${i}`} className="letter inline-block" style={{ opacity: 0 }}>
            {char}
          </span>
        ))}
        <br />
        <span className="relative inline-block text-primary">
          {surname.split("").map((char, i) => (
            <span key={`s-${i}`} className="letter inline-block" style={{ opacity: 0 }}>
              {char}
            </span>
          ))}
          {/* Hand-drawn scribble underline */}
          <svg
            className="pointer-events-none -mt-1 h-4 w-full overflow-visible"
            viewBox="0 0 300 16"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              ref={scribbleRef}
              d="M2 10 Q 75 2, 150 9 T 298 6"
              fill="none"
              stroke="oklch(0.595 0.168 35)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </h1>

      <p className="font-hand mt-3 inline-flex items-center gap-1.5 text-2xl font-semibold text-foreground/85 sm:text-3xl">
        <span aria-hidden="true">↳</span>{" "}
        <BlurText text="organiser by instinct, explorer by choice" delay={900} />
      </p>
    </div>
  );
}
