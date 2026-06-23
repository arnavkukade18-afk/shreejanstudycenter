import { Smartphone } from "lucide-react";

export function PaymentQR() {
  // QR placeholder — a generic UPI QR (replace with real merchant QR later)
  const qrSrc =
    "https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=upi://pay?pa=shreejan@upi%26pn=Shreejan%20Study%20Centre%26cu=INR";

  return (
    <section className="py-20 md:py-28 bg-gradient-soft">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-10 items-center bg-card border border-border rounded-3xl p-6 md:p-10 shadow-soft">
          <div>
            <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
              Scan & Pay
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-ink">
              Pay your fees easily using <span className="text-primary">UPI</span>.
            </h2>
            <p className="mt-3 text-muted-foreground">
              Use any UPI app — Google Pay, PhonePe, Paytm, BHIM — to pay instantly.
              Share the screenshot on WhatsApp to confirm your seat.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-foreground">
              <li className="flex items-center gap-2"><Smartphone className="w-4 h-4 text-primary" /> Instant & secure</li>
              <li className="flex items-center gap-2"><Smartphone className="w-4 h-4 text-primary" /> No transaction charges</li>
              <li className="flex items-center gap-2"><Smartphone className="w-4 h-4 text-primary" /> Get receipt on WhatsApp</li>
            </ul>
          </div>

          <div className="flex flex-col items-center">
            <div className="bg-white p-5 rounded-2xl shadow-elegant border-2 border-primary/20">
              <img src={qrSrc} alt="UPI Payment QR Code for Shreejan Study Centre" className="w-56 h-56" />
            </div>
            <div className="mt-4 text-sm font-semibold text-primary">Scan with any UPI app</div>
            <div className="text-xs text-muted-foreground">Shreejan Study Centre · Shegaon</div>
          </div>
        </div>
      </div>
    </section>
  );
}
