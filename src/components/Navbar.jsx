import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, BRAND } from '../data/gymData';
import { ApexLogo } from './BrandMark';

export default function Navbar({ currentPage, onNavigate, onOpenEnquiry }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleNav = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-2.5 bg-dark-background/90 backdrop-blur-md border-b border-dark-outline-variant/60' : 'py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <ApexLogo onNavigate={onNavigate} />

          {/* Desktop pill navigation with active page highlight */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-dark-surface-container-low/85 px-2 py-1.5 backdrop-blur-md"
          >
            {NAV_LINKS.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleNav(e, link.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-volt text-on-volt shadow-sm'
                      : 'text-dark-on-surface-variant hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => onOpenEnquiry('Free 7-Day Trial')}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-volt px-4 py-2 text-xs font-semibold uppercase tracking-wider text-on-volt transition-all duration-150 hover:bg-volt-bright active:scale-95"
            >
              Join Now
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-on-surface-white transition-transform duration-150 hover:bg-volt active:scale-95 md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute right-0 top-0 bottom-0 flex w-72 flex-col justify-between bg-dark-surface-container-low p-6 border-l border-dark-outline-variant">
            <div>
              <div className="flex items-center justify-between mb-8">
                <ApexLogo onNavigate={(id) => { setMobileOpen(false); onNavigate(id); }} />
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-dark-surface-container-high text-white hover:bg-volt hover:text-on-volt"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => {
                  const isActive = currentPage === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => handleNav(e, link.id)}
                      className={`rounded-xl px-4 py-3 font-display text-xl uppercase tracking-wide transition-colors ${
                        isActive
                          ? 'bg-volt text-on-volt'
                          : 'text-white hover:bg-dark-surface-container-high hover:text-volt'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </nav>
            </div>
            <div className="space-y-4 border-t border-dark-outline-variant pt-5">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenEnquiry('Free 7-Day Trial');
                }}
                className="w-full rounded-full bg-volt py-3 text-sm font-semibold text-on-volt transition-colors hover:bg-volt-bright"
              >
                Claim 7-Day Free Trial
              </button>
              <div className="text-xs text-dark-on-surface-variant space-y-1">
                <p className="font-medium text-white">{BRAND.phone}</p>
                <p>{BRAND.hoursShort}</p>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
