"use client";

import Image from "next/image";
import Link from "next/link";
import PadelBall from "./PadelBall";

const BOOK_COURT_URL = "https://padelrankup.com/clubs/smash-padel-focsani-focsani-romania/ro";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-dark pt-20">
      {/* Background image */}
      <div className="relative">
        <Image
          src="/hero-bg.png"
          alt="Smash Padel – jucători pe teren"
          width={1600}
          height={1000}
          className="h-auto w-full object-contain object-top"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-hero-overlay" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark" />

        {/* Buttons */}
        {/* Entrance is a CSS animation, so the buttons show up even before JavaScript runs */}
        <div className="absolute z-10 inset-x-0 bottom-[28%] mx-auto max-w-5xl px-4 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={BOOK_COURT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex animate-slide-up items-center justify-center rounded-xl bg-primary px-8 py-4 text-lg font-semibold text-white shadow-glow transition-all duration-300 hover:bg-primary-400 hover:shadow-glow-lg hover:scale-[1.02] active:scale-[0.98]"
            >
              Rezervă un teren
            </Link>
            <a
              href="#preturi"
              className="inline-flex animate-slide-up items-center justify-center rounded-xl border border-white/25 bg-white/5 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all duration-300 [animation-delay:150ms] [animation-fill-mode:backwards] hover:border-primary hover:bg-primary/5 hover:shadow-glow-sm active:scale-[0.98]"
            >
              Vezi prețurile
            </a>
          </div>
        </div>

        {/* Scroll indicator: a bouncing ball */}
        <div className="absolute z-10 inset-x-0 bottom-[6%] text-center">
          <a href="#despre" className="inline-flex flex-col items-center gap-2 text-gray-400 hover:text-primary transition-colors">
            <span className="text-xs uppercase tracking-wider">Scroll</span>
            <span className="relative block h-6 w-6" aria-hidden>
              <span className="absolute inset-x-1 bottom-0 h-[3px] rounded-full bg-black/70 animate-ball-shadow" />
              <PadelBall className="absolute left-[5px] top-0 h-3.5 w-3.5 origin-bottom animate-ball-bounce" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
