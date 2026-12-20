import React from 'react';
import { MapPin, Clock, Sparkles, ArrowRight, Play } from 'lucide-react';
import { BRAND } from '../data/gymData';
import { VoltButton } from './BrandMark';

export default function HeroSection({ onOpenEnquiry }) {
  return (
    <section id="home" className="mx-auto max-w-[1280px] px-3 pt-20 sm:px-6 sm:pt-24 lg:px-8">
      <div className="relative overflow-hidden rounded-[24px] sm:rounded-[30px] min-h-[580px] sm:min-h-[650px] lg:min-h-[700px] flex flex-col justify-between bg-dark-surface-container-low">
        {/* Background Image */}
        <img
          src="/images/hero_gym.jpg"
          alt="APEX Athletic main training floor with athlete and personal coach"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Editorial dark gradient scrims */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E0E0C]/92 via-[#0E0E0C]/65 to-[#0E0E0C]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0C]/90 via-transparent to-[#0E0E0C]/35" />

        {/* Top status chip */}
        <div className="relative z-10 flex items-center justify-between p-6 sm:p-10 lg:p-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-volt animate-pulse" />
            <span>Open Now • {BRAND.hoursWeekday}</span>
          </div>
          <a
            href="#gallery"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-volt hover:text-volt"
          >
            <Play className="h-3 w-3 fill-current" />
            <span>Tour Facility</span>
          </a>
        </div>

        {/* Main Hero Content */}
        <div className="relative z-10 grid grid-cols-1 items-end gap-8 p-6 pb-8 sm:p-10 sm:pb-12 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-7 space-y-6 animate-fade-up">
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-volt">
              <Sparkles className="h-3.5 w-3.5" />
              {BRAND.tagline}
            </p>
            <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[76px] font-bold uppercase leading-[0.94] tracking-[-0.02em] text-white">
              Your Strength
              <br />
              Journey <span className="text-volt">Begins Here</span>
            </h1>
            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-dark-on-surface/85">
              State-of-the-art calibrated strength halls, elite 1-on-1 coaches, metabolic turf conditioning, and a contrast recovery lounge—built to unlock your peak output at any starting point.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <VoltButton onClick={() => onOpenEnquiry('Free 7-Day Trial')}>
                Join Now
              </VoltButton>
              <a
                href="#programs"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-volt hover:text-volt"
              >
                Explore Programs
              </a>
            </div>
          </div>

          {/* Floating editorial quick-pass card (reference-inspired white card) */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="w-full max-w-xs rounded-[20px] bg-white p-5 text-on-surface-white shadow-2xl">
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-surface-white-muted">
                    Ready to get started?
                  </p>
                  <h2 className="font-display text-2xl font-bold uppercase leading-tight mt-0.5">
                    7-Day Free Trial
                  </h2>
                </div>
                <span className="rounded-full bg-volt px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-on-volt">
                  Free
                </span>
              </div>
              <p className="text-xs leading-relaxed text-surface-white-muted mb-4">
                Full floor access, 2 group workouts, and a 30-minute movement screening with a certified coach.
              </p>
              <button
                onClick={() => onOpenEnquiry('Free 7-Day Trial')}
                className="group flex w-full items-center justify-between rounded-xl bg-dark-surface-container-low px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-volt hover:text-on-volt"
              >
                <span>Claim Your Pass</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar with address */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-black/40 px-6 py-3.5 text-xs text-dark-on-surface/80 backdrop-blur-md sm:px-10 lg:px-12">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-volt shrink-0" />
            <span>{BRAND.address}</span>
          </div>
          <div className="flex items-center gap-4 tabular-nums">
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-volt" />
              {BRAND.hoursShort}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
