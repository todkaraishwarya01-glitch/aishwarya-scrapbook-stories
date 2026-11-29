import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
}

/** React Bits-inspired word-by-word blur-to-sharp reveal powered by anime.js */
export function BlurText({ text, className = "", delay = 0 }: BlurTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const words = el.querySelectorAll(".blur-word");
    if (words.length === 0) return;

    animate(words, {
      opacity: [0, 1],
      translateY: [14, 0],
      filter: ["blur(8px)", "blur(0px)"],
      delay: stagger(70, { start: delay }),
      duration: 650,
      ease: "outCubic",
    });
  }, [delay]);

  return (
    <span ref={containerRef} className={className}>
      {text.split(" ").map((word, idx, arr) => (
        <span
          key={`${word}-${idx}`}
          className="blur-word inline-block"
          style={{ opacity: 0 }}
        >
          {word}
          {idx < arr.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}
