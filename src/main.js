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
import {
  apiFetch,
  getToken,
  loginWithGoogle,
  onAuthChange,
} from "./services/authService.js";
import { renderUserDashboard } from "./components/userDashboard.js";
import { openQrisTimerModal } from "./components/qrisTimerModal.js";

const dashboardEl = document.getElementById("user-dashboard-container");
const currentPage = document.body.dataset.page || "landing";
const loginTriggerBtn = document.getElementById("btn-google-login");
const loginMobileBtn = document.getElementById("mobile-google-login");
const dashboardTriggerBtn = document.getElementById("btn-open-dashboard");
const dashboardMobileBtn = document.getElementById("mobile-open-dashboard");
const navUserAvatar = document.getElementById("nav-user-avatar");
const navUserFallback = document.getElementById("nav-user-fallback");
const navConsultationLink = document.getElementById("nav-consultation-link");
const mobileConsultationLink = document.getElementById("mobile-consultation-link");

navUserAvatar?.addEventListener("error", () => {
  navUserAvatar.style.display = "none";
  if (navUserFallback) navUserFallback.style.display = "inline-flex";
});

async function handleGoogleLogin() {
  if (currentPage !== "login") {
    window.location.href = "./login.html";
    return;
  }

  try {
    await loginWithGoogle();
  } catch (err) {
    if (err.code !== "auth/popup-closed-by-user") {
      const errorEl = document.getElementById("login-error");
      if (errorEl) {
        errorEl.textContent = err.message || "Gagal login dengan Google.";
        errorEl.classList.remove("hidden");
      } else {
        alert(err.message || "Gagal login dengan Google.");
      }
    }
  }
}

loginTriggerBtn?.addEventListener("click", handleGoogleLogin);
loginMobileBtn?.addEventListener("click", handleGoogleLogin);

function openDashboard() {
  const mobileMenu = document.getElementById("mobile-menu");
  const menuToggle = document.getElementById("mobile-menu-toggle");
  mobileMenu?.classList.add("hidden");
  menuToggle?.setAttribute("aria-expanded", "false");
  window.location.href = "./dashboard.html";
}

dashboardTriggerBtn?.addEventListener("click", openDashboard);
dashboardMobileBtn?.addEventListener("click", openDashboard);

onAuthChange((user) => {
  if (currentPage === "login" && user) {
    window.location.replace("./dashboard.html");
    return;
  }
  if (currentPage === "dashboard" && !user) {
    window.location.replace("./login.html");
    return;
  }

  if (loginTriggerBtn) loginTriggerBtn.style.display = user ? "none" : "inline-flex";
  if (loginMobileBtn) loginMobileBtn.style.display = user ? "none" : "block";
  if (dashboardTriggerBtn) dashboardTriggerBtn.style.display = user ? "flex" : "none";
  if (dashboardMobileBtn) dashboardMobileBtn.style.display = user ? "block" : "none";
  if (navConsultationLink) navConsultationLink.style.display = user ? "none" : "";
  if (mobileConsultationLink) mobileConsultationLink.style.display = user ? "none" : "";

  if (navUserAvatar) {
    if (user?.avatar_url) {
      navUserAvatar.alt = `Foto profil ${user.name || "pengguna"}`;
      navUserAvatar.src = user.avatar_url;
      navUserAvatar.style.display = "block";
      if (navUserFallback) navUserFallback.style.display = "none";
    } else {
      navUserAvatar.removeAttribute("src");
      navUserAvatar.style.display = "none";
      if (navUserFallback) {
        navUserFallback.textContent = user?.name?.trim()?.[0]?.toUpperCase() || "U";
        navUserFallback.style.display = user ? "inline-flex" : "none";
      }
    }
  }
  if (dashboardEl && user) {
    renderUserDashboard(dashboardEl, "ALL");
  }
});

function requireLogin() {
  if (getToken()) return true;
  window.location.href = "./login.html";
  return false;
}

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
  if (currentPage !== "landing") return;

  initNavbar();
  initScrollEffects();
  renderWorkflowSteps();
  renderTestimonials();
  initFaqSection();

  const orderController = initOrderFormSection({ beforeSubmit: requireLogin });
  const checkoutController = initCheckoutModal({
    async onCreateOrder({ service, customer, quantity }) {
      if (!getToken()) {
        window.location.href = "./login.html";
        throw new Error("Sesi login berakhir. Silakan masuk kembali.");
      }

      const { order } = await apiFetch("/orders", {
        method: "POST",
        body: JSON.stringify({
          serviceName: service.title,
          packageName: service.sku,
          notes: [
            `Nama: ${customer.name}`,
            `Kontak: ${customer.contact}`,
            `Deadline: ${customer.deadline}`,
            customer.notes,
          ]
            .filter(Boolean)
            .join("\n"),
          amount: Number(service.price) * quantity,
        }),
      });
      const session = await apiFetch(
        `/orders/${encodeURIComponent(order.order_code)}/qris-session`,
        { method: "POST" },
      );

      openQrisTimerModal({
        order: session.order,
        qris: session.qris,
        onConfirmed: () => {
          window.location.href = "./dashboard.html";
        },
      });
    },
  });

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
      if (!requireLogin()) return;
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
      if (!requireLogin()) return;
      orderController?.prefillService(service.title);
    },
  });
});
