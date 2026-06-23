import { MessageCircle, Phone, Sparkles } from "lucide-react";
import { whatsappLink } from "@/lib/contact";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster=""
      >
        <source src="/videos/shreejan-hero.mp4" type="video/mp4" />
      </video>
      {/* Layered premium overlays for legibility + depth */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,oklch(0.12_0.04_230/0.55)_0%,oklch(0.16_0.05_225/0.35)_40%,oklch(0.10_0.04_235/0.85)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,oklch(0.18_0.06_215/0.75)_0%,transparent_45%,oklch(0.14_0.05_230/0.6)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,oklch(0.10_0.04_235/0.75)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,transparent_60%,oklch(0.08_0.03_240/0.5)_100%)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center text-white pt-20 pb-12">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/25 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-6 animate-fade-up">
          <Sparkles className="w-3.5 h-3.5 text-accent" />
          New Year Offer 2026 · Limited Seats Available
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight text-balance animate-fade-up delay-100">
          A Perfect Place to Prepare,
          <br />
          <span className="bg-gradient-to-r from-accent via-white to-accent bg-clip-text text-transparent">
            A Perfect Path to Succeed.
          </span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-white/90 max-w-2xl mx-auto animate-fade-up delay-200 font-devanagari">
          शांत, अभ्यासासाठी योग्य वातावरण · UPSC · MPSC · NEET · JEE
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-up delay-300">
          <a
            href={whatsappLink("Hi! I'd like to join Shreejan Study Centre. Please share details.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[oklch(var(--whatsapp))] text-[oklch(var(--whatsapp-foreground))] px-7 py-4 rounded-full font-semibold shadow-elegant hover:shadow-glow transition-all hover:-translate-y-0.5"
          >
            <MessageCircle className="w-5 h-5" /> Join Now on WhatsApp
          </a>
          <a
            href="tel:8010033593"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-primary px-7 py-4 rounded-full font-semibold shadow-elegant hover:shadow-glow transition-all hover:-translate-y-0.5"
          >
            <Phone className="w-5 h-5" /> Call Now
          </a>
        </div>

        <div className="mt-12 grid grid-cols-3 max-w-xl mx-auto gap-6 text-white/90 animate-fade-up delay-400">
          {[
            { k: "8 AM – 10 PM", v: "Daily Open" },
            { k: "RO Water", v: "& Wi-Fi" },
            { k: "CCTV", v: "24×7 Secure" },
          ].map((s) => (
            <div key={s.k} className="text-center">
              <div className="text-lg sm:text-2xl font-bold font-display">{s.k}</div>
              <div className="text-xs sm:text-sm text-white/70">{s.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/70 text-xs animate-float">
        ↓ Scroll
      </div>
    </section>
  );
}
