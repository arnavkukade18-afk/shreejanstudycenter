import { useEffect, useState } from "react";
import { listCustomSections } from "@/lib/admin.functions";

type Section = {
  id: string;
  title: string;
  body: string | null;
  image_url: string | null;
  sort_order: number;
};

export function CustomSections() {
  const [sections, setSections] = useState<Section[]>([]);

  useEffect(() => {
    let active = true;
    const load = () =>
      listCustomSections()
        .then((rows) => {
          if (active) setSections(rows as Section[]);
        })
        .catch(() => {
          if (active) setSections([]);
        });
    load();

    let channel: ReturnType<typeof import("@/integrations/supabase/client").supabase.channel> | null = null;
    import("@/integrations/supabase/client").then(({ supabase }) => {
      if (!active) return;
      channel = supabase
        .channel("custom_sections_changes")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "custom_sections" },
          () => load(),
        )
        .subscribe();
    });

    return () => {
      active = false;
      if (channel) {
        import("@/integrations/supabase/client").then(({ supabase }) => {
          supabase.removeChannel(channel!);
        });
      }
    };
  }, []);

  if (sections.length === 0) return null;

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16 md:space-y-24">
        {sections.map((s, i) => (
          <div
            key={s.id}
            className={`grid gap-8 md:gap-12 items-center ${
              s.image_url ? "md:grid-cols-2" : "md:grid-cols-1"
            }`}
          >
            {s.image_url && (
              <div
                className={`overflow-hidden rounded-3xl shadow-elegant aspect-[4/3] bg-muted ${
                  i % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <img
                  src={s.image_url}
                  alt={s.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-ink">
                <span className="text-primary">{s.title}</span>
              </h2>
              {s.body && (
                <p className="mt-4 text-muted-foreground leading-relaxed whitespace-pre-line">
                  {s.body}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
