document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const total = parseInt(params.get("total") || "0", 10);
  const mode = params.get("mode") || "desktop";
  const durationSec = parseInt(params.get("duration") || "0", 10);
  const completedAtParam = params.get("completedAt");
  const startedAtParam = params.get("startedAt");
  const versionParam = params.get("version");

  const totalSearchesEl = document.getElementById("totalSearches");
  const modeEl = document.getElementById("mode");
  const durationEl = document.getElementById("duration");
  const completedAtEl = document.getElementById("completedAt");
  const startedAtEl = document.getElementById("startedAt");
  const avgSpeedEl = document.getElementById("avgSpeed");
  const footerVersionEl = document.getElementById("footerVersion");

  const levelPillEl = document.getElementById("levelPill");
  const refreshSummaryBtn = document.getElementById("refreshSummaryBtn");
  const refreshSummaryLabel = document.getElementById("refreshSummaryLabel");
  const doneRatioBadge = document.getElementById("doneRatioBadge");
  const heroTodayTotal = document.getElementById("heroTodayTotal");
  const heroTodaySub = document.getElementById("heroTodaySub");
  const heroAccountBalance = document.getElementById("heroAccountBalance");
  const heroLifetimeSub = document.getElementById("heroLifetimeSub");
  const featuresProgressPill = document.getElementById("featuresProgressPill");
  const featuresListEl = document.getElementById("featuresList");
  const extraBonusRow = document.getElementById("extraBonusRow");
  const extraBonusVal = document.getElementById("extraBonusVal");
  const grandTotalFormula = document.getElementById("grandTotalFormula");
  const tableGrandTotal = document.getElementById("tableGrandTotal");
  const closeBtn = document.getElementById("closeBtn");

  const FEATURE_ICONS = {
    checkin: '<svg viewBox="0 0 16 16" fill="none"><rect x="2.25" y="3" width="11.5" height="10.5" rx="2" stroke="currentColor" stroke-width="1.45"/><path d="M5 1.75v2.5M11 1.75v2.5M2.25 6.25h11.5M5.75 9.75l1.5 1.5 3-3" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    readtoearn: '<svg viewBox="0 0 16 16" fill="none"><rect x="2.5" y="2.25" width="11" height="11.5" rx="1.8" stroke="currentColor" stroke-width="1.45"/><path d="M5.25 5.5h5.5M5.25 8h5.5M5.25 10.5h3.5" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"/></svg>',
    dailyset: '<svg viewBox="0 0 16 16" fill="none"><path d="M8 2L2.25 5.25 8 8.5l5.75-3.25L8 2zM2.25 8.25L8 11.5l5.75-3.25M2.25 11.25L8 14.5l5.75-3.25" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    quest: '<svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="5.75" stroke="currentColor" stroke-width="1.45"/><circle cx="8" cy="8" r="2.25" stroke="currentColor" stroke-width="1.45"/></svg>',
    explore: '<svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="5.75" stroke="currentColor" stroke-width="1.45"/><path d="M10.4 5.6L9.1 9.1 5.6 10.4 6.9 6.9l3.5-1.3z" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/></svg>',
    visualsearch: '<svg viewBox="0 0 16 16" fill="none"><path d="M2.5 5.25V4A1.5 1.5 0 0 1 4 2.5h1.25M10.75 2.5H12A1.5 1.5 0 0 1 13.5 4v1.25M13.5 10.75V12a1.5 1.5 0 0 1-1.5 1.5h-1.25M5.25 13.5H4A1.5 1.5 0 0 1 2.5 12v-1.25" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"/><circle cx="8" cy="8" r="2.25" stroke="currentColor" stroke-width="1.45"/></svg>',
    streakperk: '<svg viewBox="0 0 16 16" fill="none"><path d="M8 2L3 4.2v3.6c0 3.1 2.1 5.4 5 6.2 2.9-.8 5-3.1 5-6.2V4.2L8 2z" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/><path d="M5.8 8l1.5 1.5 3-3" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    claim: '<svg viewBox="0 0 16 16" fill="none"><path d="M8 2l1.6 3.6L13.5 6l-2.9 2.7.75 3.8L8 10.6 4.65 12.5l.75-3.8L2.5 6l3.9-.4L8 2z" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/></svg>',
    searchpc: '<svg viewBox="0 0 16 16" fill="none"><rect x="2" y="2.75" width="12" height="8" rx="1.5" stroke="currentColor" stroke-width="1.45"/><path d="M5.5 13.25h5M8 10.75v2.5" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"/></svg>',
    searchmobile: '<svg viewBox="0 0 16 16" fill="none"><rect x="4.5" y="1.75" width="7" height="12.5" rx="1.6" stroke="currentColor" stroke-width="1.45"/><path d="M7 11.75h2" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"/></svg>'
  };

  function pad2(num) {
    return String(num).padStart(2, "0");
  }

  function formatTime(date) {
    return pad2(date.getHours()) + ":" + pad2(date.getMinutes()) + ":" + pad2(date.getSeconds());
  }

  function formatDuration(sec) {
    const safeSec = Math.max(0, Number.isFinite(sec) ? sec : 0);
    const hours = Math.floor(safeSec / 3600);
    const minutes = Math.floor((safeSec % 3600) / 60);
    const seconds = safeSec % 60;
    if (hours > 0) {
      return hours + "h " + minutes + "m " + seconds + "s";
    }
    if (minutes > 0) {
      return minutes + "m " + seconds + "s";
    }
    return seconds + "s";
  }

  function formatNum(n) {
    return Number(n || 0).toLocaleString("en-US");
  }

  const modeLabels = {
    desktop: "PC",
    mobile: "Mobile",
    both: "PC + Mobile"
  };

  const completedMs = completedAtParam ? Number(completedAtParam) : Date.now();
  const startedMs = startedAtParam ? Number(startedAtParam) : Math.max(0, completedMs - durationSec * 1000);
  const completedDateObj = new Date(Number.isFinite(completedMs) ? completedMs : Date.now());
  const startedDateObj = new Date(Number.isFinite(startedMs) ? startedMs : Date.now());

  if (totalSearchesEl) totalSearchesEl.textContent = String(total);
  if (modeEl) modeEl.textContent = modeLabels[mode] || mode;
  if (durationEl) durationEl.textContent = formatDuration(durationSec);
  if (startedAtEl) startedAtEl.textContent = formatTime(startedDateObj);
  if (completedAtEl) completedAtEl.textContent = formatTime(completedDateObj);
  if (avgSpeedEl) {
    const avgSecPerSearch = total > 0 ? durationSec / total : 0;
    avgSpeedEl.textContent = total > 0 ? avgSecPerSearch.toFixed(1) + "s/lượt" : "--";
  }
  if (footerVersionEl) {
    footerVersionEl.textContent = versionParam
      ? "v" + versionParam
      : "v" + (chrome.runtime?.getManifest?.()?.version || "2.4.0");
  }

  function formatFeaturePointsBadge(f) {
    if (f.isUtility) {
      return {
        text: f.utilityBadge || "Bảo vệ",
        cls: "utility"
      };
    }
    const pts = Number(f.points) || 0;
    const max = f.maxPoints !== null && f.maxPoints !== undefined ? Number(f.maxPoints) : null;
    if (max !== null && max > 0) {
      const cls = pts >= max ? "earned" : (pts > 0 ? "partial" : "");
      return {
        text: "+" + pts + " / " + max + " đ",
        cls
      };
    }
    if (pts > 0) {
      return {
        text: "+" + pts + " đ",
        cls: "earned"
      };
    }
    if (f.state === "done" && f.badgeWhenZeroDone) {
      return {
        text: f.badgeWhenZeroDone,
        cls: "earned"
      };
    }
    return {
      text: "0 đ",
      cls: ""
    };
  }

  function renderSummary(summary) {
    if (!summary || !Array.isArray(summary.features)) {
      return;
    }

    if (levelPillEl && summary.levelName) {
      levelPillEl.textContent = summary.levelName;
      levelPillEl.style.display = "inline-flex";
    }

    const doneCnt = summary.doneFeaturesCount || 0;
    const totalCnt = summary.totalFeaturesCount || summary.features.length;
    if (doneRatioBadge) {
      doneRatioBadge.textContent = doneCnt + "/" + totalCnt + " hoàn tất";
    }
    if (featuresProgressPill) {
      featuresProgressPill.textContent = doneCnt + "/" + totalCnt + " tính năng xong";
    }

    const grandTotal = Number(summary.grandTotalToday) || 0;
    const featuresSum = Number(summary.featuresPointsSum) || 0;
    const otherBonus = Number(summary.otherBonusPoints) || 0;

    if (heroTodayTotal) {
      heroTodayTotal.textContent = "+" + formatNum(grandTotal) + " điểm";
    }
    if (heroTodaySub) {
      heroTodaySub.textContent = otherBonus > 0
        ? "Từ 10 tính năng: +" + formatNum(featuresSum) + "đ · Thưởng khác: +" + formatNum(otherBonus) + "đ"
        : "Tổng hợp trực tiếp từ 10 tính năng trong ngày";
    }

    if (heroAccountBalance) {
      heroAccountBalance.textContent =
        summary.availablePoints !== null && summary.availablePoints !== undefined
          ? formatNum(summary.availablePoints) + " pts"
          : "-- pts";
    }
    if (heroLifetimeSub) {
      heroLifetimeSub.textContent =
        summary.lifetimePoints !== null && summary.lifetimePoints !== undefined && summary.lifetimePoints > 0
          ? "Tổng tích lũy trọn đời: " + formatNum(summary.lifetimePoints) + " pts"
          : "Đã đồng bộ dữ liệu Microsoft Rewards";
    }

    if (extraBonusRow && extraBonusVal) {
      if (otherBonus > 0) {
        extraBonusRow.style.display = "flex";
        extraBonusVal.textContent = "+" + formatNum(otherBonus) + " đ";
      } else {
        extraBonusRow.style.display = "none";
      }
    }

    if (tableGrandTotal) {
      tableGrandTotal.textContent = "+" + formatNum(grandTotal) + " điểm";
    }
    if (grandTotalFormula) {
      const parts = summary.features
        .filter(f => !f.isUtility && Number(f.points) > 0)
        .map(f => f.name.split(" (")[0] + " (+" + f.points + "đ)");
      if (otherBonus > 0) {
        parts.push("Khác (+" + otherBonus + "đ)");
      }
      grandTotalFormula.textContent = parts.length > 0
        ? parts.join(" · ")
        : "Chưa phát sinh điểm mới hoặc đang chờ Microsoft đồng bộ";
    }

    if (featuresListEl) {
      featuresListEl.innerHTML = "";
      summary.features.forEach(f => {
        const row = document.createElement("div");
        const st = ["done", "warn", "error", "running", "idle"].includes(f.state) ? f.state : "idle";
        row.className = "feature-row state-" + st;

        const iconBox = document.createElement("div");
        iconBox.className = "f-icon-box";
        iconBox.setAttribute("data-accent", f.accent || "indigo");
        iconBox.innerHTML = FEATURE_ICONS[f.key] || FEATURE_ICONS.claim;

        const infoDiv = document.createElement("div");
        infoDiv.className = "f-info";

        const nameRow = document.createElement("div");
        nameRow.className = "f-name-row";

        const dot = document.createElement("span");
        dot.className = "f-state-dot";

        const nameSpan = document.createElement("span");
        nameSpan.className = "f-name";
        nameSpan.textContent = f.name;

        nameRow.appendChild(dot);
        nameRow.appendChild(nameSpan);

        const detailDiv = document.createElement("div");
        detailDiv.className = "f-detail";
        detailDiv.textContent = f.detail || "Sẵn sàng";

        infoDiv.appendChild(nameRow);
        infoDiv.appendChild(detailDiv);

        const ptsInfo = formatFeaturePointsBadge(f);
        const ptsSpan = document.createElement("span");
        ptsSpan.className = "f-points" + (ptsInfo.cls ? " " + ptsInfo.cls : "");
        ptsSpan.textContent = ptsInfo.text;

        const runBtn = document.createElement("button");
        runBtn.className = "f-run-btn";
        runBtn.disabled = Boolean(summary.isBusy);
        runBtn.textContent = st === "done" ? "Chạy lại" : "Chạy ngay";
        runBtn.addEventListener("click", () => runFeatureFromDonePage(f, runBtn, detailDiv));

        row.appendChild(iconBox);
        row.appendChild(infoDiv);
        row.appendChild(ptsSpan);
        row.appendChild(runBtn);

        featuresListEl.appendChild(row);
      });
    }
  }

  function loadDoneSummary(isManual = false) {
    if (typeof chrome === "undefined" || !chrome.runtime?.sendMessage) {
      return;
    }
    if (refreshSummaryBtn) {
      refreshSummaryBtn.disabled = true;
    }
    if (refreshSummaryLabel) {
      refreshSummaryLabel.textContent = "Đang quét...";
    }
    chrome.runtime.sendMessage({ type: "GET_DONE_SUMMARY", force: isManual }, res => {
      if (refreshSummaryBtn) {
        refreshSummaryBtn.disabled = false;
      }
      if (refreshSummaryLabel) {
        refreshSummaryLabel.textContent = "Đồng bộ điểm";
      }
      if (res && Array.isArray(res.features)) {
        renderSummary(res);
      }
    });
  }

  function runFeatureFromDonePage(feature, btnEl, detailEl) {
    if (!feature?.actionType || typeof chrome === "undefined" || !chrome.runtime?.sendMessage) {
      return;
    }
    btnEl.disabled = true;
    btnEl.textContent = "Đang chạy...";
    if (detailEl) {
      detailEl.textContent = "Đang thực thi tác vụ, vui lòng chờ...";
    }
    const payload = { type: feature.actionType };
    if (feature.actionMode) {
      payload.mode = feature.actionMode;
    }
    if (feature.actionType === "DO_VISUAL_SEARCH") {
      payload.force = true;
      payload.bothModes = true;
      payload.keepTabOpen = false;
    }
    chrome.runtime.sendMessage(payload, () => {
      setTimeout(() => loadDoneSummary(true), 800);
    });
  }

  if (refreshSummaryBtn) {
    refreshSummaryBtn.addEventListener("click", () => loadDoneSummary(true));
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      if (typeof chrome !== "undefined" && chrome.tabs && chrome.tabs.getCurrent) {
        chrome.tabs.getCurrent(tab => {
          if (tab && chrome.tabs.remove) {
            chrome.tabs.remove(tab.id);
          } else {
            window.close();
          }
        });
      } else {
        window.close();
      }
    });
  }

  loadDoneSummary(false);
});
