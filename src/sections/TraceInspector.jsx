import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CropFrame } from '../components/ui/CropFrame.jsx';
import { FLAGSHIP_PROJECTS } from '../data/portfolio.js';

// Arrow key navigation shared by both tab lists
function handleArrows(e, current, count, select, refs) {
  const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
  if (e.key === 'Home' || e.key === 'End') {
    e.preventDefault();
    const target = e.key === 'Home' ? 0 : count - 1;
    select(target);
    refs.current[target]?.focus();
    return;
  }
  if (!(e.key in keys)) return;
  e.preventDefault();
  const next = (current + keys[e.key] + count) % count;
  select(next);
  refs.current[next]?.focus();
}

export function TraceInspector() {
  const [projectIdx, setProjectIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const projectRefs = useRef([]);
  const stepRefs = useRef([]);

  const project = FLAGSHIP_PROJECTS[projectIdx];
  const step = project.traceSteps[stepIdx];

  const selectProject = (i) => {
    setProjectIdx(i);
    setStepIdx(0);
  };

  return (
    <section
      id="systems"
      className="scroll-mt-[var(--nav-height)] border-t border-[var(--line)] pt-16 pb-24 sm:pt-24"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-6">
        <div className="mb-10 grid gap-6 lg:grid-cols-12">
          <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)] lg:col-span-3">
            01 / Systems
          </p>
          <div className="lg:col-span-9">
            <h2 className="font-display max-w-3xl text-[clamp(2rem,5vw,4rem)] font-normal leading-[1] tracking-[-0.01em]">
              Every system, one layer at a time.
            </h2>
            <p className="mt-4 max-w-xl text-base text-[var(--ink-2)]">
              Pick a build, then step through its layers. The figures come straight from what each
              project does.
            </p>
          </div>
        </div>

        {/* Project selector */}
        <div
          role="tablist"
          aria-label="Flagship projects"
          className="grid grid-cols-3 gap-px border border-b-0 border-[var(--line)] bg-[var(--line)]"
          onKeyDown={(e) => handleArrows(e, projectIdx, FLAGSHIP_PROJECTS.length, selectProject, projectRefs)}
        >
          {FLAGSHIP_PROJECTS.map((p, i) => {
            const selected = i === projectIdx;
            return (
              <button
                key={p.id}
                ref={(el) => {
                  projectRefs.current[i] = el;
                }}
                id={`project-tab-${p.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="trace-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => selectProject(i)}
                className={`px-4 py-4 text-left transition-colors duration-150 sm:px-5 ${
                  selected
                    ? 'bg-[var(--paper)]'
                    : 'bg-[var(--bg)] text-[var(--ink-2)] hover:bg-[var(--paper-pure)]'
                }`}
              >
                <span className="font-mono-tech flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                  <span className={selected ? 'text-[var(--acc-ink)]' : ''}>{p.index}</span>
                  <span className="hidden uppercase tracking-wider sm:inline">{p.domain}</span>
                </span>
                <span className="font-display mt-2 block text-lg leading-tight sm:text-2xl">{p.name}</span>
              </button>
            );
          })}
        </div>

        {/* Inspector window */}
        <CropFrame className="border border-[var(--line)] bg-[var(--paper)]">
          <div className="grid lg:grid-cols-[360px_1fr]">
            {/* Layer list (vertical on desktop, tab strip on mobile) */}
            <div className="border-b border-[var(--line)] lg:border-r lg:border-b-0">
              <div className="border-b border-[var(--line)] px-5 py-4">
                <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                  Trace
                </p>
                <p className="font-display mt-1 text-lg leading-tight">{project.traceTitle}</p>
              </div>
              <div
                role="tablist"
                aria-label={`${project.name} layers`}
                aria-orientation="vertical"
                className="grid grid-cols-3 gap-px bg-[var(--line)] lg:grid-cols-1"
                onKeyDown={(e) =>
                  handleArrows(e, stepIdx, project.traceSteps.length, setStepIdx, stepRefs)
                }
              >
                {project.traceSteps.map((s, i) => {
                  const selected = i === stepIdx;
                  return (
                    <button
                      key={s.title}
                      ref={(el) => {
                        stepRefs.current[i] = el;
                      }}
                      id={`step-tab-${i}`}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      aria-controls="trace-panel"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setStepIdx(i)}
                      className={`border-t-2 px-4 py-4 text-left transition-colors duration-150 lg:border-t-0 lg:border-l-2 lg:px-5 lg:py-5 ${
                        selected
                          ? 'border-[var(--acc)] bg-[var(--selection-bg)]'
                          : 'border-transparent bg-[var(--paper)] hover:bg-[var(--paper-pure)]'
                      }`}
                    >
                      <span className="font-mono-tech text-xs text-[var(--ink-muted)]">L{s.level}</span>
                      <span className="font-display mt-1 block text-sm leading-snug lg:text-lg">
                        {s.title}
                      </span>
                      <span className="mt-1 hidden text-sm text-[var(--ink-2)] lg:block">{s.subtitle}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Detail panel */}
            <div
              id="trace-panel"
              role="tabpanel"
              aria-labelledby={`step-tab-${stepIdx}`}
              className="flex flex-col"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-4">
                <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                  Layer {step.level} of {project.traceSteps.length}
                </p>
                <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                  {project.period}
                </p>
              </div>

              <div className="px-5 pt-8 pb-8 sm:px-8">
                <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--acc-ink)]">
                  {step.title}
                </p>
                <p className="font-display mt-3 text-[clamp(2.5rem,6vw,3.75rem)] leading-none tracking-[-0.01em] tabular-nums">
                  {step.value}
                </p>
                <p className="mt-3 text-base text-[var(--ink-2)]">{step.subtitle}</p>

                <dl className="mt-8 grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 xl:grid-cols-3">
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

              <div className="mt-auto grid gap-4 border-t border-[var(--line)] px-5 py-5 sm:grid-cols-[1fr_auto] sm:items-center sm:px-8">
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    {project.traceMetricLabel}
                  </p>
                  <p className="font-display mt-1 text-2xl leading-none tabular-nums">
                    {project.traceMetricValue}
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 text-sm font-semibold">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[var(--acc-ink)]"
                  >
                    GitHub <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[var(--acc-ink)]"
                  >
                    Live demo <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </CropFrame>

        <p className="font-mono-tech mt-4 text-xs uppercase tracking-wider text-[var(--ink-muted)]">
          {project.stack.join(' · ')}
        </p>
      </div>
    </section>
  );
}