import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Pricing } from "@/components/Pricing";
import { Facilities } from "@/components/Facilities";
import { Gallery } from "@/components/Gallery";
import { RegistrationForm } from "@/components/RegistrationForm";
import { Testimonials } from "@/components/Testimonials";
import { PaymentQR } from "@/components/PaymentQR";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { OfferBanner } from "@/components/OfferBanner";
import { CustomSections } from "@/components/CustomSections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shreejan Study Centre — Best Study Library in Shegaon | Abhyasika" },
      {
        name: "description",
        content:
          "Shreejan Study Centre is Shegaon's premium abhyasika for UPSC, MPSC, NEET, JEE aspirants. Wi-Fi, RO water, ergonomic chairs, CCTV, personal LED light. New Year 2026 offer — admissions open.",
      },
      { name: "keywords", content: "study library Shegaon, abhyasika Shegaon, MPSC library, UPSC study centre, Shreejan Study Centre" },
      { property: "og:title", content: "Shreejan Study Centre — Best Study Library in Shegaon" },
      { property: "og:description", content: "Calm, disciplined, fully-facilitated abhyasika in Shegaon. New Year 2026 offer — book your seat now." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <OfferBanner />
        <About />
        <Pricing />
        <Facilities />
        <Gallery />
        <CustomSections />
        <Testimonials />
        <RegistrationForm />
        <PaymentQR />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
