"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";

type LineRevealProps = {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delayStepMs?: number;
};

export function LineReveal({
  lines,
  className = "",
  lineClassName = "",
  delayStepMs = 130
}: LineRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.24 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`line-reveal ${visible ? "is-visible" : ""} ${className}`}>
      {lines.map((line, index) => (
        <span key={line} className="line-reveal-row">
          <span
            className={`line-reveal-text ${lineClassName}`}
            style={{ "--delay": `${index * delayStepMs}ms`, "--line": index } as CSSProperties}
          >
            {line}
          </span>
        </span>
      ))}
    </div>
  );
}
