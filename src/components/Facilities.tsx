import {
  Wifi, Armchair, Plug, Lightbulb, UtensilsCrossed, Droplets, Users,
  Cctv, VolumeX, Maximize2, Zap, BookOpenCheck, Brain,
} from "lucide-react";

const facilities = [
  { icon: Wifi, t: "High-Speed Wi-Fi", d: "Stream lectures, attend mock tests without lag." },
  { icon: Armchair, t: "Ergonomic Chairs", d: "Premium comfortable seating for long study hours." },
  { icon: Plug, t: "Charging at Every Seat", d: "Personal mobile & laptop charging point." },
  { icon: Lightbulb, t: "Personal LED Light", d: "Dedicated study light for every student." },
  { icon: UtensilsCrossed, t: "Bring Your Own Food", d: "Separate dining space — no restrictions." },
  { icon: Droplets, t: "RO Cold Water", d: "Pure, chilled drinking water available 24×7." },
  { icon: Users, t: "Separate Washrooms", d: "Independent toilets for ladies & gents." },
  { icon: Cctv, t: "CCTV Monitored", d: "Round-the-clock surveillance for your safety." },
  { icon: VolumeX, t: "Pin-Drop Silence", d: "Strict, disciplined and distraction-free zone." },
  { icon: Maximize2, t: "Spacious Seating", d: "Wide individual desks — your private study cabin." },
  { icon: Zap, t: "Power Backup", d: "Uninterrupted electricity, even during outages." },
  { icon: BookOpenCheck, t: "Daily Newspapers", d: "Stay updated with current affairs daily." },
  { icon: Brain, t: "Expert Mentorship", d: "Guidance from successful officers & toppers." },
];

export function Facilities() {
  return (
    <section id="facilities" className="py-20 md:py-28 bg-gradient-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            Our Facilities
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-ink">
            Built for serious <span className="text-primary">aspirants.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Every detail — from the chair you sit on to the water you drink — is curated for
            uninterrupted, focused study.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {facilities.map((f, i) => (
            <div
              key={f.t}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-elegant transition-all hover:-translate-y-1"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-cyan text-primary-foreground grid place-items-center shadow-soft group-hover:scale-110 transition-transform">
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="mt-4 font-semibold text-base">{f.t}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{f.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center text-sm text-muted-foreground font-devanagari">
          🧠 UPSC · MPSC · NEET · JEE — सर्व स्पर्धा परीक्षांसाठी आदर्श अभ्यासिका
        </div>
      </div>
    </section>
  );
}
