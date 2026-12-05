document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const total = parseInt(params.get("total") || "0", 10);
  const mode = params.get("mode") || "desktop";
  const durationSec = parseInt(params.get("duration") || "0", 10);
  const completedAtParam = params.get("completedAt");
  const startedAtParam = params.get("startedAt");
  const versionParam = params.get("version");
  const catchUpParam = parseInt(params.get("catchUp") || "0", 10);

  const totalSearchesEl = document.getElementById("totalSearches");
  const modeEl = document.getElementById("mode");
  const durationEl = document.getElementById("duration");
  const completedAtEl = document.getElementById("completedAt");
  const startedAtEl = document.getElementById("startedAt");
  const catchUpStatEl = document.getElementById("catchUpStat");
  const footerVersionEl = document.getElementById("footerVersion");

  const levelPillEl = document.getElementById("levelPill");
  const accountEmailPillEl = document.getElementById("accountEmailPill");
  const refreshSummaryBtn = document.getElementById("refreshSummaryBtn");
  const refreshSummaryLabel = document.getElementById("refreshSummaryLabel");
  const donePillBadge = document.getElementById("donePillBadge");
  const auditStatusCard = document.getElementById("auditStatusCard");
  const doneRatioBadge = document.getElementById("doneRatioBadge");
  const heroAuditHeadline = document.getElementById("heroAuditHeadline");
  const heroAuditSub = document.getElementById("heroAuditSub");
  const runCatchUpAllBtn = document.getElementById("runCatchUpAllBtn");
  const runCatchUpAllLabel = document.getElementById("runCatchUpAllLabel");
  const catchUpNoteSub = document.getElementById("catchUpNoteSub");
  const featuresProgressPill = document.getElementById("featuresProgressPill");
  const featuresListEl = document.getElementById("featuresList");
  const streaksProgressPill = document.getElementById("streaksProgressPill");
  const stampsTitleEl = document.getElementById("stampsTitle");
  const stampsSubEl = document.getElementById("stampsSub");
  const stampsDotsEl = document.getElementById("stampsDots");
  const streaksListEl = document.getElementById("streaksList");
  const auditFooterText = document.getElementById("auditFooterText");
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

  const modeLabels = {
    desktop: "PC",
    mobile: "Mobile",
    both: "PC + Mobile"
  };

  const completedMs = completedAtParam ? Number(completedAtParam) : Date.now();
  const startedMs = startedAtParam ? Number(startedAtParam) : Math.max(0, completedMs - durationSec * 1000);
  const completedDateObj = new Date(Number.isFinite(completedMs) ? completedMs : Date.now());
  const startedDateObj = new Date(Number.isFinite(startedMs) ? startedMs : Date.now());

  const isLiveView = params.get("view") === "live";
  const timeRangeEl = document.querySelector(".time-range");
  if (isLiveView && timeRangeEl) {
    timeRangeEl.textContent = "Chế độ rà soát trực tiếp các mục còn thiếu & chạy bù tự động";
  }

  if (totalSearchesEl) totalSearchesEl.textContent = String(total);
  if (modeEl) modeEl.textContent = modeLabels[mode] || mode;
  if (durationEl) durationEl.textContent = formatDuration(durationSec);
  if (startedAtEl) startedAtEl.textContent = formatTime(startedDateObj);
  if (completedAtEl) completedAtEl.textContent = formatTime(completedDateObj);
  if (catchUpStatEl) {
    catchUpStatEl.textContent = catchUpParam > 0 ? ("Đã bù " + catchUpParam + " mục") : "Đã quét";
  }
  if (footerVersionEl) {
    footerVersionEl.textContent = versionParam
      ? "v" + versionParam
      : "v" + (chrome.runtime?.getManifest?.()?.version || "2.4.0");
  }

  let busyPollTimer = null;

  function startBusyPolling() {
    if (busyPollTimer) return;
    busyPollTimer = setInterval(() => {
      if (typeof chrome === "undefined" || !chrome.runtime?.sendMessage) {
        clearInterval(busyPollTimer);
        busyPollTimer = null;
        return;
      }
      chrome.runtime.sendMessage({ type: "GET_STATUS" }, st => {
        if (!st) return;
        const busyNow = Boolean(st.isBusy || st.isRunning || st.standaloneTask);
        if (busyNow) {
          if (donePillBadge) {
            donePillBadge.className = "done-pill is-running";
            donePillBadge.textContent = "ĐANG CHẠY BÙ";
          }
          if (runCatchUpAllBtn) runCatchUpAllBtn.disabled = true;
          if (runCatchUpAllLabel) runCatchUpAllLabel.textContent = "⏳ Đang quét & chạy bù mục sót...";
          if (catchUpNoteSub && st.statusText) {
            catchUpNoteSub.textContent = String(st.statusText).replace(/^[\s✅⏳❌⚠️🎁⚡ℹ️⏹🛡️📅📰🎯🧭📷💰💻📱💎🔍]+/u, "").trim();
          }
          if (totalSearchesEl && Number(st.completedTotal) > total) {
            totalSearchesEl.textContent = String(st.completedTotal);
          }
        } else {
          clearInterval(busyPollTimer);
          busyPollTimer = null;
          loadDoneSummary(true);
        }
      });
    }, 1600);
  }

  function renderStreaksSection(streaksSummary) {
    if (!streaksSummary || !streaksListEl) {
      return;
    }

    const doneStrk = Number(streaksSummary.streaksDoneCount) || 0;
    const totalStrk = Number(streaksSummary.streaksTotalCount) || 0;
    if (streaksProgressPill) {
      streaksProgressPill.textContent = doneStrk + "/" + totalStrk + " chuỗi đã xong";
    }

    const bs = streaksSummary.bonusStamps || { current: 0, total: 12 };
    const curStamps = Math.max(0, Number(bs.current) || 0);
    const maxStamps = Math.max(1, Number(bs.total) || 12);
    const dStreakDays = Number(streaksSummary.dailyStreakDays) || 0;

    if (stampsTitleEl) {
      const streakPrefix = dStreakDays > 0 ? ("Daily streak: 🔥 " + dStreakDays + " ngày · ") : "";
      stampsTitleEl.textContent = streakPrefix + "Tem tích lũy: " + curStamps + "/" + maxStamps + " ★";
    }
    if (stampsSubEl) {
      const rem = Math.max(0, maxStamps - curStamps);
      stampsSubEl.textContent = rem > 0
        ? "Hoàn thành đủ 7 ngày liên tiếp ở các chuỗi bên dưới để tích thêm tem (" + curStamps + "/" + maxStamps + ")"
        : "Đã tích lũy đủ " + maxStamps + "/" + maxStamps + " tem ★";
    }
    if (stampsDotsEl) {
      stampsDotsEl.innerHTML = "";
      for (let i = 1; i <= maxStamps; i++) {
        const d = document.createElement("span");
        d.className = "stamp-dot" + (i <= curStamps ? " filled" : "");
        d.textContent = "★";
        d.title = "Tem " + i + "/" + maxStamps;
        stampsDotsEl.appendChild(d);
      }
    }

    streaksListEl.innerHTML = "";
    const items = Array.isArray(streaksSummary.items) ? streaksSummary.items : [];
    items.forEach(st => {
      const card = document.createElement("div");
      const statusCls = !st.isEnabled ? "is-off" : (st.isCompletedToday ? "is-done" : "is-warn");
      card.className = "streak-card " + statusCls;

      const top = document.createElement("div");
      top.className = "streak-top";

      const nameWrap = document.createElement("div");
      nameWrap.className = "streak-name-wrap";
      const dot = document.createElement("span");
      dot.className = "streak-dot-status";
      const nm = document.createElement("span");
      nm.className = "streak-name";
      nm.textContent = st.name;
      nameWrap.appendChild(dot);
      nameWrap.appendChild(nm);

      const pill = document.createElement("span");
      pill.className = "streak-state-pill";
      pill.textContent = st.badgeText || (st.isCompletedToday ? "Đã xong" : "Còn sót");

      top.appendChild(nameWrap);
      top.appendChild(pill);

      // 7-day visual step track (pure completion steps, zero points shown)
      const track = document.createElement("div");
      track.className = "streak-steps-track";
      const totalDays = Math.max(1, Number(st.totalDays) || 7);
      const activeDay = Math.min(totalDays, Math.max(1, Number(st.dayNumber) || 1));

      for (let d = 1; d <= totalDays; d++) {
        const stepEl = document.createElement("span");
        const isLast = d === totalDays;
        if (d < activeDay) {
          stepEl.className = "st-step past-done";
          stepEl.textContent = "✓";
        } else if (d === activeDay) {
          stepEl.className = "st-step " + (st.isCompletedToday ? "today-done" : "today-active") + (isLast ? " finale" : "");
          stepEl.textContent = st.isCompletedToday ? "✓" : String(d);
        } else {
          stepEl.className = "st-step" + (isLast ? " finale" : "");
          stepEl.textContent = isLast ? "★" : String(d);
        }
        track.appendChild(stepEl);
      }

      const metaRow = document.createElement("div");
      metaRow.className = "streak-meta-row";
      const daySpan = document.createElement("span");
      daySpan.textContent = st.dayLabel || ("Ngày " + activeDay + "/" + totalDays);
      const actSpan = document.createElement("span");
      actSpan.textContent = st.activityLabel || ((st.activitiesCompleted || 0) + "/" + (st.activitiesTotal || 1));
      metaRow.appendChild(daySpan);
      metaRow.appendChild(actSpan);

      const noteDiv = document.createElement("div");
      noteDiv.className = "streak-source-note";
      noteDiv.textContent = st.accountingNote || "";

      card.appendChild(top);
      card.appendChild(track);
      card.appendChild(metaRow);
      card.appendChild(noteDiv);
      streaksListEl.appendChild(card);
    });
  }

  function renderSummary(summary) {
    if (!summary || !Array.isArray(summary.features)) {
      return;
    }

    if (summary.streaksSummary) {
      renderStreaksSection(summary.streaksSummary);
    }

    if (levelPillEl && summary.levelName) {
      levelPillEl.textContent = summary.levelName;
      levelPillEl.style.display = "inline-flex";
    }
    if (accountEmailPillEl) {
      if (summary.accountEmail) {
        accountEmailPillEl.textContent = summary.accountEmail;
        accountEmailPillEl.title = "Tài khoản đang kiểm tra: " + summary.accountEmail;
        accountEmailPillEl.style.display = "inline-flex";
      } else {
        accountEmailPillEl.style.display = "none";
      }
    }

    const doneCnt = Number(summary.doneFeaturesCount) || 0;
    const totalCnt = Number(summary.totalFeaturesCount) || summary.features.length;
    const missingCnt = summary.missingCount !== undefined
      ? Number(summary.missingCount)
      : Math.max(0, totalCnt - doneCnt);
    const missingNames = Array.isArray(summary.missingTaskNames) && summary.missingTaskNames.length > 0
      ? summary.missingTaskNames
      : summary.features.filter(f => f.state !== "done").map(f => f.missingLabel || f.name);
    const autoFixedCnt = Math.max(catchUpParam, Number(summary.catchUpFixedCount) || 0);

    if (doneRatioBadge) {
      doneRatioBadge.textContent = doneCnt + "/" + totalCnt + " hoàn tất";
    }
    if (featuresProgressPill) {
      featuresProgressPill.textContent = missingCnt > 0
        ? ("Còn sót " + missingCnt + "/" + totalCnt + " mục")
        : ("Đủ " + doneCnt + "/" + totalCnt + " tính năng");
    }
    if (catchUpStatEl) {
      if (autoFixedCnt > 0) {
        catchUpStatEl.textContent = "Đã bù " + autoFixedCnt + " mục";
      } else if (missingCnt === 0) {
        catchUpStatEl.textContent = "Đủ 100%";
      } else {
        catchUpStatEl.textContent = "Sót " + missingCnt + " mục";
      }
    }

    if (donePillBadge) {
      if (summary.isBusy) {
        donePillBadge.className = "done-pill is-running";
        donePillBadge.textContent = "ĐANG CHẠY BÙ";
      } else if (missingCnt > 0) {
        donePillBadge.className = "done-pill has-missing";
        donePillBadge.textContent = "CÒN SÓT " + missingCnt + " MỤC";
      } else {
        donePillBadge.className = "done-pill";
        donePillBadge.textContent = "ĐỦ 100%";
      }
    }

    if (auditStatusCard) {
      auditStatusCard.classList.toggle("is-missing", missingCnt > 0);
    }
    if (heroAuditHeadline) {
      heroAuditHeadline.textContent = missingCnt > 0
        ? ("Phát hiện " + missingCnt + " mục chưa hoàn tất")
        : "Không còn mục nào bị bỏ sót";
    }
    if (heroAuditSub) {
      heroAuditSub.textContent = missingCnt > 0
        ? ("Cần bổ sung: " + missingNames.join(" · "))
        : "Toàn bộ lượt tìm kiếm PC/Mobile và các nhiệm vụ hôm nay đã đạt tối đa.";
    }

    if (runCatchUpAllBtn && runCatchUpAllLabel) {
      runCatchUpAllBtn.disabled = Boolean(summary.isBusy);
      runCatchUpAllBtn.classList.toggle("has-missing", missingCnt > 0);
      if (summary.isBusy) {
        runCatchUpAllLabel.textContent = "⏳ Đang quét & chạy bù mục sót...";
      } else if (missingCnt > 0) {
        runCatchUpAllLabel.textContent = "⚡ Quét & Chạy bù " + missingCnt + " mục còn sót";
      } else {
        runCatchUpAllLabel.textContent = "🔄 Quét kiểm tra lại & Chạy nốt nếu sót";
      }
    }
    if (catchUpNoteSub) {
      if (summary.isBusy && summary.statusText) {
        catchUpNoteSub.textContent = String(summary.statusText).replace(/^[\s✅⏳❌⚠️🎁⚡ℹ️⏹🛡️📅📰🎯🧭📷💰💻📱💎🔍]+/u, "").trim();
      } else if (Array.isArray(summary.catchUpFixedLabels) && summary.catchUpFixedLabels.length > 0) {
        catchUpNoteSub.textContent = "Đã tự động chạy bù: " + summary.catchUpFixedLabels.join(", ");
      } else {
        catchUpNoteSub.textContent = missingCnt > 0
          ? "Bấm nút trên để tự động chạy bổ sung đúng các mục đang thiếu"
          : "Hệ thống đã quét kiểm tra lần cuối — tất cả tác vụ đều đã hoàn tất";
      }
    }

    if (auditFooterText) {
      auditFooterText.textContent = missingCnt > 0
        ? "Còn " + missingCnt + " mục chưa đủ tiến độ · Hãy bấm Chạy bù để hoàn tất nốt."
        : "Đã hoàn thành đầy đủ 10/10 hạng mục · Kiểm tra điểm tổng trực tiếp trên trang Microsoft Rewards.";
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

        const badgeSpan = document.createElement("span");
        badgeSpan.className = "f-status-badge";
        badgeSpan.textContent = f.statusBadge || (st === "done" ? "Hoàn tất" : "Còn thiếu");

        const runBtn = document.createElement("button");
        runBtn.className = "f-run-btn";
        runBtn.disabled = Boolean(summary.isBusy);
        runBtn.textContent = st === "done" ? "Chạy lại" : "Chạy bù";
        runBtn.addEventListener("click", () => runFeatureFromDonePage(f, runBtn, detailDiv));

        row.appendChild(iconBox);
        row.appendChild(infoDiv);
        row.appendChild(badgeSpan);
        row.appendChild(runBtn);

        featuresListEl.appendChild(row);
      });
    }

    if (summary.isBusy) {
      startBusyPolling();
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
        refreshSummaryLabel.textContent = "Quét kiểm tra lại";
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
      detailEl.textContent = "Đang chạy bổ sung mục này, vui lòng chờ...";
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
      startBusyPolling();
      setTimeout(() => loadDoneSummary(true), 1000);
    });
  }

  if (runCatchUpAllBtn) {
    runCatchUpAllBtn.addEventListener("click", () => {
      if (typeof chrome === "undefined" || !chrome.runtime?.sendMessage) {
        return;
      }
      runCatchUpAllBtn.disabled = true;
      if (runCatchUpAllLabel) {
        runCatchUpAllLabel.textContent = "⏳ Đang quét & chạy bù mục sót...";
      }
      if (catchUpNoteSub) {
        catchUpNoteSub.textContent = "Đang kiểm tra toàn bộ 10 mục và tự động chạy nốt phần còn thiếu...";
      }
      chrome.runtime.sendMessage({ type: "RUN_CATCH_UP_ALL", silentDoneTab: true }, () => {
        startBusyPolling();
      });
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
