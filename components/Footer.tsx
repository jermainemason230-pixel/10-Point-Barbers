import AntlerIcon from "@/components/ui/AntlerIcon";
import BarberStripe from "@/components/ui/BarberStripe";

// TODO: replace with the shop's real phone number
const PHONE_NUMBER = "[PHONE_NUMBER]";

export default function Footer() {
  return (
    <footer className="bg-espresso">
      <BarberStripe />

      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-16 text-center sm:px-6">
        <AntlerIcon size={48} aria-hidden="true" className="text-sand" />

        <p className="mt-6 font-display text-2xl uppercase tracking-widest text-cream">
          10 Point Barbers
        </p>

        <p className="mt-2 font-serif italic text-cream/50">
          Hillsboro, Oregon — Walk-ins Welcome
        </p>

        <a
          href={`tel:${PHONE_NUMBER}`}
          className="mt-4 font-mono text-rust transition-colors duration-200 hover:text-rust/80"
        >
          {PHONE_NUMBER}
        </a>

        <nav aria-label="Footer" className="mt-8">
          <ul className="flex items-center gap-3 font-mono text-sm text-cream/40">
            <li>
              <a href="#services" className="transition-colors duration-200 hover:text-cream/70">
                Services
              </a>
            </li>
            <li aria-hidden="true">·</li>
            <li>
              <a href="#barbers" className="transition-colors duration-200 hover:text-cream/70">
                Our Barbers
              </a>
            </li>
            <li aria-hidden="true">·</li>
            <li>
              <a href="#contact" className="transition-colors duration-200 hover:text-cream/70">
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <p className="mt-8 text-xs text-cream/30">
          {/* TODO: replace [YEAR] with the current year */}
          © [YEAR] 10 Point Barbers. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
