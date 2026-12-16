import { Navbar } from './components/layout/Navbar.jsx';
import { Footer } from './components/layout/Footer.jsx';
import { Hero } from './sections/Hero.jsx';
import { Work } from './sections/Work.jsx';
import { Skills } from './sections/Skills.jsx';
import { Achievements } from './sections/Achievements.jsx';
import { Contact } from './sections/Contact.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <a
        href="#work"
        className="font-mono-tech sr-only bg-[var(--ink)] px-3 py-2 text-xs text-[var(--paper)] focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60]"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <Work />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}