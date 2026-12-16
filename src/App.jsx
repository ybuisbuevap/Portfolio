import { Navbar } from './components/layout/Navbar.jsx';
import { Hero } from './sections/Hero.jsx';
import { TraceInspector } from './sections/TraceInspector.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <a
        href="#systems"
        className="font-mono-tech sr-only bg-[var(--ink)] px-3 py-2 text-xs text-[var(--paper)] focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60]"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <TraceInspector />
      </main>
    </div>
  );
}