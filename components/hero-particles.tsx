const particles = [
  { x: 8, y: 16, size: 2, delay: 0, duration: 7 },
  { x: 14, y: 42, size: 3, delay: 0.8, duration: 9 },
  { x: 22, y: 24, size: 2, delay: 1.2, duration: 8 },
  { x: 29, y: 66, size: 4, delay: 0.2, duration: 10 },
  { x: 37, y: 19, size: 3, delay: 1.5, duration: 8 },
  { x: 44, y: 58, size: 2, delay: 0.4, duration: 7 },
  { x: 53, y: 32, size: 2, delay: 1.8, duration: 9 },
  { x: 61, y: 12, size: 3, delay: 0.9, duration: 8 },
  { x: 69, y: 49, size: 4, delay: 0.6, duration: 11 },
  { x: 76, y: 27, size: 2, delay: 1.1, duration: 9 },
  { x: 83, y: 64, size: 3, delay: 0.3, duration: 8 },
  { x: 91, y: 38, size: 2, delay: 1.9, duration: 10 },
  { x: 95, y: 18, size: 3, delay: 0.7, duration: 7 }
];

export function HeroParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle, index) => (
        <span
          key={`${particle.x}-${particle.y}-${index}`}
          className="hero-particle"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size * 4}px`,
            height: `${particle.size * 4}px`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`
          }}
        />
      ))}
    </div>
  );
}
