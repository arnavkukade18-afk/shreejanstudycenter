import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone, Lock } from "lucide-react";
import logo from "@/assets/shreejan-logo.jpg";
import { PHONE_PRIMARY } from "@/lib/contact";

const links = [
  { href: "#about", label: "About" },
  { href: "#pricing", label: "Pricing" },
  { href: "#facilities", label: "Facilities" },
  { href: "#gallery", label: "Gallery" },
  { href: "#register", label: "Register" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleAdmin = () => {
    const pwd = window.prompt("Enter admin password");
    if (pwd === null) return;
    if (pwd === "9999") {
      setOpen(false);
      navigate({ to: "/admin" });
    } else {
      window.alert("Incorrect password");
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-lg border-b border-border shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-white shadow-soft ring-2 ring-primary/20 overflow-hidden">
            <img src={logo} alt="Shreejan Study Centre" className="w-full h-full object-cover" />
          </div>
          <div className="leading-tight">
            <div className={`font-display font-bold text-base md:text-lg tracking-tight ${scrolled ? "text-primary" : "text-white drop-shadow"}`}>
              SHREEJAN
            </div>
            <div className={`text-[10px] md:text-xs font-medium ${scrolled ? "text-muted-foreground" : "text-white/80"}`}>
              Study Centre
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                scrolled
                  ? "text-foreground hover:bg-secondary hover:text-primary"
                  : "text-white/90 hover:bg-white/10 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={handleAdmin}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-colors ${
              scrolled
                ? "text-foreground hover:bg-secondary hover:text-primary"
                : "text-white/90 hover:bg-white/10 hover:text-white"
            }`}
            aria-label="Admin"
          >
            <Lock className="w-4 h-4" /> Admin
          </button>
          <a
            href={`tel:${PHONE_PRIMARY}`}
            className="hidden sm:inline-flex items-center gap-2 bg-gradient-cyan text-primary-foreground px-4 py-2.5 rounded-full text-sm font-semibold shadow-soft hover:shadow-elegant transition-all hover:-translate-y-0.5"
          >
            <Phone className="w-4 h-4" /> Call Now
          </a>
          <button
            className={`lg:hidden p-2 rounded-lg ${scrolled ? "text-foreground" : "text-white"}`}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-background border-t border-border animate-fade-in">
          <div className="px-4 py-3 flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-3 text-foreground border-b border-border/60 last:border-0"
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={handleAdmin}
              className="px-3 py-3 text-left text-foreground border-b border-border/60 last:border-0 flex items-center gap-2"
            >
              <Lock className="w-4 h-4" /> Admin
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
