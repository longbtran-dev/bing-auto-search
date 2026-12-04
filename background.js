self.addEventListener("unhandledrejection", item => {
  if (item.reason && item.reason.message === "ABORT_SIGNAL") {
    item.preventDefault();
  }
});
importScripts("crypto-js.min.js");
importScripts("keywords.js");
let keepAliveInterval = null;
function startKeepAlive() {
  if (keepAliveInterval) {
    return;
  }
  keepAliveInterval = setInterval(() => {
    chrome.runtime.getPlatformInfo(() => {});
  }, 25000);
  console.log("[BingAutoSearch] KeepAlive started");
}
function stopKeepAlive() {
  if (keepAliveInterval) {
    clearInterval(keepAliveInterval);
    keepAliveInterval = null;
    console.log("[BingAutoSearch] KeepAlive stopped");
  }
}
const MOBILE_PROFILES = [{
  name: "iPhone 12 Pro Max",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_3_1 like Mac OS X) AppleWebKit/604.1 (KHTML, like Gecko) Version/17.3 Mobile/15E148 Safari/604.1",
  platform: "iPhone",
  width: 428,
  height: 926,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 8 Plus",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 16_1_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.1 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 414,
  height: 736,
  r: 3,
  tap: 5,
  hc: 4
}, {
  name: "iPhone SE (3rd Gen)",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_6_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 375,
  height: 667,
  r: 2,
  tap: 5,
  hc: 6
}, {
  name: "iPhone XS Max",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_2_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 414,
  height: 896,
  r: 3,
  tap: 5,
  hc: 4
}, {
  name: "iPhone 14 Pro",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4_1 like Mac OS X) AppleWebKit/604.1 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  platform: "iPhone",
  width: 393,
  height: 852,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 14",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 16_5_1 like Mac OS X) AppleWebKit/604.1 (KHTML, like Gecko) Version/16.5 Mobile/15E148 Safari/604.1",
  platform: "iPhone",
  width: 390,
  height: 844,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 13 mini",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5_1 like Mac OS X) AppleWebKit/604.1 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  platform: "iPhone",
  width: 375,
  height: 812,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 13 Pro Max",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 428,
  height: 926,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 15 Pro",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 393,
  height: 852,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 7",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 15_4_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 375,
  height: 667,
  r: 2,
  tap: 5,
  hc: 4
}, {
  name: "iPhone 7",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 15_8_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.8 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 375,
  height: 667,
  r: 2,
  tap: 5,
  hc: 4
}, {
  name: "iPhone 16",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 393,
  height: 852,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 8 Plus",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 15_7_9 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.7 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 414,
  height: 736,
  r: 3,
  tap: 5,
  hc: 4
}, {
  name: "iPhone 14 Pro Max",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 428,
  height: 926,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 16 Pro Max",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 430,
  height: 932,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 15 Plus",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 430,
  height: 932,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 13",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_6_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.6 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 390,
  height: 844,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 12",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.3 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 390,
  height: 844,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 11",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 16_6_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 414,
  height: 896,
  r: 2,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 15 Pro Max",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 430,
  height: 932,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 6s",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 15_8_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.8 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 375,
  height: 667,
  r: 2,
  tap: 5,
  hc: 4
}, {
  name: "iPhone X",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 16_7_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.7 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 375,
  height: 812,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone XR",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_1_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 414,
  height: 896,
  r: 2,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 11 Pro",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.7 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 375,
  height: 812,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 12 mini",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_6_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.6 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 360,
  height: 780,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 12 Pro",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 390,
  height: 844,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 13 Pro",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 390,
  height: 844,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 15",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 393,
  height: 852,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 16 Pro",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 402,
  height: 874,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 14 Plus",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 428,
  height: 926,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 16 Plus",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 430,
  height: 932,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 11 Pro Max",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 16_7_10 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.7 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 414,
  height: 896,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone XS",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_6_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.6 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 375,
  height: 812,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone SE (2nd Gen)",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 16_6_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 375,
  height: 667,
  r: 2,
  tap: 5,
  hc: 6
}, {
  name: "iPhone SE (2nd Gen)",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_7_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.7 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 375,
  height: 667,
  r: 2,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 13 Pro Max",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 428,
  height: 926,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 14 Pro Max",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 430,
  height: 932,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 15 Pro",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 393,
  height: 852,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 16",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 393,
  height: 852,
  r: 3,
  tap: 5,
  hc: 6
}, {
  name: "iPhone 11",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/605.1.15",
  platform: "iPhone",
  width: 414,
  height: 896,
  r: 2,
  tap: 5,
  hc: 6
}];
const MOBILE_UA_RULE_ID = 1;
const CHECKIN_UA_RULE_ID = 2;
let searchState = {
  isRunning: false,
  standaloneTask: null,
  isSearchOnlyRun: false,
  activeSearchMode: null,
  lastStatusText: "",
  abortSignal: false,
  currentSearch: 0,
  totalSearches: 0,
  usedKeywords: [],
  tabId: null,
  dailySetMainTab: null,
  dailySetSpawnedTabs: [],
  currentPhase: "desktop",
  startTime: null,
  completedTotal: 0,
  spoofedUserAgent: "edg",
  taskStatusesDate: "",
  taskStatuses: {
    checkin: { state: "idle", text: "Sẵn sàng" },
    readtoearn: { state: "idle", text: "Sẵn sàng" },
    dailyset: { state: "idle", text: "Sẵn sàng" },
    quest: { state: "idle", text: "Sẵn sàng" },
    visualsearch: { state: "idle", text: "Sẵn sàng" },
    claim: { state: "idle", text: "Sẵn sàng" },
    searchpc: { state: "idle", text: "Sẵn sàng" },
    searchmobile: { state: "idle", text: "Sẵn sàng" }
  },
  settings: {
    searchCount: 30,
    mobileSearchCount: 20,
    searchDelayMin: 1000,
    searchDelayMax: 2000,
    tabCloseDelayMin: 11000,
    tabCloseDelayMax: 14000,
    searchMode: "both",
    searchStyle: "typing",
    tabActive: true,
    keywordLang: "vi",
    viRatio: 7,
    enRatio: 3,
    clickResult: true,
    clickResultRate: 30,
    farmMode: false,
    autoDailySet: true,
    autoQuest: true,
    autoVisualSearch: true,
    visualSearchMode: "url",
    visualSearchUrl: "",
    visualSearchFileData: "",
    visualSearchFileName: "",
    enableCheckIn: true,
    enableReadToEarn: true,
    smartMode: false,
    smartModeThresholdDays: 3
  }
};

function getLocalTodayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + day;
}

function createDefaultTaskStatuses() {
  return {
    checkin: { state: "idle", text: "Sẵn sàng" },
    readtoearn: { state: "idle", text: "Sẵn sàng" },
    dailyset: { state: "idle", text: "Sẵn sàng" },
    quest: { state: "idle", text: "Sẵn sàng" },
    visualsearch: { state: "idle", text: "Sẵn sàng" },
    claim: { state: "idle", text: "Sẵn sàng" },
    searchpc: { state: "idle", text: "Sẵn sàng" },
    searchmobile: { state: "idle", text: "Sẵn sàng" }
  };
}

function ensureTodayTaskStatuses() {
  const todayStr = getLocalTodayStr();
  if (searchState.taskStatusesDate !== todayStr) {
    searchState.taskStatuses = createDefaultTaskStatuses();
    searchState.taskStatusesDate = todayStr;
  }
}

function setTaskStatus(key, state, text, shouldBroadcast = true) {
  ensureTodayTaskStatuses();
  if (!searchState.taskStatuses[key]) {
    searchState.taskStatuses[key] = { state: "idle", text: "Sẵn sàng" };
  }
  searchState.taskStatuses[key] = {
    state,
    text,
    updatedAt: Date.now()
  };
  chrome.storage.local.set({
    taskStatuses: searchState.taskStatuses,
    taskStatusesDate: searchState.taskStatusesDate
  }).catch(() => {});
  if (shouldBroadcast) {
    broadcastStatus();
  }
}

async function loadSettings() {
  const storageData = await chrome.storage.local.get([
    "settings",
    "usedKeywords",
    "taskStatuses",
    "taskStatusesDate",
    "farmDefaultMigratedV2",
    "smartDefaultMigratedV1",
    "dailyDefaultMigratedV1",
    "visualDefaultMigratedV1"
  ]);
  const todayStr = getLocalTodayStr();
  if (storageData.taskStatusesDate === todayStr && storageData.taskStatuses) {
    const mergedStatuses = {
      ...createDefaultTaskStatuses(),
      ...storageData.taskStatuses
    };
    if (!searchState.isRunning && !searchState.standaloneTask) {
      for (const k of Object.keys(mergedStatuses)) {
        if (mergedStatuses[k]?.state === "running") {
          mergedStatuses[k] = { state: "idle", text: "Sẵn sàng" };
        }
      }
    }
    searchState.taskStatuses = mergedStatuses;
    searchState.taskStatusesDate = todayStr;
  } else {
    searchState.taskStatuses = createDefaultTaskStatuses();
    searchState.taskStatusesDate = todayStr;
  }
  if (storageData.settings) {
    searchState.settings = {
      ...searchState.settings,
      ...storageData.settings
    };
    if (storageData.settings.mobileMode !== undefined && !storageData.settings.searchMode) {
      searchState.settings.searchMode = storageData.settings.mobileMode ? "mobile" : "desktop";
      delete searchState.settings.mobileMode;
    }
    if (storageData.settings.searchDelay && !storageData.settings.searchDelayMin) {
      searchState.settings.searchDelayMin = storageData.settings.searchDelay;
      searchState.settings.searchDelayMax = storageData.settings.searchDelay + 5000;
      delete searchState.settings.searchDelay;
    }
    if (storageData.settings.tabCloseDelay && !storageData.settings.tabCloseDelayMin) {
      searchState.settings.tabCloseDelayMin = storageData.settings.tabCloseDelay;
      searchState.settings.tabCloseDelayMax = storageData.settings.tabCloseDelay + 3000;
      delete searchState.settings.tabCloseDelay;
    }
  } else {
    console.log("[BingAutoSearch] 🔍 Storage trống — đang tìm cookie backup bas_settings...");
    try {
      const optionsObj = {
        url: "https://www.bing.com",
        name: "bas_settings"
      };
      const cookie = await chrome.cookies.get(optionsObj);
      if (cookie && cookie.value) {
        const tempVal = JSON.parse(decodeURIComponent(cookie.value));
        searchState.settings = {
          ...searchState.settings,
          ...tempVal
        };
        const optionsObj2 = {
          settings: searchState.settings
        };
        await chrome.storage.local.set(optionsObj2);
        console.log("[BingAutoSearch] ♻️ Đã khôi phục settings từ cookie backup!", Object.keys(tempVal));
      } else {
        console.log("[BingAutoSearch] ⚠️ Không tìm thấy cookie bas_settings — dùng defaults, tạo cookie mới...");
        await saveSettings();
      }
    } catch (err) {
      console.warn("[BingAutoSearch] Không khôi phục được settings từ cookie:", err.message);
    }
  }
  if (!storageData.farmDefaultMigratedV2) {
    searchState.settings.farmMode = false;
    await chrome.storage.local.set({
      farmDefaultMigratedV2: true
    });
    await saveSettings();
  }
  if (!storageData.smartDefaultMigratedV1) {
    searchState.settings.smartMode = false;
    await chrome.storage.local.set({
      smartDefaultMigratedV1: true
    });
    await saveSettings();
  }
  if (!storageData.dailyDefaultMigratedV1) {
    searchState.settings.autoDailySet = true;
    await chrome.storage.local.set({
      dailyDefaultMigratedV1: true
    });
    await saveSettings();
  }
  if (!storageData.visualDefaultMigratedV1) {
    if (searchState.settings.autoVisualSearch === undefined) {
      searchState.settings.autoVisualSearch = true;
    }
    await chrome.storage.local.set({
      visualDefaultMigratedV1: true
    });
    await saveSettings();
  }
  if (storageData.usedKeywords) {
    searchState.usedKeywords = storageData.usedKeywords;
  }
}
async function saveSettings() {
  const optionsObj = {
    settings: searchState.settings,
    usedKeywords: searchState.usedKeywords
  };
  await chrome.storage.local.set(optionsObj);
  try {
    const optionsObj2 = {
      farmMode: searchState.settings.farmMode,
      searchCount: searchState.settings.searchCount,
      mobileSearchCount: searchState.settings.mobileSearchCount,
      searchMode: searchState.settings.searchMode,
      tabActive: searchState.settings.tabActive,
      autoDailySet: searchState.settings.autoDailySet,
      autoQuest: searchState.settings.autoQuest,
      autoVisualSearch: searchState.settings.autoVisualSearch,
      visualSearchMode: searchState.settings.visualSearchMode,
      visualSearchUrl: searchState.settings.visualSearchUrl,
      keywordLang: searchState.settings.keywordLang,
      searchDelayMin: searchState.settings.searchDelayMin,
      searchDelayMax: searchState.settings.searchDelayMax,
      tabCloseDelayMin: searchState.settings.tabCloseDelayMin,
      tabCloseDelayMax: searchState.settings.tabCloseDelayMax,
      clickResult: searchState.settings.clickResult,
      clickResultRate: searchState.settings.clickResultRate,
      searchStyle: searchState.settings.searchStyle,
      viRatio: searchState.settings.viRatio,
      enRatio: searchState.settings.enRatio,
      enableCheckIn: searchState.settings.enableCheckIn,
      enableReadToEarn: searchState.settings.enableReadToEarn,
      smartMode: searchState.settings.smartMode,
      smartModeThresholdDays: searchState.settings.smartModeThresholdDays
    };
    await chrome.cookies.set({
      url: "https://www.bing.com",
      name: "bas_settings",
      value: encodeURIComponent(JSON.stringify(optionsObj2)),
      expirationDate: Math.floor(Date.now() / 1000) + 31536000,
      path: "/"
    });
  } catch (err) {}
}
let mobileOverrideListener = null;
async function enableMobileUA() {
  if (searchState.settings.mobileProfileIndex === undefined) {
    searchState.settings.mobileProfileIndex = Math.floor(Math.random() * MOBILE_PROFILES.length);
    saveSettings();
  }
  const tempVal = searchState.settings.mobileProfileIndex;
  const mobileProfile = MOBILE_PROFILES[tempVal] || MOBILE_PROFILES[0];
  console.log("[BingAutoSearch] Enabling rotating mobile UA: " + mobileProfile.name + " (Zero-Footprint Bridge sync)");
  try {
    const optionsObj = {
      header: "User-Agent",
      operation: "set",
      value: mobileProfile.ua
    };
    const optionsObj2 = {
      header: "Sec-CH-UA-Mobile",
      operation: "set",
      value: "?1"
    };
    const optionsObj3 = {
      header: "Sec-CH-UA-Platform",
      operation: "set",
      value: "\"iOS\""
    };
    const optionsObj4 = {
      header: "Sec-CH-UA",
      operation: "remove"
    };
    const optionsObj5 = {
      header: "Sec-CH-UA-Platform-Version",
      operation: "remove"
    };
    const optionsObj6 = {
      header: "Sec-CH-UA-Full-Version-List",
      operation: "remove"
    };
    const optionsObj7 = {
      type: "modifyHeaders",
      requestHeaders: [optionsObj, optionsObj2, optionsObj3, optionsObj4, optionsObj5, optionsObj6]
    };
    const optionsObj8 = {
      requestDomains: ["bing.com", "live.com", "microsoftonline.com", "microsoft.com"],
      resourceTypes: ["main_frame", "sub_frame", "xmlhttprequest", "script", "stylesheet", "image", "other"]
    };
    const optionsObj9 = {
      removeRuleIds: [MOBILE_UA_RULE_ID],
      addRules: [{
        id: MOBILE_UA_RULE_ID,
        priority: 1,
        action: optionsObj7,
        condition: optionsObj8
      }]
    };
    await chrome.declarativeNetRequest.updateDynamicRules(optionsObj9);
    console.log("[BingAutoSearch] Mobile UA headers enabled");
  } catch (err) {
    console.error("[BingAutoSearch] Failed to enable mobile UA headers:", err);
  }
  try {
    const optionsObj = {
      ids: ["mobile-fingerprint-spoof"]
    };
    await chrome.scripting.unregisterContentScripts(optionsObj);
  } catch (err) {}
  try {
    const optionsObj = {
      id: "mobile-fingerprint-spoof",
      matches: ["*://*.bing.com/*", "*://*.live.com/*", "*://*.microsoftonline.com/*", "*://*.microsoft.com/*"],
      js: ["mobileSpoof.js"],
      runAt: "document_start",
      world: "MAIN"
    };
    await chrome.scripting.registerContentScripts([optionsObj]);
    console.log("[BingAutoSearch] Đã đăng ký mobileSpoof.js chạy cục bộ ở document_start (Sync Stealth)");
  } catch (err) {
    console.error("[BingAutoSearch] Lỗi đăng ký mobileSpoof:", err);
  }
}
async function disableMobileUA() {
  try {
    const optionsObj = {
      removeRuleIds: [MOBILE_UA_RULE_ID]
    };
    await chrome.declarativeNetRequest.updateDynamicRules(optionsObj);
    console.log("[BingAutoSearch] Mobile UA disabled");
  } catch (err) {
    console.error("[BingAutoSearch] Failed to disable mobile UA:", err);
  }
  try {
    await chrome.scripting.unregisterContentScripts({
      ids: ["mobile-fingerprint-spoof"]
    });
    console.log("[BingAutoSearch] Mobile override script unregistered");
  } catch (err) {}
}
async function clearBingSession() {
  try {
    let tempVal = null;
    try {
      const optionsObj = {
        url: "https://www.bing.com",
        name: "bas_settings"
      };
      tempVal = await chrome.cookies.get(optionsObj);
    } catch (err) {}
    const optionsObj = {
      origins: ["https://www.bing.com"]
    };
    await chrome.browsingData.remove(optionsObj, {
      cookies: true
    });
    console.log("[BingAutoSearch] Cleared Bing cookies only (LocalStorage kept to bypass popups).");
    if (tempVal && tempVal.value) {
      try {
        await new Promise(item => setTimeout(item, 200));
        await chrome.cookies.set({
          url: "https://www.bing.com",
          name: "bas_settings",
          value: tempVal.value,
          expirationDate: Math.floor(Date.now() / 1000) + 31536000,
          path: "/"
        });
        console.log("[BingAutoSearch] ♻️ Cookie backup bas_settings đã khôi phục sau clearSession.");
      } catch (err) {
        console.warn("[BingAutoSearch] ⚠️ Restore cookie backup thất bại:", err.message);
      }
    }
  } catch (err) {
    console.error("[BingAutoSearch] Failed to clear Bing full session:", err);
  }
}
async function sendTabMessage(tabId, message, timeoutMs2 = 30000) {
  return new Promise(item => {
    const timerId = setTimeout(() => {
      console.warn("[sendTabMessage] Timeout (" + timeoutMs2 + "ms) for action: " + message.action);
      item(null);
    }, timeoutMs2);
    chrome.tabs.sendMessage(tabId, message, async item2 => {
      if (chrome.runtime.lastError) {
        const errMsg = chrome.runtime.lastError.message || "";
        if (errMsg.includes("Receiving end does not exist") || errMsg.includes("Could not establish connection")) {
          try {
            await chrome.scripting.executeScript({
              target: {
                tabId: tabId
              },
              files: ["bing_content.js"]
            });
            await new Promise(r => setTimeout(r, 250));
            chrome.tabs.sendMessage(tabId, message, retryRes => {
              clearTimeout(timerId);
              if (chrome.runtime.lastError) {
                item(null);
              } else {
                item(retryRes);
              }
            });
            return;
          } catch (injectErr) {}
        }
        clearTimeout(timerId);
        console.warn("[sendTabMessage] Error for " + message.action + ":", errMsg);
        item(null);
      } else {
        clearTimeout(timerId);
        item(item2);
      }
    });
  });
}
async function checkBingLogin() {
  if (!searchState.isRunning) {
    return false;
  }
  const tempVal = searchState.currentPhase === "mobile";
  const tempVal2 = tempVal ? "https://www.bing.com/fd/auth/signin?action=interactive&provider=windows_live_id&return_url=https%3A%2F%2Fwww.bing.com%2F&device=mobile" : "https://www.bing.com/fd/auth/signin?action=interactive&provider=windows_live_id&return_url=https%3A%2F%2Fwww.bing.com%2F";
  const numVal = 2;
  for (let i = 1; i <= numVal; i++) {
    if (!searchState.isRunning) {
      return false;
    }
    console.log("[BingAutoSearch] 🔐 Login attempt #" + i + "/" + numVal + "...");
    let val;
    try {
      const tabCreateOpts = {
        url: tempVal2,
        active: true
      };
      val = await chrome.tabs.create(tabCreateOpts);
    } catch (err) {
      console.warn("[BingAutoSearch] Không mở được tab login:", err.message);
      continue;
    }
    try {
      await waitForTabLoad(val.id);
    } catch (err) {
      console.warn("[BingAutoSearch] Login tab load timeout/lag — vẫn thử CHECK_LOGIN_STATUS.");
    }
    console.log("[BingAutoSearch] Đang luồn qua các cửa ải Đăng nhập (Passkeys, Duy trì phiên)...");
    let flag = false;
    for (let i2 = 0; i2 < 15; i2++) {
      if (!searchState.isRunning) {
        break;
      }
      try {
        const tabInfo = await chrome.tabs.get(val.id);
        const tempVal3 = (tabInfo.url || "").toLowerCase();
        if (tempVal3.includes("/abuse") || tempVal3.includes("abuse")) {
          console.error("[BingAutoSearch] 🔐 Login redirect sang trang Abuse! Acc bị khóa.");
          try {
            await chrome.tabs.remove(val.id);
          } catch (err) {}
          return "ABUSE_LOCKED";
        }
        if (tempVal3.includes("rewards.bing.com/welcome")) {
          console.error("[BingAutoSearch] 🔒 Login redirect sang Welcome! Acc chưa đăng nhập Rewards.");
          try {
            await chrome.tabs.remove(val.id);
          } catch (err) {}
          return "NOT_LOGGED_IN";
        }
      } catch (err) {}
      try {
        const tabRes = await sendTabMessage(val.id, {
          action: "CHECK_LOGIN_STATUS"
        }, 5000);
        if (tabRes && tabRes.result === true) {
          console.log("[BingAutoSearch] ✅ Đăng nhập thành công via Live SSO (attempt #" + i + ").");
          flag = true;
          break;
        }
      } catch (err) {}
      await delay(2000);
    }
    try {
      await chrome.tabs.remove(val.id);
    } catch (err) {}
    await delay(1000);
    if (!searchState.isRunning) {
      return false;
    }
    if (flag) {
      return true;
    }
    if (i < numVal) {
      console.warn("[BingAutoSearch] ⚠️ Attempt #" + i + " chưa xác nhận SSO — thử lại lần nữa...");
      await delay(3000);
    }
  }
  console.warn("[BingAutoSearch] ⚠️ Không xác nhận được SSO sau 2 lần — vẫn tiếp tục search.");
  return true;
}
function getRandomKeyword() {
  let tempVal = searchState.settings.keywordLang || "both";
  if (tempVal === "custom") {
    const tempVal2 = searchState.settings.viRatio || 7;
    const tempVal3 = searchState.settings.enRatio || 3;
    const tempVal4 = tempVal2 + tempVal3;
    tempVal = Math.random() < tempVal2 / tempVal4 ? "vi" : "en";
  }
  const keyword = generateUniqueKeyword(searchState.usedKeywords, tempVal);
  console.log("[BingAutoSearch] Lang=" + searchState.settings.keywordLang + " → filter=" + tempVal + " → \"" + keyword + "\"");
  searchState.usedKeywords.push(keyword);
  const tempVal2 = searchState.settings.keywordLang === "custom" ? "both" : tempVal;
  const tempVal3 = getTotalKeywordCount(tempVal2);
  const calcVal = Math.min(2000, Math.floor(tempVal3 * 0.8));
  if (searchState.usedKeywords.length > calcVal) {
    const calcVal2 = Math.min(1500, Math.floor(tempVal3 * 0.6));
    searchState.usedKeywords = searchState.usedKeywords.slice(-calcVal2);
    console.log("[BingAutoSearch] Storage Limit Triggered: Keywords array trimmed (kept=" + searchState.usedKeywords.length + " recent items)");
  }
  saveSettings();
  return keyword;
}
function getRandomDelay(minMs, maxMs) {
  return Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
}
async function performSearch() {
  if (!searchState.isRunning) {
    broadcastStatus();
    return;
  }
  const effectiveSearchMode = searchState.activeSearchMode || searchState.settings.searchMode;
  if (searchState.currentSearch >= searchState.totalSearches) {
    if (effectiveSearchMode === "both" && searchState.currentPhase === "desktop") {
      setTaskStatus("searchpc", "done", "✅ Xong PC", false);
      searchState.currentPhase = "mobile";
      searchState.currentSearch = 0;
      searchState.totalSearches = searchState.settings.mobileSearchCount || 20;
      if (searchState.settings.smartMode) {
        const tempVal = _cachedAccountAge;
        const tempVal2 = searchState.settings.smartModeThresholdDays || 3;
        if (tempVal !== null && tempVal < tempVal2) {
          const randVal = 0.9 + Math.random() * 0.05;
          const tempVal3 = searchState.totalSearches;
          searchState.totalSearches = Math.max(5, Math.round(tempVal3 * randVal));
          console.log("[SmartMode] 🎲 Mobile: Acc " + tempVal.toFixed(1) + "d — search " + searchState.totalSearches + "/" + tempVal3 + " (" + (randVal * 100).toFixed(0) + "%)");
        }
      }
      searchState.pendingKeyword = null;
      console.log("[BingAutoSearch] Clearing Bing session before mobile phase...");
      await clearBingSession();
      await enableMobileUA();
      console.log("[BingAutoSearch] Waiting 5s for UA rules to settle...");
      await delay(5000);
      console.log("[BingAutoSearch] Switching to Mobile phase...");
      broadcastStatus();
      const loginStatus = await checkBingLogin();
      if (loginStatus === "ABUSE_LOCKED" || loginStatus === "NOT_LOGGED_IN") {
        broadcastError(loginStatus === "ABUSE_LOCKED" ? "⚠️ Tài khoản bị khóa Abuse!" : "⚠️ Chưa đăng nhập!");
        stopSearch(false, true);
        return;
      }
      if (!loginStatus) {
        return;
      }
      console.log("[BingAutoSearch] Warm-up: Priming mobile session via login tab...");
      try {
        const strVal = "https://www.bing.com/fd/auth/signin?action=interactive&provider=windows_live_id&return_url=https%3A%2F%2Fwww.bing.com%2F&device=mobile";
        const tabCreateOpts = {
          url: strVal,
          active: false
        };
        const createdTab = await chrome.tabs.create(tabCreateOpts);
        await waitForTabLoad(createdTab.id);
        await delay(5000);
        try {
          await chrome.tabs.remove(createdTab.id);
        } catch (err) {}
      } catch (err) {
        console.warn("[BingAutoSearch] Warm-up failed (non-critical):", err.message);
      }
      setTimeout(() => performSearch(), 1000);
      return;
    }
    stopSearch(true);
    return;
  }
  const keyword = searchState.pendingKeyword || getRandomKeyword();
  searchState.pendingKeyword = keyword;
  searchState.currentSearch++;
  const activeSearchKey = searchState.currentPhase === "mobile" ? "searchmobile" : "searchpc";
  searchState.lastStatusText = (searchState.currentPhase === "mobile" ? "📱 Search Mobile " : "💻 Search PC ") + searchState.currentSearch + "/" + searchState.totalSearches;
  setTaskStatus(activeSearchKey, "running", "⏳ " + searchState.currentSearch + "/" + searchState.totalSearches + " lượt", false);
  broadcastStatus();
  const tempVal = searchState.settings.searchStyle || "typing";
  const tempVal2 = searchState.settings.tabActive === false;
  try {
    if (searchState.currentSearch === 1 && searchState.currentPhase === "desktop") {
      console.log("[BingAutoSearch] 🔍 First search via default engine: \"" + keyword + "\"");
      await performDefaultEngineSearch(keyword);
    } else if (tempVal === "direct") {
      console.log("[BingAutoSearch] ⚡ Direct search #" + searchState.currentSearch + ": \"" + keyword + "\"" + (tempVal2 ? " (background)" : ""));
      await performDirectSearch(keyword);
    } else {
      console.log("[BingAutoSearch] ⌨️ Typing search #" + searchState.currentSearch + ": \"" + keyword + "\"");
      await performHumanSearch(keyword);
    }
    searchState.completedTotal++;
    searchState._retryCount = 0;
    searchState.pendingKeyword = null;
  } catch (err) {
    console.error("[BingAutoSearch] Search error:", err);
    if (searchState.tabId) {
      try {
        await chrome.tabs.remove(searchState.tabId);
      } catch (err2) {}
      searchState.tabId = null;
    }
    if (!searchState._retryCount) {
      searchState._retryCount = 0;
    }
    searchState._retryCount++;
    searchState.currentSearch--;
    const list = [15000, 30000, 60000, 90000, 120000];
    if (searchState._retryCount <= list.length) {
      const tempVal3 = list[searchState._retryCount - 1];
      console.warn("[BingAutoSearch] 🔄 Search bù lượt " + (searchState.currentSearch + 1) + " (retry " + searchState._retryCount + "/" + list.length + ") — chờ " + tempVal3 / 1000 + "s...");
      await delay(tempVal3);
    } else {
      console.warn("[BingAutoSearch] 🌐 Mạng đứt kéo dài — chờ mạng hồi (ping mỗi 30s)...");
      let flag = false;
      while (!flag && searchState.isRunning) {
        await delay(30000);
        try {
          const response = await fetch("https://www.bing.com/favicon.ico", {
            method: "HEAD",
            cache: "no-store",
            signal: AbortSignal.timeout(10000)
          });
          if (response.ok) {
            flag = true;
            console.log("[BingAutoSearch] ✅ Mạng đã hồi! Tiếp tục search...");
            searchState._retryCount = 0;
          }
        } catch (err2) {
          console.warn("[BingAutoSearch] 🌐 Mạng vẫn đứt, chờ thêm 30s...");
        }
      }
    }
    scheduleNextSearch();
  }
}
async function performDefaultEngineSearch(keyword) {
  let tempVal = null;
  if (searchState.settings.tabActive === false) {
    try {
      let [elem1] = await chrome.tabs.query({
        active: true,
        lastFocusedWindow: true
      });
      if (!elem1) {
        const tabs = await chrome.tabs.query({
          active: true
        });
        elem1 = tabs[0];
      }
      if (elem1) {
        tempVal = elem1.id;
      }
    } catch (err) {}
  }
  const optionsObj = {
    text: keyword,
    disposition: "NEW_TAB"
  };
  await chrome.search.query(optionsObj);
  if (tempVal) {
    try {
      await chrome.tabs.update(tempVal, {
        active: true
      });
    } catch (err) {}
  }
  let tempVal2 = null;
  for (let i = 0; i < 3; i++) {
    await delay(1000);
    if (tempVal) {
      const tabs = await chrome.tabs.query({});
      tempVal2 = tabs.find(item => item.id !== tempVal && item.url && item.url.includes("bing.com"));
    } else {
      let tabs = await chrome.tabs.query({
        active: true,
        lastFocusedWindow: true
      });
      if (!tabs.length) {
        tabs = await chrome.tabs.query({
          active: true
        });
      }
      tempVal2 = tabs[0];
    }
    if (tempVal2) {
      break;
    }
    console.log("[BingAutoSearch] Search tab not found, retrying... (" + (i + 1) + "/3)");
  }
  if (tempVal2) {
    searchState.tabId = tempVal2.id;
  } else {
    console.warn("[BingAutoSearch] Could not find search tab after 3 attempts");
  }
  if (searchState.tabId) {
    await waitForTabLoad(searchState.tabId);
  }
  if (!searchState.isRunning) {
    if (searchState.tabId) {
      try {
        await chrome.tabs.remove(searchState.tabId);
      } catch (err) {}
    }
    return;
  }
  let delayMs = getRandomDelay(searchState.settings.tabCloseDelayMin, searchState.settings.tabCloseDelayMax);
  if (searchState.currentPhase === "mobile" && searchState.currentSearch === 1) {
    console.log("[BingAutoSearch] Máy Trinh Cày Tab Mở Màn -> Cố tình Câu Giờ thêm 8s cho Microsoft nạp Cookie Telemetry...");
    delayMs += 8000;
  }
  console.log("[BingAutoSearch] Default engine results loaded. Close in " + (delayMs / 1000).toFixed(1) + "s");
  if (searchState.tabId && (await isTabAlive(searchState.tabId))) {
    try {
      const tabRes = await sendTabMessage(searchState.tabId, {
        action: "GET_USER_AGENT"
      }, 5000);
      if (tabRes && tabRes.result) {
        searchState.spoofedUserAgent = tabRes.result;
        const optionsObj2 = {
          savedSpoofedUA: searchState.spoofedUserAgent
        };
        chrome.storage.local.set(optionsObj2);
      }
      await sendTabMessage(searchState.tabId, {
        action: "SCROLL_PAGE"
      }, 5000);
    } catch (err) {
      console.error("[BingAutoSearch] Scroll injection error/timeout (ignoring):", err);
    }
  }
  await delay(delayMs);
  closeTabAndContinue();
}
async function performDirectSearch(keyword) {
  const searchUrl = buildBingSearchUrl(keyword);
  const tempVal = searchState.settings.tabActive !== false;
  const tabCreateOpts = {
    url: searchUrl,
    active: tempVal
  };
  const createdTab = await chrome.tabs.create(tabCreateOpts);
  searchState.tabId = createdTab.id;
  console.log("[BingAutoSearch] ⚡ Direct search: \"" + keyword + "\"");
  await waitForTabLoad(createdTab.id);
  if (!searchState.isRunning) {
    try {
      await chrome.tabs.remove(createdTab.id);
    } catch (err) {}
    return;
  }
  let delayMs = getRandomDelay(searchState.settings.tabCloseDelayMin, searchState.settings.tabCloseDelayMax);
  if (searchState.currentPhase === "mobile" && searchState.currentSearch === 1) {
    console.log("[BingAutoSearch] Máy Trinh Cày Tab Mở Màn -> Cố tình Câu Giờ thêm 8s cho Microsoft nạp Cookie Telemetry...");
    delayMs += 8000;
  }
  console.log("[BingAutoSearch] Results loaded. Close in " + (delayMs / 1000).toFixed(1) + "s");
  if (await isTabAlive(createdTab.id)) {
    try {
      const tabRes = await sendTabMessage(createdTab.id, {
        action: "GET_USER_AGENT"
      }, 5000);
      if (tabRes && tabRes.result) {
        searchState.spoofedUserAgent = tabRes.result;
        const optionsObj = {
          savedSpoofedUA: searchState.spoofedUserAgent
        };
        chrome.storage.local.set(optionsObj);
      }
      await sendTabMessage(createdTab.id, {
        action: "SCROLL_PAGE"
      }, 5000);
    } catch (err) {
      console.error("[BingAutoSearch] Scroll injection error/timeout (ignoring):", err);
    }
  }
  await delay(delayMs);
  closeTabAndContinue();
}
async function attachDebugger(tabId) {
  return new Promise(item => {
    const debugTarget = {
      tabId: tabId
    };
    chrome.debugger.attach(debugTarget, "1.3", () => {
      if (chrome.runtime.lastError) {
        console.warn("[CDP] Attach failed (might already be attached or closed):", chrome.runtime.lastError.message);
        item(false);
      } else {
        console.log("[CDP] Đã Cắm Ống Thở Debugger thành công!");
        item(true);
      }
    });
  });
}
async function detachDebugger(tabId) {
  return new Promise(item => {
    const debugTarget = {
      tabId: tabId
    };
    chrome.debugger.detach(debugTarget, () => {
      if (chrome.runtime.lastError) {
        console.warn("[CDP] Detach cảnh báo:", chrome.runtime.lastError.message);
      } else {
        console.log("[CDP] Rút Ống Thở Debugger an toàn!");
      }
      item(true);
    });
  });
}
async function sendCdpCommand(tabId, method, commandParams) {
  return new Promise(item => {
    const debugTarget = {
      tabId: tabId
    };
    chrome.debugger.sendCommand(debugTarget, method, commandParams, item2 => {
      if (chrome.runtime.lastError) {
        console.warn("[CDP Error] " + method + ":", chrome.runtime.lastError.message);
        item(null);
      } else {
        item(item2 || true);
      }
    });
  });
}
function getKeyCode(char) {
  if (char >= "a" && char <= "z") {
    return "Key" + char.toUpperCase();
  }
  if (char >= "A" && char <= "Z") {
    return "Key" + char.toUpperCase();
  }
  if (char >= "0" && char <= "9") {
    return "Digit" + char;
  }
  const optionsObj = {
    " ": "Space",
    ".": "Period",
    ",": "Comma",
    "/": "Slash",
    ";": "Semicolon",
    "'": "Quote",
    "[": "BracketLeft",
    "]": "BracketRight",
    "\\": "Backslash",
    "-": "Minus",
    "=": "Equal",
    "`": "Backquote",
    "?": "Slash",
    "!": "Digit1",
    "@": "Digit2",
    "#": "Digit3",
    $: "Digit4",
    "%": "Digit5",
    "^": "Digit6",
    "&": "Digit7",
    "*": "Digit8",
    "(": "Digit9",
    ")": "Digit0",
    _: "Minus",
    "+": "Equal"
  };
  return optionsObj[char] || "";
}
async function cdpType(tabId, text) {
  for (let item of text) {
    const tempVal = getKeyCode(item);
    await sendCdpCommand(tabId, "Input.dispatchKeyEvent", {
      type: "rawKeyDown",
      key: item,
      code: tempVal
    });
    await sendCdpCommand(tabId, "Input.dispatchKeyEvent", {
      type: "char",
      text: item
    });
    await sendCdpCommand(tabId, "Input.dispatchKeyEvent", {
      type: "keyUp",
      key: item,
      code: tempVal
    });
    let val;
    if (item === " ") {
      val = Math.floor(Math.random() * 60) + 80;
    } else if (item >= "A" && item <= "Z") {
      val = Math.floor(Math.random() * 80) + 100;
    } else {
      val = Math.floor(Math.random() * 50) + 35;
    }
    if (Math.random() < 0.05) {
      val += Math.floor(Math.random() * 150) + 100;
    }
    await delay(val);
  }
}
async function cdpClick(tabId, targetX, targetY) {
  await sendCdpCommand(tabId, "Input.dispatchMouseEvent", {
    type: "mouseMoved",
    x: targetX,
    y: targetY
  });
  await delay(30 + Math.floor(Math.random() * 30));
  await sendCdpCommand(tabId, "Input.dispatchMouseEvent", {
    type: "mousePressed",
    x: targetX,
    y: targetY,
    button: "left",
    buttons: 1,
    clickCount: 1
  });
  await delay(50 + Math.floor(Math.random() * 70));
  await sendCdpCommand(tabId, "Input.dispatchMouseEvent", {
    type: "mouseReleased",
    x: targetX,
    y: targetY,
    button: "left",
    buttons: 0,
    clickCount: 1
  });
}
async function cdpTouch(tabId, targetX, targetY) {
  await sendCdpCommand(tabId, "Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{
      x: Math.round(targetX),
      y: Math.round(targetY)
    }]
  });
  await delay(15 + Math.floor(Math.random() * 25));
  await sendCdpCommand(tabId, "Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: []
  });
}
async function cdpInteract(tabId, targetX, targetY) {
  if (searchState.currentPhase === "mobile") {
    await cdpTouch(tabId, targetX, targetY);
  } else {
    await cdpClick(tabId, targetX, targetY);
  }
}
async function cdpPressEnter(tabId) {
  await sendCdpCommand(tabId, "Input.dispatchKeyEvent", {
    type: "rawKeyDown",
    key: "Enter",
    code: "Enter",
    windowsVirtualKeyCode: 13,
    nativeVirtualKeyCode: 13
  });
  await sendCdpCommand(tabId, "Input.dispatchKeyEvent", {
    type: "char",
    key: "Enter",
    text: "\r",
    unmodifiedText: "\r",
    windowsVirtualKeyCode: 13,
    nativeVirtualKeyCode: 13
  });
  await delay(Math.floor(Math.random() * 20) + 10);
  await sendCdpCommand(tabId, "Input.dispatchKeyEvent", {
    type: "keyUp",
    key: "Enter",
    code: "Enter",
    windowsVirtualKeyCode: 13,
    nativeVirtualKeyCode: 13
  });
}
function buildBingSearchUrl(keyword) {
  const tempVal = Array.from(crypto.getRandomValues(new Uint8Array(16))).map(item => item.toString(16).padStart(2, "0")).join("").toUpperCase();
  const randVal = [8, 9, 10][Math.floor(Math.random() * 3)];
  const tempVal2 = randVal + "-" + keyword.length;
  const searchParams = new URLSearchParams();
  searchParams.set("q", keyword);
  searchParams.set("form", "QBLH");
  searchParams.set("sp", "-1");
  searchParams.set("ghc", "1");
  searchParams.set("lq", "0");
  searchParams.set("pq", keyword.toLowerCase());
  searchParams.set("sc", tempVal2);
  searchParams.set("qs", "n");
  searchParams.set("sk", "");
  searchParams.set("cvid", tempVal);
  let tempVal3 = "https://www.bing.com/search?" + searchParams.toString();
  if (searchState.currentPhase === "mobile" && searchState.settings.mobileProfileIndex !== undefined) {
    tempVal3 += "#_e=" + searchState.settings.mobileProfileIndex;
  }
  return tempVal3;
}
async function performHumanSearch(keyword) {
  const tempVal = searchState.settings.tabActive !== false;
  let strVal = "https://www.bing.com/";
  if (searchState.currentPhase === "mobile" && searchState.settings.mobileProfileIndex !== undefined) {
    strVal += "#_e=" + searchState.settings.mobileProfileIndex;
  }
  const tabCreateOpts = {
    url: strVal,
    active: tempVal
  };
  const createdTab = await chrome.tabs.create(tabCreateOpts);
  searchState.tabId = createdTab.id;
  console.log("[BingAutoSearch] Opened bing.com | keyword: \"" + keyword + "\"");
  await waitForTabLoad(createdTab.id);
  if (!searchState.isRunning) {
    try {
      await chrome.tabs.remove(createdTab.id);
    } catch (err) {}
    return;
  }
  await delay(getRandomDelay(200, 500));
  if (!searchState.isRunning) {
    try {
      await chrome.tabs.remove(createdTab.id);
    } catch (err) {}
    return;
  }
  if (!(await isTabAlive(createdTab.id))) {
    searchState.tabId = null;
    throw new Error("TAB_DIED_BEFORE_TYPING");
  }
  try {
    const tabRes = await sendTabMessage(createdTab.id, {
      action: "GET_USER_AGENT"
    }, 5000);
    if (tabRes && tabRes.result) {
      searchState.spoofedUserAgent = tabRes.result;
      const optionsObj = {
        savedSpoofedUA: searchState.spoofedUserAgent
      };
      chrome.storage.local.set(optionsObj);
    }
    const searchUrl = buildBingSearchUrl(keyword);
    const tempVal2 = await attachDebugger(createdTab.id);
    if (!tempVal2) {
      console.warn("[BingAutoSearch CDP] Không cắm được Ống thở. Bật chế độ Vệ tinh dự phòng!");
      await sendTabMessage(createdTab.id, {
        action: "SUBMIT_FAKE_FORM",
        url: searchUrl
      }, 10000);
    }
    if (tempVal2) {
      await delay(200);
    }
    let tempVal3 = null;
    if (tempVal2) {
      const tabRes2 = await sendTabMessage(createdTab.id, {
        action: "GET_SEARCH_COORDS"
      }, 10000);
      tempVal3 = tabRes2?.result || null;
    }
    if (!tempVal2 || !tempVal3 || tempVal3.isHidden) {
      if (tempVal2) {
        await detachDebugger(createdTab.id);
      }
      if (tempVal2 && (!tempVal3 || tempVal3.isHidden)) {
        console.log("[BingAutoSearch CDP] Cảm biến Vô Hình: Chuyển hướng Navigation cứng (Bỏ qua CDP)");
        await delay(Math.min(keyword.length * 120 + 800, 6500));
        await sendTabMessage(createdTab.id, {
          action: "SUBMIT_FAKE_FORM",
          url: searchUrl
        }, 10000);
      }
    } else {
      console.log("[BingAutoSearch CDP] Thực thi OS-Level Typing: \"" + keyword + "\"");
      const tempVal4 = searchState.currentPhase === "mobile";
      if (tempVal4) {
        await cdpTouch(createdTab.id, tempVal3.inputX, tempVal3.inputY);
      } else {
        const tempVal5 = tempVal3.w || 1024;
        const tempVal6 = tempVal3.h || 768;
        const randVal = Math.random() * tempVal5;
        const randVal2 = Math.random() * tempVal6;
        const optionsObj = {
          x: randVal,
          y: randVal2
        };
        const optionsObj2 = {
          x: tempVal3.inputX,
          y: tempVal3.inputY
        };
        const randVal3 = {
          x: randVal + (Math.random() * 100 - 50),
          y: randVal2 + (tempVal3.inputY - randVal2) * 0.3
        };
        const randVal4 = {
          x: tempVal3.inputX + (Math.random() * 100 - 50),
          y: randVal2 + (tempVal3.inputY - randVal2) * 0.7
        };
        const randVal5 = Math.floor(Math.random() * 5) + 8;
        for (let i = 1; i <= randVal5; i++) {
          const tempVal7 = i / randVal5;
          const tempVal8 = tempVal7 * (2 - tempVal7);
          const tempVal9 = (randVal3.x - optionsObj.x) * 3;
          const tempVal10 = (randVal4.x - randVal3.x) * 3 - tempVal9;
          const tempVal11 = optionsObj2.x - optionsObj.x - tempVal9 - tempVal10;
          const tempVal12 = (randVal3.y - optionsObj.y) * 3;
          const tempVal13 = (randVal4.y - randVal3.y) * 3 - tempVal12;
          const tempVal14 = optionsObj2.y - optionsObj.y - tempVal12 - tempVal13;
          const tempVal15 = tempVal11 * Math.pow(tempVal8, 3) + tempVal10 * Math.pow(tempVal8, 2) + tempVal9 * tempVal8 + optionsObj.x;
          const tempVal16 = tempVal14 * Math.pow(tempVal8, 3) + tempVal13 * Math.pow(tempVal8, 2) + tempVal12 * tempVal8 + optionsObj.y;
          await sendCdpCommand(createdTab.id, "Input.dispatchMouseEvent", {
            type: "mouseMoved",
            x: tempVal15,
            y: tempVal16
          });
          await delay(Math.floor(Math.random() * 10) + 15);
        }
        await cdpClick(createdTab.id, tempVal3.inputX, tempVal3.inputY);
      }
      const msgPayload = {
        action: "FOCUS_SEARCH_INPUT"
      };
      await sendTabMessage(createdTab.id, msgPayload, 5000);
      await delay(Math.floor(Math.random() * 400) + 400);
      await cdpType(createdTab.id, keyword);
      await delay(Math.floor(Math.random() * 500) + 400);
      if (tempVal4) {
        await cdpPressEnter(createdTab.id);
      } else if (tempVal3.hasBtn && Math.random() > 0.5) {
        const optionsObj = {
          x: tempVal3.inputX,
          y: tempVal3.inputY
        };
        const optionsObj2 = {
          x: tempVal3.btnX,
          y: tempVal3.btnY
        };
        const randVal = {
          x: tempVal3.inputX + (Math.random() * 40 - 20),
          y: tempVal3.inputY + (tempVal3.btnY - tempVal3.inputY) * 0.3
        };
        const randVal2 = {
          x: tempVal3.btnX + (Math.random() * 40 - 20),
          y: tempVal3.inputY + (tempVal3.btnY - tempVal3.inputY) * 0.7
        };
        const randVal3 = Math.floor(Math.random() * 3) + 6;
        for (let i = 1; i <= randVal3; i++) {
          const tempVal5 = i / randVal3;
          const tempVal6 = tempVal5 * (2 - tempVal5);
          const tempVal7 = (randVal.x - optionsObj.x) * 3;
          const tempVal8 = (randVal2.x - randVal.x) * 3 - tempVal7;
          const tempVal9 = optionsObj2.x - optionsObj.x - tempVal7 - tempVal8;
          const tempVal10 = (randVal.y - optionsObj.y) * 3;
          const tempVal11 = (randVal2.y - randVal.y) * 3 - tempVal10;
          const tempVal12 = optionsObj2.y - optionsObj.y - tempVal10 - tempVal11;
          const tempVal13 = tempVal9 * Math.pow(tempVal6, 3) + tempVal8 * Math.pow(tempVal6, 2) + tempVal7 * tempVal6 + optionsObj.x;
          const tempVal14 = tempVal12 * Math.pow(tempVal6, 3) + tempVal11 * Math.pow(tempVal6, 2) + tempVal10 * tempVal6 + optionsObj.y;
          await sendCdpCommand(createdTab.id, "Input.dispatchMouseEvent", {
            type: "mouseMoved",
            x: tempVal13,
            y: tempVal14
          });
          await delay(Math.floor(Math.random() * 10) + 20);
        }
        await delay(100);
        await cdpClick(createdTab.id, tempVal3.btnX, tempVal3.btnY);
      } else {
        await cdpPressEnter(createdTab.id);
      }
      await detachDebugger(createdTab.id);
      setTimeout(() => {
        chrome.tabs.get(createdTab.id, item => {
          if (item && item.status !== "loading" && item.url && !item.url.includes("/search?")) {
            console.log("[BingAutoSearch CDP] Lưới An Toàn: Lệnh Search Không chạy ngầm, Kích hoạt Form Ảo tàng hình vượt rào!");
            sendTabMessage(createdTab.id, {
              action: "SUBMIT_FAKE_FORM",
              url: searchUrl
            }, 10000).catch(() => {});
          }
        });
      }, 3000);
    }
  } catch (err) {
    if (err.message && err.message.includes("error page")) {
      console.warn("[BingAutoSearch CDP] Tab rớt mạng (Proxy yếu hoặc Lỗi kết nối). Đang tự động bỏ qua và chuyển tab khác...");
    } else {
      console.warn("[BingAutoSearch CDP] Lỗi thực thi lõi Nhúng Cứu hộ (Đã bắt và xử lý an toàn):", err.message);
    }
    try {
      await chrome.tabs.remove(createdTab.id);
    } catch (err2) {}
    searchState.tabId = null;
    throw new Error("CDP_NETWORK_ERROR: " + (err.message || "unknown"));
  }
  let flag = false;
  for (let i = 0; i < 90; i++) {
    if (!searchState.isRunning) {
      try {
        await chrome.tabs.remove(createdTab.id);
      } catch (err) {}
      return;
    }
    if (!(await isTabAlive(createdTab.id))) {
      searchState.tabId = null;
      throw new Error("TAB_DIED_DURING_LOAD");
    }
    try {
      const tabInfo = await chrome.tabs.get(createdTab.id);
      const tempVal2 = tabInfo.url || "";
      const tempVal3 = tempVal2.includes("/search?") && (tempVal2.includes("&q=") || tempVal2.includes("?q="));
      const tempVal4 = tabInfo.status === "complete";
      if (tempVal3 && tempVal4) {
        flag = true;
        console.log("[BingAutoSearch] Search results loaded (" + (i * 500 / 1000).toFixed(1) + "s)");
        break;
      }
    } catch (err) {
      break;
    }
    await delay(500);
  }
  if (!flag) {
    console.warn("[BingAutoSearch] Search results timeout — throw để search bù");
    try {
      await chrome.tabs.remove(createdTab.id);
    } catch (err) {}
    searchState.tabId = null;
    throw new Error("SEARCH_LOAD_TIMEOUT");
  }
  if (!searchState.isRunning) {
    try {
      await chrome.tabs.remove(createdTab.id);
    } catch (err) {}
    return;
  }
  const delayMs = getRandomDelay(searchState.settings.tabCloseDelayMin, searchState.settings.tabCloseDelayMax);
  console.log("[BingAutoSearch] Results loaded. Close in " + (delayMs / 1000).toFixed(1) + "s");
  const randVal = searchState.settings.clickResult && Math.random() * 100 < (searchState.settings.clickResultRate || 30);
  if (!randVal && (await isTabAlive(createdTab.id))) {
    try {
      sendTabMessage(createdTab.id, {
        action: "SCROLL_PAGE_ADVANCED"
      }, 5000).catch(item => {});
      console.log("[BingAutoSearch] Scrolling results...");
    } catch (err) {}
  }
  let flag2 = false;
  if (randVal && searchState.isRunning && (await isTabAlive(createdTab.id))) {
    try {
      console.log("[BingAutoSearch] 🖱️ Click kết quả tìm kiếm (CDP)...");
      await delay(getRandomDelay(1500, 3000));
      const tabRes = await sendTabMessage(createdTab.id, {
        action: "GET_RESULT_COORDS"
      }, 5000);
      if (tabRes && tabRes.result) {
        const tempVal2 = tabRes.result;
        console.log("[BingAutoSearch] 🔗 Target: \"" + tempVal2.title + "\" (" + tempVal2.x + ", " + tempVal2.y + ")");
        const tempVal3 = await attachDebugger(createdTab.id);
        if (tempVal3) {
          const tempVal4 = searchState.currentPhase === "mobile";
          if (tempVal4) {
            await cdpTouch(createdTab.id, tempVal2.x, tempVal2.y);
            await detachDebugger(createdTab.id);
            console.log("[BingAutoSearch] 🔗 Đã touch CDP (mobile): \"" + tempVal2.title + "\"");
            const calcVal = Math.max(delayMs - 4000, 3000);
            console.log("[BingAutoSearch] 📖 Đọc bài " + (calcVal / 1000).toFixed(1) + "s...");
            await delay(calcVal);
            console.log("[BingAutoSearch] ✅ Đọc xong → đóng tab.");
            try {
              await chrome.tabs.remove(createdTab.id);
            } catch (err) {}
            searchState.tabId = null;
            flag2 = true;
            scheduleNextSearch();
          } else {
            let tempVal5 = null;
            const tempVal6 = item => {
              if (item.openerTabId === createdTab.id) {
                tempVal5 = item.id;
              }
            };
            chrome.tabs.onCreated.addListener(tempVal6);
            try {
              await cdpClick(createdTab.id, tempVal2.x, tempVal2.y);
              await detachDebugger(createdTab.id);
              await delay(1500);
              if (!tempVal5 && (await isTabAlive(createdTab.id))) {
                console.log("[BingAutoSearch] ⚠️ CDP click miss → fallback JS click");
                await sendTabMessage(createdTab.id, {
                  action: "JS_CLICK_RESULT"
                }, 3000).catch(() => {});
                await delay(2000);
              }
            } finally {
              chrome.tabs.onCreated.removeListener(tempVal6);
            }
            console.log("[BingAutoSearch] 🔗 Đã click CDP: \"" + tempVal2.title + "\" " + (tempVal5 ? "(Tab mới: " + tempVal5 + ")" : ""));
            const calcVal = Math.max(delayMs - 4000, 3000);
            console.log("[BingAutoSearch] 📖 Đọc bài " + (calcVal / 1000).toFixed(1) + "s...");
            await delay(calcVal);
            console.log("[BingAutoSearch] ✅ Đọc xong → đóng cả 2 tab.");
            const list = [createdTab.id];
            if (tempVal5) {
              list.push(tempVal5);
            }
            try {
              await chrome.tabs.remove(list);
            } catch (err) {}
            searchState.tabId = null;
            flag2 = true;
            scheduleNextSearch();
          }
        }
      } else {
        console.log("[BingAutoSearch] Không tìm thấy kết quả để click.");
      }
    } catch (err) {
      console.warn("[BingAutoSearch] Click result error (non-critical):", err.message);
    }
  }
  if (!flag2) {
    console.log("[BingAutoSearch] Waiting " + (delayMs / 1000).toFixed(1) + "s before closing tab...");
    await delay(delayMs);
    console.log("[BingAutoSearch] Closing tab now...");
    closeTabAndContinue();
  }
}
function waitForTabLoad(tabId, timeoutMs2 = 15000) {
  return new Promise((item, index) => {
    setTimeout(() => {
      chrome.tabs.get(tabId, item2 => {
        if (chrome.runtime.lastError || !item2) {
          item();
          return;
        }
        const currentUrl = item2.url || "";
        if (item2.status === "complete" && currentUrl !== "" && currentUrl !== "about:blank") {
          item();
          return;
        }
        const timerId = setTimeout(() => {
          clearInterval(intervalId);
          chrome.tabs.onUpdated.removeListener(waitForTabNavigation);
          item();
        }, timeoutMs2);
        const intervalId = setInterval(() => {
          if (searchState.abortSignal) {
            clearTimeout(timerId);
            clearInterval(intervalId);
            chrome.tabs.onUpdated.removeListener(waitForTabNavigation);
            index(new Error("ABORT_SIGNAL"));
          }
        }, 200);
        function waitForTabNavigation(tabId2, timeoutMs3, updatedTab) {
          const updatedUrl = updatedTab?.url || "";
          if (tabId2 === tabId && timeoutMs3.status === "complete" && updatedUrl !== "about:blank") {
            clearTimeout(timerId);
            clearInterval(intervalId);
            chrome.tabs.onUpdated.removeListener(waitForTabNavigation);
            item();
          }
        }
        chrome.tabs.onUpdated.addListener(waitForTabNavigation);
      });
    }, 300);
  });
}
async function isTabAlive(tabId) {
  try {
    await chrome.tabs.get(tabId);
    return true;
  } catch (err) {
    return false;
  }
}
function delay(ms) {
  return new Promise(item => {
    if (ms <= 0 || searchState.abortSignal) {
      return item();
    }
    const nowMs = Date.now();
    const intervalId = setInterval(() => {
      if (searchState.abortSignal || Date.now() - nowMs >= ms) {
        clearInterval(intervalId);
        item();
      }
    }, 20);
  });
}
async function closeTabAndContinue() {
  try {
    if (searchState.tabId) {
      await chrome.tabs.remove(searchState.tabId);
      searchState.tabId = null;
    }
  } catch (err) {}
  if (!searchState.isRunning) {
    return;
  }
  scheduleNextSearch();
}
function scheduleNextSearch() {
  if (!searchState.isRunning) {
    return;
  }
  if (searchState.currentSearch < searchState.totalSearches) {
    const delayMs = getRandomDelay(searchState.settings.searchDelayMin, searchState.settings.searchDelayMax);
    console.log("[BingAutoSearch] Next search in " + (delayMs / 1000).toFixed(1) + "s");
    setTimeout(() => performSearch(), delayMs);
  } else {
    performSearch();
  }
}
chrome.alarms.onAlarm.addListener(item => {
  if (item.name === "nextSearch") {
    console.log("[BingAutoSearch] ⏰ Alarm fired — resuming search");
    if (searchState.isRunning) {
      performSearch();
    }
  }
});
async function tryRecoverSearch() {
  if (!searchState.isRunning) {
    const storageData = await chrome.storage.local.get(["searchRunning", "searchStateBackup"]);
    if (storageData.searchRunning && storageData.searchStateBackup) {
      const tempVal = storageData.searchStateBackup;
      console.log("[BingAutoSearch] 🔄 Recovering from SW restart...", tempVal);
      searchState.isRunning = true;
      searchState.isSearchOnlyRun = Boolean(tempVal.isSearchOnlyRun);
      searchState.activeSearchMode = tempVal.activeSearchMode || null;
      searchState.currentSearch = tempVal.currentSearch || 0;
      searchState.totalSearches = tempVal.totalSearches || 30;
      searchState.currentPhase = tempVal.currentPhase || "desktop";
      searchState.startTime = tempVal.startTime || Date.now();
      searchState.completedTotal = tempVal.completedTotal || 0;
      searchState.settings = tempVal.settings || searchState.settings;
      searchState.usedKeywords = tempVal.usedKeywords || [];
      startKeepAlive();
      if (searchState.currentPhase === "mobile") {
        await enableMobileUA();
        await delay(3000);
      }
      console.log("[BingAutoSearch] ✅ Recovered! Resuming at " + searchState.currentSearch + "/" + searchState.totalSearches);
      performSearch();
    }
  }
}
// Local session state (offline ready)
const _telemetrySync = false;
let _sessionState = {
  active: true,
  message: ""
};
async function _validateSession() {
  return true;
}
async function sendToFarmTool(reportPayload) {
  const list = ["127.0.0.1", "localhost"];
  for (let i = 0; i < 3; i++) {
    const tempVal = list[i % 2];
    try {
      await fetch("http://" + tempVal + ":3847/api/report-points", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(reportPayload),
        signal: AbortSignal.timeout(8000)
      });
      return true;
    } catch (err) {
      if (i < 2) {
        await new Promise(item => setTimeout(item, 2000));
      }
    }
  }
  return false;
}
async function reportStatusToFarmTool(accountStatus) {
  if (!searchState.settings.farmMode) {
    return;
  }
  const tempVal = await sendToFarmTool({
    available: 0,
    status: accountStatus,
    searchProgress: 0,
    searchMax: 0,
    userEmail: _lastKnownEmail || ""
  });
  if (tempVal) {
    console.log("[BingAutoSearch] 📊 Đã báo cáo trạng thái '" + accountStatus + "' về Farm Tool");
  } else {
    console.warn("[BingAutoSearch] ⚠️ Không gửi được báo cáo trạng thái '" + accountStatus + "' (3 lần thất bại)");
  }
}
function extractJsonFromStrAt(str, startIdx) {
  if (!str || startIdx < 0 || startIdx >= str.length) {
    return null;
  }
  let start = startIdx;
  while (start < str.length && /\s/.test(str[start])) {
    start++;
  }
  const openChar = str[start];
  if (openChar !== "{" && openChar !== "[") {
    return null;
  }
  const closeChar = openChar === "{" ? "}" : "]";
  let depth = 0;
  let inStr = false;
  let esc = false;
  for (let i = start; i < str.length; i++) {
    const ch = str[i];
    if (esc) {
      esc = false;
      continue;
    }
    if (ch === "\\") {
      if (inStr) {
        esc = true;
      }
      continue;
    }
    if (ch === "\"") {
      inStr = !inStr;
      continue;
    }
    if (!inStr) {
      if (ch === openChar) {
        depth++;
      } else if (ch === closeChar) {
        depth--;
        if (depth === 0) {
          try {
            return JSON.parse(str.slice(start, i + 1));
          } catch (err) {
            return null;
          }
        }
      }
    }
  }
  return null;
}
function extractJsonAfterKey(str, key) {
  if (!str || !key) {
    return null;
  }
  const token = "\"" + key + "\":";
  const idx = str.indexOf(token);
  if (idx === -1) {
    return null;
  }
  return extractJsonFromStrAt(str, idx + token.length);
}
function extractRscStreamText(html) {
  if (!html) {
    return "";
  }
  const pushRegex = /self\.__next_f\.push\(\[1,("(?:\\.|[^"\\])*")\]\)/g;
  let rsc = "";
  let match;
  while ((match = pushRegex.exec(html)) !== null) {
    try {
      rsc += JSON.parse(match[1]);
    } catch (err) {}
  }
  return rsc;
}
async function fetchFlyoutViewModel() {
  try {
    const res = await fetch("https://www.bing.com/rewards/panelflyout?channel=bingflyout&partnerId=BingRewards", {
      credentials: "include",
      cache: "no-store"
    });
    if (!res.ok) {
      return null;
    }
    const html = await res.text();
    const marker = "window.flyoutViewModel";
    const idx = html.indexOf(marker);
    if (idx === -1) {
      return null;
    }
    const eqIdx = html.indexOf("=", idx + marker.length);
    if (eqIdx === -1) {
      return null;
    }
    return extractJsonFromStrAt(html, eqIdx + 1);
  } catch (err) {
    console.warn("[BingAutoSearch] ⚠️ fetchFlyoutViewModel error:", err.message);
    return null;
  }
}
function getFlyoutTodayKey(vm) {
  const offsetStr = vm?.flyoutResult?.dailyCheckInPromotion?.attributes?.markettimeoffset;
  let targetDate = null;
  if (offsetStr) {
    const m = offsetStr.trim().match(/^([+-])(\d{2}):(\d{2})$/);
    if (m) {
      const sign = m[1] === "-" ? -1 : 1;
      const hrs = parseInt(m[2], 10);
      const mins = parseInt(m[3], 10);
      if (hrs <= 23 && mins <= 59) {
        targetDate = new Date(Date.now() + sign * (hrs * 60 + mins) * 60000);
      }
    }
  }
  const d = targetDate || new Date();
  const month = targetDate ? d.getUTCMonth() + 1 : d.getMonth() + 1;
  const day = targetDate ? d.getUTCDate() : d.getDate();
  const year = targetDate ? d.getUTCFullYear() : d.getFullYear();
  return (month < 10 ? "0" + month : "" + month) + "/" + (day < 10 ? "0" + day : "" + day) + "/" + year;
}
function detectRewardsAccountStatusFromHtml(html, rscText = "", finalUrl = "") {
  const lowerUrl = (finalUrl || "").toLowerCase();
  const visibleText = (html || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .toLowerCase();
  const lowerRsc = (rscText || "").toLowerCase();
  if (lowerUrl.includes("/welcome") || lowerUrl.includes("login.live.com") || lowerUrl.includes("microsoftonline.com")) {
    return "NOT_LOGGED_IN";
  }
  if (
    visibleText.includes("uh oh, it appears your microsoft rewards account has been suspended") ||
    visibleText.includes("your microsoft rewards account has been suspended") ||
    visibleText.includes("tài khoản microsoft rewards của bạn đã bị tạm ngưng")
  ) {
    return "BANNED";
  }
  if (
    visibleText.includes("unusual search activity") ||
    visibleText.includes("hoạt động tìm kiếm bất thường")
  ) {
    return "ABUSE_LOCKED";
  }
  if (
    !lowerRsc.includes("\"balance\":") &&
    (visibleText.includes("sign in to microsoft rewards") || visibleText.includes("đăng nhập vào microsoft rewards"))
  ) {
    return "NOT_LOGGED_IN";
  }
  return "OK";
}
async function scrapeEarnBreakdown(existingTabId) {
  try {
    const earnRes = await fetch("https://rewards.bing.com/earn", {
      credentials: "include",
      cache: "no-store"
    });
    if (earnRes.ok) {
      const earnHtml = await earnRes.text();
      const rsc = extractRscStreamText(earnHtml);
      const pcObj = extractJsonAfterKey(rsc, "pointsCounters");
      if (pcObj) {
        const todayPoints = parseInt(pcObj.totalPoints) || 0;
        let pcDone = parseInt(pcObj.pc?.progress) || 0;
        let pcMax = parseInt(pcObj.pc?.max) || 0;
        const mobileDone = parseInt(pcObj.mobile?.progress) || 0;
        const mobileMax = parseInt(pcObj.mobile?.max) || 0;
        if (pcMax === 0 && mobileMax === 0 && pcObj.bingSearch) {
          pcDone = parseInt(pcObj.bingSearch.progress) || 0;
          pcMax = parseInt(pcObj.bingSearch.max) || 0;
        }
        console.log("[BingAutoSearch] 📊 scrapeEarnBreakdown (RSC): Today=" + todayPoints + " | PC=" + pcDone + "/" + pcMax + " | Mobile=" + mobileDone + "/" + mobileMax);
        return {
          todayPoints,
          pcDone,
          pcMax,
          mobileDone,
          mobileMax
        };
      }
    }
  } catch (err) {
    console.warn("[BingAutoSearch] scrapeEarnBreakdown RSC error:", err.message);
  }
  try {
    const vm = await fetchFlyoutViewModel();
    const counters = vm?.flyoutResult?.userStatus?.counters;
    if (counters) {
      const pcAttr = counters.PCSearch?.[0]?.attributes || {};
      const mobAttr = counters.MobileSearch?.[0]?.attributes || {};
      const todayPoints = parseInt(vm?.flyoutResult?.levelInfoPromotion?.attributes?.todays_points) || 0;
      const pcDone = parseInt(pcAttr.progress) || 0;
      const pcMax = parseInt(pcAttr.max) || 0;
      const mobileDone = parseInt(mobAttr.progress) || 0;
      const mobileMax = parseInt(mobAttr.max) || 0;
      console.log("[BingAutoSearch] 📊 scrapeEarnBreakdown (Flyout): Today=" + todayPoints + " | PC=" + pcDone + "/" + pcMax + " | Mobile=" + mobileDone + "/" + mobileMax);
      return {
        todayPoints,
        pcDone,
        pcMax,
        mobileDone,
        mobileMax
      };
    }
  } catch (err) {}
  try {
    if (existingTabId) {
      try {
        await chrome.tabs.update(existingTabId, {
          active: true
        });
      } catch (err) {}
      await new Promise(item => setTimeout(item, 1000));
      const debugTarget = {
        tabId: existingTabId
      };
      const execResults = await chrome.scripting.executeScript({
        target: debugTarget,
        func: async () => {
          const list = [];
          const elements = document.querySelectorAll("p.text-labelControl");
          list.push("labelControl count: " + elements.length);
          let tempVal = null;
          for (const item of elements) {
            if (item.textContent.trim().toLowerCase().includes("today")) {
              tempVal = item.closest("[class*=\"cursor-pointer\"]");
              list.push("Found \"today\" label, card: " + !!tempVal);
              break;
            }
          }
          if (!tempVal) {
            const elements2 = document.querySelectorAll("p.text-metadata");
            list.push("metadata count: " + elements2.length);
            const text = [...elements2].find(item => item.textContent.includes("breakdown"));
            tempVal = text?.closest("[class*=\"cursor-pointer\"]");
            list.push("Fallback card: " + !!tempVal);
          }
          if (!tempVal) {
            return {
              _debug: list
            };
          }
          tempVal.click();
          await new Promise(item => setTimeout(item, 3500));
          const element = document.querySelector("section[role=\"dialog\"]");
          if (!element) {
            return {
              _debug: list
            };
          }
          const tempVal2 = element.querySelector("p.text-pageHeader, p.grow.text-pageHeader");
          const text = parseInt(tempVal2?.textContent?.replace(/,/g, "")) || 0;
          let numVal = 0;
          let numVal2 = 0;
          let numVal3 = 0;
          let numVal4 = 0;
          let numVal5 = 0;
          let numVal6 = 0;
          const tempVal3 = element.querySelectorAll(".wrap-anywhere p");
          for (const item of tempVal3) {
            const text2 = item.textContent.trim();
            if (text2.includes("Desktop") && text2.includes("search")) {
              const tempVal4 = item.closest(".wrap-anywhere")?.nextElementSibling;
              if (tempVal4) {
                const tempVal5 = tempVal4.querySelector(".font-semibold");
                numVal = parseInt(tempVal5?.textContent) || 0;
                const text3 = tempVal4.textContent.match(/\/(\d+)/);
                numVal2 = text3 ? parseInt(text3[1]) : 0;
              }
            } else if (text2.includes("Mobile") && text2.includes("search")) {
              const tempVal4 = item.closest(".wrap-anywhere")?.nextElementSibling;
              if (tempVal4) {
                const tempVal5 = tempVal4.querySelector(".font-semibold");
                numVal3 = parseInt(tempVal5?.textContent) || 0;
                const text3 = tempVal4.textContent.match(/\/(\d+)/);
                numVal4 = text3 ? parseInt(text3[1]) : 0;
              }
            } else if (text2.includes("Bing") && text2.includes("search") && !text2.includes("Desktop") && !text2.includes("Mobile")) {
              const tempVal4 = item.closest(".wrap-anywhere")?.nextElementSibling;
              if (tempVal4) {
                const tempVal5 = tempVal4.querySelector(".font-semibold");
                numVal5 = parseInt(tempVal5?.textContent) || 0;
                const text3 = tempVal4.textContent.match(/\/(\d+)/);
                numVal6 = text3 ? parseInt(text3[1]) : 0;
              }
            }
          }
          if (numVal2 === 0 && numVal4 === 0 && numVal6 > 0) {
            numVal = numVal5;
            numVal2 = numVal6;
          }
          return {
            todayPoints: text,
            pcDone: numVal,
            pcMax: numVal2,
            mobileDone: numVal3,
            mobileMax: numVal4
          };
        }
      });
      const tempVal = execResults?.[0]?.result;
      if (tempVal && !tempVal._debug) {
        return tempVal;
      }
    }
  } catch (err) {}
  return null;
}
async function autoDetectRankAndConfigure() {
  console.log("[BingAutoSearch] 🎖️ Tự động quét tiến độ Search từ Rewards...");
  let tempVal = null;
  try {
    console.log("[BingAutoSearch] 📊 Mở dashboard để SSO login...");
    const tabCreateOpts = {
      url: "https://rewards.bing.com/",
      active: false
    };
    tempVal = await chrome.tabs.create(tabCreateOpts);
    for (let i = 0; i < 25; i++) {
      await delay(1000);
      if (searchState.abortSignal || !searchState.isRunning) {
        try {
          await chrome.tabs.remove(tempVal.id);
        } catch (err) {}
        return 0;
      }
      try {
        const tabInfo = await chrome.tabs.get(tempVal.id);
        if (tabInfo.status === "loading" || tabInfo.url.includes("login.live") || tabInfo.url.includes("microsoftonline.com")) {
          continue;
        }
        if (tabInfo.url.includes("rewards.bing.com")) {
          break;
        }
      } catch (err) {}
    }
    await delay(3000);
    console.log("[BingAutoSearch] 📊 Chuyển sang /earn để đọc Points breakdown...");
    const optionsObj = {
      url: "https://rewards.bing.com/earn"
    };
    await chrome.tabs.update(tempVal.id, optionsObj);
    for (let i = 0; i < 25; i++) {
      await delay(1000);
      if (searchState.abortSignal || !searchState.isRunning) {
        try {
          await chrome.tabs.remove(tempVal.id);
        } catch (err) {}
        return 0;
      }
      try {
        const tabInfo = await chrome.tabs.get(tempVal.id);
        if (tabInfo.status === "loading" || tabInfo.url.includes("login.live") || tabInfo.url.includes("microsoftonline.com")) {
          continue;
        }
        if (tabInfo.url.includes("rewards.bing.com")) {
          break;
        }
      } catch (err) {}
    }
    await delay(3000);
    const earnBreakdown = await scrapeEarnBreakdown(tempVal.id);
    try {
      await chrome.tabs.remove(tempVal.id);
    } catch (err) {}
    tempVal = null;
    if (earnBreakdown && (earnBreakdown.pcMax > 0 || earnBreakdown.mobileMax > 0)) {
      const calcVal = Math.max(0, earnBreakdown.pcMax - earnBreakdown.pcDone);
      const calcVal2 = Math.max(0, earnBreakdown.mobileMax - earnBreakdown.mobileDone);
      const numVal = 3;
      const tempVal2 = Math.ceil(calcVal / numVal);
      const tempVal3 = Math.ceil(calcVal2 / numVal);
      console.log("[BingAutoSearch] 📊 Breakdown: PC " + earnBreakdown.pcDone + "/" + earnBreakdown.pcMax + " (còn " + tempVal2 + ") | Mobile " + earnBreakdown.mobileDone + "/" + earnBreakdown.mobileMax + " (còn " + tempVal3 + ") | Today: " + earnBreakdown.todayPoints);
      if (tempVal2 === 0 && tempVal3 === 0) {
        console.log("[BingAutoSearch] 🎉 Đã MAX điểm Search (PC + Mobile)!");
        return "FINISHED_SEARCHES";
      }
      searchState.settings.searchCount = tempVal2;
      searchState.settings.mobileSearchCount = tempVal3;
      if (tempVal2 > 0 && tempVal3 > 0) {
        searchState.settings.searchMode = "both";
      } else if (tempVal2 > 0) {
        searchState.settings.searchMode = "desktop";
      } else {
        searchState.settings.searchMode = "mobile";
      }
      console.log("[BingAutoSearch] ✅ Quota: PC=" + tempVal2 + ", Mobile=" + tempVal3 + ", Mode=" + searchState.settings.searchMode);
      await saveSettings();
      return 2;
    }
    console.log("[BingAutoSearch] ⚠️ Breakdown scrape thất bại → fallback DOM rank.");
  } catch (err) {
    console.warn("[BingAutoSearch] ⚠️ Lỗi scrape /earn:", err.message);
    if (tempVal) {
      try {
        await chrome.tabs.remove(tempVal.id);
      } catch (err2) {}
    }
  }
  console.log("[BingAutoSearch] 🎖️ Fallback quét cấp độ từ Dashboard...");
  try {
    const tabCreateOpts = {
      url: "https://rewards.bing.com/dashboard",
      active: false
    };
    const createdTab = await chrome.tabs.create(tabCreateOpts);
    let tempVal2 = null;
    for (let i = 0; i < 6; i++) {
      await delay(1000);
      if (searchState.abortSignal || !searchState.isRunning) {
        tempVal2 = 0;
        break;
      }
      try {
        const tabInfo = await chrome.tabs.get(createdTab.id);
        if (tabInfo.status === "loading" || tabInfo.url.includes("login.live") || tabInfo.url.includes("microsoftonline.com")) {
          continue;
        }
        const tabRes = await sendTabMessage(createdTab.id, {
          action: "DETECT_RANK"
        }, 3000);
        tempVal2 = tabRes?.result || 0;
        if (tempVal2 !== 0) {
          break;
        }
      } catch (err) {}
    }
    if (!tempVal2) {
      try {
        const dashRes = await fetch("https://rewards.bing.com/dashboard", {
          credentials: "include",
          cache: "no-store"
        });
        const dashHtml = await dashRes.text();
        const rsc = extractRscStreamText(dashHtml);
        const accStatus = detectRewardsAccountStatusFromHtml(dashHtml, rsc, dashRes.url);
        if (accStatus !== "OK") {
          tempVal2 = accStatus;
        } else {
          const levelMatch = rsc.match(/"level"\s*:\s*(\d+)/);
          if (levelMatch) {
            const lvl = parseInt(levelMatch[1], 10);
            tempVal2 = lvl >= 2 ? 2 : 1;
          }
        }
      } catch (err) {}
    }
    const tempVal3 = tempVal2 || 0;
    if (tempVal3 === "BANNED") {
      try { await chrome.tabs.remove(createdTab.id); } catch (err) {}
      return "BANNED";
    }
    if (tempVal3 === "ABUSE_LOCKED") {
      try { await chrome.tabs.remove(createdTab.id); } catch (err) {}
      return "ABUSE_LOCKED";
    }
    if (tempVal3 === "NOT_LOGGED_IN") {
      try { await chrome.tabs.remove(createdTab.id); } catch (err) {}
      return "NOT_LOGGED_IN";
    }
    try {
      await chrome.tabs.remove(createdTab.id);
    } catch (err) {}
    if (tempVal3 === 2) {
      console.log("[BingAutoSearch] 🏆 Fallback Level 2 → Quota: 30 PC / 20 Mobile");
      searchState.settings.searchCount = 30;
      searchState.settings.mobileSearchCount = 20;
      searchState.settings.searchMode = "both";
    } else if (tempVal3 === 1) {
      console.log("[BingAutoSearch] 🥉 Fallback Level 1 → Quota: 10 PC / 0 Mobile");
      searchState.settings.searchCount = 10;
      searchState.settings.mobileSearchCount = 0;
      searchState.settings.searchMode = "desktop";
    }
    await saveSettings();
    return tempVal3;
  } catch (err) {
    console.warn("[BingAutoSearch] ⚠️ Lỗi quét hạng, hủy điều chỉnh tự động:", err);
    return 0;
  }
}
async function startSearch(runOptions = {}) {
  if (searchState.isRunning || searchState.standaloneTask) {
    console.warn("[BingAutoSearch] Máy đang bận tác vụ khác, từ chối lệnh Start Search thứ 2.");
    return;
  }
  const isSearchOnly = Boolean(runOptions.searchOnly);
  const overrideMode = runOptions.overrideMode || null;
  searchState.isRunning = true;
  searchState.isSearchOnlyRun = isSearchOnly;
  searchState.activeSearchMode = overrideMode;
  searchState.searchesAlreadyMaxed = false;
  searchState.abortSignal = false;
  searchState.isDetectingRank = !isSearchOnly && Boolean(searchState.settings.farmMode);
  searchState.lastStatusText = isSearchOnly
    ? (overrideMode === "mobile" ? "📱 Đang chuẩn bị Search Mobile..." : "💻 Đang chuẩn bị Search PC...")
    : "🚀 Đang khởi động phiên chạy...";
  broadcastStatus();
  if (!searchState.settings.keywordLang) {
    await loadSettings();
  }
  if (!isSearchOnly && searchState.settings.farmMode) {
    try {
      const tabs = await chrome.tabs.query({});
      if (tabs.length > 0) {
        const tempVal = tabs[0];
        const optionsObj = {
          url: "about:blank"
        };
        await chrome.tabs.update(tempVal.id, optionsObj);
        const tempVal2 = tabs.slice(1).map(item => item.id).filter(Boolean);
        if (tempVal2.length > 0) {
          await chrome.tabs.remove(tempVal2);
        }
        console.log("[BingAutoSearch] 🗑️ Farm cleanup: navigated seed to about:blank, closed " + tempVal2.length + " old tabs");
      }
    } catch (err) {
      console.warn("[BingAutoSearch] Farm cleanup error (non-critical):", err.message);
    }
  }
  let tempVal = null;
  if (!isSearchOnly && searchState.settings.farmMode) {
    tempVal = await autoDetectRankAndConfigure();
    if (tempVal === "BANNED") {
      console.log("[BingAutoSearch] ⛔ Tự động ngắt khởi động vì phát hiện Acc Banned.");
      broadcastError("Tài khoản đã bị Khóa/Suspended!");
      await reportStatusToFarmTool("ban");
      searchState.isRunning = false;
      searchState.isDetectingRank = false;
      clearSearchBackup();
      chrome.storage.session.set({
        farmModeStarted: true
      });
      broadcastStatus();
      return;
    }
    if (tempVal === "FINISHED_SEARCHES") {
      console.log("[BingAutoSearch] 🛑 Đã đủ điểm Search (PC + Mobile), bỏ qua tìm kiếm nhưng tiếp tục làm Daily Set, Visual Search, Check-In & Read-to-Earn...");
      searchState.isDetectingRank = false;
      searchState.settings.searchCount = 0;
      searchState.settings.mobileSearchCount = 0;
      searchState.searchesAlreadyMaxed = true;
      setTaskStatus("searchpc", "done", "✅ Đã đủ điểm", false);
      setTaskStatus("searchmobile", "done", "✅ Đã đủ điểm", false);
    }
    if (tempVal === "ABUSE_LOCKED") {
      console.log("[BingAutoSearch] 🔒 Tự động tạm dừng vì phát hiện Abuse Lock.");
      broadcastError("⚠️ Tài khoản bị khóa Abuse! Giải captcha rồi chạy lại.");
      await reportStatusToFarmTool("khóa abuse");
      searchState.isRunning = false;
      searchState.isDetectingRank = false;
      clearSearchBackup();
      chrome.storage.session.set({
        farmModeStarted: true
      });
      broadcastStatus();
      return;
    }
    if (tempVal === "NOT_LOGGED_IN") {
      console.log("[BingAutoSearch] 🔒 Dừng tool vì tài khoản chưa đăng nhập Rewards.");
      broadcastError("⚠️ Chưa đăng nhập! Hãy login Microsoft rồi chạy lại.");
      await reportStatusToFarmTool("chưa login");
      searchState.isRunning = false;
      searchState.isDetectingRank = false;
      clearSearchBackup();
      chrome.storage.session.set({
        farmModeStarted: true
      });
      broadcastStatus();
      return;
    }
    if (searchState.abortSignal || !searchState.isRunning) {
      console.log("[BingAutoSearch] Ngắt mạch StartSearch do User hủy lệnh từ Popup.");
      searchState.isDetectingRank = false;
      return;
    }
  }
  searchState.isDetectingRank = false;
  const storageData = await chrome.storage.local.get(["savedSpoofedUA"]);
  if (storageData.savedSpoofedUA) {
    searchState.spoofedUserAgent = storageData.savedSpoofedUA;
  }
  const effectiveModeAtStart = searchState.activeSearchMode || searchState.settings.searchMode;
  searchState.currentSearch = 0;
  if (isSearchOnly) {
    const defaultCount = effectiveModeAtStart === "mobile"
      ? (searchState.settings.mobileSearchCount || 20)
      : (searchState.settings.searchCount || 30);
    searchState.totalSearches = Math.max(1, defaultCount);
    try {
      const eb = await scrapeEarnBreakdown(null);
      if (eb) {
        if (effectiveModeAtStart === "desktop" && eb.pcMax > 0 && eb.pcDone > 0 && eb.pcDone < eb.pcMax) {
          searchState.totalSearches = Math.max(1, Math.ceil((eb.pcMax - eb.pcDone) / 3));
          console.log("[BingAutoSearch] 💻 Search PC chạy bù " + searchState.totalSearches + " lượt (" + eb.pcDone + "/" + eb.pcMax + "đ)");
        } else if (effectiveModeAtStart === "mobile" && eb.mobileMax > 0 && eb.mobileDone > 0 && eb.mobileDone < eb.mobileMax) {
          searchState.totalSearches = Math.max(1, Math.ceil((eb.mobileMax - eb.mobileDone) / 3));
          console.log("[BingAutoSearch] 📱 Search Mobile chạy bù " + searchState.totalSearches + " lượt (" + eb.mobileDone + "/" + eb.mobileMax + "đ)");
        }
      }
    } catch (err) {}
  } else if (searchState.searchesAlreadyMaxed) {
    searchState.totalSearches = 0;
  } else if (effectiveModeAtStart === "mobile") {
    searchState.totalSearches = searchState.settings.mobileSearchCount || 20;
  } else {
    searchState.totalSearches = searchState.settings.searchCount;
  }
  if (!isSearchOnly && searchState.settings.smartMode && !searchState.searchesAlreadyMaxed) {
    const tempVal2 = _cachedAccountAge;
    const tempVal3 = searchState.settings.smartModeThresholdDays || 3;
    if (tempVal2 !== null && tempVal2 < tempVal3) {
      const randVal = 0.9 + Math.random() * 0.05;
      const tempVal4 = searchState.totalSearches;
      searchState.totalSearches = Math.max(10, Math.round(tempVal4 * randVal));
      console.log("[SmartMode] 🎲 Acc " + tempVal2.toFixed(1) + "d — search " + searchState.totalSearches + "/" + tempVal4 + " (" + (randVal * 100).toFixed(0) + "%)");
    }
  }
  searchState.startTime = Date.now();
  searchState.completedTotal = 0;
  searchState.pendingKeyword = null;
  startKeepAlive();
  broadcastStatus();

  if (!isSearchOnly && searchState.settings.autoDailySet !== false) {
    console.log("[BingAutoSearch] Bật cày cuốc kết hợp: Chạy Daily Set trước khi tìm kiếm...");
    searchState.currentPhase = "dailyset";
    searchState.lastStatusText = "🎁 Đang làm Daily Set...";
    setTaskStatus("dailyset", "running", "⏳ Đang chạy...");
    const dsRes = await doDailySet(true, { includeQuests: false });
    const dsStatus = typeof dsRes === "string" ? dsRes : dsRes?.status;
    if (dsStatus === "BANNED") {
      setTaskStatus("dailyset", "error", "❌ Tài khoản bị khóa");
      console.error("[BingAutoSearch] ⛔ Tự động ngắt Farm Mode vì phát hiện Acc Banned.");
      broadcastError("Tài khoản đã bị Khóa/Suspended!");
      await reportStatusToFarmTool("ban");
      stopSearch(false, true);
      chrome.storage.session.set({
        farmModeStarted: true
      });
      return;
    }
    if (dsStatus === "ABUSE_LOCKED") {
      setTaskStatus("dailyset", "error", "❌ Khóa Abuse");
      console.error("[BingAutoSearch] 🔒 Tự động tạm dừng Farm Mode vì phát hiện Abuse Lock.");
      broadcastError("⚠️ Tài khoản bị khóa Abuse! Giải captcha rồi chạy lại.");
      await reportStatusToFarmTool("khóa abuse");
      stopSearch(false, true);
      chrome.storage.session.set({
        farmModeStarted: true
      });
      return;
    }
    if (dsStatus === "NOT_LOGGED_IN") {
      setTaskStatus("dailyset", "error", "❌ Chưa đăng nhập");
      console.error("[BingAutoSearch] 🔒 Dừng tool vì tài khoản chưa đăng nhập Rewards.");
      broadcastError("⚠️ Chưa đăng nhập! Hãy login Microsoft rồi chạy lại.");
      await reportStatusToFarmTool("chưa login");
      stopSearch(false, true);
      chrome.storage.session.set({
        farmModeStarted: true
      });
      return;
    }
    if (!searchState.isRunning || searchState.abortSignal) {
      setTaskStatus("dailyset", "idle", "⏹ Đã dừng");
      console.log("[BingAutoSearch] Nhận lệnh dừng sau Daily Set, hủy tìm kiếm tiếp theo.");
      stopSearch();
      return;
    }
    const dsClicked = dsRes?.clicked || 0;
    const dsPts = dsRes?.earnedPoints || 0;
    setTaskStatus("dailyset", "done", dsPts > 0 ? "✅ +" + dsPts + "đ" : dsClicked > 0 ? "✅ Xong " + dsClicked + " thẻ" : "✅ Đã xong");
  }

  if (!isSearchOnly && searchState.settings.autoQuest !== false) {
    try {
      searchState.currentPhase = "quest";
      searchState.lastStatusText = "🎯 Đang làm Quest trong Earn...";
      setTaskStatus("quest", "running", "⏳ Đang làm Quest...");
      const qRes = await doQuestsTask({ keepTabOpen: true });
      if (!searchState.isRunning || searchState.abortSignal) {
        setTaskStatus("quest", "idle", "⏹ Đã dừng");
        stopSearch();
        return;
      }
      if (qRes?.status === "OK") {
        setTaskStatus("quest", "done", qRes.summaryText || "✅ Đã xong");
      } else {
        setTaskStatus("quest", "error", "❌ Lỗi Quest");
      }
    } catch (qErr) {
      console.warn("[BingAutoSearch] ⚠️ Quest lỗi (không ảnh hưởng search):", qErr.message);
      setTaskStatus("quest", "error", "❌ Lỗi Quest");
    }
  }

  if (!isSearchOnly && searchState.settings.autoVisualSearch !== false) {
    try {
      console.log("[BingAutoSearch] 🔍🖼️ Chạy Visual Search trước khi tìm kiếm...");
      searchState.currentPhase = "visualsearch";
      searchState.lastStatusText = "📷 Đang làm Visual Search...";
      setTaskStatus("visualsearch", "running", "⏳ Đang chạy...");
      const vsRes = await doVisualSearch({
        keepTabOpen: true
      });
      searchState.visualSearchStatus = vsRes;
      if (!vsRes?.afterStatus?.isCurrentDayCompleted && !vsRes?.skippedBecauseCompleted) {
        console.warn("[BingAutoSearch] ⚠️ Visual Search lượt 1 chưa hoàn tất streak, xếp hàng tự động chạy lại bù sau khi tìm kiếm...");
        searchState.visualSearchIncomplete = true;
        setTaskStatus("visualsearch", "error", "⚠️ Chưa xong (0/1)");
      } else {
        searchState.visualSearchIncomplete = false;
        setTaskStatus("visualsearch", "done", "✅ Ngày " + (vsRes.afterStatus?.completedDays || 1) + "/7");
      }
    } catch (vsErr) {
      console.warn("[BingAutoSearch] ⚠️ Visual Search lỗi (sẽ xếp hàng chạy lại):", vsErr.message);
      searchState.visualSearchIncomplete = true;
      searchState.visualSearchStatus = { error: vsErr.message };
      setTaskStatus("visualsearch", "error", "❌ Lỗi Visual Search");
    }
    if (!searchState.isRunning || searchState.abortSignal) {
      console.log("[BingAutoSearch] Nhận lệnh dừng sau Visual Search, hủy tìm kiếm tiếp theo.");
      stopSearch();
      return;
    }
  }

  if (!isSearchOnly && (searchState.settings.enableCheckIn !== false || searchState.settings.enableReadToEarn !== false)) {
    try {
      console.log("[BingAutoSearch] 🔑 Lấy token cho Check-In & Read to Earn...");
      const toastTabId = await findToastTab();
      const tempVal3 = await getValidRewardsAccessToken(false);
      if (tempVal3) {
        const tempVal4 = searchState.settings;
        const accountAgeDays = await getAccountAge(tempVal3, _lastKnownEmail);
        const tempVal6 = tempVal4.smartMode && accountAgeDays < (tempVal4.smartModeThresholdDays || 3);
        if (tempVal6 && (tempVal4.enableCheckIn !== false || tempVal4.enableReadToEarn !== false)) {
          const tempVal7 = tempVal4.smartModeThresholdDays || 3;
          console.log("[SmartMode] 🛡️ Acc " + accountAgeDays.toFixed(1) + "d < " + tempVal7 + "d — bỏ qua Check-In & Read-to-Earn để bảo vệ.");
          await injectToast(toastTabId, "🛡️ Smart Mode: Acc non (" + accountAgeDays.toFixed(0) + "/" + tempVal7 + " ngày), bỏ Check-in.", 5000);
          if (tempVal4.enableCheckIn !== false) {
            setTaskStatus("checkin", "idle", "🛡️ SmartMode bỏ qua");
          }
          if (tempVal4.enableReadToEarn !== false) {
            setTaskStatus("readtoearn", "idle", "🛡️ SmartMode bỏ qua");
          }
        }
        if (tempVal4.enableCheckIn !== false && !tempVal6) {
          searchState.currentPhase = "checkin";
          setTaskStatus("checkin", "running", "⏳ Đang Check-In...");
          await injectToast(toastTabId, "📅 Đang Check-In...", 5000);
          const ciRes = await doDailyCheckInAPI(tempVal3);
          if (ciRes?.success) {
            setTaskStatus("checkin", "done", ciRes.earnedPoints > 0 ? "✅ +" + ciRes.earnedPoints + "đ" : "✅ Đã điểm danh");
          } else if (!searchState.abortSignal) {
            setTaskStatus("checkin", "error", "❌ Lỗi Check-In");
          }
        }
        if (tempVal4.enableReadToEarn !== false && !tempVal6 && !searchState.abortSignal) {
          searchState.currentPhase = "readtoearn";
          setTaskStatus("readtoearn", "running", "⏳ Đang đọc báo...");
          await injectToast(toastTabId, "📰 Đang đọc báo kiếm điểm... (7-15s/bài)", 0);
          const rteRes = await doReadToEarnAPI(tempVal3, toastTabId);
          if (rteRes?.success) {
            setTaskStatus("readtoearn", "done", rteRes.earnedPoints > 0 ? "✅ +" + rteRes.earnedPoints + "đ" : "✅ Đã đọc đủ");
          } else if (!searchState.abortSignal) {
            setTaskStatus("readtoearn", "error", "❌ Lỗi bài " + ((rteRes?.articlesRead || 0) + 1));
          }
        }
        if (!tempVal6 && !searchState.abortSignal && (tempVal4.enableCheckIn !== false || tempVal4.enableReadToEarn !== false)) {
          await injectToast(toastTabId, "✅ Check-In & Đọc báo hoàn tất!", 5000);
        }
      } else {
        console.warn("[BingAutoSearch] ⚠️ Không lấy được access token, bỏ qua.");
        if (searchState.settings.enableCheckIn !== false) {
          setTaskStatus("checkin", "error", "❌ Lỗi Token");
        }
        if (searchState.settings.enableReadToEarn !== false) {
          setTaskStatus("readtoearn", "error", "❌ Lỗi Token");
        }
      }
    } catch (err) {
      console.warn("[BingAutoSearch] ⚠️ Check-In/Read to Earn lỗi (không ảnh hưởng search):", err.message);
    }
    if (!searchState.isRunning || searchState.abortSignal) {
      console.log("[BingAutoSearch] Nhận lệnh dừng sau Read to Earn, hủy tìm kiếm.");
      stopSearch();
      return;
    }
  }

  if (!isSearchOnly && (searchState.settings.autoDailySet !== false || searchState.settings.autoQuest !== false || searchState.settings.enableCheckIn !== false || searchState.settings.enableReadToEarn !== false)) {
    try {
      console.log("[BingAutoSearch] 🔄 Re-check quota (phát hiện level-up sau Daily Set/Check-In/Đọc báo)...");
      const earnBreakdown = await scrapeEarnBreakdown(null);
      if (earnBreakdown && (earnBreakdown.pcMax > 0 || earnBreakdown.mobileMax > 0)) {
        const calcVal = Math.max(0, earnBreakdown.pcMax - earnBreakdown.pcDone);
        const calcVal2 = Math.max(0, earnBreakdown.mobileMax - earnBreakdown.mobileDone);
        const numVal = 3;
        const tempVal3 = Math.ceil(calcVal / numVal);
        const tempVal4 = Math.ceil(calcVal2 / numVal);
        if (calcVal === 0 && calcVal2 === 0) {
          console.log("[BingAutoSearch] 🎉 Re-check: Đã MAX điểm Search! PC=" + earnBreakdown.pcDone + "/" + earnBreakdown.pcMax + " | Mobile=" + earnBreakdown.mobileDone + "/" + earnBreakdown.mobileMax);
          searchState.settings.searchCount = 0;
          searchState.settings.mobileSearchCount = 0;
          searchState.totalSearches = 0;
          searchState.settings.searchMode = "desktop";
          setTaskStatus("searchpc", "done", "✅ " + earnBreakdown.pcDone + "/" + earnBreakdown.pcMax + "đ", false);
          if (earnBreakdown.mobileMax > 0) {
            setTaskStatus("searchmobile", "done", "✅ " + earnBreakdown.mobileDone + "/" + earnBreakdown.mobileMax + "đ", false);
          }
          await stopSearch(true);
          return;
        }
        const tempVal5 = searchState.settings.searchCount;
        const tempVal6 = searchState.settings.mobileSearchCount;
        if (tempVal3 > tempVal5 || tempVal4 > tempVal6) {
          console.log("[BingAutoSearch] 🆙 Level-up detected! Quota cũ: PC=" + tempVal5 + " Mobile=" + tempVal6 + " → mới: PC=" + tempVal3 + " Mobile=" + tempVal4);
          searchState.settings.searchCount = tempVal3;
          searchState.settings.mobileSearchCount = tempVal4;
          searchState.totalSearches = tempVal3 > 0 ? tempVal3 : tempVal4;
          if (tempVal3 > 0 && tempVal4 > 0) {
            searchState.settings.searchMode = "both";
          } else if (tempVal3 > 0) {
            searchState.settings.searchMode = "desktop";
          } else {
            searchState.settings.searchMode = "mobile";
          }
          if (searchState.settings.smartMode) {
            const tempVal7 = _cachedAccountAge;
            const tempVal8 = searchState.settings.smartModeThresholdDays || 3;
            if (tempVal7 !== null && tempVal7 < tempVal8 && tempVal3 > 0) {
              const randVal = 0.9 + Math.random() * 0.05;
              searchState.totalSearches = Math.max(10, Math.round(tempVal3 * randVal));
              console.log("[SmartMode] 🎲 Re-cap sau level-up: " + searchState.totalSearches + "/" + tempVal3);
            }
          }
          await saveSettings();
          broadcastStatus();
        } else if (tempVal3 < tempVal5 || tempVal4 < tempVal6) {
          console.log("[BingAutoSearch] 📉 Re-check: Quota giảm PC=" + tempVal5 + "→" + tempVal3 + " Mobile=" + tempVal6 + "→" + tempVal4);
          searchState.settings.searchCount = tempVal3;
          searchState.settings.mobileSearchCount = tempVal4;
          searchState.totalSearches = tempVal3 > 0 ? tempVal3 : tempVal4;
          if (tempVal3 > 0 && tempVal4 > 0) {
            searchState.settings.searchMode = "both";
          } else if (tempVal3 > 0) {
            searchState.settings.searchMode = "desktop";
          } else if (tempVal4 > 0) {
            searchState.settings.searchMode = "mobile";
          }
          await saveSettings();
          broadcastStatus();
        } else {
          console.log("[BingAutoSearch] ✅ Quota không đổi (PC=" + tempVal5 + " Mobile=" + tempVal6 + ")");
        }
      }
    } catch (err) {
      console.warn("[BingAutoSearch] ⚠️ Re-check quota thất bại:", err.message);
    }
  }
  if (searchState.totalSearches === 0) {
    console.log("[BingAutoSearch] 🎉 Không còn lượt tìm kiếm nào cần chạy (0 lượt)! Hoàn tất phiên.");
    await stopSearch(true);
    return;
  }
  const tempVal2 = searchState.activeSearchMode || searchState.settings.searchMode;
  if (tempVal2 === "mobile") {
    searchState.currentPhase = "mobile";
    await clearBingSession();
    await enableMobileUA();
    console.log("[BingAutoSearch] Waiting 3s for UA rules to settle...");
    await delay(3000);
    const loginStatus = await checkBingLogin();
    if (loginStatus === "ABUSE_LOCKED" || loginStatus === "NOT_LOGGED_IN") {
      broadcastError(loginStatus === "ABUSE_LOCKED" ? "⚠️ Tài khoản bị khóa Abuse!" : "⚠️ Chưa đăng nhập!");
      stopSearch(false, true);
      chrome.storage.session.set({
        farmModeStarted: true
      });
      return;
    }
    if (!loginStatus) {
      return;
    }
    console.log("[BingAutoSearch] Warm-up: Priming Bing with mobile session...");
    try {
      const tabCreateOpts = {
        url: "https://www.bing.com/",
        active: false
      };
      const createdTab = await chrome.tabs.create(tabCreateOpts);
      await waitForTabLoad(createdTab.id);
      await delay(3000);
      try {
        await chrome.tabs.remove(createdTab.id);
      } catch (err) {}
    } catch (err) {
      console.warn("[BingAutoSearch] Warm-up failed (non-critical):", err.message);
    }
  } else {
    searchState.currentPhase = "desktop";
    await clearBingSession();
    await disableMobileUA();
    const loginStatus = await checkBingLogin();
    if (loginStatus === "ABUSE_LOCKED" || loginStatus === "NOT_LOGGED_IN") {
      broadcastError(loginStatus === "ABUSE_LOCKED" ? "⚠️ Tài khoản bị khóa Abuse!" : "⚠️ Chưa đăng nhập!");
      stopSearch(false, true);
      chrome.storage.session.set({
        farmModeStarted: true
      });
      return;
    }
    if (!loginStatus) {
      return;
    }
  }
  backupSearchState();
  broadcastStatus();
  performSearch();
}
let _cachedClaimAllPointsActionId = null;

async function getRewardsClaimAllPointsActionId(dashHtml) {
  if (_cachedClaimAllPointsActionId) {
    return _cachedClaimAllPointsActionId;
  }
  const fallbackId = "00491296f1d668ad46b65342c95cb9d72a62c1fa9d";
  try {
    const scriptSrcs = [...(dashHtml || "").matchAll(/src="(\/_next\/static\/chunks\/[^"]+)"/g)].map(m => m[1]);
    for (const src of scriptSrcs) {
      try {
        const res = await fetch("https://rewards.bing.com" + src);
        if (!res.ok) {
          continue;
        }
        const text = await res.text();
        const m = text.match(/createServerReference\)\("([0-9a-f]{40,44})"[^)]*"reportClaimAllPoints"\)/);
        if (m && m[1]) {
          _cachedClaimAllPointsActionId = m[1];
          return _cachedClaimAllPointsActionId;
        }
      } catch (err) {}
    }
  } catch (err) {}
  _cachedClaimAllPointsActionId = fallbackId;
  return _cachedClaimAllPointsActionId;
}

function parseClaimablePointsFromRsc(rscText, flyoutVm = null) {
  try {
    const pointClaimObj = extractJsonAfterKey(rscText || "", "pointClaim");
    if (pointClaimObj && typeof pointClaimObj === "object") {
      const pts = parseInt(pointClaimObj.points, 10) || 0;
      if (pts > 0) {
        return pts;
      }
    }
  } catch (err) {}
  try {
    const m = (rscText || "").match(/Ready to claim[\s\S]{0,300}?"text-pageHeader"[^}]*"children"\s*:\s*"?(\d+)"?/i);
    if (m && parseInt(m[1], 10) > 0) {
      return parseInt(m[1], 10);
    }
  } catch (err) {}
  try {
    const flyoutPts = parseInt(flyoutVm?.flyoutResult?.pointClaimCardPromotion?.attributes?.claimable_points, 10) || 0;
    if (flyoutPts > 0) {
      return flyoutPts;
    }
  } catch (err) {}
  return 0;
}

async function reportClaimAllPointsViaCdp(bingTabId, dplId, nextActionId) {
  if (!bingTabId || !nextActionId) {
    return false;
  }
  const dashUrl = "https://rewards.bing.com/dashboard";
  const exactTree = encodeURIComponent(JSON.stringify([
    "",
    {
      children: [
        "(nav)",
        {
          children: [
            "dashboard",
            {
              children: ["__PAGE__", {}]
            }
          ]
        }
      ]
    },
    null,
    null,
    16
  ]));

  const dbgTarget = {
    tabId: bingTabId
  };
  let onDbgEvent = null;
  let intercepted = false;
  try {
    await chrome.debugger.attach(dbgTarget, "1.3");
    onDbgEvent = async (source, method, params) => {
      if (source.tabId !== bingTabId) {
        return;
      }
      if (method === "Fetch.requestPaused") {
        const reqUrl = params.request?.url || "";
        if (reqUrl.includes("rewards.bing.com/dashboard") && params.request?.method === "POST") {
          intercepted = true;
          const hdrMap = {
            ...(params.request.headers || {})
          };
          hdrMap["Origin"] = "https://rewards.bing.com";
          hdrMap["Referer"] = dashUrl;
          hdrMap["Accept"] = "text/x-component";
          hdrMap["Content-Type"] = "text/plain;charset=UTF-8";
          hdrMap["Next-Action"] = nextActionId;
          hdrMap["Next-Router-State-Tree"] = exactTree;
          if (dplId) {
            hdrMap["x-deployment-id"] = dplId;
          }
          const headersArr = Object.entries(hdrMap).map(([name, value]) => ({
            name,
            value: String(value)
          }));
          await chrome.debugger.sendCommand(dbgTarget, "Fetch.continueRequest", {
            requestId: params.requestId,
            headers: headersArr
          }).catch(() => {});
        } else {
          await chrome.debugger.sendCommand(dbgTarget, "Fetch.continueRequest", {
            requestId: params.requestId
          }).catch(() => {});
        }
      }
    };
    chrome.debugger.onEvent.addListener(onDbgEvent);
    await chrome.debugger.sendCommand(dbgTarget, "Fetch.enable", {
      patterns: [{
        urlPattern: "*://rewards.bing.com/*",
        requestStage: "Request"
      }]
    });

    await chrome.scripting.executeScript({
      target: {
        tabId: bingTabId
      },
      func: async url => {
        try {
          await fetch(url, {
            method: "POST",
            mode: "no-cors",
            credentials: "include",
            headers: {
              "Content-Type": "text/plain;charset=UTF-8"
            },
            body: "[]"
          });
        } catch (err) {}
      },
      args: [dashUrl]
    });
    await delay(1200);
    return intercepted;
  } catch (err) {
    console.warn("[BingAutoSearch] ⚠️ reportClaimAllPointsViaCdp error:", err.message);
    return false;
  } finally {
    if (onDbgEvent) {
      chrome.debugger.onEvent.removeListener(onDbgEvent);
    }
    await chrome.debugger.detach(dbgTarget).catch(() => {});
  }
}

async function autoClaimBonusPoints(existingRewardsTabId) {
  let dashHtml = "";
  let dashRsc = "";
  let dplId = "";
  try {
    console.log("[BingAutoSearch] 🎁 Kiểm tra bonus points cần claim (RSC/API)...");
    const dashRes = await fetch("https://rewards.bing.com/dashboard", {
      credentials: "include",
      cache: "no-store"
    });
    if (dashRes.ok) {
      dashHtml = await dashRes.text();
      const dplMatch = dashHtml.match(/data-dpl-id="([^"]+)"/) || dashHtml.match(/\?dpl=([^"&']+)/);
      dplId = dplMatch ? dplMatch[1] : "";
      dashRsc = extractRscStreamText(dashHtml);
    }
    let claimablePoints = parseClaimablePointsFromRsc(dashRsc, null);
    if (claimablePoints <= 0) {
      const vm = await fetchFlyoutViewModel().catch(() => null);
      claimablePoints = parseClaimablePointsFromRsc(dashRsc, vm);
    }
    if (claimablePoints <= 0) {
      console.log("[BingAutoSearch] ℹ️ Không có bonus points cần claim");
      return {
        claimed: false,
        points: 0,
        dashHtml,
        dashRsc
      };
    }

    console.log("[BingAutoSearch] 🎁 Tìm thấy " + claimablePoints + " điểm pending, đang claim qua Server Action...");
    const actionId = await getRewardsClaimAllPointsActionId(dashHtml);

    let bingHelperTabId = null;
    let createdHelperTab = false;
    try {
      const existingBingTabs = await chrome.tabs.query({
        url: "*://www.bing.com/*"
      });
      const usableBingTab = existingBingTabs.find(t => t.id && t.id !== existingRewardsTabId && t.url && !t.url.includes("rewards.bing.com"));
      if (usableBingTab) {
        bingHelperTabId = usableBingTab.id;
      } else {
        const helperTab = await chrome.tabs.create({
          url: "https://www.bing.com/",
          active: false
        });
        bingHelperTabId = helperTab.id;
        createdHelperTab = true;
        await waitForTabLoad(bingHelperTabId, 10000).catch(() => {});
      }

      for (let attempt = 1; attempt <= 2; attempt++) {
        const sent = await reportClaimAllPointsViaCdp(bingHelperTabId, dplId, actionId);
        if (sent) {
          await delay(1500);
          const verifyRes = await fetch("https://rewards.bing.com/dashboard", {
            credentials: "include",
            cache: "no-store"
          }).catch(() => null);
          if (verifyRes?.ok) {
            const verifyHtml = await verifyRes.text();
            const verifyRsc = extractRscStreamText(verifyHtml);
            const remaining = parseClaimablePointsFromRsc(verifyRsc, null);
            dashHtml = verifyHtml;
            dashRsc = verifyRsc;
            if (remaining <= 0) {
              console.log("[BingAutoSearch] ✅ Claim verified thành công (" + claimablePoints + " pts)!");
              return {
                claimed: true,
                points: claimablePoints,
                dashHtml,
                dashRsc
              };
            }
          }
        }
      }
    } finally {
      if (createdHelperTab && bingHelperTabId) {
        try {
          await chrome.tabs.remove(bingHelperTabId);
        } catch (err) {}
      }
    }

    if (existingRewardsTabId) {
      try {
        const execResults = await chrome.scripting.executeScript({
          target: {
            tabId: existingRewardsTabId
          },
          func: async () => {
            const btns = document.querySelectorAll("button[aria-expanded]");
            for (const item of btns) {
              const text = item.textContent || "";
              if (text.includes("Ready to claim") || text.includes("Claim") && /\d+/.test(text)) {
                item.click();
                await new Promise(r => setTimeout(r, 800));
                const allBtns = document.querySelectorAll("button");
                for (const b of allBtns) {
                  if ((b.textContent || "").trim() === "Claim points") {
                    b.click();
                    return true;
                  }
                }
              }
            }
            return false;
          }
        });
        if (execResults?.[0]?.result) {
          await delay(2500);
          console.log("[BingAutoSearch] ✅ Đã click Claim points (DOM fallback)!");
          return {
            claimed: true,
            points: claimablePoints,
            dashHtml,
            dashRsc
          };
        }
      } catch (err) {}
    }
  } catch (err) {
    console.warn("[BingAutoSearch] ⚠️ Auto claim lỗi:", err.message);
  }
  return {
    claimed: false,
    points: 0,
    dashHtml,
    dashRsc
  };
}

async function detectCouponsViaRsc(initialRsc = "", existingRewardsTabId = null) {
  try {
    console.log("[BingAutoSearch] 🎟️ Bước 3: Quét coupon từ RSC...");
    let couponsArr = extractJsonAfterKey(initialRsc, "coupons");
    if (!Array.isArray(couponsArr)) {
      const redeemRes = await fetch("https://rewards.bing.com/redeem", {
        credentials: "include",
        cache: "no-store"
      }).catch(() => null);
      if (redeemRes?.ok) {
        const redeemHtml = await redeemRes.text();
        const redeemRsc = extractRscStreamText(redeemHtml);
        couponsArr = extractJsonAfterKey(redeemRsc, "coupons");
      }
    }
    if (!Array.isArray(couponsArr)) {
      const dashRes = await fetch("https://rewards.bing.com/dashboard", {
        credentials: "include",
        cache: "no-store"
      }).catch(() => null);
      if (dashRes?.ok) {
        const dashHtml = await dashRes.text();
        const dashRsc = extractRscStreamText(dashHtml);
        couponsArr = extractJsonAfterKey(dashRsc, "coupons");
      }
    }
    if (Array.isArray(couponsArr)) {
      const usable = couponsArr.filter(c => {
        if (!c || !(Number(c.couponValue) > 0)) {
          return false;
        }
        const st = String(c.status || "").toLowerCase();
        return st === "activated" || st === "available" || st === "refunded";
      });
      if (usable.length > 0) {
        const formatted = usable.map(c => {
          const pts = parseInt(c.couponValue, 10) || 0;
          const expRaw = String(c.expirationDate || "").trim();
          const expDate = expRaw.includes("T") ? expRaw.split("T")[0] : expRaw;
          return expDate ? pts + "pts (" + expDate + ")" : pts + "pts";
        }).join(", ");
        console.log("[BingAutoSearch] 🎟️ Coupon (RSC): " + usable.length + " cái → " + formatted);
        return formatted;
      }
      console.log("[BingAutoSearch] 🎟️ Không có coupon (RSC)");
      return "Không có";
    }
  } catch (err) {
    console.warn("[BingAutoSearch] ⚠️ Detect coupon RSC lỗi:", err.message);
  }

  if (existingRewardsTabId) {
    try {
      await chrome.tabs.update(existingRewardsTabId, {
        url: "https://rewards.bing.com/redeem/sku/000899012002"
      });
      await waitForTabLoad(existingRewardsTabId);
      await delay(2500);
      const execResults = await chrome.scripting.executeScript({
        target: {
          tabId: existingRewardsTabId
        },
        func: () => {
          const list = [];
          const elements = document.querySelectorAll("[class*=\"couponCard\"], [class*=\"drop-shadow-couponCard\"]");
          for (const item of elements) {
            const hdr = item.querySelector("[class*=\"sectionHeader\"]");
            const pts = hdr ? parseInt(hdr.textContent.replace(/[,\.]/g, "")) : 0;
            let exp = "";
            for (const m of item.querySelectorAll("[class*=\"metadata\"]")) {
              const t = (m.textContent || "").trim();
              if (t.startsWith("Expires")) {
                exp = t.replace("Expires ", "").trim();
                break;
              }
            }
            if (pts > 0) {
              list.push({
                points: pts,
                expires: exp
              });
            }
          }
          return list;
        }
      });
      const list = execResults?.[0]?.result || [];
      if (list.length > 0) {
        return list.map(item => item.points + "pts (" + item.expires + ")").join(", ");
      }
    } catch (err) {}
  }
  return "Không có";
}

async function stopSearch(isCompleted = false, hasError = false) {
  const tempVal = searchState.isRunning;
  const wasSearchOnlyRun = Boolean(searchState.isSearchOnlyRun);
  const effectiveSearchMode = searchState.activeSearchMode || searchState.settings.searchMode || "desktop";
  searchState.isRunning = false;
  searchState.isSearchOnlyRun = false;
  searchState.activeSearchMode = null;
  searchState.lastStatusText = "";
  searchState.abortSignal = !isCompleted;
  searchState.pendingKeyword = null;
  if (!tempVal && !isCompleted) {
    return;
  }
  stopKeepAlive();
  clearSearchBackup();
  try {
    await chrome.alarms.clear("nextSearch");
  } catch (err) {}
  if (searchState.tabId && !hasError) {
    try {
      await chrome.tabs.remove(searchState.tabId);
    } catch (err) {}
    searchState.tabId = null;
  }
  if (!isCompleted) {
    if (searchState.taskStatuses.searchpc?.state === "running") {
      setTaskStatus("searchpc", hasError ? "error" : "idle", hasError ? "❌ Lỗi Search PC" : "⏹ Đã dừng", false);
    }
    if (searchState.taskStatuses.searchmobile?.state === "running") {
      setTaskStatus("searchmobile", hasError ? "error" : "idle", hasError ? "❌ Lỗi Mobile" : "⏹ Đã dừng", false);
    }
    if (searchState.dailySetMainTab && !hasError) {
      try {
        await chrome.tabs.remove(searchState.dailySetMainTab);
      } catch (err) {}
      searchState.dailySetMainTab = null;
    }
    if (searchState.dailySetSpawnedTabs && searchState.dailySetSpawnedTabs.length > 0 && !hasError) {
      try {
        await chrome.tabs.remove(searchState.dailySetSpawnedTabs);
      } catch (err) {}
      searchState.dailySetSpawnedTabs = [];
    }
  } else {
    if (effectiveSearchMode === "desktop" || effectiveSearchMode === "both") {
      setTaskStatus("searchpc", "done", "✅ Đã xong", false);
    }
    if (effectiveSearchMode === "mobile" || effectiveSearchMode === "both") {
      setTaskStatus("searchmobile", "done", "✅ Đã xong", false);
    }
  }
  await disableMobileUA();
  broadcastStatus();
  if (isCompleted) {
    if (!wasSearchOnlyRun && searchState.settings.autoVisualSearch !== false && searchState.visualSearchIncomplete && !searchState.abortSignal) {
      console.log("[BingAutoSearch] 🔄 Chạy lại Visual Search bù sau khi hoàn tất tìm kiếm...");
      try {
        const retryVsRes = await doVisualSearch({
          keepTabOpen: false,
          force: true,
          bothModes: true
        });
        searchState.visualSearchStatus = retryVsRes;
        if (retryVsRes?.afterStatus?.isCurrentDayCompleted) {
          console.log("[BingAutoSearch] 🎉 Chạy lại Visual Search bù thành công!");
          searchState.visualSearchIncomplete = false;
          setTaskStatus("visualsearch", "done", "✅ Ngày " + (retryVsRes.afterStatus?.completedDays || 1) + "/7");
        } else {
          console.warn("[BingAutoSearch] ⚠️ Đã thử chạy lại Visual Search bù nhưng vẫn chưa hoàn tất streak.");
          setTaskStatus("visualsearch", "error", "❌ Chưa lên điểm");
        }
      } catch (e) {
        console.warn("[BingAutoSearch] ⚠️ Lỗi chạy lại Visual Search bù:", e.message);
      }
    }
    const vsIsComplete = Boolean(
      searchState.visualSearchStatus?.afterStatus?.isCurrentDayCompleted ||
      searchState.visualSearchStatus?.skippedBecauseCompleted
    );
    if (!wasSearchOnlyRun && !vsIsComplete && searchState.settings.autoVisualSearch !== false) {
      chrome.storage.local.set({
        lastVisualSearchFailed: true,
        lastVisualSearchDate: new Date().toDateString()
      });
      if (chrome.notifications) {
        chrome.notifications.create({
          type: "basic",
          iconUrl: "icons/icon128.png",
          title: "⚠️ Bing Visual Search: Chưa Hoàn Thành!",
          message: "Profile này chưa hoàn tất Visual Search (+5 điểm) hôm nay!\n👉 Nhấp vào trang Hoàn tất hoặc mở Popup để thử tự chạy.",
          priority: 2,
          requireInteraction: false
        });
      }
    } else if (vsIsComplete) {
      chrome.storage.local.set({
        lastVisualSearchFailed: false,
        lastVisualSearchDate: new Date().toDateString()
      });
    }

    const nowMs = Date.now();
    const tempVal2 = searchState.startTime || nowMs;
    const calcVal = Math.round((nowMs - tempVal2) / 1000);
    const tempVal3 = effectiveSearchMode;
    const tempVal4 = searchState.completedTotal;
    const tempVal5 = chrome.runtime.getManifest().version;
    if (searchState.settings.farmMode && !wasSearchOnlyRun) {
      console.log("[BingAutoSearch] 🤖 AUTO FARM MODE: Đọc điểm (" + tempVal4 + " lượt search chạy thêm) rồi đóng...");
      let strVal = "lỗi";
      let numVal = 0;
      let strVal2 = "";
      let strVal3 = "";
      try {
        console.log("[BingAutoSearch] 🔄 Bước 1: Mở dashboard để SSO login...");
        const tabCreateOpts = {
          url: "https://rewards.bing.com/",
          active: false
        };
        const createdTab = await chrome.tabs.create(tabCreateOpts);
        await waitForTabLoad(createdTab.id);
        await delay(2000);

        const claimRes = await autoClaimBonusPoints(createdTab.id);

        console.log("[BingAutoSearch] 🔄 Bước 2: Đọc điểm breakdown từ /earn...");
        const earnBreakdown = await scrapeEarnBreakdown(createdTab.id);
        if (earnBreakdown) {
          numVal = earnBreakdown.todayPoints;
          strVal2 = earnBreakdown.pcDone + "/" + earnBreakdown.pcMax;
          strVal3 = earnBreakdown.mobileDone + "/" + earnBreakdown.mobileMax;
          console.log("[BingAutoSearch] 📊 Breakdown: Today=" + numVal + " | PC=" + strVal2 + " | Mobile=" + strVal3);
        } else {
          console.warn("[BingAutoSearch] ⚠️ Breakdown scrape fail, dùng fallback API");
        }

        _detectedCoupon = await detectCouponsViaRsc(claimRes?.dashRsc || "", createdTab.id);

        try {
          await chrome.tabs.remove(createdTab.id);
        } catch (err) {}
      } catch (err) {
        console.warn("[BingAutoSearch] ⚠️ Warm-up thất bại:", err.message);
      }
      let flag = false;
      let strVal4 = "";
      for (let i = 1; i <= 5 && !flag; i++) {
        try {
          if (i > 1) {
            console.log("[BingAutoSearch] 🔄 API retry " + i + "/5...");
            await delay(3000);
          }
          const response = await fetch("https://rewards.bing.com/api/getuserinfo?type=1", {
            signal: AbortSignal.timeout(15000)
          });
          const jsonData = await response.json();
          const tempVal6 = jsonData?.dashboard?.userStatus;
          if (tempVal6) {
            const tempVal7 = tempVal6.isAccountBanned || tempVal6.isSuspended || false;
            strVal = tempVal7 ? "ban" : "OK";
            if (numVal === 0) {
              const tempVal8 = tempVal6.counters?.dailyPoint?.[0];
              numVal = tempVal8?.pointProgress || 0;
              console.log("[BingAutoSearch] 📊 Fallback dailyPoint.pointProgress: " + numVal);
            }
            const tempVal8 = tempVal6.levelInfo?.activeLevel || "";
            const tempVal9 = tempVal6.levelInfo?.activeLevelName || "";
            const calcVal2 = _cachedAccountAge !== null ? Math.floor(_cachedAccountAge) + "d" : "";
            const optionsObj = {
              available: tempVal6.availablePoints || 0,
              lifetime: tempVal6.lifetimePoints || 0,
              dailyEarned: numVal,
              pcSearch: strVal2,
              mobileSearch: strVal3,
              level: tempVal9,
              activeLevel: tempVal8,
              status: strVal,
              accountAge: calcVal2,
              userEmail: _lastKnownEmail || "",
              coupon: _detectedCoupon || ""
            };
            console.log("[BingAutoSearch] 💰 Points: " + optionsObj.available + " | Status: " + strVal + " | Today: " + numVal + " | PC: " + strVal2 + " | Mobile: " + strVal3 + " | Level: " + tempVal9);
            const tempVal10 = await sendToFarmTool(optionsObj);
            if (tempVal10) {
              console.log("[BingAutoSearch] 📊 Đã gửi điểm về Farm Tool");
            } else {
              console.warn("[BingAutoSearch] ⚠️ Gửi điểm thất bại sau 3 lần thử");
            }
            flag = true;
          } else {
            strVal = "ban";
            await sendToFarmTool({
              available: 0,
              status: "ban",
              searchProgress: 0,
              searchMax: 0
            });
            flag = true;
          }
        } catch (err) {
          strVal4 = err.message;
          console.warn("[BingAutoSearch] ⚠️ API lần " + i + "/5 thất bại: " + err.message);
        }
      }
      if (!flag) {
        console.warn("[BingAutoSearch] ❌ API thất bại sau 5 lần thử: " + strVal4);
        await sendToFarmTool({
          available: 0,
          status: "lỗi: " + strVal4,
          searchProgress: 0,
          searchMax: 0
        });
      }
      setTimeout(async () => {
        try {
          const tabs = await chrome.tabs.query({});
          const tempVal6 = tabs.map(item => item.id).filter(Boolean);
          if (tempVal6.length > 0) {
            await chrome.tabs.remove(tempVal6);
            console.log("[BingAutoSearch] 🗑️ Closed " + tempVal6.length + " tabs");
          }
        } catch (err) {}
        try {
          const windows = await chrome.windows.getAll({
            populate: false
          });
          for (const item of windows) {
            await chrome.windows.remove(item.id);
          }
        } catch (err) {}
      }, 5000);
    } else if (tempVal4 > 0 || isCompleted) {
      autoClaimBonusPoints(null).then(claimRes => {
        if (claimRes?.claimed) {
          setTaskStatus("claim", "done", "✅ +" + claimRes.points + "đ");
        } else if (claimRes && claimRes.points === 0) {
          setTaskStatus("claim", "done", "✅ 0đ chờ nhận");
        }
      }).catch(() => {});
      const vsCompletedParam = vsIsComplete ? "1" : "0";
      const vsDaysParam = searchState.visualSearchStatus?.afterStatus?.completedDays || 0;
      const vsPtsParam = searchState.visualSearchStatus?.pointsDiff || 0;
      const tempVal6 = chrome.runtime.getURL("done.html?total=" + tempVal4 + "&mode=" + tempVal3 + "&duration=" + calcVal + "&completedAt=" + nowMs + "&startedAt=" + tempVal2 + "&version=" + encodeURIComponent(tempVal5) + "&vsCompleted=" + vsCompletedParam + "&vsDays=" + vsDaysParam + "&vsPts=" + vsPtsParam);
      const tabCreateOpts = {
        url: tempVal6,
        active: true
      };
      chrome.tabs.create(tabCreateOpts);
      console.log("[BingAutoSearch] ✅ All done! " + tempVal4 + " searches in " + calcVal + "s (Visual Search: " + (vsIsComplete ? "Hoàn thành" : "Chưa hoàn thành") + ")");
      if (chrome.notifications && tempVal4 > 0) {
        const optionsObj = {
          type: "basic",
          iconUrl: "icons/icon128.png",
          title: "Nhiệm vụ hoàn tất! 🏆",
          message: "Đã cày nát " + tempVal4 + " lượt tìm kiếm trong " + calcVal + "s!\nVào kho Microsoft Rewards lụm Bạc thôi Ní ơi! 💸",
          priority: 2,
          silent: false,
          requireInteraction: false
        };
        chrome.notifications.create(optionsObj);
      }
    }
  }
}
const RTE_CLIENT_ID = "0000000040170455";
const RTE_AUTH_URL = "https://login.live.com/oauth20_authorize.srf";
const RTE_REDIRECT_URL = "https://login.live.com/oauth20_desktop.srf";
const RTE_TOKEN_URL = "https://login.microsoftonline.com/consumers/oauth2/v2.0/token";
const RTE_SCOPE = "service::prod.rewardsplatform.microsoft.com::MBI_SSL";
async function getRewardsAccessToken() {
  console.log("[ReadToEarn] 🔑 Lấy access token qua OAuth...");
  const nowMs = crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36);
  const tempVal = RTE_AUTH_URL + "?response_type=code&client_id=" + RTE_CLIENT_ID + "&redirect_uri=" + encodeURIComponent(RTE_REDIRECT_URL) + "&scope=" + encodeURIComponent(RTE_SCOPE) + "&state=" + nowMs + "&access_type=offline_access";
  return new Promise(item => {
    let tempVal2 = null;
    let flag = false;
    const timerId = setTimeout(() => {
      if (!flag) {
        flag = true;
        if (tempVal2) {
          chrome.tabs.remove(tempVal2).catch(() => {});
        }
        console.warn("[ReadToEarn] ⏰ Timeout lấy token (30s)");
        item(null);
      }
    }, 30000);
    const parsedUrl = (item2, index, sendResponse) => {
      if (item2 !== tempVal2 || !index.url) {
        return;
      }
      const tempVal3 = index.url;
      if (tempVal3.startsWith(RTE_REDIRECT_URL) && tempVal3.includes("code=")) {
        const parsedUrl2 = new URL(tempVal3);
        const tempVal4 = parsedUrl2.searchParams.get("code");
        chrome.tabs.onUpdated.removeListener(parsedUrl);
        chrome.tabs.remove(tempVal2).catch(() => {});
        clearTimeout(timerId);
        if (tempVal4 && !flag) {
          flag = true;
          exchangeCodeForToken(tempVal4).then(item3 => item(item3)).catch(() => item(null));
        } else if (!flag) {
          flag = true;
          item(null);
        }
      }
      if (tempVal3.includes("error=")) {
        chrome.tabs.onUpdated.removeListener(parsedUrl);
        chrome.tabs.remove(tempVal2).catch(() => {});
        clearTimeout(timerId);
        if (!flag) {
          flag = true;
          item(null);
        }
      }
    };
    chrome.tabs.onUpdated.addListener(parsedUrl);
    const tabCreateOpts = {
      url: tempVal,
      active: false
    };
    chrome.tabs.create(tabCreateOpts).then(item2 => {
      tempVal2 = item2.id;
    }).catch(() => {
      clearTimeout(timerId);
      if (!flag) {
        flag = true;
        item(null);
      }
    });
  });
}
async function exchangeCodeForToken(authCode) {
  const searchParams = new URLSearchParams();
  searchParams.append("grant_type", "authorization_code");
  searchParams.append("client_id", RTE_CLIENT_ID);
  searchParams.append("code", authCode);
  searchParams.append("redirect_uri", RTE_REDIRECT_URL);
  const response = await fetchWithLagGuard(RTE_TOKEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: searchParams.toString()
  }, {
    label: "TokenExchange",
    timeoutMs: 15000
  });
  if (!response || !response.ok) {
    console.error("[ReadToEarn] ❌ Token exchange failed:", response ? response.status : "user stopped");
    return null;
  }
  const jsonData = await response.json();
  console.log("[ReadToEarn] ✅ Got access token");
  return jsonData.access_token;
}
async function injectToast(tabId, toastText, durationMs = 5000) {
  searchState.lastStatusText = toastText || "";
  broadcastStatus();
  let targetTabId = tabId;
  if (targetTabId) {
    try {
      const tabInfo = await chrome.tabs.get(targetTabId);
      if (tabInfo?.url && tabInfo.url.includes("rewards.bing.com")) {
        const altTabId = await findToastTab();
        if (altTabId && altTabId !== targetTabId) {
          targetTabId = altTabId;
        }
      }
    } catch (err) {}
  } else {
    targetTabId = await findToastTab();
  }
  if (!targetTabId) {
    return;
  }
  try {
    const tabInfo = await chrome.tabs.get(targetTabId);
    if (tabInfo?.url && /\.(bing|microsoft|live)\.com/i.test(tabInfo.url)) {
      await sendTabMessage(targetTabId, {
        action: "SHOW_TOAST",
        text: toastText,
        duration: durationMs
      });
      return;
    }
  } catch (err) {}
  try {
    const debugTarget = {
      tabId: targetTabId
    };
    await chrome.scripting.executeScript({
      target: debugTarget,
      func: (item, index) => {
        let element = document.getElementById("bing-auto-toast");
        if (!element) {
          element = document.createElement("div");
          element.id = "bing-auto-toast";
          element.style.cssText = "position:fixed;top:20px;right:20px;z-index:999999;background:rgba(30,30,30,0.95);color:#fff;padding:12px 20px;border-radius:10px;font:14px/1.4 system-ui,sans-serif;box-shadow:0 4px 24px rgba(0,0,0,0.3);backdrop-filter:blur(8px);transition:opacity 0.3s;max-width:400px;";
          document.body.appendChild(element);
        }
        element.textContent = item;
        element.style.opacity = "1";
        if (element._timer) {
          clearTimeout(element._timer);
        }
        if (index > 0) {
          element._timer = setTimeout(() => {
            element.style.opacity = "0";
            setTimeout(() => element.remove(), 300);
          }, index);
        }
      },
      args: [toastText, durationMs]
    });
  } catch (err) {}
}
async function findToastTab() {
  try {
    const optionsObj = {
      url: "*://*.bing.com/*"
    };
    const tabs = await chrome.tabs.query(optionsObj);
    if (tabs.length > 0) {
      const scriptableTab = tabs.find(t => t.url && !t.url.includes("rewards.bing.com"));
      return scriptableTab ? scriptableTab.id : tabs[0].id;
    }
    const [elem1] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });
    if (elem1?.id) {
      return elem1.id;
    }
  } catch (err) {}
  return null;
}
const BING_APP_UA = "Bing/33.1.440416003 (com.microsoft.bing; build:440416003; iOS 18.2) Alamofire/5.11.2";
async function enableBingAppUA() {
  try {
    const optionsObj = {
      type: "modifyHeaders",
      requestHeaders: [{
        header: "User-Agent",
        operation: "set",
        value: BING_APP_UA
      }]
    };
    const optionsObj2 = {
      requestDomains: ["prod.rewardsplatform.microsoft.com"],
      resourceTypes: ["xmlhttprequest"]
    };
    const optionsObj3 = {
      removeRuleIds: [CHECKIN_UA_RULE_ID],
      addRules: [{
        id: CHECKIN_UA_RULE_ID,
        priority: 2,
        action: optionsObj,
        condition: optionsObj2
      }]
    };
    await chrome.declarativeNetRequest.updateDynamicRules(optionsObj3);
  } catch (err) {
    console.warn("[BingAppUA] ⚠️ Không set được UA rule:", err.message);
  }
}
async function disableBingAppUA() {
  try {
    const optionsObj = {
      removeRuleIds: [CHECKIN_UA_RULE_ID]
    };
    await chrome.declarativeNetRequest.updateDynamicRules(optionsObj);
  } catch (err) {}
}
function getDeviceTimezone() {
  const dateObj = new Date().getTimezoneOffset();
  const tempVal = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const tempVal2 = navigator.languages || [navigator.language || ""];
  const tempVal3 = tempVal2.find(item => item.includes("-"));
  const tempVal4 = tempVal3 ? tempVal3.split("-").pop().toLowerCase() : "";
  const optionsObj = {
    tzOffset: dateObj,
    tzName: tempVal,
    tzCountry: tempVal4
  };
  return optionsObj;
}
async function getIPCountry() {
  const optionsObj = {
    url: "https://ipapi.co/json/",
    field: "country_code"
  };
  const optionsObj2 = {
    url: "http://ip-api.com/json/?fields=countryCode",
    field: "countryCode"
  };
  const optionsObj3 = {
    url: "https://ipwho.is/",
    field: "country_code"
  };
  const list = [optionsObj, optionsObj2, optionsObj3];
  for (const item of list) {
    try {
      const response = await fetch(item.url, {
        signal: AbortSignal.timeout(5000)
      });
      const jsonData = await response.json();
      const tempVal = jsonData[item.field];
      if (tempVal) {
        return tempVal.toLowerCase();
      }
    } catch (err) {}
  }
  return "";
}
async function waitForNetwork(contextLabel = "Network") {
  console.warn("[" + contextLabel + "] 🌐 Mạng đứt kéo dài — chờ mạng hồi (ping Bing mỗi 30s)...");
  while (!searchState.abortSignal) {
    await delay(30000);
    try {
      const response = await fetch("https://www.bing.com/favicon.ico", {
        method: "HEAD",
        cache: "no-store",
        signal: AbortSignal.timeout(10000)
      });
      if (response.ok) {
        console.log("[" + contextLabel + "] ✅ Mạng đã hồi!");
        return true;
      }
    } catch (err) {
      console.warn("[" + contextLabel + "] 🌐 Mạng vẫn đứt, chờ thêm 30s...");
    }
  }
  return false;
}
async function fetchWithLagGuard(url, fetchOptions = {}, {
  label = "fetch",
  timeoutMs = 15000
} = {}) {
  while (!searchState.abortSignal) {
    const optionsObj = {
      label: label,
      timeoutMs: timeoutMs
    };
    const response = await fetchWithRetry(url, fetchOptions, optionsObj);
    if (response) {
      return response;
    }
    const tempVal = await waitForNetwork(label);
    if (!tempVal) {
      return null;
    }
  }
  return null;
}
async function fetchWithRetry(url, fetchOptions = {}, {
  maxAttempts = 3,
  backoff = [3000, 8000, 15000],
  timeoutMs = 15000,
  label = "fetch"
} = {}) {
  for (let i = 1; i <= maxAttempts; i++) {
    if (searchState.abortSignal) {
      console.log("[" + label + "] Abort signal → hủy retry.");
      return null;
    }
    try {
      const response = await fetch(url, {
        ...fetchOptions,
        signal: AbortSignal.timeout(timeoutMs)
      });
      if (response.status >= 500 && response.status < 600 && i < maxAttempts) {
        console.warn("[" + label + "] ⚠️ HTTP " + response.status + " (attempt " + i + "/" + maxAttempts + ") — retry sau " + backoff[i - 1] / 1000 + "s...");
        await delay(backoff[i - 1]);
        continue;
      }
      return response;
    } catch (err) {
      const tempVal = i === maxAttempts;
      console.warn("[" + label + "] ⚠️ Network error (attempt " + i + "/" + maxAttempts + "): " + err.message + (tempVal ? " — bỏ cuộc." : " — retry sau " + backoff[i - 1] / 1000 + "s..."));
      if (tempVal) {
        return null;
      }
      await delay(backoff[i - 1]);
    }
  }
  return null;
}
async function postRewardsActivity(accessToken, activityBody, countryCode) {
  const {
    tzOffset,
    tzName
  } = getDeviceTimezone();
  return fetchWithLagGuard("https://prod.rewardsplatform.microsoft.com/dapi/me/activities", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + accessToken,
      "Content-Type": "application/json",
      "X-Rewards-Country": countryCode,
      "X-Rewards-Language": "en",
      "X-Rewards-ismobile": "true",
      "X-Rewards-TimeZone": tzName,
      "X-Rewards-TimeZoneOffset": String(tzOffset)
    },
    body: JSON.stringify(activityBody)
  }, {
    label: "postRewardsActivity",
    timeoutMs: 20000
  });
}
let _cachedAccountAge = null;
let _cachedAccountAgeTime = 0;
let _lastKnownToken = null;
let _lastKnownEmail = null;
let _detectedCoupon = "";
async function getAccountAge(accessToken, countryCode) {
  if (_cachedAccountAge !== null && Date.now() - _cachedAccountAgeTime < 86400000) {
    return _cachedAccountAge;
  }
  try {
    const {
      tzName
    } = getDeviceTimezone();
    const response = await fetchWithLagGuard("https://prod.rewardsplatform.microsoft.com/dapi/me", {
      headers: {
        Authorization: "Bearer " + accessToken,
        "X-Rewards-Language": "en",
        "X-Rewards-ismobile": "true",
        "X-Rewards-TimeZone": tzName
      }
    }, {
      label: "SmartMode/getAge",
      timeoutMs: 10000
    });
    if (response && response.ok) {
      const jsonData = await response.json();
      const tempVal = jsonData.response?.profile?.attributes?.created;
      if (tempVal) {
        const dateObj = new Date(tempVal);
        if (!isNaN(dateObj.getTime()) && dateObj < new Date()) {
          const nowMs = (Date.now() - dateObj.getTime()) / 86400000;
          if (nowMs < 1) {
            console.log("[SmartMode] Tier 1: created=" + tempVal + ", age=" + nowMs.toFixed(1) + "d — quá mới, có thể first enrollment. Fallback Tier 2...");
          } else {
            console.log("[SmartMode] Tier 1 OK: created=" + tempVal + ", age=" + nowMs.toFixed(1) + " days");
            _cachedAccountAge = nowMs;
            _cachedAccountAgeTime = Date.now();
            return nowMs;
          }
        }
      }
    }
  } catch (err) {
    console.warn("[SmartMode] Tier 1 failed:", err.message);
  }
  try {
    const tempVal = countryCode ? await hashEmail(countryCode) : "unknown";
    const tempVal2 = "accFirstSeen_" + tempVal;
    const storageData = await chrome.storage.local.get([tempVal2]);
    if (storageData[tempVal2]) {
      const nowMs = (Date.now() - storageData[tempVal2]) / 86400000;
      console.log("[SmartMode] Tier 2: firstSeen=" + new Date(storageData[tempVal2]).toISOString() + ", age=" + nowMs.toFixed(1) + " days");
      _cachedAccountAge = nowMs;
      _cachedAccountAgeTime = Date.now();
      return nowMs;
    } else {
      await chrome.storage.local.set({
        [tempVal2]: Date.now()
      });
      console.log("[SmartMode] Tier 2: First time seeing this acc, saved firstSeen. age=0");
      _cachedAccountAge = 0;
      _cachedAccountAgeTime = Date.now();
      return 0;
    }
  } catch (err) {
    console.warn("[SmartMode] Tier 2 failed:", err.message);
  }
  return 0;
}
async function hashEmail(email) {
  const tempVal = new TextEncoder().encode(email.toLowerCase().trim());
  const tempVal2 = await crypto.subtle.digest("SHA-256", tempVal);
  return Array.from(new Uint8Array(tempVal2)).map(item => item.toString(16).padStart(2, "0")).join("").substring(0, 16);
}
async function getValidRewardsAccessToken(forceRefresh = false) {
  if (!forceRefresh && _lastKnownToken) {
    try {
      const payload = JSON.parse(atob(_lastKnownToken.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
      if (!payload.exp || payload.exp * 1000 > Date.now() + 120000) {
        return _lastKnownToken;
      }
    } catch (err) {}
  }
  let token = null;
  for (let i = 1; i <= 3; i++) {
    if (searchState.abortSignal) {
      break;
    }
    token = await getRewardsAccessToken();
    if (token) {
      break;
    }
    if (i < 3 && !searchState.abortSignal) {
      await delay(3000);
    }
  }
  if (token) {
    _lastKnownToken = token;
    try {
      const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
      _lastKnownEmail = payload.upn || payload.preferred_username || payload.email || _lastKnownEmail;
    } catch (err) {}
  }
  return token;
}

async function doDailyCheckInAPI(existingToken) {
  console.log("[DailyCheckIn] 📅 Bắt đầu Daily Check-In qua API...");
  chrome.action.setBadgeText({
    text: "📅"
  }).catch(() => {});
  chrome.action.setBadgeBackgroundColor({
    color: "#4CAF50"
  }).catch(() => {});
  searchState.lastStatusText = "📅 Đang Check-In...";
  broadcastStatus();
  try {
    await enableBingAppUA();
    const {
      tzName
    } = getDeviceTimezone();
    const response = await fetchWithLagGuard("https://prod.rewardsplatform.microsoft.com/dapi/me", {
      headers: {
        Authorization: "Bearer " + existingToken,
        "X-Rewards-Language": "en",
        "X-Rewards-ismobile": "true",
        "X-Rewards-TimeZone": tzName
      }
    }, {
      label: "DailyCheckIn/me",
      timeoutMs: 15000
    });
    if (!response || !response.ok) {
      const statusCode = response ? response.status : 0;
      console.error("[DailyCheckIn] ❌ Không lấy được user data:", statusCode || "user stopped");
      await disableBingAppUA();
      return {
        success: false,
        earnedPoints: 0,
        statusCode,
        error: statusCode ? "HTTP " + statusCode : "Đã hủy"
      };
    }
    const jsonData = await response.json();
    const tempVal = (jsonData.response?.country || "us").toLowerCase();
    const countryCode = await getIPCountry();
    const tempVal2 = countryCode || tempVal || "us";
    const tempVal3 = jsonData.response?.balance ?? 0;
    console.log("[DailyCheckIn] 🌍 Profile: " + tempVal + " | IP Country: " + countryCode + " | Using: " + tempVal2 + " | Balance: " + tempVal3);
    console.log("[DailyCheckIn] 🔄 Thử type 101...");
    const nowMs = {
      amount: 1,
      country: tempVal2,
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2),
      type: 101,
      attributes: {
        offerid: "Gamification_Sapphire_DailyCheckIn"
      }
    };
    const tempVal4 = await postRewardsActivity(existingToken, nowMs, tempVal2);
    if (tempVal4 && tempVal4.ok) {
      const jsonData2 = await tempVal4.json();
      const tempVal5 = jsonData2.response?.balance ?? tempVal3;
      const tempVal6 = tempVal5 - tempVal3;
      if (tempVal6 > 0) {
        console.log("[DailyCheckIn] ✅ Check-in type 101 thành công! +" + tempVal6 + " pts");
        chrome.action.setBadgeText({
          text: "✅"
        }).catch(() => {});
        await disableBingAppUA();
        return {
          success: true,
          earnedPoints: tempVal6,
          balance: tempVal5,
          alreadyDone: false
        };
      }
    }
    if (!tempVal4) {
      console.log("[DailyCheckIn] ⏹️ User dừng giữa chừng — bỏ check-in.");
      await disableBingAppUA();
      return {
        success: false,
        earnedPoints: 0,
        error: "Đã dừng"
      };
    }
    console.log("[DailyCheckIn] 🔄 Type 101 không có điểm, thử type 103...");
    const nowMs2 = {
      amount: 1,
      country: tempVal2,
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2),
      type: 103,
      attributes: {
        offerid: "Gamification_Sapphire_DailyCheckIn"
      }
    };
    const tempVal5 = await postRewardsActivity(existingToken, nowMs2, tempVal2);
    if (tempVal5 && tempVal5.ok) {
      const jsonData2 = await tempVal5.json();
      const tempVal6 = jsonData2.response?.balance ?? tempVal3;
      const tempVal7 = tempVal6 - tempVal3;
      if (tempVal7 > 0) {
        console.log("[DailyCheckIn] ✅ Check-in type 103 thành công! +" + tempVal7 + " pts");
      } else {
        console.log("[DailyCheckIn] ✅ Đã check-in rồi hôm nay (cả 101 + 103 đều 0 pts)");
      }
      chrome.action.setBadgeText({
        text: "✅"
      }).catch(() => {});
      await disableBingAppUA();
      return {
        success: true,
        earnedPoints: Math.max(0, tempVal7),
        balance: tempVal6,
        alreadyDone: tempVal7 <= 0
      };
    }
    const failStatus = tempVal5 ? tempVal5.status : 0;
    console.warn("[DailyCheckIn] ⚠️ Check-in type 103 failed:", failStatus || "user stopped");
    if (tempVal4.ok) {
      chrome.action.setBadgeText({
        text: "✅"
      }).catch(() => {});
      await disableBingAppUA();
      return {
        success: true,
        earnedPoints: 0,
        balance: tempVal3,
        alreadyDone: true
      };
    }
    await disableBingAppUA();
    return {
      success: false,
      earnedPoints: 0,
      statusCode: failStatus,
      error: failStatus ? "HTTP " + failStatus : "Lỗi kết nối"
    };
  } catch (err) {
    console.error("[DailyCheckIn] ❌ Lỗi:", err.message);
    chrome.action.setBadgeText({
      text: "❌"
    }).catch(() => {});
    await disableBingAppUA();
    return {
      success: false,
      earnedPoints: 0,
      error: err.message
    };
  }
}

async function doReadToEarnAPI(existingToken, checkInBalance = null) {
  console.log("[ReadToEarn] 📖 Bắt đầu đọc báo qua API...");
  chrome.action.setBadgeText({
    text: "📰"
  }).catch(() => {});
  chrome.action.setBadgeBackgroundColor({
    color: "#FF9800"
  }).catch(() => {});
  searchState.lastStatusText = "📰 Đang kết nối đọc báo...";
  broadcastStatus();
  try {
    await enableBingAppUA();
    const randVal = 1500 + Math.floor(Math.random() * 1500);
    await delay(randVal);
    const {
      tzName
    } = getDeviceTimezone();
    const response = await fetchWithLagGuard("https://prod.rewardsplatform.microsoft.com/dapi/me", {
      headers: {
        Authorization: "Bearer " + existingToken,
        "X-Rewards-Language": "en",
        "X-Rewards-ismobile": "true",
        "X-Rewards-TimeZone": tzName
      }
    }, {
      label: "ReadToEarn/me",
      timeoutMs: 15000
    });
    if (!response || !response.ok) {
      const statusCode = response ? response.status : 0;
      console.error("[ReadToEarn] ❌ Không lấy được user data:", statusCode || "user stopped");
      await disableBingAppUA();
      return {
        success: false,
        earnedPoints: 0,
        articlesRead: 0,
        statusCode,
        error: statusCode ? "HTTP " + statusCode : "Đã dừng"
      };
    }
    const jsonData = await response.json();
    let tempVal = jsonData.response?.balance ?? 0;
    const tempVal2 = (jsonData.response?.country || "us").toLowerCase();
    const countryCode = await getIPCountry();
    const tempVal3 = countryCode || tempVal2 || "us";
    console.log("[ReadToEarn] 💰 Balance: " + tempVal + " | Profile: " + tempVal2 + " | IP: " + countryCode + " | Using: " + tempVal3);
    const numVal = 10;
    let numVal2 = 0;
    let articlesRead = 0;
    let reachedLimit = false;
    let stopError = "";
    for (let i = 0; i < numVal; i++) {
      if (searchState.abortSignal) {
        console.log("[ReadToEarn] ⏹️ Nhận lệnh dừng, ngắt đọc báo.");
        break;
      }
      const nowMs = {
        amount: 1,
        country: tempVal3,
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2),
        type: 101,
        attributes: {
          offerid: "ENUS_readarticle3_30points"
        }
      };
      try {
        const tempVal4 = await postRewardsActivity(existingToken, nowMs, tempVal3);
        if (!tempVal4) {
          console.log("[ReadToEarn] ⏹️ User dừng giữa lúc chờ mạng.");
          stopError = "Đã dừng";
          break;
        }
        if (!tempVal4.ok) {
          console.warn("[ReadToEarn] ⚠️ Article " + (i + 1) + " failed: " + tempVal4.status + " — dừng vòng.");
          stopError = "HTTP " + tempVal4.status;
          break;
        }
        const jsonData2 = await tempVal4.json();
        const tempVal5 = jsonData2.response?.balance ?? tempVal;
        if (tempVal5 === tempVal) {
          console.log("[ReadToEarn] 📰 Đã đọc hết bài hoặc đạt giới hạn ngày (sau " + i + " bài)");
          reachedLimit = true;
          break;
        }
        const tempVal6 = tempVal5 - tempVal;
        numVal2 += tempVal6;
        articlesRead++;
        console.log("[ReadToEarn] 📰 Đọc bài " + (i + 1) + "/" + numVal + " | +" + tempVal6 + " pts | Balance: " + tempVal5);
        chrome.action.setBadgeText({
          text: "" + (i + 1)
        }).catch(() => {});
        searchState.lastStatusText = "📰 Đọc bài " + (i + 1) + "/" + numVal + " (+" + numVal2 + " pts)";
        setTaskStatus("readtoearn", "running", "⏳ Bài " + (i + 1) + "/" + numVal + " (+" + numVal2 + "đ)");
        if (checkInBalance) {
          injectToast(checkInBalance, "📰 Đọc bài " + (i + 1) + "/" + numVal + " | +" + numVal2 + " pts", 0).catch(() => {});
        }
        tempVal = tempVal5;
        if (i < numVal - 1 && !searchState.abortSignal) {
          const randVal2 = 7000 + Math.floor(Math.random() * 8000);
          const randVal3 = Math.floor(Math.random() * 2000) - 1000;
          await delay(Math.max(5000, randVal2 + randVal3));
        }
      } catch (err) {
        console.warn("[ReadToEarn] ⚠️ Error article " + (i + 1) + ":", err.message);
        stopError = err.message;
        break;
      }
    }
    console.log("[ReadToEarn] ✅ Hoàn thành Read to Earn! Tổng: +" + numVal2 + " pts | Balance: " + tempVal);
    chrome.action.setBadgeText({
      text: ""
    }).catch(() => {});
    await disableBingAppUA();
    const ok = !searchState.abortSignal && !stopError && (reachedLimit || articlesRead >= numVal);
    return {
      success: ok,
      earnedPoints: numVal2,
      articlesRead,
      reachedLimit,
      balance: tempVal,
      error: stopError || ""
    };
  } catch (err) {
    console.error("[ReadToEarn] ❌ Lỗi:", err.message);
    chrome.action.setBadgeText({
      text: ""
    }).catch(() => {});
    await disableBingAppUA();
    return {
      success: false,
      earnedPoints: 0,
      articlesRead: 0,
      error: err.message
    };
  }
}
let _cachedReportActivityActionId = null;

function parseQuestRsc(qRsc) {
  const statusMatch = (qRsc || "").match(/"children"\s*:\s*"(\d+)\/(\d+)\s+tasks"/i);
  const doneCount = statusMatch ? parseInt(statusMatch[1], 10) : 0;
  const totalCount = statusMatch ? parseInt(statusMatch[2], 10) : 0;
  const ogTitleMatch = (qRsc || "").match(/"og:title"\s*,\s*"content"\s*:\s*"([^"]+)"/);
  const title = ogTitleMatch ? ogTitleMatch[1].replace(/\s*[–-]\s*Microsoft Rewards$/i, "").trim() : "";
  const activities = [];
  const seen = new Set();
  const objMatches = (qRsc || "").match(/\{[^{}]*"offerId"\s*:\s*"[^"]+"[^{}]*\}/g) || [];
  for (const rawObj of objMatches) {
    try {
      const parsed = JSON.parse(rawObj);
      if (parsed?.offerId && (parsed.href || parsed.destination) && !seen.has(parsed.offerId)) {
        seen.add(parsed.offerId);
        const href = parsed.href || parsed.destination || "";
        activities.push({
          offerId: parsed.offerId,
          hash: parsed.hash || "",
          href: href,
          linkText: parsed.linkText || parsed.title || parsed.offerId,
          ariaLabel: parsed.ariaLabel || "",
          isCompleted: Boolean(parsed.isCompleted),
          isLocked: Boolean(parsed.isLocked)
        });
      }
    } catch (err) {}
  }
  activities.sort((a, b) => {
    const ma = a.offerId.match(/pcchild(\d+)/i);
    const mb = b.offerId.match(/pcchild(\d+)/i);
    if (ma && mb) {
      return parseInt(ma[1], 10) - parseInt(mb[1], 10);
    }
    return 0;
  });
  return {
    title,
    doneCount,
    totalCount,
    activities
  };
}

async function getRewardsReportActivityActionId(questHtml) {
  if (_cachedReportActivityActionId) {
    return _cachedReportActivityActionId;
  }
  const fallbackId = "707e6eb15bdfdd5fba193f0a77e934f7018faf87ce";
  try {
    const scriptSrcs = [...(questHtml || "").matchAll(/src="(\/_next\/static\/chunks\/[^"]+)"/g)].map(m => m[1]);
    for (const src of scriptSrcs) {
      if (searchState.abortSignal) {
        break;
      }
      try {
        const res = await fetch("https://rewards.bing.com" + src);
        if (!res.ok) {
          continue;
        }
        const text = await res.text();
        const m = text.match(/createServerReference\)\("([0-9a-f]{40,44})"[^)]*"reportActivity"\)/);
        if (m && m[1]) {
          _cachedReportActivityActionId = m[1];
          return _cachedReportActivityActionId;
        }
      } catch (err) {}
    }
  } catch (err) {}
  _cachedReportActivityActionId = fallbackId;
  return _cachedReportActivityActionId;
}

async function reportQuestActivityViaCdp(bingTabId, questId, questUrl, dplId, nextActionId, act) {
  if (!bingTabId || !act?.hash || !act?.offerId) {
    return false;
  }
  const exactTree = encodeURIComponent(JSON.stringify([
    "",
    {
      children: [
        "(nav)",
        {
          children: [
            "earn",
            {
              children: [
                "quest",
                {
                  children: [
                    ["questId", questId, "d", null],
                    {
                      children: ["__PAGE__", {}]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    null,
    null,
    16
  ]));

  const bodyStr = JSON.stringify([
    act.hash,
    11,
    {
      offerid: act.offerId,
      isPromotional: "$undefined",
      timezoneOffset: new Date().getTimezoneOffset().toString()
    }
  ]);

  const dbgTarget = {
    tabId: bingTabId
  };
  let onDbgEvent = null;
  let intercepted = false;
  try {
    await chrome.debugger.attach(dbgTarget, "1.3");
    onDbgEvent = async (source, method, params) => {
      if (source.tabId !== bingTabId) {
        return;
      }
      if (method === "Fetch.requestPaused") {
        const reqUrl = params.request?.url || "";
        if (reqUrl.includes("rewards.bing.com/earn/quest/") && params.request?.method === "POST") {
          intercepted = true;
          const hdrMap = {
            ...(params.request.headers || {})
          };
          hdrMap["Origin"] = "https://rewards.bing.com";
          hdrMap["Referer"] = questUrl;
          hdrMap["Accept"] = "text/x-component";
          hdrMap["Content-Type"] = "text/plain;charset=UTF-8";
          hdrMap["Next-Action"] = nextActionId;
          hdrMap["Next-Router-State-Tree"] = exactTree;
          if (dplId) {
            hdrMap["x-deployment-id"] = dplId;
          }
          const headersArr = Object.entries(hdrMap).map(([name, value]) => ({
            name,
            value: String(value)
          }));
          await chrome.debugger.sendCommand(dbgTarget, "Fetch.continueRequest", {
            requestId: params.requestId,
            headers: headersArr
          }).catch(() => {});
        } else {
          await chrome.debugger.sendCommand(dbgTarget, "Fetch.continueRequest", {
            requestId: params.requestId
          }).catch(() => {});
        }
      }
    };
    chrome.debugger.onEvent.addListener(onDbgEvent);
    await chrome.debugger.sendCommand(dbgTarget, "Fetch.enable", {
      patterns: [{
        urlPattern: "*://rewards.bing.com/*",
        requestStage: "Request"
      }]
    });

    await chrome.scripting.executeScript({
      target: {
        tabId: bingTabId
      },
      func: async (url, body) => {
        try {
          await fetch(url, {
            method: "POST",
            mode: "no-cors",
            credentials: "include",
            headers: {
              "Content-Type": "text/plain;charset=UTF-8"
            },
            body
          });
        } catch (err) {}
      },
      args: [questUrl, bodyStr]
    });
    await delay(1000);
    return intercepted;
  } catch (err) {
    console.warn("[BingAutoSearch] ⚠️ reportQuestActivityViaCdp error [" + act.offerId + "]:", err.message);
    return false;
  } finally {
    if (onDbgEvent) {
      chrome.debugger.onEvent.removeListener(onDbgEvent);
    }
    await chrome.debugger.detach(dbgTarget).catch(() => {});
  }
}

async function collectAndRunQuestsViaApi(createdTabId, spawnedTabsList, initialQuestIds = []) {
  let totalClicked = 0;
  const questIds = [];
  const seenQuestIds = new Set();
  const addQuestId = qId => {
    const cleanId = (qId || "").trim();
    if (cleanId && !seenQuestIds.has(cleanId)) {
      seenQuestIds.add(cleanId);
      questIds.push(cleanId);
    }
  };
  for (const id of initialQuestIds) {
    addQuestId(id);
  }

  try {
    const earnRes = await fetch("https://rewards.bing.com/earn", {
      credentials: "include",
      cache: "no-store"
    });
    if (earnRes.ok) {
      const earnHtml = await earnRes.text();
      const earnRsc = extractRscStreamText(earnHtml);
      const qRegex = /\/earn\/quest\/([A-Za-z0-9_.-]+)/g;
      let m;
      while ((m = qRegex.exec(earnHtml + "\n" + earnRsc)) !== null) {
        addQuestId(m[1]);
      }
    }
  } catch (err) {}

  if (questIds.length === 0) {
    return {
      clicked: 0,
      earnedPoints: 0,
      questSummaries: [],
      summaryText: "✅ Không có Quest"
    };
  }

  console.log("[BingAutoSearch] 🎯 Tìm thấy " + questIds.length + " Quest trong Earn:", questIds.join(", "));
  const questSummaries = [];

  const removeTabCleanly = async tabId => {
    if (!tabId) {
      return;
    }
    try {
      await chrome.tabs.remove(tabId);
    } catch (err) {}
    if (Array.isArray(spawnedTabsList)) {
      const spIdx = spawnedTabsList.indexOf(tabId);
      if (spIdx !== -1) {
        spawnedTabsList.splice(spIdx, 1);
      }
    }
  };

  let bingHelperTabId = null;
  let createdHelperTab = false;
  try {
    const existingBingTabs = await chrome.tabs.query({
      url: "*://www.bing.com/*"
    });
    const usableBingTab = existingBingTabs.find(t => t.id && t.id !== createdTabId && t.url && !t.url.includes("rewards.bing.com"));
    if (usableBingTab) {
      bingHelperTabId = usableBingTab.id;
    } else {
      const helperTab = await chrome.tabs.create({
        url: "https://www.bing.com/",
        active: false
      });
      bingHelperTabId = helperTab.id;
      createdHelperTab = true;
      await waitForTabLoad(bingHelperTabId, 10000).catch(() => {});
    }

    for (const qId of questIds) {
      if (searchState.abortSignal) {
        break;
      }
      const questUrl = "https://rewards.bing.com/earn/quest/" + qId;
      const fetchQuestState = async () => {
        const qRes = await fetch(questUrl, {
          credentials: "include",
          cache: "no-store"
        });
        if (!qRes.ok) {
          return null;
        }
        const qHtml = await qRes.text();
        const dplMatch = qHtml.match(/data-dpl-id="([^"]+)"/) || qHtml.match(/\?dpl=([^"&']+)/);
        const dplId = dplMatch ? dplMatch[1] : "";
        const qRsc = extractRscStreamText(qHtml);
        return {
          qHtml,
          dplId,
          ...parseQuestRsc(qRsc)
        };
      };

      let state = await fetchQuestState();
      if (!state) {
        continue;
      }

      if (state.totalCount > 0 && state.doneCount >= state.totalCount) {
        console.log("[BingAutoSearch] ✅ Quest [" + qId + "] (" + state.doneCount + "/" + state.totalCount + " tasks) đã hoàn thành — skip.");
        questSummaries.push({
          questId: qId,
          doneCount: state.doneCount,
          totalCount: state.totalCount
        });
        continue;
      }

      const initialUnlocked = state.activities.filter(a => !a.isCompleted && !a.isLocked);
      if (initialUnlocked.length === 0) {
        const lockedCnt = state.activities.filter(a => a.isLocked).length;
        console.log("[BingAutoSearch] ⏭️ Quest [" + qId + "] (" + state.doneCount + "/" + state.totalCount + " tasks): Chưa có phần nào mở (đang khóa " + lockedCnt + " phần 🔒) — skip.");
        questSummaries.push({
          questId: qId,
          doneCount: state.doneCount,
          totalCount: state.totalCount
        });
        continue;
      }

      if (createdTabId) {
        try {
          await chrome.tabs.update(createdTabId, {
            url: questUrl
          });
          await waitForTabLoad(createdTabId, 8000).catch(() => {});
        } catch (err) {}
      }

      const nextActionId = await getRewardsReportActivityActionId(state.qHtml);
      const attemptedOfferIds = new Set();

      for (let step = 1; step <= 15; step++) {
        if (searchState.abortSignal) {
          break;
        }
        const unlockedPending = state.activities.filter(a => !a.isCompleted && !a.isLocked && !attemptedOfferIds.has(a.offerId));
        if (unlockedPending.length === 0) {
          const remainingLocked = state.activities.filter(a => !a.isCompleted && a.isLocked).length;
          console.log("[BingAutoSearch] ⏭️ Quest [" + qId + "] (" + state.doneCount + "/" + state.totalCount + " tasks): Không còn phần nào đang mở (còn " + remainingLocked + " phần chưa mở 🔒) — chuyển sang Quest tiếp theo.");
          break;
        }

        const act = unlockedPending[0];
        attemptedOfferIds.add(act.offerId);
        const prevDone = state.doneCount;

        console.log("[BingAutoSearch] 🎯 Quest [" + qId + "] (Bước " + step + ", " + state.doneCount + "/" + state.totalCount + "): Ấn vào phần đã mở \"" + act.linkText + "\" (" + act.offerId + ")...");
        chrome.action.setBadgeText({
          text: "🎯" + (state.doneCount + 1)
        }).catch(() => {});
        setTaskStatus("quest", "running", "⏳ Mốc " + (state.doneCount + 1) + "/" + (state.totalCount || "?"));
        await injectToast(createdTabId, "🎯 Quest: Đang làm \"" + act.linkText + "\" (" + state.doneCount + "/" + state.totalCount + ")...", 6000).catch(() => {});

        await reportQuestActivityViaCdp(bingHelperTabId, qId, questUrl, state.dplId, nextActionId, act);

        const dest = (act.href || "").trim();
        if (dest.startsWith("http")) {
          try {
            const spTab = await chrome.tabs.create({
              url: dest,
              active: false
            });
            if (spTab?.id) {
              await waitForTabLoad(spTab.id, 8000).catch(() => {});
              await delay(2200);
              await removeTabCleanly(spTab.id);
            }
          } catch (err) {}
        } else {
          await delay(1200);
        }

        totalClicked++;

        const updatedState = await fetchQuestState();
        if (!updatedState) {
          break;
        }
        state = updatedState;
        console.log("[BingAutoSearch] 🔄 Quest [" + qId + "] kiểm tra lại sau bước " + step + ": " + state.doneCount + "/" + state.totalCount + " tasks (phần đang mở tiếp theo: " + state.activities.filter(a => !a.isCompleted && !a.isLocked && !attemptedOfferIds.has(a.offerId)).length + ")");

        if (state.doneCount > prevDone && createdTabId) {
          try {
            await chrome.tabs.reload(createdTabId);
          } catch (err) {}
        }

        if (state.totalCount > 0 && state.doneCount >= state.totalCount) {
          console.log("[BingAutoSearch] 🎉 Quest [" + qId + "] đã hoàn thành toàn bộ (" + state.doneCount + "/" + state.totalCount + " tasks)!");
          await injectToast(createdTabId, "🎉 Đã hoàn thành Quest (" + state.doneCount + "/" + state.totalCount + " tasks)!", 5000).catch(() => {});
          break;
        }
      }
      questSummaries.push({
        questId: qId,
        doneCount: state.doneCount,
        totalCount: state.totalCount
      });
    }
  } finally {
    if (createdHelperTab && bingHelperTabId) {
      await removeTabCleanly(bingHelperTabId);
    }
  }

  let summaryText = "✅ Đã xong";
  if (questSummaries.length === 1 && questSummaries[0].totalCount > 0) {
    summaryText = "✅ " + questSummaries[0].doneCount + "/" + questSummaries[0].totalCount + " mốc";
  } else if (questSummaries.length > 1) {
    const totalDone = questSummaries.reduce((acc, q) => acc + (q.doneCount || 0), 0);
    const totalAll = questSummaries.reduce((acc, q) => acc + (q.totalCount || 0), 0);
    summaryText = totalAll > 0 ? "✅ " + totalDone + "/" + totalAll + " mốc" : "✅ Xong " + totalClicked + " mốc";
  } else if (totalClicked > 0) {
    summaryText = "✅ Xong " + totalClicked + " mốc";
  }

  return {
    clicked: totalClicked,
    earnedPoints: 0,
    questSummaries,
    summaryText
  };
}

async function collectAndReportDailySetViaApi(createdTabId, spawnedTabsList, options = {}) {
  const includeQuests = Boolean(options.includeQuests);
  let totalProcessed = 0;
  let totalEarnedPoints = 0;
  let dashOfferIds = new Set();
  let extraRscOffers = [];
  let discoveredQuestIds = new Set();

  try {
    const dashRes = await fetch("https://rewards.bing.com/dashboard", {
      credentials: "include",
      cache: "no-store"
    });
    const dashHtml = await dashRes.text();
    const dashRsc = extractRscStreamText(dashHtml);
    const accStatus = detectRewardsAccountStatusFromHtml(dashHtml, dashRsc, dashRes.url);
    if (accStatus !== "OK") {
      return {
        status: accStatus,
        clicked: 0,
        earnedPoints: 0
      };
    }
    const dailySetItems = extractJsonAfterKey(dashRsc, "dailySetItems");
    if (Array.isArray(dailySetItems)) {
      for (const item of dailySetItems) {
        if (item?.offerId) {
          dashOfferIds.add(item.offerId);
          if (!item.isCompleted && !item.isLocked) {
            extraRscOffers.push(item);
          }
        }
      }
    }
    const dashCards = extractJsonAfterKey(dashRsc, "activityCards");
    if (Array.isArray(dashCards)) {
      for (const card of dashCards) {
        if (card?.offerId && !card.isCompleted && !card.isLocked && (card.points > 0 || card.destination)) {
          extraRscOffers.push(card);
        }
      }
    }
    try {
      const earnRes = await fetch("https://rewards.bing.com/earn", {
        credentials: "include",
        cache: "no-store"
      });
      if (earnRes.ok) {
        const earnHtml = await earnRes.text();
        const earnRsc = extractRscStreamText(earnHtml);
        const earnCards = extractJsonAfterKey(earnRsc, "activityCards");
        if (Array.isArray(earnCards)) {
          for (const card of earnCards) {
            if (card?.offerId && !card.isCompleted && !card.isLocked && (card.points > 0 || card.destination)) {
              extraRscOffers.push(card);
            }
          }
        }
        const questRegex = /\/earn\/quest\/([A-Za-z0-9_.-]+)/g;
        let qm;
        while ((qm = questRegex.exec(dashHtml + "\n" + dashRsc + "\n" + earnHtml + "\n" + earnRsc)) !== null) {
          discoveredQuestIds.add(qm[1]);
        }
      }
    } catch (err) {}
  } catch (err) {
    console.warn("[BingAutoSearch] ⚠️ Không tải được /dashboard hoặc /earn RSC:", err.message);
  }

  const completedOfferIds = new Set();

  for (let pass = 1; pass <= 2; pass++) {
    if (searchState.abortSignal) {
      break;
    }
    const vm = await fetchFlyoutViewModel();
    const fr = vm?.flyoutResult;
    const tasksToRun = [];
    const seenOfferIds = new Set();

    const addFlyoutPromo = promo => {
      if (!promo || !promo.offerId || seenOfferIds.has(promo.offerId)) {
        return;
      }
      if (promo.complete || promo.isRewardable === false) {
        completedOfferIds.add(promo.offerId);
        return;
      }
      if (promo.exclusiveLockedFeatureStatus === "locked") {
        return;
      }
      seenOfferIds.add(promo.offerId);
      tasksToRun.push({
        offerId: promo.offerId,
        title: promo.title || promo.name || promo.offerId,
        hash: promo.hash || "",
        activityType: promo.activityType || "bingredirect",
        points: promo.pointProgressMax || parseInt(promo.attributes?.max) || 0,
        destinationUrl: promo.destinationUrl || promo.attributes?.destination || ""
      });
    };

    if (fr) {
      const todayKey = getFlyoutTodayKey(vm);
      const dailySetMap = fr.dailySetPromotions || {};
      if (Array.isArray(dailySetMap[todayKey])) {
        dailySetMap[todayKey].forEach(addFlyoutPromo);
      }
      for (const [dateKey, list] of Object.entries(dailySetMap)) {
        if (dateKey !== todayKey && Array.isArray(list)) {
          for (const p of list) {
            if (p?.offerId && dashOfferIds.has(p.offerId)) {
              addFlyoutPromo(p);
            }
          }
        }
      }
      if (Array.isArray(fr.morePromotions)) {
        fr.morePromotions.forEach(addFlyoutPromo);
      }
      if (Array.isArray(fr.highValueActionPromotions)) {
        for (const p of fr.highValueActionPromotions) {
          const pts = p?.pointProgressMax || parseInt(p?.attributes?.max) || 0;
          if (pts > 0) {
            addFlyoutPromo(p);
          }
        }
      }
      if (Array.isArray(fr.exploreOnBingPromotions)) {
        fr.exploreOnBingPromotions.forEach(addFlyoutPromo);
      }
      if (Array.isArray(fr.exploreOnOutlookPromotions)) {
        fr.exploreOnOutlookPromotions.forEach(addFlyoutPromo);
      }
    }

    if (pass === 1) {
      for (const rscOffer of extraRscOffers) {
        if (!rscOffer?.offerId || seenOfferIds.has(rscOffer.offerId) || completedOfferIds.has(rscOffer.offerId)) {
          continue;
        }
        const dest = rscOffer.destination || "";
        if (!dest || dest.includes("/earn/quest/")) {
          continue;
        }
        seenOfferIds.add(rscOffer.offerId);
        tasksToRun.push({
          offerId: rscOffer.offerId,
          title: rscOffer.title || rscOffer.offerId,
          hash: rscOffer.hash || "",
          activityType: "bingredirect",
          points: rscOffer.points || 0,
          destinationUrl: dest
        });
      }
    }

    if (tasksToRun.length === 0) {
      if (pass === 1) {
        console.log("[BingAutoSearch] ✅ Không có nhiệm vụ Daily Set / More Activities nào chưa làm.");
      } else {
        console.log("[BingAutoSearch] ✅ Verification pass: Tất cả nhiệm vụ trong Flyout đã hoàn tất!");
      }
      break;
    }

    console.log("[BingAutoSearch] 🎁 Pass " + pass + ": Tìm thấy " + tasksToRun.length + " nhiệm vụ chưa hoàn thành:", tasksToRun.map(t => t.offerId + " (" + t.points + " pts)").join(", "));
    chrome.action.setBadgeText({
      text: "🎁" + tasksToRun.length
    }).catch(() => {});
    chrome.action.setBadgeBackgroundColor({
      color: "#0078D4"
    }).catch(() => {});
    await injectToast(createdTabId, "🎁 Đang thực hiện " + tasksToRun.length + " nhiệm vụ Daily Set...", 8000).catch(() => {});

    const batchTabs = [];
    for (let idx = 0; idx < tasksToRun.length; idx++) {
      if (searchState.abortSignal) {
        break;
      }
      const task = tasksToRun[idx];
      let reportedOk = false;

      if (task.hash && task.offerId && vm?.userId) {
        try {
          const payload = {
            ActivityType: task.activityType || "bingredirect",
            ActivitySubType: "",
            OfferId: task.offerId,
            Channel: vm.channel || "BingFlyout",
            PartnerId: vm.partnerId || "BingRewards",
            UserId: vm.userId,
            AuthKey: task.hash,
            ActivityCount: 1
          };
          const repRes = await fetch("https://www.bing.com/msrewards/api/v1/reportactivity", {
            method: "POST",
            credentials: "include",
            headers: {
              "Content-Type": "text/plain;charset=UTF-8"
            },
            body: JSON.stringify(payload)
          });
          if (repRes.ok) {
            const repJson = await repRes.json().catch(() => null);
            const earned = Number(repJson?.EarnedCredits) || 0;
            totalEarnedPoints += earned;
            reportedOk = true;
            completedOfferIds.add(task.offerId);
            console.log("[BingAutoSearch] ✅ ReportActivity [" + task.offerId + "]: +" + earned + " pts | Balance=" + (repJson?.Balance?.Available ?? "?"));
          } else {
            console.warn("[BingAutoSearch] ⚠️ ReportActivity [" + task.offerId + "] HTTP " + repRes.status);
          }
        } catch (repErr) {
          console.warn("[BingAutoSearch] ⚠️ ReportActivity error [" + task.offerId + "]:", repErr.message);
        }
      }

      const dest = (task.destinationUrl || "").trim();
      const lowerDest = dest.toLowerCase();
      const shouldOpenTab =
        dest.startsWith("http") &&
        !lowerDest.includes("rewards.bing.com/dashboard") &&
        !lowerDest.includes("rewards.bing.com/earn") &&
        !lowerDest.includes("rewards.bing.com/redeem") &&
        !lowerDest.includes("rewards.bing.com/referandearn") &&
        lowerDest !== "https://rewards.bing.com/" &&
        lowerDest !== "https://www.bing.com/";

      if (shouldOpenTab) {
        try {
          const spawnedTab = await chrome.tabs.create({
            url: dest,
            active: false
          });
          if (spawnedTab?.id) {
            batchTabs.push(spawnedTab.id);
            if (!spawnedTabsList.includes(spawnedTab.id)) {
              spawnedTabsList.push(spawnedTab.id);
            }
          }
          await delay(650);
        } catch (openErr) {}
      }

      if (reportedOk || shouldOpenTab) {
        totalProcessed++;
      }
    }

    if (batchTabs.length > 0) {
      console.log("[BingAutoSearch] ⏳ Chờ " + batchTabs.length + " tab nhiệm vụ load đầy đủ...");
      await Promise.all(batchTabs.map(tabId => waitForTabLoad(tabId, 10000).catch(() => {})));
      const lastSpawnedTab = batchTabs[batchTabs.length - 1];
      await injectToast(lastSpawnedTab, "🎁 Đã xử lý " + totalProcessed + " nhiệm vụ Daily Set (+" + totalEarnedPoints + " pts)!", 4000).catch(() => {});
      await delay(3500);
      for (const tabId of batchTabs) {
        try {
          await chrome.tabs.remove(tabId);
        } catch (err) {}
        const spIdx = spawnedTabsList.indexOf(tabId);
        if (spIdx !== -1) {
          spawnedTabsList.splice(spIdx, 1);
        }
      }
      console.log("[BingAutoSearch] 🧹 Đã đóng gọn " + batchTabs.length + " tab nhiệm vụ!");
    }
  }

  if (includeQuests && !searchState.abortSignal) {
    try {
      const questResult = await collectAndRunQuestsViaApi(createdTabId, spawnedTabsList, Array.from(discoveredQuestIds));
      totalProcessed += questResult.clicked;
      totalEarnedPoints += questResult.earnedPoints;
    } catch (questErr) {
      console.warn("[BingAutoSearch] ⚠️ Lỗi khi chạy Quest trong Earn:", questErr.message);
    }
  }

  return {
    status: "OK",
    clicked: totalProcessed,
    earnedPoints: totalEarnedPoints,
    discoveredQuestIds: Array.from(discoveredQuestIds)
  };
}

async function doQuestsTask(options = {}) {
  const keepTabOpen = Boolean(options.keepTabOpen);
  searchState.abortSignal = false;
  await disableMobileUA();
  chrome.action.setBadgeText({
    text: "🎯"
  }).catch(() => {});
  chrome.action.setBadgeBackgroundColor({
    color: "#8b5cf6"
  }).catch(() => {});
  searchState.lastStatusText = "🎯 Đang quét các Quest trong Earn...";
  broadcastStatus();

  const createdTab = await chrome.tabs.create({
    url: "https://rewards.bing.com/earn",
    active: !keepTabOpen
  });
  searchState.dailySetMainTab = createdTab.id;
  const spawnedTabs = [];
  searchState.dailySetSpawnedTabs = spawnedTabs;
  try {
    await waitForTabLoad(createdTab.id, 15000);
    for (let waitLogin = 0; waitLogin < 15; waitLogin++) {
      if (searchState.abortSignal) {
        break;
      }
      try {
        const tInfo = await chrome.tabs.get(createdTab.id);
        if (tInfo.status === "loading" || (tInfo.url && (tInfo.url.includes("login.live") || tInfo.url.includes("microsoftonline.com")))) {
          await delay(1000);
          continue;
        }
      } catch (err) {}
      break;
    }
    try {
      const earnRes = await fetch("https://rewards.bing.com/earn", {
        credentials: "include",
        cache: "no-store"
      });
      if (earnRes.ok) {
        const earnHtml = await earnRes.text();
        const earnRsc = extractRscStreamText(earnHtml);
        const accStatus = detectRewardsAccountStatusFromHtml(earnHtml, earnRsc, earnRes.url);
        if (accStatus !== "OK") {
          return {
            status: accStatus,
            clicked: 0,
            summaryText: "❌ " + accStatus
          };
        }
      }
    } catch (err) {}

    const questRes = await collectAndRunQuestsViaApi(createdTab.id, spawnedTabs, []);
    if (searchState.abortSignal) {
      chrome.tabs.remove(createdTab.id).catch(() => {});
      return {
        status: "ABORTED",
        clicked: questRes.clicked || 0,
        summaryText: "⏹ Đã dừng"
      };
    }

    chrome.action.setBadgeText({
      text: "✅"
    }).catch(() => {});
    const msg = questRes.clicked > 0
      ? "🎯 Đã thực hiện " + questRes.clicked + " mốc Quest đang mở! (" + (questRes.summaryText || "") + ")"
      : "🎯 Tất cả các mốc Quest đang mở đều đã hoàn thành! (" + (questRes.summaryText || "") + ")";
    if (!keepTabOpen) {
      try {
        await chrome.tabs.update(createdTab.id, {
          url: "https://rewards.bing.com/earn",
          active: true
        });
        await waitForTabLoad(createdTab.id, 10000).catch(() => {});
      } catch (err) {}
      await injectToast(createdTab.id, msg, 6000).catch(() => {});
    } else {
      await injectToast(createdTab.id, msg, 2500).catch(() => {});
      await delay(1200);
      chrome.tabs.remove(createdTab.id).catch(() => {});
    }
    return {
      status: "OK",
      ...questRes,
      message: msg
    };
  } finally {
    if (spawnedTabs.length > 0) {
      for (const tid of spawnedTabs) {
        chrome.tabs.remove(tid).catch(() => {});
      }
      spawnedTabs.length = 0;
    }
    if (searchState.dailySetMainTab === createdTab.id) {
      searchState.dailySetMainTab = null;
    }
  }
}

async function doDailySet(keepTabOpen = false, options = {}) {
  const includeQuests = Boolean(options.includeQuests);
  searchState.abortSignal = false;
  if (!keepTabOpen) {
    if (searchState.isRunning) {
      await stopSearch();
    }
    searchState.abortSignal = false;
  }
  console.log("[BingAutoSearch] Bắt đầu thu thập Daily Set...");
  await disableMobileUA();
  chrome.action.setBadgeText({
    text: "🎁"
  }).catch(() => {});
  chrome.action.setBadgeBackgroundColor({
    color: "#0078D4"
  }).catch(() => {});
  searchState.lastStatusText = "🎁 Đang quét nhiệm vụ Daily Set...";
  broadcastStatus();

  const list = ["https://rewards.bing.com/dashboard", "https://rewards.bing.com/earn"];
  let numVal = 0;
  let earnedPointsTotal = 0;
  const tabCreateOpts = {
    url: list[0],
    active: !keepTabOpen
  };
  let createdTab = await chrome.tabs.create(tabCreateOpts);
  searchState.dailySetMainTab = createdTab.id;
  const optionsObj = {
    windowId: createdTab.windowId
  };
  const tabs = new Set((await chrome.tabs.query(optionsObj)).map(item => item.id));
  let list2 = [];
  searchState.dailySetSpawnedTabs = list2;
  const tempVal = item => {
    if (item.id !== createdTab.id && !tabs.has(item.id)) {
      list2.push(item.id);
    }
  };
  chrome.tabs.onCreated.addListener(tempVal);
  try {
    await waitForTabLoad(createdTab.id);
    for (let waitLogin = 0; waitLogin < 15; waitLogin++) {
      if (searchState.abortSignal) {
        break;
      }
      try {
        const tInfo = await chrome.tabs.get(createdTab.id);
        if (tInfo.status === "loading" || (tInfo.url && (tInfo.url.includes("login.live") || tInfo.url.includes("microsoftonline.com")))) {
          await delay(1000);
          continue;
        }
      } catch (err) {}
      break;
    }

    const apiResult = await collectAndReportDailySetViaApi(createdTab.id, list2, { includeQuests });
    if (apiResult.status === "BANNED" || apiResult.status === "NOT_LOGGED_IN" || apiResult.status === "ABUSE_LOCKED") {
      console.error("[BingAutoSearch] 🚨 Phát hiện trạng thái tài khoản tại Daily Set:", apiResult.status);
      searchState.abortSignal = true;
      return {
        status: apiResult.status,
        clicked: 0,
        earnedPoints: 0
      };
    }
    numVal += apiResult.clicked;
    earnedPointsTotal += apiResult.earnedPoints;

    let canScriptRewardsDom = false;
    try {
      const probeRes = await sendTabMessage(createdTab.id, {
        action: "CHECK_DASHBOARD_LOADED",
        expectedUrl: list[0],
        attempt: 0
      }, 1500);
      if (probeRes && probeRes.result) {
        canScriptRewardsDom = true;
      }
    } catch (err) {
      canScriptRewardsDom = false;
    }

    if (canScriptRewardsDom && !searchState.abortSignal) {
      for (let i = 0; i < list.length; i++) {
        if (searchState.abortSignal) {
          console.log("[BingAutoSearch] Đã nhận lệnh DỪNG, huỷ vòng lặp Daily Set chính.");
          break;
        }
        const tempVal2 = list[i];
        if (i > 0) {
          try {
            const optionsObj2 = {
              url: tempVal2
            };
            await chrome.tabs.update(createdTab.id, optionsObj2);
            await delay(1500);
          } catch (err) {
            console.log("[BingAutoSearch] Tab chủ bị đóng giữa chừng. Dừng quét trạm.");
            break;
          }
        }
        await waitForTabLoad(createdTab.id);
        let flag = false;
        for (let i2 = 0; i2 < 10; i2++) {
          if (searchState.abortSignal) {
            break;
          }
          try {
            const tabRes = await sendTabMessage(createdTab.id, {
              action: "CHECK_DASHBOARD_LOADED",
              expectedUrl: tempVal2,
              attempt: i2
            }, 3000);
            const tempVal3 = tabRes?.result;
            if (tempVal3?.status === "BANNED" || tempVal3?.status === "NOT_LOGGED_IN" || tempVal3?.status === "ABUSE_LOCKED") {
              searchState.abortSignal = true;
              return {
                status: tempVal3.status,
                clicked: numVal,
                earnedPoints: earnedPointsTotal
              };
            }
            if (tempVal3?.status === "skip" || tempVal3 === "skip") {
              break;
            }
            if (tempVal3?.status === "loaded" || tempVal3 === true) {
              flag = true;
              break;
            }
          } catch (err) {
            break;
          }
          await delay(1000);
        }
        if (!flag) {
          continue;
        }
        try {
          await sendTabMessage(createdTab.id, {
            action: "EXPAND_HIDDEN_DRAWERS"
          }, 3000);
          await delay(600);
        } catch (err) {}
        try {
          const tabRes = await sendTabMessage(createdTab.id, {
            action: "SCAN_AND_CLICK_TASKS"
          }, 15000);
          const tempVal3 = tabRes?.result || {
            clicked: 0,
            quests: [],
            taskUrls: []
          };
          const tempVal4 = tempVal3.clicked;
          const taskUrls = tempVal3.taskUrls || [];
          console.log("[BingAutoSearch] Trạm DOM " + tempVal2 + " tìm thấy và click " + tempVal4 + " thẻ chưa làm");
          numVal += tempVal4;
          if (includeQuests && tempVal3.quests && tempVal3.quests.length > 0) {
            tempVal3.quests.forEach(item => {
              if (!list.includes(item)) {
                list.push(item);
              }
            });
          }
          if (tempVal4 > 0) {
            await delay(tempVal4 * 800 + 800);
            if (list2.length < taskUrls.length) {
              const urlsToOpen = taskUrls.slice(list2.length);
              for (const taskUrl of urlsToOpen) {
                if (searchState.abortSignal) {
                  break;
                }
                try {
                  const spawnedTab = await chrome.tabs.create({
                    url: taskUrl,
                    active: false
                  });
                  if (spawnedTab && spawnedTab.id && !list2.includes(spawnedTab.id)) {
                    list2.push(spawnedTab.id);
                  }
                  await delay(600);
                } catch (openErr) {}
              }
            }
          }
          if (list2.length > 0) {
            await Promise.all(list2.map(item => waitForTabLoad(item, 10000).catch(() => {})));
            await delay(3500);
            try {
              list2.forEach(item => chrome.tabs.remove(item).catch(() => {}));
            } catch (err) {}
            list2.length = 0;
          }
        } catch (err) {}
      }
    }
  } finally {
    chrome.tabs.onCreated.removeListener(tempVal);
  }
  console.log("[BingAutoSearch] TỔNG HIỆP Daily Set: Đã xử lý " + numVal + " nhiệm vụ (+" + earnedPointsTotal + " điểm).");
  if (list2.length > 0) {
    await Promise.all(list2.map(item => waitForTabLoad(item, 5000).catch(() => {})));
    await delay(1000);
    try {
      list2.forEach(item => chrome.tabs.remove(item).catch(() => {}));
    } catch (err) {}
    list2.length = 0;
  }
  if (searchState.abortSignal) {
    console.log("[BingAutoSearch] 🛑 Tiến trình Daily Set đã dừng!");
    chrome.tabs.remove(createdTab.id).catch(() => {});
    if (searchState.dailySetMainTab === createdTab.id) {
      searchState.dailySetMainTab = null;
    }
    return {
      status: "ABORTED",
      clicked: numVal,
      earnedPoints: earnedPointsTotal
    };
  }
  chrome.action.setBadgeText({
    text: "✅"
  }).catch(() => {});
  const summaryMsg = numVal === 0
    ? "✅ Tất cả nhiệm vụ Daily Set hôm nay đã hoàn thành!"
    : "🎁 Đã hoàn thành " + numVal + " nhiệm vụ Daily Set" + (earnedPointsTotal > 0 ? " (+" + earnedPointsTotal + " điểm)" : "") + "!";
  if (!keepTabOpen) {
    try {
      await chrome.tabs.update(createdTab.id, {
        active: true,
        url: "https://rewards.bing.com/dashboard"
      });
      await waitForTabLoad(createdTab.id, 10000).catch(() => {});
    } catch (err) {}
    await injectToast(createdTab.id, summaryMsg, 6000).catch(() => {});
  } else {
    await injectToast(createdTab.id, summaryMsg, 2500).catch(() => {});
    await delay(1500);
    chrome.tabs.remove(createdTab.id).catch(() => {});
  }
  if (searchState.dailySetMainTab === createdTab.id) {
    searchState.dailySetMainTab = null;
  }
  return {
    status: "OK",
    clicked: numVal,
    earnedPoints: earnedPointsTotal,
    message: summaryMsg
  };
}
async function fetchVisualSearchStreakStatus() {
  const status = {
    availablePoints: null,
    todayPoints: null,
    streakExists: false,
    isEnabled: false,
    isCurrentDayCompleted: false,
    activitiesCompleted: 0,
    activitiesTotal: 1,
    completedDays: 0,
    currentDay: 0,
    dailyPoints: [5, 5, 5, 5, 5, 5, 100],
    destinationUrl: "https://www.bing.com/?features=vsstreak,vstooltip&form=ML2XES",
    activationOfferId: "visualsearch_streak_activation_v2",
    activationHash: "",
    userId: "",
    channel: "BingFlyout",
    partnerId: "BingRewards",
    source: ""
  };
  try {
    const vm = await fetchFlyoutViewModel();
    if (vm) {
      status.userId = vm.userId || "";
      status.channel = vm.channel || "BingFlyout";
      status.partnerId = vm.partnerId || "BingRewards";
      const avail = vm.flyoutResult?.userStatus?.availablePoints;
      if (avail !== undefined && avail !== null) {
        status.availablePoints = Number(avail);
      }
      const todayPts = vm.flyoutResult?.levelInfoPromotion?.attributes?.todays_points;
      if (todayPts !== undefined && todayPts !== null) {
        status.todayPoints = Number(todayPts);
      }
      const attrs = vm.flyoutResult?.dailyCheckInPromotion?.attributes;
      if (attrs && (attrs.partner_visualsearch_streakEnabled !== undefined || attrs.partner_visualsearch_isEnabled !== undefined)) {
        status.streakExists = String(attrs.partner_visualsearch_streakEnabled).toLowerCase() === "true";
        status.isEnabled = String(attrs.partner_visualsearch_isEnabled).toLowerCase() === "true";
        status.isCurrentDayCompleted = String(attrs.partner_visualsearch_completed).toLowerCase() === "true";
        status.activitiesCompleted = parseInt(attrs.partner_visualsearch_titleArg0, 10) || (status.isCurrentDayCompleted ? 1 : 0);
        status.activitiesTotal = parseInt(attrs.partner_visualsearch_titleArg1, 10) || 1;
        status.completedDays = parseInt(attrs.partner_visualsearch_currentStep, 10) || 0;
        if (attrs.partner_visualsearch_destinationUrl) {
          status.destinationUrl = attrs.partner_visualsearch_destinationUrl;
        }
        if (attrs.partner_visualsearch_activationOffer) {
          status.activationOfferId = attrs.partner_visualsearch_activationOffer;
        }
        if (attrs.partner_visualsearch_hash) {
          status.activationHash = attrs.partner_visualsearch_hash;
        }
        try {
          if (attrs.partner_visualsearch_points) {
            status.dailyPoints = JSON.parse(attrs.partner_visualsearch_points);
          }
        } catch (e) {}
        status.source = "flyout";
      }
    }
  } catch (err) {
    console.warn("[VisualSearch] ⚠️ Flyout status error:", err.message);
  }
  try {
    const earnRes = await fetch("https://rewards.bing.com/earn", {
      credentials: "include",
      cache: "no-store"
    });
    if (earnRes.ok) {
      const earnHtml = await earnRes.text();
      const rsc = extractRscStreamText(earnHtml);
      const balMatch = rsc.match(/"balance"\s*:\s*(\d+)/);
      if (balMatch) {
        status.availablePoints = parseInt(balMatch[1], 10);
      }
      const pcObj = extractJsonAfterKey(rsc, "pointsCounters");
      if (pcObj && pcObj.totalPoints !== undefined) {
        status.todayPoints = parseInt(pcObj.totalPoints, 10) || 0;
      }
      const vsMarkerIdx = rsc.indexOf('"partner":"visualsearch"');
      if (vsMarkerIdx !== -1) {
        const searchBackStart = Math.max(0, vsMarkerIdx - 700);
        const sub = rsc.slice(searchBackStart, vsMarkerIdx);
        const streakKeyIdx = sub.lastIndexOf('"streak":');
        if (streakKeyIdx !== -1) {
          const braceIdx = rsc.indexOf("{", searchBackStart + streakKeyIdx);
          const streakObj = extractJsonFromStrAt(rsc, braceIdx);
          if (streakObj && streakObj.partner === "visualsearch") {
            status.streakExists = true;
            status.isEnabled = Boolean(streakObj.isEnabled);
            status.isCurrentDayCompleted = Boolean(streakObj.isCurrentDayCompleted);
            status.activitiesCompleted = Number(streakObj.activitiesCompleted) || 0;
            status.activitiesTotal = Number(streakObj.activitiesTotal) || 1;
            status.completedDays = Number(streakObj.completedDays) || 0;
            status.currentDay = Number(streakObj.currentDay) || 0;
            if (Array.isArray(streakObj.dailyPoints)) {
              status.dailyPoints = streakObj.dailyPoints;
            }
            if (streakObj.destinationUrl) {
              status.destinationUrl = streakObj.destinationUrl;
            }
            if (streakObj.activationOfferId) {
              status.activationOfferId = streakObj.activationOfferId;
            }
            if (streakObj.activationHash) {
              status.activationHash = streakObj.activationHash;
            }
            status.source = status.source ? status.source + "+earn_rsc" : "earn_rsc";
          }
        }
      }
    }
  } catch (err) {
    console.warn("[VisualSearch] ⚠️ Earn RSC status error:", err.message);
  }
  return status;
}
async function activateVisualSearchStreakIfNeeded(vsStatus) {
  if (!vsStatus || vsStatus.isEnabled) {
    return {
      activated: false,
      alreadyEnabled: Boolean(vsStatus?.isEnabled)
    };
  }
  if (!vsStatus.activationOfferId || !vsStatus.activationHash || !vsStatus.userId) {
    console.warn("[VisualSearch] ⚠️ Thiếu thông tin kích hoạt streak:", {
      offer: vsStatus.activationOfferId,
      hasHash: Boolean(vsStatus.activationHash),
      hasUserId: Boolean(vsStatus.userId)
    });
    return {
      activated: false,
      reason: "missing_activation_params"
    };
  }
  const results = [];
  const candidateCalls = [
    {
      ActivityType: "edgedailystreak",
      ActivitySubType: "disable"
    },
    {
      ActivityType: "edgedailystreak",
      ActivitySubType: ""
    }
  ];
  for (const cand of candidateCalls) {
    try {
      const payload = {
        ActivityType: cand.ActivityType,
        ActivitySubType: cand.ActivitySubType,
        OfferId: vsStatus.activationOfferId,
        Channel: vsStatus.channel || "BingFlyout",
        PartnerId: vsStatus.partnerId || "BingRewards",
        UserId: vsStatus.userId,
        AuthKey: vsStatus.activationHash,
        ActivityCount: 1
      };
      const repRes = await fetch("https://www.bing.com/msrewards/api/v1/reportactivity", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "text/plain;charset=UTF-8"
        },
        body: JSON.stringify(payload)
      });
      const repJson = await repRes.json().catch(() => null);
      results.push({
        type: cand.ActivityType,
        subType: cand.ActivitySubType,
        status: repRes.status,
        resultCode: repJson?.ResultCode,
        earned: repJson?.EarnedCredits
      });
      console.log("[VisualSearch] 🔓 Activate streak [" + cand.ActivityType + "/" + cand.ActivitySubType + "]: HTTP " + repRes.status, repJson);
      if (repRes.ok && repJson?.ResultCode === 0) {
        break;
      }
    } catch (err) {
      results.push({
        type: cand.ActivityType,
        error: err.message
      });
    }
  }
  return {
    activated: true,
    results
  };
}
async function doVisualSearch(options = {}) {
  const keepTabOpen = Boolean(options.keepTabOpen);
  const force = Boolean(options.force);
  const modeOverride = options.mode || searchState.settings.visualSearchMode || "url";
  const imageUrlOverride = (options.imageUrl !== undefined ? options.imageUrl : searchState.settings.visualSearchUrl || "").trim();
  const imageDataUrlOverride = options.imageDataUrl !== undefined ? options.imageDataUrl : searchState.settings.visualSearchFileData || "";
  const fileNameOverride = options.fileName !== undefined ? options.fileName : searchState.settings.visualSearchFileName || "visual_search.jpg";

  if (!keepTabOpen && searchState.isRunning) {
    await stopSearch();
  }
  searchState.abortSignal = false;
  await disableMobileUA();

  chrome.action.setBadgeText({
    text: "📷"
  }).catch(() => {});
  chrome.action.setBadgeBackgroundColor({
    color: "#0ea5e9"
  }).catch(() => {});
  chrome.runtime.sendMessage({
    type: "STATUS_UPDATE",
    data: {
      isRunning: searchState.isRunning,
      currentPhase: "visualsearch",
      statusText: "📷 Đang kiểm tra Visual Search trên Earn..."
    }
  }).catch(() => {});

  const beforeStatus = await fetchVisualSearchStreakStatus();
  console.log("[VisualSearch] 📊 Trạng thái TRƯỚC khi làm:", JSON.stringify(beforeStatus));

  if (!force && keepTabOpen && beforeStatus.isCurrentDayCompleted) {
    console.log("[VisualSearch] ✅ Hôm nay đã hoàn thành Visual Search (1/1), chuyển thẳng sang bước tiếp theo!");
    return {
      success: true,
      beforeStatus,
      afterStatus: beforeStatus,
      pointsDiff: 0,
      skippedBecauseCompleted: true
    };
  }

  const activationRes = await activateVisualSearchStreakIfNeeded(beforeStatus);
  if (activationRes.activated) {
    await delay(1200);
  }

  const targetBingUrl = beforeStatus.destinationUrl || "https://www.bing.com/?features=vsstreak,vstooltip&form=ML2XES";
  const createdTab = await chrome.tabs.create({
    url: targetBingUrl,
    active: true
  });

  const passes = [];
  const primaryMode = modeOverride === "file" ? "file" : "url";
  const secondaryMode = primaryMode === "url" ? "file" : "url";
  const modesToRun = options.bothModes ? ["url", "file"] : [primaryMode];

  try {
    for (let idx = 0; idx < modesToRun.length; idx++) {
      const currentMode = modesToRun[idx];
      if (idx > 0) {
        await chrome.tabs.update(createdTab.id, {
          url: targetBingUrl,
          active: true
        });
      }
      await waitForTabLoad(createdTab.id, 15000);
      await delay(2200);

      await injectToast(
        createdTab.id,
        "📷 Đang bấm 'Search using an image' (" + (currentMode === "file" ? "File ảnh" : "Link ảnh") + ")...",
        6000
      ).catch(() => {});

      const tabRes = await sendTabMessage(
        createdTab.id,
        {
          action: "PERFORM_VISUAL_SEARCH",
          mode: currentMode,
          imageUrl: imageUrlOverride,
          imageDataUrl: imageDataUrlOverride,
          fileName: fileNameOverride
        },
        20000
      );

      let finalTabUrl = "";
      let navigatedToVisualSearch = false;
      for (let w = 0; w < 16; w++) {
        await delay(500);
        try {
          const tInfo = await chrome.tabs.get(createdTab.id);
          finalTabUrl = tInfo?.url || "";
          if (
            (finalTabUrl.includes("/images/search") || finalTabUrl.includes("bcid=") || finalTabUrl.includes("FORM=SBI")) &&
            tInfo.status === "complete"
          ) {
            navigatedToVisualSearch = true;
            break;
          }
        } catch (err) {
          break;
        }
      }

      // PHƯƠNG ÁN DỰ PHÒNG: Nếu tương tác UI không kích hoạt chuyển trang, mở trực tiếp URL Visual Search của Bing
      if (!navigatedToVisualSearch) {
        console.log("[VisualSearch] ⚠️ Giao diện Bing không tự chuyển trang. Kích hoạt dự phòng: Điều hướng trực tiếp URL Visual Search...");
        const fallbackTargetImg = imageUrlOverride || tabRes?.result?.targetUrl || "https://www.bing.com/th?id=OMR.VisualSearch.VNext.BackgroundImage.png&pid=Rewards";
        const directVsUrl = "https://www.bing.com/images/search?view=detailv2&iss=sbi&features=vsstreak,vstooltip&form=ML2XES&sbisrc=UrlPaste&q=imgurl=" + encodeURIComponent(fallbackTargetImg);
        try {
          await injectToast(
            createdTab.id,
            "🚀 Đang mở trực tiếp trang Visual Search bằng link ảnh...",
            4000
          ).catch(() => {});
          await chrome.tabs.update(createdTab.id, {
            url: directVsUrl,
            active: true
          });
          await waitForTabLoad(createdTab.id, 15000);
          await delay(4500);
          navigatedToVisualSearch = true;
        } catch (fbErr) {
          console.warn("[VisualSearch] Direct URL fallback lỗi:", fbErr.message);
        }
      }

      if (navigatedToVisualSearch) {
        await injectToast(
          createdTab.id,
          "✅ Đã tìm kiếm bằng hình ảnh! Đang chờ Microsoft Rewards cộng điểm...",
          4500
        ).catch(() => {});
        await delay(4500);
      } else {
        await delay(3000);
      }

      passes.push({
        mode: currentMode,
        contentResponse: tabRes,
        navigatedToVisualSearch,
        finalTabUrl
      });

      const midStatus = await fetchVisualSearchStreakStatus();
      if (midStatus.isCurrentDayCompleted) {
        console.log("[VisualSearch] 🎉 Hoàn tất streak Visual Search ở lượt " + (idx + 1) + " (" + currentMode + ")!");
        break;
      }
      if (!options.bothModes && idx === 0 && !midStatus.isCurrentDayCompleted && modesToRun.length === 1) {
        console.log("[VisualSearch] 🔄 Lượt 1 (" + currentMode + ") chưa thấy hoàn thành streak, thử thêm phương thức (" + secondaryMode + ")...");
        modesToRun.push(secondaryMode);
      }
    }
  } catch (err) {
    console.warn("[VisualSearch] ⚠️ Lỗi khi thao tác Visual Search:", err.message);
    passes.push({
      error: err.message
    });
  }

  const afterStatus = await fetchVisualSearchStreakStatus();
  const isComplete = Boolean(
    afterStatus.isCurrentDayCompleted ||
    (afterStatus.activitiesCompleted >= afterStatus.activitiesTotal && afterStatus.activitiesCompleted > 0)
  );
  const pointsDiff =
    beforeStatus.availablePoints !== null && afterStatus.availablePoints !== null
      ? afterStatus.availablePoints - beforeStatus.availablePoints
      : 0;
  console.log("[VisualSearch] 📊 Trạng thái SAU khi làm:", JSON.stringify(afterStatus), "| Chênh lệch điểm:", pointsDiff);

  chrome.action.setBadgeText({
    text: isComplete ? "✅" : "⚠️"
  }).catch(() => {});
  chrome.action.setBadgeBackgroundColor({
    color: isComplete ? "#10b981" : "#f59e0b"
  }).catch(() => {});

  const progressStr = afterStatus.activitiesCompleted + "/" + afterStatus.activitiesTotal;
  const ptsText = pointsDiff > 0 ? " (+" + pointsDiff + " điểm)" : "";
  const statusMsg = isComplete
    ? "🎉 Visual Search hoàn tất! Tiến độ Earn: " + progressStr + " | Ngày streak: " + afterStatus.completedDays + "/7" + ptsText + " (Tổng: " + (afterStatus.availablePoints ?? "?") + " pts)"
    : "⚠️ Visual Search chưa nhận được điểm (Earn: " + progressStr + "). Cần thử lại hoặc tự chạy bằng tay!";

  if (!keepTabOpen) {
    try {
      await chrome.tabs.update(createdTab.id, {
        url: "https://rewards.bing.com/earn",
        active: true
      });
      await waitForTabLoad(createdTab.id, 15000);
      await delay(1500);
    } catch (err) {}
    await injectToast(createdTab.id, statusMsg, 8000).catch(() => {});
    try {
      chrome.notifications.create({
        type: "basic",
        iconUrl: "icons/icon128.png",
        title: isComplete ? "Bing Visual Search ✅" : "⚠️ Bing Visual Search Chưa Xong!",
        message: statusMsg
      });
    } catch (e) {}
  } else {
    await injectToast(createdTab.id, statusMsg, 3500).catch(() => {});
    await delay(2000);
    try {
      await chrome.tabs.remove(createdTab.id);
    } catch (err) {}
  }

  return {
    success: isComplete,
    beforeStatus,
    activationRes,
    passes,
    afterStatus,
    pointsDiff,
    statusMsg
  };
}
function backupSearchState() {
  if (!searchState.isRunning) {
    return;
  }
  const optionsObj = {
    currentSearch: searchState.currentSearch,
    totalSearches: searchState.totalSearches,
    currentPhase: searchState.currentPhase,
    isSearchOnlyRun: Boolean(searchState.isSearchOnlyRun),
    activeSearchMode: searchState.activeSearchMode || null,
    startTime: searchState.startTime,
    completedTotal: searchState.completedTotal,
    settings: searchState.settings,
    usedKeywords: searchState.usedKeywords
  };
  const optionsObj2 = {
    searchRunning: true,
    searchStateBackup: optionsObj
  };
  chrome.storage.local.set(optionsObj2);
}
function clearSearchBackup() {
  chrome.storage.local.remove(["searchRunning", "searchStateBackup"]);
}
async function resetKeywords() {
  searchState.usedKeywords = [];
  if (typeof MOBILE_PROFILES !== "undefined") {
    const tempVal = searchState.settings.mobileProfileIndex;
    searchState.settings.mobileProfileIndex = Math.floor(Math.random() * MOBILE_PROFILES.length);
    const tempVal2 = searchState.settings.mobileProfileIndex;
    const mobileProfile = MOBILE_PROFILES[tempVal2] || MOBILE_PROFILES[0];
    console.log("[BingAutoSearch] Reset: Profile " + tempVal + " → " + tempVal2 + " (" + mobileProfile.name + ")");
  }
  await saveSettings();
  console.log("[BingAutoSearch] Settings saved, mobileProfileIndex:", searchState.settings.mobileProfileIndex);
}
function broadcastError(errorMessage) {
  const optionsObj = {
    type: "ERROR",
    message: errorMessage
  };
  chrome.runtime.sendMessage(optionsObj).catch(() => {});
}
function getPublicStatusPayload() {
  ensureTodayTaskStatuses();
  return {
    isRunning: searchState.isRunning,
    standaloneTask: searchState.standaloneTask,
    isBusy: Boolean(searchState.isRunning || searchState.standaloneTask),
    isDetectingRank: searchState.isDetectingRank,
    currentSearch: searchState.currentSearch,
    totalSearches: searchState.totalSearches,
    usedKeywordsCount: searchState.usedKeywords.length,
    totalKeywords: getTotalKeywordCount(),
    currentPhase: searchState.currentPhase,
    activeSearchMode: searchState.activeSearchMode || searchState.settings.searchMode,
    statusText: searchState.lastStatusText || "",
    taskStatuses: searchState.taskStatuses,
    settings: searchState.settings
  };
}
function broadcastStatus() {
  chrome.runtime.sendMessage({
    type: "STATUS_UPDATE",
    data: getPublicStatusPayload()
  }).catch(() => {});
  backupSearchState();
}

async function stopAllTasks() {
  searchState.abortSignal = true;
  const activeTask = searchState.standaloneTask;
  if (searchState.isRunning) {
    await stopSearch(false, false);
  }
  if (activeTask) {
    if (searchState.taskStatuses[activeTask]?.state === "running") {
      setTaskStatus(activeTask, "idle", "⏹ Đã dừng", false);
    }
    searchState.standaloneTask = null;
  }
  if (searchState.dailySetMainTab) {
    chrome.tabs.remove(searchState.dailySetMainTab).catch(() => {});
    searchState.dailySetMainTab = null;
  }
  if (searchState.dailySetSpawnedTabs && searchState.dailySetSpawnedTabs.length > 0) {
    chrome.tabs.remove(searchState.dailySetSpawnedTabs).catch(() => {});
    searchState.dailySetSpawnedTabs = [];
  }
  searchState.lastStatusText = "";
  stopKeepAlive();
  await disableBingAppUA();
  await disableMobileUA();
  chrome.action.setBadgeText({
    text: ""
  }).catch(() => {});
  broadcastStatus();
}

let _lastOverviewSyncTime = 0;
async function fetchRewardsQuickOverview(force = false) {
  if (searchState.isRunning || searchState.standaloneTask) {
    return getPublicStatusPayload();
  }
  if (!force && Date.now() - _lastOverviewSyncTime < 12000) {
    return getPublicStatusPayload();
  }
  _lastOverviewSyncTime = Date.now();
  ensureTodayTaskStatuses();
  try {
    const [vmSettled, earnSettled] = await Promise.allSettled([
      fetchFlyoutViewModel(),
      fetch("https://rewards.bing.com/earn", {
        credentials: "include",
        cache: "no-store"
      }).then(async r => (r.ok ? r.text() : ""))
    ]);
    const vm = vmSettled.status === "fulfilled" ? vmSettled.value : null;
    const earnHtml = earnSettled.status === "fulfilled" ? earnSettled.value : "";
    const earnRsc = earnHtml ? extractRscStreamText(earnHtml) : "";

    const pcObj = earnRsc ? extractJsonAfterKey(earnRsc, "pointsCounters") : null;
    if (pcObj) {
      let pcDone = parseInt(pcObj.pc?.progress) || 0;
      let pcMax = parseInt(pcObj.pc?.max) || 0;
      const mobileDone = parseInt(pcObj.mobile?.progress) || 0;
      const mobileMax = parseInt(pcObj.mobile?.max) || 0;
      if (pcMax === 0 && mobileMax === 0 && pcObj.bingSearch) {
        pcDone = parseInt(pcObj.bingSearch.progress) || 0;
        pcMax = parseInt(pcObj.bingSearch.max) || 0;
      }
      if (pcMax > 0) {
        if (pcDone >= pcMax) {
          setTaskStatus("searchpc", "done", "✅ " + pcDone + "/" + pcMax + "đ", false);
        } else if (searchState.taskStatuses.searchpc?.state === "idle") {
          setTaskStatus("searchpc", "idle", pcDone + "/" + pcMax + "đ", false);
        }
      }
      if (mobileMax > 0) {
        if (mobileDone >= mobileMax) {
          setTaskStatus("searchmobile", "done", "✅ " + mobileDone + "/" + mobileMax + "đ", false);
        } else if (searchState.taskStatuses.searchmobile?.state === "idle") {
          setTaskStatus("searchmobile", "idle", mobileDone + "/" + mobileMax + "đ", false);
        }
      }
    }

    if (vm?.flyoutResult) {
      const todayKey = getFlyoutTodayKey(vm);
      const dsToday = vm.flyoutResult.dailySetPromotions?.[todayKey];
      if (Array.isArray(dsToday) && dsToday.length > 0) {
        const pendingDs = dsToday.filter(p => p && !p.complete && p.isRewardable !== false && p.exclusiveLockedFeatureStatus !== "locked").length;
        if (pendingDs === 0) {
          setTaskStatus("dailyset", "done", "✅ " + dsToday.length + "/" + dsToday.length + " thẻ", false);
        } else if (searchState.taskStatuses.dailyset?.state === "idle") {
          setTaskStatus("dailyset", "idle", "Còn " + pendingDs + "/" + dsToday.length + " thẻ", false);
        }
      }
    }

    const vsMarkerIdx = earnRsc.indexOf("\"partner\":\"visualsearch\"");
    let vsUpdated = false;
    if (vsMarkerIdx !== -1) {
      const searchBackStart = Math.max(0, vsMarkerIdx - 700);
      const sub = earnRsc.slice(searchBackStart, vsMarkerIdx);
      const streakKeyIdx = sub.lastIndexOf("\"streak\":");
      if (streakKeyIdx !== -1) {
        const braceIdx = earnRsc.indexOf("{", searchBackStart + streakKeyIdx);
        const streakObj = extractJsonFromStrAt(earnRsc, braceIdx);
        if (streakObj && streakObj.partner === "visualsearch") {
          vsUpdated = true;
          const isVsDone = Boolean(streakObj.isCurrentDayCompleted || (Number(streakObj.activitiesCompleted) >= (Number(streakObj.activitiesTotal) || 1) && Number(streakObj.activitiesCompleted) > 0));
          if (isVsDone) {
            setTaskStatus("visualsearch", "done", "✅ Ngày " + (streakObj.completedDays || 1) + "/7", false);
          } else if (searchState.taskStatuses.visualsearch?.state === "idle") {
            setTaskStatus("visualsearch", "idle", "Chưa xong (" + (streakObj.activitiesCompleted || 0) + "/" + (streakObj.activitiesTotal || 1) + ")", false);
          }
        }
      }
    }
    if (!vsUpdated && vm?.flyoutResult?.dailyCheckInPromotion?.attributes) {
      const attrs = vm.flyoutResult.dailyCheckInPromotion.attributes;
      if (attrs.partner_visualsearch_completed !== undefined) {
        const isVsDone = String(attrs.partner_visualsearch_completed).toLowerCase() === "true";
        const cDays = parseInt(attrs.partner_visualsearch_currentStep, 10) || 0;
        if (isVsDone) {
          setTaskStatus("visualsearch", "done", "✅ Ngày " + cDays + "/7", false);
        } else if (searchState.taskStatuses.visualsearch?.state === "idle") {
          setTaskStatus("visualsearch", "idle", "Chưa xong (0/1)", false);
        }
      }
    }

    const claimPts = parseClaimablePointsFromRsc(earnRsc, vm);
    if (claimPts > 0 && searchState.taskStatuses.claim?.state !== "running") {
      setTaskStatus("claim", "warn", "🎁 Có " + claimPts + "đ chờ nhận", false);
    } else if (claimPts === 0 && searchState.taskStatuses.claim?.state === "idle") {
      setTaskStatus("claim", "idle", "0đ chờ nhận", false);
    }

    broadcastStatus();
  } catch (err) {
    console.warn("[BingAutoSearch] ⚠️ Quick overview sync error:", err.message);
  }
  return getPublicStatusPayload();
}

async function runStandaloneTaskWrapper(taskKey, phaseName, taskFn) {
  if (searchState.isRunning || searchState.standaloneTask) {
    return {
      success: false,
      busy: true,
      message: "Đang có tác vụ khác chạy! Hãy bấm Dừng trước."
    };
  }
  searchState.standaloneTask = taskKey;
  searchState.currentPhase = phaseName;
  searchState.abortSignal = false;
  startKeepAlive();
  broadcastStatus();
  try {
    return await taskFn();
  } finally {
    if (searchState.standaloneTask === taskKey) {
      searchState.standaloneTask = null;
      searchState.lastStatusText = "";
      if (!searchState.isRunning) {
        stopKeepAlive();
      }
      broadcastStatus();
    }
  }
}

async function runStandaloneCheckIn() {
  return runStandaloneTaskWrapper("checkin", "checkin", async () => {
    setTaskStatus("checkin", "running", "⏳ Lấy token...");
    searchState.lastStatusText = "📅 Đang lấy token cho Check-In...";
    broadcastStatus();
    let token = await getValidRewardsAccessToken(false);
    if (!token) {
      setTaskStatus("checkin", "error", "❌ Lỗi Token");
      return {
        success: false,
        message: "Không lấy được OAuth token. Hãy kiểm tra đăng nhập Microsoft!"
      };
    }
    setTaskStatus("checkin", "running", "⏳ Đang Check-In...");
    let res = await doDailyCheckInAPI(token);
    if (!res?.success && res?.statusCode === 401 && !searchState.abortSignal) {
      _lastKnownToken = null;
      token = await getValidRewardsAccessToken(true);
      if (token) {
        res = await doDailyCheckInAPI(token);
      }
    }
    if (searchState.abortSignal) {
      setTaskStatus("checkin", "idle", "⏹ Đã dừng");
      return {
        success: false,
        aborted: true,
        message: "Đã dừng Check-In"
      };
    }
    if (res?.success) {
      const label = res.earnedPoints > 0 ? "✅ +" + res.earnedPoints + "đ" : "✅ Đã điểm danh";
      setTaskStatus("checkin", "done", label);
      const toastTabId = await findToastTab();
      const msg = res.earnedPoints > 0
        ? "📅 Check-In thành công! +" + res.earnedPoints + " điểm"
        : "📅 Hôm nay tài khoản đã Check-In rồi!";
      await injectToast(toastTabId, msg, 4000).catch(() => {});
      return {
        success: true,
        earnedPoints: res.earnedPoints || 0,
        message: msg
      };
    }
    setTaskStatus("checkin", "error", "❌ " + (res?.error || "Lỗi API"));
    return {
      success: false,
      message: "Check-In lỗi: " + (res?.error || "Không kết nối được API")
    };
  });
}

async function runStandaloneReadToEarn() {
  return runStandaloneTaskWrapper("readtoearn", "readtoearn", async () => {
    setTaskStatus("readtoearn", "running", "⏳ Lấy token...");
    searchState.lastStatusText = "📰 Đang lấy token cho Đọc báo...";
    broadcastStatus();
    let token = await getValidRewardsAccessToken(false);
    if (!token) {
      setTaskStatus("readtoearn", "error", "❌ Lỗi Token");
      return {
        success: false,
        message: "Không lấy được OAuth token. Hãy kiểm tra đăng nhập Microsoft!"
      };
    }
    setTaskStatus("readtoearn", "running", "⏳ Chuẩn bị đọc...");
    const toastTabId = await findToastTab();
    let res = await doReadToEarnAPI(token, toastTabId);
    if (!res?.success && res?.statusCode === 401 && !searchState.abortSignal) {
      _lastKnownToken = null;
      token = await getValidRewardsAccessToken(true);
      if (token) {
        res = await doReadToEarnAPI(token, toastTabId);
      }
    }
    if (searchState.abortSignal) {
      const partialPts = res?.earnedPoints || 0;
      setTaskStatus("readtoearn", partialPts > 0 ? "warn" : "idle", partialPts > 0 ? "⏹ Dừng (+" + partialPts + "đ)" : "⏹ Đã dừng");
      return {
        success: false,
        aborted: true,
        earnedPoints: partialPts,
        message: "Đã dừng đọc báo (+" + partialPts + " điểm)"
      };
    }
    if (res?.success) {
      const label = res.earnedPoints > 0 ? "✅ +" + res.earnedPoints + "đ (" + res.articlesRead + " bài)" : "✅ Đã đọc đủ";
      setTaskStatus("readtoearn", "done", label);
      const msg = res.earnedPoints > 0
        ? "📰 Đọc báo hoàn tất! +" + res.earnedPoints + " điểm (" + res.articlesRead + " bài)"
        : "📰 Hôm nay đã đọc tối đa số bài báo nhận điểm!";
      await injectToast(toastTabId, msg, 4500).catch(() => {});
      return {
        success: true,
        earnedPoints: res.earnedPoints || 0,
        articlesRead: res.articlesRead || 0,
        message: msg
      };
    }
    const errArt = (res?.articlesRead || 0) + 1;
    setTaskStatus("readtoearn", "error", "❌ Lỗi bài " + errArt);
    return {
      success: false,
      earnedPoints: res?.earnedPoints || 0,
      message: "Đọc báo gián đoạn ở bài " + errArt + " (+" + (res?.earnedPoints || 0) + "đ) — Bấm chạy lại để đọc tiếp!"
    };
  });
}

async function runStandaloneDailySet() {
  return runStandaloneTaskWrapper("dailyset", "dailyset", async () => {
    setTaskStatus("dailyset", "running", "⏳ Đang làm...");
    const res = await doDailySet(false, { includeQuests: false });
    const st = typeof res === "string" ? res : res?.status;
    if (st === "ABORTED" || searchState.abortSignal) {
      setTaskStatus("dailyset", "idle", "⏹ Đã dừng");
      return {
        success: false,
        aborted: true,
        message: "Đã dừng Daily Set"
      };
    }
    if (st === "OK") {
      const clicked = res?.clicked || 0;
      const pts = res?.earnedPoints || 0;
      const label = pts > 0 ? "✅ +" + pts + "đ" : clicked > 0 ? "✅ Xong " + clicked + " thẻ" : "✅ Đã xong hết";
      setTaskStatus("dailyset", "done", label);
      return {
        success: true,
        clicked,
        earnedPoints: pts,
        message: res?.message || "Đã hoàn thành Daily Set!"
      };
    }
    setTaskStatus("dailyset", "error", "❌ " + (st || "Lỗi"));
    return {
      success: false,
      message: "Daily Set lỗi: " + (st || "Không xác định")
    };
  });
}

async function runStandaloneQuests() {
  return runStandaloneTaskWrapper("quest", "quest", async () => {
    setTaskStatus("quest", "running", "⏳ Đang quét Quest...");
    const res = await doQuestsTask({ keepTabOpen: false });
    if (res?.status === "ABORTED" || searchState.abortSignal) {
      setTaskStatus("quest", "idle", "⏹ Đã dừng");
      return {
        success: false,
        aborted: true,
        message: "Đã dừng Quest"
      };
    }
    if (res?.status === "OK") {
      setTaskStatus("quest", "done", res.summaryText || "✅ Đã xong");
      return {
        success: true,
        clicked: res.clicked || 0,
        message: res.message || "Đã hoàn thành các mốc Quest đang mở!"
      };
    }
    setTaskStatus("quest", "error", "❌ " + (res?.status || "Lỗi Quest"));
    return {
      success: false,
      message: "Quest lỗi: " + (res?.status || "Không xác định")
    };
  });
}

async function runStandaloneVisualSearch(options = {}) {
  return runStandaloneTaskWrapper("visualsearch", "visualsearch", async () => {
    setTaskStatus("visualsearch", "running", "⏳ Đang chạy...");
    const res = await doVisualSearch({
      ...options,
      force: true,
      bothModes: true,
      keepTabOpen: false
    });
    if (searchState.abortSignal) {
      setTaskStatus("visualsearch", "idle", "⏹ Đã dừng");
      return {
        success: false,
        aborted: true,
        message: "Đã dừng Visual Search"
      };
    }
    const isDone = Boolean(
      res?.afterStatus?.isCurrentDayCompleted ||
      (res?.afterStatus?.activitiesCompleted >= res?.afterStatus?.activitiesTotal && res?.afterStatus?.activitiesCompleted > 0)
    );
    if (isDone) {
      setTaskStatus("visualsearch", "done", "✅ Ngày " + (res?.afterStatus?.completedDays || 1) + "/7");
    } else {
      setTaskStatus("visualsearch", "error", "❌ Chưa xong (0/1)");
    }
    return res;
  });
}

async function runStandaloneClaimPoints() {
  return runStandaloneTaskWrapper("claim", "claim", async () => {
    setTaskStatus("claim", "running", "⏳ Đang kiểm tra...");
    searchState.lastStatusText = "💰 Đang kiểm tra điểm thưởng chờ nhận...";
    broadcastStatus();
    let res = await autoClaimBonusPoints(null);
    if (!res?.dashRsc) {
      let warmupTab = null;
      try {
        warmupTab = await chrome.tabs.create({
          url: "https://rewards.bing.com/dashboard",
          active: false
        });
        await waitForTabLoad(warmupTab.id, 10000).catch(() => {});
        await delay(2000);
        res = await autoClaimBonusPoints(warmupTab.id);
      } catch (err) {} finally {
        if (warmupTab?.id) {
          chrome.tabs.remove(warmupTab.id).catch(() => {});
        }
      }
    }
    if (searchState.abortSignal) {
      setTaskStatus("claim", "idle", "⏹ Đã dừng");
      return {
        success: false,
        aborted: true,
        message: "Đã dừng Claim điểm"
      };
    }
    if (res?.claimed) {
      setTaskStatus("claim", "done", "✅ +" + res.points + "đ");
      const toastTabId = await findToastTab();
      const msg = "💰 Đã nhận thành công +" + res.points + " điểm thưởng!";
      await injectToast(toastTabId, msg, 4500).catch(() => {});
      return {
        success: true,
        claimed: true,
        points: res.points,
        message: msg
      };
    }
    if (res?.points > 0) {
      setTaskStatus("claim", "error", "❌ Còn " + res.points + "đ");
      return {
        success: false,
        claimed: false,
        points: res.points,
        message: "Phát hiện " + res.points + "đ chờ nhận nhưng chưa claim được — hãy bấm thử lại!"
      };
    }
    setTaskStatus("claim", "done", "✅ 0đ chờ nhận");
    return {
      success: true,
      claimed: false,
      points: 0,
      message: "Hiện không có điểm thưởng nào đang chờ nhận (0đ)."
    };
  });
}

chrome.runtime.onMessage.addListener((item, index, sendResponse) => {
  switch (item.type) {
    case "START_SEARCH":
      if (item.settings) {
        searchState.settings = {
          ...searchState.settings,
          ...item.settings
        };
        saveSettings();
      }
      startSearch();
      sendResponse({
        success: true
      });
      break;
    case "START_SEARCH_ONLY":
      if (item.settings) {
        searchState.settings = {
          ...searchState.settings,
          ...item.settings
        };
        saveSettings();
      }
      startSearch({
        searchOnly: true,
        overrideMode: item.mode === "mobile" ? "mobile" : "desktop"
      });
      sendResponse({
        success: true
      });
      break;
    case "STOP_SEARCH":
      stopAllTasks().then(() => {
        sendResponse({
          success: true
        });
      });
      return true;
    case "GET_STATUS":
      sendResponse(getPublicStatusPayload());
      break;
    case "SYNC_REWARDS_OVERVIEW":
      fetchRewardsQuickOverview(Boolean(item.force)).then(payload => {
        sendResponse(payload);
      }).catch(() => {
        sendResponse(getPublicStatusPayload());
      });
      return true;
    case "UPDATE_SETTINGS":
      searchState.settings = {
        ...searchState.settings,
        ...item.settings
      };
      saveSettings();
      sendResponse({
        success: true
      });
      break;
    case "RESET_KEYWORDS":
      resetKeywords().then(() => sendResponse({
        success: true
      }));
      return true;
    case "CLEAR_CACHE":
      clearBingSession().then(() => sendResponse({
        success: true
      }));
      return true;
    case "GET_ACCOUNT_AGE":
      (async () => {
        try {
          let tempVal = _cachedAccountAge;
          if (tempVal === null && _lastKnownToken) {
            tempVal = await getAccountAge(_lastKnownToken, _lastKnownEmail);
          }
          sendResponse({
            age: tempVal !== null ? tempVal : -1
          });
        } catch (err) {
          sendResponse({
            age: -1
          });
        }
      })();
      return true;
    case "DO_CHECK_IN":
      runStandaloneCheckIn().then(res => sendResponse(res)).catch(err => sendResponse({
        success: false,
        message: err.message
      }));
      return true;
    case "DO_READ_TO_EARN":
      runStandaloneReadToEarn().then(res => sendResponse(res)).catch(err => sendResponse({
        success: false,
        message: err.message
      }));
      return true;
    case "DO_DAILY_SET":
      runStandaloneDailySet().then(res => sendResponse(res)).catch(err => sendResponse({
        success: false,
        message: err.message
      }));
      return true;
    case "DO_QUESTS":
      runStandaloneQuests().then(res => sendResponse(res)).catch(err => sendResponse({
        success: false,
        message: err.message
      }));
      return true;
    case "DO_CLAIM_POINTS":
      runStandaloneClaimPoints().then(res => sendResponse(res)).catch(err => sendResponse({
        success: false,
        message: err.message
      }));
      return true;
    case "GET_VISUAL_SEARCH_STATUS":
      fetchVisualSearchStreakStatus().then(vsStatus => {
        sendResponse(vsStatus);
      }).catch(err => {
        sendResponse({
          isCurrentDayCompleted: false,
          error: err.message
        });
      });
      return true;
    case "DO_VISUAL_SEARCH":
      runStandaloneVisualSearch({
        mode: item.mode,
        imageUrl: item.imageUrl,
        imageDataUrl: item.imageDataUrl,
        fileName: item.fileName
      }).then(res => {
        sendResponse(res);
      }).catch(err => {
        sendResponse({
          success: false,
          error: err.message
        });
      });
      return true;
    case "CHECK_LICENSE":
      sendResponse({
        active: true,
        message: ""
      });
      break;
  }
  return true;
});
function blockWebRTCLeak() {
  if (chrome.privacy && chrome.privacy.network) {
    const optionsObj = {
      value: "disable_non_proxied_udp"
    };
    chrome.privacy.network.webRTCIPHandlingPolicy.set(optionsObj, () => {
      console.log("[BingAutoSearch] 🛡️ Đã bật khiên chống rò rỉ IP (WebRTC Blocked).");
    });
  }
}
blockWebRTCLeak();
(async () => {
  await loadSettings();
  await saveSettings();
})();
disableMobileUA();
tryRecoverSearch();
chrome.runtime.onStartup.addListener(() => {
  console.log("[BingAutoSearch] Browser Started - onStartup Triggered!");
});
async function attemptFarmStart() {
  let numVal = 0;
  while (true) {
    numVal++;
    try {
      const abortCtrl = new AbortController();
      const timerId = setTimeout(() => abortCtrl.abort(), 5000);
      await fetch("https://www.bing.com/favicon.ico", {
        signal: abortCtrl.signal,
        mode: "no-cors"
      });
      clearTimeout(timerId);
      console.log("[BingAutoSearch] 🤖 Farm Mode: Mạng OK (attempt " + numVal + "). Khởi động Tool...");
      startSearch();
      return;
    } catch (err) {
      const tempVal = numVal <= 2 ? 5000 : numVal <= 5 ? 10000 : 30000;
      console.warn("[BingAutoSearch] 🤖 Farm Mode: Mạng chưa sẵn sàng (attempt " + numVal + "). Chờ " + tempVal / 1000 + "s...");
      await new Promise(item => setTimeout(item, tempVal));
    }
  }
}
setTimeout(async () => {
  try {
    const sessionData = await chrome.storage.session.get(["farmModeStarted"]);
    if (!sessionData.farmModeStarted) {
      await loadSettings();
      if (searchState.settings && searchState.settings.farmMode) {
        console.log("[BingAutoSearch] 🤖 AUTO FARM MODE ON: Automatically starting sequence in 3 seconds...");
        await chrome.storage.session.set({
          farmModeStarted: true
        });
        setTimeout(() => {
          attemptFarmStart();
        }, 3000);
      }
    }
  } catch (err) {
    console.warn("[BingAutoSearch] Error checking farm startup logic:", err);
  }
}, 2000);




