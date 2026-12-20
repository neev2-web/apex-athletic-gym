import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUp,
  Check,
  Instagram,
  Youtube,
  Facebook,
  MessageCircle,
} from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/gymData';
import { ApexLogo } from './BrandMark';
import { subscribeNewsletter } from '../lib/api';

export default function ContactFooter({ onNavigate, onOpenEnquiry }) {
  const [email, setEmail] = useState('');
  const [subError, setSubError] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subMode, setSubMode] = useState('demo');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (isSubscribing) return;
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleaned)) {
      setSubError('Please enter a valid email address.');
      return;
    }
    setSubError('');
    setIsSubscribing(true);
    try {
      const result = await subscribeNewsletter(cleaned);
      setSubMode(result.mode);
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      setSubError(err.message || 'Could not subscribe right now.');
    } finally {
      setIsSubscribing(false);
    }
  };

  const navClick = (e, id) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(id);
    }
  };

  return (
    <div id="contact" className="mx-auto max-w-[1280px] px-3 pt-6 pb-8 sm:px-6 lg:px-8 space-y-6">
      {/* Newsletter & Contact Map Band (mirrors reference image) */}
      <section className="rounded-[24px] bg-dark-surface-container-low p-6 sm:p-10 lg:p-14 border border-dark-outline-variant/60">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase leading-[1.02] text-white">
              Sign Up For Our Newsletter To Get Training Insights, Updates Or News.
            </h2>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-volt/20 border border-volt/50 px-5 py-3 text-sm font-medium text-volt">
                <Check className="h-4 w-4 shrink-0" />
                <span>
                  {subMode === 'supabase' || subMode === 'live'
                    ? 'You’re subscribed! Saved to our mailing list.'
                    : 'Subscribed (preview mode). Connect Supabase in .env to save signups.'}
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="max-w-lg space-y-2">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Newsletter email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    maxLength={120}
                    value={email}
                    aria-invalid={!!subError}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (subError) setSubError('');
                    }}
                    placeholder="Enter your email address..."
                    className="flex-1 rounded-full border border-dark-outline-variant bg-dark-surface-container-high px-5 py-3 text-sm text-white placeholder:text-dark-on-surface-variant/60 focus:border-volt focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isSubscribing}
                    className="rounded-full bg-volt px-6 py-3 text-xs font-semibold uppercase tracking-wider text-on-volt transition-colors hover:bg-volt-bright shrink-0 disabled:opacity-60"
                  >
                    {isSubscribing ? 'Saving...' : 'Subscribe'}
                  </button>
                </div>
                {subError && <p className="text-xs text-red-400 pl-3">{subError}</p>}
              </form>
            )}

            {/* Quick Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-dark-outline-variant/80 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-volt shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Address</p>
                  <p className="text-dark-on-surface-variant mt-0.5">{BRAND.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-volt shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Phone</p>
                  <p className="text-dark-on-surface-variant mt-0.5 tabular-nums">{BRAND.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-volt shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Email</p>
                  <p className="text-dark-on-surface-variant mt-0.5">{BRAND.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-volt shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Hours</p>
                  <p className="text-dark-on-surface-variant mt-0.5">{BRAND.hoursWeekday}</p>
                  <p className="text-dark-on-surface-variant">{BRAND.hoursWeekend}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stylized Dark Map Card (mirrors reference image) */}
          <div className="lg:col-span-6">
            <div className="relative h-64 sm:h-72 overflow-hidden rounded-[22px] bg-[#181917] border border-dark-outline-variant">
              {/* Architectural vector street grid */}
              <svg
                className="h-full w-full opacity-45"
                viewBox="0 0 600 320"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M0 70L600 120M0 160L600 140M0 245L600 280M120 0L80 320M250 0L270 320M390 0L360 320M510 0L530 320" stroke="#454542" strokeWidth="2" />
                <path d="M0 30L600 60M0 210L600 195M180 0L200 320M445 0L430 320" stroke="#2F2F2C" strokeWidth="1" />
                <path d="M0 120L270 150L600 220" stroke="#62625D" strokeWidth="4" />
              </svg>
              {/* Floating address card */}
              <div className="absolute left-4 top-4 rounded-xl bg-white px-3.5 py-2.5 text-on-surface-white shadow-lg">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-surface-white-muted">
                  Flagship Club
                </p>
                <p className="text-xs font-semibold">{BRAND.shortAddress}</p>
              </div>
              {/* Volt pulsing location pin */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <span className="h-10 w-10 rounded-full bg-volt/25 animate-ping absolute" />
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-volt text-on-volt shadow-lg">
                  <MapPin className="h-5 w-5" strokeWidth={2.5} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Crisp Editorial White Footer (matches reference image & Stitch design) */}
      <footer className="rounded-[24px] bg-white p-6 text-on-surface-white sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
            <ApexLogo dark onNavigate={onNavigate} />
            <p className="max-w-xs text-xs leading-relaxed text-surface-white-muted">
              {BRAND.tagline} An international-grade performance gym built for strength athletes, conditioning enthusiasts, and families.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[
                { Icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
                { Icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
                { Icon: Facebook, label: 'Facebook', href: 'https://facebook.com' },
                { Icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/12125550194' },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-on-surface-white transition-colors hover:bg-volt"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-display text-lg font-bold uppercase">Menu</h3>
            <ul className="space-y-2 text-xs text-surface-white-muted">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => navClick(e, link.id)}
                    className="hover:text-black transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-lg font-bold uppercase">Quick Links</h3>
            <ul className="space-y-2 text-xs text-surface-white-muted">
              <li><a href="/about" onClick={(e) => navClick(e, 'about')} className="hover:text-black transition-colors">Performance Zones</a></li>
              <li><a href="/about" onClick={(e) => navClick(e, 'about')} className="hover:text-black transition-colors">Club Gallery</a></li>
              <li><a href="/trainers" onClick={(e) => navClick(e, 'trainers')} className="hover:text-black transition-colors">Success Stories</a></li>
              <li><a href="/membership" onClick={(e) => navClick(e, 'membership')} className="hover:text-black transition-colors">Membership FAQs</a></li>
              <li>
                <button
                  type="button"
                  onClick={() => (onOpenEnquiry ? onOpenEnquiry('Free 7-Day Trial') : null)}
                  className="hover:text-black transition-colors text-left"
                >
                  Book 7-Day Free Trial
                </button>
              </li>
              <li>
                <a href="/admin" onClick={(e) => navClick(e, 'admin')} className="hover:text-black transition-colors">
                  Admin Login
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-lg font-bold uppercase">Operational</h3>
            <div className="space-y-1 text-xs text-surface-white-muted tabular-nums">
              <p>{BRAND.hoursWeekday}</p>
              <p>{BRAND.hoursWeekend}</p>
            </div>
            <div className="pt-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-surface-white-muted">
                Direct Line
              </p>
              <p className="text-sm font-bold text-on-surface-white tabular-nums">{BRAND.phone}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-6 text-xs text-surface-white-muted">
          <p>© {new Date().getFullYear()} {BRAND.fullName}. All rights reserved.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-on-surface-white text-white transition-colors hover:bg-volt hover:text-on-volt"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </footer>
    </div>
  );
}
