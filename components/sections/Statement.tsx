"use client";

import { useEffect, useRef } from "react";
import { statementLines } from "@/lib/content";
import styles from "./Statement.module.css";

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export function Statement() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRefs = useRef<Array<HTMLParagraphElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      lineRefs.current.forEach((line) => {
        if (!line) return;
        line.style.opacity = "1";
        line.style.filter = "none";
      });
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = clamp((vh * 0.92 - rect.top) / (rect.height + vh * 0.55));

      lineRefs.current.forEach((line, index) => {
        if (!line) return;
        const stagger = index * 0.15;
        const local = clamp((progress - stagger) / 0.22);
        line.style.opacity = String(0.13 + local * 0.87);
        line.style.filter = `blur(${((1 - local) * 3.4).toFixed(2)}px)`;
      });
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const onChange = () => update();
    reducedMotion.addEventListener("change", onChange);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reducedMotion.removeEventListener("change", onChange);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className={styles.section} ref={sectionRef} aria-label="Why Hobbes">
      <div className="container">
        <div className={styles.lines}>
          {statementLines.map((line, index) => (
            <p
              key={line}
              ref={(node) => {
                lineRefs.current[index] = node;
              }}
              className={`${styles.line} ${index === statementLines.length - 1 ? styles.finalLine : ""}`}
            >
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
