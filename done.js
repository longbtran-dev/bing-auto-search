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

  const modeLabels = {
    desktop: "PC",
    mobile: "Mobile",
    both: "PC + Mobile"
  };

  const completedMs = completedAtParam ? Number(completedAtParam) : Date.now();
  const startedMs = startedAtParam ? Number(startedAtParam) : Math.max(0, completedMs - durationSec * 1000);
  const completedDateObj = new Date(Number.isFinite(completedMs) ? completedMs : Date.now());
  const startedDateObj = new Date(Number.isFinite(startedMs) ? startedMs : Date.now());

  if (totalSearchesEl) {
    totalSearchesEl.textContent = String(total);
  }
  if (modeEl) {
    modeEl.textContent = modeLabels[mode] || mode;
  }
  if (durationEl) {
    durationEl.textContent = formatDuration(durationSec);
  }
  if (startedAtEl) {
    startedAtEl.textContent = formatTime(startedDateObj);
  }
  if (completedAtEl) {
    completedAtEl.textContent = formatTime(completedDateObj);
  }
  if (avgSpeedEl) {
    const avgSecPerSearch = total > 0 ? durationSec / total : 0;
    avgSpeedEl.textContent = total > 0 ? avgSecPerSearch.toFixed(1) + "s/lượt" : "--";
  }
  if (footerVersionEl) {
    footerVersionEl.textContent = versionParam
      ? "v" + versionParam
      : "v" + (chrome.runtime?.getManifest?.()?.version || "2.1.0");
  }

  // --- Visual Search Status & Manual Retry ---
  const vsStatusBox = document.getElementById("vsStatusBox");
  const vsIcon = document.getElementById("vsIcon");
  const vsTitle = document.getElementById("vsTitle");
  const vsDesc = document.getElementById("vsDesc");
  const vsRetryBtn = document.getElementById("vsRetryBtn");

  const vsCompleted = params.get("vsCompleted");
  const vsDays = params.get("vsDays") || "0";
  const vsPts = params.get("vsPts") || "0";

  function applyVsState(isCompleted, days, pts, errorMsg) {
    if (!vsStatusBox) return;
    vsStatusBox.style.display = "flex";
    if (isCompleted) {
      vsStatusBox.className = "feature-status-box success";
      vsIcon.textContent = "✅";
      vsTitle.textContent = "Visual Search: Đã hoàn thành (Ngày " + (days || 1) + "/7 streak)";
      vsDesc.textContent = "Đã tích luỹ điểm thưởng thành công" + (parseInt(pts, 10) > 0 ? " (+" + pts + " điểm)" : "");
      if (vsRetryBtn) vsRetryBtn.style.display = "none";
    } else {
      vsStatusBox.className = "feature-status-box warning";
      vsIcon.textContent = "⚠️";
      vsTitle.textContent = "Visual Search: Chưa hoàn thành (+5 điểm)!";
      vsDesc.textContent = errorMsg || "Bing chưa ghi nhận streak hôm nay. Hãy bấm nút bên để chạy lại hoặc tự mở Bing dán ảnh!";
      if (vsRetryBtn) {
        vsRetryBtn.style.display = "inline-flex";
        vsRetryBtn.disabled = false;
        vsRetryBtn.textContent = "🔄 Chạy lại ngay";
      }
    }
  }

  if (vsCompleted !== null) {
    applyVsState(vsCompleted === "1", vsDays, vsPts);
  } else if (typeof chrome !== "undefined" && chrome.runtime?.sendMessage) {
    chrome.runtime.sendMessage({ type: "GET_VISUAL_SEARCH_STATUS" }, res => {
      if (res) {
        const isDone = Boolean(res.isCurrentDayCompleted || (res.activitiesCompleted >= res.activitiesTotal && res.activitiesCompleted > 0));
        applyVsState(isDone, res.completedDays, 0);
      }
    });
  }

  if (vsRetryBtn) {
    vsRetryBtn.addEventListener("click", () => {
      vsRetryBtn.disabled = true;
      vsRetryBtn.textContent = "⏳ Đang chạy lại...";
      vsDesc.textContent = "Đang mở tab Bing và thực hiện Visual Search, vui lòng đợi...";
      chrome.runtime.sendMessage({
        type: "DO_VISUAL_SEARCH",
        force: true,
        bothModes: true,
        keepTabOpen: false
      }, res => {
        const isDone = Boolean(res?.afterStatus?.isCurrentDayCompleted || (res?.afterStatus?.activitiesCompleted >= res?.afterStatus?.activitiesTotal && res?.afterStatus?.activitiesCompleted > 0));
        if (isDone) {
          applyVsState(true, res?.afterStatus?.completedDays, res?.pointsDiff);
        } else {
          vsStatusBox.className = "feature-status-box error";
          vsIcon.textContent = "❌";
          vsTitle.textContent = "Visual Search: Vẫn chưa nhận được điểm!";
          vsDesc.innerHTML = "Hệ thống đã chạy lại nhưng Bing chưa ghi nhận. Bạn hãy <a href='https://www.bing.com/?features=vsstreak,vstooltip&form=ML2XES' target='_blank' style='color:#38bdf8;text-decoration:underline;'>nhấp vào đây để mở Bing</a> và bấm vào biểu tượng máy ảnh dán link ảnh thủ công.";
          vsRetryBtn.disabled = false;
          vsRetryBtn.textContent = "🔄 Thử lại lần nữa";
        }
      });
    });
  }

  const closeBtn = document.getElementById("closeBtn");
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
});
