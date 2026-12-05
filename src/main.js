/**
 * @file main.js
 * Composition root / entry point aplikasi.
 * Menghubungkan data statis, komponen UI, modal checkout harga tetap, kalkulator paket custom,
 * dan form konsultasi admin.
 */

import { TESTIMONIALS, WORKFLOW_STEPS } from "./data/catalog.js";
import { initNavbar } from "./components/navbar.js";
import { initServicesSection } from "./components/servicesSection.js";
import { initCalculatorSection } from "./components/calculatorSection.js";
import { initFaqSection } from "./components/faqSection.js";
import { initOrderFormSection } from "./components/orderFormSection.js";
import { initCheckoutModal } from "./components/checkoutModal.js";
import { getIcon } from "./components/icons.js";
import { initScrollEffects } from "./components/scrollEffects.js";
import { showToast } from "./components/toast.js";

function renderWorkflowSteps() {
  const container = document.getElementById("workflow-grid");
  if (!container) return;

  container.innerHTML = WORKFLOW_STEPS.map(
    (item) => `
    <div class="nb-card ${item.bg} p-5 flex flex-col justify-between">
      <div>
        <span class="inline-block bg-white nb-border px-2.5 py-1 font-mono font-bold text-sm mb-4">
          STEP ${item.step}
        </span>
        <h3 class="font-display font-bold text-xl mb-2">${item.title}</h3>
        <p class="text-sm text-ink/85 leading-relaxed">${item.description}</p>
      </div>
    </div>
  `,
  ).join("");
}

function renderTestimonials() {
  const container = document.getElementById("testimonial-grid");
  if (!container) return;

  container.innerHTML = TESTIMONIALS.map(
    (t) => `
    <article class="nb-card ${t.bg} p-6 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 mb-4">
          <span class="bg-ink text-sun px-2.5 py-1 font-mono text-xs font-bold uppercase">${t.tag}</span>
          <span class="inline-flex items-center gap-0.5 text-ink" aria-label="Rating ${t.rating} dari 5">
            ${getIcon("star").repeat(t.rating)}
          </span>
        </div>
        <p class="text-sm md:text-base font-medium leading-relaxed mb-5">“${t.quote}”</p>
      </div>
      <div class="pt-4 border-t-2 border-ink/20">
        <p class="font-display font-bold text-base">${t.name}</p>
        <p class="text-xs font-mono text-ink/75">${t.role}</p>
      </div>
    </article>
  `,
  ).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initScrollEffects();
  renderWorkflowSteps();
  renderTestimonials();
  initFaqSection();

  const orderController = initOrderFormSection();
  const checkoutController = initCheckoutModal();

  const calculatorController = initCalculatorSection({
    onApplyEstimate: ({ estimate, levelLabel }) => {
      orderController?.prefillEstimate({
        estimateSummary: estimate.summaryText,
        levelLabel,
      });
    },
  });

  initServicesSection({
    onCheckoutFixed: (service) => {
      checkoutController?.open(service);
    },
    onCalculateCustom: (service) => {
      if (service.calcPreset) {
        calculatorController?.selectTaskType(service.calcPreset);
      }
      document
        .getElementById("kalkulator")
        ?.scrollIntoView({ behavior: "smooth" });
      showToast(
        `Kalkulator diset ke "${service.title}". Atur kebutuhanmu di bawah!`,
        "info",
      );
    },
    onConsultCustom: (service) => {
      orderController?.prefillService(service.title);
    },
  });
});
