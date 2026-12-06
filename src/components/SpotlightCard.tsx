"use client";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

/** Card with a red glow that follows the pointer (styled by `.spotlight` in globals.css). */
export default function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }

  return (
    <div onPointerMove={handlePointerMove} className={`spotlight ${className}`}>
      {children}
    </div>
  );
}
