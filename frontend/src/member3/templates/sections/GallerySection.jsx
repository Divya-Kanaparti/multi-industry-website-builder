import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import SafeImage from '../../components/templates/SafeImage';
import ImageLightbox from '../../components/templates/ImageLightbox';

export default function GallerySection({
  gallery = [],
  theme,
  variant = 'professional',
  mode = 'public',
}) {
  const [activeIndex, setActiveIndex] = useState(null);

  if (!Array.isArray(gallery) || gallery.length === 0) return null;

  const gridClass =
    gallery.length === 1
      ? 'grid-cols-1 max-w-2xl'
      : gallery.length === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  const handleOpen = (idx) => {
    if (mode === 'thumbnail') return;
    setActiveIndex(idx);
  };

  return (
    <section
      id="gallery"
      className="py-14 sm:py-20"
      style={{ backgroundColor: 'var(--site-surface)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span
            className="text-xs font-semibold uppercase tracking-[0.18em]"
            style={{ color: 'var(--site-accent)' }}
          >
            Visual Tour
          </span>
          <h2 className="site-heading mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            {theme.terminology.galleryHeading}
          </h2>
        </div>

        <div className={`mt-10 grid gap-5 ${gridClass}`}>
          {gallery.map((item, idx) => (
            <button
              key={item.id || `gallery-${idx}`}
              type="button"
              onClick={() => handleOpen(idx)}
              aria-label={`Enlarge ${item.alt}`}
              className="group relative overflow-hidden rounded-xl border text-left focus:outline-none focus:ring-2"
              style={{ borderColor: 'var(--site-border)' }}
            >
              <SafeImage
                src={item.imageUrl}
                alt={item.alt}
                className={`h-56 w-full transition duration-300 ${
                  variant === 'premium' ? 'group-hover:scale-105' : 'group-hover:opacity-95'
                }`}
              />
              <span
                className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/70 text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"
                aria-hidden="true"
              >
                <Maximize2 className="h-4 w-4" />
              </span>
            </button>
          ))}
        </div>
      </div>

      <ImageLightbox
        images={gallery}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onPrev={() =>
          setActiveIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1))
        }
        onNext={() =>
          setActiveIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1))
        }
      />
    </section>
  );
}
