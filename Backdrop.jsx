import Particles from "@/components/portfolio/Particles";

export default function Backdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute -left-40 top-[-10%] h-[520px] w-[520px] rounded-full bg-primary/10 blur-[120px] animate-glow" />
      <div className="absolute right-[-15%] top-[15%] h-[560px] w-[560px] rounded-full bg-accent/12 blur-[140px] animate-glow" />
      <div className="absolute bottom-[-10%] left-[25%] h-[520px] w-[520px] rounded-full bg-[#1b2a6b]/30 blur-[150px]" />
      <div className="absolute inset-0 opacity-40">
        <Particles />
      </div>
      <div className="absolute inset-0 bg-noise opacity-[0.35]" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background to-transparent" />
    </div>
  );
}