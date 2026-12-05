/**
 * @file orderFormSection.js
 * Mengelola form konsultasi/order, validasi input, preview pesan WhatsApp, dan prefill dari layanan/kalkulator.
 */

import {
  buildWhatsAppUrl,
  formatOrderMessage,
  validateOrderPayload,
} from "../services/orderService.js";
import { showToast } from "./toast.js";

export function initOrderFormSection({ beforeSubmit } = {}) {
  const form = document.getElementById("order-form");
  const previewBox = document.getElementById("wa-preview-text");
  const copyBtn = document.getElementById("copy-order-btn");
  const estimateInput = document.getElementById("order-estimate-summary");
  const serviceBadge = document.getElementById("order-selected-badge");
  const serviceInput = document.getElementById("order-service-interest");

  if (!form) return;

  const getPayload = () => ({
    name: form.elements.name.value,
    contact: form.elements.contact.value,
    level: form.elements.level.value,
    subject: form.elements.subject.value,
    deadline: form.elements.deadline.value,
    notes: form.elements.notes.value,
    serviceInterest: serviceInput?.value || "",
    estimateSummary: estimateInput?.value || "",
  });

  const clearErrors = () => {
    form.querySelectorAll("[data-error-for]").forEach((el) => {
      el.textContent = "";
      el.classList.add("hidden");
    });
  };

  const showErrors = (errors) => {
    Object.entries(errors).forEach(([field, msg]) => {
      const errorEl = form.querySelector(`[data-error-for="${field}"]`);
      if (errorEl) {
        errorEl.textContent = msg;
        errorEl.classList.remove("hidden");
      }
    });
  };

  const refreshPreview = () => {
    if (!previewBox) return;
    const payload = getPayload();
    if (!payload.name && !payload.subject) {
      previewBox.textContent =
        "Isi form di samping untuk melihat preview pesan konsultasi WhatsApp otomatis kamu di sini...";
      return;
    }
    previewBox.textContent = formatOrderMessage({
      ...payload,
      name: payload.name || "Nama Kamu",
      contact: payload.contact || "08xxxxxxxxxx",
      subject: payload.subject || "Tech Stack / Topik Proyek",
      deadline: payload.deadline || "Segera",
    });
  };

  form.addEventListener("input", () => {
    clearErrors();
    refreshPreview();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (beforeSubmit && !beforeSubmit()) return;
    clearErrors();

    const payload = getPayload();
    const { valid, errors } = validateOrderPayload(payload);

    if (!valid) {
      showErrors(errors);
      showToast("Lengkapi dulu kolom yang masih merah ya!", "warning");
      return;
    }

    const waUrl = buildWhatsAppUrl(payload);
    showToast("Brief siap! Membuka WhatsApp admin...", "success");
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  copyBtn?.addEventListener("click", async () => {
    const payload = getPayload();
    const { valid, errors } = validateOrderPayload(payload);
    if (!valid) {
      showErrors(errors);
      showToast("Isi data wajib dulu sebelum menyalin pesan.", "warning");
      return;
    }

    try {
      await navigator.clipboard.writeText(formatOrderMessage(payload));
      showToast("Teks konsultasi berhasil disalin ke clipboard!", "info");
    } catch {
      showToast(
        "Gagal menyalin otomatis. Kamu bisa salin manual dari kotak preview.",
        "warning",
      );
    }
  });

  refreshPreview();

  return {
    prefillService(serviceTitle) {
      if (serviceInput) serviceInput.value = serviceTitle;
      if (serviceBadge) {
        serviceBadge.textContent = `Layanan: ${serviceTitle}`;
        serviceBadge.classList.remove("hidden");
      }
      refreshPreview();
      document
        .getElementById("konsultasi")
        ?.scrollIntoView({ behavior: "smooth" });
      showToast(
        `"${serviceTitle}" dipilih! Lengkapi brief di bawah ya.`,
        "info",
      );
    },
    prefillEstimate({ estimateSummary, levelLabel }) {
      if (estimateInput) estimateInput.value = estimateSummary;
      if (levelLabel && form.elements.level) {
        const matchOption = Array.from(form.elements.level.options).find(
          (opt) =>
            levelLabel.toLowerCase().includes(opt.value.toLowerCase()) ||
            opt.value
              .toLowerCase()
              .includes(levelLabel.toLowerCase().split(" ")[0]),
        );
        if (matchOption) form.elements.level.value = matchOption.value;
      }
      refreshPreview();
      document
        .getElementById("konsultasi")
        ?.scrollIntoView({ behavior: "smooth" });
      showToast("Estimasi kalkulator berhasil dimasukkan ke form!", "success");
    },
  };
}
