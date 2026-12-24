import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { emailOk, img } from '../data.js';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.05 + i * 0.13, ease: [0.22, 0.8, 0.24, 1] },
  }),
};

function Counter({ target, suffix }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const reduce = useReducedMotion();
  const decimals = String(target).includes('.') ? 1 : 0;

  useEffect(() => {
    if (reduce) {
      setValue(target);
      return undefined;
    }
    let raf;
    let started = false;
    const run = () => {
      if (started) return;
      started = true;
      const start = performance.now();
      const frame = (now) => {
        const p = Math.min(1, (now - start) / 1400);
        setValue(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    };
    const el = ref.current;
    let io;
    if (el && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && run()),
        { threshold: 0.2 },
      );
      io.observe(el);
    } else run();
    const fallback = setTimeout(run, 900);
    return () => {
      io?.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(fallback);
    };
  }, [target, reduce]);

  return (
    <strong ref={ref} className="block text-[1.9rem] font-extrabold tabular-nums max-[560px]:text-[1.45rem]">
      {value.toFixed(decimals)}
      {suffix}
    </strong>
  );
}

const TASKS = [
  { done: true, icon: '✓', title: 'Follow-up sent', sub: 'To Maya · design review notes', time: '9:02' },
  { done: false, icon: '◐', title: 'Draft ready for review', sub: 'Proposal for Northwind Studio', time: '9:15' },
  { done: false, icon: '◐', title: 'Meeting prepped', sub: 'Brief + talking points attached', time: '10:30' },
];

function PhoneMockup() {
  return (
    <div className="phone" aria-label="Preview of the Vela mobile app">
      <div className="phone-notch" aria-hidden="true" />
      <div className="phone-screen">
        <div className="flex items-center justify-between">
          <div>
            <small className="block text-muted">Good morning</small>
            <strong className="text-[1.1rem]">Alex Rivera</strong>
          </div>
          <span
            className="grid h-[42px] w-[42px] place-items-center rounded-full text-[0.82rem] font-extrabold text-white"
            style={{ background: 'var(--grad)' }}
          >
            AR
          </span>
        </div>
        <motion.div
          className="app-card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6, ease: [0.22, 0.8, 0.24, 1] }}
        >
          <p className="mb-1 text-[0.8rem] font-bold uppercase tracking-[0.08em] text-cyan2">✦ Vela&apos;s brief</p>
          <p className="text-[0.94rem]">3 meetings today, 2 drafts ready, and the Q3 report needs your eyes before 4 PM.</p>
          <div className="app-progress"><span style={{ width: '72%' }} /></div>
          <small className="text-muted">Day planned · 72% handled</small>
        </motion.div>
        {TASKS.map((t, i) => (
          <motion.div
            key={t.title}
            className="app-card flex items-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 + i * 0.15, duration: 0.6, ease: [0.22, 0.8, 0.24, 1] }}
          >
            <motion.span
              className={`check ${t.done ? '' : 'pending'}`}
              initial={{ scale: 0.4 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1 + i * 0.15, type: 'spring', stiffness: 320, damping: 14 }}
            >
              {t.icon}
            </motion.span>
            <div className="min-w-0">
              <strong className="block text-[0.92rem] leading-tight">{t.title}</strong>
              <small className="text-[0.8rem] text-muted">{t.sub}</small>
            </div>
            <time className="ml-auto text-[0.78rem] text-muted">{t.time}</time>
          </motion.div>
        ))}
        <div className="mt-1 flex flex-col gap-2">
          <motion.p
            className="bubble user"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25, duration: 0.55 }}
          >
            Move my 2 PM and tell the team
          </motion.p>
          <motion.p
            className="bubble vela"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.45, duration: 0.55 }}
          >
            Done — moved to Thursday 11 AM and messaged #product. Anything else?
          </motion.p>
        </div>
        <div
          className="mt-auto flex items-center justify-between rounded-full py-[0.65rem] pl-4 pr-3 text-[0.9rem] text-faint"
          style={{ border: '1px solid var(--line)', background: 'rgba(255,255,255,.04)' }}
        >
          <span>Ask Vela anything…</span>
          <span
            className="grid h-8 w-8 place-items-center rounded-full font-extrabold text-white"
            style={{ background: 'var(--grad)' }}
          >
            ↑
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const stageRef = useRef(null);
  const reduce = useReducedMotion();
  const [email, setEmail] = useState('');
  const [note, setNote] = useState(null); // {kind, text}
  const [count, setCount] = useState('12,483');
  const [shake, setShake] = useState(0);

  /* Pointer tilt (springed) */
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-8, 8]), { stiffness: 140, damping: 16 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), { stiffness: 140, damping: 16 });
  const photoAX = useSpring(useTransform(px, [-0.5, 0.5], [9, -9]), { stiffness: 90, damping: 18 });
  const photoAY = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), { stiffness: 90, damping: 18 });
  const photoBX = useTransform(photoAX, (v) => v * -0.7);
  const photoBY = useTransform(photoAY, (v) => v * -0.7);
  const float1X = useTransform(px, [-0.5, 0.5], [9, -9]);
  const float2X = useTransform(px, [-0.5, 0.5], [-7, 7]);

  /* Scroll parallax + zoom on the phone as the hero scrolls by */
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ['start end', 'end start'] });
  const scrollY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [26, -26]);
  const scrollScale = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [1, 1, 1] : [0.97, 1.015, 0.985]);
  const scrollRotate = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [3.5, -3.5]);

  const onPointerMove = (e) => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return;
    const r = stageRef.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  const submit = (e) => {
    e.preventDefault();
    const value = email.trim();
    if (!emailOk(value)) {
      setNote({ kind: 'error', text: 'Please enter a valid work email to join the waitlist.' });
      setShake((s) => s + 1);
      return;
    }
    setNote({ kind: 'success', text: `You're in line, ${value} — check your inbox to confirm your spot.` });
    setCount('12,484');
    setEmail('');
    setTimeout(() => setNote(null), 8000);
  };

  return (
    <section className="relative z-[1] mx-auto grid max-w-shell grid-cols-[1.12fr_.88fr] items-center gap-[clamp(2.5rem,5vw,4.5rem)] px-[clamp(1.25rem,5vw,3rem)] pb-[clamp(3rem,6vw,5rem)] pt-[clamp(3.5rem,7vw,6rem)] max-[980px]:grid-cols-1 max-[560px]:gap-9 max-[560px]:pt-10">
      <div className="min-w-0">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="mb-6 inline-flex items-center gap-2 rounded-full px-4 py-[0.45rem] text-[0.85rem] font-semibold text-[#cfd2ff]"
          style={{ border: '1px solid var(--line)', background: 'rgba(124,92,255,.12)' }}
        >
          <span className="pulse-dot" /> Launching soon · Waitlist open
        </motion.p>
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="text-[clamp(2.7rem,6.2vw,4.7rem)] font-extrabold leading-[1.08] tracking-[-0.02em] max-[560px]:text-[2.55rem]"
        >
          Your busywork,
          <br />
          <span className="gradient-text">handled by Vela.</span>
        </motion.h1>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mb-9 mt-6 max-w-[34rem] text-[clamp(1.05rem,2vw,1.25rem)] text-muted"
        >
          Vela is an AI agent that reads your inbox, plans your day, drafts the follow-ups and chases
          the loose ends — so you can do the work only you can do.
        </motion.p>
        <motion.form
          key={shake}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          onSubmit={submit}
          noValidate
          className={`flex max-w-[32rem] gap-3 max-[760px]:flex-col ${shake ? 'shake' : ''}`}
        >
          <label className="sr-only" htmlFor="heroEmail">Work email</label>
          <input
            id="heroEmail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            autoComplete="email"
            className="hero-email min-w-0 flex-1 rounded-full px-5 py-[0.95rem] text-ink placeholder:text-faint focus:outline-none"
            style={{ border: '1px solid var(--line)', background: 'rgba(255,255,255,.05)', font: 'inherit' }}
          />
          <button type="submit" className="btn btn-primary">Get early access</button>
        </motion.form>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
          className={`mt-4 text-[0.9rem] ${
            note?.kind === 'error' ? 'text-[#fda4af]' : note?.kind === 'success' ? 'text-[#6ee7b7]' : 'text-muted'
          }`}
          role={note ? 'status' : undefined}
        >
          {note ? (
            note.text
          ) : (
            <>
              Free during beta · No card required · <strong className="text-ink">{count}</strong> people in line
            </>
          )}
        </motion.p>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={5}
          className="mt-11 flex flex-wrap gap-10 max-[560px]:mt-9 max-[560px]:grid max-[560px]:grid-cols-3 max-[560px]:gap-4"
        >
          <div><Counter target={6.5} suffix=" hrs" /><span className="text-[0.86rem] text-muted max-[560px]:text-[0.78rem]">saved weekly, avg.</span></div>
          <div><Counter target={98} suffix="%" /><span className="text-[0.86rem] text-muted max-[560px]:text-[0.78rem]">drafts approved as-is</span></div>
          <div><Counter target={40} suffix="+" /><span className="text-[0.86rem] text-muted max-[560px]:text-[0.78rem]">tools connected</span></div>
        </motion.div>
      </div>

      <div
        ref={stageRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="relative flex min-w-0 flex-col items-center max-[980px]:mt-4"
        style={{ perspective: 1100 }}
      >
        <motion.figure
          className="hero-photo hero-photo-a photo"
          aria-hidden="true"
          initial={{ opacity: 0, y: 18, rotate: -12 }}
          animate={{ opacity: 1, y: 0, rotate: -7 }}
          transition={{ delay: 0.55, duration: 0.9, ease: [0.22, 0.8, 0.24, 1] }}
          style={{ x: photoAX, y: photoAY }}
        >
          <img src={img('hero-team.jpg')} alt="" width="720" height="480" decoding="async" />
        </motion.figure>
        <motion.figure
          className="hero-photo hero-photo-b photo"
          aria-hidden="true"
          initial={{ opacity: 0, y: 18, rotate: 11 }}
          animate={{ opacity: 1, y: 0, rotate: 6 }}
          transition={{ delay: 0.75, duration: 0.9, ease: [0.22, 0.8, 0.24, 1] }}
          style={{ x: photoBX, y: photoBY }}
        >
          <img src={img('hero-phone.jpg')} alt="" width="640" height="480" decoding="async" />
        </motion.figure>

        <motion.div
          initial={{ opacity: 0, y: 46, rotateX: 9, rotateY: -7, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.25, duration: 1.1, ease: [0.22, 0.8, 0.24, 1] }}
          style={{
            rotateX: reduce ? 0 : rotateX,
            rotateY: reduce ? 0 : rotateY,
            y: scrollY,
            scale: scrollScale,
            rotate: scrollRotate,
            transformStyle: 'preserve-3d',
          }}
        >
          <PhoneMockup />
        </motion.div>

        <motion.div className="float-card float-1" aria-hidden="true" style={{ x: float1X }}>
          <span className="text-[1.25rem]">✉</span>
          <div>
            <strong className="block text-[0.9rem] leading-tight max-[400px]:text-[0.82rem]">Inbox zero</strong>
            <small className="text-muted max-[400px]:text-[0.74rem]">14 threads triaged</small>
          </div>
        </motion.div>
        <motion.div className="float-card float-2" aria-hidden="true" style={{ x: float2X }}>
          <span className="text-[1.25rem]">◷</span>
          <div>
            <strong className="block text-[0.9rem] leading-tight max-[400px]:text-[0.82rem]">2.5 hrs back</strong>
            <small className="text-muted max-[400px]:text-[0.74rem]">this week so far</small>
          </div>
        </motion.div>
        <p className="relative z-[1] mt-6 text-[0.85rem] text-faint">Move your cursor — Vela tilts with you</p>
      </div>
    </section>
  );
}
