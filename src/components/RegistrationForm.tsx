import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send } from "lucide-react";
import { whatsappLink } from "@/lib/contact";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter valid 10-digit mobile"),
  duration: z.string().min(1, "Select a plan"),
  goal: z.string().trim().min(2, "Tell us your exam goal").max(120),
});
type FormVals = z.infer<typeof schema>;

const plans = ["1 Month – ₹800", "3 Months – ₹2099", "6 Months – ₹4099", "9 Months – ₹5799", "12 Months – ₹7499"];

export function RegistrationForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormVals>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormVals) => {
    const message =
      `🎓 *New Registration — Shreejan Study Centre*\n\n` +
      `👤 Name: ${data.name}\n` +
      `📞 Phone: ${data.phone}\n` +
      `📅 Plan: ${data.duration}\n` +
      `🎯 Preparing for: ${data.goal}`;
    window.open(whatsappLink(message), "_blank");
    reset();
  };

  return (
    <section id="register" className="py-20 md:py-28 bg-gradient-cyan relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,oklch(1_0_0/0.15),transparent_50%)]" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center text-white">
          <span className="inline-block bg-white/15 backdrop-blur text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            Registration
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold">Reserve your seat in 30 seconds.</h2>
          <p className="mt-3 text-white/80">Fill the form — we'll confirm your seat instantly via WhatsApp.</p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-10 bg-card text-card-foreground rounded-3xl shadow-elegant p-6 md:p-10 grid sm:grid-cols-2 gap-5"
        >
          <Field label="Full Name" error={errors.name?.message}>
            <input {...register("name")} placeholder="e.g. Rahul Patil" className="input" />
          </Field>
          <Field label="Phone Number" error={errors.phone?.message}>
            <input {...register("phone")} type="tel" inputMode="numeric" placeholder="10-digit mobile" className="input" />
          </Field>
          <Field label="Select Plan" error={errors.duration?.message}>
            <select {...register("duration")} className="input">
              <option value="">Choose duration…</option>
              {plans.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </Field>
          <Field label="Preparing for" error={errors.goal?.message}>
            <input {...register("goal")} placeholder="e.g. MPSC, NEET, Banking…" className="input" />
          </Field>
          <div className="sm:col-span-2 mt-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-cyan text-primary-foreground px-6 py-4 rounded-full font-semibold shadow-elegant hover:shadow-glow transition-all hover:-translate-y-0.5"
            >
              <Send className="w-5 h-5" /> Submit & Confirm on WhatsApp
            </button>
            <p className="mt-3 text-xs text-center text-muted-foreground">
              By submitting, your details open in WhatsApp to send to our team. We never store your data on this site.
            </p>
          </div>
        </form>
      </div>
      <style>{`
        .input {
          width: 100%;
          padding: 0.85rem 1rem;
          border-radius: 0.75rem;
          background: var(--color-input);
          border: 1px solid var(--color-border);
          font-size: 0.95rem;
          color: var(--color-foreground);
          transition: all 0.2s;
        }
        .input:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px oklch(0.55 0.13 210 / 0.15);
          background: var(--color-card);
        }
      `}</style>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <div className="mt-1.5">{children}</div>
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
