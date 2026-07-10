import AntlerIcon from "@/components/ui/AntlerIcon";
import BarberStripe from "@/components/ui/BarberStripe";
import SouthwestBorder from "@/components/ui/SouthwestBorder";

// TODO: replace with the shop's real phone number
const PHONE_NUMBER = "[PHONE_NUMBER]";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen flex-col bg-espresso">
      {/* Embossed Southwestern texture */}
      <div className="pointer-events-none absolute inset-0 text-cream opacity-[0.06]">
        <SouthwestBorder variant="tile" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 items-center px-4 pb-16 pt-28 sm:px-6">
        <div className="grid w-full items-center gap-8 lg:grid-cols-5">
          {/* Content column */}
          <div className="lg:col-span-3">
            <p className="animate-hero-rise font-mono text-sm uppercase tracking-[0.25em] text-rust">
              {/* TODO: replace [YEAR] with the year the shop was established */}
              Est. [YEAR] — Hillsboro, Oregon
            </p>

            <h1 className="mt-6 font-display text-4xl uppercase leading-tight tracking-wide text-cream sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="block animate-hero-rise [animation-delay:150ms]">
                The Hunt for
              </span>
              <span className="block animate-hero-rise [animation-delay:300ms]">
                The Perfect Cut.
              </span>
            </h1>

            <p className="mt-6 animate-hero-rise font-serif text-xl italic text-cream/70 [animation-delay:450ms]">
              Classic barbershop craft. Walk-ins always welcome.
            </p>

            <div className="mt-10 flex animate-hero-rise flex-col gap-4 [animation-delay:600ms] sm:flex-row">
              <a
                href="#services"
                className="border-2 border-cream px-8 py-3 text-center font-display uppercase tracking-widest text-cream transition-colors duration-200 hover:bg-cream hover:text-espresso"
              >
                View Services
              </a>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="bg-rust px-8 py-3 text-center font-display uppercase tracking-widest text-cream transition-colors duration-200 hover:bg-rust/85"
              >
                Call to Book
              </a>
            </div>

            <p className="mt-6 animate-hero-rise font-mono text-lg text-sand [animation-delay:750ms]">
              {PHONE_NUMBER}
            </p>

            <p className="mt-2 animate-hero-rise font-serif italic text-cream/60 [animation-delay:750ms]">
              No app. No hassle. Just call or walk in.
            </p>
          </div>

          {/* Decorative antler watermark — desktop only */}
          <div className="hidden justify-center lg:col-span-2 lg:flex">
            <AntlerIcon
              size={320}
              aria-hidden="true"
              className="max-w-full text-cream opacity-10"
            />
          </div>
        </div>
      </div>

      <BarberStripe className="relative" />
    </section>
  );
}
