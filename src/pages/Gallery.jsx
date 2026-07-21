import { useEffect, useMemo, useState } from "react";
import {
  LayoutGrid,
  Ship,
  Sunrise,
  Sunset,
  Bird,
  Home as HomeIcon,
  Users,
  Camera,
  Instagram,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import SEO from "../components/SEO";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import { business, galleryCategories, galleryImages, media } from "../data/content";

const CATEGORY_ICONS = {
  "All Photos": LayoutGrid,
  "Shikara Rides": Ship,
  Sunrise: Sunrise,
  Sunset: Sunset,
  "Nature & Birds": Bird,
  "Village Life": HomeIcon,
  "Happy Guests": Users,
};

export default function Gallery() {
  const [category, setCategory] = useState("All Photos");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = useMemo(
    () =>
      category === "All Photos"
        ? galleryImages
        : galleryImages.filter((img) => img.cat === category),
    [category]
  );

  const openLightbox = (id) => {
    setLightboxIndex(filtered.findIndex((img) => img.id === id));
  };
  const closeLightbox = () => setLightboxIndex(null);
  const step = (delta) =>
    setLightboxIndex((i) => (i === null ? i : (i + delta + filtered.length) % filtered.length));

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, filtered.length]);

  const current = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div className="bg-ivory-soft">
      <SEO
        title="Gallery"
        description="Photos from Alpy Shikara's private backwater cruises — sunrise and sunset rides, village life, birds, and happy guests on the Alappuzha backwaters."
        path="/gallery"
      />

      {/* ---------------------------------------------------------------- HERO */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden">
        <img
          src={media.hero}
          alt="Shikara boat gliding through the Alappuzha backwaters"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/10 to-transparent" />

        <div className="relative z-10 w-full max-w-7xl mx-auto section-pad pb-20 pt-40">
          <Reveal>
            <p className="eyebrow mb-4">Gallery</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="font-display text-5xl sm:text-6xl text-ivory-soft leading-[1.05] max-w-2xl">
              Glimpses of unforgettable backwater moments
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-lg text-[16px] text-ivory-soft/75 leading-relaxed">
              Every picture tells a story. Discover the beauty, serenity and
              memories created on the calm backwaters of Alappuzha.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ----------------------------------------------------------- FILTERS */}
      <section className="section-pad pt-14">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-wrap justify-center gap-3 mb-12">
            {galleryCategories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat] ?? LayoutGrid;
              const active = category === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={[
                    "inline-flex items-center gap-2 text-[13.5px] font-medium px-4 py-2.5 rounded-full border transition-colors",
                    active
                      ? "bg-moss-deep text-ivory-soft border-moss-deep"
                      : "bg-white text-ink/60 border-ink/10 hover:border-brass/50 hover:text-ink",
                  ].join(" ")}
                >
                  <Icon size={15} className={active ? "text-brass-light" : "text-brass"} />
                  {cat}
                </button>
              );
            })}
          </Reveal>

          {/* Masonry grid */}
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
            {filtered.map((img, i) => (
              <Reveal key={img.id} delay={(i % 8) * 60} className="mb-4 break-inside-avoid">
                <button
                  onClick={() => openLightbox(img.id)}
                  className="block w-full rounded-xl2 overflow-hidden shadow-soft group"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-auto object-cover group-hover:scale-[1.03] group-hover:brightness-95 transition-all duration-500"
                  />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    

      {/* -------------------------------------------------------------- LIGHTBOX */}
      {current && (
        <div
          className="fixed inset-0 z-[100] bg-ink/95 flex items-center justify-center px-4"
          onClick={closeLightbox}
        >
          <button
            aria-label="Close"
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-ivory-soft/10 hover:bg-ivory-soft/20 flex items-center justify-center text-ivory-soft transition-colors"
          >
            <X size={20} />
          </button>

          <button
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-ivory-soft/10 hover:bg-ivory-soft/20 flex items-center justify-center text-ivory-soft transition-colors"
          >
            <ChevronLeft size={22} />
          </button>

          <img
            src={current.src}
            alt={current.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82vh] max-w-[88vw] object-contain rounded-xl2 shadow-soft-lg"
          />

          <button
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-ivory-soft/10 hover:bg-ivory-soft/20 flex items-center justify-center text-ivory-soft transition-colors"
          >
            <ChevronRight size={22} />
          </button>

          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-ivory-soft/60 text-[13px] max-w-md text-center px-4">
            {current.alt}
          </p>
        </div>
      )}
    </div>
  );
}