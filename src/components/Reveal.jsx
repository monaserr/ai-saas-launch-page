import { useEffect, useRef, useState } from 'react';

/**
 * Scroll reveal that can never leave a section blank: an
 * IntersectionObserver, a scroll/resize position check and a periodic
 * in-viewport sweep all mark the element visible once it reaches the
 * screen (or has already been scrolled past).
 */
export default function Reveal({ children, className = '', delay = 0, style, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return undefined;
    }
    const check = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 1.12 && r.bottom > 0) setVisible(true);
      else if (r.bottom <= 0) setVisible(true); // already scrolled past
    };
    check();
    let io;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && setVisible(true)),
        { threshold: 0, rootMargin: '0px 0px 15% 0px' },
      );
      io.observe(el);
    }
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; check(); });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const sweep = setInterval(check, 250);
    return () => {
      io?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      clearInterval(sweep);
    };
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}s`, ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}
