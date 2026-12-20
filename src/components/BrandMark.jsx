import React from 'react';
import { ArrowRight } from 'lucide-react';

export function ApexLogo({ dark = false, onNavigate, className = '' }) {
  const handleClick = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('home');
    }
  };
  return (
    <a href="/" onClick={handleClick} className={`inline-flex items-center gap-2.5 group ${className}`}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-volt text-on-volt transition-transform duration-150 group-hover:scale-105">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M12 2.5L21.5 20H16.6L12 11.2L7.4 20H2.5L12 2.5Z" fill="#1B1D00" />
          <path d="M12 14.5L15.2 20H8.8L12 14.5Z" fill="#1B1D00" />
        </svg>
      </span>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-2xl font-bold tracking-[0.08em] uppercase ${
            dark ? 'text-on-surface-white' : 'text-white'
          }`}
        >
          APEX
        </span>
        <span
          className={`text-[9px] font-semibold tracking-[0.26em] uppercase ${
            dark ? 'text-surface-white-muted' : 'text-volt'
          }`}
        >
          Athletic Club
        </span>
      </div>
    </a>
  );
}

export function DoubleChevron({ variant = 'volt', className = '' }) {
  const firstColor = variant === 'dark' ? '#1B1D00' : '#4B4B46';
  const secondColor = variant === 'dark' ? '#3E4200' : '#D4DF1D';

  return (
    <svg
      width="44"
      height="24"
      viewBox="0 0 44 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 2H11L21 12L11 22H2L12 12L2 2Z" fill={firstColor} />
      <path d="M21 2H30L40 12L30 22H21L31 12L21 2Z" fill={secondColor} />
    </svg>
  );
}

export function VoltButton({ children, onClick, href, variant = 'volt', className = '', type = 'button' }) {
  const styles =
    variant === 'volt'
      ? 'bg-volt text-on-volt hover:bg-volt-bright'
      : variant === 'dark'
      ? 'bg-dark-surface-container-low text-white hover:bg-dark-surface-container-high border border-dark-outline-variant'
      : 'bg-white text-on-surface-white hover:bg-volt';

  const inner = (
    <>
      <span>{children}</span>
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full transition-transform duration-150 group-hover:translate-x-0.5 ${
          variant === 'volt' ? 'bg-on-volt text-volt' : 'bg-volt text-on-volt'
        }`}
      >
        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
      </span>
    </>
  );

  const classes = `group inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-150 active:scale-[0.98] ${styles} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}
