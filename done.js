document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const total = parseInt(params.get("total") || "0", 10);
  const mode = params.get("mode") || "desktop";
  const durationSec = parseInt(params.get("duration") || "0", 10);
  const completedAtParam = params.get("completedAt");
  const startedAtParam = params.get("startedAt");
  const versionParam = params.get("version");
  const beforePtsParam = params.get("beforePts");
  const afterPtsParam = params.get("afterPts");

  const totalSearchesEl = document.getElementById("totalSearches");
  const modeEl = document.getElementById("mode");
  const durationEl = document.getElementById("duration");
  const completedAtEl = document.getElementById("completedAt");
  const startedAtEl = document.getElementById("startedAt");
  const avgSpeedEl = document.getElementById("avgSpeed");
  const footerVersionEl = document.getElementById("footerVersion");

  const levelPillEl = document.getElementById("levelPill");
  const accountEmailPillEl = document.getElementById("accountEmailPill");
  const refreshSummaryBtn = document.getElementById("refreshSummaryBtn");
  const refreshSummaryLabel = document.getElementById("refreshSummaryLabel");
  const doneRatioBadge = document.getElementById("doneRatioBadge");
  const heroTodayTotal = document.getElementById("heroTodayTotal");
  const heroTodaySub = document.getElementById("heroTodaySub");
  const heroAccountBalance = document.getElementById("heroAccountBalance");
  const heroLifetimeSub = document.getElementById("heroLifetimeSub");
  const balBeforeLabelEl = document.getElementById("balBeforeLabel");
  const balBeforeValEl = document.getElementById("balBeforeVal");
  const balBeforeSubEl = document.getElementById("balBeforeSub");
  const balAfterValEl = document.getElementById("balAfterVal");
  const balAfterSubEl = document.getElementById("balAfterSub");
  const balDeltaLabelEl = document.getElementById("balDeltaLabel");
  const balDeltaValEl = document.getElementById("balDeltaVal");
  const balDeltaSubEl = document.getElementById("balDeltaSub");
  const featuresProgressPill = document.getElementById("featuresProgressPill");
  const featuresListEl = document.getElementById("featuresList");
  const streaksProgressPill = document.getElementById("streaksProgressPill");
  const stampsTitleEl = document.getElementById("stampsTitle");
  const stampsSubEl = document.getElementById("stampsSub");
  const stampsDotsEl = document.getElementById("stampsDots");
  const streaksListEl = document.getElementById("streaksList");
  const streaksFootTextEl = document.getElementById("streaksFootText");
  const streaksFootPtsEl = document.getElementById("streaksFootPts");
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

  const isLiveView = params.get("view") === "live";
  const donePillEl = document.querySelector(".done-pill");
  const timeRangeEl = document.querySelector(".time-range");
  if (isLiveView) {
    if (donePillEl) donePillEl.textContent = "LIVE POINTS";
    if (timeRangeEl) timeRangeEl.textContent = "Bảng phân rã trực tiếp nguồn điểm & chuỗi Streaks trong ngày";
  }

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

  function renderBalanceTelemetry(bt, availablePointsFallback, grandTotalFallback) {
    const hasParamBefore = beforePtsParam !== null && beforePtsParam !== "" && Number.isFinite(Number(beforePtsParam));
    const hasParamAfter = afterPtsParam !== null && afterPtsParam !== "" && Number.isFinite(Number(afterPtsParam));

    const beforeBal = bt && Number.isFinite(Number(bt.beforeBalance))
      ? Number(bt.beforeBalance)
      : (hasParamBefore ? Number(beforePtsParam) : null);
    const afterBal = bt && Number.isFinite(Number(bt.afterBalance))
      ? Number(bt.afterBalance)
      : (availablePointsFallback !== null && availablePointsFallback !== undefined && Number.isFinite(Number(availablePointsFallback))
          ? Number(availablePointsFallback)
          : (hasParamAfter ? Number(afterPtsParam) : null));
    const dayStartBal = bt && Number.isFinite(Number(bt.dayStartBalance))
      ? Number(bt.dayStartBalance)
      : (afterBal !== null && Number.isFinite(Number(grandTotalFallback)) ? Math.max(0, afterBal - Number(grandTotalFallback)) : null);
    const hasExplicitSession = bt ? Boolean(bt.hasExplicitSession) : hasParamBefore;

    if (balBeforeLabelEl) {
      balBeforeLabelEl.textContent = hasExplicitSession ? "Điểm trước khi cày" : "Điểm đầu chu kỳ ngày";
    }
    if (balBeforeValEl) {
      balBeforeValEl.textContent = beforeBal !== null ? formatNum(beforeBal) + " pts" : "-- pts";
    }
    if (balBeforeSubEl) {
      if (hasExplicitSession && dayStartBal !== null && beforeBal !== null && dayStartBal < beforeBal) {
        balBeforeSubEl.textContent = "Đầu chu kỳ ngày: " + formatNum(dayStartBal) + " pts";
      } else if (hasExplicitSession && bt?.sessionStartedAt) {
        balBeforeSubEl.textContent = "Ghi nhận lúc " + formatTime(new Date(bt.sessionStartedAt));
      } else if (!hasExplicitSession && dayStartBal !== null) {
        balBeforeSubEl.textContent = "Mốc mở đầu chu kỳ Rewards hôm nay";
      } else {
        balBeforeSubEl.textContent = "Mốc trước khi chạy tác vụ";
      }
    }

    if (balAfterValEl) {
      balAfterValEl.textContent = afterBal !== null ? formatNum(afterBal) + " pts" : "-- pts";
    }
    if (balAfterSubEl) {
      balAfterSubEl.textContent = afterBal !== null
        ? "Số dư thực tế trên Microsoft Rewards"
        : "Đang đồng bộ số dư...";
    }

    const delta = afterBal !== null && beforeBal !== null ? (afterBal - beforeBal) : null;
    const dayNetDelta = afterBal !== null && dayStartBal !== null ? (afterBal - dayStartBal) : (Number(grandTotalFallback) || 0);
    if (balDeltaLabelEl) {
      balDeltaLabelEl.textContent = hasExplicitSession ? "Thực tăng phiên này" : "Thực tăng trong ngày";
    }
    if (balDeltaValEl) {
      if (delta !== null) {
        balDeltaValEl.textContent = (delta >= 0 ? "+" : "") + formatNum(delta) + " pts";
        balDeltaValEl.className = "bal-val " + (delta > 0 ? "delta-pos" : "delta-zero");
      } else {
        balDeltaValEl.textContent = "-- pts";
        balDeltaValEl.className = "bal-val delta-zero";
      }
    }
    if (balDeltaSubEl) {
      if (delta !== null && hasExplicitSession && dayNetDelta > delta) {
        balDeltaSubEl.textContent = "Tổng tăng cả ngày: +" + formatNum(dayNetDelta) + " pts";
      } else if (delta !== null) {
        balDeltaSubEl.textContent = delta > 0
          ? "Đã cộng thực tế vào ví Rewards"
          : "Chưa phát sinh thêm điểm mới ở phiên này";
      } else {
        balDeltaSubEl.textContent = "Đang đối chiếu chênh lệch...";
      }
    }
  }

  if (beforePtsParam !== null || afterPtsParam !== null) {
    renderBalanceTelemetry(null, null, 0);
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

  function renderStreaksSection(streaksSummary) {
    if (!streaksSummary || !streaksListEl) {
      return;
    }

    const doneStrk = Number(streaksSummary.streaksDoneCount) || 0;
    const totalStrk = Number(streaksSummary.streaksTotalCount) || 0;
    if (streaksProgressPill) {
      streaksProgressPill.textContent = doneStrk + "/" + totalStrk + " streak đã cho điểm";
    }

    const bs = streaksSummary.bonusStamps || { current: 0, total: 12, bonusPoints: 1000 };
    const curStamps = Math.max(0, Number(bs.current) || 0);
    const maxStamps = Math.max(1, Number(bs.total) || 12);
    const bonusPts = Number(bs.bonusPoints) || 1000;
    if (stampsTitleEl) {
      stampsTitleEl.textContent = formatNum(bonusPts) + " BONUS · Tem tích lũy: " + curStamps + "/" + maxStamps + " ★";
    }
    if (stampsSubEl) {
      const rem = Math.max(0, maxStamps - curStamps);
      stampsSubEl.textContent = rem > 0
        ? "Còn " + rem + " tem nữa nhận ngay +" + formatNum(bonusPts) + " điểm (mỗi chuỗi đủ 7 ngày = +1 tem + thưởng mốc ngày 7)"
        : "Đã đủ " + maxStamps + "/" + maxStamps + " tem — đủ điều kiện nổ hũ +" + formatNum(bonusPts) + " điểm!";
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
      const statusCls = !st.isEnabled
        ? "is-off"
        : (st.isCompletedToday ? "is-done" : (st.isMilestoneTracker ? "is-tracker" : "is-warn"));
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
      pill.className = "streak-pts-pill";
      pill.textContent = st.badgeText || (st.isCompletedToday ? ("+" + st.todayStepPoints + " đ") : ("Chưa nhận · +" + st.todayStepPoints + " đ"));

      top.appendChild(nameWrap);
      top.appendChild(pill);

      // 7-day visual step dots (exact match to Microsoft Rewards UI)
      const track = document.createElement("div");
      track.className = "streak-steps-track";
      const sched = Array.isArray(st.dailyPoints) && st.dailyPoints.length > 0 ? st.dailyPoints : [5, 5, 5, 5, 5, 5, 100];
      const totalDays = sched.length;
      const activeDay = Math.min(totalDays, Math.max(1, Number(st.dayNumber) || 1));

      for (let d = 1; d <= totalDays; d++) {
        const stepEl = document.createElement("span");
        const stepVal = sched[d - 1] || 0;
        const isLast = d === totalDays;
        if (d < activeDay) {
          stepEl.className = "st-step past-done";
          stepEl.textContent = "✓";
        } else if (d === activeDay) {
          stepEl.className = "st-step " + (st.isCompletedToday ? "today-done" : "today-active") + (isLast ? " finale" : "");
          if (stepVal > 0) {
            stepEl.textContent = (st.isCompletedToday ? "✓+" : "+") + stepVal;
          } else {
            stepEl.textContent = st.isCompletedToday ? "✓" : String(d);
          }
        } else if (isLast && stepVal > 0) {
          stepEl.className = "st-step finale";
          stepEl.textContent = "★" + stepVal;
        } else {
          stepEl.className = "st-step";
          stepEl.textContent = String(d);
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

    const extraStreakPts = Number(streaksSummary.standaloneStreakPointsToday) || 0;
    const pendingStreakPts = Number(streaksSummary.pendingAchievablePointsToday) || 0;
    if (streaksFootTextEl) {
      streaksFootTextEl.textContent = pendingStreakPts > 0
        ? "Điểm cộng riêng từ Streak ngoài 10 tác vụ bên dưới (còn +" + pendingStreakPts + "đ streak chưa làm hôm nay)"
        : "Đã nhận tối đa các mốc điểm Streak khả dụng trong ngày hôm nay";
    }
    if (streaksFootPtsEl) {
      streaksFootPtsEl.textContent = "+" + formatNum(extraStreakPts) + " đ riêng";
    }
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
        accountEmailPillEl.title = "Tài khoản đang đồng bộ: " + summary.accountEmail;
        accountEmailPillEl.style.display = "inline-flex";
      } else {
        accountEmailPillEl.style.display = "none";
      }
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
    const standaloneStreakPts = Number(summary.standaloneStreakPointsToday) || 0;
    const otherBonus = Number(summary.otherBonusPoints) || 0;

    if (heroTodayTotal) {
      heroTodayTotal.textContent = "+" + formatNum(grandTotal) + " điểm";
    }
    if (heroTodaySub) {
      const subParts = ["10 tác vụ: +" + formatNum(featuresSum) + "đ"];
      if (standaloneStreakPts > 0) subParts.push("Streak riêng: +" + formatNum(standaloneStreakPts) + "đ");
      if (otherBonus > 0) subParts.push("Thưởng mốc khác: +" + formatNum(otherBonus) + "đ");
      heroTodaySub.textContent = subParts.join(" · ");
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

    renderBalanceTelemetry(summary.balanceTelemetry || null, summary.availablePoints, grandTotal);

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
      if (standaloneStreakPts > 0) {
        parts.push("Streak riêng (+" + standaloneStreakPts + "đ)");
      }
      if (otherBonus > 0) {
        parts.push("Thưởng mốc khác (+" + otherBonus + "đ)");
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
