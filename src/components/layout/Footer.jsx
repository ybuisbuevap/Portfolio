import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../../data/portfolio.js';

export function Footer() {
  return (
    <footer className="border-t border-[var(--dark-line)] bg-[var(--dark)] text-[var(--dark-ink-2)]">
      <div className="mx-auto flex max-w-[var(--container-max)] flex-wrap items-center justify-between gap-4 px-6 py-8">
        <p className="font-mono-tech text-xs uppercase tracking-wider">
          Built by {PROFILE.name} · {new Date().getFullYear()}
        </p>
        <a
          href="#top"
          className="font-mono-tech inline-flex items-center gap-2 text-xs uppercase tracking-wider transition-colors duration-150 hover:text-[var(--dark-ink)]"
        >
          Back to top
          <ArrowUp size={14} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}