"use client";

import type { CSSProperties, MouseEvent } from "react";
import { useRef } from "react";
import { Globe, Github, Package } from "lucide-react";
import type { Project } from "@/data/projects";

type WorkCardProps = {
  project: Project;
  index: number;
};

const linkClass =
  "rounded-full p-2 text-[#170b35] transition hover:bg-[#170b35] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#170b35] focus-visible:ring-offset-2";

export function WorkCard({ project, index }: WorkCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);

  const onMouseMove = (event: MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;
    const rotateY = ((x / rect.width) - 0.5) * 14;
    const rotateX = (0.5 - y / rect.height) * 14;

    card.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`);
    card.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`);
    card.style.setProperty("--mx", `${px.toFixed(2)}%`);
    card.style.setProperty("--my", `${py.toFixed(2)}%`);
  };

  const onMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--mx", "50%");
    card.style.setProperty("--my", "50%");
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="tilt-card card-enter group overflow-hidden rounded-3xl border border-[#e5e8f8] bg-[#fbfcff] shadow-card transition duration-500 hover:shadow-cardHover"
      style={{ "--delay": `${index * 120}ms`, "--rx": "0deg", "--ry": "0deg", "--mx": "50%", "--my": "50%" } as CSSProperties}
    >
      <div className="card-depth relative h-44 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/35 to-[#fbfcff]" />
      </div>
      <div className="card-depth flex min-h-[260px] flex-col px-7 pb-7 pt-5">
        <h3 className="text-[2rem] font-medium leading-tight text-[#190f3b]">{project.title}</h3>
        <p className="mt-4 text-[1.12rem] leading-relaxed text-[#2f2850]">{project.description}</p>
        <div className="mt-auto flex items-center gap-1 pt-6">
          <a href={project.links.live} aria-label={`${project.title} live link`} className={linkClass} target="_blank" rel="noreferrer">
            <Globe className="h-5 w-5" />
          </a>
          <a href={project.links.github} aria-label={`${project.title} GitHub link`} className={linkClass} target="_blank" rel="noreferrer">
            <Github className="h-5 w-5" />
          </a>
          <a href={project.links.npm} aria-label={`${project.title} npm link`} className={linkClass} target="_blank" rel="noreferrer">
            <Package className="h-5 w-5" />
          </a>
        </div>
      </div>
    </article>
  );
}
