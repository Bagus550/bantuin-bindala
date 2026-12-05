/**
 * @file faqSection.js
 * Merender daftar FAQ interaktif (accordion) dengan pola aksesibilitas aria-expanded.
 */

import { FAQS } from "../data/catalog.js";

export function initFaqSection() {
  const container = document.getElementById("faq-list");
  if (!container) return;

  container.innerHTML = FAQS.map(
    (item, index) => `
    <div class="nb-card bg-white overflow-hidden">
      <button
        type="button"
        class="faq-trigger w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-display font-bold text-base md:text-lg hover:bg-sun/40 transition-colors cursor-pointer"
        aria-expanded="${index === 0 ? "true" : "false"}"
        data-faq-index="${index}"
      >
        <span>${item.question}</span>
        <span class="faq-icon w-8 h-8 nb-border bg-sun flex items-center justify-center font-mono font-bold text-lg shrink-0">
          ${index === 0 ? "−" : "+"}
        </span>
      </button>
      <div class="faq-panel px-5 pb-4 pt-1 text-sm md:text-base text-ink/85 leading-relaxed border-t-2 border-dashed border-ink/20 ${
        index === 0 ? "" : "hidden"
      }">
        ${item.answer}
      </div>
    </div>
  `,
  ).join("");

  const triggers = container.querySelectorAll(".faq-trigger");
  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = btn.nextElementSibling;
      const icon = btn.querySelector(".faq-icon");
      const isExpanded = btn.getAttribute("aria-expanded") === "true";

      // Tutup panel lain agar rapi
      triggers.forEach((otherBtn) => {
        if (otherBtn !== btn) {
          otherBtn.setAttribute("aria-expanded", "false");
          otherBtn.nextElementSibling?.classList.add("hidden");
          const otherIcon = otherBtn.querySelector(".faq-icon");
          if (otherIcon) otherIcon.textContent = "+";
        }
      });

      btn.setAttribute("aria-expanded", String(!isExpanded));
      panel?.classList.toggle("hidden", isExpanded);
      if (icon) icon.textContent = isExpanded ? "+" : "−";
    });
  });
}
