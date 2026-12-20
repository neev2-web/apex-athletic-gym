import React from 'react';
import {
  Dumbbell,
  Award,
  Flame,
  ShieldCheck,
  Clock,
  Activity,
  ArrowRight,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/gymData';
import { DoubleChevron, VoltButton } from './BrandMark';

const ICONS = { Dumbbell, Award, Flame, ShieldCheck, Clock, Activity };

export default function AboutSection({ onOpenEnquiry }) {
  return (
    <section id="about" className="mx-auto max-w-[1280px] px-3 pt-6 sm:px-6 lg:px-8">
      {/* Main Asymmetrical Editorial Band */}
      <div className="rounded-[24px] bg-dark-surface-container-low p-6 sm:p-10 lg:p-14 border border-dark-outline-variant/60">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <DoubleChevron />
              <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.98] text-white">
                About Us &
                <br />
                Personal Training
              </h2>
              <p className="text-sm leading-relaxed text-dark-on-surface-variant">
                Founded in 2018, APEX Athletic was engineered for people who expect more than rows of treadmills. We unite competition-grade strength equipment, accredited human-performance coaching, and restorative recovery under one roof.
              </p>
            </div>

            {/* WE OFFER dark highlight card (mirrors reference image) */}
            <div className="rounded-[20px] bg-dark-surface-container-high border border-dark-outline-variant p-6 max-w-xs">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-volt">
                Limited Offer
              </span>
              <h3 className="font-display text-2xl font-bold uppercase text-white mt-1.5">
                We Offer
              </h3>
              <p className="text-sm text-dark-on-surface-variant mt-1.5 mb-5">
                Complimentary personal training assessment & 7-day trial for all new members.
              </p>
              <button
                onClick={() => onOpenEnquiry('Free 7-Day Trial')}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-on-surface-white transition-colors hover:bg-volt"
              >
                <span>Sign up</span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-dark-surface-container-low text-volt">
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            </div>
          </div>

          {/* Center Tall Photo */}
          <div className="lg:col-span-4">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-[22px] bg-dark-surface-container-high">
              <img
                src="/images/about_training.jpg"
                alt="1-on-1 personal training session at APEX Athletic"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-black/65 p-4 backdrop-blur-md border border-white/10">
                <p className="font-mono text-[11px] uppercase tracking-wider text-volt">
                  1-on-1 Coaching
                </p>
                <p className="text-sm font-medium text-white mt-0.5">
                  Biomechanics-first guidance for beginners & competitive athletes.
                </p>
              </div>
            </div>
          </div>

          {/* Right Stacked Coach Card + CTA */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            <div className="relative overflow-hidden rounded-[22px] bg-dark-surface-container-high group">
              <img
                src="/images/team_trainers_card.jpg"
                alt="APEX Athletic certified coaching team"
                loading="lazy"
                decoding="async"
                className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-3 left-3 rounded-2xl bg-white px-4 py-3 text-on-surface-white shadow-lg">
                <p className="font-display text-2xl font-bold leading-none tabular-nums">+24</p>
                <p className="text-[11px] font-medium text-surface-white-muted mt-0.5">
                  Personal Trainers
                </p>
              </div>
              <a
                href="#trainers"
                aria-label="Meet the trainers"
                className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-on-surface-white transition-colors hover:bg-volt"
              >
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-dark-on-surface-variant">
                Every coaching plan starts with a full kinetic assessment, custom strength & cardio periodization, macro targets, and bi-weekly progress reviews so every hour on the floor compounds.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <VoltButton href="#programs">Explore Programs</VoltButton>
                <a
                  href="#trainers"
                  className="text-xs font-semibold uppercase tracking-wider text-volt hover:underline"
                >
                  Meet Coaches →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us Sub-Grid */}
        <div className="mt-14 pt-12 border-t border-dark-outline-variant/80">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-volt">
                Why Choose APEX
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white mt-1">
                Built To Outperform Standard Gyms
              </h3>
            </div>
            <p className="max-w-sm text-xs sm:text-sm text-dark-on-surface-variant">
              Six reasons thousands of members train with us year after year.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = ICONS[item.icon] || Dumbbell;
              return (
                <div
                  key={item.title}
                  className="group rounded-[18px] bg-dark-surface-container-high/70 border border-dark-outline-variant p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-volt/60"
                >
                  <div className="mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-volt/15 text-volt transition-colors group-hover:bg-volt group-hover:text-on-volt">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-display text-xl font-semibold uppercase text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-dark-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
