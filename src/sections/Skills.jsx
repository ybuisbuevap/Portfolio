import { SKILL_LAYERS } from '../data/portfolio.js';

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-[var(--nav-height)] border-t border-[var(--line)] pt-16 pb-24 sm:pt-24"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-6">
        <div className="mb-12 grid gap-6 lg:grid-cols-12">
          <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)] lg:col-span-3">
            02 / Skills
          </p>
          <div className="lg:col-span-9">
            <h2 className="font-display max-w-3xl text-[clamp(2rem,5vw,4rem)] font-normal leading-[1] tracking-[-0.01em]">
              The stack, layer by layer.
            </h2>
            <p className="mt-4 max-w-xl text-base text-[var(--ink-2)]">
              From the language up to the deployment target, grouped the way the systems are built.
            </p>
          </div>
        </div>

        <ol className="border-t border-[var(--line)]">
          {SKILL_LAYERS.map((layer) => (
            <li
              key={layer.index}
              className="grid gap-4 border-b border-[var(--line)] py-6 lg:grid-cols-12 lg:gap-8"
            >
              <div className="flex items-baseline gap-4 lg:col-span-4">
                <span className="font-mono-tech text-xs text-[var(--ink-muted)]">{layer.index}</span>
                <h3 className="font-display text-xl font-normal leading-tight sm:text-2xl">
                  {layer.category}
                </h3>
              </div>
              <ul className="flex flex-wrap gap-2 lg:col-span-8">
                {layer.items.map((item) => (
                  <li
                    key={item}
                    className="border border-[var(--line)] px-2.5 py-1.5 text-[13px] font-medium text-[var(--ink)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}