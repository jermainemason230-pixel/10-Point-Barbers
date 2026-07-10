"use client";

import AntlerIcon from "@/components/ui/AntlerIcon";
import { revealClasses, useInView } from "@/hooks/useInView";

interface Barber {
  name: string;
  title: string;
  bio: string;
}

// TODO: replace [BARBER_NAME_*] and [SHORT_BIO_PLACEHOLDER] with real crew details
const BARBERS: Barber[] = [
  {
    name: "[BARBER_NAME_1]",
    title: "Owner & Master Barber",
    bio: "[SHORT_BIO_PLACEHOLDER]",
  },
  {
    name: "[BARBER_NAME_2]",
    title: "Barber",
    bio: "[SHORT_BIO_PLACEHOLDER]",
  },
  {
    name: "[BARBER_NAME_3]",
    title: "Barber",
    bio: "[SHORT_BIO_PLACEHOLDER]",
  },
];

export default function Barbers() {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section id="barbers" ref={ref} className="bg-charcoal py-20 sm:py-24">
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 ${revealClasses(inView)}`}>
        <div className="text-center">
          <h2 className="font-display text-4xl uppercase tracking-widest text-rust sm:text-5xl">
            The Crew
          </h2>
          <p className="mt-3 font-serif text-xl italic text-cream/60">
            Skilled hands. Good conversation.
          </p>
        </div>

        <div className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 md:justify-center md:overflow-x-visible md:pb-0">
          {BARBERS.map((barber) => (
            <article
              key={barber.name}
              className="w-72 flex-none snap-center border border-sand/20 bg-espresso md:w-80"
            >
              {/* Trophy-ribbon accent */}
              <div className="h-[3px] w-full bg-olive" />

              <div className="flex flex-col items-center px-6 py-8 text-center">
                {/*
                  Placeholder headshot — swap for a real photo with next/image:
                  <Image src="/barber-1.jpg" alt={barber.name} width={112} height={112}
                         placeholder="blur" className="h-28 w-28 rounded-full object-cover" />
                */}
                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-charcoal">
                  <AntlerIcon size={40} aria-hidden="true" className="text-sand/70" />
                </div>

                <h3 className="mt-6 font-display text-xl uppercase tracking-wide text-cream">
                  {barber.name}
                </h3>
                <p className="mt-1 font-mono text-sm text-sand">{barber.title}</p>
                <p className="mt-4 font-serif text-cream/70">{barber.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
