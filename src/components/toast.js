/**
 * @file toast.js
 * Komponen notifikasi toast bergaya Neo-Brutalism yang dapat dipanggil dari komponen mana saja.
 */

let toastTimer = null;

/**
 * Menampilkan notifikasi toast di pojok kanan bawah.
 * @param {string} message
 * @param {'success' | 'info' | 'warning'} variant
 */
export function showToast(message, variant = "success") {
  const container = document.getElementById("nb-toast-container");
  if (!container) return;

  const bgMap = {
    success: "bg-mint",
    info: "bg-sun",
    warning: "bg-pink",
  };

  const bgClass = bgMap[variant] || bgMap.success;

  container.innerHTML = `
    <div class="nb-card ${bgClass} px-4 py-3 flex items-center gap-3 max-w-sm nb-pop-in" role="status" aria-live="polite">
      <span class="inline-flex items-center justify-center w-7 h-7 bg-white nb-border font-mono font-bold text-sm shrink-0">!</span>
      <p class="text-sm font-bold text-ink leading-snug">${message}</p>
    </div>
  `;

  if (toastTimer) {
    clearTimeout(toastTimer);
  }

  toastTimer = setTimeout(() => {
    container.innerHTML = "";
  }, 3500);
}
