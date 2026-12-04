/**
 * @file orderService.js
 * Pure logic untuk validasi form konsultasi/order dan pembentukan URL WhatsApp.
 */

import { BRAND_CONFIG } from '../data/catalog.js';

/**
 * Validasi payload order dari form konsultasi.
 * @param {Object} payload
 * @returns {{ valid: boolean, errors: Record<string, string> }}
 */
export function validateOrderPayload(payload) {
  const errors = {};

  if (!payload.name || payload.name.trim().length < 2) {
    errors.name = 'Nama minimal 2 karakter ya.';
  }

  if (!payload.contact || payload.contact.trim().length < 6) {
    errors.contact = 'Masukkan nomor WhatsApp atau username Telegram yang aktif.';
  }

  if (!payload.level) {
    errors.level = 'Pilih jenjang pendidikan terlebih dahulu.';
  }

  if (!payload.subject || payload.subject.trim().length < 3) {
    errors.subject = 'Tuliskan mata pelajaran / mata kuliah / stack pemrograman.';
  }

  if (!payload.deadline) {
    errors.deadline = 'Tentukan tanggal/waktu deadline.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Membuat teks pesan terstruktur untuk WhatsApp.
 * @param {Object} payload
 * @returns {string}
 */
export function formatOrderMessage(payload) {
  const lines = [
    `Halo admin *${BRAND_CONFIG.name}*! Saya mau konsultasi tugas coding:`,
    '',
    `• *Nama:* ${payload.name.trim()}`,
    `• *Kontak:* ${payload.contact.trim()}`,
    `• *Jenjang:* ${payload.level}`,
    `• *Stack / Matkul / Topik:* ${payload.subject.trim()}`,
    `• *Deadline:* ${payload.deadline}`,
  ];

  if (payload.serviceInterest) {
    lines.push(`• *Layanan Dipilih:* ${payload.serviceInterest}`);
  }

  if (payload.estimateSummary) {
    lines.push(`• *Catatan Kalkulator:* ${payload.estimateSummary}`);
  }

  if (payload.notes && payload.notes.trim()) {
    lines.push(`• *Detail Tambahan:* ${payload.notes.trim()}`);
  }

  lines.push('', 'Mohon info ketersediaan tutornya ya. Terima kasih!');
  return lines.join('\n');
}

/**
 * Menghasilkan URL WhatsApp `wa.me` siap buka.
 * @param {Object} payload
 * @returns {string}
 */
export function buildWhatsAppUrl(payload) {
  const text = formatOrderMessage(payload);
  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
