import { useEffect, useState } from "react";
import cabins1 from "@/assets/gallery-cabins-1.jpg";
import cabins2 from "@/assets/gallery-cabins-2.jpg";
import entrance from "@/assets/gallery-entrance.jpg";
import hall from "@/assets/gallery-hall.jpg";
import inauguration from "@/assets/gallery-inauguration.jpg";
import { listGalleryImages } from "@/lib/admin.functions";

const fallback = [
  { src: cabins1, alt: "Premium study cabins with personal lighting" },
  { src: cabins2, alt: "Long rows of ergonomic study desks" },
  { src: hall, alt: "Spacious study hall at Shreejan" },
  { src: inauguration, alt: "Inauguration ceremony with Hon. Nanasaheb" },
  { src: entrance, alt: "Shreejan Study Centre entrance signage" },
];

type DbImage = { id: string; url: string; caption: string | null };

export function Gallery() {
  const [dbImages, setDbImages] = useState<DbImage[] | null>(null);

  useEffect(() => {
    let active = true;
    const load = () =>
      listGalleryImages()
        .then((rows) => {
          if (active) setDbImages(rows as DbImage[]);
        })
        .catch(() => {
          if (active) setDbImages([]);
        });
    load();

    let channel: ReturnType<typeof import("@/integrations/supabase/client").supabase.channel> | null = null;
    import("@/integrations/supabase/client").then(({ supabase }) => {
      if (!active) return;
      channel = supabase
        .channel("gallery_images_changes")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "gallery_images" },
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

  const images = [
    ...fallback,
    ...(dbImages ?? []).map((r) => ({ src: r.url, alt: r.caption ?? "Shreejan Study Centre" })),
  ];

  return (
    <section id="gallery" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            Gallery
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-ink">
            Step inside our <span className="text-primary">space.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            A clean, disciplined environment crafted for serious aspirants.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {images.map((img, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-2xl shadow-soft group aspect-[4/3] bg-muted"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5">
                <span className="text-white text-sm font-medium leading-snug">{img.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
