import React, { useState, useEffect } from 'react';
import { Award, X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { TRAINERS } from '../data/gymData';
import { DoubleChevron, VoltButton } from './BrandMark';

export default function TrainersSection({ onBookTrainer }) {
  const [activeTrainer, setActiveTrainer] = useState(null);

  useEffect(() => {
    if (!activeTrainer) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveTrainer(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeTrainer]);

  return (
    <section id="trainers" className="mx-auto max-w-[1280px] px-3 pt-6 sm:px-6 lg:px-8">
      <div className="rounded-[24px] bg-dark-surface-container-low p-6 sm:p-10 lg:p-14 border border-dark-outline-variant/60">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-3">
            <DoubleChevron />
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.98] text-white">
              Elite Coaching Roster
            </h2>
          </div>
          <p className="max-w-sm text-sm text-dark-on-surface-variant">
            Click any coach to view credentials, specialties, and reserve a 1-on-1 intro session.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TRAINERS.map((trainer) => (
            <article
              key={trainer.id}
              role="button"
              tabIndex={0}
              aria-label={`View profile for ${trainer.name}`}
              onClick={() => setActiveTrainer(trainer)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveTrainer(trainer);
                }
              }}
              className="group cursor-pointer overflow-hidden rounded-[22px] bg-dark-surface-container-high border border-dark-outline-variant transition-all duration-200 hover:-translate-y-1 hover:border-volt focus:outline-none focus:ring-2 focus:ring-volt"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container-high via-transparent to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-black/70 px-3 py-1 font-mono text-[11px] font-medium text-volt backdrop-blur-md">
                  {trainer.experience}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-display text-2xl font-bold uppercase text-white group-hover:text-volt transition-colors">
                  {trainer.name}
                </h3>
                <p className="text-xs font-medium text-volt mt-0.5">{trainer.role}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {trainer.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-full bg-dark-surface-container-low border border-dark-outline-variant px-2.5 py-1 text-[11px] text-dark-on-surface-variant"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-dark-outline-variant pt-4 text-xs font-semibold uppercase tracking-wider text-white group-hover:text-volt transition-colors">
                  <span>View Profile</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Trainer Profile Modal */}
      {activeTrainer && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveTrainer(null)}
        >
          <div
            className="relative grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-[24px] bg-dark-surface-container-low border border-dark-outline-variant md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveTrainer(null)}
              aria-label="Close trainer profile"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white hover:bg-volt hover:text-on-volt"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="md:col-span-5 h-64 md:h-auto">
              <img
                src={activeTrainer.image}
                alt={activeTrainer.name}
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-volt">
                  {activeTrainer.experience} • {activeTrainer.clients}
                </p>
                <h3 className="font-display text-3xl font-bold uppercase text-white mt-1">
                  {activeTrainer.name}
                </h3>
                <p className="text-sm font-medium text-dark-on-surface-variant">
                  {activeTrainer.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-dark-on-surface/90">
                  {activeTrainer.bio}
                </p>

                <div className="mt-5 space-y-2">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-volt">
                    <Award className="h-3.5 w-3.5" /> Certifications
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeTrainer.certifications.map((cert) => (
                      <span
                        key={cert}
                        className="inline-flex items-center gap-1 rounded-full bg-dark-surface-container-high border border-dark-outline-variant px-3 py-1 text-xs text-white"
                      >
                        <CheckCircle2 className="h-3 w-3 text-volt" />
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <VoltButton
                onClick={() => {
                  const name = activeTrainer.name;
                  setActiveTrainer(null);
                  onBookTrainer(name);
                }}
                className="w-full"
              >
                Book Session with {activeTrainer.name.split(' ')[0]}
              </VoltButton>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
