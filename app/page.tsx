import { HeroIllustration } from "@/components/hero-illustration";
import { HeroParticles } from "@/components/hero-particles";
import { InteractiveLayer } from "@/components/interactive-layer";
import { LineReveal } from "@/components/line-reveal";
import { ParallaxBands } from "@/components/parallax-bands";
import { BottomWave, TopWave } from "@/components/waves";
import { WorkCard } from "@/components/work-card";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <InteractiveLayer>
      <main>
        <section className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_82%_18%,rgba(109,133,255,0.2),transparent_30%),radial-gradient(circle_at_12%_28%,rgba(138,95,255,0.16),transparent_36%),linear-gradient(122deg,var(--hero-start),var(--hero-mid)_52%,var(--hero-end))] px-5 pb-24 pt-14 text-white sm:px-6 md:px-10 md:pt-20 lg:px-16">
          <div className="hero-mesh pointer-events-none absolute inset-0 opacity-50" />
          <ParallaxBands theme="dark" />
          <HeroParticles />
          <div className="neon-orb neon-orb-one" />
          <div className="neon-orb neon-orb-two" />
          <div className="relative z-10 mx-auto grid min-h-[82vh] w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <div className="animate-fade-up">
              <h1 className="gradient-title text-[clamp(3.25rem,11.5vw,8.7rem)] font-light leading-[0.92] tracking-[-0.03em]">
                Welcome.
              </h1>
              <LineReveal
                className="mt-7 max-w-[620px] text-[1.05rem] leading-relaxed sm:text-[1.15rem]"
                lineClassName="text-white/90"
                lines={[
                  "My name is Mikias Bayle, and I'm a front-end engineer",
                  "who builds polished, high-performance interfaces for real products.",
                  "I focus on clean UI architecture, smooth interactions, and maintainable component systems that scale with teams."
                ]}
              />
            </div>
            <div className="animate-fade-up [animation-delay:180ms]">
              <HeroIllustration />
            </div>
          </div>
          <TopWave />
        </section>

        <section className="relative bg-[linear-gradient(180deg,#ffffff_0%,#f8f9ff_100%)] px-5 pb-44 pt-14 sm:px-6 md:px-10 md:pt-20 lg:px-16">
          <ParallaxBands theme="light" />
          <div className="section-glow" />
          <div className="relative z-10 mx-auto w-full max-w-7xl">
            <h2 className="animate-fade-up mb-10 text-3xl font-medium tracking-tight text-[#180d35] md:text-4xl">Work</h2>
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project, index) => (
                <WorkCard key={project.title} project={project} index={index} />
              ))}
            </div>
          </div>
          <BottomWave />
        </section>

        <footer className="relative overflow-hidden bg-[linear-gradient(125deg,#080222,#130733_58%,#040114)] px-6 pb-12 pt-24 text-white/90 md:px-10 lg:px-16">
          <div className="footer-lines" />
          <div className="relative z-10 mx-auto w-full max-w-7xl">
            <p className="text-sm">&copy; {new Date().getFullYear()} yourportfolio.dev</p>
          </div>
        </footer>
      </main>
    </InteractiveLayer>
  );
}
