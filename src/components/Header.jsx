import { useEffect, useState } from 'react';
import Logo from './Logo.jsx';

const LINKS = [
  ['#features', 'Features'],
  ['#how', 'How it works'],
  ['#pricing', 'Pricing'],
  ['#faq', 'FAQ'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 flex items-center justify-between gap-6 border-b px-[clamp(1.25rem,5vw,3rem)] py-[0.95rem] backdrop-blur-2xl transition-shadow duration-500 max-[560px]:gap-3 max-[560px]:px-4 max-[560px]:py-3 ${
        scrolled ? 'shadow-[0_14px_40px_rgba(0,0,0,.45)]' : ''
      }`}
      style={{ background: 'rgba(7,8,18,.78)', borderColor: 'var(--line)' }}
    >
      <Logo />
      <nav
        id="mainNav"
        aria-label="Main navigation"
        className={`flex gap-[2.2rem] font-semibold text-muted max-[760px]:absolute max-[760px]:left-0 max-[760px]:right-0 max-[760px]:top-full max-[760px]:flex-col max-[760px]:gap-0 max-[760px]:border-b max-[760px]:bg-night2 max-[760px]:px-5 max-[760px]:pb-5 max-[760px]:pt-2 max-[760px]:shadow-[0_24px_50px_rgba(0,0,0,.5)] max-[760px]:transition-all max-[760px]:duration-300 ${
          open
            ? 'max-[760px]:visible max-[760px]:translate-y-0 max-[760px]:opacity-100'
            : 'max-[760px]:invisible max-[760px]:-translate-y-2 max-[760px]:opacity-0'
        }`}
        style={{ borderColor: 'var(--line)' }}
      >
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)} className="nav-link hover:text-ink max-[760px]:py-3">
            {label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-3 max-[560px]:gap-2">
        <a href="#waitlist" className="btn btn-ghost btn-sm max-[760px]:hidden">Sign in</a>
        <a href="#waitlist" className="btn btn-primary btn-sm max-[560px]:px-4 max-[560px]:py-2 max-[560px]:text-[0.85rem]">
          Join waitlist
        </a>
        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mainNav"
          onClick={() => setOpen((v) => !v)}
          className="hidden flex-col gap-[6px] p-2 max-[760px]:flex"
        >
          <span className={`h-[2px] w-6 bg-ink transition-transform duration-300 ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
          <span className={`h-[2px] w-6 bg-ink transition-transform duration-300 ${open ? '-translate-y-[4px] -rotate-45' : ''}`} />
        </button>
      </div>
    </header>
  );
}
