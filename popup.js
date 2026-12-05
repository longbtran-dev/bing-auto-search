document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("startBtn");
  const stopBtn = document.getElementById("stopBtn");
  const stopBtnLabel = document.getElementById("stopBtnLabel");
  const liveTaskBanner = document.getElementById("liveTaskBanner");
  const syncOverviewBtn = document.getElementById("syncOverviewBtn");
  const openBreakdownBtn = document.getElementById("openBreakdownBtn");
  if (openBreakdownBtn) {
    openBreakdownBtn.addEventListener("click", () => {
      const url = chrome.runtime.getURL("done.html?view=live&version=" + encodeURIComponent(chrome.runtime.getManifest().version || "2.4.0"));
      chrome.tabs.create({ url, active: true });
    });
  }
  const resetBtn = document.getElementById("resetBtn");
  const clearCacheBtn = document.getElementById("clearCacheBtn");
  const statusBadge = document.getElementById("statusBadge");
  const progressCount = document.getElementById("progressCount");
  const progressFill = document.getElementById("progressFill");
  const progressPercent = document.getElementById("progressPercent");
  const progressETA = document.getElementById("progressETA");
  const usedKeywordsEl = document.getElementById("usedKeywords");
  const totalKeywordsEl = document.getElementById("totalKeywords");
  const keywordPoolInfoEl = document.getElementById("keywordPoolInfo");

  const btnCheckIn = document.getElementById("btnCheckIn");
  const btnReadToEarn = document.getElementById("btnReadToEarn");
  const btnDailySet = document.getElementById("btnDailySet");
  const btnQuest = document.getElementById("btnQuest");
  const btnExploreBing = document.getElementById("btnExploreBing");
  const btnVisualSearch = document.getElementById("btnVisualSearch");
  const btnStreakPerk = document.getElementById("btnStreakPerk");
  const btnClaimPoints = document.getElementById("btnClaimPoints");
  const btnSearchPc = document.getElementById("btnSearchPc");
  const btnSearchMobile = document.getElementById("btnSearchMobile");
  const allTaskBtns = document.querySelectorAll(".task-btn");

  const searchCountInput = document.getElementById("searchCount");
  const searchCountLabel = document.getElementById("searchCountLabel");
  const searchCountDesc = document.getElementById("searchCountDesc");
  const mobileSearchCountInput = document.getElementById("mobileSearchCount");
  const mobileCountItem = document.getElementById("mobileCountItem");
  const searchDelayMinInput = document.getElementById("searchDelayMin");
  const searchDelayMaxInput = document.getElementById("searchDelayMax");
  const tabCloseDelayMinInput = document.getElementById("tabCloseDelayMin");
  const tabCloseDelayMaxInput = document.getElementById("tabCloseDelayMax");

  const modeBtns = document.querySelectorAll("[data-mode]");
  const modeBadge = document.getElementById("modeBadge");
  const modeBadgeText = document.getElementById("modeBadgeText");
  const modeQuickHint = document.getElementById("modeQuickHint");
  const phaseSubHint = document.getElementById("phaseSubHint");
  const popupFooter = document.getElementById("popupFooter");
  let currentMode = "desktop";

  const tabBtnActions = document.getElementById("tabBtnActions");
  const tabBtnSettings = document.getElementById("tabBtnSettings");
  const panelActions = document.getElementById("panelActions");
  const panelSettings = document.getElementById("panelSettings");

  function switchViewTab(tabName) {
    const isSettings = tabName === "settings";
    if (tabBtnActions) {
      tabBtnActions.classList.toggle("active", !isSettings);
      tabBtnActions.setAttribute("aria-selected", String(!isSettings));
    }
    if (tabBtnSettings) {
      tabBtnSettings.classList.toggle("active", isSettings);
      tabBtnSettings.setAttribute("aria-selected", String(isSettings));
    }
    if (panelActions) {
      panelActions.classList.toggle("hidden", isSettings);
    }
    if (panelSettings) {
      panelSettings.classList.toggle("hidden", !isSettings);
    }
    if (popupFooter) {
      popupFooter.classList.toggle("hidden", !isSettings);
    }
  }
  if (tabBtnActions) {
    tabBtnActions.addEventListener("click", () => switchViewTab("actions"));
  }
  if (tabBtnSettings) {
    tabBtnSettings.addEventListener("click", () => switchViewTab("settings"));
  }

  // Interactive Linear / Raycast cursor-tracked radial spotlight on task cards
  const quickGridEl = document.getElementById("quickGrid");
  if (quickGridEl) {
    let rafPending = false;
    let lastEvt = null;
    quickGridEl.addEventListener("pointermove", evt => {
      lastEvt = evt;
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        if (!lastEvt) return;
        allTaskBtns.forEach(card => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", (lastEvt.clientX - rect.left) + "px");
          card.style.setProperty("--my", (lastEvt.clientY - rect.top) + "px");
        });
      });
    });
  }

  const langBtns = document.querySelectorAll("[data-lang]");
  const ratioItem = document.getElementById("ratioItem");
  const viRatioInput = document.getElementById("viRatio");
  const enRatioInput = document.getElementById("enRatio");
  let currentLang = "both";

  const styleBtns = document.querySelectorAll("[data-style]");
  let currentStyle = "typing";

  const tabModeBtns = document.querySelectorAll("[data-tab]");
  let currentTabMode = "active";

  const dailySetBtns = document.querySelectorAll("[data-daily]");
  let currentDailySet = "on";

  const questBtns = document.querySelectorAll("[data-quest]");
  let currentQuest = "on";

  const exploreBtns = document.querySelectorAll("[data-explore]");
  let currentExploreBing = "on";

  const streakPerkBtns = document.querySelectorAll("[data-streakperk]");
  let currentStreakPerk = "on";

  const visualBtns = document.querySelectorAll("[data-visual]");
  let currentVisualSearch = "on";

  const checkInBtns = document.querySelectorAll("[data-checkin]");
  let currentCheckIn = "on";

  const readNewsBtns = document.querySelectorAll("[data-readnews]");
  let currentReadNews = "on";

  const farmModeBtns = document.querySelectorAll("[data-farm]");
  let currentFarmMode = "off";

  const clickResultBtns = document.querySelectorAll("[data-clickresult]");
  let currentClickResult = "off";
  const clickRateItem = document.getElementById("clickRateItem");
  const clickResultRateInput = document.getElementById("clickResultRate");

  const smartModeBtns = document.querySelectorAll("[data-smart]");
  let currentSmartMode = "off";

  const searchCountDownBtn = document.getElementById("searchCountDown");
  const searchCountUpBtn = document.getElementById("searchCountUp");
  const mobileCountDownBtn = document.getElementById("mobileCountDown");
  const mobileCountUpBtn = document.getElementById("mobileCountUp");

  function sendMessageSafe(payload, { timeoutMs = 6000, retries = 2, retryDelayMs = 250 } = {}) {
    return new Promise(resolve => {
      if (typeof chrome === "undefined" || !chrome.runtime?.sendMessage) {
        resolve(null);
        return;
      }
      const attemptSend = attempt => {
        let done = false;
        let timer = null;
        if (timeoutMs > 0) {
          timer = setTimeout(() => {
            if (done) return;
            done = true;
            if (attempt < retries) {
              setTimeout(() => attemptSend(attempt + 1), retryDelayMs);
            } else {
              resolve(null);
            }
          }, timeoutMs);
        }
        try {
          chrome.runtime.sendMessage(payload, res => {
            const lastErr = chrome.runtime?.lastError;
            if (done) return;
            done = true;
            if (timer) clearTimeout(timer);
            if ((lastErr || res === undefined) && attempt < retries) {
              setTimeout(() => attemptSend(attempt + 1), retryDelayMs * (attempt + 1));
              return;
            }
            resolve(lastErr ? null : (res ?? null));
          });
        } catch (err) {
          if (done) return;
          done = true;
          if (timer) clearTimeout(timer);
          if (attempt < retries) {
            setTimeout(() => attemptSend(attempt + 1), retryDelayMs * (attempt + 1));
          } else {
            resolve(null);
          }
        }
      };
      attemptSend(0);
    });
  }

  function refreshStatus() {
    sendMessageSafe({ type: "GET_STATUS" }, { timeoutMs: 4000, retries: 2 }).then(statusRes => {
      if (statusRes) {
        renderState(statusRes);
      }
    });
    sendMessageSafe({ type: "GET_ACCOUNT_AGE" }, { timeoutMs: 5000, retries: 1 }).then(ageRes => {
      const smartModeAgeEl = document.getElementById("smartModeAge");
      if (smartModeAgeEl && ageRes && ageRes.age >= 0) {
        smartModeAgeEl.textContent = "(" + Math.floor(ageRes.age) + "d)";
      } else if (smartModeAgeEl) {
        smartModeAgeEl.textContent = "";
      }
    });
  }

  let isSyncInFlight = false;
  function syncRewardsOverview(force = false, allowWarmupRetry = false) {
    if (isSyncInFlight) return;
    isSyncInFlight = true;
    const syncLabelEl = syncOverviewBtn ? syncOverviewBtn.querySelector("span") : null;
    if (syncOverviewBtn) {
      syncOverviewBtn.disabled = true;
      if (syncLabelEl) {
        syncLabelEl.textContent = "Đang quét...";
      } else {
        syncOverviewBtn.textContent = "Đang quét...";
      }
    }
    sendMessageSafe(
      { type: "SYNC_REWARDS_OVERVIEW", force },
      { timeoutMs: 12000, retries: 2, retryDelayMs: 300 }
    ).then(res => {
      isSyncInFlight = false;
      if (syncOverviewBtn) {
        syncOverviewBtn.disabled = false;
        if (syncLabelEl) {
          syncLabelEl.textContent = "Đồng bộ";
        } else {
          syncOverviewBtn.textContent = "Đồng bộ";
        }
      }
      if (res) {
        renderState(res);
        if (allowWarmupRetry && res.taskStatuses) {
          const allStillIdle = Object.values(res.taskStatuses).every(item => !item || item.state === "idle");
          if (allStillIdle && !res.isBusy) {
            setTimeout(() => syncRewardsOverview(true, false), 3000);
          }
        }
      } else if (allowWarmupRetry) {
        setTimeout(() => syncRewardsOverview(true, false), 2500);
      }
    });
  }

  function cleanLinearStatusText(raw) {
    const s = String(raw || "").replace(/^[\s✅⏳❌⚠️🎁⚡ℹ️⏹🛡️📅📰🎯🧭📷💰💻📱💎]+/u, "").trim();
    return s || "Sẵn sàng";
  }

  function renderTaskButtons(taskStatuses, isBusy) {
    if (!taskStatuses) {
      return;
    }
    const validStates = ["idle", "running", "done", "error", "warn"];
    allTaskBtns.forEach(btn => {
      const key = btn.dataset.taskKey;
      const info = taskStatuses[key] || { state: "idle", text: "Sẵn sàng" };
      const st = validStates.includes(info.state) ? info.state : "idle";
      btn.classList.remove("state-idle", "state-running", "state-done", "state-error", "state-warn");
      btn.classList.add("state-" + st);
      btn.disabled = Boolean(isBusy);
      const statusEl = document.getElementById("st-" + key);
      if (statusEl) {
        statusEl.textContent = cleanLinearStatusText(info.text);
      }
    });
  }

  function setModeUI(mode) {
    currentMode = mode;
    modeBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });
    if (mode === "both") {
      mobileCountItem.classList.remove("hidden");
      searchCountLabel.textContent = "Số lần Desktop";
      searchCountDesc.textContent = "Số lượt search desktop";
    } else {
      mobileCountItem.classList.add("hidden");
      searchCountLabel.textContent = "Số lần tìm kiếm";
      searchCountDesc.textContent = "Tổng số lượt search trên Bing";
    }
    if (modeQuickHint) {
      const quickLabels = {
        desktop: "PC",
        mobile: "Mobile",
        both: "PC + Mobile"
      };
      modeQuickHint.textContent = quickLabels[mode] || "PC";
    }
    modeBadge.className = "mode-badge hidden";
  }

  function ensureMinMaxOrder(minInput, maxInput) {
    const minVal = parseInt(minInput.value) || 1;
    const maxVal = parseInt(maxInput.value) || 1;
    if (minVal > maxVal) {
      maxInput.value = minVal;
    }
  }

  function renderState(state) {
    const activeEl = document.activeElement;
    const isEditingInput = activeEl && activeEl.tagName === "INPUT";
    const isBusy = Boolean(state.isBusy || state.isRunning || state.standaloneTask);

    if (state.settings && !isEditingInput) {
      searchCountInput.value = state.settings.searchCount;
      mobileSearchCountInput.value = state.settings.mobileSearchCount || 20;
      searchDelayMinInput.value = Math.round((state.settings.searchDelayMin || 7000) / 1000);
      searchDelayMaxInput.value = Math.round((state.settings.searchDelayMax || 12000) / 1000);
      tabCloseDelayMinInput.value = Math.round((state.settings.tabCloseDelayMin || 3000) / 1000);
      tabCloseDelayMaxInput.value = Math.round((state.settings.tabCloseDelayMax || 6000) / 1000);

      setModeUI(state.settings.searchMode || "desktop");
      setStyleUI(state.settings.searchStyle || "typing");
      setTabModeUI(state.settings.tabActive === false ? "background" : "active");
      setDailySetUI(state.settings.autoDailySet !== false ? "on" : "off");
      setQuestUI(state.settings.autoQuest !== false ? "on" : "off");
      setExploreBingUI(state.settings.autoExploreBing !== false ? "on" : "off");
      setStreakPerkUI(state.settings.autoStreakPerk !== false ? "on" : "off");
      setVisualSearchUI(state.settings.autoVisualSearch !== false ? "on" : "off");
      setCheckInUI(state.settings.enableCheckIn !== false ? "on" : "off");
      setReadNewsUI(state.settings.enableReadToEarn !== false ? "on" : "off");
      setFarmModeUI(state.settings.farmMode ? "on" : "off");
      setClickResultUI(state.settings.clickResult ? "on" : "off");
      if (clickResultRateInput) {
        clickResultRateInput.value = state.settings.clickResultRate || 30;
      }
      setSmartModeUI(state.settings.smartMode === true ? "on" : "off");
      setLangUI(state.settings.keywordLang || "both");
      viRatioInput.value = state.settings.viRatio || 7;
      enRatioInput.value = state.settings.enRatio || 3;
    }

    renderTaskButtons(state.taskStatuses, isBusy);

    const currentSearch = state.currentSearch || 0;
    const totalSearches = state.totalSearches || state.settings?.searchCount || 30;
    const effectiveMode = state.activeSearchMode || state.settings?.searchMode || "desktop";
    const currentPhase = state.currentPhase || "desktop";

    const isSearchPhase = currentPhase === "desktop" || currentPhase === "mobile";

    if (effectiveMode === "both" && state.isRunning && isSearchPhase) {
      const phaseLabel = currentPhase === "desktop" ? "PC" : "Mobile";
      progressCount.textContent = phaseLabel + " " + currentSearch + " / " + totalSearches;
    } else {
      progressCount.textContent = currentSearch + " / " + totalSearches;
    }

    // Không bao giờ hiển thị trùng 2 hộp trạng thái cùng lúc (modeBadge luôn ẩn để gọn thẻ Hero)
    if (modeBadge) {
      modeBadge.classList.add("hidden");
    }

    if (phaseSubHint) {
      if (!isBusy) {
        phaseSubHint.textContent = "Ước tính thời gian";
      } else if (state.isRunning && !isSearchPhase) {
        phaseSubHint.textContent = "Đang làm nhiệm vụ phụ trước Search";
      } else if (effectiveMode === "both" && state.isRunning && currentPhase === "desktop") {
        phaseSubHint.textContent = "Pha 1/2: PC → Mobile kế tiếp";
      } else if (effectiveMode === "both" && state.isRunning && currentPhase === "mobile") {
        phaseSubHint.textContent = "Pha 2/2: Đang chạy Mobile";
      } else {
        phaseSubHint.textContent = "Thời gian còn lại";
      }
    }

    const percent = totalSearches > 0 ? Math.min(100, Math.round((currentSearch / totalSearches) * 100)) : 0;
    progressFill.style.width = percent + "%";
    progressPercent.textContent = percent + "%";

    if (state.isRunning && currentSearch < totalSearches && state.settings) {
      const remainingSearches = totalSearches - currentSearch;
      const avgSearchDelaySec = ((state.settings.searchDelayMin || 7000) + (state.settings.searchDelayMax || 12000)) / 2 / 1000;
      const avgTabCloseDelaySec = ((state.settings.tabCloseDelayMin || 3000) + (state.settings.tabCloseDelayMax || 6000)) / 2 / 1000;
      const overheadSec = 10;
      let etaSec = remainingSearches * (avgSearchDelaySec + avgTabCloseDelaySec + overheadSec);
      if (effectiveMode === "both" && currentPhase === "desktop") {
        const mobileCount = state.settings.mobileSearchCount || 20;
        etaSec += mobileCount * (avgSearchDelaySec + avgTabCloseDelaySec + overheadSec);
      }
      progressETA.textContent = "~" + formatEta(etaSec) + " còn lại";
    } else if (!state.isRunning && currentSearch >= totalSearches && totalSearches > 0 && currentSearch > 0) {
      progressETA.textContent = "Hoàn tất";
    } else {
      progressETA.textContent = "--";
    }

    usedKeywordsEl.textContent = state.usedKeywordsCount || 0;
    const totalKw = state.totalKeywords || 0;
    totalKeywordsEl.textContent = totalKw.toLocaleString() + "+";
    keywordPoolInfoEl.textContent = "Kho: " + totalKw.toLocaleString() + "+ tổ hợp";

    if (liveTaskBanner) {
      if (isBusy && state.statusText) {
        liveTaskBanner.textContent = cleanLinearStatusText(state.statusText);
        liveTaskBanner.classList.remove("hidden");
      } else {
        liveTaskBanner.classList.add("hidden");
      }
    }

    if (isBusy) {
      startBtn.classList.add("hidden");
      stopBtn.classList.remove("hidden");
      statusBadge.classList.add("running");

      const phaseNames = {
        audit: "Quét sót...",
        checkin: "Check-In",
        readtoearn: "Đọc báo",
        dailyset: "Daily Set",
        quest: "Quest",
        explore: "Explore",
        streakperk: "Bảo vệ",
        visualsearch: "Visual",
        claim: "Nhận thưởng",
        mobile: "Mobile",
        desktop: "Desktop"
      };
      let statusLabel = phaseNames[currentPhase] || "Đang chạy";
      if (state.isDetectingRank) {
        statusLabel = "Quét Hạng...";
      }
      statusBadge.querySelector(".status-text").textContent = statusLabel;
      if (stopBtnLabel) {
        stopBtnLabel.textContent = state.standaloneTask
          ? "Dừng " + (phaseNames[state.standaloneTask] || "tác vụ")
          : "Dừng phiên đang chạy";
      }
      setControlsDisabled(true);
    } else {
      startBtn.classList.remove("hidden");
      stopBtn.classList.add("hidden");
      statusBadge.classList.remove("running");
      statusBadge.querySelector(".status-text").textContent = "Sẵn sàng";
      setControlsDisabled(false);
    }
  }

  function formatEta(sec) {
    if (sec < 60) {
      return Math.round(sec) + "s";
    }
    const mins = Math.floor(sec / 60);
    const secs = Math.round(sec % 60);
    return mins + "m " + secs + "s";
  }

  function setControlsDisabled(disabled) {
    searchCountInput.disabled = disabled;
    mobileSearchCountInput.disabled = disabled;
    searchDelayMinInput.disabled = disabled;
    searchDelayMaxInput.disabled = disabled;
    tabCloseDelayMinInput.disabled = disabled;
    tabCloseDelayMaxInput.disabled = disabled;
    modeBtns.forEach(btn => {
      btn.disabled = disabled;
    });
    styleBtns.forEach(btn => {
      btn.disabled = disabled;
    });
    tabModeBtns.forEach(btn => {
      btn.disabled = disabled;
    });
    dailySetBtns.forEach(btn => {
      btn.disabled = disabled;
    });
    questBtns.forEach(btn => {
      btn.disabled = disabled;
    });
    exploreBtns.forEach(btn => {
      btn.disabled = disabled;
    });
    streakPerkBtns.forEach(btn => {
      btn.disabled = disabled;
    });
    visualBtns.forEach(btn => {
      btn.disabled = disabled;
    });
    checkInBtns.forEach(btn => {
      btn.disabled = disabled;
    });
    readNewsBtns.forEach(btn => {
      btn.disabled = disabled;
    });
    farmModeBtns.forEach(btn => {
      btn.disabled = disabled;
    });
    clickResultBtns.forEach(btn => {
      btn.disabled = disabled;
    });
    smartModeBtns.forEach(btn => {
      btn.disabled = disabled;
    });
    langBtns.forEach(btn => {
      btn.disabled = disabled;
    });
    viRatioInput.disabled = disabled;
    enRatioInput.disabled = disabled;
    if (clickResultRateInput) {
      clickResultRateInput.disabled = disabled;
    }
    if (syncOverviewBtn) {
      syncOverviewBtn.disabled = disabled;
    }
    if (resetBtn) {
      resetBtn.disabled = disabled;
    }
    if (clearCacheBtn) {
      clearCacheBtn.disabled = disabled;
    }
    const adjustBtns = document.querySelectorAll(".btn-adjust");
    adjustBtns.forEach(btn => {
      btn.disabled = disabled;
      btn.style.opacity = disabled ? "0.4" : "1";
      btn.style.pointerEvents = disabled ? "none" : "auto";
    });
  }

  function collectSettingsFromUI() {
    ensureMinMaxOrder(searchDelayMinInput, searchDelayMaxInput);
    ensureMinMaxOrder(tabCloseDelayMinInput, tabCloseDelayMaxInput);
    return {
      searchCount: parseInt(searchCountInput.value) || 30,
      mobileSearchCount: parseInt(mobileSearchCountInput.value) || 20,
      searchDelayMin: (parseInt(searchDelayMinInput.value) || 7) * 1000,
      searchDelayMax: (parseInt(searchDelayMaxInput.value) || 12) * 1000,
      tabCloseDelayMin: (parseInt(tabCloseDelayMinInput.value) || 3) * 1000,
      tabCloseDelayMax: (parseInt(tabCloseDelayMaxInput.value) || 6) * 1000,
      searchMode: currentMode,
      searchStyle: currentStyle,
      tabActive: currentTabMode === "active",
      autoDailySet: currentDailySet === "on",
      autoQuest: currentQuest === "on",
      autoExploreBing: currentExploreBing === "on",
      autoStreakPerk: currentStreakPerk === "on",
      autoVisualSearch: currentVisualSearch === "on",
      farmMode: currentFarmMode === "on",
      clickResult: currentClickResult === "on",
      clickResultRate: parseInt(clickResultRateInput.value) || 30,
      enableCheckIn: currentCheckIn === "on",
      enableReadToEarn: currentReadNews === "on",
      smartMode: currentSmartMode === "on",
      smartModeThresholdDays: 3,
      keywordLang: currentLang,
      viRatio: parseInt(viRatioInput.value) || 7,
      enRatio: parseInt(enRatioInput.value) || 3
    };
  }

  function saveSettingsToBg(arg) {
    const settingsObj = arg instanceof Event ? collectSettingsFromUI() : arg || collectSettingsFromUI();
    chrome.runtime.sendMessage({
      type: "UPDATE_SETTINGS",
      settings: settingsObj
    });
  }

  function showToast(message, type = "success") {
    const existingToast = document.querySelector(".toast");
    if (existingToast) {
      existingToast.remove();
    }
    const toastEl = document.createElement("div");
    toastEl.className = "toast " + type;
    toastEl.textContent = message;
    document.body.appendChild(toastEl);
    requestAnimationFrame(() => {
      toastEl.classList.add("show");
    });
    const durationMs = type === "error" ? 4500 : 2500;
    setTimeout(() => {
      toastEl.classList.remove("show");
      setTimeout(() => toastEl.remove(), 300);
    }, durationMs);
  }

  // Main Full Run / Stop
  startBtn.addEventListener("click", () => {
    const settings = collectSettingsFromUI();
    saveSettingsToBg(settings);
    sendMessageSafe({ type: "START_SEARCH", settings }, { timeoutMs: 5000, retries: 2 }).then(res => {
      if (res?.success) {
        showToast("🚀 Bắt đầu chạy tất cả theo tùy chọn!");
        refreshStatus();
      } else {
        showToast("⚠️ Đang khởi tạo tiện ích nền, hãy bấm lại!", "error");
      }
    });
  });

  stopBtn.addEventListener("click", () => {
    sendMessageSafe({ type: "STOP_SEARCH" }, { timeoutMs: 5000, retries: 2 }).then(res => {
      if (res?.success) {
        showToast("⏹ Đã dừng tác vụ", "error");
      }
      refreshStatus();
    });
  });

  if (syncOverviewBtn) {
    syncOverviewBtn.addEventListener("click", () => {
      syncRewardsOverview(true, false);
    });
  }

  // 8 Standalone 1-Click Task Buttons
  function triggerStandaloneAction(msgPayload, startToastText, handleResult) {
    const settings = collectSettingsFromUI();
    saveSettingsToBg(settings);
    showToast(startToastText);
    sendMessageSafe(msgPayload, { timeoutMs: 0, retries: 2, retryDelayMs: 250 }).then(res => {
      refreshStatus();
      if (!res) {
        showToast("⚠️ Mất kết nối tạm thời với tiến trình nền — hãy bấm thử lại!", "error");
        return;
      }
      if (res.busy) {
        showToast("⚠️ " + res.message, "error");
        return;
      }
      if (res.aborted) {
        return;
      }
      if (handleResult) {
        handleResult(res);
      } else if (res.success) {
        showToast(res.message || "✅ Hoàn tất!");
      } else {
        showToast("❌ " + (res.message || res.error || "Có lỗi xảy ra, hãy bấm thử lại!"), "error");
      }
    });
    setTimeout(refreshStatus, 150);
  }

  if (btnCheckIn) {
    btnCheckIn.addEventListener("click", () => {
      triggerStandaloneAction(
        { type: "DO_CHECK_IN" },
        "📅 Đang chạy Check-In (SAIOS) & quét thẻ App..."
      );
    });
  }

  if (btnReadToEarn) {
    btnReadToEarn.addEventListener("click", () => {
      triggerStandaloneAction(
        { type: "DO_READ_TO_EARN" },
        "📰 Đang kiểm tra & đọc báo đủ quota ngày..."
      );
    });
  }

  if (btnDailySet) {
    btnDailySet.addEventListener("click", () => {
      triggerStandaloneAction(
        { type: "DO_DAILY_SET" },
        "🎁 Đang chạy riêng Daily Set..."
      );
    });
  }

  if (btnQuest) {
    btnQuest.addEventListener("click", () => {
      triggerStandaloneAction(
        { type: "DO_QUESTS" },
        "🎯 Đang quét & làm các mốc Quest..."
      );
    });
  }

  if (btnExploreBing) {
    btnExploreBing.addEventListener("click", () => {
      triggerStandaloneAction(
        { type: "DO_EXPLORE_BING" },
        "🧭 Đang kích hoạt & tìm kiếm chủ đề Explore on Bing..."
      );
    });
  }

  if (btnStreakPerk) {
    btnStreakPerk.addEventListener("click", () => {
      triggerStandaloneAction(
        { type: "DO_STREAK_PERK" },
        "🛡️ Đang kiểm tra Bảo vệ Streak & Perk x2 Search..."
      );
    });
  }

  if (btnVisualSearch) {
    btnVisualSearch.addEventListener("click", () => {
      triggerStandaloneAction(
        { type: "DO_VISUAL_SEARCH" },
        "📷 Đang chạy riêng Visual Search...",
        res => {
          const isDone = Boolean(
            res.afterStatus?.isCurrentDayCompleted ||
            (res.afterStatus?.activitiesCompleted >= res.afterStatus?.activitiesTotal && res.afterStatus?.activitiesCompleted > 0)
          );
          if (isDone) {
            showToast("🎉 Visual Search hoàn tất! (Ngày " + (res.afterStatus?.completedDays || 1) + "/7)");
          } else {
            showToast("⚠️ Visual Search chưa lên điểm — bấm thử lại!", "error");
          }
        }
      );
    });
  }

  if (btnClaimPoints) {
    btnClaimPoints.addEventListener("click", () => {
      triggerStandaloneAction(
        { type: "DO_CLAIM_POINTS" },
        "💰 Đang kiểm tra & nhận điểm chờ..."
      );
    });
  }

  if (btnSearchPc) {
    btnSearchPc.addEventListener("click", () => {
      const settings = collectSettingsFromUI();
      sendMessageSafe({
        type: "START_SEARCH_ONLY",
        mode: "desktop",
        settings
      }, { timeoutMs: 5000, retries: 2 }).then(res => {
        if (res?.success) {
          showToast("💻 Bắt đầu chạy riêng Search PC!");
          refreshStatus();
        } else {
          showToast("⚠️ Tiến trình nền chưa sẵn sàng, hãy bấm lại!", "error");
        }
      });
    });
  }

  if (btnSearchMobile) {
    btnSearchMobile.addEventListener("click", () => {
      const settings = collectSettingsFromUI();
      sendMessageSafe({
        type: "START_SEARCH_ONLY",
        mode: "mobile",
        settings
      }, { timeoutMs: 5000, retries: 2 }).then(res => {
        if (res?.success) {
          showToast("📱 Bắt đầu chạy riêng Search Mobile!");
          refreshStatus();
        } else {
          showToast("⚠️ Tiến trình nền chưa sẵn sàng, hãy bấm lại!", "error");
        }
      });
    });
  }

  // Utility Buttons
  resetBtn.addEventListener("click", () => {
    if (confirm("Bạn có chắc chắn muốn làm mới kho từ khóa?\n(Lịch sử từ khóa đã dùng sẽ bị xóa)")) {
      chrome.runtime.sendMessage({
        type: "RESET_KEYWORDS"
      }, res => {
        if (res?.success) {
          showToast("Đã khôi phục toàn bộ từ khóa");
          refreshStatus();
        }
      });
    }
  });

  clearCacheBtn.addEventListener("click", () => {
    if (confirm("Dọn dẹp Cookie & Cache của Bing.\n(Phiên đăng nhập cũ có thể sẽ mất và bạn cần đăng nhập lại Microsoft)\nBạn có chắc chắn?")) {
      chrome.runtime.sendMessage({
        type: "CLEAR_CACHE"
      }, res => {
        if (res?.success) {
          showToast("🧹 Đã dọn dẹp Cache & Cookie thành công!");
        }
      });
    }
  });

  // Option Toggles
  modeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const selectedMode = btn.dataset.mode;
      setModeUI(selectedMode);
      saveSettingsToBg();
      const modeToastLabels = {
        desktop: "💻 Chế độ Desktop",
        mobile: "📱 Chế độ Mobile",
        both: "🔄 Desktop + Mobile"
      };
      showToast(modeToastLabels[selectedMode]);
    });
  });

  function setStyleUI(style) {
    currentStyle = style;
    styleBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.style === style);
    });
  }
  styleBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      setStyleUI(btn.dataset.style);
      saveSettingsToBg();
      showToast(btn.dataset.style === "typing" ? "⌨️ Nhập chữ từng ký tự" : "⚡ Tìm kiếm thẳng URL");
    });
  });

  function setTabModeUI(tabMode) {
    currentTabMode = tabMode;
    tabModeBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === tabMode);
    });
  }
  tabModeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      setTabModeUI(btn.dataset.tab);
      saveSettingsToBg();
      showToast(btn.dataset.tab === "active" ? "👁 Xem tab search trực tiếp" : "🔇 Chạy nền không nhảy tab");
    });
  });

  function setDailySetUI(val) {
    currentDailySet = val;
    dailySetBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.daily === val);
    });
  }
  dailySetBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      setDailySetUI(btn.dataset.daily);
      saveSettingsToBg();
      showToast(btn.dataset.daily === "on" ? "🎁 Bật tự làm Daily Set" : "❌ Bỏ qua Daily Set khi chạy tất cả");
    });
  });

  function setQuestUI(val) {
    currentQuest = val;
    questBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.quest === val);
    });
  }
  questBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      setQuestUI(btn.dataset.quest);
      saveSettingsToBg();
      showToast(btn.dataset.quest === "on" ? "🎯 Bật tự làm Quest" : "❌ Bỏ qua Quest khi chạy tất cả");
    });
  });

  function setExploreBingUI(val) {
    currentExploreBing = val;
    exploreBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.explore === val);
    });
  }
  exploreBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      setExploreBingUI(btn.dataset.explore);
      saveSettingsToBg();
      showToast(btn.dataset.explore === "on" ? "🧭 Bật tự làm Explore on Bing" : "❌ Bỏ qua Explore on Bing khi chạy tất cả");
    });
  });

  function setStreakPerkUI(val) {
    currentStreakPerk = val;
    streakPerkBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.streakperk === val);
    });
  }
  streakPerkBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      setStreakPerkUI(btn.dataset.streakperk);
      saveSettingsToBg();
      showToast(btn.dataset.streakperk === "on" ? "🛡️ Tự động bật Bảo vệ Streak & Perk x2" : "❌ Bỏ qua kiểm tra Streak & Perk");
    });
  });

  function setVisualSearchUI(val) {
    currentVisualSearch = val;
    visualBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.visual === val);
    });
  }
  visualBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      setVisualSearchUI(btn.dataset.visual);
      saveSettingsToBg();
      showToast(btn.dataset.visual === "on" ? "📷 Bật tự làm Visual Search" : "❌ Bỏ qua Visual Search khi chạy tất cả");
    });
  });

  function setCheckInUI(val) {
    currentCheckIn = val;
    checkInBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.checkin === val);
    });
  }
  checkInBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      setCheckInUI(btn.dataset.checkin);
      saveSettingsToBg();
      showToast(btn.dataset.checkin === "on" ? "📅 Bật tự Check-In" : "❌ Bỏ qua Check-In khi chạy tất cả");
    });
  });

  function setReadNewsUI(val) {
    currentReadNews = val;
    readNewsBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.readnews === val);
    });
  }
  readNewsBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      setReadNewsUI(btn.dataset.readnews);
      saveSettingsToBg();
      showToast(btn.dataset.readnews === "on" ? "📰 Bật tự Đọc báo" : "❌ Bỏ qua Đọc báo khi chạy tất cả");
    });
  });

  function setFarmModeUI(farmMode) {
    currentFarmMode = farmMode;
    farmModeBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.farm === farmMode);
    });
  }
  farmModeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      setFarmModeUI(btn.dataset.farm);
      saveSettingsToBg();
      showToast(
        btn.dataset.farm === "on"
          ? "🤖 Bật Farm Mode: Mở trình duyệt -> Tự chạy -> Tự đóng"
          : "❌ Tắt Farm Mode: Chạy thủ công"
      );
    });
  });

  function setClickResultUI(clickMode) {
    currentClickResult = clickMode;
    clickResultBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.clickresult === clickMode);
    });
    if (clickRateItem) {
      clickRateItem.classList.toggle("hidden", clickMode !== "on");
    }
  }
  clickResultBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      setClickResultUI(btn.dataset.clickresult);
      saveSettingsToBg();
      showToast(btn.dataset.clickresult === "on" ? "🔗 Bật click kết quả tìm kiếm" : "❌ Tắt click kết quả");
    });
  });

  function setSmartModeUI(smartMode) {
    currentSmartMode = smartMode;
    smartModeBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.smart === smartMode);
    });
  }
  smartModeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      setSmartModeUI(btn.dataset.smart);
      saveSettingsToBg();
      showToast(btn.dataset.smart === "on" ? "🛡️ Smart Mode: Tự bảo vệ acc < 3 ngày" : "❌ Tắt Smart Mode");
    });
  });

  function setLangUI(langMode) {
    currentLang = langMode;
    langBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lang === langMode);
    });
    ratioItem.classList.toggle("hidden", langMode !== "custom");
  }
  langBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const selectedLang = btn.dataset.lang;
      setLangUI(selectedLang);
      saveSettingsToBg();
      const langToastLabels = {
        en: "🇬🇧 Chỉ tiếng Anh",
        vi: "🇻🇳 Chỉ tiếng Việt",
        both: "🌐 Cả hai ngôn ngữ",
        custom: "📊 Tỉ lệ VN:EN = " + viRatioInput.value + ":" + enRatioInput.value
      };
      showToast(langToastLabels[selectedLang]);
    });
  });
  viRatioInput.addEventListener("input", saveSettingsToBg);
  enRatioInput.addEventListener("input", saveSettingsToBg);

  function bindStepperButtons(downBtn, upBtn, inputEl, minVal, maxVal, step = 1) {
    downBtn.addEventListener("click", () => {
      const curVal = parseInt(inputEl.value) || 0;
      if (curVal > minVal) {
        inputEl.value = curVal - step;
        saveSettingsToBg();
      }
    });
    upBtn.addEventListener("click", () => {
      const curVal = parseInt(inputEl.value) || 0;
      if (curVal < maxVal) {
        inputEl.value = curVal + step;
        saveSettingsToBg();
      }
    });
  }
  bindStepperButtons(searchCountDownBtn, searchCountUpBtn, searchCountInput, 1, 100);
  bindStepperButtons(mobileCountDownBtn, mobileCountUpBtn, mobileSearchCountInput, 1, 100);

  function bindDelayAdjustBtn(btn, inputEl, delta, minVal, maxVal, pairMinInput, pairMaxInput) {
    btn.addEventListener("click", () => {
      const curVal = parseInt(inputEl.value) || 1;
      const nextVal = curVal + delta;
      if (nextVal >= minVal && nextVal <= maxVal) {
        inputEl.value = nextVal;
        if (pairMinInput && pairMaxInput) {
          ensureMinMaxOrder(pairMinInput, pairMaxInput);
        }
        saveSettingsToBg();
      }
    });
  }
  bindDelayAdjustBtn(document.getElementById("searchDelayMinDown"), searchDelayMinInput, -1, 1, 60, searchDelayMinInput, searchDelayMaxInput);
  bindDelayAdjustBtn(document.getElementById("searchDelayMinUp"), searchDelayMinInput, 1, 1, 60, searchDelayMinInput, searchDelayMaxInput);
  bindDelayAdjustBtn(document.getElementById("searchDelayMaxDown"), searchDelayMaxInput, -1, 1, 60, searchDelayMinInput, searchDelayMaxInput);
  bindDelayAdjustBtn(document.getElementById("searchDelayMaxUp"), searchDelayMaxInput, 1, 1, 60, searchDelayMinInput, searchDelayMaxInput);

  bindDelayAdjustBtn(document.getElementById("tabCloseDelayMinDown"), tabCloseDelayMinInput, -1, 1, 120, tabCloseDelayMinInput, tabCloseDelayMaxInput);
  bindDelayAdjustBtn(document.getElementById("tabCloseDelayMinUp"), tabCloseDelayMinInput, 1, 1, 120, tabCloseDelayMinInput, tabCloseDelayMaxInput);
  bindDelayAdjustBtn(document.getElementById("tabCloseDelayMaxDown"), tabCloseDelayMaxInput, -1, 1, 120, tabCloseDelayMinInput, tabCloseDelayMaxInput);
  bindDelayAdjustBtn(document.getElementById("tabCloseDelayMaxUp"), tabCloseDelayMaxInput, 1, 1, 120, tabCloseDelayMinInput, tabCloseDelayMaxInput);

  const clickRateDownBtn = document.getElementById("clickRateDown");
  const clickRateUpBtn = document.getElementById("clickRateUp");
  if (clickRateDownBtn && clickRateUpBtn && clickResultRateInput) {
    bindStepperButtons(clickRateDownBtn, clickRateUpBtn, clickResultRateInput, 0, 100, 10);
  }

  searchCountInput.addEventListener("input", saveSettingsToBg);
  mobileSearchCountInput.addEventListener("input", saveSettingsToBg);
  searchDelayMinInput.addEventListener("input", saveSettingsToBg);
  searchDelayMaxInput.addEventListener("input", saveSettingsToBg);
  tabCloseDelayMinInput.addEventListener("input", saveSettingsToBg);
  tabCloseDelayMaxInput.addEventListener("input", saveSettingsToBg);
  if (clickResultRateInput) {
    clickResultRateInput.addEventListener("input", saveSettingsToBg);
  }

  chrome.runtime.onMessage.addListener(msg => {
    if (msg.type === "STATUS_UPDATE" && msg.data) {
      renderState(msg.data);
    } else if (msg.type === "ERROR") {
      showToast("❌ " + msg.message, "error");
      refreshStatus();
    }
  });

  refreshStatus();
  syncRewardsOverview(true, true);

  const appVersionEl = document.getElementById("appVersion");
  if (appVersionEl) {
    appVersionEl.textContent = "v" + chrome.runtime.getManifest().version;
  }

  setInterval(() => {
    refreshStatus();
  }, 2000);
});
