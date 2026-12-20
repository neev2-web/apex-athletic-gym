import React, { useState } from 'react';
import { FACILITIES } from '../data/gymData';
import { DoubleChevron } from './BrandMark';
import { Check } from 'lucide-react';

export default function FacilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = FACILITIES[activeIndex];

  return (
    <section id="facilities" className="mx-auto max-w-[1280px] px-3 pt-6 sm:px-6 lg:px-8">
      <div className="rounded-[24px] bg-dark-surface-container-low p-6 sm:p-10 lg:p-14 border border-dark-outline-variant/60">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-3">
            <DoubleChevron />
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.98] text-white">
              Three Dedicated Performance Zones
            </h2>
          </div>
          <p className="max-w-sm text-sm text-dark-on-surface-variant">
            Every square foot is purpose-built to separate heavy lifting, metabolic conditioning, and recovery.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Zone Selector List */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {FACILITIES.map((zone, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={zone.number}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full rounded-[20px] p-5 text-left transition-all duration-200 border ${
                    isActive
                      ? 'bg-volt text-on-volt border-volt'
                      : 'bg-dark-surface-container-high text-white border-dark-outline-variant hover:border-volt/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span
                        className={`font-mono text-xs font-semibold uppercase tracking-widest ${
                          isActive ? 'text-on-volt/70' : 'text-volt'
                        }`}
                      >
                        Zone {zone.number}
                      </span>
                      <h3 className="font-display text-2xl font-bold uppercase mt-1">
                        {zone.title}
                      </h3>
                      <p
                        className={`text-xs font-medium mt-0.5 ${
                          isActive ? 'text-on-volt/80' : 'text-dark-on-surface-variant'
                        }`}
                      >
                        {zone.subtitle}
                      </p>
                    </div>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${
                        isActive ? 'bg-on-volt text-volt' : 'bg-dark-surface-container-low text-dark-on-surface-variant'
                      }`}
                    >
                      {zone.number}
                    </span>
                  </div>
                  {isActive && (
                    <p className="mt-3 text-sm leading-relaxed text-on-volt/90">
                      {zone.description}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Zone Visual Showcase */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[380px] sm:min-h-[430px] overflow-hidden rounded-[22px] bg-dark-surface-container-high">
              <img
                key={current.image}
                src={current.image}
                alt={current.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-volt">
                    {current.number}. {current.subtitle}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white mt-1">
                    {current.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {current.specs.map((spec) => (
                    <span
                      key={spec}
                      className="inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md border border-white/15"
                    >
                      <Check className="h-3 w-3 text-volt" />
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
