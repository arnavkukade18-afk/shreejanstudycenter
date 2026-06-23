import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { whatsappLink } from "@/lib/contact";

const options = [
  { label: "I want admission", msg: "Hi! I want to take admission at Shreejan Study Centre. Please guide me." },
  { label: "Tell me fees", msg: "Hello, please share the fee structure for Shreejan Study Centre." },
  { label: "Show facilities", msg: "Hi, can you tell me what facilities Shreejan Study Centre offers?" },
  { label: "Visit timing", msg: "Hi, I'd like to visit. What are your timings and address?" },
];

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="bg-card border border-border shadow-elegant rounded-2xl p-4 w-72 animate-fade-up">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-9 h-9 rounded-full bg-[oklch(var(--whatsapp))] grid place-items-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-semibold text-sm">Shreejan Assistant</div>
              <div className="text-xs text-muted-foreground">Typically replies instantly</div>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mb-3">Pick an option to chat on WhatsApp:</p>
          <div className="flex flex-col gap-2">
            {options.map((o) => (
              <a
                key={o.label}
                href={whatsappLink(o.msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-left text-sm bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors px-3 py-2 rounded-lg"
              >
                {o.label}
              </a>
            ))}
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className="relative w-14 h-14 rounded-full bg-[oklch(var(--whatsapp))] text-white grid place-items-center shadow-elegant hover:scale-105 transition-transform animate-pulse-ring"
        aria-label="WhatsApp Chat"
      >
        <MessageCircle className="w-7 h-7" />
      </button>
    </div>
  );
}
