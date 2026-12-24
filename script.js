// Vela AI — interactions: menu, phone tilt, counters, tabs, pricing, FAQ, forms
(function () {
  "use strict";
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  function shake(el) {
    if (!el || reduceMotionSafe()) return;
    el.classList.remove("shake");
    void el.offsetWidth;
    el.classList.add("shake");
  }
  function reduceMotionSafe() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  }));

  /* ---------- Phone tilt (pointer + gentle scroll parallax) ---------- */
  const stage = document.getElementById("phoneStage");
  const phone = document.getElementById("phone");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let tiltX = 0, tiltY = 0, targetX = 0, targetY = 0;
  let scrollShift = 0, scrollScale = 1, scrollRotate = 0, tiltFrame = null;
  const floatCards = stage.querySelectorAll(".float-card");
  function applyTilt() {
    phone.style.transform =
      `rotateX(${tiltX.toFixed(2)}deg) rotateY(${(tiltY + scrollRotate).toFixed(2)}deg) ` +
      `translateY(${scrollShift.toFixed(1)}px) scale(${scrollScale.toFixed(3)})`;
  }
  function easeTilt() {
    tiltX += (targetX - tiltX) * 0.18;
    tiltY += (targetY - tiltY) * 0.18;
    applyTilt();
    if (Math.abs(targetX - tiltX) > 0.02 || Math.abs(targetY - tiltY) > 0.02) {
      tiltFrame = requestAnimationFrame(easeTilt);
    } else { tiltX = targetX; tiltY = targetY; applyTilt(); tiltFrame = null; }
  }
  function queueTilt() { if (!tiltFrame) tiltFrame = requestAnimationFrame(easeTilt); }
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    stage.addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      targetY = px * 16;
      targetX = -py * 12;
      floatCards.forEach((card, i) => {
        const depth = i === 0 ? -18 : 14;
        card.style.setProperty("--fx", `${(px * depth).toFixed(1)}px`);
        card.style.setProperty("--fy", `${(py * depth).toFixed(1)}px`);
      });
      queueTilt();
    });
    stage.addEventListener("pointerleave", () => {
      targetX = 0; targetY = 0;
      floatCards.forEach((card) => {
        card.style.setProperty("--fx", "0px");
        card.style.setProperty("--fy", "0px");
      });
      queueTilt();
    });
  }
  const header = document.querySelector(".site-header");
  let scrollTicking = false;
  function onScroll() {
    scrollTicking = false;
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
    if (reduceMotion) return;
    const r = stage.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, 1 - r.top / window.innerHeight));
    scrollShift = (progress - 0.5) * -36;
    scrollScale = 0.965 + progress * 0.06;
    scrollRotate = (0.5 - progress) * 7;
    applyTilt();
  }
  window.addEventListener("scroll", () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(onScroll);
  }, { passive: true });
  onScroll();

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll("[data-count]");
  function animateCount(el) {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const decimals = String(el.dataset.count).includes(".") ? 1 : 0;
    const duration = 1400;
    const start = performance.now();
    function frame(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    if (reduceMotion) { el.textContent = target.toFixed(decimals) + suffix; return; }
    requestAnimationFrame(frame);
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        entry.target.querySelectorAll("[data-count]").forEach(animateCount);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    counters.forEach(animateCount);
  }
  // Fallback: never leave above-the-fold content hidden if IO misfires
  setTimeout(() => {
    revealEls.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add("is-visible");
        el.querySelectorAll("[data-count]").forEach(animateCount);
      }
    });
  }, 700);

  /* ---------- Pointer-tracked card glow ---------- */
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".bento-card, .price-card, .quote").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  /* ---------- Hero email capture ---------- */
  const heroForm = document.getElementById("heroForm");
  const heroEmail = document.getElementById("heroEmail");
  const heroNote = document.getElementById("heroNote");
  const defaultNote = heroNote.innerHTML;
  heroForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = heroEmail.value.trim();
    heroNote.className = "form-note";
    if (!emailOk(email)) {
      heroNote.textContent = "Please enter a valid work email to join the waitlist.";
      heroNote.classList.add("is-error");
      shake(heroForm);
      heroEmail.focus();
      return;
    }
    heroNote.textContent = `You're in line, ${email} — check your inbox to confirm your spot.`;
    heroNote.classList.add("is-success");
    const countEl = document.getElementById("waitlistCount");
    if (countEl) countEl.textContent = "12,484";
    heroForm.reset();
    setTimeout(() => { heroNote.innerHTML = defaultNote; heroNote.className = "form-note"; }, 8000);
  });

  /* ---------- How-it-works tabs ---------- */
  const tabBtns = document.querySelectorAll(".tab-btn");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => { b.classList.remove("is-active"); b.setAttribute("aria-selected", "false"); });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      document.querySelectorAll(".tab-panel").forEach((panel) => {
        const active = panel.dataset.panel === btn.dataset.tab;
        panel.classList.toggle("is-active", active);
        panel.hidden = !active;
      });
    });
  });

  /* ---------- Pricing toggle ---------- */
  const billingBtns = document.querySelectorAll(".billing-btn");
  billingBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      billingBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const mode = btn.dataset.billing;
      document.querySelectorAll(".amount").forEach((el) => {
        el.textContent = mode === "yearly" ? el.dataset.yearly : el.dataset.monthly;
        el.classList.remove("price-pop");
        void el.offsetWidth;
        el.classList.add("price-pop");
      });
      document.querySelectorAll("[data-note]").forEach((el) => {
        el.textContent = mode === "yearly" ? "Per month, billed yearly" : "Billed monthly";
      });
    });
  });

  /* ---------- FAQ accordion (one open at a time) ---------- */
  document.querySelectorAll(".acc-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = btn.nextElementSibling;
      const wasOpen = btn.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".acc-btn").forEach((b) => {
        b.setAttribute("aria-expanded", "false");
        b.nextElementSibling.hidden = true;
      });
      if (!wasOpen) {
        btn.setAttribute("aria-expanded", "true");
        panel.hidden = false;
      }
    });
  });

  /* ---------- Waitlist form validation + success ---------- */
  const form = document.getElementById("waitlistForm");
  const error = document.getElementById("waitlistError");
  const success = document.getElementById("waitlistSuccess");
  const successDetail = document.getElementById("successDetail");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const team = form.team.value;
    success.hidden = true;
    let problem = "";
    if (name.length < 2) problem = "Please add your full name.";
    else if (!emailOk(email)) problem = "Please enter a valid work email address.";
    else if (!team) problem = "Please select your team size so we can plan your cohort.";
    if (problem) { error.textContent = problem; error.hidden = false; shake(form); return; }
    error.hidden = true;
    const position = 12484 + Math.floor(Math.random() * 40);
    successDetail.textContent =
      `Thanks, ${name.split(" ")[0]} — you're #${position.toLocaleString()} in line. ` +
      `We'll email ${email} when your cohort opens` +
      (form.updates.checked ? ", plus monthly product updates." : ".");
    success.hidden = false;
    form.querySelector("button[type=submit]").textContent = "Spot reserved ✓";
    form.querySelector("button[type=submit]").disabled = true;
  });

  /* ---------- Misc ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("toTop").addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
})();
