import React from 'react';
import { DoubleChevron } from './BrandMark';

export default function PageBanner({ eyebrow, title, highlight, description, image, imageAlt, children }) {
  return (
    <section className="mx-auto max-w-[1280px] px-3 pt-20 sm:px-6 sm:pt-24 lg:px-8">
      <div className="relative overflow-hidden rounded-[24px] sm:rounded-[30px] bg-dark-surface-container-low border border-dark-outline-variant/60 p-6 sm:p-10 lg:p-14 min-h-[300px] flex flex-col justify-between">
        {image && (
          <>
            <img
              src={image}
              alt={imageAlt || title}
              className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0E0E0C]/95 via-[#0E0E0C]/85 to-[#0E0E0C]/55" />
          </>
        )}
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex items-center gap-3">
            <DoubleChevron />
            {eyebrow && (
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-volt">
                {eyebrow}
              </span>
            )}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.95] text-white">
            {title} {highlight && <span className="text-volt">{highlight}</span>}
          </h1>
          {description && (
            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-dark-on-surface/85">
              {description}
            </p>
          )}
          {children && <div className="pt-2">{children}</div>}
        </div>
      </div>
    </section>
  );
}
