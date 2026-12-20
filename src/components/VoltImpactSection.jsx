import React, { useEffect, useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { STATS, TESTIMONIALS } from '../data/gymData';
import { DoubleChevron } from './BrandMark';

function CountUp({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 1200;
          const start = performance.now();
          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function VoltImpactSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setActive((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section id="testimonials" className="mx-auto max-w-[1280px] px-3 pt-6 sm:px-6 lg:px-8">
      {/* Signature Volt Yellow Band matching reference image & Stitch design */}
      <div className="rounded-[24px] bg-volt p-6 text-on-volt sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          {/* Left Header & Controls */}
          <div className="lg:col-span-4 space-y-4">
            <DoubleChevron variant="dark" />
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.95] text-on-volt">
              Success Stories
            </h2>
            <p className="text-sm leading-relaxed text-on-volt/80">
              Real members, measurable strength gains, and lasting habits built inside APEX Athletic.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-on-volt text-volt transition-transform hover:scale-105 active:scale-95"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-on-volt text-volt transition-transform hover:scale-105 active:scale-95"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <span className="ml-2 font-mono text-xs font-semibold tabular-nums text-on-volt/75">
                0{active + 1} / 0{TESTIMONIALS.length}
              </span>
            </div>
          </div>

          {/* Right Testimonial Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[TESTIMONIALS[active], TESTIMONIALS[(active + 1) % TESTIMONIALS.length]].map(
              (story) => (
                <article
                  key={story.id}
                  className="flex flex-col overflow-hidden rounded-[20px] bg-white text-on-surface-white shadow-lg"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={story.image}
                      alt={story.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase text-on-surface-white shadow">
                      {story.tag}
                    </span>
                    <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-black/70 px-3 py-1.5 backdrop-blur-md">
                      <p className="font-mono text-[11px] font-semibold text-volt">
                        {story.achievement}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-0.5 text-amber-500 mb-2">
                        {Array.from({ length: story.rating }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <Quote className="h-5 w-5 text-volt mb-1.5" />
                      <p className="text-xs leading-relaxed text-on-surface-white/85">
                        {story.quote}
                      </p>
                    </div>
                    <div className="mt-4 border-t border-black/10 pt-3">
                      <p className="font-display text-lg font-bold uppercase leading-none">
                        {story.name}
                      </p>
                      <p className="text-[11px] text-surface-white-muted mt-0.5">
                        {story.memberSince}
                      </p>
                    </div>
                  </div>
                </article>
              )
            )}
          </div>
        </div>

        {/* 4 Pale-Volt Metric Tiles (mirrors reference image exactly) */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[18px] bg-volt-pale p-5 text-on-volt-pale transition-transform duration-150 hover:-translate-y-0.5"
            >
              <p className="font-display text-4xl sm:text-5xl font-bold leading-none tracking-tight">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 font-semibold text-sm text-on-volt-pale">{stat.label}</p>
              <p className="mt-0.5 text-xs text-on-volt-pale/75">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
