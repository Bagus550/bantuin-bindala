/**
 * @file checkoutService.js
 * Pure business logic untuk validasi checkout produk Harga Tetap
 * dan pembuatan struktur OrderDraft standar yang kompatibel dengan Payment Gateway.
 */

import { PAYMENT_CONFIG } from "../data/catalog.js";
import { initiatePayment } from "./paymentGatewayAdapter.js";

/**
 * Menghasilkan ID pesanan unik dengan format BNT-YYYYMMDD-XXXX.
 * @returns {string}
 */
export function generateOrderId() {
  const now = new Date();
  const datePart = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("");
  const randPart = String(Math.floor(1000 + Math.random() * 9000));
  return `BNT-${datePart}-${randPart}`;
}

/**
 * Validasi input checkout pembeli untuk produk Harga Tetap.
 * @param {Object} customer
 * @returns {{ valid: boolean, errors: Record<string, string> }}
 */
export function validateCheckoutCustomer(customer) {
  const errors = {};

  if (!customer.name || customer.name.trim().length < 2) {
    errors.name = "Nama minimal 2 karakter.";
  }
  if (!customer.contact || customer.contact.trim().length < 6) {
    errors.contact =
      "Masukkan No. WhatsApp atau email aktif untuk pengiriman file.";
  }
  if (!customer.deadline || customer.deadline.trim().length < 2) {
    errors.deadline = "Isi target deadline pengerjaan.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Membentuk objek OrderDraft standar untuk payment gateway maupun pencatatan order.
 * @param {Object} service - Item layanan dengan pricingType === 'fixed'
 * @param {Object} customer - Data pembeli yang sudah tervalidasi
 * @param {number} [quantity=1]
 * @returns {Object}
 */
export function createOrderDraft(service, customer, quantity = 1) {
  const qty = Math.max(1, Number(quantity) || 1);
  const unitPrice = Number(service.price) || 0;

  return {
    orderId: generateOrderId(),
    sku: service.sku || service.id.toUpperCase(),
    productId: service.id,
    title: service.title,
    pricingType: "fixed",
    unitPrice,
    quantity: qty,
    totalAmount: unitPrice * qty,
    currency: PAYMENT_CONFIG.currency,
    paymentProvider: PAYMENT_CONFIG.activeProvider,
    status: "pending_payment",
    customer: {
      name: customer.name.trim(),
      contact: customer.contact.trim(),
      deadline: customer.deadline.trim(),
      notes: (customer.notes || "").trim(),
    },
    createdAt: new Date().toISOString(),
  };
}

/**
 * Memproses checkout produk Harga Tetap melalui paymentGatewayAdapter.
 * @param {Object} service
 * @param {Object} customer
 * @param {number} [quantity=1]
 */
export async function processFixedCheckout(service, customer, quantity = 1) {
  const orderDraft = createOrderDraft(service, customer, quantity);
  const paymentResult = await initiatePayment(orderDraft);
  return { orderDraft, paymentResult };
}
