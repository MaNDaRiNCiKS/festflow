import { useState } from "react";
import { cn } from "@/lib/utils";

export function FestivalGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="mb-3 aspect-[16/9] overflow-hidden rounded-3xl bg-muted">
        <img src={images[active]} alt={`${name}, фото ${active + 1}`} className="size-full object-cover" />
      </div>
      <div className="scrollbar-hidden flex gap-2 overflow-x-auto">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Фото ${i + 1}`}
            aria-pressed={active === i}
            className={cn(
              "size-16 shrink-0 overflow-hidden rounded-2xl outline-none ring-offset-2 ring-offset-background transition-opacity focus-visible:ring-2 focus-visible:ring-ring sm:size-20",
              active === i ? "ring-2 ring-primary" : "opacity-60 hover:opacity-100"
            )}
          >
            <img src={src} alt="" loading="lazy" className="size-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
