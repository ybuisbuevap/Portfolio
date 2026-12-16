import { useRef, useState } from 'react';
import { CropFrame } from './CropFrame.jsx';

export function LayerInspector({ project }) {
  const [stepIdx, setStepIdx] = useState(0);
  const refs = useRef([]);
  const steps = project.traceSteps;
  const step = steps[stepIdx];

  const onKeyDown = (e) => {
    const moves = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = null;
    if (e.key in moves) next = (stepIdx + moves[e.key] + steps.length) % steps.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = steps.length - 1;
    if (next === null) return;
    e.preventDefault();
    setStepIdx(next);
    refs.current[next]?.focus();
  };

  return (
    <CropFrame className="border border-[var(--line)] bg-[var(--paper)]">
      <div className="grid lg:grid-cols-[250px_1fr]">
        <div className="border-b border-[var(--line)] lg:border-r lg:border-b-0">
          <div className="border-b border-[var(--line)] px-4 py-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              How it works
            </p>
            <p className="font-display mt-1 text-base leading-tight">{project.traceTitle}</p>
          </div>
          <div
            role="tablist"
            aria-label={`${project.name} layers`}
            aria-orientation="vertical"
            className="grid grid-cols-3 gap-px bg-[var(--line)] lg:grid-cols-1"
            onKeyDown={onKeyDown}
          >
            {steps.map((s, i) => {
              const selected = i === stepIdx;
              return (
                <button
                  key={s.title}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  id={`${project.id}-tab-${i}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`${project.id}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setStepIdx(i)}
                  className={`border-t-2 px-3 py-3 text-left transition-colors duration-150 lg:border-t-0 lg:border-l-2 lg:px-4 lg:py-4 ${
                    selected
                      ? 'border-[var(--acc)] bg-[var(--selection-bg)]'
                      : 'border-transparent bg-[var(--paper)] hover:bg-[var(--paper-pure)]'
                  }`}
                >
                  <span className="font-mono-tech text-xs text-[var(--ink-muted)]">L{s.level}</span>
                  <span className="font-display mt-1 block text-sm leading-snug">{s.title}</span>
                  <span className="mt-1 hidden text-[13px] text-[var(--ink-2)] lg:block">{s.subtitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`${project.id}-panel`}
          role="tabpanel"
          aria-labelledby={`${project.id}-tab-${stepIdx}`}
          className="flex flex-col"
        >
          <div className="px-5 pt-6 pb-6 sm:px-6">
            <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--acc-ink)]">
              Layer {step.level} of {steps.length} · {step.title}
            </p>
            <p className="font-display mt-3 text-[clamp(2.25rem,5vw,3.25rem)] leading-none tracking-[-0.01em] tabular-nums">
              {step.value}
            </p>
            <p className="mt-2 text-[15px] text-[var(--ink-2)]">{step.subtitle}</p>

            <dl className="mt-6 grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
              {step.meta.map((m) => (
                <div key={m.k} className="bg-[var(--paper)] px-4 py-3">
                  <dt className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    {m.k}
                  </dt>
                  <dd className="mt-1 text-sm font-medium">{m.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-auto border-t border-[var(--line)] px-5 py-4 sm:px-6">
            <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {project.traceMetricLabel}
            </p>
            <p className="font-display mt-1 text-2xl leading-none tabular-nums">{project.traceMetricValue}</p>
          </div>
        </div>
      </div>
    </CropFrame>
  );
}