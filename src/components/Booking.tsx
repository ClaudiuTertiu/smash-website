"use client";

import Reveal from "./Reveal";
import HeadingAccent from "./HeadingAccent";

const TIMETABLE_URL =
  "https://padelrankup.com/iframe/clubs/smash-padel-focsani-focsani-romania/timetable";

export default function Booking() {
  return (
    <section
      id="rezervari"
      className="relative overflow-hidden border-t border-white/10 bg-dark py-16 sm:py-20 lg:py-24"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            <span className="text-primary">Rezervă-ți</span> terenul
          </h2>
          <HeadingAccent className="mx-auto mt-4" />
          <p className="mt-4 text-lg text-gray-400 sm:text-xl">
            Vezi disponibilitatea în timp real și rezervă direct
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-10 sm:mt-12">
          <div className="h-[min(80vh,860px)] min-h-[560px] w-full overflow-hidden rounded-2xl border border-white/10 bg-dark-50 shadow-xl">
            <iframe
              src={TIMETABLE_URL}
              title="Disponibilitate terenuri Smash Padel Focșani"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allow="payment *"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
