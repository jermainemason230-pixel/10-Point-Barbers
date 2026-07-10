"use client";

import SouthwestBorder from "@/components/ui/SouthwestBorder";
import { revealClasses, useInView } from "@/hooks/useInView";

interface Service {
  name: string;
  description: string;
  price: string;
}

// TODO: replace every [PRICE] with real prices before launch
const SERVICES: Service[] = [
  {
    name: "Haircut",
    description: "Classic cut, scissor or clipper finish",
    price: "$[PRICE]",
  },
  {
    name: "Fade",
    description: "Low, mid, or high — your call",
    price: "$[PRICE]",
  },
  {
    name: "Beard Trim",
    description: "Shape, line-up, and clean up",
    price: "$[PRICE]",
  },
  {
    name: "Hot Lather Shave",
    description: "Traditional straight razor experience",
    price: "$[PRICE]",
  },
  {
    name: "Haircut + Beard Combo",
    description: "The full treatment",
    price: "$[PRICE]",
  },
  {
    name: "Kid's Cut (12 & under)",
    description: "Quick and clean",
    price: "$[PRICE]",
  },
];

export default function Services() {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section id="services" ref={ref} className="bg-parchment py-20 sm:py-24">
      <div className={`mx-auto max-w-5xl px-4 sm:px-6 ${revealClasses(inView)}`}>
        <div className="text-center">
          <SouthwestBorder className="mx-auto max-w-sm text-sand/40" />
          <h2 className="mt-4 font-display text-4xl uppercase tracking-widest text-rust sm:text-5xl">
            The Menu
          </h2>
          <p className="mt-3 font-serif text-xl italic text-espresso/70">
            Hillsboro&apos;s finest cuts, shaves &amp; fades
          </p>
          <SouthwestBorder className="mx-auto mt-4 max-w-sm text-sand/40" />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <div
              key={service.name}
              className="group border border-sand bg-parchment transition-all duration-200 hover:-translate-y-0.5 hover:border-rust"
            >
              <SouthwestBorder className="h-4 text-sand/40" />
              <div className="flex items-baseline justify-between gap-4 px-6 pb-6 pt-3">
                <div>
                  <h3 className="font-display text-lg uppercase tracking-wide text-espresso">
                    {service.name}
                  </h3>
                  <p className="mt-1 font-serif text-espresso/70">
                    {service.description}
                  </p>
                </div>
                <p className="whitespace-nowrap font-mono text-lg text-rust">
                  {service.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
