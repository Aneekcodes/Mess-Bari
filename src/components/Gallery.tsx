import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Images, ZoomIn, Building2, BedDouble } from "lucide-react";

type Category = "all" | "rooms" | "campus";

interface GalleryPhoto {
  src: string;
  alt: string;
  label: string;
  category: Category;
}

// All 8 real photos from the /images folder — reviewed & categorized
const photos: GalleryPhoto[] = [
  // ── Campus / Building Exteriors ──
  {
    src: "/images/WhatsApp Image 2026-08-17 at 00.50.03.jpeg",
    alt: "Campus hostel tower at dusk with cars parked below and green landscape",
    label: "Campus View — Evening",
    category: "campus",
  },
  {
    src: "/images/WhatsApp Image 2026-08-17 at 00.50.04 (1).jpeg",
    alt: "Row of red-and-white campus hostel towers with palm trees and school bus",
    label: "Campus Block — Street Level",
    category: "campus",
  },
  {
    src: "/images/WhatsApp Image 2026-08-17 at 00.50.04.jpeg",
    alt: "Wide-angle view of two campus hostel towers with curved road and manicured gardens",
    label: "Campus Block — Panorama",
    category: "campus",
  },

  // ── Room Interiors ──
  {
    src: "/images/WhatsApp Image 2026-08-17 at 00.58.13.jpeg",
    alt: "Twin sharing room with AC, ceiling fan, study desks, wooden wardrobes and attached bathroom access",
    label: "AC Twin Room — Interior",
    category: "rooms",
  },
  {
    src: "/images/WhatsApp Image 2026-08-17 at 00.58.10.jpeg",
    alt: "Shared dormitory with male students studying at individual desks beside their beds",
    label: "Study Room — Shared Dorm",
    category: "rooms",
  },
  {
    src: "/images/WhatsApp Image 2026-08-17 at 00.58.11.jpeg",
    alt: "Girls' hostel twin sharing room with wooden wardrobes, study tables and green curtains",
    label: "Girls' Hostel — Twin Room",
    category: "rooms",
  },
  {
    src: "/images/WhatsApp Image 2026-08-17 at 00.58.12 (1).jpeg",
    alt: "Girls' hostel room with LED fairy lights, wall décor, students studying on beds",
    label: "Girls' Hostel — Cozy Setup",
    category: "rooms",
  },
  {
    src: "/images/WhatsApp Image 2026-08-17 at 00.58.13 (1).jpeg",
    alt: "Triple sharing room with three single beds, side tables, wardrobe and tiled floors",
    label: "Triple Sharing Room",
    category: "rooms",
  },
];

const TABS: { label: string; value: Category; icon: typeof Images }[] = [
  { label: "All Photos", value: "all", icon: Images },
  { label: "Rooms", value: "rooms", icon: BedDouble },
  { label: "Campus", value: "campus", icon: Building2 },
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<Category>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = photos.filter(
    (p) => activeTab === "all" || p.category === activeTab
  );

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goPrev = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i + 1) % filtered.length
    );
  }, [filtered.length]);

  // Keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, goPrev, goNext]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  return (
    <section id="gallery" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Images className="w-3.5 h-3.5" /> Real Photos · No Filters
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            See It Before You{" "}
            <span className="bg-gradient-to-r from-pink-400 via-primary to-indigo-400 bg-clip-text text-transparent">
              Move In
            </span>
          </h2>
          <p className="text-gray-400 md:text-lg leading-relaxed">
            Authentic photos of our actual rooms and campus buildings. What you see here is exactly what you get — no staging, no stock photos.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-white/2 border border-white/10 rounded-2xl p-1.5 gap-1">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const count =
                tab.value === "all"
                  ? photos.length
                  : photos.filter((p) => p.category === tab.value).length;
              return (
                <button
                  key={tab.value}
                  onClick={() => setActiveTab(tab.value)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 cursor-pointer ${
                    activeTab === tab.value
                      ? "bg-primary text-white shadow-lg shadow-primary/30"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full ${
                      activeTab === tab.value
                        ? "bg-white/20 text-white"
                        : "bg-white/5 text-gray-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry Grid */}
        <div
          key={activeTab}
          className="columns-1 sm:columns-2 lg:columns-3 gap-4"
          style={{ columnGap: "1rem" }}
        >
          {filtered.map((photo, idx) => (
            <div
              key={photo.src}
              className="break-inside-avoid mb-4 group relative rounded-2xl overflow-hidden cursor-zoom-in shadow-lg hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 border border-white/5 hover:border-white/15"
              onClick={() => openLightbox(idx)}
              style={{ animation: `fadeSlideUp ${0.1 + idx * 0.07}s ease both` }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-auto object-cover block group-hover:scale-[1.04] transition-transform duration-700"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <div className="translate-y-3 group-hover:translate-y-0 transition-transform duration-300 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-white text-sm font-bold leading-tight">
                      {photo.label}
                    </p>
                    <p className="text-gray-300 text-xs mt-1 line-clamp-2 leading-snug">
                      {photo.alt}
                    </p>
                  </div>
                  <div className="flex-shrink-0 bg-white/15 backdrop-blur-sm border border-white/20 rounded-xl p-2">
                    <ZoomIn className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>

              {/* Category badge */}
              <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-lg backdrop-blur-sm border ${
                    photo.category === "campus"
                      ? "bg-emerald-500/20 border-emerald-500/30 text-emerald-300"
                      : "bg-purple-500/20 border-purple-500/30 text-purple-300"
                  }`}
                >
                  {photo.category === "campus" ? "🏢 Campus" : "🛏️ Room"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ──────────── Lightbox ──────────── */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/96 backdrop-blur-2xl flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            className="absolute top-5 right-5 z-10 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl p-2.5 text-white cursor-pointer transition-all duration-200 active:scale-90"
            onClick={closeLightbox}
          >
            <X className="w-5 h-5" />
          </button>

          {/* Counter badge */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full px-4 py-1.5 text-xs text-gray-300 font-bold tracking-wider">
            {lightboxIndex + 1} / {filtered.length}
          </div>

          {/* Prev arrow */}
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl p-3 text-white cursor-pointer transition-all duration-200 active:scale-90"
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Main image */}
          <div
            className="max-w-5xl max-h-[80vh] w-full mx-20 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              key={lightboxIndex}
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
              className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
              style={{ animation: "lbFade 0.22s ease" }}
            />
          </div>

          {/* Next arrow */}
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl p-3 text-white cursor-pointer transition-all duration-200 active:scale-90"
            onClick={(e) => { e.stopPropagation(); goNext(); }}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Caption */}
          <div className="absolute bottom-24 left-1/2 -translate-x-1/2 text-center max-w-lg px-4">
            <p className="text-white font-bold text-base mb-1">
              {filtered[lightboxIndex].label}
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              {filtered[lightboxIndex].alt}
            </p>
          </div>

          {/* Thumbnail strip */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 max-w-[90vw] overflow-x-auto px-4 pb-1">
            {filtered.map((photo, idx) => (
              <button
                key={photo.src}
                onClick={(e) => { e.stopPropagation(); setLightboxIndex(idx); }}
                className={`flex-shrink-0 w-14 h-14 rounded-xl overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
                  idx === lightboxIndex
                    ? "border-primary scale-110 shadow-lg shadow-primary/40"
                    : "border-white/10 opacity-50 hover:opacity-80 hover:border-white/30"
                }`}
              >
                <img
                  src={photo.src}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @keyframes lbFade {
          from { opacity: 0; transform: scale(0.96); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
