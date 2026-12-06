"use client";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import HeadingAccent from "./HeadingAccent";

const TIMETABLE_URL =
  "https://padelrankup.com/iframe/clubs/smash-padel-focsani-focsani-romania/timetable";
const BOOK_COURT_URL =
  "https://padelrankup.com/clubs/smash-padel-focsani-focsani-romania/ro";

/** RankUp only serves the embed when the parent page is one of these hosts. */
const EMBED_HOSTS = new Set(["smashpadel.ro", "www.smashpadel.ro"]);

export default function Booking() {
  const [canEmbed, setCanEmbed] = useState<boolean | null>(null);

  useEffect(() => {
    setCanEmbed(EMBED_HOSTS.has(window.location.hostname));
  }, []);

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
          {canEmbed === false ? (
            <div className="flex min-h-[320px] flex-col items-center justify-center gap-6 rounded-2xl border border-white/10 bg-dark-50 px-6 py-16 text-center shadow-xl">
              <p className="max-w-lg text-gray-300">
                Orarul RankUp se poate încărca doar pe{" "}
                <span className="text-white">smashpadel.ro</span>. Pe local
                domeniul nu este autorizat de RankUp.
              </p>
              <a
                href={BOOK_COURT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-primary px-8 py-4 text-lg font-semibold text-white shadow-glow transition-all hover:bg-primary-400 hover:shadow-glow-lg"
              >
                Deschide rezervarea pe RankUp
              </a>
            </div>
          ) : (
            <div className="h-[min(80vh,860px)] min-h-[560px] w-full overflow-hidden rounded-2xl border border-white/10 bg-dark-50 shadow-xl">
              {/* Keep the iframe in the DOM while hostname is still unknown, so production never flashes the fallback */}
              <iframe
                src={TIMETABLE_URL}
                title="Disponibilitate terenuri Smash Padel Focșani"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="payment *"
              />
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
