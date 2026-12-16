import { ArrowUpRight } from 'lucide-react';
import { CropFrame } from '../components/ui/CropFrame.jsx';
import { ACHIEVEMENTS, PROFILE } from '../data/portfolio.js';

// Only the DSA card has a public profile to link to
const LINKS = { '01': { label: 'LeetCode profile', href: PROFILE.links.leetcode } };

export function Achievements() {
  return (
    <section
      id="achievements"
      className="scroll-mt-[var(--nav-height)] border-t border-[var(--line)] pt-16 pb-24 sm:pt-24"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-6">
        <div className="mb-12 grid gap-6 lg:grid-cols-12">
          <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)] lg:col-span-3">
            03 / Achievements
          </p>
          <div className="lg:col-span-9">
            <h2 className="font-display max-w-3xl text-[clamp(2rem,5vw,4rem)] font-normal leading-[1] tracking-[-0.01em]">
              Practice and pressure tested.
            </h2>
          </div>
        </div>

        <div className="grid gap-px border border-[var(--line)] bg-[var(--line)] md:grid-cols-3">
          {ACHIEVEMENTS.map((a) => {
            const link = LINKS[a.index];
            return (
              <CropFrame key={a.index} as="article" className="flex flex-col bg-[var(--paper)] p-6 sm:p-8">
                <p className="font-mono-tech text-xs text-[var(--ink-muted)]">{a.index}</p>
                <p className="font-display mt-6 break-words text-[clamp(2.25rem,4.5vw,3.5rem)] leading-none tracking-[-0.01em] tabular-nums">
                  {a.metric}
                </p>
                <h3 className="mt-4 text-base font-semibold">{a.label}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink-2)]">{a.detail}</p>
                {link && (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1 self-start border-b border-[var(--ink)] pt-6 pb-0.5 text-sm font-semibold transition-colors duration-150 hover:border-[var(--acc)] hover:text-[var(--acc-ink)]"
                  >
                    {link.label}
                    <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                )}
              </CropFrame>
            );
          })}
        </div>
      </div>
    </section>
  );
}