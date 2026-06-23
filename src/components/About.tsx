import { Clock, MapPin, Target, BookOpen } from "lucide-react";
import inauguration from "@/assets/inauguration.jpg";

export function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-gradient-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            About Us
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-ink leading-tight">
            Where focus meets <span className="text-primary">success.</span>
          </h2>
          <p className="mt-5 text-muted-foreground text-base md:text-lg leading-relaxed">
            Shreejan Study Centre is Shegaon's premium abhyasika — built for serious aspirants
            preparing for UPSC, MPSC, NEET, JEE and other competitive exams. A calm,
            disciplined environment designed exactly like the top study centres of Pune & Mumbai.
          </p>
          <p className="mt-3 text-muted-foreground font-devanagari">
            शांत, स्पर्धा परीक्षांसाठी उत्तम अभ्यासिका · पुणे-मुंबईच्या दर्जाची सुविधा.
          </p>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {[
              { icon: MapPin, t: "Location", v: "Mauli Tower, Jagdamba Square, Shegaon" },
              { icon: Clock, t: "Open Daily", v: "8:00 AM – 10:00 PM" },
              { icon: Target, t: "Focus", v: "UPSC · MPSC · NEET · JEE" },
              { icon: BookOpen, t: "Founded", v: "Inaugurated 12 Oct 2025" },
            ].map((i) => (
              <div key={i.t} className="flex gap-3 p-4 rounded-xl bg-card border border-border hover:border-primary/40 hover:shadow-soft transition-all">
                <div className="w-10 h-10 rounded-lg bg-primary/10 grid place-items-center text-primary shrink-0">
                  <i.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold text-sm">{i.t}</div>
                  <div className="text-sm text-muted-foreground">{i.v}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-cyan rounded-3xl blur-2xl opacity-30" />
          <img
            src={inauguration}
            alt="Shreejan Study Centre inauguration in Shegaon"
            className="relative rounded-3xl shadow-elegant w-full object-cover aspect-[4/5]"
            loading="lazy"
          />
          <div className="absolute -bottom-5 -left-5 bg-card border border-border shadow-elegant rounded-2xl p-4 max-w-[220px]">
            <div className="text-xs text-muted-foreground">Inaugurated by</div>
            <div className="font-semibold text-sm">Hon. Nanasaheb</div>
            <div className="text-xs text-primary mt-1">12 October 2025</div>
          </div>
          <div className="absolute -top-5 -right-5 bg-card border border-border shadow-elegant rounded-2xl p-4 max-w-[240px]">
            <div className="text-xs text-muted-foreground">Founder</div>
            <div className="font-semibold text-sm">Nandkishor Shridhar Pundkar</div>
            <div className="text-xs text-primary mt-1">Shreejan Study Centre</div>
          </div>
        </div>
      </div>
    </section>
  );
}
