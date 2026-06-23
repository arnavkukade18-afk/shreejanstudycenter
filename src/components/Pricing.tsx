import { Check } from "lucide-react";
import { whatsappLink } from "@/lib/contact";

const perks = [
  "Access to all facilities",
  "High-Speed Wi-Fi & RO cold water",
  "Ergonomic chair & personal LED light",
  "Charging point at every seat",
  "CCTV monitored, pin-drop silence",
  "₹500 refundable deposit (returned when you leave)",
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block bg-accent/30 text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            Simple Pricing
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-ink">
            Our <span className="text-primary">Fees</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            One straightforward plan. No hidden charges. Everything included.
          </p>
        </div>

        <div className="mt-12 max-w-md mx-auto">
          <div className="relative rounded-3xl p-8 md:p-10 bg-gradient-cyan text-primary-foreground shadow-elegant border border-transparent">
            <div className="text-sm font-medium text-white/80 uppercase tracking-wider">
              Monthly Fee
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-5xl md:text-6xl font-bold font-display">₹800</span>
              <span className="text-white/80 text-lg">/ month</span>
            </div>
            <p className="mt-2 text-sm text-white/85">
              + ₹500 refundable deposit
            </p>

            <ul className="mt-7 space-y-3">
              {perks.map((x) => (
                <li key={x} className="flex items-start gap-3 text-sm">
                  <Check className="w-5 h-5 mt-0.5 shrink-0 text-accent" />
                  <span className="text-white/95">{x}</span>
                </li>
              ))}
            </ul>

            <a
              href={whatsappLink("Hi Shreejan Study Centre, I'd like to book a seat (₹800/month plan). Please share the next steps.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 block text-center w-full px-6 py-3.5 rounded-full font-semibold bg-white text-primary hover:bg-accent hover:text-accent-foreground transition-all"
            >
              Book Your Seat Now
            </a>
            <p className="mt-3 text-center text-xs text-white/75">
              ⚡ Limited seats available — chat with us on WhatsApp
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
