/**
 * @file calculatorSection.js
 * Kalkulator estimasi biaya & durasi interaktif secara real-time.
 */

import { CALCULATOR_CONFIG } from "../data/catalog.js";
import {
  calculateEstimate,
  formatRupiah,
} from "../services/estimatorService.js";

/**
 * @param {Object} options
 * @param {(result: { estimate: Object, levelLabel: string }) => void} options.onApplyEstimate
 */
export function initCalculatorSection({ onApplyEstimate }) {
  const levelsContainer = document.getElementById("calc-levels");
  const taskSelect = document.getElementById("calc-task-type");
  const volumeInput = document.getElementById("calc-volume");
  const volumeLabel = document.getElementById("calc-volume-label");
  const volumeValue = document.getElementById("calc-volume-value");
  const urgenciesContainer = document.getElementById("calc-urgencies");
  const extrasContainer = document.getElementById("calc-extras");
  const priceDisplay = document.getElementById("calc-price-range");
  const etaDisplay = document.getElementById("calc-eta");
  const summaryDisplay = document.getElementById("calc-summary-text");
  const applyBtn = document.getElementById("calc-apply-btn");

  if (!levelsContainer || !taskSelect || !volumeInput) return;

  const volumeInfoButton = document.getElementById("calc-volume-info");
  const volumeTooltip = document.getElementById("calc-volume-tooltip");

  if (volumeInfoButton && volumeTooltip) {
    const tooltipWrapper = volumeInfoButton.closest(".calc-tooltip-wrap");
    const setTooltipOpen = (open) => {
      volumeTooltip.classList.toggle("is-open", open);
      volumeInfoButton.setAttribute("aria-expanded", String(open));
    };

    tooltipWrapper?.addEventListener("mouseenter", () => setTooltipOpen(true));
    tooltipWrapper?.addEventListener("mouseleave", () => setTooltipOpen(false));
    volumeInfoButton.addEventListener("click", (event) => {
      event.stopPropagation();
      setTooltipOpen(volumeInfoButton.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("click", (event) => {
      if (!volumeTooltip.contains(event.target) && event.target !== volumeInfoButton) {
        setTooltipOpen(false);
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setTooltipOpen(false);
        volumeInfoButton.blur();
      }
    });
  }

  const state = {
    levelId: CALCULATOR_CONFIG.levels[1].id, // Default: Ngebut / Bisnis & UMKM
    taskTypeId: CALCULATOR_CONFIG.taskTypes[0].id,
    volume: CALCULATOR_CONFIG.taskTypes[0].defaultVol,
    urgencyId: CALCULATOR_CONFIG.urgencies[0].id,
    extraIds: [],
  };

  let latestEstimate = null;

  const renderLevelButtons = () => {
    levelsContainer.innerHTML = CALCULATOR_CONFIG.levels
      .map((lvl) => {
        const active = lvl.id === state.levelId;
        return `
        <button
          type="button"
          data-level="${lvl.id}"
          class="nb-btn px-3 py-2.5 text-xs sm:text-sm font-display font-bold ${
            active ? "bg-sun text-ink" : "bg-white text-ink hover:bg-paper"
          }"
        >
          ${lvl.label}
        </button>
      `;
      })
      .join("");

    levelsContainer.querySelectorAll("button[data-level]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.levelId = btn.dataset.level;
        renderLevelButtons();
        updateResult();
      });
    });
  };

  const renderTaskOptions = () => {
    taskSelect.innerHTML = CALCULATOR_CONFIG.taskTypes
      .map((t) => `<option value="${t.id}">${t.label}</option>`)
      .join("");
    taskSelect.value = state.taskTypeId;

    taskSelect.addEventListener("change", (e) => {
      state.taskTypeId = e.target.value;
      const selectedTask = CALCULATOR_CONFIG.taskTypes.find(
        (t) => t.id === state.taskTypeId,
      );
      if (selectedTask) {
        volumeInput.min = selectedTask.min;
        volumeInput.max = selectedTask.max;
        state.volume = selectedTask.defaultVol;
        volumeInput.value = selectedTask.defaultVol;
      }
      updateResult();
    });
  };

  const renderUrgencyButtons = () => {
    urgenciesContainer.innerHTML = CALCULATOR_CONFIG.urgencies
      .map((urg) => {
        const active = urg.id === state.urgencyId;
        return `
        <button
          type="button"
          data-urgency="${urg.id}"
          class="nb-btn px-3 py-2.5 text-xs sm:text-sm font-display font-bold ${
            active ? "bg-mint text-ink" : "bg-white text-ink hover:bg-paper"
          }"
        >
          ${urg.label}
        </button>
      `;
      })
      .join("");

    urgenciesContainer
      .querySelectorAll("button[data-urgency]")
      .forEach((btn) => {
        btn.addEventListener("click", () => {
          state.urgencyId = btn.dataset.urgency;
          renderUrgencyButtons();
          updateResult();
        });
      });
  };

  const renderExtras = () => {
    extrasContainer.innerHTML = CALCULATOR_CONFIG.extras
      .map(
        (ext) => `
        <label class="flex items-center justify-between gap-3 p-3 bg-white nb-border cursor-pointer hover:bg-paper transition-colors">
          <span class="flex items-center gap-2.5">
            <input
              type="checkbox"
              value="${ext.id}"
              class="w-4 h-4 accent-ink cursor-pointer"
            />
            <span class="text-sm font-semibold">${ext.label}</span>
          </span>
          <span class="font-mono text-xs font-bold bg-sun px-2 py-0.5 nb-border">+${formatRupiah(ext.price)}</span>
        </label>
      `,
      )
      .join("");

    extrasContainer.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener("change", () => {
        state.extraIds = Array.from(
          extrasContainer.querySelectorAll('input[type="checkbox"]:checked'),
        ).map((el) => el.value);
        updateResult();
      });
    });
  };

  const updateResult = () => {
    const taskMeta = CALCULATOR_CONFIG.taskTypes.find(
      (t) => t.id === state.taskTypeId,
    );
    if (taskMeta) {
      volumeInput.min = taskMeta.min;
      volumeInput.max = taskMeta.max;
      volumeLabel.textContent = `Perkiraan Jumlah (${taskMeta.unitLabel})`;
      volumeValue.textContent = `${state.volume} ${taskMeta.unitLabel}`;
    }

    latestEstimate = calculateEstimate(state);
    priceDisplay.textContent = `${formatRupiah(latestEstimate.minPrice)} – ${formatRupiah(latestEstimate.maxPrice)}`;
    etaDisplay.textContent = latestEstimate.estimatedDays;
    summaryDisplay.textContent = latestEstimate.summaryText;
  };

  volumeInput.addEventListener("input", (e) => {
    state.volume = Number(e.target.value);
    updateResult();
  });

  applyBtn?.addEventListener("click", () => {
    if (!latestEstimate) return;
    const levelObj = CALCULATOR_CONFIG.levels.find(
      (l) => l.id === state.levelId,
    );
    onApplyEstimate?.({
      estimate: latestEstimate,
      levelLabel: levelObj?.label || "Ngebut / Bisnis & UMKM",
    });
  });

  renderLevelButtons();
  renderTaskOptions();
  renderUrgencyButtons();
  renderExtras();
  updateResult();

  return {
    selectTaskType(taskTypeId) {
      const selectedTask = CALCULATOR_CONFIG.taskTypes.find(
        (t) => t.id === taskTypeId,
      );
      if (!selectedTask) return;
      state.taskTypeId = selectedTask.id;
      taskSelect.value = selectedTask.id;
      volumeInput.min = selectedTask.min;
      volumeInput.max = selectedTask.max;
      state.volume = selectedTask.defaultVol;
      volumeInput.value = selectedTask.defaultVol;
      updateResult();
    },
  };
}
