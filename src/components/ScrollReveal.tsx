import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, stagger } from "animejs";

interface ScrollRevealProps {
  children: ReactNode;
  animation?: "fadeUp" | "fadeLeft" | "fadeRight" | "scaleIn" | "rotateIn";
  delay?: number;
  duration?: number;
  className?: string;
  staggerChildren?: string;
  staggerDelay?: number;
}

export function ScrollReveal({
  children,
  animation = "fadeUp",
  delay = 0,
  duration = 750,
  className = "",
  staggerChildren,
  staggerDelay = 90,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting && !triggered) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "120px 0px 50px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [triggered]);

  useEffect(() => {
    if (!triggered || !ref.current) return;

    const randTilt = Math.round((Math.random() - 0.5) * 12);
    const animProps = {
      fadeUp: { opacity: [0, 1], translateY: [40, 0] },
      fadeLeft: { opacity: [0, 1], translateX: [-40, 0] },
      fadeRight: { opacity: [0, 1], translateX: [40, 0] },
      scaleIn: { opacity: [0, 1], scale: [0.88, 1] },
      rotateIn: { opacity: [0, 1], rotate: [randTilt, 0], scale: [0.94, 1] },
    }[animation];

    if (staggerChildren) {
      const targets = ref.current.querySelectorAll(staggerChildren);
      if (targets.length === 0) return;
      animate(targets, {
        ...animProps,
        delay: stagger(staggerDelay, { start: delay }),
        duration,
        ease: "outCubic",
      });
    } else {
      animate(ref.current, {
        ...animProps,
        delay,
        duration,
        ease: "outCubic",
      });
    }
  }, [triggered, animation, delay, duration, staggerChildren, staggerDelay]);

  return (
    <div ref={ref} className={className} style={!staggerChildren ? { opacity: 0 } : undefined}>
      {children}
    </div>
  );
}
