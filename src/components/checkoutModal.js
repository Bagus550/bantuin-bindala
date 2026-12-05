/**
 * @file checkoutModal.js
 * Modal checkout ringkas khusus produk Harga Tetap (Fixed Price),
 * terhubung ke checkoutService & paymentGatewayAdapter agar siap integrasi Payment Gateway.
 */

import { formatRupiah } from "../services/estimatorService.js";
import {
  processFixedCheckout,
  validateCheckoutCustomer,
} from "../services/checkoutService.js";
import { getIcon } from "./icons.js";
import { showToast } from "./toast.js";

export function initCheckoutModal() {
  const modal = document.getElementById("checkout-modal");
  const content = document.getElementById("checkout-modal-content");
  if (!modal || !content) return null;

  let activeService = null;
  let quantity = 1;

  const closeModal = () => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    activeService = null;
  };

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });

  const renderModal = (service) => {
    const total = (Number(service.price) || 0) * quantity;

    content.innerHTML = `
      <div class="flex items-start justify-between gap-4 mb-4">
        <div class="flex flex-wrap items-center gap-2">
          <span class="inline-block px-3 py-1 text-xs font-mono font-bold uppercase nb-border bg-mint">
            Paket Gacor
          </span>
          <span class="inline-block px-2.5 py-1 text-xs font-mono font-bold nb-border bg-paper">
            SKU: ${service.sku}
          </span>
        </div>
        <button
          type="button"
          id="close-checkout-modal"
          class="nb-btn bg-white w-9 h-9 flex items-center justify-center"
          aria-label="Tutup modal checkout"
        >
          ${getIcon("close")}
        </button>
      </div>

      <h3 class="font-display font-bold text-2xl mb-1">${service.title}</h3>
      <p class="text-xs font-mono text-ink/75 mb-4">Estimasi pengerjaan: ${service.eta} • ${service.unit}</p>

      <div class="nb-border bg-paper p-3.5 mb-4">
        <p class="font-mono text-[11px] uppercase font-bold mb-2">Yang Kamu Dapatkan:</p>
        <ul class="space-y-1.5">
          ${service.features
            .map(
              (f) => `
            <li class="flex items-start gap-2 text-xs sm:text-sm font-medium">
              <span class="inline-flex items-center justify-center w-4 h-4 bg-mint nb-border shrink-0 mt-0.5">${getIcon("check")}</span>
              <span>${f}</span>
            </li>
          `,
            )
            .join("")}
        </ul>
      </div>

      <form id="checkout-form" class="space-y-3" novalidate>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label for="co-name" class="block font-display font-bold text-xs mb-1">Nama Panggilan *</label>
            <input id="co-name" name="name" type="text" placeholder="Contoh: Raka" class="nb-input w-full px-3 py-2 text-sm" />
            <p data-co-error="name" class="hidden text-xs font-bold text-red-600 mt-1"></p>
          </div>
          <div>
            <label for="co-contact" class="block font-display font-bold text-xs mb-1">No. WA / Email Aktif *</label>
            <input id="co-contact" name="contact" type="text" placeholder="0812xxxx / email" class="nb-input w-full px-3 py-2 text-sm" />
            <p data-co-error="contact" class="hidden text-xs font-bold text-red-600 mt-1"></p>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label for="co-deadline" class="block font-display font-bold text-xs mb-1">Target Deadline *</label>
            <input id="co-deadline" name="deadline" type="text" placeholder="Besok jam 19.00" class="nb-input w-full px-3 py-2 text-sm" />
            <p data-co-error="deadline" class="hidden text-xs font-bold text-red-600 mt-1"></p>
          </div>
          <div>
            <label class="block font-display font-bold text-xs mb-1">Jumlah Paket</label>
            <div class="flex items-center gap-2">
              <button type="button" id="co-qty-dec" class="nb-btn bg-white w-9 h-9 font-mono font-bold text-base">−</button>
              <span id="co-qty-val" class="nb-border bg-white px-4 py-1.5 font-mono font-bold text-sm min-w-[3rem] text-center">${quantity}</span>
              <button type="button" id="co-qty-inc" class="nb-btn bg-white w-9 h-9 font-mono font-bold text-base">+</button>
            </div>
          </div>
        </div>

        <div>
          <label for="co-notes" class="block font-display font-bold text-xs mb-1">Catatan Singkat / Link Soal (Opsional)</label>
          <textarea id="co-notes" name="notes" rows="2" placeholder="Misal: pakai Tailwind CSS, atau sensor DHT22 + LCD I2C." class="nb-input w-full px-3 py-2 text-sm"></textarea>
        </div>

        <div class="pt-3 border-t-2 border-dashed border-ink/30 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span class="block text-[11px] font-mono uppercase text-ink/70">Total Pasti</span>
            <span id="co-total-price" class="font-display font-bold text-2xl">${formatRupiah(total)}</span>
          </div>
          <button type="submit" id="co-submit-btn" class="nb-btn bg-sun px-5 py-3 font-display font-bold text-sm sm:text-base">
            Pesan &amp; Lanjut Bayar →
          </button>
        </div>
      </form>
    `;

    document
      .getElementById("close-checkout-modal")
      ?.addEventListener("click", closeModal);

    const updateTotalUI = () => {
      const qtyEl = document.getElementById("co-qty-val");
      const totalEl = document.getElementById("co-total-price");
      if (qtyEl) qtyEl.textContent = String(quantity);
      if (totalEl)
        totalEl.textContent = formatRupiah(
          (Number(service.price) || 0) * quantity,
        );
    };

    document.getElementById("co-qty-dec")?.addEventListener("click", () => {
      if (quantity > 1) {
        quantity -= 1;
        updateTotalUI();
      }
    });

    document.getElementById("co-qty-inc")?.addEventListener("click", () => {
      if (quantity < 10) {
        quantity += 1;
        updateTotalUI();
      }
    });

    const form = document.getElementById("checkout-form");
    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      form.querySelectorAll("[data-co-error]").forEach((el) => {
        el.textContent = "";
        el.classList.add("hidden");
      });

      const customer = {
        name: form.elements.name.value,
        contact: form.elements.contact.value,
        deadline: form.elements.deadline.value,
        notes: form.elements.notes.value,
      };

      const { valid, errors } = validateCheckoutCustomer(customer);
      if (!valid) {
        Object.entries(errors).forEach(([field, msg]) => {
          const errEl = form.querySelector(`[data-co-error="${field}"]`);
          if (errEl) {
            errEl.textContent = msg;
            errEl.classList.remove("hidden");
          }
        });
        showToast("Lengkapi data checkout terlebih dahulu ya!", "warning");
        return;
      }

      const submitBtn = document.getElementById("co-submit-btn");
      if (submitBtn) submitBtn.disabled = true;

      try {
        const { orderDraft, paymentResult } = await processFixedCheckout(
          activeService,
          customer,
          quantity,
        );
        showToast(
          `${paymentResult.message} (${orderDraft.orderId})`,
          "success",
        );

        if (
          paymentResult.mode === "snap_popup" &&
          window.snap &&
          paymentResult.snapToken
        ) {
          window.snap.pay(paymentResult.snapToken);
        } else if (paymentResult.redirectUrl) {
          window.open(
            paymentResult.redirectUrl,
            "_blank",
            "noopener,noreferrer",
          );
        }
        closeModal();
      } catch {
        showToast("Gagal memproses checkout. Coba lagi sebentar.", "warning");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  };

  return {
    open(service) {
      activeService = service;
      quantity = 1;
      renderModal(service);
      modal.classList.remove("hidden");
      modal.classList.add("flex");
    },
  };
}
