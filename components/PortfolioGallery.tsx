"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

type Item = { src: string; category: string; width: number; height: number; alt: string };

const LABELS: Record<string, string> = {
  brochure: "Brochures",
  logo: "Logos",
  ads: "Ads",
  branding: "Branding",
  package: "Packaging",
};
const ORDER = ["brochure", "logo", "ads", "branding", "package"];

export default function PortfolioGallery({ items }: { items: Item[] }) {
  const [active, setActive] = useState("all");

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of items) map[item.category] = (map[item.category] || 0) + 1;
    return map;
  }, [items]);

  const shown = active === "all" ? items : items.filter((i) => i.category === active);

  return (
    <div>
      <div className="portfolio-filters" role="group" aria-label="Filter portfolio">
        <button type="button" className={active === "all" ? "active" : ""} aria-pressed={active === "all"} onClick={() => setActive("all")}>
          All Work
        </button>
        {ORDER.map((c) => (
          <button key={c} type="button" className={active === c ? "active" : ""} aria-pressed={active === c} onClick={() => setActive(c)}>
            {LABELS[c]}
          </button>
        ))}
      </div>

      <p className="muted small" aria-live="polite">
        Showing {shown.length} of {items.length} samples. Click any image to view it larger.
      </p>

      <div className="portfolio-masonry">
        {shown.map((item) => (
          <a key={item.src} className="portfolio-item" href={item.src} target="_blank" rel="noopener noreferrer" aria-label={item.alt}>
            <Image
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
              loading="lazy"
            />
          </a>
        ))}
      </div>
    </div>
  );
}
