import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sneha Deshmukh",
    role: "MPSC Aspirant",
    text: "The silence and discipline here is unmatched. I finally found a place in Shegaon that feels like a Pune-level abhyasika. My focus has doubled.",
    rating: 5,
  },
  {
    name: "Rohan Kale",
    role: "NEET 2025",
    text: "Personal LED light, charging point, RO water — everything a student needs. The chairs are super comfortable for 10+ hours of study.",
    rating: 5,
  },
  {
    name: "Aishwarya Patil",
    role: "Banking Exams",
    text: "Separate washrooms for girls and CCTV everywhere makes me feel safe. Highly recommend Shreejan to every serious girl student.",
    rating: 5,
  },
  {
    name: "Akash Bhosale",
    role: "UPSC Aspirant",
    text: "Wi-Fi is fast, environment is calm, and the staff treats students with respect. Worth every rupee of the fee.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block bg-accent/30 text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-ink">
            Loved by <span className="text-primary">serious students.</span>
          </h2>
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="relative p-6 rounded-2xl bg-gradient-soft border border-border shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-all"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/15" />
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="mt-4 text-sm text-foreground/90 leading-relaxed">"{t.text}"</p>
              <div className="mt-5 pt-4 border-t border-border">
                <div className="font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-primary">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
