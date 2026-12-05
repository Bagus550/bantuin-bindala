/**
 * @file servicesSection.js
 * Merender filter kategori layanan, kartu katalog (Harga Tetap vs Paket Custom),
 * dan modal detail layanan interaktif.
 */

import { SERVICE_CATEGORIES, SERVICES } from "../data/catalog.js";
import { formatRupiah } from "../services/estimatorService.js";
import { getIcon } from "./icons.js";

/**
 * @param {Object} options
 * @param {(service: Object) => void} options.onCheckoutFixed - Callback untuk paket Harga Tetap (langsung checkout)
 * @param {(service: Object) => void} options.onCalculateCustom - Callback untuk paket Custom (arahkan ke kalkulator)
 * @param {(service: Object) => void} options.onConsultCustom - Callback untuk paket Custom (arahkan ke form konsultasi)
 */
export function initServicesSection({
  onCheckoutFixed,
  onCalculateCustom,
  onConsultCustom,
}) {
  const filterContainer = document.getElementById("service-filters");
  const gridContainer = document.getElementById("service-grid");
  const modal = document.getElementById("service-modal");
  const modalContent = document.getElementById("service-modal-content");

  if (!filterContainer || !gridContainer) return;

  let activeCategory = "all";

  const renderFilters = () => {
    filterContainer.innerHTML = SERVICE_CATEGORIES.map((cat) => {
      const isActive = cat.id === activeCategory;
      const activeClasses = isActive
        ? "bg-ink text-sun translate-x-[2px] translate-y-[2px] shadow-[2px_2px_0px_#121212]"
        : "bg-white text-ink hover:bg-sun";

      return `
        <button
          type="button"
          data-category="${cat.id}"
          class="nb-btn px-4 py-2.5 font-display font-bold text-sm md:text-base flex items-center gap-2 ${activeClasses}"
          aria-pressed="${isActive}"
        >
          ${getIcon(cat.icon)}
          <span>${cat.label}</span>
        </button>
      `;
    }).join("");

    filterContainer.querySelectorAll("button[data-category]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        renderFilters();
        renderCards();
      });
    });
  };

  const openModal = (service) => {
    if (!modal || !modalContent) return;
    const isFixed = service.pricingType === "fixed";
    const priceLabel = isFixed ? "Paket Gacor" : "Mulai Dari";
    const formattedPrice = formatRupiah(
      isFixed ? service.price : service.priceStart,
    );
    const ctaText = isFixed ? "Checkout" : "Estimasi Harga";

    modalContent.innerHTML = `
      <div class="flex items-start justify-between gap-4 mb-4">
        <div class="flex flex-wrap items-center gap-2">
          <span class="inline-block px-3 py-1 text-xs font-mono font-bold uppercase nb-border ${service.accentBg}">
            ${service.badge}
          </span>
          <span class="inline-block px-2.5 py-1 text-xs font-mono font-bold nb-border bg-paper">
            ${service.sku}
          </span>
        </div>
        <button
          type="button"
          id="close-service-modal"
          class="nb-btn bg-white w-9 h-9 font-mono font-bold text-lg flex items-center justify-center"
          aria-label="Tutup detail layanan"
        >
          ${getIcon("close")}
        </button>
      </div>
      <h3 class="font-display font-bold text-2xl md:text-3xl mb-3">${service.title}</h3>
      <p class="text-sm md:text-base text-ink/85 leading-relaxed mb-5">${service.description}</p>
      <div class="nb-border bg-paper p-4 mb-5">
        <p class="font-mono text-xs uppercase font-bold mb-2">Yang Kamu Dapatkan:</p>
        <ul class="space-y-2">
          ${service.features
            .map(
              (feat) => `
              <li class="flex items-start gap-2.5 text-sm font-medium">
                <span class="inline-flex items-center justify-center w-5 h-5 bg-mint nb-border shrink-0 mt-0.5">${getIcon("check")}</span>
                <span>${feat}</span>
              </li>
            `,
            )
            .join("")}
        </ul>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-4 pt-2 border-t-2 border-dashed border-ink/30">
        <div>
          <span class="block text-xs font-mono uppercase text-ink/70">${priceLabel}</span>
          <span class="font-display font-bold text-2xl">${formattedPrice}</span>
          <span class="text-xs font-mono text-ink/75">/ ${service.unit}</span>
        </div>
        <button
          type="button"
          id="modal-pick-service"
          class="nb-btn ${isFixed ? "bg-mint" : "bg-sun"} px-5 py-3 font-display font-bold text-base"
        >
          ${ctaText}
        </button>
      </div>
    `;

    modal.classList.remove("hidden");
    modal.classList.add("flex");

    document
      .getElementById("close-service-modal")
      ?.addEventListener("click", closeModal);
    document
      .getElementById("modal-pick-service")
      ?.addEventListener("click", () => {
        closeModal();
        if (isFixed) {
          onCheckoutFixed?.(service);
        } else {
          onCalculateCustom?.(service);
        }
      });
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  };

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.classList.contains("hidden")) {
        closeModal();
      }
    });
  }

  const renderCards = () => {
    const filtered =
      activeCategory === "all"
        ? SERVICES
        : SERVICES.filter((item) => item.category === activeCategory);

    gridContainer.innerHTML = filtered
      .map((service) => {
        const isFixed = service.pricingType === "fixed";
        const priceLabel = isFixed ? "Paket Gacor" : "Mulai dari";
        const formattedPrice = formatRupiah(
          isFixed ? service.price : service.priceStart,
        );

        const actionButtons = isFixed
          ? `
            <button
              type="button"
              data-detail-id="${service.id}"
              class="nb-btn bg-white px-3 py-2 font-display font-bold text-xs md:text-sm"
            >
              Detail
            </button>
            <button
              type="button"
              data-checkout-id="${service.id}"
              class="nb-btn bg-mint px-3.5 py-2 font-display font-bold text-xs md:text-sm"
            >
              Checkout
            </button>
          `
          : `
            <button
              type="button"
              data-calc-id="${service.id}"
              class="nb-btn bg-white px-3 py-2 font-display font-bold text-xs md:text-sm"
            >
              Hitung Harga
            </button>
            <button
              type="button"
              data-consult-id="${service.id}"
              class="nb-btn bg-sun px-3.5 py-2 font-display font-bold text-xs md:text-sm"
            >
              Konsultasi
            </button>
          `;

        return `
        <article class="nb-card nb-card-interactive bg-white flex flex-col justify-between overflow-hidden nb-pop-in">
          <div>
            <div class="${service.accentBg} px-5 py-3 border-b-[3px] border-ink flex items-center justify-between gap-2">
              <span class="font-mono text-xs font-bold uppercase tracking-wide">${service.badge}</span>
              <span class="bg-white nb-border px-2 py-0.5 font-mono text-xs font-bold inline-flex items-center gap-1.5">${getIcon("clock")}<span>${service.eta}</span></span>
            </div>
            <div class="p-5">
              <h3 class="font-display font-bold text-xl mb-2">${service.title}</h3>
              <p class="text-sm text-ink/80 leading-relaxed mb-4">${service.description}</p>
              <ul class="space-y-1.5 mb-4">
                ${service.features
                  .map(
                    (f) => `
                    <li class="text-xs md:text-sm font-medium flex items-start gap-2">
                      <span class="font-bold text-ink">▪</span>
                      <span>${f}</span>
                    </li>
                  `,
                  )
                  .join("")}
              </ul>
            </div>
          </div>
          <div class="px-5 py-4 bg-paper border-t-[3px] border-ink flex items-center justify-between gap-3">
            <div>
              <span class="block font-mono text-[11px] uppercase text-ink/70">${priceLabel}</span>
              <span class="font-display font-bold text-lg">${formattedPrice}</span>
            </div>
            <div class="flex items-center gap-2">
              ${actionButtons}
            </div>
          </div>
        </article>
      `;
      })
      .join("");

    gridContainer.querySelectorAll("button[data-detail-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = SERVICES.find((s) => s.id === btn.dataset.detailId);
        if (found) openModal(found);
      });
    });

    gridContainer
      .querySelectorAll("button[data-checkout-id]")
      .forEach((btn) => {
        btn.addEventListener("click", () => {
          const found = SERVICES.find((s) => s.id === btn.dataset.checkoutId);
          if (found) onCheckoutFixed?.(found);
        });
      });

    gridContainer.querySelectorAll("button[data-calc-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = SERVICES.find((s) => s.id === btn.dataset.calcId);
        if (found) onCalculateCustom?.(found);
      });
    });

    gridContainer.querySelectorAll("button[data-consult-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = SERVICES.find((s) => s.id === btn.dataset.consultId);
        if (found) onConsultCustom?.(found);
      });
    });
  };

  renderFilters();
  renderCards();
}
