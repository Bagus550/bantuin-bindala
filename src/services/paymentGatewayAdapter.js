/**
 * @file paymentGatewayAdapter.js
 * Adapter Pattern untuk mengabstraksi proses pembayaran produk Harga Tetap.
 * Memungkinkan integrasi Midtrans Snap / Xendit / Tripay di masa depan
 * tanpa mengubah UI checkoutModal.js atau logika checkoutService.js.
 */

import { BRAND_CONFIG, PAYMENT_CONFIG } from "../data/catalog.js";
import { formatRupiah } from "./estimatorService.js";

/**
 * Memformat pesan invoice WhatsApp untuk fallback pembayaran manual (QRIS/Transfer).
 * @param {Object} orderDraft
 * @returns {string}
 */
export function buildInvoiceWhatsAppUrl(orderDraft) {
  const lines = [
    `Halo admin *${BRAND_CONFIG.name}*! Saya ingin *Pesan Langsung (Harga Tetap)*:`,
    "",
    `• *Order ID:* ${orderDraft.orderId}`,
    `• *SKU Paket:* ${orderDraft.sku}`,
    `• *Produk:* ${orderDraft.title}`,
    `• *Total Harga:* ${formatRupiah(orderDraft.totalAmount)}`,
    "",
    `• *Nama:* ${orderDraft.customer.name}`,
    `• *Kontak:* ${orderDraft.customer.contact}`,
    `• *Deadline:* ${orderDraft.customer.deadline}`,
  ];

  if (orderDraft.customer.notes) {
    lines.push(`• *Catatan/Brief:* ${orderDraft.customer.notes}`);
  }

  lines.push(
    "",
    "Mohon kirimkan QRIS / rekening pembayaran untuk Order ID di atas. Terima kasih!",
  );
  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

const gatewayAdapters = {
  /**
   * Provider aktif saat ini (static/tanpa backend): mengarahkan ke WhatsApp dengan Order ID & nominal pasti.
   */
  async manual_wa(orderDraft) {
    return {
      provider: "manual_wa",
      mode: "redirect",
      orderId: orderDraft.orderId,
      redirectUrl: buildInvoiceWhatsAppUrl(orderDraft),
      message:
        "Invoice pesanan dibuat! Membuka WhatsApp admin untuk konfirmasi pembayaran.",
    };
  },

  /**
   * Kerangka siap pakai untuk integrasi backend Midtrans Snap / Xendit / Tripay.
   * Aktifkan dengan mengubah PAYMENT_CONFIG.activeProvider dan menyediakan endpoint backend.
   */
  async external_gateway(orderDraft) {
    const response = await fetch(PAYMENT_CONFIG.apiEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderDraft),
    });

    if (!response.ok) {
      throw new Error(`Gateway error (${response.status})`);
    }

    const data = await response.json();
    return {
      provider: PAYMENT_CONFIG.activeProvider,
      mode: data.snapToken ? "snap_popup" : "redirect",
      orderId: orderDraft.orderId,
      snapToken: data.snapToken || null,
      redirectUrl: data.paymentUrl || data.invoiceUrl || null,
      message: "Sesi pembayaran gateway siap.",
    };
  },
};

/**
 * Menjalankan inisiasi pembayaran sesuai provider yang dikonfigurasi di PAYMENT_CONFIG.
 * @param {Object} orderDraft
 * @returns {Promise<Object>}
 */
export async function initiatePayment(orderDraft) {
  const provider = PAYMENT_CONFIG.activeProvider;
  const handler = gatewayAdapters[provider] || gatewayAdapters.external_gateway;
  return handler(orderDraft);
}
