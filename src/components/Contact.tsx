import { Phone, MapPin, MessageCircle, Mail } from "lucide-react";
import { Instagram } from "./icons/Instagram";
import { ADDRESS, INSTAGRAM_URL, MAPS_EMBED, PHONE_PRIMARY, PHONE_SECONDARY, whatsappLink } from "@/lib/contact";

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            Visit · Call · Follow
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-ink">
            Come, see it for <span className="text-primary">yourself.</span>
          </h2>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <ContactCard icon={MapPin} title="Address">
              <p className="text-sm text-muted-foreground">{ADDRESS}</p>
              <a
                href="https://maps.google.com/?q=Jagdamba+Square+Shegaon"
                target="_blank" rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-semibold text-primary hover:underline"
              >
                Get Directions →
              </a>
            </ContactCard>

            <ContactCard icon={Phone} title="Call Us">
              <div className="flex flex-col gap-1">
                <a href={`tel:${PHONE_PRIMARY}`} className="text-sm font-medium hover:text-primary">+91 {PHONE_PRIMARY}</a>
                <a href={`tel:${PHONE_SECONDARY}`} className="text-sm font-medium hover:text-primary">+91 {PHONE_SECONDARY}</a>
              </div>
            </ContactCard>

            <ContactCard icon={MessageCircle} title="WhatsApp">
              <a
                href={whatsappLink("Hi! I have a query about Shreejan Study Centre.")}
                target="_blank" rel="noopener noreferrer"
                className="text-sm font-semibold text-[oklch(var(--whatsapp))] hover:underline"
              >
                Chat with us instantly →
              </a>
            </ContactCard>

            <ContactCard icon={Instagram} title="Instagram">
              <a
                href={INSTAGRAM_URL}
                target="_blank" rel="noopener noreferrer"
                className="text-sm font-semibold text-primary hover:underline"
              >
                @shreejan_study_centre
              </a>
              <p className="text-xs text-muted-foreground mt-1">Updates · Topper stories · Offers</p>
            </ContactCard>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-elegant border border-border min-h-[400px]">
            <iframe
              title="Shreejan Study Centre Map"
              src={MAPS_EMBED}
              className="w-full h-full min-h-[400px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({ icon: Icon, title, children }: { icon: React.ComponentType<{ className?: string }>; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 p-5 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-soft transition-all">
      <div className="w-12 h-12 rounded-xl bg-gradient-cyan text-primary-foreground grid place-items-center shrink-0 shadow-soft">
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <div className="font-semibold">{title}</div>
        <div className="mt-1">{children}</div>
      </div>
    </div>
  );
}
