import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gymData';
import { DoubleChevron } from './BrandMark';

const FILTERS = ['All', 'Floor', 'Classes', 'Recovery'];

export default function GallerySection() {
  const [filter, setFilter] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const items =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === filter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % items.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, items.length]);

  return (
    <section id="gallery" className="mx-auto max-w-[1280px] px-3 pt-6 sm:px-6 lg:px-8">
      <div className="rounded-[24px] bg-dark-surface-container-low p-6 sm:p-10 lg:p-14 border border-dark-outline-variant/60">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-3">
            <DoubleChevron />
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.98] text-white">
              Inside The Club
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setFilter(cat);
                  setLightboxIdx(null);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  filter === cat
                    ? 'bg-volt text-on-volt'
                    : 'bg-dark-surface-container-high text-dark-on-surface-variant hover:text-white border border-dark-outline-variant'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <button
              key={item.src}
              onClick={() => setLightboxIdx(idx)}
              className="group relative h-64 overflow-hidden rounded-[20px] bg-dark-surface-container-high text-left focus:outline-none focus:ring-2 focus:ring-volt"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-volt">
                    {item.category}
                  </span>
                  <h3 className="font-display text-xl font-bold uppercase text-white">
                    {item.title}
                  </h3>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-on-surface-white transition-colors group-hover:bg-volt">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && items[lightboxIdx] && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            onClick={() => setLightboxIdx(null)}
            aria-label="Close gallery"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-volt hover:text-on-volt"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((i) => (i - 1 + items.length) % items.length);
            }}
            aria-label="Previous image"
            className="absolute left-4 sm:left-8 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-volt hover:text-on-volt"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={items[lightboxIdx].src}
              alt={items[lightboxIdx].title}
              className="max-h-[78vh] w-full rounded-[20px] object-contain"
            />
            <div className="mt-4 flex items-center justify-between text-white">
              <div>
                <p className="font-mono text-xs uppercase text-volt">
                  {items[lightboxIdx].category}
                </p>
                <p className="font-display text-2xl font-bold uppercase">
                  {items[lightboxIdx].title}
                </p>
              </div>
              <span className="font-mono text-xs text-dark-on-surface-variant tabular-nums">
                {lightboxIdx + 1} / {items.length}
              </span>
            </div>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((i) => (i + 1) % items.length);
            }}
            aria-label="Next image"
            className="absolute right-4 sm:right-8 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-volt hover:text-on-volt"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
