"use client";

import { useEffect, useState } from "react";

type InteractiveLayerProps = {
  children: React.ReactNode;
};

export function InteractiveLayer({ children }: InteractiveLayerProps) {
  const [mouse, setMouse] = useState({ x: 50, y: 18 });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth) * 100;
      const y = (event.clientY / window.innerHeight) * 100;
      setMouse({ x, y });
    };

    const handleScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const value = height > 0 ? (window.scrollY / height) * 100 : 0;
      setProgress(value);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="relative">
      <div
        className="pointer-events-none fixed left-0 top-0 z-[60] h-1 bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-indigo-300 shadow-[0_0_18px_rgba(167,139,250,0.8)] transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />

      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="interactive-cursor-glow"
          style={{
            background: `radial-gradient(420px circle at ${mouse.x}% ${mouse.y}%, rgba(86,166,255,0.17), rgba(193,113,255,0.1) 35%, transparent 70%)`
          }}
        />
        <div className="interactive-aurora" />
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
}
