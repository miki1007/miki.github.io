export function TopWave() {
  return (
    <div className="animate-wave absolute bottom-[-1px] left-0 w-full leading-none">
      <svg
        className="h-[120px] w-full md:h-[150px]"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,145L90,136.2C180,127,360,109,540,102.3C720,95,900,100,1080,109.2C1260,118,1350,131,1440,140.8L1440,180L1350,180C1260,180,1080,180,900,180C720,180,540,180,360,180C180,180,90,180,0,180Z"
          fill="#ffffff"
        />
      </svg>
    </div>
  );
}

export function BottomWave() {
  return (
    <div className="animate-wave absolute bottom-[-1px] left-0 w-full leading-none [animation-delay:200ms]">
      <svg
        className="h-[120px] w-full md:h-[150px]"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,126L80,134.2C160,142,320,158,480,162.5C640,167,800,160,960,149.5C1120,139,1280,125,1360,118.8L1440,113L1440,180L1360,180C1280,180,1120,180,960,180C800,180,640,180,480,180C320,180,160,180,80,180L0,180Z"
          fill="#080222"
        />
      </svg>
    </div>
  );
}
