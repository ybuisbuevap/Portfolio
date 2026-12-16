import { ArrowUpRight } from 'lucide-react';
import { CropFrame } from '../components/ui/CropFrame.jsx';
import { LayerInspector } from '../components/ui/LayerInspector.jsx';
import { EARLIER_PROJECTS, FLAGSHIP_PROJECTS } from '../data/portfolio.js';

function ExternalLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 border-b border-[var(--ink)] pb-0.5 text-sm font-semibold transition-colors duration-150 hover:border-[var(--acc)] hover:text-[var(--acc-ink)]"
    >
      {children}
      <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
    </a>
  );
}

function StackList({ items }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="font-mono-tech border border-[var(--line)] px-2 py-1 text-[11px] uppercase tracking-wider text-[var(--ink-2)]"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Work() {
  return (
    <section
      id="work"
      className="scroll-mt-[var(--nav-height)] border-t border-[var(--line)] pt-16 pb-24 sm:pt-24"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-6">
        <div className="mb-12 grid gap-6 lg:grid-cols-12">
          <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)] lg:col-span-3">
            01 / Work
          </p>
          <div className="lg:col-span-9">
            <h2 className="font-display max-w-3xl text-[clamp(2rem,5vw,4rem)] font-normal leading-[1] tracking-[-0.01em]">
              Three builds, each with a real constraint.
            </h2>
            <p className="mt-4 max-w-xl text-base text-[var(--ink-2)]">
              Concurrency, retrieval and failure handling. Step through the layers of each system, then open the code or the live demo.
            </p>
          </div>
        </div>

        {FLAGSHIP_PROJECTS.map((p) => (
          <article key={p.id} className="grid gap-8 border-t border-[var(--line)] py-12 lg:grid-cols-12 lg:gap-12">
            <header className="lg:col-span-4">
              <div className="lg:sticky lg:top-[calc(var(--nav-height)+32px)]">
                <p className="font-mono-tech flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                  <span className="text-[var(--acc-ink)]">{p.index}</span>
                  <span>{p.domain}</span>
                </p>
                <h3 className="font-display mt-3 text-[clamp(2rem,4vw,3rem)] font-normal leading-none tracking-[-0.01em]">
                  {p.name}
                </h3>
                <p className="mt-3 text-base text-[var(--ink-2)]">{p.subtitle}</p>
                <p className="font-mono-tech mt-4 text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                  {p.period}
                </p>
                <div className="mt-6 flex flex-wrap gap-5">
                  <ExternalLink href={p.github}>GitHub</ExternalLink>
                  <ExternalLink href={p.demo}>Live demo</ExternalLink>
                </div>
                <div className="mt-6">
                  <StackList items={p.stack} />
                </div>
              </div>
            </header>

            <div className="lg:col-span-8">
              <p className="font-display text-xl leading-snug sm:text-2xl">{p.summary}</p>

              <div className="mt-8">
                <LayerInspector project={p} />
              </div>
            </div>
          </article>
        ))}

        <div className="border-t border-[var(--line)] pt-12">
          <div className="mb-8 flex items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl font-normal tracking-[-0.01em] sm:text-3xl">
              Earlier builds
            </h3>
            <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
              {String(EARLIER_PROJECTS.length).padStart(2, '0')} projects
            </p>
          </div>

          <div className="grid gap-px border border-[var(--line)] bg-[var(--line)] md:grid-cols-3">
            {EARLIER_PROJECTS.map((p) => (
              <CropFrame key={p.name} as="article" className="flex flex-col bg-[var(--paper)] p-6">
                <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                  {p.period}
                </p>
                <h4 className="font-display mt-2 text-2xl font-normal leading-tight">{p.name}</h4>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-2)]">{p.summary}</p>
                <div className="mt-5">
                  <StackList items={p.stack} />
                </div>
                <div className="mt-auto flex flex-wrap gap-5 pt-6">
                  <ExternalLink href={p.github}>GitHub</ExternalLink>
                  <ExternalLink href={p.demo}>Live demo</ExternalLink>
                </div>
              </CropFrame>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}