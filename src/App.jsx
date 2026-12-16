import { PROFILE, FLAGSHIP_PROJECTS, SKILL_LAYERS } from './data/portfolio.js';
import { CropFrame } from './components/ui/CropFrame.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <main className="mx-auto max-w-[var(--container-max)] px-6 py-16">
        <div className="mb-8 flex items-center justify-between border-b border-[var(--line)] pb-4">
          <span className="font-mono-tech text-xs font-semibold tracking-wider uppercase">
            {PROFILE.brandMark} · STAGE 1 FOUNDATION
          </span>
          <span className="font-mono-tech text-xs font-semibold text-[var(--acc)]">
            TOKENS VERIFIED
          </span>
        </div>

        <CropFrame className="bg-[var(--paper)] p-8">
          <p className="font-mono-tech mb-3 text-xs uppercase tracking-wider text-[var(--ink-muted)]">
            {PROFILE.eyebrow}
          </p>
          <h1 className="font-display text-4xl font-normal tracking-tight sm:text-5xl">
            {PROFILE.name}
          </h1>
          <p className="mt-3 max-w-xl text-base text-[var(--ink-2)]">{PROFILE.summary}</p>
          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[var(--line)] pt-6 sm:grid-cols-3">
            <div>
              <div className="font-mono-tech text-xs uppercase text-[var(--ink-muted)]">
                Flagship Projects
              </div>
              <div className="font-display tabular-nums text-2xl">
                {FLAGSHIP_PROJECTS.length} loaded
              </div>
            </div>
            <div>
              <div className="font-mono-tech text-xs uppercase text-[var(--ink-muted)]">
                Skill Layers
              </div>
              <div className="font-display tabular-nums text-2xl">
                {SKILL_LAYERS.length} groups
              </div>
            </div>
            <div>
              <div className="font-mono-tech text-xs uppercase text-[var(--ink-muted)]">
                Primary Accent
              </div>
              <div className="font-mono-tech text-2xl text-[var(--acc)]">#FF3D00</div>
            </div>
          </div>
        </CropFrame>
      </main>
    </div>
  );
}
