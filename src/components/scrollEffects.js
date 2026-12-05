/**
 * @file scrollEffects.js
 * Mengelola smooth anchor scrolling, scroll progress bar tipis,
 * parallax ringan pada elemen hero, dan reveal visibilitas section via IntersectionObserver.
 * Semua efek otomatis dinonaktifkan jika user mengaktifkan prefers-reduced-motion.
 */

export function initScrollEffects() {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const revealElements = document.querySelectorAll("[data-reveal]");

  // 1. Scroll-Reveal untuk visibilitas section utama (sekali tampil, tidak berulang)
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -48px 0px",
      },
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  // 2. Smooth Anchor Scroll dengan offset navbar sticky
  if (!prefersReducedMotion) {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const targetId = anchor.getAttribute("href");
        if (!targetId || targetId === "#") return;

        const targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        e.preventDefault();
        const navOffset = 84;
        const targetY =
          targetEl.getBoundingClientRect().top + window.scrollY - navOffset;

        window.scrollTo({
          top: Math.max(0, targetY),
          behavior: "smooth",
        });
      });
    });
  }

  // 3. Progress Bar & Parallax Ringan (throttled via requestAnimationFrame)
  const progressBar = document.getElementById("scroll-progress");
  const parallaxTargets = document.querySelectorAll("[data-parallax]");
  let ticking = false;

  const updateOnScroll = () => {
    const scrollY = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    if (progressBar && docHeight > 0) {
      const progress = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
      progressBar.style.width = `${progress}%`;
    }

    // Parallax hanya aktif di desktop (>= 1024px) & dibatasi agar tetap nyaman dilihat
    if (!prefersReducedMotion && window.innerWidth >= 1024) {
      parallaxTargets.forEach((el) => {
        const speed = Number(el.dataset.parallax) || 0.05;
        const offset = Math.max(-24, Math.min(24, scrollY * speed));
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
    } else {
      parallaxTargets.forEach((el) => {
        el.style.transform = "";
      });
    }

    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true },
  );

  updateOnScroll();
}
