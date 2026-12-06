"use client";

import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";
import { staggerDelay } from "@/lib/transitions";

interface FacilityCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index?: number;
  className?: string;
}

export default function FacilityCard({
  icon,
  title,
  description,
  index = 0,
  className = "",
}: FacilityCardProps) {
  return (
    <Reveal delay={index * staggerDelay} className={className}>
      <SpotlightCard className="group h-full rounded-2xl border border-white/10 bg-dark-50/80 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-glow-sm">
        <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary transition-colors group-hover:animate-icon-hop group-hover:bg-primary/20 group-hover:shadow-glow-sm">
          {icon}
        </div>
        <h3 className="font-display text-xl font-semibold text-white">{title}</h3>
        <p className="mt-2 text-gray-400">{description}</p>
      </SpotlightCard>
    </Reveal>
  );
}
