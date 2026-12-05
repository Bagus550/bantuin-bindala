import { apiFetch, getCurrentUser, logout } from '../services/authService.js';
import { openQrisTimerModal } from './qrisTimerModal.js';

const STATUS_BADGE = {
  PENDING_PAYMENT: { label: 'Menunggu Pembayaran', cls: 'bg-sun text-ink' },
  QRIS_EXPIRED: { label: 'QRIS Overtime', cls: 'bg-pink text-ink' },
  WAITING_VERIFICATION: { label: 'Menunggu Verifikasi Admin', cls: 'bg-sky text-ink' },
  IN_PROGRESS: { label: 'Sedang Dikerjakan', cls: 'bg-lavender text-ink' },
  COMPLETED: { label: 'Selesai', cls: 'bg-mint text-ink' },
  CANCELLED: { label: 'Dibatalkan', cls: 'bg-paper text-ink' },
};
let cooldownRefreshInterval = null;

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

export async function renderUserDashboard(container, statusFilter = 'ALL') {
  clearInterval(cooldownRefreshInterval);
  cooldownRefreshInterval = null;
  const user = getCurrentUser();

  if (!user) {
    container.innerHTML = `
      <div class="nb-card nb-shadow bg-white p-8 text-center">
        <h2 class="mb-2 font-display text-xl font-bold">Dashboard Pesanan</h2>
        <p class="mb-4 text-sm text-ink/70">Masuk dengan akun Google untuk melihat status dan riwayat pesananmu.</p>
        <button type="button" class="btn-dashboard-login nb-btn bg-sun px-4 py-2 text-sm font-bold">
          Masuk dengan Google
        </button>
      </div>
    `;
    container.querySelector('.btn-dashboard-login')?.addEventListener('click', () => {
      document.getElementById('btn-google-login')?.click();
    });
    return;
  }

  container.innerHTML = `<div class="nb-card bg-white p-6 text-sm font-semibold">Memuat dashboard pesanan...</div>`;

  try {
    const query = statusFilter !== 'ALL' ? `?status=${encodeURIComponent(statusFilter)}` : '';
    const { summary, orders } = await apiFetch(`/orders${query}`);

    container.innerHTML = `
      <div class="space-y-6">
        <!-- Header Profil & Ringkasan -->
        <div class="nb-card nb-shadow flex flex-col justify-between gap-4 bg-white p-6 sm:flex-row sm:items-center">
          <div class="flex items-center gap-4">
            <img src="${escapeHtml(user.avatar_url || '')}" alt="${escapeHtml(user.name)}" class="h-14 w-14 rounded-full border-[3px] border-ink bg-sun object-cover shadow-[3px_3px_0_#121212]" />
            <div>
              <h2 class="font-display text-lg font-bold">${escapeHtml(user.name)}</h2>
              <p class="text-xs text-ink/65">${escapeHtml(user.email)}</p>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <div class="nb-border min-w-20 bg-sun px-4 py-2 text-center">
              <div class="font-mono text-xs font-bold uppercase">Aktif</div>
              <div class="font-display text-xl font-bold">${summary.active}</div>
            </div>
            <div class="nb-border min-w-20 bg-mint px-4 py-2 text-center">
              <div class="font-mono text-xs font-bold uppercase">Selesai</div>
              <div class="font-display text-xl font-bold">${summary.completed}</div>
            </div>
            <button id="btn-logout-dashboard" class="nb-btn bg-pink px-3 py-2 text-xs font-bold">
              Keluar
            </button>
          </div>
        </div>

        <!-- Filter Status -->
        <div class="flex flex-wrap gap-2">
          ${['ALL', 'PENDING_PAYMENT', 'QRIS_EXPIRED', 'WAITING_VERIFICATION', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']
            .map(
              (st) => `
              <button data-filter="${st}" class="filter-btn nb-btn px-3.5 py-1.5 text-xs font-bold ${
                statusFilter === st
                  ? 'bg-ink text-sun'
                  : 'bg-white text-ink hover:bg-sun'
              }">
                ${st === 'ALL' ? 'Semua' : STATUS_BADGE[st].label}
              </button>`
            )
            .join('')}
        </div>

        <!-- List History Pesanan -->
        <div class="space-y-3">
          ${
            orders.length === 0
              ? `<div class="nb-card bg-paper p-8 text-center text-sm font-semibold text-ink/70">
                   Belum ada pesanan pada kategori ini.
                 </div>`
              : orders
                  .map((order) => {
                    const badge = STATUS_BADGE[order.status] || STATUS_BADGE.PENDING_PAYMENT;
                    const canPay = ['PENDING_PAYMENT', 'QRIS_EXPIRED'].includes(order.status);
                    const inCooldown = order.qrisTiming?.state === 'COOLDOWN';

                    return `
                      <div class="nb-card flex flex-col justify-between gap-4 bg-white p-5 sm:flex-row sm:items-center">
                        <div>
                          <div class="mb-2 flex flex-wrap items-center gap-2">
                            <span class="nb-border bg-paper px-2 py-1 font-mono text-xs font-bold">${escapeHtml(order.order_code)}</span>
                            <span class="nb-border px-2.5 py-1 text-xs font-bold ${badge.cls}">
                              ${badge.label}
                            </span>
                          </div>
                          <h3 class="font-display font-bold">${escapeHtml(order.service_name)}</h3>
                          <p class="mt-1 inline-block bg-mint px-2 py-1 font-mono text-sm font-bold">
                            Rp${Number(order.amount).toLocaleString('id-ID')}
                          </p>
                          ${
                            inCooldown
                              ? `<p class="dashboard-cooldown mt-2 inline-block bg-pink px-2 py-1 text-xs font-bold" data-until="${escapeHtml(order.qrisTiming.cooldownUntil)}">Cooldown QRIS: tunggu ${order.qrisTiming.cooldownRemainingSeconds} detik lagi</p>`
                              : ''
                          }
                        </div>

                        ${
                          canPay
                            ? `<div class="flex gap-2">
                                 <button data-pay="${escapeHtml(order.order_code)}"
                                   class="btn-open-qris nb-btn px-4 py-2 text-xs font-bold ${
                                     inCooldown
                                       ? 'bg-paper text-ink/60'
                                       : 'bg-sun text-ink'
                                   }">
                                   ${inCooldown ? 'Cek Cooldown' : 'Tampilkan QRIS (60d)'}
                                 </button>
                               </div>`
                            : ''
                        }
                      </div>
                    `;
                  })
                  .join('')
          }
        </div>
      </div>
    `;

    document.getElementById('btn-logout-dashboard')?.addEventListener('click', async () => {
      await logout();
      renderUserDashboard(container, statusFilter);
    });

    container.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => renderUserDashboard(container, btn.dataset.filter));
    });

    cooldownRefreshInterval = setInterval(() => {
      container.querySelectorAll('.dashboard-cooldown').forEach((element) => {
        const remaining = Math.max(
          0,
          Math.ceil((new Date(element.dataset.until).getTime() - Date.now()) / 1000),
        );
        element.textContent = remaining
          ? `Cooldown QRIS: tunggu ${remaining} detik lagi`
          : 'Cooldown selesai. QRIS bisa ditampilkan kembali.';
      });
    }, 1000);

    container.querySelectorAll('.btn-open-qris').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const orderCode = btn.dataset.pay;
        try {
          const res = await apiFetch(`/orders/${orderCode}/qris-session`, { method: 'POST' });
          openQrisTimerModal({
            order: res.order,
            qris: res.qris,
            onUpdated: () => renderUserDashboard(container, statusFilter),
          });
        } catch (err) {
          if (err.status === 429 && err.data?.cooldownUntil) {
            // Tetap buka modal agar user melihat countdown cooldown 2 menit berjalan live
            const targetOrder = orders.find((o) => o.order_code === orderCode);
            openQrisTimerModal({
              order: targetOrder,
              qris: {
                expiresAt: new Date(0).toISOString(),
                cooldownUntil: err.data.cooldownUntil,
              },
              onUpdated: () => renderUserDashboard(container, statusFilter),
            });
          } else {
            alert(err.message);
          }
        }
      });
    });
  } catch (err) {
    container.innerHTML = `<div class="nb-card bg-pink p-6 text-sm font-bold">${escapeHtml(err.message)}</div>`;
  }
}