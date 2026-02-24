"use client";

import { useEffect, useState } from "react";

type ParallaxBandsProps = {
  theme?: "dark" | "light";
};

export function ParallaxBands({ theme = "dark" }: ParallaxBandsProps) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`parallax-wrap ${theme === "light" ? "parallax-light" : "parallax-dark"}`}>
      <div className="parallax-band parallax-band-a" style={{ transform: `translate3d(0, ${offset * 0.08}px, 0)` }} />
      <div className="parallax-band parallax-band-b" style={{ transform: `translate3d(0, ${offset * -0.05}px, 0)` }} />
      <div className="parallax-band parallax-band-c" style={{ transform: `translate3d(0, ${offset * 0.12}px, 0)` }} />
    </div>
  );
}
