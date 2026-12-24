import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from './Reveal.jsx';
import { img } from '../data.js';

export function SectionHead({ eyebrow, children, sub }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-[44rem] text-center">
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="text-[clamp(2rem,4.4vw,3.2rem)] font-extrabold leading-[1.08] tracking-[-0.02em] max-[560px]:text-[2rem]">
        {children}
      </h2>
      {sub && <p className="mt-4 text-[1.08rem] text-muted">{sub}</p>}
    </Reveal>
  );
}

const sectionCls =
  'relative z-[1] mx-auto max-w-shell px-[clamp(1.25rem,5vw,3rem)] py-[clamp(4.5rem,9vw,7.5rem)] max-[560px]:px-[1.1rem]';

/* ---------------- Logo strip ---------------- */
const WORDMARKS = [
  ['northwind', 'wm-1'],
  ['HELIX LABS', 'wm-2'],
  ['fernway', 'wm-3'],
  ['Kite&Co', 'wm-4'],
  ['orbita', 'wm-5'],
  ['STACKLINE', 'wm-6'],
];

export function LogoStrip() {
  return (
    <Reveal
      className="relative z-[1] mx-auto max-w-shell px-[clamp(1.25rem,5vw,3rem)] pb-8 pt-4 text-center"
      aria-label="Teams waiting for Vela"
    >
      <p className="mb-6 text-[0.75rem] font-bold uppercase tracking-[0.22em] text-faint">Teams on the waitlist from</p>
      <div className="flex flex-wrap items-center justify-center gap-x-[clamp(1.6rem,5vw,4rem)] gap-y-4 text-[#8b8fc0]">
        {WORDMARKS.map(([name, cls]) => (
          <span key={name} className={`wordmark ${cls}`}>{name}</span>
        ))}
      </div>
    </Reveal>
  );
}

/* ---------------- Features bento ---------------- */
const FEATURES = [
  {
    icon: '✉', wide: true, photo: 'inbox-laptop.jpg', w: 1200, h: 801,
    alt: 'Person working on a laptop with phone in hand and coffee nearby',
    title: 'Inbox, triaged',
    text: 'Vela sorts, summarises and drafts replies in your voice. You approve with one tap — or let trusted senders go fully automatic.',
    extra: (
      <div className="mt-auto flex flex-col gap-2 pt-6" aria-hidden="true">
        {[
          ['#7c5cff', 'Investor update — draft ready', 'Approve'],
          ['#22d3ee', 'Invoice #2041 — filed & logged', 'Done'],
          ['#f472b6', 'Intro request — suggested reply', 'Review'],
        ].map(([dot, label, action]) => (
          <div
            key={label}
            className="flex flex-wrap items-center gap-3 rounded-xl px-4 py-[0.7rem] text-[0.9rem]"
            style={{ border: '1px solid var(--line)', background: 'rgba(255,255,255,.04)' }}
          >
            <span className="h-[9px] w-[9px] flex-none rounded-full" style={{ background: dot }} />
            {label}
            <em className="ml-auto text-[0.82rem] font-bold not-italic text-cyan2">{action}</em>
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: '◷', photo: 'calendar-planner.jpg', w: 800, h: 535,
    alt: 'Paper calendar planner with coffee on a desk',
    title: 'Calendar that plans itself',
    text: 'Focus blocks, buffers and reschedules handled before conflicts happen.',
  },
  {
    icon: '✎', photo: 'drafts-writing.jpg', w: 800, h: 533,
    alt: 'Hands writing in a notebook beside a laptop, tablet and coffee',
    title: 'Drafts in your voice',
    text: "Trained on your sent mail and docs — never on anyone else's.",
  },
  {
    icon: '⚡', photo: 'followups-phone.jpg', w: 800, h: 533,
    alt: 'Hand holding a phone showing messaging and social apps',
    title: 'Follow-ups that follow up',
    text: 'Polite nudges sent at the right moment, until the loop closes.',
  },
  {
    icon: '◫', wide: true, photo: 'meeting-brief.jpg', w: 1200, h: 800,
    alt: 'Team in a meeting around laptops with sticky notes on the wall',
    title: 'Meeting briefs in seconds',
    text: "Who's coming, what was decided last time, what you promised — one card, before every call.",
    extra: (
      <div className="mt-auto flex flex-wrap gap-2 pt-6" aria-hidden="true">
        {['Last decision: ship v2 Friday', 'You owe: pricing doc', 'Watch: budget sign-off'].map((chip) => (
          <span
            key={chip}
            className="rounded-full px-4 py-[0.45rem] text-[0.85rem] text-[#cfd2ff]"
            style={{ border: '1px solid var(--line)', background: 'rgba(255,255,255,.04)' }}
          >
            {chip}
          </span>
        ))}
      </div>
    ),
  },
  {
    icon: '⛨', photo: 'private-team.jpg', w: 800, h: 534,
    alt: 'Two colleagues with tablets walking past server racks in a blue-lit corridor',
    title: 'Private by design',
    text: 'Your data is encrypted, never sold, and never trains shared models.',
  },
];

function trackGlow(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export function Features() {
  return (
    <section id="features" className={sectionCls}>
      <SectionHead
        eyebrow="Features"
        sub="Vela connects the tools you already use and quietly keeps work moving between them."
      >
        One agent. <span className="gradient-text">Every loose end.</span>
      </SectionHead>
      <div className="grid grid-cols-3 gap-5 max-[980px]:grid-cols-2 max-[760px]:grid-cols-1">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 0.1} className={f.wide ? 'col-span-2 max-[760px]:col-span-1' : ''}>
            <article
              onPointerMove={trackGlow}
              className={`bento-card glow-card flex h-full flex-col overflow-hidden rounded-[18px] bg-gradient-to-b from-surface2 to-surface transition duration-300 hover:-translate-y-[5px] ${f.wide ? 'bento-wide' : ''}`}
              style={{ border: '1px solid var(--line)' }}
            >
              <figure className="bento-photo photo">
                <img src={img(f.photo)} alt={f.alt} width={f.w} height={f.h} loading="lazy" decoding="async" />
              </figure>
              <div className="flex flex-1 flex-col p-[1.7rem_1.9rem_1.9rem] max-[560px]:p-[1.4rem_1.35rem_1.5rem]">
                <span
                  className="bento-icon mb-5 grid h-12 w-12 place-items-center rounded-[14px] text-[1.35rem] text-[#c4b5fd]"
                  style={{ background: 'rgba(124,92,255,.16)', border: '1px solid rgba(124,92,255,.4)' }}
                >
                  {f.icon}
                </span>
                <h3 className="mb-2 text-[1.3rem] font-bold leading-tight">{f.title}</h3>
                <p className="text-muted">{f.text}</p>
                {f.extra}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- How it works tabs + testimonials ---------------- */
const TABS = [
  {
    id: 'connect', label: '1 · Connect', title: 'Connect your tools',
    photo: 'connect-team.jpg', w: 1100, h: 734,
    alt: 'Team working together around a table with laptops, tablets and phones, seen from above',
    text: 'Link email, calendar, chat and docs in minutes with secure OAuth. Vela maps your projects and people automatically — no migration, no new habits.',
    ticks: ['40+ integrations, from Gmail to Notion', 'Read-only until you say otherwise', 'Revoke access any time, instantly'],
    overlay: (
      <div className="flex flex-wrap gap-3" aria-hidden="true">
        {['Gmail', 'Calendar', 'Slack', 'Notion', 'Drive', 'Linear'].map((chip, i) => (
          <motion.span
            key={chip}
            className="tab-chip"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.06, duration: 0.45 }}
          >
            {chip}
          </motion.span>
        ))}
      </div>
    ),
  },
  {
    id: 'teach', label: '2 · Teach', title: 'Teach it your voice',
    photo: 'teach-team.jpg', w: 900, h: 600,
    alt: 'Colleagues laughing together around a laptop',
    text: 'Vela studies how you write, who matters, and what "urgent" means to you. Set guardrails: what it may send alone, what needs approval, what it must never touch.',
    ticks: ['Voice profile from your sent mail', 'VIP senders & quiet hours', 'Approval rules per task type'],
    overlay: (
      <div className="tab-glass flex flex-col gap-3" aria-hidden="true">
        {[['Formal', 38], ['Warm', 82], ['Brief', 64], ['Playful', 24]].map(([label, pct], i) => (
          <div key={label} className="grid grid-cols-[70px_1fr] items-center gap-4 text-[0.9rem] text-[#dfe1ff]">
            <span>{label}</span>
            <motion.span
              className="voice-bar"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.9, ease: [0.22, 0.8, 0.24, 1] }}
              style={{ width: `${pct}%` }}
            />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'delegate', label: '3 · Delegate', title: 'Delegate and breathe',
    photo: 'delegate-city.jpg', w: 800, h: 1203, city: true,
    alt: 'Woman relaxing above city lights at dusk while her work is handled',
    text: "Each morning Vela hands you a one-page brief: what's handled, what needs you, what's next. Approve drafts in batches and watch the busywork disappear.",
    ticks: ['Daily brief at your chosen time', 'One-tap batch approvals', 'Weekly time-saved report'],
    overlay: (
      <div className="tab-glass flex flex-col items-start gap-1" aria-hidden="true">
        <strong className="text-[1.1rem]">Today&apos;s brief</strong>
        <span className="text-[#dfe1ff]">✓ 9 handled for you</span>
        <span className="text-[#dfe1ff]">◐ 2 need your eyes</span>
        <span className="text-[#dfe1ff]">◷ 3.1 hrs saved this week</span>
      </div>
    ),
  },
];

const QUOTES = [
  {
    quote: '“I stopped ending my day with forty unread threads. Vela drafts, I approve, done.”',
    name: 'Maya Khoury', role: 'Ops Lead, Fernway', avatar: 'avatar-maya.jpg',
  },
  {
    quote: '“It rescheduled a client call, briefed me, and sent the recap. I just showed up.”',
    name: 'Daniel Osei', role: 'Founder, Kite&Co', avatar: 'avatar-daniel.jpg',
  },
  {
    quote: '“The first AI tool my team asked to keep. Guardrails made it easy to trust.”',
    name: 'Sara Lindqvist', role: 'Head of Product, Orbita', avatar: 'avatar-sara.jpg',
  },
];

export function HowItWorks() {
  const [active, setActive] = useState('connect');
  const tab = TABS.find((t) => t.id === active);

  return (
    <section id="how" className={sectionCls}>
      <SectionHead eyebrow="How it works">
        Live in <span className="gradient-text">three steps</span>
      </SectionHead>

      <Reveal>
        <div
          className="overflow-hidden rounded-[22px] bg-gradient-to-b from-surface2 to-surface"
          style={{ border: '1px solid var(--line)' }}
        >
          <div className="flex flex-wrap" role="tablist" aria-label="Setup steps" style={{ borderBottom: '1px solid var(--line)' }}>
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active === t.id}
                onClick={() => setActive(t.id)}
                className={`relative min-w-0 flex-1 px-2 py-5 font-bold transition-colors max-[760px]:px-1 max-[760px]:py-4 max-[760px]:text-[0.95rem] max-[400px]:text-[0.88rem] ${
                  active === t.id ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
                style={active === t.id ? { background: 'rgba(124,92,255,.1)' } : undefined}
              >
                {t.label}
                {active === t.id && (
                  <motion.span
                    layoutId="tab-underline"
                    className="absolute inset-x-0 bottom-0 h-[3px]"
                    style={{ background: 'var(--grad)' }}
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={tab.id}
              role="tabpanel"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 0.8, 0.24, 1] }}
              className="grid grid-cols-[1.1fr_.9fr] items-center gap-10 p-[clamp(1.8rem,4vw,3rem)] max-[980px]:grid-cols-1 max-[760px]:gap-6 max-[760px]:p-5"
            >
              <div className="min-w-0">
                <h3 className="mb-3 text-[1.7rem] font-bold leading-tight">{tab.title}</h3>
                <p className="mb-5 text-muted">{tab.text}</p>
                <ul className="tick-list">
                  {tab.ticks.map((tick) => <li key={tick}>{tick}</li>)}
                </ul>
              </div>
              <div className="tab-media photo min-w-0">
                <img
                  src={img(tab.photo)}
                  alt={tab.alt}
                  width={tab.w}
                  height={tab.h}
                  loading="lazy"
                  decoding="async"
                  className={tab.city ? 'tab-img-city' : ''}
                />
                <div className="tab-visual">{tab.overlay}</div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </Reveal>

      <div className="mt-6 grid grid-cols-3 gap-5 max-[980px]:mx-auto max-[980px]:max-w-[560px] max-[980px]:grid-cols-1">
        {QUOTES.map((q, i) => (
          <Reveal key={q.name} delay={i * 0.1}>
            <figure
              onPointerMove={trackGlow}
              className="glow-card h-full rounded-[18px] bg-surface p-7 transition duration-300 hover:-translate-y-[5px]"
              style={{ border: '1px solid var(--line)' }}
            >
              <blockquote className="mb-6 text-[1.05rem] leading-[1.6]">{q.quote}</blockquote>
              <figcaption className="flex items-center gap-3">
                <span className="photo block h-11 w-11 flex-none rounded-full">
                  <img
                    src={img(q.avatar)}
                    alt={`Portrait of ${q.name}`}
                    width="320"
                    height="320"
                    loading="lazy"
                    decoding="async"
                    className="rounded-full"
                  />
                </span>
                <span>
                  <strong className="block leading-tight">{q.name}</strong>
                  <small className="text-muted">{q.role}</small>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
