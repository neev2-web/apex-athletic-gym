import React, { useState, useEffect } from 'react';
import { Clock, Flame, Calendar, Check, ArrowRight } from 'lucide-react';
import { PROGRAMS, CLASS_SCHEDULE } from '../data/gymData';
import { DoubleChevron } from './BrandMark';
import { fetchTodayClassCounts, reserveClassSpot } from '../lib/api';

const CATEGORIES = ['All', 'Strength', 'Conditioning', 'Coaching', 'Group'];

export default function ProgramsSection({ onOpenEnquiry }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [showSchedule, setShowSchedule] = useState(false);
  const [bookedClasses, setBookedClasses] = useState({});
  const [dbCounts, setDbCounts] = useState({});

  useEffect(() => {
    if (!showSchedule) return;
    fetchTodayClassCounts().then(setDbCounts).catch(() => {});
  }, [showSchedule]);

  const filtered =
    activeCategory === 'All'
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.category === activeCategory);

  const toggleBook = async (idx, cls) => {
    if (bookedClasses[idx]) return;
    setBookedClasses((prev) => ({ ...prev, [idx]: true }));
    try {
      await reserveClassSpot({ classTime: cls.time, className: cls.name });
      setDbCounts((prev) => ({
        ...prev,
        [`${cls.time}-${cls.name}`]: (prev[`${cls.time}-${cls.name}`] || 0) + 1,
      }));
    } catch {
      setBookedClasses((prev) => ({ ...prev, [idx]: false }));
    }
  };

  return (
    <section id="programs" className="mx-auto max-w-[1280px] px-3 pt-6 sm:px-6 lg:px-8">
      <div className="rounded-[24px] bg-dark-surface-container-low p-6 sm:p-10 lg:p-14 border border-dark-outline-variant/60">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3">
            <DoubleChevron />
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.98] text-white">
              Our Training Programs
            </h2>
            <p className="max-w-xl text-sm text-dark-on-surface-variant">
              Six specialized disciplines tailored for first-time lifters, everyday athletes, and competitive performers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-150 ${
                  activeCategory === cat
                    ? 'bg-volt text-on-volt'
                    : 'bg-dark-surface-container-high text-dark-on-surface-variant hover:text-white border border-dark-outline-variant'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((program) => (
            <article
              key={program.id}
              className="group flex flex-col overflow-hidden rounded-[22px] bg-dark-surface-container-high border border-dark-outline-variant transition-all duration-200 hover:-translate-y-1 hover:border-volt/70"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container-high via-transparent to-transparent" />
                <span className="absolute top-3 left-3 rounded-full bg-black/70 px-3 py-1 font-mono text-[11px] font-medium uppercase text-volt backdrop-blur-md">
                  {program.category}
                </span>
                <span className="absolute top-3 right-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase text-on-surface-white">
                  {program.level}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase text-white group-hover:text-volt transition-colors">
                    {program.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-[11px] text-dark-on-surface-variant tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-volt" /> {program.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Flame className="h-3 w-3 text-volt" /> {program.calories}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-dark-on-surface-variant">
                    {program.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {program.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs text-dark-on-surface/90">
                        <span className="h-1.5 w-1.5 rounded-full bg-volt shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onOpenEnquiry('Free 7-Day Trial', `Interested in: ${program.title}`)}
                  className="mt-6 flex items-center justify-between border-t border-dark-outline-variant pt-4 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:text-volt"
                >
                  <span>Try This Program</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Daily Class Schedule Toggle */}
        <div className="mt-10 rounded-[20px] bg-dark-surface-container border border-dark-outline-variant p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-volt text-on-volt">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold uppercase text-white">
                  Daily Group Class Schedule
                </h3>
                <p className="text-xs text-dark-on-surface-variant">
                  Reserve a spot in today’s capped 16-athlete studio sessions.
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowSchedule((s) => !s)}
              className="rounded-full border border-volt/50 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-volt transition-colors hover:bg-volt hover:text-on-volt"
            >
              {showSchedule ? 'Hide Schedule' : 'View Today’s Classes'}
            </button>
          </div>

          {showSchedule && (
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead>
                  <tr className="border-b border-dark-outline-variant font-mono text-[11px] uppercase tracking-wider text-dark-on-surface-variant">
                    <th className="py-3 pr-4">Time</th>
                    <th className="py-3 pr-4">Class</th>
                    <th className="py-3 pr-4">Coach</th>
                    <th className="py-3 pr-4">Zone</th>
                    <th className="py-3 pr-4">Spots</th>
                    <th className="py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-outline-variant/60">
                  {CLASS_SCHEDULE.map((cls, idx) => {
                    const booked = !!bookedClasses[idx];
                    const dbReserved = dbCounts[`${cls.time}-${cls.name}`] || 0;
                    const spotsLeft = Math.max(0, cls.spots - dbReserved);
                    return (
                      <tr key={cls.time + cls.name} className="hover:bg-dark-surface-container-high/50">
                        <td className="py-3.5 pr-4 font-mono text-volt tabular-nums">{cls.time}</td>
                        <td className="py-3.5 pr-4 font-semibold text-white">{cls.name}</td>
                        <td className="py-3.5 pr-4 text-dark-on-surface-variant">{cls.coach}</td>
                        <td className="py-3.5 pr-4 text-dark-on-surface-variant">{cls.zone}</td>
                        <td className="py-3.5 pr-4 font-mono text-xs tabular-nums">
                          <span className={spotsLeft <= 2 ? 'text-volt' : 'text-dark-on-surface-variant'}>
                            {spotsLeft} left
                          </span>
                        </td>
                        <td className="py-3.5 text-right">
                          <button
                            type="button"
                            disabled={booked || spotsLeft === 0}
                            onClick={() => toggleBook(idx, cls)}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors disabled:opacity-70 ${
                              booked
                                ? 'bg-volt/20 text-volt border border-volt/40'
                                : 'bg-white text-on-surface-white hover:bg-volt'
                            }`}
                          >
                            {booked ? (
                              <>
                                <Check className="h-3.5 w-3.5" /> Reserved
                              </>
                            ) : spotsLeft === 0 ? (
                              'Full'
                            ) : (
                              'Reserve'
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
