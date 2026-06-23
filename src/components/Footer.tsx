import { MessageCircle, Phone, MapPin } from "lucide-react";
import { Instagram } from "./icons/Instagram";
import logo from "@/assets/shreejan-logo.jpg";
import { ADDRESS, INSTAGRAM_URL, PHONE_PRIMARY, whatsappLink } from "@/lib/contact";

export function Footer() {
  return (
    <footer className="bg-ink text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white overflow-hidden">
              <img src={logo} alt="Shreejan" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-display font-bold text-lg">SHREEJAN STUDY CENTRE</div>
              <div className="text-xs text-white/70">Bringing into existence · A perfect path to succeed</div>
            </div>
          </div>
          <p className="mt-5 text-sm text-white/70 max-w-md leading-relaxed">
            Shegaon's premium abhyasika for UPSC, MPSC, NEET, JEE & all competitive exam aspirants.
            Calm, disciplined and built to help you focus.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 grid place-items-center transition-colors" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
            <a href={whatsappLink("Hi Shreejan!")} target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[oklch(var(--whatsapp))] grid place-items-center hover:scale-105 transition-transform" aria-label="WhatsApp">
              <MessageCircle className="w-5 h-5" />
            </a>
            <a href={`tel:${PHONE_PRIMARY}`}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 grid place-items-center transition-colors" aria-label="Call">
              <Phone className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <div className="font-semibold mb-4 text-sm uppercase tracking-wider text-white/90">Quick Links</div>
          <ul className="space-y-2 text-sm text-white/70">
            {[["About","#about"],["Pricing","#pricing"],["Facilities","#facilities"],["Gallery","#gallery"],["Register","#register"],["Contact","#contact"]].map(([l,h]) => (
              <li key={l}><a href={h} className="hover:text-accent transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="font-semibold mb-4 text-sm uppercase tracking-wider text-white/90">Reach Us</div>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0 text-accent" /> {ADDRESS}</li>
            <li className="flex gap-2"><Phone className="w-4 h-4 mt-0.5 shrink-0 text-accent" /> +91 8010033593 · 8605355679</li>
            <li className="text-accent font-semibold mt-3">🟢 Admissions Open</li>
          </ul>
          <a
            href={whatsappLink("Hi! I want admission at Shreejan Study Centre.")}
            target="_blank" rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 bg-[oklch(var(--whatsapp))] text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:scale-105 transition-transform"
          >
            <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-white/10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/60">
        <div>© {new Date().getFullYear()} Shreejan Study Centre · Founder: Nandkishor Shridhar Pundkar</div>
        <div>Designed with focus, for focus.</div>
      </div>
    </footer>
  );
}
