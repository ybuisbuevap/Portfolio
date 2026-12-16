import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../../data/portfolio.js';

const NAV_LINKS = [
  { id: 'systems', label: 'Systems' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [left, right] = PROFILE.brandMark.split(' | ');

  // Highlight the section currently crossing the middle of the viewport
  useEffect(() => {
    const ids = ['top', ...NAV_LINKS.map((l) => l.id)];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id === 'top' ? '' : entry.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu on Escape or when the viewport grows to desktop width
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e) => {
      if (e.matches) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onChange);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onChange);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--bg)]">
      <div className="mx-auto flex h-[var(--nav-height)] max-w-[var(--container-max)] items-center justify-between px-6">
        <a
          href="#top"
          className="font-mono-tech text-xs font-semibold uppercase tracking-wider"
          onClick={() => setOpen(false)}
        >
          {left} <span className="text-[var(--acc)]">|</span> {right}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative py-[18px] text-[13px] font-semibold transition-colors duration-150 hover:text-[var(--ink)] ${
                  isActive ? 'text-[var(--ink)]' : 'text-[var(--ink-2)]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-[-1px] h-[2px] bg-[var(--acc)] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <a
          href="#contact"
          className="hidden items-center gap-1 text-[13px] font-semibold text-[var(--acc-ink)] transition-opacity hover:opacity-70 md:inline-flex"
        >
          Contact
          <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
        </a>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center border border-[var(--line)] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-[var(--line)] bg-[var(--paper)] md:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-[var(--container-max)] flex-col px-6">
            {[...NAV_LINKS, { id: 'contact', label: 'Contact' }].map((link, i) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-[var(--line)] py-4 last:border-b-0"
              >
                <span className="font-display text-2xl">{link.label}</span>
                <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}