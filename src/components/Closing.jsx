import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from './Reveal.jsx';
import Logo from './Logo.jsx';
import { SectionHead } from './Sections.jsx';
import { emailOk, img } from '../data.js';

const sectionCls =
  'relative z-[1] mx-auto max-w-shell px-[clamp(1.25rem,5vw,3rem)] py-[clamp(4.5rem,9vw,7.5rem)] max-[560px]:px-[1.1rem]';

/* ---------------- Pricing ---------------- */
const PLANS = [
  {
    name: 'Starter', desc: 'For individuals drowning in email.', monthly: 12, yearly: 9, cta: 'Join waitlist',
    features: ['Inbox triage & smart drafts', '1 connected account', 'Daily brief', 'Community support'],
  },
  {
    name: 'Pro', desc: 'For professionals who live in meetings.', monthly: 29, yearly: 23, cta: 'Join waitlist', featured: true,
    features: ['Everything in Starter', 'Calendar planning & follow-ups', 'Meeting briefs & recaps', 'Up to 5 connected tools', 'Priority support'],
  },
  {
    name: 'Team', desc: 'For teams that run on shared context.', monthly: 79, yearly: 63, cta: 'Talk to us',
    features: ['Everything in Pro', 'Shared team briefs', 'Admin console & SSO', 'Unlimited integrations', 'Dedicated success manager'],
  },
];

export function Pricing() {
  const [billing, setBilling] = useState('monthly');
  return (
    <section id="pricing" className={sectionCls}>
      <SectionHead eyebrow="Pricing">
        Simple plans, <span className="gradient-text">serious time back</span>
      </SectionHead>

      <Reveal className="-mt-6 mb-12 text-center">
        <div
          className="inline-flex max-w-full rounded-full p-1"
          role="group"
          aria-label="Billing period"
          style={{ border: '1px solid var(--line)', background: 'rgba(255,255,255,.04)' }}
        >
          {[
            ['monthly', <>Monthly</>],
            ['yearly', <>Yearly <em className="text-[0.82rem] not-italic text-cyan2">−20%</em></>],
          ].map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              aria-pressed={billing === mode}
              onClick={() => setBilling(mode)}
              className={`relative rounded-full px-6 py-[0.55rem] font-bold transition-colors max-[400px]:px-4 max-[400px]:text-[0.92rem] ${
                billing === mode ? 'text-white' : 'text-muted'
              }`}
            >
              {billing === mode && (
                <motion.span
                  layoutId="billing-pill"
                  className="absolute inset-0 rounded-full"
                  style={{ background: 'var(--grad)' }}
                  transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                />
              )}
              <span className="relative z-[1]">{label}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <div className="grid grid-cols-3 items-stretch gap-5 max-[980px]:mx-auto max-[980px]:max-w-[560px] max-[980px]:grid-cols-1 max-[560px]:gap-7">
        {PLANS.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 0.1}>
            <article
              className="relative flex h-full flex-col rounded-[22px] bg-gradient-to-b from-surface2 to-surface p-9 transition duration-300 hover:-translate-y-[5px] max-[560px]:p-6"
              style={{
                border: plan.featured ? '1px solid rgba(139,108,255,.7)' : '1px solid var(--line)',
                boxShadow: plan.featured ? '0 24px 60px rgba(124,92,255,.35)' : undefined,
              }}
            >
              {plan.featured && (
                <p
                  className="absolute -top-[14px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-[0.35rem] text-[0.78rem] font-extrabold uppercase tracking-[0.06em] text-white"
                  style={{ background: 'var(--grad)' }}
                >
                  Most popular
                </p>
              )}
              <h3 className="text-[1.35rem] font-bold">{plan.name}</h3>
              <p className="mb-6 mt-1 text-muted">{plan.desc}</p>
              <p className="text-[3rem] font-extrabold leading-none">
                <span className="align-top text-[1.5rem]">$</span>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={billing}
                    className="inline-block"
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.22, 0.8, 0.24, 1] }}
                  >
                    {billing === 'yearly' ? plan.yearly : plan.monthly}
                  </motion.span>
                </AnimatePresence>
                <span className="text-base font-semibold text-muted"> / month</span>
              </p>
              <p className="mb-6 mt-2 text-[0.85rem] text-faint">
                {billing === 'yearly' ? 'Per month, billed yearly' : 'Billed monthly'}
              </p>
              <ul className="tick-list mb-8">
                {plan.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <a href="#waitlist" className={`btn mt-auto w-full ${plan.featured ? 'btn-primary' : 'btn-ghost'}`}>
                {plan.cta}
              </a>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="mt-8 text-center text-muted">All plans free during beta. Prices in USD, cancel any time.</p>
      </Reveal>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
const FAQS = [
  ['When does Vela launch?', 'We are onboarding the waitlist in weekly cohorts during beta, with public launch planned for later this year. Joining the waitlist reserves your place in line — earlier sign-ups get in first.'],
  ['Will Vela send email without asking me?', 'Only if you allow it. By default every draft waits for your approval. You can whitelist trusted senders or routine task types for automatic sending, and change the rules at any time.'],
  ['What happens to my data?', 'Your data is encrypted in transit and at rest, never sold, and never used to train shared models. You can export or permanently delete everything from settings, and revoke tool access instantly.'],
  ['Which tools does Vela connect to?', 'Email and calendar first — Gmail, Outlook and Google Calendar — plus Slack, Notion, Drive, Linear and 40+ more. If your stack is missing, tell us on the waitlist form and we will prioritise it.'],
  ['Can I cancel during beta?', 'Yes. Beta is free and requires no card. When paid plans begin, you choose whether to continue — nothing is charged automatically.'],
];

export function Faq() {
  const [open, setOpen] = useState(-1);
  return (
    <section id="faq" className={`${sectionCls} max-w-[860px]`}>
      <SectionHead eyebrow="FAQ">
        Questions, <span className="gradient-text">answered</span>
      </SectionHead>
      <Reveal>
        <div className="flex flex-col gap-3">
          {FAQS.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={q} className="overflow-hidden rounded-2xl bg-surface" style={{ border: '1px solid var(--line)' }}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-[1.02rem] font-bold max-[560px]:px-[1.15rem] max-[560px]:py-4"
                >
                  {q}
                  <span
                    className="grid h-[30px] w-[30px] flex-none place-items-center rounded-full text-[1.15rem] text-cyan2 transition duration-300"
                    style={{
                      border: '1px solid var(--line)',
                      transform: isOpen ? 'rotate(45deg)' : 'none',
                      background: isOpen ? 'rgba(124,92,255,.2)' : 'transparent',
                    }}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 0.8, 0.24, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-muted max-[560px]:px-[1.15rem]">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- Waitlist ---------------- */
export function Waitlist() {
  const [form, setForm] = useState({ name: '', email: '', team: '', updates: false });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [shake, setShake] = useState(0);
  const set = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    let problem = '';
    if (name.length < 2) problem = 'Please add your full name.';
    else if (!emailOk(email)) problem = 'Please enter a valid work email address.';
    else if (!form.team) problem = 'Please select your team size so we can plan your cohort.';
    if (problem) {
      setError(problem);
      setSuccess('');
      setShake((s) => s + 1);
      return;
    }
    setError('');
    const position = 12484 + Math.floor(Math.random() * 40);
    setSuccess(
      `Thanks, ${name.split(' ')[0]} — you're #${position.toLocaleString()} in line. ` +
        `We'll email ${email} when your cohort opens` +
        (form.updates ? ', plus monthly product updates.' : '.'),
    );
  };

  return (
    <section id="waitlist" className={sectionCls}>
      <Reveal>
        <div
          className="waitlist-card relative grid grid-cols-[1.05fr_.95fr] items-center gap-[clamp(2rem,5vw,4rem)] overflow-hidden rounded-[28px] p-[clamp(2rem,5vw,3.6rem)] shadow-deep max-[980px]:grid-cols-1 max-[560px]:rounded-[22px] max-[560px]:p-6"
          style={{
            border: '1px solid rgba(139,108,255,.45)',
            background:
              'linear-gradient(150deg,rgba(124,92,255,.22),rgba(34,211,238,.08) 55%,rgba(244,114,182,.14))',
          }}
        >
          <img
            className="waitlist-bg"
            src={img('waitlist-team.jpg')}
            alt=""
            aria-hidden="true"
            width="1400"
            height="934"
            loading="lazy"
            decoding="async"
          />
          <div className="relative min-w-0">
            <p className="eyebrow mb-4">Early access</p>
            <h2 className="text-[clamp(2rem,4.4vw,3.2rem)] font-extrabold leading-[1.08] tracking-[-0.02em] max-[560px]:text-[2rem]">
              Be first in line
              <br />
              when Vela opens.
            </h2>
            <p className="mb-6 mt-5 max-w-[28rem] text-[#c9cbee]">
              Tell us where to send your invite. We onboard in weekly cohorts and will never spam you —
              one email when your seat is ready.
            </p>
            <ul className="tick-list text-[#dfe1ff]">
              <li>Free throughout beta</li>
              <li>Founding-member pricing locked for life</li>
              <li>Direct line to the product team</li>
            </ul>
          </div>

          <form
            key={shake}
            onSubmit={submit}
            noValidate
            className={`relative flex min-w-0 flex-col gap-4 rounded-[20px] p-[clamp(1.5rem,3vw,2.2rem)] backdrop-blur ${shake ? 'shake' : ''}`}
            style={{ background: 'rgba(10,11,28,.72)', border: '1px solid var(--line)' }}
          >
            <label className="flex flex-col gap-2 text-[0.92rem] font-semibold">
              Full name
              <input className="field" type="text" name="name" autoComplete="name" placeholder="e.g. Alex Rivera" value={form.name} onChange={set('name')} />
            </label>
            <label className="flex flex-col gap-2 text-[0.92rem] font-semibold">
              Work email
              <input className="field" type="email" name="email" autoComplete="email" placeholder="you@company.com" value={form.email} onChange={set('email')} />
            </label>
            <label className="flex flex-col gap-2 text-[0.92rem] font-semibold">
              Team size
              <select className="field" name="team" value={form.team} onChange={set('team')}>
                <option value="" className="text-black">Select team size</option>
                {['Just me', '2–10', '11–50', '51–200', '200+'].map((o) => (
                  <option key={o} className="text-black">{o}</option>
                ))}
              </select>
            </label>
            <label className="flex cursor-pointer items-start gap-3 font-normal text-muted">
              <input
                type="checkbox"
                name="updates"
                checked={form.updates}
                onChange={set('updates')}
                className="mt-1 h-[17px] w-[17px] flex-none accent-[#7c5cff]"
              />
              Also send me product updates (monthly, no spam)
            </label>
            {error && (
              <p className="text-[0.92rem] text-[#fda4af]" role="alert">{error}</p>
            )}
            <button type="submit" className="btn btn-primary w-full" disabled={Boolean(success)}>
              {success ? 'Spot reserved ✓' : 'Reserve my spot'}
            </button>
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-[14px] px-5 py-4"
                  role="status"
                  style={{ background: 'rgba(52,211,153,.13)', border: '1px solid rgba(52,211,153,.45)' }}
                >
                  <strong>🎉 You&apos;re on the list!</strong>
                  <p className="mt-1 text-[#c9f5e2]">{success}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- Footer ---------------- */
const FOOTER_NAV = [
  ['Product', [['#features', 'Features'], ['#how', 'How it works'], ['#pricing', 'Pricing'], ['#waitlist', 'Waitlist']]],
  ['Company', [['#faq', 'FAQ'], ['#how', 'About'], ['#waitlist', 'Contact'], ['#pricing', 'Careers']]],
  ['Legal', [['#faq', 'Privacy'], ['#faq', 'Terms'], ['#faq', 'Security']]],
];

export function Footer() {
  return (
    <footer className="relative z-[1] border-t bg-night2" style={{ borderColor: 'var(--line)' }}>
      <div className="mx-auto grid max-w-shell grid-cols-[2fr_1fr_1fr_1fr] gap-10 px-[clamp(1.25rem,5vw,3rem)] pb-10 pt-14 max-[980px]:grid-cols-2 max-[560px]:grid-cols-1 max-[560px]:px-[1.1rem]">
        <div className="min-w-0">
          <Logo id="lg2" />
          <p className="mt-4 max-w-[20rem] text-muted">
            The agent that handles the busywork, so your team can do the real work.
          </p>
        </div>
        {FOOTER_NAV.map(([title, links]) => (
          <nav key={title} aria-label={title} className="flex min-w-0 flex-col gap-3">
            <h4 className="mb-1 font-bold">{title}</h4>
            {links.map(([href, label]) => (
              <a key={label} href={href} className="text-muted hover:text-ink">{label}</a>
            ))}
          </nav>
        ))}
      </div>
      <div
        className="mx-auto flex max-w-shell flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t px-[clamp(1.25rem,5vw,3rem)] py-6 text-[0.9rem] text-faint max-[560px]:px-[1.1rem]"
        style={{ borderColor: 'var(--line)' }}
      >
        <p>© {new Date().getFullYear()} Vela AI. A fictional product created for design practice.</p>
        <p className="font-semibold">
          Powered by{' '}
          <a
            href="https://www.linkedin.com/in/mohamed-nasser-9588a533b"
            target="_blank"
            rel="noopener"
            className="gradient-text font-extrabold tracking-[0.04em] hover:underline hover:underline-offset-4"
          >
            MNX
          </a>
        </p>
        <button
          type="button"
          className="font-bold text-cyan2"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            })
          }
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
