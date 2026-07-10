export interface BarberStripeProps {
  /** Extra classes — control height/width here (defaults to a full-width 8px bar). */
  className?: string;
}

/**
 * A barber-pole stripe in brand colors — rust / cream / olive — built with a
 * repeating linear gradient instead of the traditional red/white/blue.
 */
export default function BarberStripe({ className = "" }: BarberStripeProps) {
  return (
    <div
      aria-hidden="true"
      className={`h-2 w-full ${className}`}
      style={{
        backgroundImage:
          "repeating-linear-gradient(45deg, #B84A2F 0px, #B84A2F 14px, #F5EFE0 14px, #F5EFE0 24px, #4E5E30 24px, #4E5E30 38px, #F5EFE0 38px, #F5EFE0 48px)",
      }}
    />
  );
}
