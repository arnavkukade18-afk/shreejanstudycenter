export function OfferBanner() {
  return (
    <div className="bg-ink text-white text-xs sm:text-sm overflow-hidden border-b border-white/10">
      <div className="flex whitespace-nowrap animate-marquee py-2">
        {Array.from({ length: 2 }).map((_, k) => (
          <div key={k} className="flex gap-10 px-5 shrink-0">
            <span>🎉 New Year Offer 2026 — Save up to ₹2101</span>
            <span className="text-accent">✦</span>
            <span>📚 Admissions Open · Limited Seats</span>
            <span className="text-accent">✦</span>
            <span>🕗 Open Daily 8 AM – 10 PM</span>
            <span className="text-accent">✦</span>
            <span>📍 Mauli Tower, Jagdamba Square, Shegaon</span>
            <span className="text-accent">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
