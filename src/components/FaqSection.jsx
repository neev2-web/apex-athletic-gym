import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '../data/gymData';
import { DoubleChevron } from './BrandMark';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="mx-auto max-w-[1280px] px-3 pt-6 sm:px-6 lg:px-8">
      <div className="rounded-[24px] bg-dark-surface-container-low p-6 sm:p-10 lg:p-14 border border-dark-outline-variant/60">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-3">
            <DoubleChevron />
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.98] text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-dark-on-surface-variant">
              Everything you need to know before stepping onto the floor.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-[18px] border transition-colors ${
                    isOpen
                      ? 'border-volt/60 bg-dark-surface-container-high'
                      : 'border-dark-outline-variant bg-dark-surface-container hover:border-dark-outline'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="font-semibold text-sm sm:text-base text-white">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen ? 'bg-volt text-on-volt' : 'bg-dark-surface-container-low text-volt'
                      }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-dark-on-surface-variant">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
