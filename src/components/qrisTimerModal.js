import { apiFetch } from '../services/authService.js';

let activeInterval = null;
let expiryNotified = false;

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function formatMMSS(totalSeconds) {
  const s = Math.max(0, totalSeconds);
  const mins = String(Math.floor(s / 60)).padStart(2, '0');
  const secs = String(s % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

export function openQrisTimerModal({ order, qris, onUpdated, onConfirmed }) {
  clearInterval(activeInterval);
  expiryNotified = false;

  let modal = document.getElementById('qris-timer-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'qris-timer-modal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4';
    document.body.appendChild(modal);
  }

  const expiresMs = new Date(qris.expiresAt).getTime();
  const cooldownMs = new Date(qris.cooldownUntil).getTime();

  function renderActiveState(remainingSec) {
    modal.innerHTML = `
      <div class="nb-card nb-shadow-lg w-full max-w-md bg-white p-6 text-ink">
        <div class="flex items-center justify-between mb-3">
          <span class="nb-border bg-mint px-2.5 py-1 text-xs font-bold uppercase tracking-wider">QRIS Statis Aktif</span>
          <span class="nb-border bg-sun px-3 py-1 text-sm font-mono font-bold">
            Sisa: ${formatMMSS(remainingSec)}
          </span>
        </div>

        <p class="mb-1 text-sm text-ink/70">Kode Pesanan: <strong class="text-ink">${escapeHtml(order.order_code)}</strong></p>
        <p class="mb-4 font-display text-lg font-bold">Nominal: Rp${Number(order.amount).toLocaleString('id-ID')}</p>

        <div class="nb-border mx-auto mb-4 flex justify-center bg-paper p-4">
          <img src="${escapeHtml(qris.imageUrl)}" alt="QRIS Statis" class="h-56 w-56 object-contain" />
        </div>

        <p class="mb-4 text-center text-xs text-ink/70">
          Scan QRIS sebelum waktu habis. Jika overtime, tampilan akan terkunci selama 2 menit cooldown.
        </p>

        <div class="flex gap-2">
          <button id="btn-confirm-qris" class="nb-btn flex-1 bg-mint px-3 py-2.5 text-sm font-bold">
            Saya Sudah Bayar
          </button>
          <button id="btn-close-qris" class="nb-btn bg-white px-4 py-2.5 text-sm font-bold">
            Tutup
          </button>
        </div>
      </div>
    `;

    document.getElementById('btn-close-qris').onclick = () => {
      clearInterval(activeInterval);
      modal.remove();
    };

    document.getElementById('btn-confirm-qris').onclick = async () => {
      try {
        await apiFetch(`/orders/${order.order_code}/confirm-payment`, { method: 'POST' });
        clearInterval(activeInterval);
        modal.remove();
        if (onConfirmed) onConfirmed();
        else if (onUpdated) onUpdated();
      } catch (err) {
        alert(err.message);
      }
    };
  }

  function renderCooldownState(cooldownSec) {
    modal.innerHTML = `
      <div class="nb-card nb-shadow-lg w-full max-w-md bg-white p-6 text-center text-ink">
        <div class="nb-border mx-auto mb-3 inline-flex bg-pink px-3 py-1 text-xs font-bold uppercase">
          Waktu Tampil Habis (Overtime)
        </div>
        <h3 class="mb-2 font-display text-lg font-bold">QRIS Disembunyikan Sementara</h3>
        <p class="mb-4 text-sm text-ink/70">
          Kode QRIS untuk <strong>${escapeHtml(order.order_code)}</strong> melewati batas 1 menit.
          Kamu bisa menampilkan ulang setelah masa cooldown selesai:
        </p>
        <div class="nb-border mb-5 bg-sun py-3 font-mono text-2xl font-bold">
          ${formatMMSS(cooldownSec)}
        </div>
        <div class="flex gap-2">
          <button id="btn-retry-qris" ${cooldownSec > 0 ? 'disabled' : ''}
            class="nb-btn flex-1 px-3 py-2.5 text-sm font-bold ${
              cooldownSec > 0
                ? 'cursor-not-allowed bg-paper text-ink/50 opacity-70'
                : 'bg-mint'
            }">
            ${cooldownSec > 0 ? 'Menunggu Cooldown...' : 'Tampilkan Ulang QRIS'}
          </button>
          <button id="btn-close-cooldown" class="nb-btn bg-white px-4 py-2.5 text-sm font-bold">
            Ke Dashboard
          </button>
        </div>
      </div>
    `;

    document.getElementById('btn-close-cooldown').onclick = () => {
      clearInterval(activeInterval);
      modal.remove();
      window.location.href = './dashboard.html';
    };

    const retryBtn = document.getElementById('btn-retry-qris');
    if (retryBtn && cooldownSec <= 0) {
      retryBtn.onclick = async () => {
        try {
          const res = await apiFetch(`/orders/${order.order_code}/qris-session`, { method: 'POST' });
          openQrisTimerModal({ order: res.order, qris: res.qris, onUpdated });
        } catch (err) {
          alert(err.message);
        }
      };
    }
  }

  function tick() {
    const now = Date.now();
    if (now < expiresMs) {
      renderActiveState(Math.ceil((expiresMs - now) / 1000));
    } else if (now < cooldownMs) {
      renderCooldownState(Math.ceil((cooldownMs - now) / 1000));
      if (!expiryNotified) {
        expiryNotified = true;
        if (onUpdated) onUpdated();
      }
    } else {
      clearInterval(activeInterval);
      renderCooldownState(0);
      if (!expiryNotified) {
        expiryNotified = true;
        if (onUpdated) onUpdated();
      }
    }
  }

  tick();
  activeInterval = setInterval(tick, 1000);
}