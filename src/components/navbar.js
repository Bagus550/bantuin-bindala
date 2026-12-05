/**
 * @file navbar.js
 * Mengelola interaksi navigasi mobile drawer dan penutupan otomatis saat link diklik.
 */

export function initNavbar() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (!toggleBtn || !mobileMenu) return;

  const toggleMenu = (forceClose = false) => {
    const isCurrentlyHidden = mobileMenu.classList.contains("hidden");
    const shouldOpen = forceClose ? false : isCurrentlyHidden;

    mobileMenu.classList.toggle("hidden", !shouldOpen);
    toggleBtn.setAttribute("aria-expanded", String(shouldOpen));
  };

  toggleBtn.addEventListener("click", () => toggleMenu(false));

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => toggleMenu(true));
  });
}
