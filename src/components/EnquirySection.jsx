import React, { useState, useEffect } from 'react';
import { CheckCircle2, Calendar, Sparkles, ArrowRight, ShieldCheck, Users } from 'lucide-react';
import { MEMBERSHIP_PLANS, TRAINERS } from '../data/gymData';
import { DoubleChevron } from './BrandMark';
import { submitEnquiry } from '../lib/api';

const PLAN_OPTIONS = [
  'Free 7-Day Trial',
  ...MEMBERSHIP_PLANS.map((p) => p.name),
];

function generateReferenceId() {
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return `APX-${String(arr[0] % 900000 + 100000)}`;
  }
  return `APX-${String(Date.now()).slice(-6)}`;
}

// Accepts Indian mobile numbers (+91 / 10 digits starting with 6-9) OR valid international formats (7-15 digits)
function isValidPhone(raw) {
  const digits = raw.replace(/\D/g, '');
  if (/^(\+?91)?[6-9]\d{9}$/.test(raw.replace(/[\s\-()]/g, ''))) return true;
  return digits.length >= 10 && digits.length <= 15;
}

export default function EnquirySection({ selectedPlan, preselectedTrainer, prefilledNote }) {
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    plan: selectedPlan || 'Premium',
    trainer: preselectedTrainer || 'No preference',
    joinDate: tomorrow,
    membersCount: 1,
    goal: 'Build Strength & Muscle',
    notes: prefilledNote || '',
    botcheck: '',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitMode, setSubmitMode] = useState('demo');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);

  useEffect(() => {
    if (selectedPlan) {
      setForm((prev) => ({
        ...prev,
        plan: selectedPlan,
        membersCount: selectedPlan === 'Family' ? Math.max(2, prev.membersCount) : 1,
      }));
      setSubmittedRef(null);
    }
  }, [selectedPlan]);

  useEffect(() => {
    if (preselectedTrainer) {
      setForm((prev) => ({ ...prev, trainer: preselectedTrainer }));
      setSubmittedRef(null);
    }
  }, [preselectedTrainer]);

  useEffect(() => {
    if (prefilledNote) {
      setForm((prev) => ({ ...prev, notes: prefilledNote }));
      setSubmittedRef(null);
    }
  }, [prefilledNote]);

  const validate = () => {
    const next = {};
    const name = form.fullName.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();

    if (name.length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!isValidPhone(phone)) {
      next.phone = 'Enter a valid 10-digit mobile number (e.g. +91 98765 43210 or +1 212 555 0148).';
    }
    if (!form.joinDate) {
      next.joinDate = 'Please select a preferred joining date.';
    } else if (form.joinDate < today) {
      next.joinDate = 'Joining date cannot be in the past.';
    }
    if (form.plan === 'Family' && (form.membersCount < 2 || form.membersCount > 4)) {
      next.membersCount = 'Family membership covers between 2 and 4 members.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || submittedRef) return;
    if (!validate()) return;

    const refId = generateReferenceId();
    setSubmitError('');
    setIsSubmitting(true);

    try {
      const result = await submitEnquiry({
        reference_id: refId,
        plan: form.plan,
        full_name: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        preferred_join_date: form.joinDate,
        family_members: form.plan === 'Family' ? form.membersCount : 1,
        primary_goal: form.goal,
        preferred_trainer: form.trainer,
        notes: form.notes.trim() || 'None',
        botcheck: form.botcheck,
      });
      setSubmitMode(result.mode);
      setSubmittedRef(refId);
    } catch (err) {
      setSubmitError(err.message || 'Could not submit your enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="enquiry" className="mx-auto max-w-[1280px] px-3 pt-6 sm:px-6 lg:px-8">
      <div className="rounded-[24px] bg-dark-surface-container-low p-6 sm:p-10 lg:p-14 border border-dark-outline-variant/60">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left Pitch */}
          <div className="lg:col-span-5 space-y-6">
            <DoubleChevron />
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.96] text-white">
              Start Your <span className="text-volt">Membership</span>
              <br />
              Or Free Trial Today
            </h2>
            <p className="text-sm leading-relaxed text-dark-on-surface-variant">
              Select your preferred plan, pick a joining date, and optionally request a coach. Our membership advisor will confirm your onboarding session within 2 business hours.
            </p>

            <div className="space-y-3 pt-2">
              {[
                {
                  icon: Sparkles,
                  title: 'Complimentary Movement Screening',
                  desc: '30-minute kinetic & strength assessment on day one.',
                },
                {
                  icon: Calendar,
                  title: 'Flexible Start Date',
                  desc: 'Lock in today’s rate and activate whenever you’re ready.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Zero Hidden Fees',
                  desc: 'Transparent monthly billing with no lock-in contracts.',
                },
              ].map((perk) => (
                <div
                  key={perk.title}
                  className="flex items-start gap-3 rounded-2xl bg-dark-surface-container-high/70 border border-dark-outline-variant p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-volt/15 text-volt">
                    <perk.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{perk.title}</p>
                    <p className="text-xs text-dark-on-surface-variant mt-0.5">{perk.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[22px] bg-dark-surface-container-high border border-dark-outline-variant p-6 sm:p-8">
              {submittedRef ? (
                <div role="status" aria-live="polite" className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-volt text-on-volt">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <p className="font-mono text-xs uppercase tracking-widest text-volt">
                    Enquiry Received • {submittedRef}
                  </p>
                  <h3 className="font-display text-3xl font-bold uppercase text-white">
                    Welcome to APEX, {form.fullName.trim().split(/\s+/)[0]}!
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-dark-on-surface-variant">
                    {submitMode === 'supabase' || submitMode === 'live' ? (
                      <>
                        Your enquiry for the <strong className="text-white">{form.plan}</strong>
                        {form.plan === 'Family' ? ` (${form.membersCount} members)` : ''} starting{' '}
                        <strong className="text-white">{form.joinDate}</strong> has been saved to our database.
                      </>
                    ) : (
                      <>
                        Preview confirmation for <strong className="text-white">{form.plan}</strong>
                        {form.plan === 'Family' ? ` (${form.membersCount} members)` : ''} starting{' '}
                        <strong className="text-white">{form.joinDate}</strong>.
                      </>
                    )}
                  </p>
                  {submitMode === 'demo' && (
                    <p className="mx-auto max-w-sm text-[11px] text-dark-on-surface-variant/75">
                      Add <code className="text-volt">VITE_SUPABASE_URL</code> &amp; <code className="text-volt">VITE_SUPABASE_ANON_KEY</code> to <code className="text-volt">.env</code> to save enquiries live to Supabase.
                    </p>
                  )}
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setErrors({});
                      }}
                      className="rounded-full border border-dark-outline-variant bg-dark-surface-container-low px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:border-volt hover:text-volt"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-volt mb-2">
                      1. Select Plan or Pass
                    </span>
                    <div className="flex flex-wrap gap-2" role="group" aria-label="Select membership plan">
                      {PLAN_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={form.plan === opt}
                          onClick={() =>
                            setForm((f) => ({
                              ...f,
                              plan: opt,
                              membersCount: opt === 'Family' ? Math.max(2, f.membersCount) : 1,
                            }))
                          }
                          className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${form.plan === opt
                            ? 'bg-volt text-on-volt'
                            : 'bg-dark-surface-container-low text-dark-on-surface-variant border border-dark-outline-variant hover:text-white'
                            }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {form.plan === 'Family' && (
                    <div>
                      <label htmlFor="membersCount" className="flex items-center gap-1.5 text-xs font-medium text-dark-on-surface mb-1.5">
                        <Users className="h-3.5 w-3.5 text-volt" />
                        Number of Family Members (2–4) *
                      </label>
                      <select
                        id="membersCount"
                        value={form.membersCount}
                        onChange={(e) => setForm((f) => ({ ...f, membersCount: Number(e.target.value) }))}
                        aria-invalid={!!errors.membersCount}
                        className="w-full sm:w-48 rounded-xl border border-dark-outline-variant bg-dark-surface-container-low px-4 py-3 text-sm text-white focus:border-volt focus:outline-none"
                      >
                        <option value={2}>2 Members</option>
                        <option value={3}>3 Members</option>
                        <option value={4}>4 Members</option>
                      </select>
                      {errors.membersCount && (
                        <p className="mt-1 text-xs text-red-400">{errors.membersCount}</p>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-medium text-dark-on-surface mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        maxLength={80}
                        autoComplete="name"
                        placeholder="Alex Morgan"
                        value={form.fullName}
                        aria-invalid={!!errors.fullName}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                        className="w-full rounded-xl border border-dark-outline-variant bg-dark-surface-container-low px-4 py-3 text-sm text-white placeholder:text-dark-on-surface-variant/50 focus:border-volt focus:outline-none"
                      />
                      {errors.fullName && (
                        <p id="fullName-error" className="mt-1 text-xs text-red-400">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-medium text-dark-on-surface mb-1.5">
                        Mobile / Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        maxLength={20}
                        autoComplete="tel"
                        placeholder="+91 98765 43210 or +1 212 555 0148"
                        value={form.phone}
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                        className="w-full rounded-xl border border-dark-outline-variant bg-dark-surface-container-low px-4 py-3 text-sm text-white placeholder:text-dark-on-surface-variant/50 focus:border-volt focus:outline-none"
                      />
                      {errors.phone && (
                        <p id="phone-error" className="mt-1 text-xs text-red-400">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-dark-on-surface mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        maxLength={120}
                        autoComplete="email"
                        placeholder="alex@example.com"
                        value={form.email}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        className="w-full rounded-xl border border-dark-outline-variant bg-dark-surface-container-low px-4 py-3 text-sm text-white placeholder:text-dark-on-surface-variant/50 focus:border-volt focus:outline-none"
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1 text-xs text-red-400">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="joinDate" className="block text-xs font-medium text-dark-on-surface mb-1.5">
                        Preferred Joining Date *
                      </label>
                      <input
                        id="joinDate"
                        type="date"
                        required
                        min={today}
                        value={form.joinDate}
                        aria-invalid={!!errors.joinDate}
                        aria-describedby={errors.joinDate ? 'joinDate-error' : undefined}
                        onChange={(e) => setForm((f) => ({ ...f, joinDate: e.target.value }))}
                        className="w-full rounded-xl border border-dark-outline-variant bg-dark-surface-container-low px-4 py-3 text-sm text-white focus:border-volt focus:outline-none [color-scheme:dark]"
                      />
                      {errors.joinDate && (
                        <p id="joinDate-error" className="mt-1 text-xs text-red-400">{errors.joinDate}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="goal" className="block text-xs font-medium text-dark-on-surface mb-1.5">
                        Primary Fitness Goal
                      </label>
                      <select
                        id="goal"
                        value={form.goal}
                        onChange={(e) => setForm((f) => ({ ...f, goal: e.target.value }))}
                        className="w-full rounded-xl border border-dark-outline-variant bg-dark-surface-container-low px-4 py-3 text-sm text-white focus:border-volt focus:outline-none"
                      >
                        <option>Build Strength & Muscle</option>
                        <option>Fat Loss & Conditioning</option>
                        <option>Athletic Performance</option>
                        <option>Mobility & Longevity</option>
                        <option>General Fitness & Energy</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="trainer" className="block text-xs font-medium text-dark-on-surface mb-1.5">
                        Preferred Coach (Optional)
                      </label>
                      <select
                        id="trainer"
                        value={form.trainer}
                        onChange={(e) => setForm((f) => ({ ...f, trainer: e.target.value }))}
                        className="w-full rounded-xl border border-dark-outline-variant bg-dark-surface-container-low px-4 py-3 text-sm text-white focus:border-volt focus:outline-none"
                      >
                        <option>No preference</option>
                        {TRAINERS.map((t) => (
                          <option key={t.id} value={t.name}>
                            {t.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="notes" className="block text-xs font-medium text-dark-on-surface mb-1.5">
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      maxLength={500}
                      placeholder="Any injuries, schedule preferences, or questions..."
                      value={form.notes}
                      onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                      className="w-full rounded-xl border border-dark-outline-variant bg-dark-surface-container-low px-4 py-3 text-sm text-white placeholder:text-dark-on-surface-variant/50 focus:border-volt focus:outline-none resize-none"
                    />
                  </div>

                  <input
                    type="checkbox"
                    name="botcheck"
                    checked={!!form.botcheck}
                    onChange={(e) => setForm((f) => ({ ...f, botcheck: e.target.checked ? '1' : '' }))}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  {submitError && (
                    <div role="alert" className="rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-xs text-red-300">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-volt py-3.5 text-sm font-semibold uppercase tracking-wider text-on-volt transition-all duration-150 hover:bg-volt-bright active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Membership Enquiry'}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
