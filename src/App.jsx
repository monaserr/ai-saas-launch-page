import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import { Features, HowItWorks, LogoStrip } from './components/Sections.jsx';
import { Faq, Footer, Pricing, Waitlist } from './components/Closing.jsx';

export default function App() {
  // If a bundled photo ever fails to load, hide the broken glyph so the
  // gradient fallback behind it shows instead.
  useEffect(() => {
    const onError = (e) => {
      if (e.target?.tagName === 'IMG') e.target.classList.add('is-broken');
    };
    document.addEventListener('error', onError, true);
    return () => document.removeEventListener('error', onError, true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="relative min-h-screen overflow-x-clip bg-night">
        <div className="glow glow-a" aria-hidden="true" />
        <div className="glow glow-b" aria-hidden="true" />
        <Header />
        <main>
          <Hero />
          <LogoStrip />
          <Features />
          <HowItWorks />
          <Pricing />
          <Faq />
          <Waitlist />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
