import React, { useState } from 'react';
import { Check, Minus, ArrowRight, ChevronDown } from 'lucide-react';
import { MEMBERSHIP_PLANS, COMPARISON_ROWS } from '../data/gymData';
import { DoubleChevron } from './BrandMark';

export default function MembershipSection({ selectedPlan, onSelectPlan }) {
  const [annual, setAnnual] = useState(false);
  const [showCompare, setShowCompare] = useState(false);

  const renderCell = (value) => {
    if (value === true) {
      return (
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-volt text-on-volt">
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
      );
    }
    if (value === false) {
      return <Minus className="mx-auto h-4 w-4 text-dark-outline" />;
    }
    return <span className="text-xs font-medium text-white">{value}</span>;
  };

  return (
    <section id="membership" className="mx-auto max-w-[1280px] px-3 pt-6 sm:px-6 lg:px-8">
      <div className="rounded-[24px] bg-dark-surface-container-low p-6 sm:p-10 lg:p-14 border border-dark-outline-variant/60">
        {/* Header — asymmetrical like reference image */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="flex items-center gap-4">
            <DoubleChevron />
            {/* Billing Toggle */}
            <div className="inline-flex items-center rounded-full bg-dark-surface-container-high p-1 border border-dark-outline-variant">
              <button
                onClick={() => setAnnual(false)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  !annual ? 'bg-volt text-on-volt' : 'text-dark-on-surface-variant hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  annual ? 'bg-volt text-on-volt' : 'text-dark-on-surface-variant hover:text-white'
                }`}
              >
                Annual
                <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase ${annual ? 'bg-on-volt text-volt' : 'bg-volt/20 text-volt'}`}>
                  -20%
                </span>
              </button>
            </div>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.98] text-white lg:text-right">
            Flexible Membership Plans
            <br />
            <span className="text-volt">To Suit Your Lifestyle</span>
          </h2>
        </div>

        {/* 4 Tier Cards — Flagship White Premium Card matching reference */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice;
            const isSelected = selectedPlan === plan.id;
            const isWhite = plan.featured;

            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-[22px] p-6 transition-all duration-200 hover:-translate-y-1 ${
                  isWhite
                    ? 'bg-white text-on-surface-white shadow-2xl ring-2 ring-volt'
                    : isSelected
                    ? 'bg-dark-surface-container-high text-white border-2 border-volt'
                    : 'bg-dark-surface-container-high text-white border border-dark-outline-variant hover:border-volt/50'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold uppercase">{plan.name}</h3>
                    {plan.badge && (
                      <span
                        className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                          isWhite ? 'bg-on-volt text-volt' : 'bg-volt/15 text-volt'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-1 tabular-nums">
                    <span className="font-display text-5xl font-bold leading-none">${price}</span>
                    <span className={`text-xs font-medium ${isWhite ? 'text-surface-white-muted' : 'text-dark-on-surface-variant'}`}>
                      /month
                    </span>
                  </div>
                  {annual && (
                    <p className={`mt-1 text-[11px] font-mono ${isWhite ? 'text-emerald-700' : 'text-volt'}`}>
                      Billed annually • Save ${(plan.monthlyPrice - plan.annualPrice) * 12}/yr
                    </p>
                  )}

                  <p className={`mt-3 text-xs leading-relaxed ${isWhite ? 'text-surface-white-muted' : 'text-dark-on-surface-variant'}`}>
                    {plan.tagline}
                  </p>

                  <button
                    onClick={() => onSelectPlan(plan.id)}
                    className={`group mt-5 flex w-full items-center justify-between rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all duration-150 ${
                      isWhite
                        ? 'bg-volt text-on-volt hover:bg-volt-bright'
                        : 'bg-dark-surface-container-low text-white hover:bg-volt hover:text-on-volt border border-dark-outline-variant'
                    }`}
                  >
                    <span>{isSelected ? 'Selected Plan' : `Select ${plan.name}`}</span>
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full ${
                        isWhite ? 'bg-on-volt text-volt' : 'bg-volt text-on-volt'
                      }`}
                    >
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </button>

                  <ul className="mt-6 space-y-2.5 border-t pt-5 border-current/10">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs leading-snug">
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                            isWhite ? 'bg-on-volt text-volt' : 'bg-volt/20 text-volt'
                          }`}
                        >
                          <Check className="h-2.5 w-2.5" strokeWidth={3} />
                        </span>
                        <span className={isWhite ? 'text-on-surface-white/90' : 'text-dark-on-surface/90'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Collapsible Comparison Matrix */}
        <div className="mt-8 flex flex-col items-center">
          <button
            onClick={() => setShowCompare((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-dark-outline-variant bg-dark-surface-container-high px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-volt hover:text-volt"
          >
            <span>{showCompare ? 'Hide Plan Comparison' : 'Compare All Plans Side-by-Side'}</span>
            <ChevronDown className={`h-4 w-4 transition-transform ${showCompare ? 'rotate-180' : ''}`} />
          </button>

          {showCompare && (
            <div className="mt-6 w-full overflow-x-auto rounded-[20px] bg-dark-surface-container border border-dark-outline-variant p-4 sm:p-6">
              <table className="w-full min-w-[640px] text-center text-sm">
                <thead>
                  <tr className="border-b border-dark-outline-variant font-display text-lg uppercase text-white">
                    <th className="py-3 pr-4 text-left">Feature</th>
                    <th className="py-3 px-3">Basic</th>
                    <th className="py-3 px-3">Advanced</th>
                    <th className="py-3 px-3 text-volt">Premium</th>
                    <th className="py-3 px-3">Family</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-outline-variant/60">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.label} className="hover:bg-dark-surface-container-high/40">
                      <td className="py-3.5 pr-4 text-left text-xs font-medium text-dark-on-surface">
                        {row.label}
                      </td>
                      <td className="py-3.5 px-3">{renderCell(row.basic)}</td>
                      <td className="py-3.5 px-3">{renderCell(row.advanced)}</td>
                      <td className="py-3.5 px-3 bg-volt/5">{renderCell(row.premium)}</td>
                      <td className="py-3.5 px-3">{renderCell(row.family)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
