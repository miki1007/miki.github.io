"use client";

import { useState } from "react";
import { Laptop2 } from "lucide-react";

export function HeroIllustration() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="relative flex h-full min-h-[320px] w-full items-center justify-center rounded-[2rem] border border-white/25 bg-white/10 p-10 text-white/85 shadow-2xl backdrop-blur-sm md:min-h-[460px]">
        <div className="flex flex-col items-center gap-3 text-center">
          <Laptop2 className="h-12 w-12" />
          <p className="max-w-xs text-sm">Add your photo at `/public/IMG_3851.JPG` to replace this fallback.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-float group relative mx-auto w-full max-w-md md:max-w-lg">
      <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-white/20 bg-transparent" />
      <div className="hero-photo-frame relative overflow-hidden rounded-[2rem] border border-white/35 bg-black/15 p-2 shadow-[0_36px_80px_-30px_rgba(0,0,0,0.82)] backdrop-blur-sm transition duration-500 group-hover:-translate-y-1 group-hover:rotate-[0.45deg]">
        <img
          src="/IMG_3851.JPG"
          alt="Developer portrait"
          className="h-full min-h-[360px] w-full rounded-[1.6rem] object-cover object-[center_20%] transition duration-700 group-hover:scale-[1.03] md:min-h-[500px]"
          onError={() => setFailed(true)}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
        <div className="absolute bottom-5 left-5 rounded-xl border border-white/25 bg-black/35 px-4 py-2 text-xs tracking-[0.08em] text-white/90 backdrop-blur-md">
          FRONT-END ENGINEER
        </div>
        <div className="absolute right-5 top-5 rounded-xl border border-white/25 bg-white/12 px-3 py-1.5 text-[11px] font-medium text-white/90 backdrop-blur-md">
          AVAILABLE FOR PROJECTS
        </div>
      </div>
    </div>
  );
}
