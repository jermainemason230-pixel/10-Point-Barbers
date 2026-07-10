"use client";

import { Facebook, Instagram } from "lucide-react";
import SouthwestBorder from "@/components/ui/SouthwestBorder";
import { revealClasses, useInView } from "@/hooks/useInView";

// TODO: replace with the shop's real phone number
const PHONE_NUMBER = "[PHONE_NUMBER]";

// TODO: replace [HOURS] with real hours before launch
const HOURS: { day: string; hours: string }[] = [
  { day: "Monday", hours: "[HOURS]" },
  { day: "Tuesday – Friday", hours: "[HOURS]" },
  { day: "Saturday", hours: "[HOURS]" },
  { day: "Sunday", hours: "Closed" },
];

export default function Contact() {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section id="contact" ref={ref} className="bg-cream py-20 sm:py-24">
      <div className={`mx-auto max-w-5xl px-4 sm:px-6 ${revealClasses(inView)}`}>
        <h2 className="text-center font-display text-4xl uppercase tracking-widest text-espresso sm:text-5xl">
          Find Us
        </h2>

        <div className="mt-12 grid gap-12 md:grid-cols-2">
          {/* Contact info */}
          <div>
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="font-display text-2xl tracking-wide text-rust transition-colors duration-200 hover:text-rust/80"
            >
              {PHONE_NUMBER}
            </a>
            <p className="mt-1 font-mono text-sm uppercase tracking-widest text-espresso/60">
              Click to Call
            </p>

            <address className="mt-8 font-serif text-xl not-italic leading-relaxed text-espresso">
              {/* TODO: replace [STREET_ADDRESS] and [ZIP_CODE] with the real address */}
              [STREET_ADDRESS]
              <br />
              Hillsboro, OR [ZIP_CODE]
            </address>

            <p className="mt-6 font-serif italic text-espresso/60">
              No app. No hassle. Just call or walk in.
            </p>

            <div className="mt-8 flex gap-4">
              {/* TODO: replace # with the shop's real Instagram URL */}
              <a
                href="#"
                aria-label="10 Point Barbers on Instagram"
                className="flex h-11 w-11 items-center justify-center border border-espresso/30 text-espresso transition-colors duration-200 hover:border-rust hover:text-rust"
              >
                <Instagram size={20} aria-hidden="true" />
              </a>
              {/* TODO: replace # with the shop's real Facebook URL */}
              <a
                href="#"
                aria-label="10 Point Barbers on Facebook"
                className="flex h-11 w-11 items-center justify-center border border-espresso/30 text-espresso transition-colors duration-200 hover:border-rust hover:text-rust"
              >
                <Facebook size={20} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Hours */}
          <div>
            <SouthwestBorder className="text-sand/40" />
            <table className="mt-4 w-full">
              <caption className="sr-only">Shop hours</caption>
              <tbody>
                {HOURS.map(({ day, hours }) => (
                  <tr key={day} className="border-b border-sand/40">
                    <th
                      scope="row"
                      className="py-3 text-left font-serif text-lg font-normal text-espresso"
                    >
                      {day}
                    </th>
                    <td className="py-3 text-right font-mono text-espresso/80">
                      {hours}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Map */}
        <div className="mt-16">
          <iframe
            // TODO: replace with real embed URL for the shop's exact address
            src="https://maps.google.com/maps?q=Hillsboro,+OR&output=embed"
            title="Map to 10 Point Barbers in Hillsboro, Oregon"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-80 w-full border-2 border-sand shadow-md"
          />
        </div>
      </div>
    </section>
  );
}
