/**
 * @file estimatorService.js
 * Pure business logic untuk menghitung estimasi biaya dan waktu pengerjaan.
 * Tidak bergantung pada DOM sehingga mudah diuji secara independen.
 */

import { CALCULATOR_CONFIG } from "../data/catalog.js";

/**
 * Memformat angka menjadi string mata uang Rupiah.
 * @param {number} amount
 * @returns {string}
 */
export function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Menghitung rentang estimasi harga & durasi berdasarkan input pengguna.
 * @param {Object} params
 * @param {string} params.levelId - 'starter' | 'standard' | 'custom-pro'
 * @param {string} params.taskTypeId - 'makalah' | 'soal' | 'ppt' | 'coding'
 * @param {number} params.volume - Jumlah halaman/soal/slide/modul
 * @param {string} params.urgencyId - 'reguler' | 'kilat' | 'super-kilat'
 * @param {string[]} params.extraIds - Daftar ID fitur tambahan
 * @returns {{
 *   minPrice: number,
 *   maxPrice: number,
 *   estimatedDays: string,
 *   summaryText: string,
 *   unitLabel: string
 * }}
 */
export function calculateEstimate({
  levelId,
  taskTypeId,
  volume,
  urgencyId,
  extraIds = [],
}) {
  const level =
    CALCULATOR_CONFIG.levels.find((item) => item.id === levelId) ||
    CALCULATOR_CONFIG.levels[0];

  const taskType =
    CALCULATOR_CONFIG.taskTypes.find((item) => item.id === taskTypeId) ||
    CALCULATOR_CONFIG.taskTypes[0];

  const urgency =
    CALCULATOR_CONFIG.urgencies.find((item) => item.id === urgencyId) ||
    CALCULATOR_CONFIG.urgencies[0];

  const safeVolume = Math.max(
    taskType.min,
    Math.min(taskType.max, Number(volume) || taskType.defaultVol),
  );

  const extrasTotal = extraIds.reduce((sum, extraId) => {
    const found = CALCULATOR_CONFIG.extras.find((e) => e.id === extraId);
    return sum + (found ? found.price : 0);
  }, 0);

  const rawCore =
    (level.basePrice + safeVolume * taskType.unitPrice) *
    level.multiplier *
    urgency.multiplier;
  const totalEstimate = Math.round((rawCore + extrasTotal) / 5000) * 5000;

  // Rentang +/- 10% agar transparan untuk variasi kompleksitas brief
  const minPrice = Math.max(
    25000,
    Math.round((totalEstimate * 0.9) / 5000) * 5000,
  );
  const maxPrice = Math.round((totalEstimate * 1.1) / 5000) * 5000;

  const extraLabels = extraIds
    .map((id) => CALCULATOR_CONFIG.extras.find((e) => e.id === id)?.label)
    .filter(Boolean);

  const summaryText = [
    `Skala: ${level.label}`,
    `Jenis: ${taskType.label} (${safeVolume} ${taskType.unitLabel})`,
    `Urgensi: ${urgency.label}`,
    extraLabels.length > 0 ? `Tambahan: ${extraLabels.join(", ")}` : null,
    `Estimasi: ${formatRupiah(minPrice)} – ${formatRupiah(maxPrice)}`,
  ]
    .filter(Boolean)
    .join(" | ");

  return {
    minPrice,
    maxPrice,
    estimatedDays: urgency.daysText,
    summaryText,
    unitLabel: taskType.unitLabel,
  };
}
