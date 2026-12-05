self.addEventListener("unhandledrejection", item => {
  if (item.reason && item.reason.message === "ABORT_SIGNAL") {
    item.preventDefault();
  }
});
importScripts("crypto-js.min.js");
importScripts("keywords.js");
importScripts("explore_queries.js");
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
const BING_HEADERS_RULE_ID = 3;
let searchState = {
  isRunning: false,
  standaloneTask: null,
  isSearchOnlyRun: false,
  activeSearchMode: null,
  sessionMobileTarget: null,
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
  activeAccountId: "",
  activeAccountRuid: "",
  activeAccountEmail: "",
  activeDayCycleKey: "",
  dailyPointsLedger: {},
  taskStatuses: {
    checkin: { state: "idle", text: "Sẵn sàng" },
    readtoearn: { state: "idle", text: "Sẵn sàng" },
    dailyset: { state: "idle", text: "Sẵn sàng" },
    quest: { state: "idle", text: "Sẵn sàng" },
    explore: { state: "idle", text: "Sẵn sàng" },
    visualsearch: { state: "idle", text: "Sẵn sàng" },
    streakperk: { state: "idle", text: "Sẵn sàng" },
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
    autoExploreBing: true,
    autoVisualSearch: true,
    autoStreakPerk: true,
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
    explore: { state: "idle", text: "Sẵn sàng" },
    visualsearch: { state: "idle", text: "Sẵn sàng" },
    streakperk: { state: "idle", text: "Sẵn sàng" },
    claim: { state: "idle", text: "Sẵn sàng" },
    searchpc: { state: "idle", text: "Sẵn sàng" },
    searchmobile: { state: "idle", text: "Sẵn sàng" }
  };
}

function createDefaultPointsLedger() {
  return {
    checkin: { points: 0, maxPoints: null, detail: "", verifiedAppDone: false, checkInPoints: 0, appPromoPoints: 0, source: "" },
    readtoearn: { points: 0, maxPoints: 30, detail: "" },
    dailyset: { points: 0, maxPoints: null, detail: "" },
    quest: { points: 0, maxPoints: null, detail: "" },
    explore: { points: 0, maxPoints: null, detail: "" },
    visualsearch: { points: 0, maxPoints: 5, detail: "" },
    streakperk: { points: 0, maxPoints: null, detail: "" },
    claim: { points: 0, maxPoints: null, detail: "" },
    searchpc: { points: 0, maxPoints: 90, detail: "" },
    searchmobile: { points: 0, maxPoints: 60, detail: "" }
  };
}

var _balanceTelemetryByAccount = {};

function getActiveCycleStorageToken() {
  const cyc = String(searchState.activeDayCycleKey || "").trim();
  if (cyc) {
    const endMs = Date.parse(cyc);
    if (Number.isFinite(endMs)) {
      if (endMs > Date.now() - 60000) {
        return "cycle:" + cyc;
      }
    } else if (/^\d{2}\/\d{2}\/\d{4}$/.test(cyc)) {
      return "fdate:" + cyc;
    }
  }
  return getLocalTodayStr();
}

function sanitizeCheckInLedgerInPlace() {
  const ci = searchState.dailyPointsLedger?.checkin;
  if (!ci) return false;
  const rawCiPts = Number(ci.checkInPoints) || 0;
  const rawPromoPts = Number(ci.appPromoPoints) || 0;
  const rawTotalPts = Number(ci.points) || 0;
  if (rawCiPts > 50 || rawTotalPts > 50 + rawPromoPts) {
    searchState.dailyPointsLedger.checkin = {
      points: 0,
      maxPoints: null,
      detail: "",
      checkInPoints: 0,
      appPromoPoints: 0,
      verifiedAppDone: false
    };
    if (searchState.taskStatuses?.checkin && /105/.test(String(searchState.taskStatuses.checkin.text || ""))) {
      searchState.taskStatuses.checkin = { state: "idle", text: "Sẵn sàng" };
    }
    return true;
  }
  return false;
}

function ensureTodayTaskStatuses() {
  const cycleToken = getActiveCycleStorageToken();
  const localToday = getLocalTodayStr();
  if (
    searchState.taskStatusesDate !== cycleToken &&
    !(cycleToken.startsWith("cycle:") && searchState.taskStatusesDate === localToday)
  ) {
    searchState.taskStatuses = createDefaultTaskStatuses();
    searchState.dailyPointsLedger = createDefaultPointsLedger();
    searchState.taskStatusesDate = cycleToken;
  } else {
    if (searchState.taskStatusesDate !== cycleToken) {
      searchState.taskStatusesDate = cycleToken;
    }
    if (!searchState.dailyPointsLedger || Object.keys(searchState.dailyPointsLedger).length === 0) {
      searchState.dailyPointsLedger = createDefaultPointsLedger();
    }
  }
  sanitizeCheckInLedgerInPlace();
}

function recordTaskPoints(key, { points, addPoints, maxPoints, detail, verifiedAppDone, checkInPoints, appPromoPoints, source } = {}) {
  ensureTodayTaskStatuses();
  if (!searchState.dailyPointsLedger[key]) {
    searchState.dailyPointsLedger[key] = { points: 0, maxPoints: null, detail: "" };
  }
  const entry = searchState.dailyPointsLedger[key];
  if (typeof points === "number" && Number.isFinite(points)) {
    entry.points = Math.max(0, Math.round(points));
  } else if (typeof addPoints === "number" && Number.isFinite(addPoints) && addPoints > 0) {
    entry.points = Math.max(0, Math.round((entry.points || 0) + addPoints));
  }
  if (maxPoints !== undefined) {
    entry.maxPoints = maxPoints;
  }
  if (typeof detail === "string" && detail) {
    entry.detail = detail;
  }
  if (typeof verifiedAppDone === "boolean") {
    entry.verifiedAppDone = verifiedAppDone;
  }
  if (typeof checkInPoints === "number" && Number.isFinite(checkInPoints)) {
    entry.checkInPoints = Math.max(0, Math.round(checkInPoints));
  }
  if (typeof appPromoPoints === "number" && Number.isFinite(appPromoPoints)) {
    entry.appPromoPoints = Math.max(0, Math.round(appPromoPoints));
  }
  if (typeof source === "string" && source) {
    entry.source = source;
  }
  chrome.storage.local.set({
    dailyPointsLedger: searchState.dailyPointsLedger,
    taskStatusesDate: searchState.taskStatusesDate
  }).catch(() => {});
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
    "dailyPointsLedger",
    "taskStatusesDate",
    "activeAccountId",
    "activeAccountRuid",
    "activeAccountEmail",
    "activeDayCycleKey",
    "oauthTokensByAccount",
    "balanceTelemetryByAccount",
    "farmDefaultMigratedV2",
    "smartDefaultMigratedV1",
    "dailyDefaultMigratedV1",
    "visualDefaultMigratedV1"
  ]);
  if (storageData.oauthTokensByAccount && typeof storageData.oauthTokensByAccount === "object") {
    _oauthTokensByAccount = { ...storageData.oauthTokensByAccount };
    _oauthTokensLoaded = true;
  }
  if (storageData.balanceTelemetryByAccount && typeof storageData.balanceTelemetryByAccount === "object") {
    _balanceTelemetryByAccount = { ...storageData.balanceTelemetryByAccount };
  }
  if (storageData.activeAccountId) {
    searchState.activeAccountId = storageData.activeAccountId;
  }
  if (storageData.activeAccountRuid) {
    searchState.activeAccountRuid = storageData.activeAccountRuid;
  }
  if (storageData.activeAccountEmail) {
    searchState.activeAccountEmail = storageData.activeAccountEmail;
  }
  if (storageData.activeDayCycleKey) {
    searchState.activeDayCycleKey = storageData.activeDayCycleKey;
  }
  const cycleToken = getActiveCycleStorageToken();
  const todayStr = getLocalTodayStr();
  const validStoredDate =
    storageData.taskStatusesDate === cycleToken ||
    storageData.taskStatusesDate === todayStr;
  if (validStoredDate && storageData.taskStatuses) {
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
    searchState.dailyPointsLedger = {
      ...createDefaultPointsLedger(),
      ...(storageData.dailyPointsLedger || {})
    };
    searchState.taskStatusesDate = cycleToken;
    if (sanitizeCheckInLedgerInPlace()) {
      chrome.storage.local.set({
        dailyPointsLedger: searchState.dailyPointsLedger,
        taskStatuses: searchState.taskStatuses,
        taskStatusesDate: searchState.taskStatusesDate
      }).catch(() => {});
    }
  } else {
    searchState.taskStatuses = createDefaultTaskStatuses();
    searchState.dailyPointsLedger = createDefaultPointsLedger();
    searchState.taskStatusesDate = cycleToken;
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
    if (!searchState.settings.farmMode) {
      if (!searchState.settings.searchCount || searchState.settings.searchCount <= 0) {
        searchState.settings.searchCount = 30;
      }
      if (!searchState.settings.mobileSearchCount || searchState.settings.mobileSearchCount <= 0) {
        searchState.settings.mobileSearchCount = 20;
      }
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
      autoExploreBing: searchState.settings.autoExploreBing,
      autoStreakPerk: searchState.settings.autoStreakPerk,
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
    if (searchState._pendingCatchUpMobileCount > 0 && searchState.currentPhase === "desktop") {
      const mobCatchUpCount = searchState._pendingCatchUpMobileCount;
      searchState._pendingCatchUpMobileCount = 0;
      setTaskStatus("searchpc", "done", "✅ Đã bù đủ PC", false);
      searchState.currentPhase = "mobile";
      searchState.currentSearch = 0;
      searchState.totalSearches = mobCatchUpCount;
      searchState.pendingKeyword = null;
      searchState.lastStatusText = "📱 Chuyển sang chạy bù Search Mobile (" + mobCatchUpCount + " lượt)...";
      await clearBingSession();
      await enableMobileUA();
      await delay(4000);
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
      try {
        const createdTab = await chrome.tabs.create({
          url: "https://www.bing.com/fd/auth/signin?action=interactive&provider=windows_live_id&return_url=https%3A%2F%2Fwww.bing.com%2F&device=mobile",
          active: false
        });
        await waitForTabLoad(createdTab.id);
        await delay(4000);
        await chrome.tabs.remove(createdTab.id).catch(() => {});
      } catch (err) {}
      setTimeout(() => performSearch(), 1000);
      return;
    }
    if (effectiveSearchMode === "both" && searchState.currentPhase === "desktop" && !searchState._catchUpPassDone) {
      setTaskStatus("searchpc", "done", "✅ Xong lượt PC", false);
      searchState.currentPhase = "mobile";
      searchState.currentSearch = 0;
      searchState.totalSearches = searchState.sessionMobileTarget !== null
        ? searchState.sessionMobileTarget
        : (searchState.settings.mobileSearchCount || 20);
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
    if (!searchState._catchUpPassDone && !searchState.abortSignal) {
      searchState._catchUpPassDone = true;
      const sweepRes = await executeEndOfRunCatchUpSweep({
        wasSearchOnly: searchState.isSearchOnlyRun,
        effectiveMode: effectiveSearchMode
      });
      if (sweepRes?.startedExtraSearches) {
        return;
      }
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
function withPromiseTimeout(promise, ms, fallbackValue = null) {
  return new Promise(resolve => {
    let settled = false;
    const tId = setTimeout(() => {
      if (!settled) {
        settled = true;
        resolve(fallbackValue);
      }
    }, ms);
    Promise.resolve(promise)
      .then(val => {
        if (!settled) {
          settled = true;
          clearTimeout(tId);
          resolve(val);
        }
      })
      .catch(() => {
        if (!settled) {
          settled = true;
          clearTimeout(tId);
          resolve(fallbackValue);
        }
      });
  });
}
async function tryRecoverSearch() {
  if (!searchState.isRunning) {
    const [storageData, sessionData] = await Promise.all([
      chrome.storage.local.get(["searchRunning", "searchStateBackup"]).catch(() => ({})),
      chrome.storage.session?.get
        ? chrome.storage.session.get(["activeSearchSession"]).catch(() => ({}))
        : Promise.resolve({})
    ]);
    if (storageData.searchRunning && storageData.searchStateBackup) {
      const tempVal = storageData.searchStateBackup;
      const lastTouchMs = Number(tempVal.updatedAt || tempVal.startTime) || 0;
      const isSameLiveSession =
        Boolean(sessionData?.activeSearchSession) &&
        lastTouchMs > 0 &&
        Date.now() - lastTouchMs < 15 * 60 * 1000;
      if (!isSameLiveSession) {
        console.log("[BingAutoSearch] 🧹 Dọn dẹp trạng thái phiên chạy cũ từ lần mở trình duyệt trước (tránh khóa nút UI).");
        clearSearchBackup();
        return;
      }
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
function extractJsonWithEndAt(str, startIdx) {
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
            return {
              value: JSON.parse(str.slice(start, i + 1)),
              start,
              end: i + 1
            };
          } catch (err) {
            return null;
          }
        }
      }
    }
  }
  return null;
}
function extractJsonFromStrAt(str, startIdx) {
  const res = extractJsonWithEndAt(str, startIdx);
  return res ? res.value : null;
}
function extractAllJsonObjectsContaining(str, needle, maxLookback = 2600) {
  const results = [];
  if (!str || !needle) {
    return results;
  }
  const seenRanges = new Set();
  let searchFrom = 0;
  while (searchFrom < str.length) {
    const idx = str.indexOf(needle, searchFrom);
    if (idx === -1) {
      break;
    }
    searchFrom = idx + needle.length;
    const minPos = Math.max(0, idx - maxLookback);
    for (let b = idx; b >= minPos; b--) {
      if (str[b] !== "{") {
        continue;
      }
      const parsed = extractJsonWithEndAt(str, b);
      if (
        parsed &&
        parsed.end >= idx + needle.length &&
        parsed.value &&
        typeof parsed.value === "object" &&
        !Array.isArray(parsed.value)
      ) {
        const rangeKey = parsed.start + ":" + parsed.end;
        if (!seenRanges.has(rangeKey)) {
          seenRanges.add(rangeKey);
          results.push(parsed.value);
        }
        break;
      }
    }
  }
  return results;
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
  return withPromiseTimeout((async () => {
    try {
      const res = await fetch("https://www.bing.com/rewards/panelflyout?channel=bingflyout&partnerId=BingRewards", {
        credentials: "include",
        cache: "no-store",
        signal: AbortSignal.timeout(7000)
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
  })(), 7500, null);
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
function resolveConsistentSearchCounters(earnRsc, vm) {
  const pcObj = earnRsc ? extractBestPointsCounters(earnRsc) : null;
  const rscBalMatch = (earnRsc || "").match(/"balance"\s*:\s*(\d+)/);
  const rscBal = rscBalMatch ? parseInt(rscBalMatch[1], 10) : NaN;
  const flyBal = Number(vm?.flyoutResult?.userStatus?.availablePoints);
  const counters = vm?.flyoutResult?.userStatus?.counters || null;

  const domainDesync = Boolean(
    Number.isFinite(rscBal) &&
    Number.isFinite(flyBal) &&
    Math.abs(rscBal - flyBal) > 250
  );

  if (domainDesync && counters) {
    const pcAttr = counters.PCSearch?.[0]?.attributes || {};
    const mobAttr = counters.MobileSearch?.[0]?.attributes || {};
    const pcDone = parseInt(counters.PCSearch?.[0]?.pointProgress ?? pcAttr.progress, 10) || 0;
    const pcMax = parseInt(counters.PCSearch?.[0]?.pointProgressMax ?? pcAttr.max, 10) || 0;
    const mobileDone = parseInt(counters.MobileSearch?.[0]?.pointProgress ?? mobAttr.progress, 10) || 0;
    const mobileMax = parseInt(counters.MobileSearch?.[0]?.pointProgressMax ?? mobAttr.max, 10) || 0;
    const todayPoints = parseInt(vm?.flyoutResult?.levelInfoPromotion?.attributes?.todays_points, 10) || 0;
    console.warn("[SyncGuard] ⚠️ Lệch phiên cookie giữa www.bing.com (balance=" + flyBal + ") và rewards.bing.com (balance=" + rscBal + ") → ưu tiên bộ đếm từ www.bing.com (PC=" + pcDone + "/" + pcMax + ", Mobile=" + mobileDone + "/" + mobileMax + ")!");
    return {
      hasCounters: pcMax > 0 || mobileMax > 0,
      source: "flyout_desync_guard",
      domainDesync: true,
      pcObj: null,
      todayPoints,
      pcDone,
      pcMax,
      mobileDone,
      mobileMax
    };
  }

  if (pcObj) {
    let todayPoints = parseInt(pcObj.totalPoints, 10) || 0;
    let pcDone = parseInt(pcObj.pc?.progress, 10) || 0;
    let pcMax = parseInt(pcObj.pc?.max, 10) || 0;
    let mobileDone = parseInt(pcObj.mobile?.progress, 10) || 0;
    let mobileMax = parseInt(pcObj.mobile?.max, 10) || 0;
    if (pcMax === 0 && mobileMax === 0 && pcObj.bingSearch) {
      pcDone = parseInt(pcObj.bingSearch.progress, 10) || 0;
      pcMax = parseInt(pcObj.bingSearch.max, 10) || 0;
    }
    if (counters) {
      const pcAttr = counters.PCSearch?.[0]?.attributes || {};
      const mobAttr = counters.MobileSearch?.[0]?.attributes || {};
      const flyPcDone = parseInt(counters.PCSearch?.[0]?.pointProgress ?? pcAttr.progress, 10) || 0;
      const flyPcMax = parseInt(counters.PCSearch?.[0]?.pointProgressMax ?? pcAttr.max, 10) || 0;
      const flyMobDone = parseInt(counters.MobileSearch?.[0]?.pointProgress ?? mobAttr.progress, 10) || 0;
      const flyMobMax = parseInt(counters.MobileSearch?.[0]?.pointProgressMax ?? mobAttr.max, 10) || 0;
      const flyToday = parseInt(vm?.flyoutResult?.levelInfoPromotion?.attributes?.todays_points, 10) || 0;
      if (flyPcMax > 0) pcMax = Math.max(pcMax, flyPcMax);
      if (flyMobMax > 0) mobileMax = Math.max(mobileMax, flyMobMax);
      if (flyPcDone > pcDone) pcDone = pcMax > 0 ? Math.min(pcMax, flyPcDone) : flyPcDone;
      if (flyMobDone > mobileDone) mobileDone = mobileMax > 0 ? Math.min(mobileMax, flyMobDone) : flyMobDone;
      if (flyToday > todayPoints) todayPoints = flyToday;
    }
    return {
      hasCounters: pcMax > 0 || mobileMax > 0,
      source: "earn_rsc",
      domainDesync: false,
      pcObj,
      todayPoints,
      pcDone,
      pcMax,
      mobileDone,
      mobileMax
    };
  }

  if (counters) {
    const pcAttr = counters.PCSearch?.[0]?.attributes || {};
    const mobAttr = counters.MobileSearch?.[0]?.attributes || {};
    const todayPoints = parseInt(vm?.flyoutResult?.levelInfoPromotion?.attributes?.todays_points, 10) || 0;
    const pcDone = parseInt(counters.PCSearch?.[0]?.pointProgress ?? pcAttr.progress, 10) || 0;
    const pcMax = parseInt(counters.PCSearch?.[0]?.pointProgressMax ?? pcAttr.max, 10) || 0;
    const mobileDone = parseInt(counters.MobileSearch?.[0]?.pointProgress ?? mobAttr.progress, 10) || 0;
    const mobileMax = parseInt(counters.MobileSearch?.[0]?.pointProgressMax ?? mobAttr.max, 10) || 0;
    return {
      hasCounters: pcMax > 0 || mobileMax > 0,
      source: "flyout",
      domainDesync,
      pcObj: null,
      todayPoints,
      pcDone,
      pcMax,
      mobileDone,
      mobileMax
    };
  }

  return {
    hasCounters: false,
    source: "none",
    domainDesync,
    pcObj: null,
    todayPoints: 0,
    pcDone: 0,
    pcMax: 0,
    mobileDone: 0,
    mobileMax: 0
  };
}

async function scrapeEarnBreakdown(existingTabId) {
  try {
    const [earnSettled, vmSettled] = await Promise.allSettled([
      fetch("https://rewards.bing.com/earn?_=" + Date.now(), {
        credentials: "include",
        cache: "no-store",
        headers: {
          "Cache-Control": "no-cache",
          Pragma: "no-cache"
        }
      }).then(r => (r.ok ? r.text() : "")),
      fetchFlyoutViewModel()
    ]);
    const earnHtml = earnSettled.status === "fulfilled" ? earnSettled.value : "";
    const vm = vmSettled.status === "fulfilled" ? vmSettled.value : null;
    const rsc = earnHtml ? extractRscStreamText(earnHtml) : "";
    const resolved = resolveConsistentSearchCounters(rsc, vm);
    if (resolved.hasCounters) {
      console.log("[BingAutoSearch] 📊 scrapeEarnBreakdown (" + resolved.source + "): Today=" + resolved.todayPoints + " | PC=" + resolved.pcDone + "/" + resolved.pcMax + " | Mobile=" + resolved.mobileDone + "/" + resolved.mobileMax);
      return {
        todayPoints: resolved.todayPoints,
        pcDone: resolved.pcDone,
        pcMax: resolved.pcMax,
        mobileDone: resolved.mobileDone,
        mobileMax: resolved.mobileMax
      };
    }
  } catch (err) {
    console.warn("[BingAutoSearch] scrapeEarnBreakdown error:", err.message);
  }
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
  const isCatchUpOnly = Boolean(runOptions.catchUpOnly);
  const overrideMode = runOptions.overrideMode || null;
  searchState.isRunning = true;
  searchState.isSearchOnlyRun = isSearchOnly;
  searchState.activeSearchMode = overrideMode;
  searchState.sessionMobileTarget = null;
  searchState.searchesAlreadyMaxed = false;
  searchState._catchUpPassDone = false;
  searchState._pendingCatchUpMobileCount = 0;
  searchState._suppressDoneTabOnce = Boolean(runOptions.silentDoneTab);
  searchState.catchUpFixedCount = 0;
  searchState.catchUpFixedLabels = [];
  searchState.abortSignal = false;
  searchState.isDetectingRank = !isSearchOnly && !isCatchUpOnly && Boolean(searchState.settings.farmMode);
  searchState.lastStatusText = isCatchUpOnly
    ? "🔍 Đang quét lại toàn bộ mục còn sót để chạy bù..."
    : (isSearchOnly
        ? (overrideMode === "mobile" ? "📱 Đang chuẩn bị Search Mobile..." : "💻 Đang chuẩn bị Search PC...")
        : "🚀 Đang khởi động phiên chạy...");
  broadcastStatus();
  if (!searchState.settings.keywordLang) {
    await loadSettings();
  }
  if (isCatchUpOnly) {
    searchState._catchUpPassDone = true;
    searchState.startTime = Date.now();
    searchState.completedTotal = 0;
    searchState.currentSearch = 0;
    searchState.totalSearches = 0;
    searchState.pendingKeyword = null;
    startKeepAlive();
    broadcastStatus();
    const sweepRes = await executeEndOfRunCatchUpSweep({
      wasSearchOnly: false,
      effectiveMode: searchState.settings.searchMode || "both",
      forceAllTasks: true
    });
    if (sweepRes?.startedExtraSearches) {
      return;
    }
    await stopSearch(true);
    return;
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
      setTaskStatus("searchpc", "done", "✅ Đã đủ lượt", false);
      setTaskStatus("searchmobile", "done", "✅ Đã đủ lượt", false);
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

  if (!isSearchOnly && searchState.settings.autoStreakPerk !== false) {
    try {
      searchState.currentPhase = "streakperk";
      searchState.lastStatusText = "🛡️ Đang kiểm tra Bảo vệ Streak & Perk x2 Search...";
      setTaskStatus("streakperk", "running", "⏳ Đang kiểm tra...");
      const spRes = await doStreakProtectionAndPerkTask();
      if (!searchState.isRunning || searchState.abortSignal) {
        setTaskStatus("streakperk", "idle", "⏹ Đã dừng");
        stopSearch();
        return;
      }
      if (spRes?.status === "OK") {
        setTaskStatus("streakperk", spRes.stateBadge || "done", spRes.summaryText || "✅ Đã kiểm tra");
      } else {
        setTaskStatus("streakperk", "error", "❌ Lỗi kiểm tra");
      }
    } catch (spErr) {
      console.warn("[BingAutoSearch] ⚠️ StreakProtection/Perk lỗi (không ảnh hưởng search):", spErr.message);
      setTaskStatus("streakperk", "error", "❌ Lỗi kiểm tra");
    }
  }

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
    setTaskStatus("dailyset", "done", dsClicked > 0 ? "✅ Xong " + dsClicked + " thẻ" : "✅ Đã xong");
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

  if (!isSearchOnly && searchState.settings.autoExploreBing !== false) {
    try {
      searchState.currentPhase = "explore";
      searchState.lastStatusText = "🧭 Đang làm Explore on Bing...";
      setTaskStatus("explore", "running", "⏳ Đang làm Explore...");
      const exRes = await doExploreOnBingTask({ keepTabOpen: true });
      if (!searchState.isRunning || searchState.abortSignal) {
        setTaskStatus("explore", "idle", "⏹ Đã dừng");
        stopSearch();
        return;
      }
      if (exRes?.status === "OK") {
        setTaskStatus("explore", "done", exRes.summaryText || "✅ Đã xong");
      } else {
        setTaskStatus("explore", "error", "❌ Lỗi Explore");
      }
    } catch (exErr) {
      console.warn("[BingAutoSearch] ⚠️ Explore on Bing lỗi (không ảnh hưởng search):", exErr.message);
      setTaskStatus("explore", "error", "❌ Lỗi Explore");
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
        setTaskStatus("visualsearch", "done", "✅ Ngày " + (vsRes.afterStatus?.currentDay || vsRes.afterStatus?.completedDays || 1) + "/7");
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
            setTaskStatus("checkin", "done", "✅ Đã điểm danh");
          } else if (!searchState.abortSignal) {
            setTaskStatus("checkin", "error", "❌ Lỗi Check-In");
          }
        }
        if (tempVal4.enableReadToEarn !== false && !tempVal6 && !searchState.abortSignal) {
          searchState.currentPhase = "readtoearn";
          setTaskStatus("readtoearn", "running", "⏳ Đang đọc báo...");
          await injectToast(toastTabId, "📰 Đang đọc báo (10 bài)...", 0);
          const rteRes = await doReadToEarnAPI(tempVal3, toastTabId);
          if (rteRes?.success) {
            const maxArt = Math.max(1, Math.round((rteRes.pointMax || 30) / 3));
            setTaskStatus("readtoearn", "done", "✅ Đủ " + maxArt + "/" + maxArt + " bài");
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

  if (!isSearchOnly && (searchState.settings.autoDailySet !== false || searchState.settings.autoQuest !== false || searchState.settings.autoExploreBing !== false || searchState.settings.enableCheckIn !== false || searchState.settings.enableReadToEarn !== false)) {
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
          console.log("[BingAutoSearch] 🎉 Re-check: Đã đủ 100% lượt Search!");
          if (searchState.settings.farmMode) {
            searchState.settings.searchCount = 0;
            searchState.settings.mobileSearchCount = 0;
            searchState.settings.searchMode = "desktop";
          }
          searchState.totalSearches = 0;
          searchState.sessionMobileTarget = 0;
          const pcTotalTurns = Math.max(1, Math.round(earnBreakdown.pcMax / 3));
          setTaskStatus("searchpc", "done", "✅ Đủ " + pcTotalTurns + "/" + pcTotalTurns + " lượt", false);
          if (earnBreakdown.mobileMax > 0) {
            const mobTotalTurns = Math.max(1, Math.round(earnBreakdown.mobileMax / 3));
            setTaskStatus("searchmobile", "done", "✅ Đủ " + mobTotalTurns + "/" + mobTotalTurns + " lượt", false);
          }
          if (!searchState._catchUpPassDone && !searchState.abortSignal) {
            searchState._catchUpPassDone = true;
            const cu = await executeEndOfRunCatchUpSweep({
              wasSearchOnly: isSearchOnly,
              effectiveMode: searchState.activeSearchMode || searchState.settings.searchMode
            });
            if (cu?.startedExtraSearches) {
              return;
            }
          }
          await stopSearch(true);
          return;
        }
        const tempVal5 = searchState.settings.searchCount;
        const tempVal6 = searchState.settings.mobileSearchCount;
        if (tempVal3 > tempVal5 || tempVal4 > tempVal6) {
          console.log("[BingAutoSearch] 🆙 Level-up detected! Quota cũ: PC=" + tempVal5 + " Mobile=" + tempVal6 + " → mới: PC=" + tempVal3 + " Mobile=" + tempVal4);
          searchState.totalSearches = tempVal3 > 0 ? tempVal3 : tempVal4;
          searchState.sessionMobileTarget = tempVal4;
          const nextMode = tempVal3 > 0 && tempVal4 > 0 ? "both" : (tempVal3 > 0 ? "desktop" : "mobile");
          searchState.activeSearchMode = nextMode;
          if (searchState.settings.farmMode) {
            searchState.settings.searchCount = tempVal3;
            searchState.settings.mobileSearchCount = tempVal4;
            searchState.settings.searchMode = nextMode;
            await saveSettings();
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
          broadcastStatus();
        } else if (tempVal3 < tempVal5 || tempVal4 < tempVal6) {
          console.log("[BingAutoSearch] 📉 Re-check: Chạy bù phần còn thiếu phiên này PC=" + tempVal5 + "→" + tempVal3 + " Mobile=" + tempVal6 + "→" + tempVal4 + " (giữ nguyên cấu hình gốc)");
          searchState.totalSearches = tempVal3 > 0 ? tempVal3 : tempVal4;
          searchState.sessionMobileTarget = tempVal4;
          if (tempVal3 === 0 && earnBreakdown.pcMax > 0) {
            const pcTotalTurns = Math.max(1, Math.round(earnBreakdown.pcMax / 3));
            setTaskStatus("searchpc", "done", "✅ Đủ " + pcTotalTurns + "/" + pcTotalTurns + " lượt", false);
          }
          if (tempVal4 === 0 && earnBreakdown.mobileMax > 0) {
            const mobTotalTurns = Math.max(1, Math.round(earnBreakdown.mobileMax / 3));
            setTaskStatus("searchmobile", "done", "✅ Đủ " + mobTotalTurns + "/" + mobTotalTurns + " lượt", false);
          }
          if (tempVal3 > 0 && tempVal4 > 0) {
            searchState.activeSearchMode = "both";
          } else if (tempVal3 > 0) {
            searchState.activeSearchMode = "desktop";
          } else if (tempVal4 > 0) {
            searchState.activeSearchMode = "mobile";
          }
          if (searchState.settings.farmMode) {
            searchState.settings.searchCount = tempVal3;
            searchState.settings.mobileSearchCount = tempVal4;
            searchState.settings.searchMode = searchState.activeSearchMode || searchState.settings.searchMode;
            await saveSettings();
          }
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
    console.log("[BingAutoSearch] 🎉 Không còn lượt tìm kiếm nào cần chạy (0 lượt)! Quét kiểm tra lần cuối...");
    if (!searchState._catchUpPassDone && !searchState.abortSignal) {
      searchState._catchUpPassDone = true;
      const cu = await executeEndOfRunCatchUpSweep({
        wasSearchOnly: isSearchOnly,
        effectiveMode: searchState.activeSearchMode || searchState.settings.searchMode
      });
      if (cu?.startedExtraSearches) {
        return;
      }
    }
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
const STREAK_PROTECTION_ACTION_NAMES = [
  "reportSetStreakProtection",
  "setStreakProtection",
  "updateStreakProtection",
  "reportEnableStreakProtection",
  "reportToggleStreakProtection",
  "reportStreakProtection"
];

let _rewardsActionCache = {
  buildId: "",
  actions: {},
  scannedChunks: new Set()
};

function extractRewardsDplId(html) {
  if (!html) {
    return "";
  }
  const m = html.match(/data-dpl-id="([^"]+)"/) || html.match(/\?dpl=([^"&'\\]+)/);
  return m ? m[1] : "";
}

function extractRewardsBuildId(html) {
  if (!html) {
    return "";
  }
  const bm = html.match(/\/_next\/static\/([^/"'\\]+)\/_buildManifest\.js/);
  if (bm && bm[1]) {
    return bm[1];
  }
  return extractRewardsDplId(html);
}

function parseServerReferencesFromChunk(jsText, outMap) {
  if (!jsText || !outMap) {
    return;
  }
  const ignoredNames = new Set([
    "callServer",
    "findSourceMapURL",
    "encodeFormAction",
    "default"
  ]);
  const patterns = [
    /createServerReference\s*\)?\s*\(\s*"([a-f0-9]{40,64})"([\s\S]{0,800}?)\)/g,
    /registerServerReference\s*\)?\s*\([^,]+,\s*"([a-f0-9]{40,64})"([\s\S]{0,800}?)\)/g
  ];
  for (const pat of patterns) {
    let m;
    while ((m = pat.exec(jsText)) !== null) {
      const actionId = m[1];
      const tail = m[2] || "";
      const strLiterals = [...tail.matchAll(/"([A-Za-z_$][\w$]*)"/g)]
        .map(sm => sm[1])
        .filter(name => name && !ignoredNames.has(name));
      if (strLiterals.length > 0) {
        const exportName = strLiterals[strLiterals.length - 1];
        if (!outMap[exportName]) {
          outMap[exportName] = actionId;
        }
      }
    }
  }
}

async function discoverRewardsActionIds(htmlList = [], requiredNames = [], requireAny = false) {
  const htmls = Array.isArray(htmlList) ? htmlList.filter(Boolean) : [htmlList].filter(Boolean);
  for (const h of htmls) {
    const bid = extractRewardsBuildId(h);
    if (bid && _rewardsActionCache.buildId && _rewardsActionCache.buildId !== bid) {
      _rewardsActionCache = {
        buildId: bid,
        actions: {},
        scannedChunks: new Set()
      };
      break;
    } else if (bid && !_rewardsActionCache.buildId) {
      _rewardsActionCache.buildId = bid;
      break;
    }
  }

  const isSatisfied = () => {
    if (!requiredNames || requiredNames.length === 0) {
      return false;
    }
    if (requireAny) {
      return requiredNames.some(n => Boolean(_rewardsActionCache.actions[n]));
    }
    return requiredNames.every(n => Boolean(_rewardsActionCache.actions[n]));
  };

  if (isSatisfied()) {
    return _rewardsActionCache.actions;
  }

  const chunkPaths = [];
  const seenPaths = new Set();
  for (const rawHtml of htmls) {
    const normalized = rawHtml.replace(/\\\//g, "/");
    const chunkRegex = /(\/_next\/static\/chunks\/[A-Za-z0-9_.\-/]+\.js(?:\?dpl=[A-Za-z0-9_.-]+)?)/g;
    let cm;
    while ((cm = chunkRegex.exec(normalized)) !== null) {
      const p = cm[1];
      if (!seenPaths.has(p)) {
        seenPaths.add(p);
        chunkPaths.push(p);
      }
    }
  }

  for (const src of chunkPaths) {
    if (searchState.abortSignal) {
      break;
    }
    if (_rewardsActionCache.scannedChunks.has(src)) {
      continue;
    }
    _rewardsActionCache.scannedChunks.add(src);
    try {
      const res = await fetch("https://rewards.bing.com" + src, {
        signal: AbortSignal.timeout(10000)
      });
      if (!res.ok) {
        continue;
      }
      const jsText = await res.text();
      parseServerReferencesFromChunk(jsText, _rewardsActionCache.actions);
      if (isSatisfied()) {
        break;
      }
    } catch (err) {}
  }

  return _rewardsActionCache.actions;
}

async function getRewardsActionId(htmlList, actionNameOrList, fallbackId = "") {
  const names = Array.isArray(actionNameOrList) ? actionNameOrList : [actionNameOrList];
  const map = await discoverRewardsActionIds(htmlList, names, true);
  for (const name of names) {
    if (map[name]) {
      return map[name];
    }
  }
  return fallbackId;
}

function buildRewardsRouterStateTree(segment = "earn") {
  return encodeURIComponent(JSON.stringify([
    "",
    {
      children: [
        "(nav)",
        {
          children: [
            segment,
            {
              children: ["__PAGE__", {}, null, null, 0]
            },
            null,
            null,
            0
          ]
        },
        null,
        null,
        0
      ]
    },
    null,
    null,
    16
  ]));
}

async function withBingHelperTab(excludeTabId, fn) {
  let bingHelperTabId = null;
  let createdHelperTab = false;
  try {
    const existingBingTabs = await chrome.tabs.query({
      url: "*://www.bing.com/*"
    });
    const usableBingTab = existingBingTabs.find(
      t => t.id && t.id !== excludeTabId && t.url && !t.url.includes("rewards.bing.com")
    );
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
    return await fn(bingHelperTabId);
  } finally {
    if (createdHelperTab && bingHelperTabId) {
      chrome.tabs.remove(bingHelperTabId).catch(() => {});
    }
  }
}

async function invokeRewardsServerActionViaCdp({
  bingTabId,
  routeSegment = "earn",
  targetUrl = "",
  routerStateTree = "",
  dplId = "",
  actionId,
  bodyArgs = []
}) {
  if (!bingTabId || !actionId) {
    return false;
  }
  const postUrl = targetUrl || ("https://rewards.bing.com/" + routeSegment.replace(/^\/+/, ""));
  const stateTree = routerStateTree || buildRewardsRouterStateTree(routeSegment);
  const bodyStr = typeof bodyArgs === "string" ? bodyArgs : JSON.stringify(bodyArgs);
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
        if (reqUrl.startsWith(postUrl) && params.request?.method === "POST") {
          intercepted = true;
          const hdrMap = {
            ...(params.request.headers || {})
          };
          hdrMap["Origin"] = "https://rewards.bing.com";
          hdrMap["Referer"] = postUrl;
          hdrMap["Accept"] = "text/x-component";
          hdrMap["Content-Type"] = "text/plain;charset=UTF-8";
          hdrMap["Next-Action"] = actionId;
          hdrMap["Next-Router-State-Tree"] = stateTree;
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
      args: [postUrl, bodyStr]
    });
    await delay(1100);
    return intercepted;
  } catch (err) {
    console.warn("[ServerActionCDP] ⚠️ Lỗi gọi action [" + actionId + "]:", err.message);
    return false;
  } finally {
    if (onDbgEvent) {
      chrome.debugger.onEvent.removeListener(onDbgEvent);
    }
    await chrome.debugger.detach(dbgTarget).catch(() => {});
  }
}

async function reportBingSerpActivity({
  query,
  searchUrl = "",
  form = "QBLH",
  bcid = "",
  cvid = "",
  cg = ""
}) {
  const cleanQuery = String(query || "").trim();
  let serpUrl = searchUrl ? new URL(searchUrl, "https://www.bing.com").toString() : "";
  if (!serpUrl) {
    const sp = new URLSearchParams();
    sp.set("q", cleanQuery);
    sp.set("form", form || "QBLH");
    if (cvid) {
      sp.set("cvid", cvid);
    }
    if (cg) {
      sp.set("cg", cg);
    }
    serpUrl = "https://www.bing.com/search?" + sp.toString();
  }

  return withBingRequestHeaders(serpUrl, async () => {
    const serpRes = await fetch(serpUrl, {
      method: "GET",
      credentials: "include",
      cache: "no-store",
      signal: AbortSignal.timeout(15000)
    });
    if (!serpRes.ok) {
      return {
        ok: false,
        status: serpRes.status,
        serpUrl,
        reason: "serp_http_" + serpRes.status
      };
    }
    const html = await serpRes.text();
    const igMatch =
      html.match(/\b["']?IG["']?\s*:\s*["']([A-F0-9]{32})["']/i) ||
      html.match(/\bIG\s*=\s*["']([A-F0-9]{32})["']/i) ||
      html.match(/[?&]IG=([A-F0-9]{32})\b/i);
    if (!igMatch || !igMatch[1]) {
      return {
        ok: false,
        status: serpRes.status,
        serpUrl,
        reason: "missing_ig"
      };
    }
    const ig = igMatch[1].toUpperCase();
    const iidMatch = !bcid && html.match(/data-andoiid=["']?(SERP\.\d+)/i);
    const iid = bcid ? "SERP.5064" : (iidMatch ? iidMatch[1] : "SERP.5064");
    const reportParams = new URLSearchParams({
      IG: ig,
      IID: iid,
      q: cleanQuery,
      FORM: bcid ? (form || "SBIHMP") : (form || "QBLH"),
      ajaxreq: "1"
    });
    if (bcid) {
      reportParams.set("bcid", bcid);
    }
    if (cvid) {
      reportParams.set("cvid", cvid);
    }
    if (cg) {
      reportParams.set("cg", cg);
    }

    const repRes = await fetch("https://www.bing.com/rewardsapp/reportActivity?" + reportParams.toString(), {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        "X-Requested-With": "XMLHttpRequest",
        Accept: "*/*"
      },
      body: new URLSearchParams({
        url: serpUrl,
        V: "web"
      }).toString(),
      signal: AbortSignal.timeout(15000)
    });
    return {
      ok: repRes.ok,
      status: repRes.status,
      ig,
      serpUrl
    };
  });
}

async function getRewardsClaimAllPointsActionId(dashHtml) {
  return getRewardsActionId(
    [dashHtml],
    "reportClaimAllPoints",
    "00491296f1d668ad46b65342c95cb9d72a62c1fa9d"
  );
}

function extractBestPointsCounters(rscText) {
  if (!rscText) return null;
  const candidates = [];
  try {
    const first = extractJsonAfterKey(rscText, "pointsCounters");
    if (first && typeof first === "object") candidates.push(first);
  } catch (e) {}
  try {
    const wrapped = extractAllJsonObjectsContaining(rscText, "\"pointsCounters\"");
    for (const w of wrapped) {
      if (w?.pointsCounters && typeof w.pointsCounters === "object") {
        candidates.push(w.pointsCounters);
      } else if (w?.model?.pointsCounters && typeof w.model.pointsCounters === "object") {
        candidates.push(w.model.pointsCounters);
      }
    }
  } catch (e) {}
  if (candidates.length === 0) return null;
  let best = candidates[0];
  let bestScore = -1;
  for (const c of candidates) {
    const pcMax = parseInt(c?.pc?.max, 10) || 0;
    const mobMax = parseInt(c?.mobile?.max, 10) || 0;
    const bsMax = parseInt(c?.bingSearch?.max, 10) || 0;
    const tot = parseInt(c?.totalPoints, 10) || 0;
    const doff = parseInt(c?.dailyOffer, 10) || 0;
    const score = (pcMax + mobMax + bsMax) * 1000 + tot * 10 + doff;
    if (score > bestScore) {
      bestScore = score;
      best = c;
    }
  }
  return best;
}

function parseClaimablePointsFromRsc(rscText, flyoutVm = null) {
  let maxPts = 0;
  try {
    const pointClaimObj = extractJsonAfterKey(rscText || "", "pointClaim");
    if (pointClaimObj && typeof pointClaimObj === "object") {
      const pts = parseInt(pointClaimObj.points, 10) || 0;
      if (pts > maxPts) maxPts = pts;
    }
    const allPcObjs = extractAllJsonObjectsContaining(rscText || "", "\"pointClaim\"");
    for (const o of allPcObjs) {
      const pc = o?.pointClaim || o?.model?.pointClaim;
      const pts = parseInt(pc?.points, 10) || 0;
      if (pts > maxPts) maxPts = pts;
    }
  } catch (err) {}
  try {
    const m = (rscText || "").match(/Ready to claim[\s\S]{0,300}?"text-pageHeader"[^}]*"children"\s*:\s*"?(\d+)"?/i);
    if (m && parseInt(m[1], 10) > maxPts) {
      maxPts = parseInt(m[1], 10);
    }
  } catch (err) {}
  try {
    const flyoutPts = parseInt(flyoutVm?.flyoutResult?.pointClaimCardPromotion?.attributes?.claimable_points, 10) || 0;
    if (flyoutPts > maxPts) maxPts = flyoutPts;
  } catch (err) {}
  try {
    const uiClaimPromo = Array.isArray(flyoutVm?.userInfo?.promotions)
      ? flyoutVm.userInfo.promotions.find(p => p?.name === "PointClaim_Details_Default" || p?.attributes?.offerid === "PointClaim_Details_Default")
      : null;
    const uiPts = parseInt(uiClaimPromo?.attributes?.claimable_points, 10) || 0;
    if (uiPts > maxPts) maxPts = uiPts;
  } catch (err) {}
  try {
    const rawBreakdown = flyoutVm?.flyoutResult?.levelInfoPromotion?.attributes?.claimable_points_breakdown;
    if (rawBreakdown && typeof rawBreakdown === "string") {
      const parsedBd = JSON.parse(rawBreakdown);
      const bdPts = parseInt(parsedBd?.TotalClaimablePoints, 10) || 0;
      if (bdPts > maxPts) maxPts = bdPts;
    }
  } catch (err) {}
  return maxPts;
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
              recordTaskPoints("claim", {
                addPoints: claimablePoints,
                detail: "Đã nhận điểm chờ"
              });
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
          recordTaskPoints("claim", {
            addPoints: claimablePoints,
            detail: "Đã nhận điểm chờ"
          });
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

async function executeEndOfRunCatchUpSweep({ wasSearchOnly = false, effectiveMode = "both", forceAllTasks = false } = {}) {
  if (searchState.abortSignal) {
    return { startedExtraSearches: false, fixedCount: 0 };
  }
  console.log("[CatchUpSweep] 🔍 Bắt đầu quét lại toàn bộ 10 mục để phát hiện & chạy bù mục còn sót...");
  await disableMobileUA().catch(() => {});
  searchState.currentPhase = "audit";
  searchState.lastStatusText = "🔍 Đang quét kiểm tra lại các mục còn sót...";
  broadcastStatus();
  await delay(2200);
  if (searchState.abortSignal) {
    return { startedExtraSearches: false, fixedCount: 0 };
  }

  let auditSummary = null;
  try {
    auditSummary = await fetchFullDoneSummary(false);
  } catch (err) {
    console.warn("[CatchUpSweep] ⚠️ Lỗi đọc audit summary:", err.message);
  }

  const byKey = new Map();
  if (Array.isArray(auditSummary?.features)) {
    for (const f of auditSummary.features) {
      if (f?.key) byKey.set(f.key, f);
    }
  }

  if (!wasSearchOnly && !searchState.abortSignal && byKey.size > 0) {
    const fStreakPerk = byKey.get("streakperk");
    if ((forceAllTasks || searchState.settings.autoStreakPerk !== false) && fStreakPerk?.hasPendingPerk && !searchState.abortSignal) {
      try {
        searchState.currentPhase = "streakperk";
        searchState.lastStatusText = "⚡ Chạy bù: Kích hoạt Perk nhân điểm Search...";
        broadcastStatus();
        await doStreakProtectionAndPerkTask();
        searchState.catchUpFixedCount = (searchState.catchUpFixedCount || 0) + 1;
        searchState.catchUpFixedLabels = [...(searchState.catchUpFixedLabels || []), "Streak & Perk"];
      } catch (e) {}
    }

    const fDs = byKey.get("dailyset");
    if ((forceAllTasks || searchState.settings.autoDailySet !== false) && fDs && fDs.state !== "done" && !searchState.abortSignal) {
      try {
        console.log("[CatchUpSweep] 🔄 Phát hiện Daily Set / Thẻ ngày còn sót → chạy bù...");
        searchState.currentPhase = "dailyset";
        searchState.lastStatusText = "🎁 Chạy bù: Hoàn tất thẻ Daily Set còn sót...";
        setTaskStatus("dailyset", "running", "⏳ Đang chạy bù...");
        const dsRes = await doDailySet(true, { includeQuests: false });
        if ((typeof dsRes === "string" ? dsRes : dsRes?.status) === "OK") {
          setTaskStatus("dailyset", "done", "✅ Đã chạy bù xong");
          searchState.catchUpFixedCount = (searchState.catchUpFixedCount || 0) + 1;
          searchState.catchUpFixedLabels = [...(searchState.catchUpFixedLabels || []), "Daily Set"];
        }
      } catch (e) {}
    }

    const fEx = byKey.get("explore");
    if ((forceAllTasks || searchState.settings.autoExploreBing !== false) && fEx && fEx.state !== "done" && !searchState.abortSignal) {
      try {
        console.log("[CatchUpSweep] 🔄 Phát hiện Explore on Bing còn sót → chạy bù...");
        searchState.currentPhase = "explore";
        searchState.lastStatusText = "🧭 Chạy bù: Hoàn tất thẻ Explore on Bing còn sót...";
        setTaskStatus("explore", "running", "⏳ Đang chạy bù...");
        const exRes = await doExploreOnBingTask({ keepTabOpen: true });
        if (exRes?.status === "OK") {
          setTaskStatus("explore", "done", exRes.summaryText || "✅ Đã xong");
          searchState.catchUpFixedCount = (searchState.catchUpFixedCount || 0) + 1;
          searchState.catchUpFixedLabels = [...(searchState.catchUpFixedLabels || []), "Explore Bing"];
        }
      } catch (e) {}
    }

    const fVs = byKey.get("visualsearch");
    if ((forceAllTasks || searchState.settings.autoVisualSearch !== false) && fVs && fVs.state !== "done" && fVs.isEnabled !== false && !searchState.abortSignal) {
      try {
        console.log("[CatchUpSweep] 🔄 Phát hiện Visual Search chưa xong (0/1) → chạy bù...");
        searchState.currentPhase = "visualsearch";
        searchState.lastStatusText = "📷 Chạy bù: Visual Search còn sót...";
        setTaskStatus("visualsearch", "running", "⏳ Đang chạy bù...");
        const vsRes = await doVisualSearch({ keepTabOpen: false, force: true, bothModes: true });
        searchState.visualSearchStatus = vsRes;
        if (vsRes?.afterStatus?.isCurrentDayCompleted || vsRes?.skippedBecauseCompleted) {
          searchState.visualSearchIncomplete = false;
          setTaskStatus("visualsearch", "done", "✅ Ngày " + (vsRes.afterStatus?.currentDay || 1) + "/7");
          searchState.catchUpFixedCount = (searchState.catchUpFixedCount || 0) + 1;
          searchState.catchUpFixedLabels = [...(searchState.catchUpFixedLabels || []), "Visual Search"];
        }
      } catch (e) {}
    }

    const fCi = byKey.get("checkin");
    const fRte = byKey.get("readtoearn");
    const needCi = (forceAllTasks || searchState.settings.enableCheckIn !== false) && fCi && fCi.state !== "done";
    const needRte = (forceAllTasks || searchState.settings.enableReadToEarn !== false) && fRte && fRte.state !== "done";
    if ((needCi || needRte) && !searchState.abortSignal) {
      try {
        const tok = await getValidRewardsAccessToken(false);
        if (tok) {
          const ageDays = await getAccountAge(tok, _lastKnownEmail);
          const smartBlocked = !forceAllTasks && searchState.settings.smartMode && ageDays < (searchState.settings.smartModeThresholdDays || 3);
          const toastTabId = await findToastTab();
          if (needCi && !smartBlocked && !searchState.abortSignal) {
            console.log("[CatchUpSweep] 🔄 Phát hiện Check-In chưa nhận → chạy bù...");
            searchState.currentPhase = "checkin";
            searchState.lastStatusText = "📅 Chạy bù: Điểm danh App còn sót...";
            setTaskStatus("checkin", "running", "⏳ Đang chạy bù...");
            const ciRes = await doDailyCheckInAPI(tok);
            if (ciRes?.success) {
              setTaskStatus("checkin", "done", "✅ Đã điểm danh");
              searchState.catchUpFixedCount = (searchState.catchUpFixedCount || 0) + 1;
              searchState.catchUpFixedLabels = [...(searchState.catchUpFixedLabels || []), "Check-In"];
            }
          }
          if (needRte && !smartBlocked && !searchState.abortSignal) {
            console.log("[CatchUpSweep] 🔄 Phát hiện Đọc báo chưa đủ bài → đọc bù bài còn thiếu...");
            searchState.currentPhase = "readtoearn";
            searchState.lastStatusText = "📰 Chạy bù: Đọc nốt các bài báo còn thiếu...";
            setTaskStatus("readtoearn", "running", "⏳ Đang đọc bù...");
            const rteRes = await doReadToEarnAPI(tok, toastTabId);
            if (rteRes?.success) {
              const maxArt = Math.max(1, Math.round((rteRes.pointMax || 30) / 3));
              setTaskStatus("readtoearn", "done", "✅ Đủ " + maxArt + "/" + maxArt + " bài");
              searchState.catchUpFixedCount = (searchState.catchUpFixedCount || 0) + 1;
              searchState.catchUpFixedLabels = [...(searchState.catchUpFixedLabels || []), "Đọc báo"];
            }
          }
        }
      } catch (e) {}
    }

    const fClaim = byKey.get("claim");
    if (fClaim && fClaim.state === "warn" && !searchState.abortSignal) {
      try {
        searchState.currentPhase = "claim";
        searchState.lastStatusText = "💰 Chạy bù: Nhận thưởng chờ Claim...";
        broadcastStatus();
        const clRes = await autoClaimBonusPoints(null);
        if (clRes?.claimed || clRes?.points === 0) {
          setTaskStatus("claim", "done", "✅ Đã nhận hết", false);
          searchState.catchUpFixedCount = (searchState.catchUpFixedCount || 0) + 1;
          searchState.catchUpFixedLabels = [...(searchState.catchUpFixedLabels || []), "Claim thưởng"];
        }
      } catch (e) {}
    }
  }

  // Kiểm tra thiếu hụt lượt Search PC & Search Mobile và tự động chạy bù cho đủ hạn mức
  const isSmartYoung = !forceAllTasks && searchState.settings.smartMode && _cachedAccountAge !== null && _cachedAccountAge < (searchState.settings.smartModeThresholdDays || 3);
  if (!isSmartYoung && !searchState.abortSignal) {
    try {
      const eb = await scrapeEarnBreakdown(null);
      if (eb && (eb.pcMax > 0 || eb.mobileMax > 0)) {
        const wantsPc = forceAllTasks ? eb.pcMax > 0 : (effectiveMode === "desktop" || effectiveMode === "both");
        const wantsMob = forceAllTasks ? eb.mobileMax > 0 : (effectiveMode === "mobile" || effectiveMode === "both");
        const missingPc = wantsPc && eb.pcMax > 0 && eb.pcDone < eb.pcMax
          ? Math.min(35, Math.max(1, Math.ceil((eb.pcMax - eb.pcDone) / 3)))
          : 0;
        const missingMob = wantsMob && eb.mobileMax > 0 && eb.mobileDone < eb.mobileMax
          ? Math.min(25, Math.max(1, Math.ceil((eb.mobileMax - eb.mobileDone) / 3)))
          : 0;

        if (missingPc > 0) {
          console.log("[CatchUpSweep] 💻 Phát hiện Search PC còn thiếu " + missingPc + " lượt → tự động chạy bù!");
          searchState.catchUpFixedCount = (searchState.catchUpFixedCount || 0) + 1;
          searchState.catchUpFixedLabels = [...(searchState.catchUpFixedLabels || []), "Search PC (" + missingPc + " lượt)"];
          if (missingMob > 0) {
            searchState._pendingCatchUpMobileCount = missingMob;
            searchState.catchUpFixedCount = (searchState.catchUpFixedCount || 0) + 1;
            searchState.catchUpFixedLabels = [...(searchState.catchUpFixedLabels || []), "Search Mobile (" + missingMob + " lượt)"];
          }
          searchState.activeSearchMode = missingMob > 0 ? "both" : "desktop";
          searchState.currentPhase = "desktop";
          searchState.currentSearch = 0;
          searchState.totalSearches = missingPc;
          searchState.pendingKeyword = null;
          searchState.lastStatusText = "💻 Chạy bù Search PC (" + missingPc + " lượt còn thiếu)...";
          await disableMobileUA().catch(() => {});
          broadcastStatus();
          setTimeout(() => performSearch(), 900);
          return { startedExtraSearches: true, fixedCount: searchState.catchUpFixedCount };
        }

        if (missingMob > 0) {
          console.log("[CatchUpSweep] 📱 Phát hiện Search Mobile còn thiếu " + missingMob + " lượt → tự động chạy bù!");
          searchState.catchUpFixedCount = (searchState.catchUpFixedCount || 0) + 1;
          searchState.catchUpFixedLabels = [...(searchState.catchUpFixedLabels || []), "Search Mobile (" + missingMob + " lượt)"];
          searchState.activeSearchMode = "mobile";
          searchState.currentPhase = "mobile";
          searchState.currentSearch = 0;
          searchState.totalSearches = missingMob;
          searchState.pendingKeyword = null;
          searchState.lastStatusText = "📱 Chuẩn bị chạy bù Search Mobile (" + missingMob + " lượt còn thiếu)...";
          await clearBingSession();
          await enableMobileUA();
          await delay(3500);
          broadcastStatus();
          try {
            const createdTab = await chrome.tabs.create({
              url: "https://www.bing.com/fd/auth/signin?action=interactive&provider=windows_live_id&return_url=https%3A%2F%2Fwww.bing.com%2F&device=mobile",
              active: false
            });
            await waitForTabLoad(createdTab.id);
            await delay(3500);
            await chrome.tabs.remove(createdTab.id).catch(() => {});
          } catch (err) {}
          setTimeout(() => performSearch(), 900);
          return { startedExtraSearches: true, fixedCount: searchState.catchUpFixedCount };
        }
      }
    } catch (e) {
      console.warn("[CatchUpSweep] ⚠️ Lỗi kiểm tra bù lượt Search:", e.message);
    }
  }

  console.log("[CatchUpSweep] ✅ Hoàn tất quét lại lần cuối (đã chạy bù " + (searchState.catchUpFixedCount || 0) + " mục)!");
  return {
    startedExtraSearches: false,
    fixedCount: searchState.catchUpFixedCount || 0
  };
}

async function stopSearch(isCompleted = false, hasError = false) {
  const tempVal = searchState.isRunning;
  const wasSearchOnlyRun = Boolean(searchState.isSearchOnlyRun);
  const effectiveSearchMode = searchState.activeSearchMode || searchState.settings.searchMode || "desktop";
  searchState.isRunning = false;
  searchState.isSearchOnlyRun = false;
  searchState.activeSearchMode = null;
  searchState.sessionMobileTarget = null;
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
          setTaskStatus("visualsearch", "done", "✅ Ngày " + (retryVsRes.afterStatus?.currentDay || retryVsRes.afterStatus?.completedDays || 1) + "/7");
        } else {
          console.warn("[BingAutoSearch] ⚠️ Đã thử chạy lại Visual Search bù nhưng vẫn chưa hoàn tất streak.");
          setTaskStatus("visualsearch", "error", "❌ Chưa xong (0/1)");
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
            recordBalanceAfterDirect(optionsObj.available, numVal, nowMs);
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
      try {
        const claimRes = await autoClaimBonusPoints(null);
        if (claimRes?.claimed || (claimRes && claimRes.points === 0)) {
          setTaskStatus("claim", "done", "✅ Không có chờ", false);
        }
      } catch (e) {}
      const suppressTab = Boolean(searchState._suppressDoneTabOnce);
      searchState._suppressDoneTabOnce = false;
      const catchUpCnt = Number(searchState.catchUpFixedCount) || 0;
      const vsCompletedParam = vsIsComplete ? "1" : "0";
      const vsDaysParam = searchState.visualSearchStatus?.afterStatus?.currentDay || searchState.visualSearchStatus?.afterStatus?.completedDays || 0;
      if (!suppressTab) {
        const tempVal6 = chrome.runtime.getURL("done.html?total=" + tempVal4 + "&mode=" + tempVal3 + "&duration=" + calcVal + "&completedAt=" + nowMs + "&startedAt=" + tempVal2 + "&version=" + encodeURIComponent(tempVal5) + "&vsCompleted=" + vsCompletedParam + "&vsDays=" + vsDaysParam + "&catchUp=" + catchUpCnt);
        chrome.tabs.create({
          url: tempVal6,
          active: true
        });
      }
      console.log("[BingAutoSearch] ✅ All done! " + tempVal4 + " searches in " + calcVal + "s | Catch-up fixed: " + catchUpCnt + " (Visual Search: " + (vsIsComplete ? "Hoàn thành" : "Chưa hoàn thành") + ")");
      if (chrome.notifications && tempVal4 > 0) {
        const optionsObj = {
          type: "basic",
          iconUrl: "icons/icon128.png",
          title: "Kiểm tra & Hoàn tất phiên! 🏆",
          message: "Đã chạy xong " + tempVal4 + " lượt tìm kiếm trong " + calcVal + "s" + (catchUpCnt > 0 ? " (đã tự quét & chạy bù " + catchUpCnt + " mục sót)" : "") + "!",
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
var _oauthTokensByAccount = {};
var _oauthTokensLoaded = false;
var _silentAuthAttemptAt = {};

function decodeJwtPayloadSafe(jwt) {
  if (!jwt || typeof jwt !== "string") return null;
  try {
    const parts = jwt.split(".");
    if (parts.length < 2) return null;
    let b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4 !== 0) {
      b64 += "=";
    }
    return JSON.parse(atob(b64));
  } catch (e) {
    return null;
  }
}

function isJwtValid(jwt, minRemainingMs = 90000) {
  if (!jwt || typeof jwt !== "string") return false;
  const pl = decodeJwtPayloadSafe(jwt);
  if (!pl) return false;
  if (!pl.exp) return true;
  return pl.exp * 1000 > Date.now() + minRemainingMs;
}

async function ensureOAuthTokensLoaded() {
  if (_oauthTokensLoaded) return;
  try {
    const st = await chrome.storage.local.get(["oauthTokensByAccount"]);
    if (st?.oauthTokensByAccount && typeof st.oauthTokensByAccount === "object") {
      _oauthTokensByAccount = { ...st.oauthTokensByAccount, ..._oauthTokensByAccount };
    }
  } catch (e) {}
  _oauthTokensLoaded = true;
}

async function saveAccountOAuthToken(accountKey, record) {
  await ensureOAuthTokensLoaded();
  const key = String(accountKey || searchState.activeAccountId || "").trim() || "default";
  const prev = _oauthTokensByAccount[key] || {};
  const merged = {
    accessToken: record.accessToken || prev.accessToken || "",
    refreshToken: record.refreshToken || prev.refreshToken || "",
    expiresAt: record.expiresAt || prev.expiresAt || (Date.now() + 3500000),
    email: record.email || prev.email || "",
    jwtSub: record.jwtSub || prev.jwtSub || "",
    updatedAt: Date.now()
  };
  _oauthTokensByAccount[key] = merged;
  if (merged.accessToken) {
    _lastKnownToken = merged.accessToken;
  }
  if (merged.email) {
    _lastKnownEmail = merged.email;
  }
  const keys = Object.keys(_oauthTokensByAccount);
  if (keys.length > 25) {
    keys
      .sort((a, b) => (_oauthTokensByAccount[a]?.updatedAt || 0) - (_oauthTokensByAccount[b]?.updatedAt || 0))
      .slice(0, keys.length - 25)
      .forEach(k => {
        delete _oauthTokensByAccount[k];
      });
  }
  await chrome.storage.local.set({ oauthTokensByAccount: _oauthTokensByAccount }).catch(() => {});
  return merged;
}

async function refreshRewardsTokenSilently(refreshToken, accountKey = "") {
  if (!refreshToken) return null;
  try {
    const params = new URLSearchParams();
    params.append("grant_type", "refresh_token");
    params.append("client_id", RTE_CLIENT_ID);
    params.append("refresh_token", refreshToken);
    params.append("scope", RTE_SCOPE);
    const res = await fetch(RTE_TOKEN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: params.toString(),
      signal: AbortSignal.timeout(8000)
    });
    if (!res.ok) {
      if (res.status === 400 || res.status === 401) {
        const key = String(accountKey || searchState.activeAccountId || "").trim() || "default";
        if (_oauthTokensByAccount[key]) {
          _oauthTokensByAccount[key].refreshToken = "";
          _oauthTokensByAccount[key].accessToken = "";
          chrome.storage.local.set({ oauthTokensByAccount: _oauthTokensByAccount }).catch(() => {});
        }
      }
      return null;
    }
    const json = await res.json().catch(() => null);
    if (!json?.access_token) return null;
    const pl = decodeJwtPayloadSafe(json.access_token);
    const expiresInSec = Number(json.expires_in) || 3600;
    await saveAccountOAuthToken(accountKey, {
      accessToken: json.access_token,
      refreshToken: json.refresh_token || refreshToken,
      expiresAt: pl?.exp ? pl.exp * 1000 : Date.now() + expiresInSec * 1000,
      email: pl?.upn || pl?.preferred_username || pl?.email || "",
      jwtSub: pl?.oid || pl?.puid || pl?.sub || ""
    });
    return json.access_token;
  } catch (err) {
    return null;
  }
}

async function trySilentOAuthCodeFetch(accountKey = "") {
  try {
    const state = crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36);
    const hintEmail = String(searchState.activeAccountEmail || "").trim();
    const authUrl =
      RTE_AUTH_URL +
      "?response_type=code&client_id=" +
      RTE_CLIENT_ID +
      "&redirect_uri=" +
      encodeURIComponent(RTE_REDIRECT_URL) +
      "&scope=" +
      encodeURIComponent(RTE_SCOPE) +
      "&state=" +
      state +
      "&access_type=offline_access&prompt=none" +
      (hintEmail ? "&login_hint=" + encodeURIComponent(hintEmail) : "");
    const res = await fetch(authUrl, {
      method: "GET",
      credentials: "include",
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(6500)
    });
    let redirectCandidate = res?.url || "";
    if (!redirectCandidate.includes("code=")) {
      const bodyText = await res.text().catch(() => "");
      const m = bodyText.match(/https:\/\/login\.live\.com\/oauth20_desktop\.srf\?[^"'\s<>]*code=([^&"'\s<>]+)/i);
      if (m && m[1]) {
        return await exchangeCodeForToken(decodeURIComponent(m[1]), accountKey, true);
      }
      return null;
    }
    if (redirectCandidate.startsWith(RTE_REDIRECT_URL) && redirectCandidate.includes("code=")) {
      const u = new URL(redirectCandidate);
      const code = u.searchParams.get("code");
      if (code) {
        return await exchangeCodeForToken(code, accountKey, true);
      }
    }
  } catch (e) {}
  return null;
}

async function getAccountScopedAppToken(accountKey = "", { allowBackgroundTab = false, forceRefresh = false } = {}) {
  await ensureOAuthTokensLoaded();
  const key = String(accountKey || searchState.activeAccountId || "").trim() || "default";
  let rec = _oauthTokensByAccount[key];
  const expectedEmail = String(searchState.activeAccountEmail || "").trim().toLowerCase();

  if (rec?.email && expectedEmail && rec.email.trim().toLowerCase() !== expectedEmail) {
    console.warn("[OAuthToken] ⚠️ Token cache email (" + rec.email + ") khác tài khoản Web hiện tại (" + expectedEmail + ") → xóa cache cũ!");
    delete _oauthTokensByAccount[key];
    rec = null;
    chrome.storage.local.set({ oauthTokensByAccount: _oauthTokensByAccount }).catch(() => {});
  }

  if (!forceRefresh && rec?.accessToken && isJwtValid(rec.accessToken, 90000)) {
    _lastKnownToken = rec.accessToken;
    return rec.accessToken;
  }
  if (rec?.refreshToken) {
    const refreshed = await refreshRewardsTokenSilently(rec.refreshToken, key);
    if (refreshed) return refreshed;
  }

  const lastTry = _silentAuthAttemptAt[key] || 0;
  if (allowBackgroundTab || Date.now() - lastTry > 45000) {
    _silentAuthAttemptAt[key] = Date.now();
    const silentTok = await trySilentOAuthCodeFetch(key);
    if (silentTok) return silentTok;
  }

  if (allowBackgroundTab) {
    const tabTok = await getRewardsAccessToken(key);
    if (tabTok) return tabTok;
  }
  return null;
}

async function getRewardsAccessToken(accountKey = "") {
  console.log("[ReadToEarn] 🔑 Lấy access token qua OAuth...");
  const nowMs = crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36);
  const hintEmail = String(searchState.activeAccountEmail || "").trim();
  const tempVal =
    RTE_AUTH_URL +
    "?response_type=code&client_id=" +
    RTE_CLIENT_ID +
    "&redirect_uri=" +
    encodeURIComponent(RTE_REDIRECT_URL) +
    "&scope=" +
    encodeURIComponent(RTE_SCOPE) +
    "&state=" +
    nowMs +
    "&access_type=offline_access" +
    (hintEmail ? "&login_hint=" + encodeURIComponent(hintEmail) : "");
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
          exchangeCodeForToken(tempVal4, accountKey).then(item3 => item(item3)).catch(() => item(null));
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
async function exchangeCodeForToken(authCode, accountKey = "", fastMode = false) {
  const searchParams = new URLSearchParams();
  searchParams.append("grant_type", "authorization_code");
  searchParams.append("client_id", RTE_CLIENT_ID);
  searchParams.append("code", authCode);
  searchParams.append("redirect_uri", RTE_REDIRECT_URL);
  const fetchInit = {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: searchParams.toString()
  };
  const response = fastMode
    ? await fetch(RTE_TOKEN_URL, { ...fetchInit, signal: AbortSignal.timeout(8000) }).catch(() => null)
    : await fetchWithLagGuard(RTE_TOKEN_URL, fetchInit, {
        label: "TokenExchange",
        timeoutMs: 15000
      });
  if (!response || !response.ok) {
    console.error("[ReadToEarn] ❌ Token exchange failed:", response ? response.status : "user stopped");
    return null;
  }
  const jsonData = await response.json();
  if (jsonData?.access_token) {
    const pl = decodeJwtPayloadSafe(jsonData.access_token);
    const expiresInSec = Number(jsonData.expires_in) || 3600;
    await saveAccountOAuthToken(accountKey || searchState.activeAccountId || "default", {
      accessToken: jsonData.access_token,
      refreshToken: jsonData.refresh_token || "",
      expiresAt: pl?.exp ? pl.exp * 1000 : Date.now() + expiresInSec * 1000,
      email: pl?.upn || pl?.preferred_username || pl?.email || "",
      jwtSub: pl?.oid || pl?.puid || pl?.sub || ""
    });
  }
  console.log("[ReadToEarn] ✅ Got access token" + (jsonData?.refresh_token ? " + refresh_token" : ""));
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
const SAIOS_CHECKIN_UA = "Mozilla/5.0 (iPad; CPU iPad OS 26_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/605.1.15 BingSapphire/33.4.440603001";
const SAANDROID_APP_UA = "Mozilla/5.0 (Linux; Android 15; Pixel 9 Build/AP3A.241005.015) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 EdgA/131.0.0.0 BingSapphire/34.5.450113001";
const BING_APP_UA = SAANDROID_APP_UA;

async function enableBingAppUA(customUa = SAANDROID_APP_UA) {
  try {
    const strippedHeaders = [
      "Origin",
      "Referer",
      "Sec-CH-UA",
      "Sec-CH-UA-Mobile",
      "Sec-CH-UA-Platform",
      "Sec-CH-UA-Platform-Version",
      "Sec-CH-UA-Full-Version-List",
      "Sec-CH-UA-Arch",
      "Sec-CH-UA-Bitness",
      "Sec-CH-UA-Model"
    ].map(header => ({
      header,
      operation: "remove"
    }));
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: [CHECKIN_UA_RULE_ID],
      addRules: [{
        id: CHECKIN_UA_RULE_ID,
        priority: 2,
        action: {
          type: "modifyHeaders",
          requestHeaders: [
            {
              header: "User-Agent",
              operation: "set",
              value: customUa
            },
            ...strippedHeaders
          ]
        },
        condition: {
          requestDomains: ["prod.rewardsplatform.microsoft.com"],
          resourceTypes: ["xmlhttprequest", "other"]
        }
      }]
    });
  } catch (err) {
    console.warn("[BingAppUA] ⚠️ Không set được UA rule:", err.message);
  }
}

async function disableBingAppUA() {
  try {
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: [CHECKIN_UA_RULE_ID]
    });
  } catch (err) {}
}

async function withBingRequestHeaders(refererUrl, fn) {
  try {
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: [BING_HEADERS_RULE_ID],
      addRules: [{
        id: BING_HEADERS_RULE_ID,
        priority: 3,
        action: {
          type: "modifyHeaders",
          requestHeaders: [
            {
              header: "Origin",
              operation: "set",
              value: "https://www.bing.com"
            },
            {
              header: "Referer",
              operation: "set",
              value: refererUrl || "https://www.bing.com/images"
            }
          ]
        },
        condition: {
          requestDomains: ["www.bing.com", "bing.com"],
          resourceTypes: ["xmlhttprequest", "other"]
        }
      }]
    });
    return await fn();
  } finally {
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: [BING_HEADERS_RULE_ID]
    }).catch(() => {});
  }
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
let _cachedRealCountry = "";
let _cachedRealCountryAt = 0;
function resetCachedCountryForTest() {
  _cachedRealCountry = "";
  _cachedRealCountryAt = 0;
}
function inferCountryFromDeviceTimezone() {
  const tz = String(Intl.DateTimeFormat().resolvedOptions().timeZone || "").trim();
  const tzMap = {
    "Asia/Ho_Chi_Minh": "vn",
    "Asia/Saigon": "vn",
    "Asia/Hanoi": "vn",
    "Asia/Tokyo": "jp",
    "Asia/Seoul": "kr",
    "Asia/Singapore": "sg",
    "Asia/Manila": "ph",
    "Asia/Jakarta": "id",
    "Asia/Kuala_Lumpur": "my",
    "Asia/Taipei": "tw",
    "Asia/Hong_Kong": "hk",
    "Asia/Kolkata": "in",
    "Asia/Calcutta": "in",
    "Europe/London": "gb",
    "Europe/Paris": "fr",
    "Europe/Berlin": "de",
    "Australia/Sydney": "au",
    "Australia/Melbourne": "au",
    "America/Toronto": "ca",
    "America/Vancouver": "ca",
    "America/Sao_Paulo": "br",
    "America/Mexico_City": "mx"
  };
  if (tzMap[tz]) {
    return tzMap[tz];
  }
  if (tz === "Asia/Bangkok") {
    const langs = (navigator.languages || [navigator.language || ""]).join(",").toLowerCase();
    return langs.includes("vi") ? "vn" : "th";
  }
  if (/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Indiana|Kentucky)/i.test(tz)) {
    return "us";
  }
  return "";
}
async function getIPCountry(forceRefresh = false) {
  if (!forceRefresh && _cachedRealCountry && Date.now() - _cachedRealCountryAt < 300000) {
    return _cachedRealCountry;
  }
  try {
    const cfRes = await fetch("https://www.cloudflare.com/cdn-cgi/trace", {
      cache: "no-store",
      signal: AbortSignal.timeout(4000)
    });
    if (cfRes && cfRes.ok) {
      const cfText = await cfRes.text();
      const locMatch = cfText.match(/(?:^|\n)loc=([A-Za-z]{2})(?:\r|\n|$)/);
      if (locMatch && locMatch[1] && locMatch[1].toUpperCase() !== "XX") {
        _cachedRealCountry = locMatch[1].toLowerCase();
        _cachedRealCountryAt = Date.now();
        return _cachedRealCountry;
      }
    }
  } catch (err) {}

  const jsonProviders = [
    { url: "https://ipwho.is/", field: "country_code" },
    { url: "https://ipapi.co/json/", field: "country_code" },
    { url: "http://ip-api.com/json/?fields=countryCode", field: "countryCode" }
  ];
  for (const item of jsonProviders) {
    try {
      const response = await fetch(item.url, {
        cache: "no-store",
        signal: AbortSignal.timeout(4500)
      });
      if (!response || !response.ok) continue;
      const jsonData = await response.json();
      const rawCode = String(jsonData?.[item.field] || "").trim().toLowerCase();
      if (/^[a-z]{2}$/.test(rawCode) && rawCode !== "xx") {
        _cachedRealCountry = rawCode;
        _cachedRealCountryAt = Date.now();
        return _cachedRealCountry;
      }
    } catch (err) {}
  }

  try {
    const edgeCookie = await chrome.cookies.get({ url: "https://www.bing.com", name: "_EDGE_S" });
    const mktMatch = String(edgeCookie?.value || "").match(/(?:^|&)mkt=[a-z]{2,3}-([a-z]{2})(?:&|$)/i);
    if (mktMatch && mktMatch[1]) {
      const cookieCc = mktMatch[1].toLowerCase();
      const tzCc = inferCountryFromDeviceTimezone();
      if (cookieCc !== "us" || tzCc === "us") {
        _cachedRealCountry = cookieCc;
        _cachedRealCountryAt = Date.now();
        return _cachedRealCountry;
      }
    }
  } catch (err) {}

  const tzFallback = inferCountryFromDeviceTimezone();
  if (tzFallback) {
    _cachedRealCountry = tzFallback;
    _cachedRealCountryAt = Date.now();
    return _cachedRealCountry;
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
async function postRewardsActivity(accessToken, activityBody, countryCode = "", extraHeaders = {}) {
  const { tzName } = getDeviceTimezone();
  const cleanCountry = /^[a-z]{2}$/i.test(String(countryCode || "").trim())
    ? String(countryCode).trim().toLowerCase()
    : "";
  const mergedHeaders = {
    Authorization: "Bearer " + accessToken,
    Accept: "*/*",
    "Content-Type": "application/json",
    "X-Rewards-Language": "en",
    "X-Rewards-IsMobile": "true",
    "X-Rewards-TimeZone": tzName
  };
  if (cleanCountry) {
    mergedHeaders["X-Rewards-Country"] = cleanCountry;
  }
  for (const [hk, hv] of Object.entries(extraHeaders || {})) {
    if (hv === undefined || hv === null || hv === "") {
      delete mergedHeaders[hk];
    } else {
      mergedHeaders[hk] = hv;
    }
  }
  const cleanBody = { ...(activityBody || {}) };
  if (cleanCountry) {
    cleanBody.country = cleanCountry;
  } else if (!cleanBody.country) {
    delete cleanBody.country;
  }
  return fetchWithLagGuard("https://prod.rewardsplatform.microsoft.com/dapi/me/activities", {
    method: "POST",
    headers: mergedHeaders,
    body: JSON.stringify(cleanBody)
  }, {
    label: "postRewardsActivity",
    timeoutMs: 20000
  });
}

function getAppPlatformHeaders(accessToken, channel = "SAAndroid", countryCode = "") {
  const { tzName } = getDeviceTimezone();
  const cleanCountry = /^[a-z]{2}$/i.test(String(countryCode || "").trim())
    ? String(countryCode).trim().toLowerCase()
    : "";
  const baseHeaders = channel === "SAIOS"
    ? {
        Authorization: "Bearer " + accessToken,
        Accept: "*/*",
        "Cache-Control": "no-cache",
        "X-Rewards-AppId": "SAIOS/33.4.440603001",
        "X-Rewards-PartnerId": "startapp",
        "X-Rewards-Flights": "rwgobig",
        "X-Rewards-Language": "en",
        "X-Rewards-IsMobile": "true",
        "X-Rewards-TimeZone": tzName
      }
    : {
        Authorization: "Bearer " + accessToken,
        Accept: "*/*",
        "Cache-Control": "no-cache",
        "X-Rewards-AppId": "SAAndroid/34.5.450113001",
        "X-Rewards-PartnerId": "BingHomepage",
        "X-Rewards-Language": "en",
        "X-Rewards-IsMobile": "true",
        "X-Rewards-TimeZone": tzName
      };
  if (cleanCountry) {
    baseHeaders["X-Rewards-Country"] = cleanCountry;
  }
  return baseHeaders;
}

function isAppPromoComplete(promo) {
  if (!promo || !promo.attributes) {
    return false;
  }
  if (String(promo.attributes.complete || "").trim().toLowerCase() === "true") {
    return true;
  }
  const prog = parseInt(promo.attributes.pointprogress, 10);
  const max = parseInt(promo.attributes.pointmax, 10);
  return Number.isFinite(prog) && Number.isFinite(max) && max > 0 && prog >= max;
}

function isSameDateInTimezone(timestampMs, tzName) {
  if (!Number.isFinite(timestampMs)) {
    return false;
  }
  try {
    const fmt = new Intl.DateTimeFormat("en-CA", {
      timeZone: tzName || "UTC",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    });
    return fmt.format(new Date(timestampMs)) === fmt.format(new Date());
  } catch (err) {
    const d1 = new Date(timestampMs);
    const d2 = new Date();
    return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();
  }
}

function generateRandomHex(byteLength = 64) {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return Array.from(bytes).map(b => b.toString(16).padStart(2, "0")).join("");
}

function generateDapiActivityId() {
  if (crypto.randomUUID) {
    return (crypto.randomUUID() + crypto.randomUUID()).replace(/-/g, "").toUpperCase().slice(0, 56);
  }
  return generateRandomHex(28).toUpperCase().slice(0, 56);
}

let _appChannelMutex = Promise.resolve();
async function fetchAppDashboardChannel(accessToken, channel = "SAAndroid", countryCode = "", options = {}) {
  const fastUi = Boolean(options.fastUi);
  const resolvedCountry = countryCode || (await getIPCountry());
  const runRequest = () =>
    withPromiseTimeout((async () => {
      await enableBingAppUA(channel === "SAIOS" ? SAIOS_CHECKIN_UA : SAANDROID_APP_UA);
      const url = "https://prod.rewardsplatform.microsoft.com/dapi/me?channel=" + encodeURIComponent(channel) + "&options=613";
      const init = {
        method: "GET",
        headers: getAppPlatformHeaders(accessToken, channel, resolvedCountry)
      };
      const res = fastUi
        ? await fetch(url, { ...init, signal: AbortSignal.timeout(6000) }).catch(() => null)
        : await fetchWithRetry(url, init, {
            maxAttempts: 2,
            backoff: [2000],
            label: "AppDashboard/" + channel,
            timeoutMs: 10000
          });
      if (!res || !res.ok) {
        return {
          ok: false,
          status: res ? res.status : 0,
          data: null
        };
      }
      const json = await res.json().catch(() => null);
      return {
        ok: Boolean(json?.response),
        status: res.status,
        data: json
      };
    })(), fastUi ? 7000 : 14000, { ok: false, status: 0, data: null });
  const next = _appChannelMutex.then(runRequest, runRequest);
  _appChannelMutex = next.then(() => {}, () => {});
  return next;
}

async function fetchBothAppDashboards(accessToken, countryCode = "", { fastUi = true, accountKey = "", expectedRuid = "" } = {}) {
  if (!accessToken) {
    return { saIos: null, saAndroid: null, ruidMismatch: false };
  }
  const resolvedCountry = countryCode || (await getIPCountry());
  let tok = accessToken;
  const key = String(accountKey || searchState.activeAccountId || "").trim() || "default";
  try {
    let saIos = await fetchAppDashboardChannel(tok, "SAIOS", resolvedCountry, { fastUi });
    if (!saIos.ok && saIos.status === 401) {
      const rec = _oauthTokensByAccount[key];
      if (rec?.refreshToken) {
        const newTok = await refreshRewardsTokenSilently(rec.refreshToken, key);
        if (newTok) {
          tok = newTok;
          saIos = await fetchAppDashboardChannel(tok, "SAIOS", resolvedCountry, { fastUi });
        }
      }
    }
    const saAndroid = await fetchAppDashboardChannel(tok, "SAAndroid", resolvedCountry, { fastUi });

    const dapiRuid = String(
      saIos?.data?.response?.profile?.ruid ||
      saAndroid?.data?.response?.profile?.ruid ||
      ""
    ).trim();
    const targetRuid = String(expectedRuid || searchState.activeAccountRuid || "").trim();
    if (dapiRuid && targetRuid && dapiRuid.toLowerCase() !== targetRuid.toLowerCase()) {
      console.warn("[AppDashboard] ⚠️ RUID từ OAuth token (" + dapiRuid + ") khác RUID tài khoản Web (" + targetRuid + ") → hủy dữ liệu lệch tài khoản!");
      delete _oauthTokensByAccount[key];
      chrome.storage.local.set({ oauthTokensByAccount: _oauthTokensByAccount }).catch(() => {});
      return { saIos: null, saAndroid: null, ruidMismatch: true };
    }

    return { saIos, saAndroid, ruidMismatch: false };
  } finally {
    await disableBingAppUA();
  }
}

function findAppCheckInPromo(dashObj) {
  const promos = Array.isArray(dashObj?.data?.response?.promotions) ? dashObj.data.response.promotions : [];
  return promos.find(p => {
    const t = String(p?.attributes?.type || "").trim().toLowerCase();
    const oid = String(p?.attributes?.offerid || p?.name || "").trim().toLowerCase();
    return t === "checkin" || oid === "gamification_sapphire_dailycheckin" || oid.includes("dailycheckin");
  }) || null;
}

function isTimestampTodayOrInCycle(timestampMs, tzName, cycleStartMs = 0, cycleEndMs = 0) {
  if (!Number.isFinite(timestampMs) || timestampMs <= 0) {
    return false;
  }
  if (cycleStartMs > 0 && cycleEndMs > 0 && timestampMs >= cycleStartMs && timestampMs <= cycleEndMs + 3600000) {
    return true;
  }
  return isSameDateInTimezone(timestampMs, tzName);
}

function extractAppCheckInPromoDetails(promo, tzName, cycleStartMs = 0, cycleEndMs = 0, fallbackSchedule = [5, 5, 10, 10, 15, 15, 50]) {
  if (!promo || !promo.attributes) {
    return {
      exists: false,
      isDone: false,
      doneByComplete: false,
      isFrozenWeeklyMax: false,
      dayNumber: 1,
      stepPoints: Math.min(50, Math.max(5, Number(fallbackSchedule[0]) || 5)),
      schedule: fallbackSchedule,
      lastUpdated: ""
    };
  }
  const attrs = promo.attributes;
  // LƯU Ý QUAN TRỌNG:
  // 1) Gamification_Sapphire_DailyCheckIn.attributes.last_updated trên /dapi/me luôn bằng giờ đọc của server.
  // 2) Gamification_Sapphire_DailyCheckIn.attributes.pointprogress (tối đa 105) là TỔNG TÍCH LŨY CẢ TUẦN 7 NGÀY
  //    (5+5+10+10+15+15+45 = 105), TUYỆT ĐỐI KHÔNG PHẢI điểm nhận được của riêng ngày hôm nay!
  // 3) Trên các tài khoản rwgobig đời mới (có Bing App Streak partner="bingapp" trên /earn), thẻ legacy
  //    Gamification_Sapphire_DailyCheckIn bị kẹt vĩnh viễn ở complete="true", progress="7", pointprogress="105/105".
  const isHiddenLegacy = String(attrs.hidden || "").trim().toLowerCase() === "true";
  const doneByComplete = !isHiddenLegacy && isAppPromoComplete(promo);
  const rawProg = parseInt(attrs.progress ?? attrs.step, 10);
  const pMax = parseInt(attrs.pointmax ?? attrs.max, 10) || 0;
  const pProg = parseInt(attrs.pointprogress, 10) || 0;
  const isFrozenWeeklyMax = Boolean(
    doneByComplete &&
    pMax >= 100 &&
    pProg >= pMax &&
    (!Number.isFinite(rawProg) || rawProg >= 7)
  );
  const isDone = Boolean(doneByComplete);

  const dayEntries = [];
  for (const k of Object.keys(attrs)) {
    const m = /^day_(\d+)_points$/i.exec(k);
    if (m) {
      const dNum = parseInt(m[1], 10);
      const pts = parseInt(attrs[k], 10);
      if (dNum > 0 && Number.isFinite(pts) && pts > 0 && pts <= 50) {
        dayEntries.push([dNum, pts]);
      }
    }
  }
  dayEntries.sort((a, b) => a[0] - b[0]);
  const schedule = dayEntries.length >= 7
    ? dayEntries.map(x => x[1])
    : (Array.isArray(fallbackSchedule) && fallbackSchedule.length > 0 ? fallbackSchedule : [5, 5, 10, 10, 15, 15, 50]);

  const totalDays = schedule.length || 7;
  let dayNumber = 1;
  if (isDone) {
    if (Number.isFinite(rawProg) && rawProg > 0) {
      dayNumber = ((rawProg - 1) % totalDays) + 1;
    }
  } else if (Number.isFinite(rawProg) && rawProg >= 0) {
    dayNumber = (rawProg % totalDays) + 1;
  }
  const stepPoints = Math.min(50, Math.max(5, Number(schedule[dayNumber - 1]) || 5));

  return {
    exists: !isHiddenLegacy,
    isDone,
    doneByComplete,
    isFrozenWeeklyMax,
    dayNumber,
    stepPoints,
    schedule,
    lastUpdated: attrs.last_updated || ""
  };
}

function extractDailyCycleExpiresAt(rscText) {
  if (!rscText) return "";
  const directPatterns = [
    /"expiresAt"\s*:\s*"\$?D?(\d{4}-\d{2}-\d{2}T[^"]+)"[^{}]{0,140}"prefix"\s*:\s*"Daily streaks reset"/i,
    /"prefix"\s*:\s*"Daily streaks reset"[^{}]{0,140}"expiresAt"\s*:\s*"\$?D?(\d{4}-\d{2}-\d{2}T[^"]+)"/i,
    /"SidePanel_CtaText"[^{}]{0,100}\}\s*,\s*"expiresAt"\s*:\s*"\$?D?(\d{4}-\d{2}-\d{2}T[^"]+)"/i
  ];
  for (const re of directPatterns) {
    const m = rscText.match(re);
    if (m && m[1]) {
      return m[1];
    }
  }
  // Fallback: chọn mốc expiresAt gần nhất trong vòng 36h tới (bỏ qua các mốc Quest tuần/tháng ở đầu trang)
  const now = Date.now();
  let bestIso = "";
  let bestMs = Infinity;
  for (const m of rscText.matchAll(/"expiresAt"\s*:\s*"\$?D?(\d{4}-\d{2}-\d{2}T[^"]+)"/g)) {
    const ms = Date.parse(m[1]);
    if (Number.isFinite(ms) && ms > now - 300000 && ms <= now + 36 * 3600000 && ms < bestMs) {
      bestMs = ms;
      bestIso = m[1];
    }
  }
  return bestIso;
}

function getCycleWindowFromRsc(rscText) {
  if (!rscText) return { cycleStartMs: 0, cycleEndMs: 0 };
  const dailyIso = extractDailyCycleExpiresAt(rscText);
  if (dailyIso) {
    const endMs = Date.parse(dailyIso);
    if (Number.isFinite(endMs) && endMs > Date.now() - 300000) {
      return {
        cycleStartMs: endMs - 86400000,
        cycleEndMs: endMs
      };
    }
  }
  return { cycleStartMs: 0, cycleEndMs: 0 };
}

function parseClassicDailyStreakInfo(vm, dsetDoneToday = false, rscText = "", ignoreFlyout = false) {
  const result = {
    exists: false,
    streakDays: 0,
    lifetimeMaxDays: 0,
    unlockedBonusToday: 0,
    upcomingBonusPoints: 0,
    daysRemaining: 0,
    milestoneWindowProgress: 0,
    milestoneWindowMax: 0
  };

  let rscStreakCount = 0;
  if (rscText) {
    const scMatches = [...rscText.matchAll(/"streakCounter"\s*:\s*(\d+)/g)];
    for (const m of scMatches) {
      const n = parseInt(m[1], 10);
      if (Number.isFinite(n) && n >= 0) {
        rscStreakCount = Math.max(rscStreakCount, n);
        result.exists = true;
      }
    }
    if (rscStreakCount > 0) {
      result.streakDays = rscStreakCount;
    }
  }

  if (ignoreFlyout) {
    return result;
  }

  const promos = Array.isArray(vm?.userInfo?.promotions) ? vm.userInfo.promotions : [];
  let vmStreakDays = 0;
  for (const p of promos) {
    const name = String(p?.name || p?.attributes?.offerid || "").trim();
    const attrs = p?.attributes || {};
    if (name === "Gamification_Streak_Counter_Promotion" || String(attrs.type || "").toLowerCase() === "streak") {
      const sDays = parseInt(attrs.activity_progress, 10) || 0;
      const lMax = parseInt(attrs.lifetime_max, 10) || 0;
      if (sDays > 0 || lMax > 0) {
        vmStreakDays = Math.max(vmStreakDays, sDays);
        result.lifetimeMaxDays = Math.max(result.lifetimeMaxDays, lMax);
      }
    }
  }
  if (vmStreakDays === 0) {
    vmStreakDays = parseInt(vm?.flyoutResult?.dailyCheckInPromotion?.attributes?.streakCounter, 10) || 0;
  }

  // Nếu /earn RSC đã có streakCounter trực tiếp (VD: Daily streak 🔥 2), khóa chuẩn theo /earn RSC!
  if (rscStreakCount === 0 && vmStreakDays > 0) {
    result.exists = true;
    result.streakDays = vmStreakDays;
  }
  const flyoutAlignedWithRsc = rscStreakCount === 0 || vmStreakDays === 0 || Math.abs(vmStreakDays - rscStreakCount) <= 1;
  if (!flyoutAlignedWithRsc) {
    result.lifetimeMaxDays = 0;
    return result;
  }

  for (const p of promos) {
    const name = String(p?.name || p?.attributes?.offerid || "").trim();
    const attrs = p?.attributes || {};
    if (!name.startsWith("Gamification_Streak_Bonus_Promotion") && String(attrs.type || "").toLowerCase() !== "streakbonus") {
      continue;
    }
    const prog = parseInt(attrs.activity_progress, 10);
    const max = parseInt(attrs.activity_max, 10);
    const desc = String(attrs.description || attrs.description_localizedkey || "");
    const ptsMatch = desc.match(/(\d+)\s*(?:-|\s)?\s*(?:point|bonus\s+points)/i);
    const parsedBonus = ptsMatch ? (parseInt(ptsMatch[1], 10) || 0) : (parseInt(attrs.bonus_earned || attrs.bonus_points, 10) || 0);

    if (Number.isFinite(prog) && Number.isFinite(max) && max > 0) {
      if (prog < max) {
        result.exists = true;
        result.daysRemaining = max - prog;
        result.milestoneWindowProgress = prog;
        result.milestoneWindowMax = max;
        if (parsedBonus > 0) {
          result.upcomingBonusPoints = parsedBonus;
        }
      } else if (prog === max && dsetDoneToday && parsedBonus > 0) {
        result.exists = true;
        result.unlockedBonusToday = Math.max(result.unlockedBonusToday, parsedBonus);
      }
    }
  }
  return result;
}

function reconcileCheckInFromPointCounters({
  vm,
  combinedRsc,
  userInfo,
  pcObj,
  ledger,
  schedule,
  flyoutStep,
  rscCheckIn,
  rteKnownPoints = 0,
  rteIsFromApp = false,
  sapphireBonusToday = 0
}) {
  let pcSearchPts = parseInt(pcObj?.pc?.progress, 10);
  let mobSearchPts = parseInt(pcObj?.mobile?.progress, 10);
  if (!Number.isFinite(pcSearchPts)) {
    pcSearchPts = parseInt(vm?.flyoutResult?.userStatus?.counters?.PCSearch?.[0]?.pointProgress ?? vm?.flyoutResult?.userStatus?.counters?.PCSearch?.[0]?.attributes?.progress, 10) || 0;
  }
  if (!Number.isFinite(mobSearchPts)) {
    mobSearchPts = parseInt(vm?.flyoutResult?.userStatus?.counters?.MobileSearch?.[0]?.pointProgress ?? vm?.flyoutResult?.userStatus?.counters?.MobileSearch?.[0]?.attributes?.progress, 10) || 0;
  }

  let nonSearchPointsToday = 0;
  if (pcObj && Number.isFinite(parseInt(pcObj.dailyOffer, 10))) {
    nonSearchPointsToday = Math.max(nonSearchPointsToday, parseInt(pcObj.dailyOffer, 10));
  }
  if (pcObj && Number.isFinite(parseInt(pcObj.totalPoints, 10))) {
    nonSearchPointsToday = Math.max(nonSearchPointsToday, parseInt(pcObj.totalPoints, 10) - pcSearchPts - mobSearchPts);
  }
  const uiDaily = parseInt(userInfo?.dashboard?.userStatus?.counters?.dailyPoint?.[0]?.pointProgress, 10);
  if (Number.isFinite(uiDaily)) {
    nonSearchPointsToday = Math.max(nonSearchPointsToday, uiDaily - pcSearchPts - mobSearchPts);
  }
  const flyActQuiz = parseInt(vm?.flyoutResult?.userStatus?.counters?.ActivityAndQuiz?.[0]?.pointProgress, 10);
  if (Number.isFinite(flyActQuiz)) {
    nonSearchPointsToday = Math.max(nonSearchPointsToday, flyActQuiz);
  }
  const flyDailyPt = parseInt(vm?.flyoutResult?.userStatus?.counters?.DailyPoint?.[0]?.pointProgress, 10);
  if (Number.isFinite(flyDailyPt)) {
    nonSearchPointsToday = Math.max(nonSearchPointsToday, flyDailyPt - pcSearchPts - mobSearchPts);
  }

  if (nonSearchPointsToday < 5) {
    return { inferredDone: false, inferredPoints: 0, appPoolPoints: nonSearchPointsToday };
  }

  // Determine today's weekday name (in market time if available, else local) to ignore old Evergreen_<Weekday> cards
  const todayKey = vm ? getFlyoutTodayKey(vm) : "";
  let todayWeekday = "";
  if (todayKey && /^\d{2}\/\d{2}\/\d{4}$/.test(todayKey)) {
    const [mm, dd, yyyy] = todayKey.split("/").map(Number);
    todayWeekday = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"][new Date(yyyy, mm - 1, dd).getDay()] || "";
  } else {
    todayWeekday = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"][new Date().getDay()] || "";
  }

  const strictTodayOffers = new Map();
  const undatedWeeklyOffers = new Map();
  const addCompletedWebOffer = (oidRaw, ptsRaw, dateStr, isComp, isStrictDailySet = false) => {
    if (!isComp) return;
    const oid = String(oidRaw || "").trim();
    const pts = Number(ptsRaw) || 0;
    if (!oid || pts <= 0) return;
    const lowerOid = oid.toLowerCase();
    if (lowerOid.includes("dailycheckin") || lowerOid.includes("readarticle") || lowerOid.includes("msnreadearn")) return;
    if (dateStr && todayKey && dateStr !== todayKey) return;
    const evMatch = lowerOid.match(/evergreen_(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i);
    if (evMatch) {
      if (todayWeekday && evMatch[1].toLowerCase() !== todayWeekday) {
        return;
      }
      strictTodayOffers.set(oid, Math.max(strictTodayOffers.get(oid) || 0, pts));
      return;
    }
    if (isStrictDailySet || (dateStr && todayKey && dateStr === todayKey)) {
      strictTodayOffers.set(oid, Math.max(strictTodayOffers.get(oid) || 0, pts));
    } else if (!strictTodayOffers.has(oid)) {
      undatedWeeklyOffers.set(oid, Math.max(undatedWeeklyOffers.get(oid) || 0, pts));
    }
  };

  let dsetAllCompleteToday = false;
  if (vm?.flyoutResult) {
    const dsToday = Array.isArray(vm.flyoutResult.dailySetPromotions?.[todayKey]) ? vm.flyoutResult.dailySetPromotions[todayKey] : [];
    if (dsToday.length > 0 && dsToday.every(p => !p || p.complete || p.exclusiveLockedFeatureStatus === "locked")) {
      dsetAllCompleteToday = true;
    }
    for (const p of dsToday) {
      addCompletedWebOffer(p?.offerId || p?.name, p?.pointProgressMax || p?.attributes?.max, todayKey, Boolean(p?.complete), true);
    }
    for (const p of vm.flyoutResult.morePromotions || []) {
      addCompletedWebOffer(p?.offerId || p?.name, p?.pointProgressMax || p?.attributes?.max, p?.attributes?.date || "", Boolean(p?.complete), false);
    }
    for (const p of vm.flyoutResult.exploreOnBingPromotions || []) {
      addCompletedWebOffer(p?.offerId || p?.name, p?.pointProgressMax || p?.attributes?.max, "", Boolean(p?.complete), false);
    }
  }
  if (combinedRsc) {
    for (const o of extractAllJsonObjectsContaining(combinedRsc, "\"offerId\"")) {
      addCompletedWebOffer(o?.offerId, o?.points ?? o?.pointProgressMax, o?.date || "", Boolean(o?.isCompleted || o?.complete), false);
    }
  }

  let knownWebPoints = 0;
  let strictDailySetOnly = 0;
  for (const pts of strictTodayOffers.values()) {
    knownWebPoints += pts;
  }
  if (vm?.flyoutResult) {
    const dsTodayArr = Array.isArray(vm.flyoutResult.dailySetPromotions?.[todayKey]) ? vm.flyoutResult.dailySetPromotions[todayKey] : [];
    for (const p of dsTodayArr) {
      if (p && p.complete && p.exclusiveLockedFeatureStatus !== "locked") {
        strictDailySetOnly += Number(p.pointProgressMax || p.attributes?.max) || 0;
      }
    }
  }

  const undatedValues = [];
  for (const [oid, pts] of undatedWeeklyOffers.entries()) {
    if (!strictTodayOffers.has(oid) && pts > 0) {
      undatedValues.push(pts);
    }
  }

  // Bing Search Streak & Visual Search Streak points earned today (dùng .currentDay chuẩn 1..7)
  const bingStreak = combinedRsc ? parsePartnerStreakFromRsc(combinedRsc, "bing") : null;
  const flyAttrs = vm?.flyoutResult?.dailyCheckInPromotion?.attributes || {};
  const bingPendingClaim = String(flyAttrs.partner_bing_claimingPending || "").toLowerCase() === "true";
  if (bingStreak?.isCurrentDayCompleted && !bingPendingClaim) {
    const bIdx = Math.max(0, (bingStreak.currentDay || 1) - 1);
    const bPts = Array.isArray(bingStreak.dailyPoints) ? (Number(bingStreak.dailyPoints[bIdx]) || 3) : 3;
    knownWebPoints += bPts;
  }
  const vsStreak = combinedRsc ? parseVisualSearchStreakFromRsc(combinedRsc) : null;
  if (vsStreak?.isCurrentDayCompleted) {
    const vIdx = Math.max(0, (vsStreak.currentDay || 1) - 1);
    const vPts = Array.isArray(vsStreak.dailyPoints) ? (Number(vsStreak.dailyPoints[vIdx]) || 5) : 5;
    knownWebPoints += vPts;
  }
  for (const extraPartner of ["edge", "outlook"]) {
    const extSt = combinedRsc ? parsePartnerStreakFromRsc(combinedRsc, extraPartner) : null;
    if (extSt?.isCurrentDayCompleted) {
      const eIdx = Math.max(0, (extSt.currentDay || 1) - 1);
      const ePts = Array.isArray(extSt.dailyPoints) ? (Number(extSt.dailyPoints[eIdx]) || 5) : 5;
      knownWebPoints += ePts;
    }
  }
  const dsetStreak = combinedRsc ? parsePartnerStreakFromRsc(combinedRsc, "dailyset") : null;
  if (dsetStreak?.isCurrentDayCompleted) {
    dsetAllCompleteToday = true;
    if ((dsetStreak.currentDay || 0) >= 7) {
      const d7Pts = Array.isArray(dsetStreak.dailyPoints) ? (Number(dsetStreak.dailyPoints[6]) || 100) : 100;
      if (d7Pts > 30) knownWebPoints += (d7Pts - 30);
    }
  }

  // Trừ thưởng mốc chuỗi ngày liên tiếp cổ điển (+45 / +75 / +105 / +150đ) nếu nổ hôm nay
  const classicStreak = parseClassicDailyStreakInfo(vm, dsetAllCompleteToday, combinedRsc, false);
  if (classicStreak.unlockedBonusToday > 0) {
    knownWebPoints += classicStreak.unlockedBonusToday;
  }

  const ledgerExploreToday = Math.max(0, Number(ledger?.explore?.points) || 0);
  const ledgerMoreToday = strictDailySetOnly > 0
    ? Math.max(0, (Number(ledger?.dailyset?.points) || 0) - strictDailySetOnly - (knownWebPoints - strictDailySetOnly > 0 ? 0 : 0))
    : 0;
  knownWebPoints +=
    (Number(ledger?.quest?.points) || 0) +
    (Number(ledger?.claim?.points) || 0) +
    (Number(sapphireBonusToday) || 0) +
    ledgerExploreToday;

  const appPoolStrict = nonSearchPointsToday - knownWebPoints;
  if (appPoolStrict < 5) {
    return { inferredDone: false, inferredPoints: 0, appPoolPoints: appPoolStrict };
  }

  // Tính tập tất cả các tổng con khả dĩ của các thẻ tuần không gắn ngày (tối đa 12 thẻ)
  const undatedSubsetSums = new Set([0]);
  for (const val of undatedValues.slice(0, 12)) {
    for (const prevSum of [...undatedSubsetSums]) {
      if (prevSum + val <= appPoolStrict) {
        undatedSubsetSums.add(prevSum + val);
      }
    }
  }

  const sched = Array.isArray(schedule) && schedule.length > 0 ? schedule : [5, 5, 10, 10, 15, 15, 50];
  let activeDay = 1;
  if (rscCheckIn && !rscCheckIn.isExpired) {
    activeDay = rscCheckIn.currentDay || 1;
  } else if (flyoutStep > 0) {
    activeDay = flyoutStep;
  }
  const expectedStepPts = Math.min(50, Math.max(5, Number(sched[Math.max(0, (activeDay - 1) % sched.length)]) || 5));

  if (rteIsFromApp) {
    const leftoverAfterRte = appPoolStrict - (Number(rteKnownPoints) || 0);
    if (leftoverAfterRte >= expectedStepPts) {
      const neededUndated = leftoverAfterRte - expectedStepPts;
      // Khớp chuẩn xác khi: (1) không có tổ hợp thẻ tuần nào tự giải thích được phần dư mà thiếu Check-In,
      // hoặc (2) phần dư bằng đúng expectedStepPts và hôm nay phiên cày không bấm thêm thẻ More lẻ mới.
      if (
        undatedSubsetSums.has(neededUndated) &&
        (!undatedSubsetSums.has(leftoverAfterRte) || (neededUndated === 0 && ledgerMoreToday === 0))
      ) {
        return {
          inferredDone: true,
          inferredPoints: expectedStepPts,
          appPoolPoints: appPoolStrict - neededUndated
        };
      }
    }
    return { inferredDone: false, inferredPoints: 0, appPoolPoints: appPoolStrict };
  }

  // Không có token App: Đọc báo là bội số 3*k (0 <= 3*k <= 30). Chỉ khớp chính xác mốc ngày hôm nay (5..50đ), TUYỆT ĐỐI không gán 105đ!
  for (const undatedSum of undatedSubsetSums) {
    const pool = appPoolStrict - undatedSum;
    const rem = pool - expectedStepPts;
    if (rem >= 0 && rem <= 30 && rem % 3 === 0) {
      const canExplainWithoutCheckIn =
        undatedSubsetSums.has(appPoolStrict - rem) &&
        (expectedStepPts % 3 === 0 || undatedSubsetSums.has(pool));
      if (!canExplainWithoutCheckIn && (expectedStepPts % 3 !== 0 || pool === 30 + expectedStepPts)) {
        return { inferredDone: true, inferredPoints: expectedStepPts, appPoolPoints: pool };
      }
    }
  }

  return { inferredDone: false, inferredPoints: 0, appPoolPoints: appPoolStrict };
}

function evaluateCheckInMultiSource({
  saIos = null,
  saAndroid = null,
  vm = null,
  combinedRsc = "",
  userInfo = null,
  pcObj = null,
  ledger = null,
  statuses = null,
  rteKnownPoints = 0,
  rteIsFromApp = false,
  ignoreFlyout = false
} = {}) {
  const { tzName } = getDeviceTimezone();
  const { cycleStartMs, cycleEndMs } = getCycleWindowFromRsc(combinedRsc);
  const rscCheckIn = combinedRsc ? parseCheckInStreakFromRsc(combinedRsc) : null;
  const hasModernWebCheckIn = Boolean(rscCheckIn && !rscCheckIn.isExpired);

  const flyAttrs = !ignoreFlyout ? (vm?.flyoutResult?.dailyCheckInPromotion?.attributes || null) : null;
  let flyoutSchedule = null;
  if (flyAttrs?.partner_sapphire_points) {
    try {
      const parsedArr = JSON.parse(flyAttrs.partner_sapphire_points);
      if (Array.isArray(parsedArr) && parsedArr.length > 0) flyoutSchedule = parsedArr.map(Number);
    } catch (e) {}
  }
  const flyoutDone = Boolean(
    flyAttrs &&
    (String(flyAttrs.partner_sapphire_completed || "").toLowerCase() === "true" ||
      (parseInt(flyAttrs.partner_sapphire_titleArg0, 10) >= 1 && parseInt(flyAttrs.partner_sapphire_titleArg1, 10) >= 1))
  );
  const flyoutStep = flyAttrs ? (parseInt(flyAttrs.partner_sapphire_currentStep, 10) || 0) : 0;

  const baseSchedule = (Array.isArray(rscCheckIn?.dailyPoints) && rscCheckIn.dailyPoints.length > 0)
    ? rscCheckIn.dailyPoints
    : (flyoutSchedule || [5, 5, 10, 10, 15, 15, 50]);

  const iosInfo = saIos?.ok
    ? extractAppCheckInPromoDetails(findAppCheckInPromo(saIos), tzName, cycleStartMs, cycleEndMs, baseSchedule)
    : null;
  const andInfo = saAndroid?.ok
    ? extractAppCheckInPromoDetails(findAppCheckInPromo(saAndroid), tzName, cycleStartMs, cycleEndMs, baseSchedule)
    : null;

  // Trên tài khoản có Bing App Streak (partner="bingapp" trên /earn), thẻ legacy Gamification_Sapphire_DailyCheckIn
  // trên /dapi/me bị đóng băng vĩnh viễn ở complete="true", progress="7", pointprogress="105/105".
  // Tuyệt đối bỏ qua cờ isDone & dayNumber của thẻ legacy đó để không báo ảo +105đ hay Ngày 7/7!
  const legacyIosDone = !hasModernWebCheckIn && Boolean(iosInfo?.isDone && !iosInfo?.isFrozenWeeklyMax);
  const legacyAndDone = !hasModernWebCheckIn && Boolean(andInfo?.isDone && !andInfo?.isFrozenWeeklyMax);

  let sapphireBonusToday = 0;
  if (saAndroid?.ok) {
    const aPromos = Array.isArray(saAndroid.data?.response?.promotions) ? saAndroid.data.response.promotions : [];
    for (const p of aPromos) {
      const pType = String(p?.attributes?.type || "").trim().toLowerCase();
      if (pType !== "sapphire" || !isAppPromoComplete(p)) continue;
      const updMs = Date.parse(p?.attributes?.last_updated || "");
      if (isTimestampTodayOrInCycle(updMs, tzName, cycleStartMs, cycleEndMs)) {
        const pVal = parseInt(p?.attributes?.pointmax || p?.attributes?.pointprogress || p?.attributes?.max, 10) || 0;
        if (pVal > 0 && pVal <= 50) sapphireBonusToday += pVal;
      }
    }
  }

  const rscDone = Boolean(hasModernWebCheckIn && rscCheckIn.isCurrentDayCompleted);
  const rawSavedCiPts = Number(ledger?.checkin?.checkInPoints) || 0;
  const ledgerDone = Boolean(ledger?.checkin?.verifiedAppDone && rawSavedCiPts <= 50 && (Number(ledger?.checkin?.points) || 0) <= 100);

  const schedule = hasModernWebCheckIn
    ? baseSchedule
    : (iosInfo?.schedule || andInfo?.schedule || baseSchedule);

  // Đối soát ngược bảng điểm khi web /earn bị trễ đồng bộ sau khi điểm danh trên điện thoại
  const pointRecon = (!rscDone && !flyoutDone && !legacyIosDone && !legacyAndDone && !ledgerDone)
    ? reconcileCheckInFromPointCounters({
        vm: ignoreFlyout ? null : vm,
        combinedRsc,
        userInfo,
        pcObj,
        ledger,
        schedule,
        flyoutStep,
        rscCheckIn,
        rteKnownPoints,
        rteIsFromApp,
        sapphireBonusToday
      })
    : { inferredDone: false, inferredPoints: 0, appPoolPoints: 0 };

  const isDone = Boolean(
    rscDone ||
    flyoutDone ||
    ledgerDone ||
    legacyIosDone ||
    legacyAndDone ||
    pointRecon.inferredDone
  );

  let dayNumber = 1;
  if (hasModernWebCheckIn) {
    dayNumber = Math.min(schedule.length, Math.max(1, Number(rscCheckIn.currentDay) || 1));
  } else if (flyoutStep > 0) {
    dayNumber = Math.min(schedule.length, Math.max(1, flyoutStep));
  } else if (iosInfo?.exists && !iosInfo.isFrozenWeeklyMax) {
    dayNumber = iosInfo.dayNumber;
  } else if (andInfo?.exists && !andInfo.isFrozenWeeklyMax) {
    dayNumber = andInfo.dayNumber;
  }

  if (isDone) {
    const validSavedCiPts = ledgerDone && rawSavedCiPts > 0 && rawSavedCiPts <= 50 ? rawSavedCiPts : 0;
    const savedAppPromoPts = ledgerDone ? Math.min(50, Math.max(0, Number(ledger?.checkin?.appPromoPoints) || 0)) : 0;
    const schedStepPts = Math.min(50, Math.max(5, Number(schedule[Math.max(0, dayNumber - 1)]) || 5));
    const stepPts = Math.min(
      50,
      Math.max(
        5,
        (rscDone || flyoutDone ? schedStepPts : 0) ||
          pointRecon.inferredPoints ||
          validSavedCiPts ||
          (legacyIosDone ? iosInfo.stepPoints : 0) ||
          (legacyAndDone ? andInfo.stepPoints : 0) ||
          schedStepPts
      )
    );

    const extraSapphire = Math.max(savedAppPromoPts, sapphireBonusToday);
    const points = stepPts + extraSapphire;

    let sourceTag = "Web";
    if (rscDone) sourceTag = "Earn";
    else if (flyoutDone) sourceTag = "Flyout";
    else if (ledgerDone) sourceTag = ledger?.checkin?.source || "App";
    else if (pointRecon.inferredDone) sourceTag = "Điểm App";
    else if (legacyIosDone) sourceTag = "SAIOS";
    else if (legacyAndDone) sourceTag = "SAAndroid";

    const webBugged = Boolean(hasModernWebCheckIn && !rscCheckIn.isCurrentDayCompleted);
    const popupText = webBugged && sourceTag !== "Earn"
      ? "✅ Đã nhận (App)"
      : "✅ Đã điểm danh";
    const doneDetail = webBugged
      ? "Đã điểm danh trên App · Chờ Web đồng bộ (Ngày " + dayNumber + "/7)"
      : "Đã điểm danh đầy đủ hôm nay (Ngày " + dayNumber + "/7)";

    return {
      isDone: true,
      points,
      checkInPoints: stepPts,
      appPromoPoints: extraSapphire,
      dayNumber,
      webBugged,
      keepLedgerAppDone: ledgerDone,
      source: sourceTag,
      popupText,
      doneDetail
    };
  }

  const expectedPts = Math.min(50, Math.max(5, Number(schedule[Math.max(0, dayNumber - 1)]) || 5));
  const appVerified = Boolean(saIos?.ok || saAndroid?.ok);
  return {
    isDone: false,
    points: 0,
    checkInPoints: 0,
    appPromoPoints: 0,
    expectedPoints: expectedPts,
    dayNumber,
    webBugged: false,
    keepLedgerAppDone: false,
    source: appVerified ? "App" : "Web",
    popupText: "Chưa làm · Ngày " + dayNumber + "/7",
    doneDetail: "Còn sót hôm nay · Chưa điểm danh (Ngày " + dayNumber + "/7)"
  };
}

async function runAppSapphirePromotions(accessToken, countryCode) {
  let sapphirePoints = 0;
  let completedCount = 0;
  try {
    const dashRes = await fetchAppDashboardChannel(accessToken, "SAAndroid", countryCode);
    if (!dashRes.ok) {
      return { earnedPoints: 0, count: 0 };
    }
    const promos = Array.isArray(dashRes.data?.response?.promotions) ? dashRes.data.response.promotions : [];
    const pendingSapphire = promos.filter(p => {
      const attrs = p?.attributes || {};
      const pType = String(attrs.type || "").trim().toLowerCase();
      const offerId = String(attrs.offerid || p?.name || "").trim();
      return offerId && pType === "sapphire" && !isAppPromoComplete(p);
    });
    if (pendingSapphire.length === 0) {
      return { earnedPoints: 0, count: 0 };
    }
    console.log("[AppPromotions] 💎 Tìm thấy " + pendingSapphire.length + " thẻ thưởng App (sapphire) chưa nhận!");
    let prevBalance = Number(dashRes.data.response?.balance) || 0;
    const extraHdrs = {
      "X-Rewards-AppId": "SAAndroid/34.5.450113001",
      "X-Rewards-PartnerId": "BingHomepage"
    };
    for (const promo of pendingSapphire) {
      if (searchState.abortSignal) {
        break;
      }
      const offerId = String(promo.attributes?.offerid || promo.name || "").trim();
      await enableBingAppUA(SAANDROID_APP_UA);
      const actRes = await postRewardsActivity(
        accessToken,
        {
          id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2),
          amount: 1,
          type: 101,
          channel: "SAAndroid",
          attributes: {
            offerid: offerId
          },
          country: countryCode
        },
        countryCode,
        extraHdrs
      );
      if (actRes && actRes.ok) {
        await delay(1000);
        const verifyDash = await fetchAppDashboardChannel(accessToken, "SAAndroid", countryCode);
        const newBal = Number(verifyDash.data?.response?.balance);
        if (Number.isFinite(newBal) && newBal > prevBalance) {
          const delta = newBal - prevBalance;
          sapphirePoints += delta;
          prevBalance = newBal;
          completedCount++;
          console.log("[AppPromotions] ✅ Đã nhận thẻ App [" + offerId + "]: +" + delta + " pts");
        } else {
          completedCount++;
        }
      }
    }
  } catch (err) {
    console.warn("[AppPromotions] ⚠️ Lỗi khi quét thẻ thưởng App:", err.message);
  }
  return {
    earnedPoints: sapphirePoints,
    count: completedCount
  };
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
    const response = await fetch("https://prod.rewardsplatform.microsoft.com/dapi/me", {
      headers: {
        Authorization: "Bearer " + accessToken,
        "X-Rewards-Language": "en",
        "X-Rewards-ismobile": "true",
        "X-Rewards-TimeZone": tzName
      },
      signal: AbortSignal.timeout(6000)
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
  if (!searchState.activeAccountId) {
    const vm = await fetchFlyoutViewModel().catch(() => null);
    if (vm) {
      syncAccountAndCycleContext(vm, "");
    }
  }
  const accKey = searchState.activeAccountId || "default";
  if (!forceRefresh) {
    const silentTok = await getAccountScopedAppToken(accKey, { allowBackgroundTab: false, forceRefresh: false });
    if (silentTok) {
      return silentTok;
    }
  } else {
    await ensureOAuthTokensLoaded();
    const rec = _oauthTokensByAccount[accKey];
    if (rec?.refreshToken) {
      const refreshed = await refreshRewardsTokenSilently(rec.refreshToken, accKey);
      if (refreshed) return refreshed;
    }
  }

  let token = null;
  for (let i = 1; i <= 3; i++) {
    if (searchState.abortSignal) {
      break;
    }
    token = await getRewardsAccessToken(accKey);
    if (token) {
      break;
    }
    if (i < 3 && !searchState.abortSignal) {
      await delay(3000);
    }
  }
  if (token) {
    _lastKnownToken = token;
    const payload = decodeJwtPayloadSafe(token);
    if (payload) {
      _lastKnownEmail = payload.upn || payload.preferred_username || payload.email || _lastKnownEmail;
    }
  }
  return token;
}

async function doDailyCheckInAPI(existingToken) {
  console.log("[DailyCheckIn] 📅 Bắt đầu Daily Check-In đa nguồn (SAIOS + SAAndroid + Flyout/Earn)...");
  chrome.action.setBadgeText({
    text: "📅"
  }).catch(() => {});
  chrome.action.setBadgeBackgroundColor({
    color: "#4CAF50"
  }).catch(() => {});
  searchState.lastStatusText = "📅 Đang kiểm tra Check-In (App & Web)...";
  broadcastStatus();
  try {
    const { tzName } = getDeviceTimezone();
    const ipCountry = await getIPCountry();
    let countryCode = ipCountry;
    let activeToken = existingToken;

    const fetchFreshEarnHtml = () =>
      fetch("https://rewards.bing.com/earn?_=" + Date.now(), {
        credentials: "include",
        cache: "no-store",
        headers: {
          "Cache-Control": "no-cache",
          Pragma: "no-cache"
        }
      })
        .then(r => (r.ok ? r.text() : ""))
        .catch(() => "");

    // Đối chiếu đồng thời SAIOS, SAAndroid, Flyout và /earn RSC trước khi gửi POST
    let [saiosDash, saAndroidDash, vm, earnHtml] = await Promise.all([
      fetchAppDashboardChannel(activeToken, "SAIOS", countryCode),
      fetchAppDashboardChannel(activeToken, "SAAndroid", countryCode),
      fetchFlyoutViewModel().catch(() => null),
      fetchFreshEarnHtml()
    ]);

    if (!saiosDash.ok && !saAndroidDash.ok) {
      console.error("[DailyCheckIn] ❌ Không lấy được dữ liệu App (SAIOS/SAAndroid):", saiosDash.status || "stopped");
      await disableBingAppUA();
      return {
        success: false,
        earnedPoints: 0,
        statusCode: saiosDash.status || saAndroidDash.status,
        error: (saiosDash.status || saAndroidDash.status) ? "HTTP " + (saiosDash.status || saAndroidDash.status) : "Đã hủy"
      };
    }

    const earnRsc = earnHtml ? extractRscStreamText(earnHtml) : "";
    syncAccountAndCycleContext(vm, earnRsc);
    const { cycleStartMs, cycleEndMs } = getCycleWindowFromRsc(earnRsc);

    // Kiểm tra khớp định danh tài khoản RUID giữa OAuth Token (login.live.com) và Web (rewards.bing.com)
    const webRuid = String(vm?.userInfo?.profile?.ruid || searchState.activeAccountRuid || "").trim();
    let dapiRuid = String(
      saiosDash.data?.response?.profile?.ruid ||
      saAndroidDash.data?.response?.profile?.ruid ||
      ""
    ).trim();
    if (webRuid && dapiRuid && webRuid.toLowerCase() !== dapiRuid.toLowerCase()) {
      console.warn("[DailyCheckIn] ⚠️ Phát hiện lệch tài khoản OAuth (" + dapiRuid + " ≠ " + webRuid + ") — đang cấp lại token theo login_hint (" + (searchState.activeAccountEmail || "web") + ")!");
      const accKey = String(searchState.activeAccountId || "").trim() || "default";
      delete _oauthTokensByAccount[accKey];
      await chrome.storage.local.set({ oauthTokensByAccount: _oauthTokensByAccount }).catch(() => {});
      _lastKnownToken = null;
      const reboundToken = await getRewardsAccessToken(accKey);
      if (reboundToken) {
        activeToken = reboundToken;
        [saiosDash, saAndroidDash] = await Promise.all([
          fetchAppDashboardChannel(activeToken, "SAIOS", countryCode),
          fetchAppDashboardChannel(activeToken, "SAAndroid", countryCode)
        ]);
        dapiRuid = String(
          saiosDash.data?.response?.profile?.ruid ||
          saAndroidDash.data?.response?.profile?.ruid ||
          ""
        ).trim();
      }
      if (!reboundToken || (dapiRuid && webRuid.toLowerCase() !== dapiRuid.toLowerCase())) {
        await disableBingAppUA();
        return {
          success: false,
          earnedPoints: 0,
          error: "Lệch tài khoản giữa login.live.com và rewards.bing.com" + (searchState.activeAccountEmail ? " (" + searchState.activeAccountEmail + ")" : "") + " — hãy đăng nhập cùng tài khoản!"
        };
      }
    }

    // Ưu tiên tuyệt đối vùng mạng thực tế (ipCountry) để KHÔNG BAO GIỜ ép vùng sang US khi người dùng không bật VPN!
    const profileCountry = String(
      saiosDash.data?.response?.profile?.attributes?.country ||
      saiosDash.data?.response?.country ||
      saAndroidDash.data?.response?.profile?.attributes?.country ||
      saAndroidDash.data?.response?.country ||
      ""
    ).trim().toLowerCase();
    countryCode = ipCountry || (profileCountry && profileCountry !== "us" ? profileCountry : "");
    let beforeBalance = Number(saiosDash.data?.response?.balance ?? saAndroidDash.data?.response?.balance) || 0;

    const checkInPromo = findAppCheckInPromo(saiosDash);
    const androidCheckInPromo = findAppCheckInPromo(saAndroidDash);
    const rscCheckIn = earnRsc ? parseCheckInStreakFromRsc(earnRsc) : null;
    const hasModernWebCheckIn = Boolean(rscCheckIn && !rscCheckIn.isExpired);
    const resolvedCiCounters = earnRsc ? resolveConsistentSearchCounters(earnRsc, vm) : null;
    const ignoreCiFlyout = Boolean(resolvedCiCounters?.domainDesync);
    const baseSched = Array.isArray(rscCheckIn?.dailyPoints) && rscCheckIn.dailyPoints.length > 0
      ? rscCheckIn.dailyPoints
      : [5, 5, 10, 10, 15, 15, 50];

    const iosPre = saiosDash.ok ? extractAppCheckInPromoDetails(checkInPromo, tzName, cycleStartMs, cycleEndMs, baseSched) : null;
    const andPre = saAndroidDash.ok ? extractAppCheckInPromoDetails(androidCheckInPromo, tzName, cycleStartMs, cycleEndMs, baseSched) : null;
    const flyAttrs = !ignoreCiFlyout ? vm?.flyoutResult?.dailyCheckInPromotion?.attributes : null;
    const flyPreDone = Boolean(
      flyAttrs &&
      (String(flyAttrs.partner_sapphire_completed || "").toLowerCase() === "true" ||
        (parseInt(flyAttrs.partner_sapphire_titleArg0, 10) >= 1 && parseInt(flyAttrs.partner_sapphire_titleArg1, 10) >= 1))
    );
    const rscPreDone = Boolean(hasModernWebCheckIn && rscCheckIn.isCurrentDayCompleted);
    const legacyIosDone = !hasModernWebCheckIn && Boolean(iosPre?.isDone && !iosPre?.isFrozenWeeklyMax);
    const legacyAndDone = !hasModernWebCheckIn && Boolean(andPre?.isDone && !andPre?.isFrozenWeeklyMax);

    const activeCheckInDay = hasModernWebCheckIn
      ? Math.min(baseSched.length, Math.max(1, Number(rscCheckIn.currentDay) || 1))
      : Math.min(baseSched.length, Math.max(1, parseInt(flyAttrs?.partner_sapphire_currentStep, 10) || iosPre?.dayNumber || 1));
    const expectedTodayStepPts = Math.min(50, Math.max(5, Number(baseSched[Math.max(0, (activeCheckInDay - 1) % baseSched.length)]) || 5));

    // TUYỆT ĐỐI KHÔNG dùng thẻ legacy Gamification_Sapphire_DailyCheckIn (105/105) để bỏ qua POST type=103 trên rwgobig!
    const alreadyCheckedInToday = Boolean(rscPreDone || flyPreDone || legacyIosDone || legacyAndDone);
    let preCreditedStepPts = 0;
    let verifiedSource = "SAIOS";
    if (alreadyCheckedInToday) {
      if (rscPreDone) {
        const rStep = rscCheckIn.currentDay || 1;
        preCreditedStepPts = Math.min(50, Math.max(5, Number(baseSched[Math.max(0, (rStep - 1) % baseSched.length)]) || 5));
        verifiedSource = "Earn";
      } else if (flyPreDone) {
        const fStep = parseInt(flyAttrs?.partner_sapphire_currentStep, 10) || 1;
        preCreditedStepPts = Math.min(50, Math.max(5, Number(baseSched[Math.max(0, (fStep - 1) % baseSched.length)]) || 5));
        verifiedSource = "Flyout";
      } else if (legacyIosDone) {
        preCreditedStepPts = iosPre.stepPoints;
        verifiedSource = "SAIOS";
      } else if (legacyAndDone) {
        preCreditedStepPts = andPre.stepPoints;
        verifiedSource = "SAAndroid";
      }
      console.log("[DailyCheckIn] ✅ Bing App Streak hôm nay đã hoàn tất qua [" + verifiedSource + "] (+" + preCreditedStepPts + "đ) — bỏ qua POST thừa!");
    }

    let checkInGained = 0;
    let confirmedNow = alreadyCheckedInToday;
    let webCardConfirmed = rscPreDone || flyPreDone;

    if (!alreadyCheckedInToday) {
      // Stage 1: Gửi Bing App Streak chuẩn iOS (SAIOS type=103 + startapp + rwgobig)
      console.log("[DailyCheckIn] 🌍 Country: " + countryCode + " | Balance: " + beforeBalance + " | Stage 1: SAIOS type=103...");
      await enableBingAppUA(SAIOS_CHECKIN_UA);
      const subRes = await postRewardsActivity(
        activeToken,
        {
          risk_context: {},
          type: 103,
          channel: "SAIOS",
          attributes: {},
          id: crypto.randomUUID ? crypto.randomUUID() : generateDapiActivityId(),
          amount: 1,
          country: countryCode
        },
        countryCode,
        {
          "X-Rewards-AppId": "SAIOS/33.4.440603001",
          "X-Rewards-PartnerId": "startapp",
          "X-Rewards-Flights": "rwgobig"
        }
      );

      if (!subRes) {
        await disableBingAppUA();
        return {
          success: false,
          earnedPoints: 0,
          error: "Đã dừng"
        };
      }

      if (subRes.ok) {
        const subJson = await subRes.json().catch(() => null);
        const actPts = Number(subJson?.response?.activity?.p) || 0;
        const isDup = Boolean(subJson?.response?.isDuplicate);
        const directBal = Number(subJson?.response?.balance);
        const balDelta = Number.isFinite(directBal) && directBal > beforeBalance ? (directBal - beforeBalance) : 0;
        const gainedStep = Math.max(actPts, balDelta);
        console.log("[DailyCheckIn] 📡 Stage 1 SAIOS type=103: activity.p=" + actPts + " | isDuplicate=" + isDup + " | balDelta=" + balDelta);
        if (gainedStep > 0) {
          checkInGained += gainedStep;
          beforeBalance = Number.isFinite(directBal) && directBal > beforeBalance ? directBal : (beforeBalance + gainedStep);
          confirmedNow = true;
          verifiedSource = "SAIOS";
        } else if (isDup) {
          confirmedNow = true;
          verifiedSource = "SAIOS";
        }
      }

      // Kiểm tra nhanh /earn (cache-busted) xem thẻ Bing App Streak đã lên 1/1 chưa
      if (!searchState.abortSignal) {
        await delay(900);
        const midEarnHtml = await fetchFreshEarnHtml();
        if (midEarnHtml) {
          const midCheckIn = parseCheckInStreakFromRsc(extractRscStreamText(midEarnHtml));
          if (midCheckIn && !midCheckIn.isExpired && midCheckIn.isCurrentDayCompleted) {
            confirmedNow = true;
            webCardConfirmed = true;
            verifiedSource = "Earn";
            if (checkInGained === 0 && preCreditedStepPts === 0) {
              const mStep = midCheckIn.currentDay || 1;
              const mSched = Array.isArray(midCheckIn.dailyPoints) && midCheckIn.dailyPoints.length > 0 ? midCheckIn.dailyPoints : baseSched;
              preCreditedStepPts = Math.min(50, Math.max(5, Number(mSched[Math.max(0, (mStep - 1) % mSched.length)]) || 5));
            }
          }
        }
      }

      // Stage 2: Kênh SAAndroid type=103 với ID 56-hex in hoa + offerid Gamification_Sapphire_DailyCheckIn (chuẩn BingSapphire Android thực tế)
      if (!searchState.abortSignal && (!confirmedNow || (!webCardConfirmed && checkInGained === 0))) {
        console.log("[DailyCheckIn] 🔄 Stage 2: SAAndroid type=103 (56-hex ID + Gamification_Sapphire_DailyCheckIn + rwgobig)...");
        await enableBingAppUA(SAANDROID_APP_UA);
        const andOffer103Res = await postRewardsActivity(
          activeToken,
          {
            id: generateDapiActivityId(),
            amount: 1,
            type: 103,
            attributes: {
              offerid: "Gamification_Sapphire_DailyCheckIn"
            },
            risk_context: {},
            channel: "SAAndroid",
            country: countryCode
          },
          countryCode,
          {
            "X-Rewards-AppId": "SAAndroid/34.5.450113001",
            "X-Rewards-PartnerId": "startapp",
            "X-Rewards-Flights": "rwgobig"
          }
        );
        if (andOffer103Res && andOffer103Res.ok) {
          const aoJson = await andOffer103Res.json().catch(() => null);
          const actPts2 = Number(aoJson?.response?.activity?.p) || 0;
          const isDup2 = Boolean(
            aoJson?.response?.isDuplicate ||
            (aoJson?.code === 0 && aoJson?.response && "activity" in aoJson.response && aoJson.response.activity === null)
          );
          const bal2 = Number(aoJson?.response?.balance);
          const delta2 = Number.isFinite(bal2) && bal2 > beforeBalance ? (bal2 - beforeBalance) : 0;
          const gained2 = Math.max(actPts2, delta2);
          console.log("[DailyCheckIn] 📡 Stage 2 SAAndroid type=103 (offerid): activity.p=" + actPts2 + " | isDuplicate=" + isDup2 + " | balDelta=" + delta2);
          if (gained2 > 0) {
            checkInGained += gained2;
            beforeBalance = Number.isFinite(bal2) && bal2 > beforeBalance ? bal2 : (beforeBalance + gained2);
            confirmedNow = true;
            verifiedSource = "SAAndroid";
          } else if (isDup2) {
            confirmedNow = true;
            verifiedSource = "SAAndroid";
          }
        }
      }

      // Stage 3: Fallback SAAndroid type=103 (attributes rỗng) + type=101 Gamification_Sapphire_DailyCheckIn
      if (!searchState.abortSignal && !confirmedNow) {
        await enableBingAppUA(SAANDROID_APP_UA);
        const andEmpty103Res = await postRewardsActivity(
          activeToken,
          {
            risk_context: {},
            type: 103,
            channel: "SAAndroid",
            attributes: {},
            id: generateDapiActivityId(),
            amount: 1,
            country: countryCode
          },
          countryCode,
          {
            "X-Rewards-AppId": "SAAndroid/34.5.450113001",
            "X-Rewards-PartnerId": "startapp",
            "X-Rewards-Flights": "rwgobig",
            "X-Rewards-IsMobile": ""
          }
        );
        if (andEmpty103Res && andEmpty103Res.ok) {
          const aeJson = await andEmpty103Res.json().catch(() => null);
          const aePts = Number(aeJson?.response?.activity?.p) || 0;
          const aeDup = Boolean(aeJson?.response?.isDuplicate);
          const aeBal = Number(aeJson?.response?.balance);
          const aeDelta = Number.isFinite(aeBal) && aeBal > beforeBalance ? (aeBal - beforeBalance) : 0;
          const aeGained = Math.max(aePts, aeDelta);
          if (aeGained > 0) {
            checkInGained += aeGained;
            beforeBalance = Number.isFinite(aeBal) && aeBal > beforeBalance ? aeBal : (beforeBalance + aeGained);
            confirmedNow = true;
            verifiedSource = "SAAndroid";
          } else if (aeDup) {
            confirmedNow = true;
            verifiedSource = "SAAndroid";
          }
        }
      }

      if (
        !searchState.abortSignal &&
        (!confirmedNow || (!hasModernWebCheckIn && (iosPre?.exists || andPre?.exists) && !(legacyIosDone || legacyAndDone)))
      ) {
        await enableBingAppUA(SAANDROID_APP_UA);
        const fbRes = await postRewardsActivity(
          activeToken,
          {
            amount: 1,
            country: countryCode,
            id: generateDapiActivityId(),
            type: 101,
            channel: "SAAndroid",
            attributes: {
              offerid: "Gamification_Sapphire_DailyCheckIn"
            }
          },
          countryCode,
          {
            "X-Rewards-AppId": "SAAndroid/34.5.450113001",
            "X-Rewards-PartnerId": "BingHomepage"
          }
        );
        if (fbRes && fbRes.ok) {
          const fbJson = await fbRes.json().catch(() => null);
          const fbActPts = Number(fbJson?.response?.activity?.p) || 0;
          const fbBal = Number(fbJson?.response?.balance);
          const fbDelta = Number.isFinite(fbBal) && fbBal > beforeBalance ? (fbBal - beforeBalance) : 0;
          const fbGained = Math.max(fbActPts, fbDelta);
          if (fbGained > 0) {
            checkInGained += fbGained;
            beforeBalance = Number.isFinite(fbBal) && fbBal > beforeBalance ? fbBal : (beforeBalance + fbGained);
            confirmedNow = true;
            verifiedSource = "SAAndroid";
          }
        }
      }

      // Stage 4: Xác minh cuối cùng trên /earn (cache-busted) & số dư SAIOS
      if (!searchState.abortSignal && !webCardConfirmed) {
        await delay(1200);
        const [verifyEarnHtml, verifySaios] = await Promise.all([
          fetchFreshEarnHtml(),
          fetchAppDashboardChannel(activeToken, "SAIOS", countryCode, { fastUi: true })
        ]);
        if (verifySaios?.ok) {
          const vBal = Number(verifySaios.data?.response?.balance);
          if (Number.isFinite(vBal) && vBal > beforeBalance) {
            checkInGained += (vBal - beforeBalance);
            beforeBalance = vBal;
            confirmedNow = true;
          }
        }
        if (verifyEarnHtml) {
          const vRsc = extractRscStreamText(verifyEarnHtml);
          const vCheckIn = parseCheckInStreakFromRsc(vRsc);
          if (vCheckIn && !vCheckIn.isExpired && vCheckIn.isCurrentDayCompleted) {
            confirmedNow = true;
            webCardConfirmed = true;
            verifiedSource = "Earn";
            if (checkInGained === 0 && preCreditedStepPts === 0) {
              const vStep = vCheckIn.currentDay || 1;
              const vSched = Array.isArray(vCheckIn.dailyPoints) && vCheckIn.dailyPoints.length > 0 ? vCheckIn.dailyPoints : baseSched;
              preCreditedStepPts = Math.min(50, Math.max(5, Number(vSched[Math.max(0, (vStep - 1) % vSched.length)]) || 5));
            }
            console.log("[DailyCheckIn] 🎉 Đã xác nhận thẻ Bing App Streak trên web nhảy sang 1/1 (Ngày " + (vCheckIn.currentDay || 1) + "/7)!");
          }
        }
      }
    }

    // Nếu máy chủ trả isDuplicate=true (người dùng đã điểm danh trên điện thoại trước đó) mà thẻ Web vẫn trễ 0/1,
    // gán đúng điểm bậc ngày hiện tại (5..50đ), TUYỆT ĐỐI không gán 0đ hay 105đ!
    if (confirmedNow && checkInGained === 0 && preCreditedStepPts === 0) {
      preCreditedStepPts = expectedTodayStepPts;
    }

    // Quét thêm App Promotions (sapphire) trên SAAndroid để ăn thêm điểm ẩn trên App
    let appPromoPts = 0;
    if (!searchState.abortSignal) {
      searchState.lastStatusText = "💎 Đang quét thêm thẻ thưởng App (Sapphire)...";
      broadcastStatus();
      const sapRes = await runAppSapphirePromotions(activeToken, countryCode);
      appPromoPts = sapRes.earnedPoints || 0;
      beforeBalance += appPromoPts;
    }

    const effectiveCheckInPts = Math.min(50, checkInGained > 0 ? checkInGained : preCreditedStepPts);
    const totalEarnedNow = checkInGained + appPromoPts;
    const prevSavedCi = Number(searchState.dailyPointsLedger?.checkin?.checkInPoints) || 0;
    const safePrevCi = prevSavedCi > 0 && prevSavedCi <= 50 ? prevSavedCi : 0;
    const safePrevPromo = Math.min(50, Math.max(0, Number(searchState.dailyPointsLedger?.checkin?.appPromoPoints) || 0));
    const totalKnownToday = Math.max(
      safePrevCi + safePrevPromo,
      effectiveCheckInPts + Math.max(safePrevPromo, appPromoPts)
    );

    const isActuallyConfirmed = Boolean(confirmedNow || checkInGained > 0 || appPromoPts > 0);
    recordTaskPoints("checkin", {
      points: isActuallyConfirmed ? totalKnownToday : 0,
      checkInPoints: isActuallyConfirmed ? effectiveCheckInPts : 0,
      appPromoPoints: Math.max(Number(searchState.dailyPointsLedger?.checkin?.appPromoPoints) || 0, appPromoPts),
      verifiedAppDone: Boolean(confirmedNow || checkInGained > 0),
      source: verifiedSource,
      detail: appPromoPts > 0
        ? verifiedSource + " +" + effectiveCheckInPts + "đ · App +" + appPromoPts + "đ"
        : (alreadyCheckedInToday ? "Đã cộng trên App (" + verifiedSource + ")" : (confirmedNow || checkInGained > 0 ? "Điểm danh " + verifiedSource : "Chưa xác nhận được điểm Check-In"))
    });
    console.log("[DailyCheckIn] " + (isActuallyConfirmed ? "✅ Hoàn tất" : "⚠️ Chưa xác nhận lên điểm") + " Check-In (+" + checkInGained + "đ mới / " + effectiveCheckInPts + "đ ngày) & AppPromotions (+" + appPromoPts + "đ)!");
    chrome.action.setBadgeText({
      text: isActuallyConfirmed ? "✅" : "⚠️"
    }).catch(() => {});
    await disableBingAppUA();
    return {
      success: isActuallyConfirmed,
      earnedPoints: totalEarnedNow,
      knownTodayPoints: isActuallyConfirmed ? totalKnownToday : 0,
      checkInPoints: effectiveCheckInPts,
      appPromoPoints: appPromoPts,
      balance: beforeBalance,
      verifiedSource,
      alreadyDone: alreadyCheckedInToday && appPromoPts === 0,
      error: isActuallyConfirmed ? "" : "Máy chủ trả 0đ (hãy kiểm tra lại đăng nhập hoặc thử lại sau)"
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
  console.log("[ReadToEarn] 📖 Bắt đầu đọc báo qua API SAAndroid (kiểm tra quota thực tế)...");
  chrome.action.setBadgeText({
    text: "📰"
  }).catch(() => {});
  chrome.action.setBadgeBackgroundColor({
    color: "#FF9800"
  }).catch(() => {});
  searchState.lastStatusText = "📰 Đang kiểm tra tiến độ đọc báo...";
  broadcastStatus();
  try {
    const ipCountry = await getIPCountry();
    let countryCode = ipCountry;
    const dashRes = await fetchAppDashboardChannel(existingToken, "SAAndroid", countryCode);
    if (!dashRes.ok) {
      console.error("[ReadToEarn] ❌ Không lấy được SAAndroid dashboard:", dashRes.status || "stopped");
      await disableBingAppUA();
      return {
        success: false,
        earnedPoints: 0,
        articlesRead: 0,
        statusCode: dashRes.status,
        error: dashRes.status ? "HTTP " + dashRes.status : "Đã dừng"
      };
    }

    const profileCountry = String(dashRes.data?.response?.country || "").trim().toLowerCase();
    countryCode = ipCountry || (profileCountry && profileCountry !== "us" ? profileCountry : "");
    let currentBalance = Number(dashRes.data?.response?.balance) || 0;
    const promotions = Array.isArray(dashRes.data?.response?.promotions) ? dashRes.data.response.promotions : [];
    const readPromo = promotions.find(p => {
      const t = String(p?.attributes?.type || "").trim().toLowerCase();
      const oid = String(p?.attributes?.offerid || p?.name || "").trim().toLowerCase();
      return t === "msnreadearn" || oid === "enus_readarticle3_30points";
    });

    const offerId = String(readPromo?.attributes?.offerid || readPromo?.name || "ENUS_readarticle3_30points").trim();
    let currentProgress = parseInt(readPromo?.attributes?.pointprogress, 10);
    if (!Number.isFinite(currentProgress)) currentProgress = 0;
    let pointMax = parseInt(readPromo?.attributes?.pointmax, 10);
    if (!Number.isFinite(pointMax) || pointMax <= 0) pointMax = 30;

    if (readPromo && isAppPromoComplete(readPromo)) {
      console.log("[ReadToEarn] ✅ Đã đạt tối đa tiến độ đọc báo hôm nay (" + currentProgress + "/" + pointMax + "đ) — bỏ qua ngay!");
      recordTaskPoints("readtoearn", {
        points: currentProgress,
        maxPoints: pointMax,
        detail: currentProgress + "/" + pointMax + " điểm"
      });
      chrome.action.setBadgeText({
        text: "✅"
      }).catch(() => {});
      await disableBingAppUA();
      return {
        success: true,
        earnedPoints: 0,
        articlesRead: 0,
        reachedLimit: true,
        pointProgress: currentProgress,
        pointMax,
        balance: currentBalance
      };
    }

    const remainingPoints = Math.max(0, pointMax - currentProgress);
    const neededArticles = remainingPoints > 0 ? Math.ceil(remainingPoints / 3) : 10;
    const maxReports = Math.min(15, Math.max(neededArticles + 2, 1));
    const maxArtTotal = Math.max(1, Math.round(pointMax / 3));
    const curArtDone = Math.min(maxArtTotal, Math.floor(currentProgress / 3));
    console.log("[ReadToEarn] 📰 Balance: " + currentBalance + " | Tiến độ hiện tại: " + curArtDone + "/" + maxArtTotal + " bài (Cần đọc ~" + neededArticles + " bài)");
    setTaskStatus("readtoearn", "running", "⏳ " + curArtDone + "/" + maxArtTotal + " bài...");

    const saAndroidHeaders = {
      "X-Rewards-AppId": "SAAndroid/34.5.450113001",
      "X-Rewards-PartnerId": "BingHomepage"
    };

    let totalGained = 0;
    let articlesRead = 0;
    let reachedLimit = false;
    let stopError = "";
    let unchangedStreak = 0;

    for (let report = 1; report <= maxReports; report++) {
      if (searchState.abortSignal) {
        console.log("[ReadToEarn] ⏹️ Nhận lệnh dừng, ngắt đọc báo.");
        break;
      }
      try {
        await enableBingAppUA(SAANDROID_APP_UA);
        const subRes = await postRewardsActivity(
          existingToken,
          {
            id: generateRandomHex(64),
            amount: 1,
            type: 101,
            channel: "SAAndroid",
            attributes: {
              offerid: offerId
            },
            country: countryCode
          },
          countryCode,
          saAndroidHeaders
        );
        if (!subRes) {
          stopError = "Đã dừng";
          break;
        }
        if (!subRes.ok) {
          stopError = "HTTP " + subRes.status;
          break;
        }

        await delay(1400);
        const verifyDash = await fetchAppDashboardChannel(existingToken, "SAAndroid", countryCode);
        let gainedThisReport = 0;
        if (verifyDash.ok) {
          const newBal = Number(verifyDash.data?.response?.balance);
          const vPromos = Array.isArray(verifyDash.data?.response?.promotions) ? verifyDash.data.response.promotions : [];
          const vRead = vPromos.find(p => String(p?.attributes?.offerid || p?.name || "").toLowerCase() === offerId.toLowerCase());
          const newProg = parseInt(vRead?.attributes?.pointprogress, 10);

          if (Number.isFinite(newProg) && newProg > currentProgress) {
            gainedThisReport = newProg - currentProgress;
            currentProgress = newProg;
          } else if (Number.isFinite(newBal) && newBal > currentBalance) {
            gainedThisReport = newBal - currentBalance;
            currentProgress = Math.min(pointMax, currentProgress + gainedThisReport);
          }
          if (Number.isFinite(newBal)) {
            currentBalance = newBal;
          }

          if (isAppPromoComplete(vRead) || currentProgress >= pointMax) {
            totalGained += gainedThisReport;
            if (gainedThisReport > 0) articlesRead++;
            reachedLimit = true;
            console.log("[ReadToEarn] 🎉 Đã đạt tối đa " + currentProgress + "/" + pointMax + "đ!");
            break;
          }
        }

        if (gainedThisReport <= 0) {
          unchangedStreak++;
          if (unchangedStreak >= 2) {
            console.log("[ReadToEarn] 📰 Điểm không tăng sau 2 lần kiểm tra — đã đạt giới hạn ngày (" + currentProgress + "/" + pointMax + "đ).");
            reachedLimit = true;
            break;
          }
        } else {
          unchangedStreak = 0;
          totalGained += gainedThisReport;
          articlesRead++;
        }

        const liveArtDone = Math.min(maxArtTotal, Math.floor(currentProgress / 3));
        chrome.action.setBadgeText({
          text: liveArtDone + "/" + maxArtTotal
        }).catch(() => {});
        searchState.lastStatusText = "📰 Đọc báo: " + liveArtDone + "/" + maxArtTotal + " bài";
        setTaskStatus("readtoearn", "running", "⏳ " + liveArtDone + "/" + maxArtTotal + " bài");
        if (checkInBalance) {
          injectToast(checkInBalance, "📰 Đọc báo: " + liveArtDone + "/" + maxArtTotal + " bài", 0).catch(() => {});
        }

        if (currentProgress < pointMax && report < maxReports && !searchState.abortSignal) {
          const waitMs = 6500 + Math.floor(Math.random() * 6500);
          await delay(waitMs);
        }
      } catch (err) {
        console.warn("[ReadToEarn] ⚠️ Lỗi lần đọc " + report + ":", err.message);
        stopError = err.message;
        break;
      }
    }

    console.log("[ReadToEarn] ✅ Hoàn thành Read to Earn! +" + totalGained + " pts | Tiến độ: " + currentProgress + "/" + pointMax + "đ");
    recordTaskPoints("readtoearn", {
      points: currentProgress,
      maxPoints: pointMax,
      detail: currentProgress + "/" + pointMax + " điểm"
    });
    chrome.action.setBadgeText({
      text: ""
    }).catch(() => {});
    await disableBingAppUA();
    const ok = !searchState.abortSignal && !stopError && (reachedLimit || currentProgress >= pointMax || articlesRead >= neededArticles);
    return {
      success: ok,
      earnedPoints: totalGained,
      articlesRead,
      reachedLimit,
      pointProgress: currentProgress,
      pointMax,
      balance: currentBalance,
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
function parseQuestRsc(qRsc) {
  const statusMatch = (qRsc || "").match(/"children"\s*:\s*"(\d+)\/(\d+)\s+tasks"/i);
  const doneCount = statusMatch ? parseInt(statusMatch[1], 10) : 0;
  const totalCount = statusMatch ? parseInt(statusMatch[2], 10) : 0;
  const ogTitleMatch = (qRsc || "").match(/"og:title"\s*,\s*"content"\s*:\s*"([^"]+)"/);
  const title = ogTitleMatch ? ogTitleMatch[1].replace(/\s*[–-]\s*Microsoft Rewards$/i, "").trim() : "";
  const activities = [];
  const seen = new Set();
  const parsedObjs = extractAllJsonObjectsContaining(qRsc || "", "\"offerId\"");
  for (const parsed of parsedObjs) {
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
  return getRewardsActionId(
    [questHtml],
    "reportActivity",
    "707e6eb15bdfdd5fba193f0a77e934f7018faf87ce"
  );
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
      if (isExploreOnBingOffer(promo)) {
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
      if (Array.isArray(fr.exploreOnOutlookPromotions)) {
        fr.exploreOnOutlookPromotions.forEach(addFlyoutPromo);
      }
    }

    if (pass === 1) {
      for (const rscOffer of extraRscOffers) {
        if (!rscOffer?.offerId || seenOfferIds.has(rscOffer.offerId) || completedOfferIds.has(rscOffer.offerId)) {
          continue;
        }
        if (isExploreOnBingOffer(rscOffer)) {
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

function isExploreOnBingOffer(offer) {
  if (!offer) {
    return false;
  }
  if (typeof getExploreOnBingCategory === "function" && getExploreOnBingCategory(offer)) {
    return true;
  }
  const oid = String(offer.offerId || offer.name || offer.attributes?.offerid || "").toLowerCase();
  if (oid.includes("_exploreonbing")) {
    return true;
  }
  const sub = String(
    offer.promotionSubtype ||
    offer.attributes?.promotional_subtype ||
    offer.attributes?.subtype ||
    offer.activityType ||
    ""
  ).toLowerCase();
  return sub === "searchonbing";
}

async function fetchExploreOnBingSnapshot() {
  const [vmSettled, earnSettled, dashSettled] = await Promise.allSettled([
    fetchFlyoutViewModel(),
    fetch("https://rewards.bing.com/earn", {
      credentials: "include",
      cache: "no-store"
    }).then(async r => (r.ok ? { html: await r.text(), url: r.url } : { html: "", url: "" })),
    fetch("https://rewards.bing.com/dashboard", {
      credentials: "include",
      cache: "no-store"
    }).then(async r => (r.ok ? { html: await r.text(), url: r.url } : { html: "", url: "" }))
  ]);

  const vm = vmSettled.status === "fulfilled" ? vmSettled.value : null;
  const earnObj = earnSettled.status === "fulfilled" ? earnSettled.value : { html: "", url: "" };
  const dashObj = dashSettled.status === "fulfilled" ? dashSettled.value : { html: "", url: "" };
  const earnHtml = earnObj.html || "";
  const dashHtml = dashObj.html || "";
  if (earnHtml) {
    _lastEarnHtml = earnHtml;
    _lastEarnDplId = extractRewardsDplId(earnHtml);
  }
  const earnRsc = earnHtml ? extractRscStreamText(earnHtml) : "";
  const dashRsc = dashHtml ? extractRscStreamText(dashHtml) : "";
  const earnDplId = extractRewardsDplId(earnHtml) || extractRewardsDplId(dashHtml);

  const cgSet = new Set();
  const addCg = raw => {
    const str = String(raw || "").trim();
    if (!str) return;
    for (const part of str.split(",")) {
      const clean = part.trim();
      if (clean) cgSet.add(clean);
    }
  };

  const offerMap = new Map();
  const upsertOffer = (raw, forceExplore = false) => {
    if (!raw) return;
    addCg(raw.categoryGroup || raw.attributes?.category_group);
    const oid = String(raw.offerId || raw.name || raw.attributes?.offerid || "").trim();
    if (!oid) return;
    const hasCardFields = Boolean(
      raw.hash ||
      raw.title ||
      raw.destination ||
      raw.destinationUrl ||
      raw.isCompleted !== undefined ||
      raw.complete !== undefined ||
      raw.attributes
    );
    if (!forceExplore && !hasCardFields) return;
    if (!forceExplore && !isExploreOnBingOffer(raw)) return;

    const prev = offerMap.get(oid) || {};
    const isComp = Boolean(
      prev.isCompleted ||
      raw.isCompleted ||
      raw.complete ||
      String(raw.attributes?.complete || "").toLowerCase() === "true" ||
      raw.isRewardable === false
    );
    const isLock = Boolean(
      raw.isLocked ||
      raw.exclusiveLockedFeatureStatus === "locked"
    );
    offerMap.set(oid, {
      offerId: oid,
      title: raw.title || prev.title || raw.name || oid,
      hash: raw.hash || prev.hash || "",
      points: Number(raw.points || raw.pointProgressMax || raw.attributes?.max || prev.points) || 0,
      destination: raw.destination || raw.destinationUrl || raw.attributes?.destination || prev.destination || "",
      categoryGroup: String(raw.categoryGroup || raw.attributes?.category_group || prev.categoryGroup || "").trim(),
      isCompleted: isComp,
      isLocked: isLock
    });
  };

  const fr = vm?.flyoutResult;
  if (fr) {
    if (Array.isArray(fr.exploreOnBingPromotions)) {
      fr.exploreOnBingPromotions.forEach(p => upsertOffer(p, true));
    }
    if (Array.isArray(fr.morePromotions)) {
      fr.morePromotions.forEach(p => upsertOffer(p, false));
    }
  }

  const allRscOffers = extractAllJsonObjectsContaining(earnRsc + "\n" + dashRsc, "\"offerId\"");
  for (const o of allRscOffers) {
    upsertOffer(o, false);
  }

  const offers = Array.from(offerMap.values());
  const pendingOffers = offers.filter(o => !o.isCompleted && !o.isLocked);
  const completedCount = offers.filter(o => o.isCompleted).length;

  return {
    offers,
    pendingOffers,
    completedCount,
    totalCount: offers.length,
    combinedCg: Array.from(cgSet).join(","),
    earnHtml,
    dashHtml,
    earnRsc,
    dashRsc,
    earnUrl: earnObj.url || dashObj.url || "",
    earnDplId,
    vm
  };
}

async function doExploreOnBingTask(options = {}) {
  searchState.abortSignal = false;
  await disableMobileUA();
  chrome.action.setBadgeText({
    text: "🧭"
  }).catch(() => {});
  chrome.action.setBadgeBackgroundColor({
    color: "#0284c7"
  }).catch(() => {});
  searchState.lastStatusText = "🧭 Đang quét nhiệm vụ Explore on Bing...";
  broadcastStatus();

  let snap = await fetchExploreOnBingSnapshot();
  if (!snap.earnRsc && !snap.dashRsc && !snap.vm) {
    let warmupTab = null;
    try {
      warmupTab = await chrome.tabs.create({
        url: "https://rewards.bing.com/earn",
        active: false
      });
      await waitForTabLoad(warmupTab.id, 12000).catch(() => {});
      await delay(1800);
      snap = await fetchExploreOnBingSnapshot();
    } catch (err) {} finally {
      if (warmupTab?.id) {
        chrome.tabs.remove(warmupTab.id).catch(() => {});
      }
    }
  }

  const accStatus = detectRewardsAccountStatusFromHtml(
    snap.earnHtml || snap.dashHtml,
    snap.earnRsc || snap.dashRsc,
    snap.earnUrl
  );
  if (accStatus !== "OK" && (snap.earnHtml || snap.dashHtml)) {
    return {
      status: accStatus,
      completed: 0,
      earnedPoints: 0,
      summaryText: "❌ " + accStatus
    };
  }

  if (snap.pendingOffers.length === 0) {
    const label = snap.totalCount > 0
      ? "✅ Xong " + snap.completedCount + "/" + snap.totalCount + " thẻ"
      : "✅ Không có thẻ";
    const msg = snap.totalCount > 0
      ? "🧭 Tất cả " + snap.totalCount + " thẻ Explore on Bing đều đã hoàn thành!"
      : "🧭 Tài khoản hiện không có nhiệm vụ Explore on Bing nào chờ làm.";
    console.log("[ExploreOnBing] " + msg);
    chrome.action.setBadgeText({
      text: "✅"
    }).catch(() => {});
    return {
      status: "OK",
      completed: 0,
      totalCount: snap.totalCount,
      earnedPoints: 0,
      summaryText: label,
      message: msg
    };
  }

  console.log("[ExploreOnBing] 🧭 Tìm thấy " + snap.pendingOffers.length + "/" + snap.totalCount + " thẻ Explore on Bing chưa làm:", snap.pendingOffers.map(o => o.offerId + " (" + o.title + ")").join(", "));
  const reportActivityId = await getRewardsActionId(
    [snap.earnHtml, snap.dashHtml],
    "reportActivity",
    "707e6eb15bdfdd5fba193f0a77e934f7018faf87ce"
  );

  let completedThisRun = 0;
  let earnedPoints = 0;

  await withBingHelperTab(null, async bingHelperTabId => {
    for (let idx = 0; idx < snap.pendingOffers.length; idx++) {
      if (searchState.abortSignal) {
        break;
      }
      const offer = snap.pendingOffers[idx];
      const topicInfo = typeof findExploreOnBingQueries === "function"
        ? findExploreOnBingQueries(offer)
        : { category: "", topicTitle: offer.title, queries: [] };
      const queries = topicInfo.queries && topicInfo.queries.length > 0
        ? topicInfo.queries
        : [offer.title || "weather forecast near me"];

      setTaskStatus("explore", "running", "⏳ Thẻ " + (idx + 1) + "/" + snap.pendingOffers.length + "...");
      searchState.lastStatusText = "🧭 Explore (" + (idx + 1) + "/" + snap.pendingOffers.length + "): " + offer.title;
      broadcastStatus();

      // Bước 1: Kích hoạt thẻ Explore qua Next.js Server Action reportActivity (activityType = 11)
      if (offer.hash && reportActivityId) {
        await invokeRewardsServerActionViaCdp({
          bingTabId: bingHelperTabId,
          routeSegment: "earn",
          dplId: snap.earnDplId,
          actionId: reportActivityId,
          bodyArgs: [
            offer.hash,
            11,
            {
              offerid: offer.offerId,
              isPromotional: "$undefined",
              timezoneOffset: new Date().getTimezoneOffset().toString()
            }
          ]
        });
        await delay(1400);
      }

      // Bước 2: Tìm kiếm tối đa 3 từ khóa khớp chủ đề kèm tham số cg
      const maxTries = Math.min(3, queries.length);
      let offerDone = false;
      for (let attempt = 0; attempt < maxTries; attempt++) {
        if (searchState.abortSignal) {
          break;
        }
        const query = queries[attempt];
        const cvid = generateRandomHex(16).toUpperCase();
        const cgVal = offer.categoryGroup || snap.combinedCg || topicInfo.category || "";
        console.log("[ExploreOnBing] 🔍 [" + offer.offerId + "] Lượt " + (attempt + 1) + "/" + maxTries + ": \"" + query + "\"" + (cgVal ? " (cg=" + cgVal + ")" : ""));

        const rep = await reportBingSerpActivity({
          query,
          form: "QBLH",
          cvid,
          cg: cgVal
        }).catch(e => ({ ok: false, reason: e.message }));

        if (!rep.ok || attempt === maxTries - 1) {
          let fbTab = null;
          try {
            const sp = new URLSearchParams({ q: query, form: "QBLH", cvid });
            if (cgVal) sp.set("cg", cgVal);
            fbTab = await chrome.tabs.create({
              url: "https://www.bing.com/search?" + sp.toString(),
              active: false
            });
            await waitForTabLoad(fbTab.id, 10000).catch(() => {});
            await delay(2800);
          } catch (e) {} finally {
            if (fbTab?.id) {
              chrome.tabs.remove(fbTab.id).catch(() => {});
            }
          }
        }

        await delay(4200 + Math.floor(Math.random() * 1400));
        if (searchState.abortSignal) {
          break;
        }
        const verifySnap = await fetchExploreOnBingSnapshot();
        const updatedOffer = verifySnap.offers.find(o => o.offerId === offer.offerId);
        if (!updatedOffer || updatedOffer.isCompleted) {
          offerDone = true;
          completedThisRun++;
          earnedPoints += offer.points || 0;
          console.log("[ExploreOnBing] ✅ Đã hoàn thành thẻ [" + offer.offerId + "] (+" + (offer.points || 0) + "đ)!");
          break;
        }
      }
      if (!offerDone) {
        console.warn("[ExploreOnBing] ⚠️ Thẻ [" + offer.offerId + "] chưa xác nhận hoàn thành sau " + maxTries + " lượt search.");
      }
    }
  });

  if (searchState.abortSignal) {
    return {
      status: "ABORTED",
      completed: completedThisRun,
      earnedPoints,
      summaryText: "⏹ Đã dừng"
    };
  }

  const finalSnap = await fetchExploreOnBingSnapshot();
  recordTaskPoints("explore", {
    addPoints: earnedPoints,
    detail: finalSnap.totalCount > 0 ? finalSnap.completedCount + "/" + finalSnap.totalCount + " thẻ" : "Không có thẻ"
  });
  chrome.action.setBadgeText({
    text: "✅"
  }).catch(() => {});
  const summaryText = earnedPoints > 0
    ? "✅ +" + earnedPoints + "đ (" + finalSnap.completedCount + "/" + finalSnap.totalCount + ")"
    : "✅ " + finalSnap.completedCount + "/" + finalSnap.totalCount + " thẻ";
  const message = completedThisRun > 0
    ? "🧭 Hoàn thành " + completedThisRun + " thẻ Explore on Bing" + (earnedPoints > 0 ? " (+" + earnedPoints + " điểm)" : "") + "!"
    : "🧭 Đã chạy thử " + snap.pendingOffers.length + " thẻ Explore on Bing (" + finalSnap.completedCount + "/" + finalSnap.totalCount + " hoàn tất).";

  const toastTabId = await findToastTab();
  await injectToast(toastTabId, message, 4500).catch(() => {});

  return {
    status: "OK",
    completed: completedThisRun,
    totalCount: finalSnap.totalCount,
    completedCount: finalSnap.completedCount,
    earnedPoints,
    summaryText,
    message
  };
}

function parseStreakProtectionFromRsc(rscText) {
  if (!rscText) {
    return null;
  }
  const direct = extractJsonAfterKey(rscText, "streakProtection");
  const candidates = [];
  if (direct && typeof direct === "object" && !Array.isArray(direct)) {
    candidates.push(direct);
  }
  const foundObjs = extractAllJsonObjectsContaining(rscText, "\"isProtectionOn\"");
  for (const o of foundObjs) {
    candidates.push(o);
  }
  // Ưu tiên object có chứa remainingDays để không lấy nhầm object telemetry { streakCounter, isProtectionOn }
  const withRemaining = candidates.find(
    o => o && o.isProtectionOn !== undefined && (o.remainingDays !== undefined || o.remainingProtectionDays !== undefined || o.daysRemaining !== undefined)
  );
  const ordered = withRemaining ? [withRemaining, ...candidates] : candidates;
  for (const obj of ordered) {
    if (!obj || obj.isProtectionOn === undefined) {
      continue;
    }
    const isOn = obj.isProtectionOn === true || String(obj.isProtectionOn).toLowerCase() === "true";
    const rawRem = obj.remainingDays ?? obj.remainingProtectionDays ?? obj.daysRemaining;
    const remNum = rawRem !== undefined && rawRem !== null && rawRem !== "" ? parseInt(rawRem, 10) : null;
    return {
      exists: true,
      isProtectionOn: isOn,
      remainingDays: Number.isFinite(remNum) ? remNum : null
    };
  }
  return null;
}

function detectSearchMultiplierPerks(rscText, userInfoJson = null) {
  const perks = [];
  const seenIds = new Set();
  const rscOffers = extractAllJsonObjectsContaining(rscText || "", "\"offerId\"");
  const rscMap = new Map();
  for (const o of rscOffers) {
    if (o?.offerId) {
      rscMap.set(o.offerId, o);
    }
  }

  const rawCandidates = [...rscOffers];
  const dash = userInfoJson?.dashboard;
  if (dash) {
    if (dash.promotionalItem) rawCandidates.push(dash.promotionalItem);
    if (Array.isArray(dash.promotionalItems)) rawCandidates.push(...dash.promotionalItems);
    if (Array.isArray(dash.morePromotions)) rawCandidates.push(...dash.morePromotions);
  }

  for (const item of rawCandidates) {
    if (!item || typeof item !== "object") continue;
    const oid = String(item.offerId || item.name || item.attributes?.offerid || "").trim();
    if (!oid || seenIds.has(oid)) continue;

    let mult = Number(item.searchMultiplier || item.attributes?.search_multiplier) || 0;
    const textBlob = [
      item.title,
      item.description,
      item.subtitle,
      item.linkText,
      item.attributes?.title,
      item.attributes?.description
    ].filter(Boolean).join(" ");

    if (!(mult > 1)) {
      const mText = textBlob.match(/search\s*(\d+)\s*x\s*more/i) || textBlob.match(/(\d+)\s*x\s*(?:search|bing\s*search)\s*points/i);
      if (mText && Number(mText[1]) > 1) {
        mult = Number(mText[1]);
      }
    }
    if (!(mult > 1)) {
      const mId = oid.match(/optin[_-]?(\d+)x/i);
      if (mId && Number(mId[1]) > 1) {
        mult = Number(mId[1]);
      }
    }

    if (!(mult > 1)) {
      continue;
    }

    seenIds.add(oid);
    const rscRef = rscMap.get(oid) || {};
    const isCompleted = Boolean(
      item.isCompleted ||
      rscRef.isCompleted ||
      item.complete ||
      item.isActivated ||
      String(item.attributes?.complete || "").toLowerCase() === "true"
    );
    perks.push({
      offerId: oid,
      hash: item.hash || rscRef.hash || "",
      multiplier: mult,
      activityType: Number(item.activityType || rscRef.activityType) || 11,
      isCompleted,
      title: item.title || rscRef.title || (mult + "x Search Points")
    });
  }
  return perks;
}

async function doStreakProtectionAndPerkTask() {
  searchState.abortSignal = false;
  chrome.action.setBadgeText({
    text: "🛡️"
  }).catch(() => {});
  chrome.action.setBadgeBackgroundColor({
    color: "#10b981"
  }).catch(() => {});
  searchState.lastStatusText = "🛡️ Đang kiểm tra Bảo vệ Streak & Perk x2 Search...";
  broadcastStatus();

  const fetchState = async () => {
    const [earnSettled, dashSettled, uiSettled] = await Promise.allSettled([
      fetch("https://rewards.bing.com/earn", {
        credentials: "include",
        cache: "no-store"
      }).then(async r => (r.ok ? r.text() : "")),
      fetch("https://rewards.bing.com/dashboard", {
        credentials: "include",
        cache: "no-store"
      }).then(async r => (r.ok ? r.text() : "")),
      fetch("https://rewards.bing.com/api/getuserinfo?type=1", {
        credentials: "include",
        cache: "no-store"
      }).then(async r => (r.ok ? r.json() : null))
    ]);
    const earnHtml = earnSettled.status === "fulfilled" ? earnSettled.value : "";
    const dashHtml = dashSettled.status === "fulfilled" ? dashSettled.value : "";
    const userInfo = uiSettled.status === "fulfilled" ? uiSettled.value : null;
    if (earnHtml) {
      _lastEarnHtml = earnHtml;
      _lastEarnDplId = extractRewardsDplId(earnHtml);
    }
    const earnRsc = earnHtml ? extractRscStreamText(earnHtml) : "";
    const dashRsc = dashHtml ? extractRscStreamText(dashHtml) : "";
    return {
      earnHtml,
      dashHtml,
      earnRsc,
      dashRsc,
      earnDplId: extractRewardsDplId(earnHtml),
      dashDplId: extractRewardsDplId(dashHtml),
      userInfo
    };
  };

  let st = await fetchState();
  if (!st.earnRsc && !st.dashRsc) {
    let warmupTab = null;
    try {
      warmupTab = await chrome.tabs.create({
        url: "https://rewards.bing.com/earn",
        active: false
      });
      await waitForTabLoad(warmupTab.id, 12000).catch(() => {});
      await delay(1800);
      st = await fetchState();
    } catch (err) {} finally {
      if (warmupTab?.id) {
        chrome.tabs.remove(warmupTab.id).catch(() => {});
      }
    }
  }

  const combinedRsc = st.earnRsc + "\n" + st.dashRsc;
  let sp = parseStreakProtectionFromRsc(combinedRsc);
  let perks = detectSearchMultiplierPerks(combinedRsc, st.userInfo);

  let toggledProtection = false;
  let activatedPerks = [];

  const needToggleProtection = Boolean(
    sp && !sp.isProtectionOn && (sp.remainingDays === null || sp.remainingDays > 0)
  );
  const pendingPerks = perks.filter(p => !p.isCompleted && p.offerId && p.hash);

  if ((needToggleProtection || pendingPerks.length > 0) && !searchState.abortSignal) {
    await withBingHelperTab(null, async bingHelperTabId => {
      if (needToggleProtection && !searchState.abortSignal) {
        const streakActionId = await getRewardsActionId(
          [st.earnHtml, st.dashHtml],
          STREAK_PROTECTION_ACTION_NAMES,
          ""
        );
        if (streakActionId) {
          console.log("[StreakPerk] 🛡️ Streak Protection đang TẮT (còn " + (sp.remainingDays ?? "?") + " ngày) → Đang tự động BẬT...");
          const sent = await invokeRewardsServerActionViaCdp({
            bingTabId: bingHelperTabId,
            routeSegment: "earn",
            dplId: st.earnDplId || st.dashDplId,
            actionId: streakActionId,
            bodyArgs: [true]
          });
          if (sent) {
            await delay(1800);
            const verifyEarn = await fetch("https://rewards.bing.com/earn", {
              credentials: "include",
              cache: "no-store"
            }).then(async r => (r.ok ? r.text() : "")).catch(() => "");
            if (verifyEarn) {
              const verifySp = parseStreakProtectionFromRsc(extractRscStreamText(verifyEarn));
              if (verifySp) {
                sp = verifySp;
              }
            }
            toggledProtection = Boolean(sp?.isProtectionOn);
          }
        } else {
          console.warn("[StreakPerk] ⚠️ Không tìm thấy Server Action ID cho Streak Protection trong chunks.");
        }
      }

      if (pendingPerks.length > 0 && !searchState.abortSignal) {
        const reportActivityId = await getRewardsActionId(
          [st.dashHtml, st.earnHtml],
          "reportActivity",
          "707e6eb15bdfdd5fba193f0a77e934f7018faf87ce"
        );
        for (const perk of pendingPerks) {
          if (searchState.abortSignal) break;
          console.log("[StreakPerk] ⚡ Phát hiện Perk nhân điểm chưa bật: " + perk.title + " (" + perk.offerId + ") → Đang kích hoạt...");
          const sent = await invokeRewardsServerActionViaCdp({
            bingTabId: bingHelperTabId,
            routeSegment: "dashboard",
            dplId: st.dashDplId || st.earnDplId,
            actionId: reportActivityId,
            bodyArgs: [
              perk.hash,
              perk.activityType || 11,
              {
                offerid: perk.offerId,
                isPromotional: "true",
                timezoneOffset: new Date().getTimezoneOffset().toString()
              }
            ]
          });
          if (sent) {
            activatedPerks.push(perk.multiplier + "x");
            perk.isCompleted = true;
            await delay(1300);
          }
        }
      }
    });
  }

  chrome.action.setBadgeText({
    text: "✅"
  }).catch(() => {});

  const activePerk = perks.find(p => p.isCompleted);
  const perkSuffix = activePerk ? " · ⚡" + activePerk.multiplier + "x" : "";
  let summaryText = "✅ Đã kiểm tra" + perkSuffix;
  let stateBadge = "done";
  let msgParts = [];

  if (sp) {
    const daysStr = sp.remainingDays !== null ? sp.remainingDays + "d" : "?d";
    if (sp.isProtectionOn) {
      summaryText = (toggledProtection ? "✅ Đã BẬT BV (" : "✅ BV BẬT (") + daysStr + ")" + perkSuffix;
      msgParts.push(
        toggledProtection
          ? "🛡️ Đã tự động BẬT Bảo vệ Streak (còn " + daysStr + ")"
          : "🛡️ Bảo vệ Streak đang BẬT (còn " + daysStr + ")"
      );
    } else if (sp.remainingDays !== null && sp.remainingDays <= 0) {
      summaryText = "ℹ️ BV Tắt (0d)" + perkSuffix;
      msgParts.push("🛡️ Bảo vệ Streak đang TẮT (đã dùng hết 14/14 ngày bảo vệ năm nay)");
    } else {
      summaryText = "⚠️ BV đang TẮT (" + daysStr + ")" + perkSuffix;
      stateBadge = "warn";
      msgParts.push("⚠️ Bảo vệ Streak vẫn đang TẮT (còn " + daysStr + ")");
    }
  } else {
    msgParts.push("ℹ️ Đã kiểm tra Streak Protection & Perk");
  }

  if (activatedPerks.length > 0) {
    msgParts.push("⚡ Đã kích hoạt Perk " + activatedPerks.join(", ") + " Search!");
  } else if (activePerk) {
    msgParts.push("⚡ Perk " + activePerk.multiplier + "x Search đang hoạt động");
  }

  const fullMessage = msgParts.join(" | ");
  const toastTabId = await findToastTab();
  await injectToast(toastTabId, fullMessage, 4500).catch(() => {});

  return {
    status: "OK",
    stateBadge,
    streakProtection: sp,
    toggledProtection,
    activatedPerks,
    perks,
    summaryText,
    message: fullMessage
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
  recordTaskPoints("dailyset", {
    addPoints: earnedPointsTotal,
    detail: numVal > 0 ? "Xong " + numVal + " nhiệm vụ" : "Đã hoàn thành hết"
  });
  return {
    status: "OK",
    clicked: numVal,
    earnedPoints: earnedPointsTotal,
    message: summaryMsg
  };
}
let _lastEarnHtml = "";
let _lastEarnDplId = "";

function parsePartnerStreakFromRsc(rscText, partnerName = "visualsearch") {
  if (!rscText || !partnerName) {
    return null;
  }
  const needle = "\"partner\":\"" + partnerName + "\"";
  const objs = extractAllJsonObjectsContaining(rscText, needle);
  if (!objs || objs.length === 0) {
    return null;
  }
  const fullObj = objs.find(
    o =>
      o &&
      o.partner === partnerName &&
      (o.isCurrentDayCompleted !== undefined ||
        o.activitiesCompleted !== undefined ||
        Array.isArray(o.dailyPoints) ||
        o.isEnabled !== undefined ||
        o.totalDays !== undefined)
  ) || null;
  const instObj = objs.find(
    o => o && o.partner === partnerName && o.complete !== undefined
  ) || null;

  if (!fullObj && !instObj) {
    return null;
  }

  const actCompleted = fullObj && fullObj.activitiesCompleted !== undefined
    ? (Number(fullObj.activitiesCompleted) || 0)
    : (Number(instObj?.complete) || 0);
  const actTotal = fullObj && fullObj.activitiesTotal !== undefined
    ? (Number(fullObj.activitiesTotal) || 1)
    : (Number(instObj?.total) || 1);
  const instDone = instObj
    ? (Number(instObj.complete) >= (Number(instObj.total) || 1) && Number(instObj.complete) > 0)
    : false;
  const isDone = Boolean(
    fullObj?.isCurrentDayCompleted === true ||
    (actCompleted >= actTotal && actCompleted > 0) ||
    instDone
  );

  const rawCompletedDays = Number(fullObj?.completedDays) || (isDone ? 1 : 0);
  const hasZeroIdxCurrentDay =
    fullObj &&
    fullObj.currentDay !== undefined &&
    fullObj.currentDay !== null &&
    fullObj.currentDay !== "$undefined" &&
    Number.isFinite(Number(fullObj.currentDay));
  // Lưu ý: fullObj.currentDay trong RSC stream của Microsoft là chỉ số 0-indexed (0..6 -> Ngày 1..7)
  const activeDayNumber = hasZeroIdxCurrentDay
    ? Math.max(1, Number(fullObj.currentDay) + 1)
    : Math.max(1, isDone ? rawCompletedDays : rawCompletedDays + 1);

  return {
    partner: partnerName,
    isEnabled: fullObj ? Boolean(fullObj.isEnabled) : isDone,
    isCurrentDayCompleted: isDone,
    activitiesCompleted: isDone && actCompleted === 0 ? 1 : actCompleted,
    activitiesTotal: actTotal,
    completedDays: rawCompletedDays,
    currentDay: activeDayNumber,
    totalDays: Number(fullObj?.totalDays) || 7,
    dailyPoints: Array.isArray(fullObj?.dailyPoints) ? fullObj.dailyPoints : null,
    destinationUrl: fullObj?.destinationUrl || "",
    activationOfferId: fullObj?.activationOfferId && fullObj.activationOfferId !== "$undefined" ? fullObj.activationOfferId : "",
    activationHash: fullObj?.activationHash && fullObj.activationHash !== "$undefined" ? fullObj.activationHash : "",
    activationActivityType: Number(fullObj?.activationActivityType) || 0
  };
}

function parseVisualSearchStreakFromRsc(rscText) {
  return parsePartnerStreakFromRsc(rscText, "visualsearch");
}

function parseCheckInStreakFromRsc(rscText) {
  if (!rscText) return null;
  const aliases = ["bingapp", "sapphire", "app", "bingappstreak", "sapphirestreak", "dailycheckin", "checkin"];
  for (const alias of aliases) {
    const parsed = parsePartnerStreakFromRsc(rscText, alias);
    if (parsed) {
      let isExpired = false;
      const carrierObjs = extractAllJsonObjectsContaining(rscText, "\"expiresAt\"");
      for (const c of carrierObjs) {
        if (c?.streak?.partner === alias && typeof c.expiresAt === "string") {
          const expMs = Date.parse(c.expiresAt.replace(/^\$D/, ""));
          if (Number.isFinite(expMs) && expMs <= Date.now()) {
            isExpired = true;
          }
        }
      }
      return {
        ...parsed,
        isExpired,
        isCurrentDayCompleted: isExpired ? false : parsed.isCurrentDayCompleted
      };
    }
  }
  return null;
}

function syncAccountAndCycleContext(vm, rscText = "") {
  const detectedRuid = String(vm?.userInfo?.profile?.ruid || "").trim();
  let detectedEmail = String(vm?.userInfo?.profile?.email || "").trim();
  if (!detectedEmail && rscText) {
    const emailMatch = rscText.match(/"className"\s*:\s*"pii truncate"\s*,\s*"children"\s*:\s*"([^"@\s<>]+@[^"@\s<>]+)"/i);
    if (emailMatch && emailMatch[1]) {
      detectedEmail = emailMatch[1].trim();
    }
  }

  let detectedAccId = String(vm?.userId || "").trim();
  if (!detectedAccId && detectedRuid) {
    detectedAccId = detectedRuid;
  }
  if (!detectedAccId && detectedEmail) {
    detectedAccId = "em_" + detectedEmail.toLowerCase();
  }
  if (!detectedAccId && rscText) {
    const ph = extractJsonAfterKey(rscText, "pointsHistory");
    if (ph?.lifetime && (ph.lifetime.earn !== undefined || ph.lifetime.spend !== undefined)) {
      detectedAccId = "lt_" + (ph.lifetime.earn || 0) + "_" + (ph.lifetime.spend || 0);
    }
  }

  let detectedCycleKey = "";
  if (rscText) {
    detectedCycleKey = extractDailyCycleExpiresAt(rscText);
  }
  if (!detectedCycleKey && vm?.flyoutResult) {
    detectedCycleKey = getFlyoutTodayKey(vm);
  }

  let didReset = false;
  const ruidChanged = Boolean(
    detectedRuid &&
    searchState.activeAccountRuid &&
    detectedRuid.toLowerCase() !== searchState.activeAccountRuid.toLowerCase()
  );
  const accIdChanged = Boolean(
    detectedAccId &&
    searchState.activeAccountId &&
    searchState.activeAccountId !== detectedAccId
  );
  if (accIdChanged || ruidChanged) {
    console.log("[BingAutoSearch] 🔄 Phát hiện đổi tài khoản Microsoft (" + (searchState.activeAccountEmail || searchState.activeAccountId) + " → " + (detectedEmail || detectedAccId) + ") — làm mới toàn bộ trạng thái!");
    _lastKnownToken = null;
    _lastKnownEmail = null;
    _cachedAccountAge = null;
    searchState.activeAccountRuid = "";
    searchState.activeAccountEmail = "";
    didReset = true;
  }
  if (detectedCycleKey && searchState.activeDayCycleKey && searchState.activeDayCycleKey !== detectedCycleKey) {
    console.log("[BingAutoSearch] 🌅 Phát hiện chu kỳ ngày Rewards mới (" + searchState.activeDayCycleKey + " → " + detectedCycleKey + ") — làm mới trạng thái ngày!");
    didReset = true;
  }

  if (detectedAccId) {
    searchState.activeAccountId = detectedAccId;
  }
  if (detectedRuid) {
    searchState.activeAccountRuid = detectedRuid;
  }
  if (detectedEmail) {
    searchState.activeAccountEmail = detectedEmail;
    _lastKnownEmail = detectedEmail;
  }
  if (detectedCycleKey) {
    searchState.activeDayCycleKey = detectedCycleKey;
  }

  const nextCycleToken = getActiveCycleStorageToken();
  if (didReset) {
    searchState.taskStatuses = createDefaultTaskStatuses();
    searchState.dailyPointsLedger = createDefaultPointsLedger();
    searchState.taskStatusesDate = nextCycleToken;
    chrome.storage.local.set({
      activeAccountId: searchState.activeAccountId,
      activeAccountRuid: searchState.activeAccountRuid,
      activeAccountEmail: searchState.activeAccountEmail,
      activeDayCycleKey: searchState.activeDayCycleKey,
      taskStatuses: searchState.taskStatuses,
      dailyPointsLedger: searchState.dailyPointsLedger,
      taskStatusesDate: searchState.taskStatusesDate
    }).catch(() => {});
  } else if (detectedAccId || detectedRuid || detectedEmail || detectedCycleKey) {
    searchState.taskStatusesDate = nextCycleToken;
    chrome.storage.local.set({
      activeAccountId: searchState.activeAccountId,
      activeAccountRuid: searchState.activeAccountRuid,
      activeAccountEmail: searchState.activeAccountEmail,
      activeDayCycleKey: searchState.activeDayCycleKey,
      taskStatusesDate: searchState.taskStatusesDate
    }).catch(() => {});
  }
  return didReset;
}

function persistBalanceTelemetryMap() {
  const keys = Object.keys(_balanceTelemetryByAccount);
  if (keys.length > 30) {
    keys
      .sort((a, b) => (_balanceTelemetryByAccount[a]?.updatedAt || 0) - (_balanceTelemetryByAccount[b]?.updatedAt || 0))
      .slice(0, keys.length - 30)
      .forEach(k => {
        delete _balanceTelemetryByAccount[k];
      });
  }
  chrome.storage.local.set({ balanceTelemetryByAccount: _balanceTelemetryByAccount }).catch(() => {});
}

async function readLiveBalanceSnapshot() {
  const bust = Date.now();
  const noCacheHeaders = {
    "Cache-Control": "no-cache",
    Pragma: "no-cache"
  };
  const [vmSettled, earnSettled, uiSettled] = await Promise.allSettled([
    fetchFlyoutViewModel(),
    fetch("https://rewards.bing.com/earn?_=" + bust, {
      credentials: "include",
      cache: "no-store",
      headers: noCacheHeaders,
      signal: AbortSignal.timeout(7000)
    }).then(async r => (r.ok ? r.text() : "")),
    fetch("https://rewards.bing.com/api/getuserinfo?type=1&_=" + bust, {
      credentials: "include",
      cache: "no-store",
      headers: noCacheHeaders,
      signal: AbortSignal.timeout(7000)
    }).then(async r => (r.ok ? r.json() : null))
  ]);

  const vm = vmSettled.status === "fulfilled" ? vmSettled.value : null;
  const earnHtml = earnSettled.status === "fulfilled" ? earnSettled.value : "";
  const userInfo = uiSettled.status === "fulfilled" ? uiSettled.value : null;
  const earnRsc = earnHtml ? extractRscStreamText(earnHtml) : "";

  syncAccountAndCycleContext(vm, earnRsc);
  const resolved = resolveConsistentSearchCounters(earnRsc, vm);
  const domainDesync = Boolean(resolved.domainDesync);

  let balance = null;
  let todayPoints = resolved.hasCounters ? (Number(resolved.todayPoints) || 0) : 0;

  if (!domainDesync && userInfo?.dashboard?.userStatus) {
    const uBal = Number(userInfo.dashboard.userStatus.availablePoints);
    if (Number.isFinite(uBal)) balance = uBal;
    const uDaily = Number(userInfo.dashboard.userStatus.counters?.dailyPoint?.[0]?.pointProgress) || 0;
    if (uDaily > todayPoints) todayPoints = uDaily;
  }
  if (!domainDesync && earnRsc) {
    const bMatch = earnRsc.match(/"balance"\s*:\s*(\d+)/);
    if (bMatch) {
      const rBal = parseInt(bMatch[1], 10);
      if (Number.isFinite(rBal) && (balance === null || rBal > balance)) balance = rBal;
    }
  }
  if (!domainDesync && vm?.flyoutResult?.userStatus?.availablePoints !== undefined) {
    const fBal = Number(vm.flyoutResult.userStatus.availablePoints);
    if (Number.isFinite(fBal) && (balance === null || fBal > balance)) balance = fBal;
  }
  if (!domainDesync) {
    const fToday = Number(vm?.flyoutResult?.levelInfoPromotion?.attributes?.todays_points) || 0;
    if (fToday > todayPoints) todayPoints = fToday;
  } else if (vm?.flyoutResult?.userStatus?.availablePoints !== undefined && balance === null) {
    const fBal = Number(vm.flyoutResult.userStatus.availablePoints);
    if (Number.isFinite(fBal)) balance = fBal;
  }

  const silentTok = await getAccountScopedAppToken(searchState.activeAccountId, {
    allowBackgroundTab: false,
    forceRefresh: false
  }).catch(() => null);
  if (silentTok) {
    const bothApp = await fetchBothAppDashboards(silentTok, "", {
      fastUi: true,
      accountKey: searchState.activeAccountId
    }).catch(() => null);
    for (const dash of [bothApp?.saIos, bothApp?.saAndroid]) {
      const dBal = Number(dash?.data?.response?.balance);
      if (dash?.ok && Number.isFinite(dBal) && (balance === null || dBal > balance)) {
        balance = dBal;
      }
    }
  }

  return {
    balance,
    todayPoints,
    accountId: String(searchState.activeAccountId || "").trim() || "default",
    cycleToken: getActiveCycleStorageToken()
  };
}

async function captureBalanceBeforeRun({ overwriteSession = true, sessionLabel = "Phiên cày", startedAt = Date.now() } = {}) {
  const snap = await readLiveBalanceSnapshot();
  if (snap.balance === null || !Number.isFinite(snap.balance)) {
    return null;
  }
  const accKey = snap.accountId;
  const prev = _balanceTelemetryByAccount[accKey];
  const sameCycle = Boolean(prev && prev.cycleToken === snap.cycleToken);
  const inferredDayStart = Math.max(0, snap.balance - (Number(snap.todayPoints) || 0));
  const dayStartBalance = sameCycle && Number.isFinite(prev.dayStartBalance)
    ? Math.min(prev.dayStartBalance, inferredDayStart)
    : inferredDayStart;

  const shouldSetBefore = overwriteSession || !sameCycle || !Number.isFinite(prev?.sessionBeforeBalance);
  const rec = {
    cycleToken: snap.cycleToken,
    dayStartBalance,
    sessionBeforeBalance: shouldSetBefore ? snap.balance : prev.sessionBeforeBalance,
    sessionBeforeTodayPts: shouldSetBefore ? snap.todayPoints : (prev.sessionBeforeTodayPts ?? snap.todayPoints),
    sessionAfterBalance: snap.balance,
    sessionAfterTodayPts: snap.todayPoints,
    lastTaskBeforeBalance: snap.balance,
    sessionStartedAt: shouldSetBefore ? startedAt : (prev.sessionStartedAt || startedAt),
    sessionCompletedAt: null,
    sessionLabel: shouldSetBefore ? sessionLabel : (prev.sessionLabel || sessionLabel),
    updatedAt: Date.now()
  };
  _balanceTelemetryByAccount[accKey] = rec;
  persistBalanceTelemetryMap();
  console.log("[BalanceTelemetry] 📌 Trước khi cày [" + accKey + "]: " + rec.sessionBeforeBalance + " pts (Đầu ngày: " + rec.dayStartBalance + " pts)");
  return {
    beforeBalance: rec.sessionBeforeBalance,
    dayStartBalance: rec.dayStartBalance
  };
}

function recordBalanceAfterDirect(availableBalance, todayPoints = 0, completedAt = Date.now()) {
  if (availableBalance === null || availableBalance === undefined || !Number.isFinite(Number(availableBalance))) {
    return null;
  }
  const bal = Number(availableBalance);
  const tPts = Math.max(0, Number(todayPoints) || 0);
  const accKey = String(searchState.activeAccountId || "").trim() || "default";
  const cycleToken = getActiveCycleStorageToken();
  const prev = _balanceTelemetryByAccount[accKey];
  const sameCycle = Boolean(prev && prev.cycleToken === cycleToken);
  const inferredDayStart = Math.max(0, bal - tPts);
  const dayStartBalance = sameCycle && Number.isFinite(prev.dayStartBalance)
    ? Math.min(prev.dayStartBalance, inferredDayStart)
    : inferredDayStart;
  const beforeBalance = sameCycle && Number.isFinite(prev?.sessionBeforeBalance)
    ? prev.sessionBeforeBalance
    : inferredDayStart;

  const rec = {
    cycleToken,
    dayStartBalance,
    sessionBeforeBalance: beforeBalance,
    sessionBeforeTodayPts: sameCycle ? (prev.sessionBeforeTodayPts ?? 0) : 0,
    sessionAfterBalance: bal,
    sessionAfterTodayPts: tPts,
    lastTaskBeforeBalance: sameCycle ? (prev.lastTaskBeforeBalance ?? beforeBalance) : beforeBalance,
    sessionStartedAt: sameCycle ? (prev.sessionStartedAt || searchState.startTime || completedAt) : (searchState.startTime || completedAt),
    sessionCompletedAt: completedAt,
    sessionLabel: sameCycle ? (prev.sessionLabel || "Phiên cày") : "Chu kỳ hôm nay",
    hasExplicitSession: Boolean(sameCycle && Number.isFinite(prev?.sessionBeforeBalance)),
    updatedAt: Date.now()
  };
  _balanceTelemetryByAccount[accKey] = rec;
  persistBalanceTelemetryMap();
  return {
    beforeBalance: rec.sessionBeforeBalance,
    afterBalance: rec.sessionAfterBalance,
    sessionDelta: rec.sessionAfterBalance - rec.sessionBeforeBalance,
    dayStartBalance: rec.dayStartBalance,
    dayNetDelta: rec.sessionAfterBalance - rec.dayStartBalance,
    hasExplicitSession: rec.hasExplicitSession,
    sessionLabel: rec.sessionLabel,
    sessionStartedAt: rec.sessionStartedAt,
    sessionCompletedAt: rec.sessionCompletedAt
  };
}

async function captureBalanceAfterRun(completedAt = Date.now()) {
  const snap = await readLiveBalanceSnapshot();
  if (snap.balance === null || !Number.isFinite(snap.balance)) {
    const accKey = String(searchState.activeAccountId || "").trim() || "default";
    const prev = _balanceTelemetryByAccount[accKey];
    if (prev && prev.cycleToken === getActiveCycleStorageToken()) {
      return {
        beforeBalance: prev.sessionBeforeBalance ?? null,
        afterBalance: prev.sessionAfterBalance ?? null
      };
    }
    return null;
  }
  const out = recordBalanceAfterDirect(snap.balance, snap.todayPoints, completedAt);
  if (out) {
    console.log(
      "[BalanceTelemetry] 🏁 Sau khi cày: " +
        out.beforeBalance +
        " → " +
        out.afterBalance +
        " pts (" +
        (out.sessionDelta >= 0 ? "+" : "") +
        out.sessionDelta +
        " pts phiên này)"
    );
  }
  return out;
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
    activationActivityType: 714,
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
    const earnRes = await fetch("https://rewards.bing.com/earn?_=" + Date.now(), {
      credentials: "include",
      cache: "no-store",
      headers: {
        "Cache-Control": "no-cache",
        Pragma: "no-cache"
      }
    });
    if (earnRes.ok) {
      const earnHtml = await earnRes.text();
      _lastEarnHtml = earnHtml;
      _lastEarnDplId = extractRewardsDplId(earnHtml);
      const rsc = extractRscStreamText(earnHtml);
      const balMatch = rsc.match(/"balance"\s*:\s*(\d+)/);
      if (balMatch) {
        status.availablePoints = parseInt(balMatch[1], 10);
      }
      const pcObj = extractJsonAfterKey(rsc, "pointsCounters");
      if (pcObj && pcObj.totalPoints !== undefined) {
        status.todayPoints = parseInt(pcObj.totalPoints, 10) || 0;
      }
      const parsedVs = parseVisualSearchStreakFromRsc(rsc);
      if (parsedVs) {
        // Khi /earn RSC có dữ liệu trực tiếp, ưu tiên tuyệt đối /earn RSC để không bị nhiễm cookie lệch từ www.bing.com flyout
        status.streakExists = true;
        status.isEnabled = Boolean(parsedVs.isEnabled || parsedVs.isCurrentDayCompleted);
        status.isCurrentDayCompleted = Boolean(parsedVs.isCurrentDayCompleted);
        status.activitiesCompleted = parsedVs.activitiesCompleted;
        status.activitiesTotal = parsedVs.activitiesTotal || status.activitiesTotal || 1;
        status.completedDays = parsedVs.completedDays;
        status.currentDay = parsedVs.currentDay || 1;
        if (Array.isArray(parsedVs.dailyPoints)) {
          status.dailyPoints = parsedVs.dailyPoints;
        }
        if (parsedVs.destinationUrl) {
          status.destinationUrl = parsedVs.destinationUrl;
        }
        if (parsedVs.activationOfferId) {
          status.activationOfferId = parsedVs.activationOfferId;
        }
        if (parsedVs.activationHash) {
          status.activationHash = parsedVs.activationHash;
        }
        if (parsedVs.activationActivityType > 0) {
          status.activationActivityType = parsedVs.activationActivityType;
        }
        status.source = status.source ? status.source + "+earn_rsc" : "earn_rsc";
      }
      if (!status.activationHash) {
        const allOffers = extractAllJsonObjectsContaining(rsc, "\"offerId\"");
        const actOffer = allOffers.find(o => {
          const oid = String(o?.offerId || "").toLowerCase();
          return (
            oid === String(status.activationOfferId || "").toLowerCase() ||
            oid === "visualsearch_streak_activation_v2" ||
            oid === "ww_visualsearch_summerjuly26_activation_banner"
          );
        });
        if (actOffer) {
          status.activationOfferId = actOffer.offerId;
          status.activationHash = actOffer.hash || status.activationHash;
          if (Number(actOffer.activityType) > 0) {
            status.activationActivityType = Number(actOffer.activityType);
          } else if (String(actOffer.offerId).toLowerCase() === "ww_visualsearch_summerjuly26_activation_banner") {
            status.activationActivityType = 11;
          }
        }
      }
      if (String(status.activationOfferId).toLowerCase() === "ww_visualsearch_summerjuly26_activation_banner") {
        status.activationActivityType = 11;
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
  if (!vsStatus.activationOfferId || !vsStatus.activationHash) {
    console.warn("[VisualSearch] ⚠️ Thiếu thông tin kích hoạt streak:", {
      offer: vsStatus?.activationOfferId,
      hasHash: Boolean(vsStatus?.activationHash)
    });
    return {
      activated: false,
      reason: "missing_activation_params"
    };
  }

  const results = [];
  const actType = Number(vsStatus.activationActivityType) ||
    (String(vsStatus.activationOfferId).toLowerCase() === "ww_visualsearch_summerjuly26_activation_banner" ? 11 : 714);

  try {
    const actionId = await getRewardsReportActivityActionId(_lastEarnHtml);
    if (actionId) {
      const sent = await withBingHelperTab(null, bingTabId =>
        invokeRewardsServerActionViaCdp({
          bingTabId,
          routeSegment: "earn",
          dplId: _lastEarnDplId,
          actionId,
          bodyArgs: [
            vsStatus.activationHash,
            actType,
            {
              offerid: vsStatus.activationOfferId,
              isPromotional: "$undefined",
              timezoneOffset: new Date().getTimezoneOffset().toString()
            }
          ]
        })
      );
      results.push({
        method: "server_action",
        activityType: actType,
        sent
      });
      if (sent) {
        await delay(1200);
        const verifyStatus = await fetchVisualSearchStreakStatus();
        if (verifyStatus.isEnabled) {
          console.log("[VisualSearch] ✅ Đã kích hoạt Visual Search Streak qua Server Action (" + actType + ")!");
          return {
            activated: true,
            method: "server_action_" + actType,
            results
          };
        }
      }
    }
  } catch (saErr) {
    results.push({
      method: "server_action",
      error: saErr.message
    });
  }

  if (vsStatus.userId) {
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
          resultCode: repJson?.ResultCode
        });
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
  }

  return {
    activated: true,
    results
  };
}

async function getVisualSearchSeedUrls(customImageUrl = "") {
  const seeds = [];
  const seen = new Set();
  const pushSeed = url => {
    const u = String(url || "").trim();
    if (u && /^https?:\/\//i.test(u) && !seen.has(u)) {
      seen.add(u);
      seeds.push(u);
    }
  };
  if (customImageUrl) {
    pushSeed(customImageUrl);
  }
  try {
    const res = await fetch("https://www.bing.com/HPImageArchive.aspx?format=js&idx=0&n=8", {
      cache: "no-store",
      signal: AbortSignal.timeout(8000)
    });
    if (res.ok) {
      const json = await res.json().catch(() => null);
      const imgs = Array.isArray(json?.images) ? [...json.images] : [];
      for (let i = imgs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = imgs[i];
        imgs[i] = imgs[j];
        imgs[j] = tmp;
      }
      for (const img of imgs) {
        if (img?.url) {
          pushSeed(new URL(img.url, "https://www.bing.com").toString());
        }
      }
    }
  } catch (err) {}
  pushSeed("https://th.bing.com/th?id=OMR.VisualSearch.VNext.BackgroundImage.png&pid=Rewards");
  return seeds;
}

async function acquireVisualSearchViaKblob(seedUrl) {
  const kblobUrl =
    "https://www.bing.com/images/kblob?iss=sbi&form=SBIHMP&sbisrc=UrlPaste&vsimg=" +
    encodeURIComponent(seedUrl) +
    "&imgurl=" +
    encodeURIComponent(seedUrl);

  return withBingRequestHeaders("https://www.bing.com/images", async () => {
    const fd = new FormData();
    fd.append("cbir", "sbi");
    fd.append("imageBin", "");
    fd.append("imgurl", "");

    const res = await fetch(kblobUrl, {
      method: "POST",
      credentials: "include",
      body: fd,
      signal: AbortSignal.timeout(15000)
    });
    if (!res.ok) {
      return {
        ok: false,
        status: res.status
      };
    }
    let redirectUrl = "";
    const text = await res.text();
    try {
      const parsedJson = JSON.parse(text);
      redirectUrl = parsedJson?.redirectUrl || parsedJson?.url || "";
    } catch (e) {
      if (res.url && res.url.includes("/images/search")) {
        redirectUrl = res.url;
      }
    }
    if (!redirectUrl) {
      return {
        ok: false,
        status: res.status,
        reason: "no_redirect_url"
      };
    }
    const fullSerpUrl = new URL(redirectUrl, "https://www.bing.com").toString();
    const parsedUrl = new URL(fullSerpUrl);
    const bcid = (parsedUrl.searchParams.get("bcid") || "").trim();
    const query = (parsedUrl.searchParams.get("q") || ("imgurl:" + seedUrl)).trim();
    const cvid = (parsedUrl.searchParams.get("cvid") || "").trim();
    const form = (parsedUrl.searchParams.get("form") || parsedUrl.searchParams.get("FORM") || "SBIHMP").trim();
    return {
      ok: Boolean(bcid),
      bcid,
      query,
      cvid,
      form,
      serpUrl: fullSerpUrl
    };
  });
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
  searchState.lastStatusText = "📷 Đang kiểm tra Visual Search trên Earn...";
  broadcastStatus();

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
    await delay(1000);
  }

  const passes = [];
  const acquiredSerpUrls = [];
  let apiCompleted = false;
  let latestStatus = null;

  // GIAI ĐOẠN 1: Fast API /images/kblob (lấy bcid thật từ ảnh nền Bing) + /rewardsapp/reportActivity
  try {
    const seedUrls = await getVisualSearchSeedUrls(imageUrlOverride);
    const seenBcids = new Set();
    let kblobAttempts = 0;
    const maxKblobAttempts = 4;

    for (const seedUrl of seedUrls) {
      if (searchState.abortSignal || kblobAttempts >= maxKblobAttempts) {
        break;
      }
      try {
        const cand = await acquireVisualSearchViaKblob(seedUrl);
        if (!cand.ok || !cand.bcid || seenBcids.has(cand.bcid)) {
          continue;
        }
        seenBcids.add(cand.bcid);
        acquiredSerpUrls.push(cand.serpUrl);
        kblobAttempts++;

        console.log("[VisualSearch] 🚀 kblob #" + kblobAttempts + "/" + maxKblobAttempts + " lấy được bcid=" + cand.bcid + " → đang reportActivity...");
        searchState.lastStatusText = "📷 Visual Search API (bcid " + kblobAttempts + "/" + maxKblobAttempts + ")...";
        setTaskStatus("visualsearch", "running", "⏳ kblob " + kblobAttempts + "/" + maxKblobAttempts + "...");

        const repRes = await reportBingSerpActivity({
          query: cand.query,
          searchUrl: cand.serpUrl,
          form: cand.form || "SBIHMP",
          bcid: cand.bcid,
          cvid: cand.cvid
        });
        passes.push({
          mode: "kblob_api",
          attempt: kblobAttempts,
          bcid: cand.bcid,
          serpUrl: cand.serpUrl,
          reportOk: repRes.ok,
          reportStatus: repRes.status
        });

        await delay(3200);
        if (searchState.abortSignal) {
          break;
        }
        const checkStatus = await fetchVisualSearchStreakStatus();
        latestStatus = checkStatus;
        if (
          checkStatus.isCurrentDayCompleted ||
          (checkStatus.activitiesCompleted >= checkStatus.activitiesTotal && checkStatus.activitiesCompleted > 0)
        ) {
          apiCompleted = true;
          console.log("[VisualSearch] 🎉 Hoàn tất Visual Search siêu tốc qua /images/kblob ở lượt #" + kblobAttempts + " (bcid=" + cand.bcid + ")!");
          break;
        }
      } catch (kErr) {
        console.warn("[VisualSearch] ⚠️ kblob attempt lỗi:", kErr.message);
      }
    }
  } catch (apiPhaseErr) {
    console.warn("[VisualSearch] ⚠️ Giai đoạn kblob API lỗi:", apiPhaseErr.message);
  }

  let createdTab = null;

  // GIAI ĐOẠN 2 (DỰ PHÒNG): Nếu API kblob chưa nhảy streak (tài khoản yêu cầu client JS telemetry), mở tab thật với bcid thật / UI click
  if (!apiCompleted && !searchState.abortSignal) {
    console.log("[VisualSearch] 🔄 Chuyển sang chế độ dự phòng Tab trình duyệt (kết hợp bcid thật + UI)...");
    const targetBingUrl = beforeStatus.destinationUrl || "https://www.bing.com/?features=vsstreak,vstooltip&form=ML2XES";
    createdTab = await chrome.tabs.create({
      url: acquiredSerpUrls[0] || targetBingUrl,
      active: true
    });

    try {
      if (acquiredSerpUrls[0]) {
        await waitForTabLoad(createdTab.id, 15000);
        await injectToast(
          createdTab.id,
          "📷 Đang nạp kết quả Visual Search (bcid thật) chờ cộng điểm...",
          4500
        ).catch(() => {});
        await delay(4500);
        const tabBcidStatus = await fetchVisualSearchStreakStatus();
        latestStatus = tabBcidStatus;
        if (
          tabBcidStatus.isCurrentDayCompleted ||
          (tabBcidStatus.activitiesCompleted >= tabBcidStatus.activitiesTotal && tabBcidStatus.activitiesCompleted > 0)
        ) {
          apiCompleted = true;
          passes.push({
            mode: "bcid_tab",
            serpUrl: acquiredSerpUrls[0],
            completed: true
          });
        }
      }

      if (!apiCompleted && !searchState.abortSignal) {
        const primaryMode = modeOverride === "file" ? "file" : "url";
        const secondaryMode = primaryMode === "url" ? "file" : "url";
        const modesToRun = options.bothModes ? ["url", "file"] : [primaryMode];

        for (let idx = 0; idx < modesToRun.length; idx++) {
          if (searchState.abortSignal) {
            break;
          }
          const currentMode = modesToRun[idx];
          await chrome.tabs.update(createdTab.id, {
            url: targetBingUrl,
            active: true
          });
          await waitForTabLoad(createdTab.id, 15000);
          await delay(2000);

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

          if (!navigatedToVisualSearch && acquiredSerpUrls.length > 0) {
            const fallbackBcidUrl = acquiredSerpUrls[idx % acquiredSerpUrls.length];
            await chrome.tabs.update(createdTab.id, {
              url: fallbackBcidUrl,
              active: true
            }).catch(() => {});
            await waitForTabLoad(createdTab.id, 15000);
            navigatedToVisualSearch = true;
          }

          await delay(4500);
          passes.push({
            mode: currentMode,
            contentResponse: tabRes,
            navigatedToVisualSearch,
            finalTabUrl
          });

          const midStatus = await fetchVisualSearchStreakStatus();
          latestStatus = midStatus;
          if (midStatus.isCurrentDayCompleted) {
            console.log("[VisualSearch] 🎉 Hoàn tất streak Visual Search ở lượt UI " + (idx + 1) + " (" + currentMode + ")!");
            break;
          }
          if (!options.bothModes && idx === 0 && !midStatus.isCurrentDayCompleted && modesToRun.length === 1) {
            modesToRun.push(secondaryMode);
          }
        }
      }
    } catch (err) {
      console.warn("[VisualSearch] ⚠️ Lỗi khi thao tác Visual Search Tab:", err.message);
      passes.push({
        error: err.message
      });
    }
  }

  const afterStatus = latestStatus || (await fetchVisualSearchStreakStatus());
  const isComplete = Boolean(
    afterStatus.isCurrentDayCompleted ||
    (afterStatus.activitiesCompleted >= afterStatus.activitiesTotal && afterStatus.activitiesCompleted > 0)
  );
  const pointsDiff =
    beforeStatus.availablePoints !== null && afterStatus.availablePoints !== null
      ? afterStatus.availablePoints - beforeStatus.availablePoints
      : 0;
  const vsDisplayDay = Number(afterStatus.currentDay) || Number(afterStatus.completedDays) || 1;
  const vsDayIdx = Math.max(0, vsDisplayDay - 1);
  const vsExpectedReward = Array.isArray(afterStatus.dailyPoints) && Number(afterStatus.dailyPoints[vsDayIdx]) > 0
    ? Number(afterStatus.dailyPoints[vsDayIdx])
    : 5;
  recordTaskPoints("visualsearch", {
    points: isComplete ? Math.max(pointsDiff > 0 ? pointsDiff : 0, vsExpectedReward) : 0,
    maxPoints: vsExpectedReward,
    detail: isComplete ? "Ngày " + vsDisplayDay + "/7 streak" : "Chưa hoàn thành"
  });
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
    ? "🎉 Visual Search hoàn tất! Tiến độ Earn: " + progressStr + " | Ngày streak: " + vsDisplayDay + "/7" + ptsText + " (Tổng: " + (afterStatus.availablePoints ?? "?") + " pts)"
    : "⚠️ Visual Search chưa nhận được điểm (Earn: " + progressStr + "). Cần thử lại!";

  if (createdTab?.id) {
    if (!keepTabOpen) {
      try {
        await chrome.tabs.update(createdTab.id, {
          url: "https://rewards.bing.com/earn",
          active: true
        });
        await waitForTabLoad(createdTab.id, 15000);
        await delay(1200);
      } catch (err) {}
      await injectToast(createdTab.id, statusMsg, 6500).catch(() => {});
    } else {
      await injectToast(createdTab.id, statusMsg, 3000).catch(() => {});
      await delay(1500);
      chrome.tabs.remove(createdTab.id).catch(() => {});
    }
  } else {
    const toastTabId = await findToastTab();
    await injectToast(toastTabId, statusMsg, 5500).catch(() => {});
  }

  if (!keepTabOpen) {
    try {
      chrome.notifications.create({
        type: "basic",
        iconUrl: "icons/icon128.png",
        title: isComplete ? "Bing Visual Search ✅" : "⚠️ Bing Visual Search Chưa Xong!",
        message: statusMsg
      });
    } catch (e) {}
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
    updatedAt: Date.now(),
    completedTotal: searchState.completedTotal,
    settings: searchState.settings,
    usedKeywords: searchState.usedKeywords
  };
  const optionsObj2 = {
    searchRunning: true,
    searchStateBackup: optionsObj
  };
  chrome.storage.local.set(optionsObj2).catch?.(() => {});
  if (chrome.storage.session?.set) {
    chrome.storage.session.set({ activeSearchSession: true }).catch?.(() => {});
  }
}
function clearSearchBackup() {
  chrome.storage.local.remove(["searchRunning", "searchStateBackup"])?.catch?.(() => {});
  if (chrome.storage.session?.remove) {
    chrome.storage.session.remove(["activeSearchSession"]).catch?.(() => {});
  }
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
let _inFlightOverviewSync = null;
async function fetchRewardsQuickOverview(force = false) {
  if (searchState.isRunning || searchState.standaloneTask) {
    return getPublicStatusPayload();
  }
  if (_inFlightOverviewSync) {
    return withPromiseTimeout(_inFlightOverviewSync, 10000, getPublicStatusPayload());
  }
  if (!force && Date.now() - _lastOverviewSyncTime < 12000) {
    return getPublicStatusPayload();
  }
  _lastOverviewSyncTime = Date.now();
  ensureTodayTaskStatuses();
  const runSync = (async () => {
    try {
      const [vmSettled, earnSettled] = await Promise.allSettled([
        fetchFlyoutViewModel(),
        withPromiseTimeout(
          fetch("https://rewards.bing.com/earn?_=" + Date.now(), {
            credentials: "include",
            cache: "no-store",
            headers: {
              "Cache-Control": "no-cache",
              Pragma: "no-cache"
            },
            signal: AbortSignal.timeout(7500)
          })
            .then(async r => (r.ok ? r.text() : ""))
            .catch(() => ""),
          8000,
          ""
        )
      ]);
      const vm = vmSettled.status === "fulfilled" ? vmSettled.value : null;
      const earnHtml = earnSettled.status === "fulfilled" ? earnSettled.value : "";
      if (!vm && !earnHtml) {
        _lastOverviewSyncTime = 0;
      }
      const earnRsc = earnHtml ? extractRscStreamText(earnHtml) : "";

    // Tự động phát hiện đổi tài khoản hoặc sang chu kỳ ngày mới để xóa trạng thái cũ
    syncAccountAndCycleContext(vm, earnRsc);

    // 1. Search PC & Search Mobile (đối chiếu chéo www.bing.com và rewards.bing.com để chống nhiễm điểm từ phiên cũ)
    const resolvedCounters = resolveConsistentSearchCounters(earnRsc, vm);
    const pcObj = resolvedCounters.pcObj;
    if (resolvedCounters.hasCounters) {
      const pcDone = resolvedCounters.pcDone;
      const pcMax = resolvedCounters.pcMax;
      const mobileDone = resolvedCounters.mobileDone;
      const mobileMax = resolvedCounters.mobileMax;
      if (pcMax > 0 && searchState.taskStatuses.searchpc?.state !== "running") {
        recordTaskPoints("searchpc", { points: pcDone, maxPoints: pcMax });
        const pcMaxTurns = Math.max(1, Math.round(pcMax / 3));
        const pcDoneTurns = Math.min(pcMaxTurns, Math.floor(pcDone / 3));
        const pcMissTurns = Math.max(0, pcMaxTurns - pcDoneTurns);
        if (pcDone >= pcMax) {
          setTaskStatus("searchpc", "done", "✅ Đủ " + pcMaxTurns + "/" + pcMaxTurns + " lượt", false);
        } else if (pcDone > 0) {
          setTaskStatus("searchpc", "warn", "Thiếu " + pcMissTurns + " (" + pcDoneTurns + "/" + pcMaxTurns + ")", false);
        } else {
          setTaskStatus("searchpc", "idle", "0/" + pcMaxTurns + " lượt", false);
        }
      }
      if (searchState.taskStatuses.searchmobile?.state !== "running") {
        recordTaskPoints("searchmobile", { points: mobileDone, maxPoints: mobileMax });
        if (mobileMax === 0) {
          setTaskStatus("searchmobile", "done", "Hạng Lv1", false);
        } else {
          const mobMaxTurns = Math.max(1, Math.round(mobileMax / 3));
          const mobDoneTurns = Math.min(mobMaxTurns, Math.floor(mobileDone / 3));
          const mobMissTurns = Math.max(0, mobMaxTurns - mobDoneTurns);
          if (mobileDone >= mobileMax) {
            setTaskStatus("searchmobile", "done", "✅ Đủ " + mobMaxTurns + "/" + mobMaxTurns + " lượt", false);
          } else if (mobileDone > 0) {
            setTaskStatus("searchmobile", "warn", "Thiếu " + mobMissTurns + " (" + mobDoneTurns + "/" + mobMaxTurns + ")", false);
          } else {
            setTaskStatus("searchmobile", "idle", "0/" + mobMaxTurns + " lượt", false);
          }
        }
      }
    }

    // 2. Daily Set (luôn ghi đè theo số thẻ chưa làm thực tế)
    const overviewDomainDesync = Boolean(resolvedCounters.domainDesync);
    if (!overviewDomainDesync && vm?.flyoutResult && searchState.taskStatuses.dailyset?.state !== "running") {
      const todayKey = getFlyoutTodayKey(vm);
      const dsToday = vm.flyoutResult.dailySetPromotions?.[todayKey];
      const moreArr = Array.isArray(vm.flyoutResult.morePromotions) ? vm.flyoutResult.morePromotions : [];
      const pendingMore = moreArr.filter(p => p && !p.complete && p.isRewardable !== false && p.exclusiveLockedFeatureStatus !== "locked").length;
      if (Array.isArray(dsToday) && dsToday.length > 0) {
        const pendingDs = dsToday.filter(p => p && !p.complete && p.isRewardable !== false && p.exclusiveLockedFeatureStatus !== "locked").length;
        if (pendingDs === 0 && pendingMore === 0) {
          setTaskStatus("dailyset", "done", "✅ " + dsToday.length + "/" + dsToday.length + " thẻ", false);
        } else if (pendingDs > 0) {
          setTaskStatus("dailyset", "warn", "Sót " + pendingDs + "/" + dsToday.length + " thẻ", false);
        } else {
          setTaskStatus("dailyset", "warn", "Sót " + pendingMore + " thẻ phụ", false);
        }
      } else if (pendingMore > 0) {
        setTaskStatus("dailyset", "warn", "Sót " + pendingMore + " thẻ phụ", false);
      }
    }

    // 3. Visual Search Streak (luôn ghi đè cả khi chưa làm — dùng .currentDay chuẩn 1..7 từ /earn RSC)
    const parsedOverviewVs = earnRsc ? parseVisualSearchStreakFromRsc(earnRsc) : null;
    let vsUpdated = false;
    if (parsedOverviewVs && searchState.taskStatuses.visualsearch?.state !== "running") {
      vsUpdated = true;
      const activeDay = parsedOverviewVs.currentDay || 1;
      if (parsedOverviewVs.isCurrentDayCompleted) {
        setTaskStatus("visualsearch", "done", "✅ Ngày " + activeDay + "/7", false);
      } else {
        recordTaskPoints("visualsearch", { points: 0, detail: "Chưa hoàn thành hôm nay" });
        setTaskStatus("visualsearch", "warn", "Chưa làm · Ngày " + activeDay + "/7", false);
      }
    }
    if (!vsUpdated && !overviewDomainDesync && vm?.flyoutResult?.dailyCheckInPromotion?.attributes && searchState.taskStatuses.visualsearch?.state !== "running") {
      const attrs = vm.flyoutResult.dailyCheckInPromotion.attributes;
      if (attrs.partner_visualsearch_completed !== undefined) {
        const isVsDone = String(attrs.partner_visualsearch_completed).toLowerCase() === "true";
        const cDays = parseInt(attrs.partner_visualsearch_currentStep, 10) || 1;
        if (isVsDone) {
          setTaskStatus("visualsearch", "done", "✅ Ngày " + cDays + "/7", false);
        } else {
          recordTaskPoints("visualsearch", { points: 0, detail: "Chưa hoàn thành hôm nay" });
          setTaskStatus("visualsearch", "warn", "Chưa làm · Ngày " + cDays + "/7", false);
        }
      }
    }

    // Broadcast tiến độ Web ngay lập tức trước khi đọc thêm dữ liệu App để giao diện không bao giờ chờ lâu
    broadcastStatus();

    // 4 & 5. Đồng bộ App (SAIOS + SAAndroid) — KHÔNG BAO GIỜ mở tab OAuth 30s ngầm khi chỉ quét trạng thái UI
    let saIos = null;
    let saAndroid = null;
    const appTok = await withPromiseTimeout(
      getAccountScopedAppToken(searchState.activeAccountId, {
        allowBackgroundTab: false,
        forceRefresh: false
      }),
      5500,
      null
    );
    if (appTok) {
      const bothDash = await fetchBothAppDashboards(appTok, "", {
        fastUi: true,
        accountKey: searchState.activeAccountId
      });
      saIos = bothDash.saIos;
      saAndroid = bothDash.saAndroid;
    }

    let rteKnownPts = searchState.dailyPointsLedger?.readtoearn?.points || 0;
    let rteFromApp = false;
    if (saAndroid?.ok && searchState.taskStatuses.readtoearn?.state !== "running") {
      const promos = Array.isArray(saAndroid.data?.response?.promotions) ? saAndroid.data.response.promotions : [];
      const rPromo = promos.find(p => {
        const t = String(p?.attributes?.type || "").toLowerCase();
        const oid = String(p?.attributes?.offerid || p?.name || "").toLowerCase();
        return t === "msnreadearn" || oid === "enus_readarticle3_30points";
      });
      if (rPromo) {
        const rProg = parseInt(rPromo.attributes?.pointprogress, 10) || 0;
        const rMax = parseInt(rPromo.attributes?.pointmax, 10) || 30;
        rteKnownPts = rProg;
        rteFromApp = true;
        recordTaskPoints("readtoearn", { points: rProg, maxPoints: rMax });
        const artMax = Math.max(1, Math.round(rMax / 3));
        const artDone = isAppPromoComplete(rPromo) || rProg >= rMax ? artMax : Math.min(artMax, Math.floor(rProg / 3));
        const artMiss = Math.max(0, artMax - artDone);
        if (isAppPromoComplete(rPromo) || rProg >= rMax) {
          setTaskStatus("readtoearn", "done", "✅ Đủ " + artMax + "/" + artMax + " bài", false);
        } else if (artDone > 0) {
          setTaskStatus("readtoearn", "warn", "Thiếu " + artMiss + " (" + artDone + "/" + artMax + " bài)", false);
        } else {
          setTaskStatus("readtoearn", "idle", "0/" + artMax + " bài", false);
        }
      }
    }

    if (searchState.taskStatuses.checkin?.state !== "running") {
      const ciEval = evaluateCheckInMultiSource({
        saIos,
        saAndroid,
        vm,
        combinedRsc: earnRsc,
        userInfo: null,
        pcObj,
        ledger: searchState.dailyPointsLedger,
        statuses: searchState.taskStatuses,
        rteKnownPoints: rteKnownPts,
        rteIsFromApp: rteFromApp,
        ignoreFlyout: overviewDomainDesync
      });
      if (ciEval.isDone) {
        recordTaskPoints("checkin", {
          points: ciEval.points,
          checkInPoints: ciEval.checkInPoints,
          appPromoPoints: ciEval.appPromoPoints,
          verifiedAppDone: ciEval.keepLedgerAppDone ? true : undefined,
          source: ciEval.source,
          detail: ciEval.doneDetail
        });
        setTaskStatus("checkin", "done", ciEval.popupText, false);
      } else {
        recordTaskPoints("checkin", {
          points: 0,
          checkInPoints: 0,
          verifiedAppDone: false,
          detail: ciEval.doneDetail
        });
        setTaskStatus("checkin", "warn", ciEval.popupText, false);
      }
    }

    // 6. Quest / Punchcard (đọc trực tiếp tiến độ các thẻ Quest từ /earn RSC)
    if (earnRsc && searchState.taskStatuses.quest?.state !== "running") {
      const qTaskMatches = [...earnRsc.matchAll(/"(\d+)\/(\d+)\s+tasks"/gi)];
      if (qTaskMatches.length > 0) {
        let sumDone = 0;
        let sumAll = 0;
        for (const m of qTaskMatches) {
          sumDone += parseInt(m[1], 10) || 0;
          sumAll += parseInt(m[2], 10) || 0;
        }
        if (sumAll > 0) {
          if (sumDone >= sumAll) {
            setTaskStatus("quest", "done", "✅ " + sumDone + "/" + sumAll + " mốc", false);
          } else {
            setTaskStatus("quest", "idle", sumDone + "/" + sumAll + " mốc", false);
          }
        }
      }
    }

    // 7. Claim Bonus Points (chỉ báo trạng thái còn mục chờ hay đã nhận sạch)
    const claimPts = parseClaimablePointsFromRsc(earnRsc, vm);
    if (searchState.taskStatuses.claim?.state !== "running") {
      if (claimPts > 0) {
        setTaskStatus("claim", "warn", "🎁 Có thưởng chờ", false);
      } else {
        setTaskStatus("claim", "done", "✅ Không có chờ", false);
      }
    }

    // 8. Explore on Bing (luôn ghi đè không bị kẹt bởi state === "idle")
    if (searchState.taskStatuses.explore?.state !== "running") {
      const exploreMap = new Map();
      const collectEx = (raw, forceCard) => {
        if (!raw) return;
        const oid = String(raw.offerId || raw.name || "").trim();
        if (!oid) return;
        const hasFields = Boolean(raw.hash || raw.title || raw.destination || raw.destinationUrl || raw.isCompleted !== undefined || raw.complete !== undefined || raw.attributes);
        if (!forceCard && (!hasFields || !isExploreOnBingOffer(raw))) return;
        const prev = exploreMap.get(oid) || {};
        exploreMap.set(oid, {
          isCompleted: Boolean(prev.isCompleted || raw.isCompleted || raw.complete || raw.isRewardable === false),
          isLocked: Boolean(raw.isLocked || raw.exclusiveLockedFeatureStatus === "locked")
        });
      };
      if (Array.isArray(vm?.flyoutResult?.exploreOnBingPromotions)) {
        vm.flyoutResult.exploreOnBingPromotions.forEach(p => collectEx(p, true));
      }
      if (Array.isArray(vm?.flyoutResult?.morePromotions)) {
        vm.flyoutResult.morePromotions.forEach(p => collectEx(p, false));
      }
      if (earnRsc) {
        extractAllJsonObjectsContaining(earnRsc, "\"offerId\"").forEach(o => collectEx(o, false));
      }
      const exList = Array.from(exploreMap.values());
      if (exList.length > 0) {
        const pendingEx = exList.filter(x => !x.isCompleted && !x.isLocked).length;
        const doneEx = exList.filter(x => x.isCompleted).length;
        if (pendingEx === 0 && doneEx > 0) {
          setTaskStatus("explore", "done", "✅ " + doneEx + "/" + exList.length + " thẻ", false);
        } else if (pendingEx > 0) {
          setTaskStatus("explore", "warn", "Còn " + pendingEx + "/" + exList.length + " thẻ", false);
        } else {
          setTaskStatus("explore", "idle", "Đang khóa", false);
        }
      } else {
        setTaskStatus("explore", "idle", "Không có thẻ", false);
      }
    }

    // 9. Streak Protection & Perk (luôn ghi đè)
    if (earnRsc && searchState.taskStatuses.streakperk?.state !== "running") {
      const spInfo = parseStreakProtectionFromRsc(earnRsc);
      const perksInfo = detectSearchMultiplierPerks(earnRsc, null);
      const pendingPerk = perksInfo.find(p => !p.isCompleted);
      const activePerk = perksInfo.find(p => p.isCompleted);
      const pSuffix = activePerk ? " · ⚡" + activePerk.multiplier + "x" : "";
      if (pendingPerk) {
        setTaskStatus("streakperk", "warn", "⚡ Có Perk " + pendingPerk.multiplier + "x chờ bật", false);
      } else if (spInfo) {
        const dStr = spInfo.remainingDays !== null ? spInfo.remainingDays + "d" : "?d";
        if (spInfo.isProtectionOn) {
          setTaskStatus("streakperk", "done", "✅ BV BẬT (" + dStr + ")" + pSuffix, false);
        } else if (spInfo.remainingDays !== null && spInfo.remainingDays > 0) {
          setTaskStatus("streakperk", "warn", "⚠️ BV TẮT (" + dStr + ")", false);
        } else {
          setTaskStatus("streakperk", "idle", "BV Tắt (0d)" + pSuffix, false);
        }
      }
    }

      broadcastStatus();
    } catch (err) {
      _lastOverviewSyncTime = 0;
      console.warn("[BingAutoSearch] ⚠️ Quick overview sync error:", err.message);
    }
    return getPublicStatusPayload();
  })();
  _inFlightOverviewSync = runSync;
  try {
    return await withPromiseTimeout(runSync, 11000, getPublicStatusPayload());
  } finally {
    if (_inFlightOverviewSync === runSync) {
      _inFlightOverviewSync = null;
    }
  }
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
      const label = res.earnedPoints === 0 && res.alreadyDone ? "✅ Đã nhận (App)" : "✅ Đã điểm danh";
      setTaskStatus("checkin", "done", label);
      const toastTabId = await findToastTab();
      const msg = res.earnedPoints === 0 && res.alreadyDone
        ? "📅 Hôm nay tài khoản đã Check-In trên App (" + (res.verifiedSource || "SAIOS") + ")!"
        : "📅 Điểm danh App thành công!";
      await injectToast(toastTabId, msg, 4000).catch(() => {});
      return {
        success: true,
        earnedPoints: res.earnedPoints || 0,
        knownTodayPoints: res.knownTodayPoints || 0,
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
      const partialArt = res?.articlesRead || 0;
      setTaskStatus("readtoearn", partialArt > 0 ? "warn" : "idle", partialArt > 0 ? "⏹ Dừng (" + partialArt + " bài)" : "⏹ Đã dừng");
      return {
        success: false,
        aborted: true,
        earnedPoints: res?.earnedPoints || 0,
        message: "Đã dừng đọc báo"
      };
    }
    if (res?.success) {
      const maxArt = Math.max(1, Math.round((res.pointMax || 30) / 3));
      const label = "✅ Đủ " + maxArt + "/" + maxArt + " bài";
      setTaskStatus("readtoearn", "done", label);
      const msg = "📰 Đọc báo hoàn tất đủ " + maxArt + "/" + maxArt + " bài hôm nay!";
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
      const label = clicked > 0 ? "✅ Xong " + clicked + " thẻ" : "✅ Đã xong hết";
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
      setTaskStatus("visualsearch", "done", "✅ Ngày " + (res?.afterStatus?.currentDay || res?.afterStatus?.completedDays || 1) + "/7");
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
      setTaskStatus("claim", "done", "✅ Đã nhận hết");
      const toastTabId = await findToastTab();
      const msg = "💰 Đã nhận hoàn tất các mục thưởng chờ!";
      await injectToast(toastTabId, msg, 4500).catch(() => {});
      return {
        success: true,
        claimed: true,
        points: res.points,
        message: msg
      };
    }
    if (res?.points > 0) {
      setTaskStatus("claim", "error", "❌ Còn mục chờ");
      return {
        success: false,
        claimed: false,
        points: res.points,
        message: "Vẫn còn mục thưởng chờ nhận chưa claim được — hãy bấm thử lại!"
      };
    }
    setTaskStatus("claim", "done", "✅ Không có chờ");
    return {
      success: true,
      claimed: false,
      points: 0,
      message: "Hiện không có mục thưởng nào bị bỏ sót chờ nhận."
    };
  });
}

async function runStandaloneExploreBing() {
  return runStandaloneTaskWrapper("explore", "explore", async () => {
    setTaskStatus("explore", "running", "⏳ Đang quét thẻ...");
    const res = await doExploreOnBingTask({ keepTabOpen: false });
    if (res?.status === "ABORTED" || searchState.abortSignal) {
      setTaskStatus("explore", "idle", "⏹ Đã dừng");
      return {
        success: false,
        aborted: true,
        message: "Đã dừng Explore on Bing"
      };
    }
    if (res?.status === "OK") {
      setTaskStatus("explore", "done", res.summaryText || "✅ Đã xong");
      return {
        success: true,
        completed: res.completed || 0,
        earnedPoints: res.earnedPoints || 0,
        message: res.message || "Đã hoàn thành Explore on Bing!"
      };
    }
    setTaskStatus("explore", "error", "❌ " + (res?.status || "Lỗi Explore"));
    return {
      success: false,
      message: "Explore on Bing lỗi: " + (res?.status || "Không xác định")
    };
  });
}

async function runStandaloneStreakPerk() {
  return runStandaloneTaskWrapper("streakperk", "streakperk", async () => {
    setTaskStatus("streakperk", "running", "⏳ Đang kiểm tra...");
    const res = await doStreakProtectionAndPerkTask();
    if (searchState.abortSignal) {
      setTaskStatus("streakperk", "idle", "⏹ Đã dừng");
      return {
        success: false,
        aborted: true,
        message: "Đã dừng kiểm tra Bảo vệ Streak"
      };
    }
    if (res?.status === "OK") {
      setTaskStatus("streakperk", res.stateBadge || "done", res.summaryText || "✅ Đã kiểm tra");
      return {
        success: true,
        message: res.message || "Đã kiểm tra Bảo vệ Streak & Perk!"
      };
    }
    setTaskStatus("streakperk", "error", "❌ Lỗi kiểm tra");
    return {
      success: false,
      message: "Không kiểm tra được Bảo vệ Streak / Perk"
    };
  });
}

async function fetchFullDoneSummary(force = false) {
  ensureTodayTaskStatuses();

  const nowBust = Date.now();
  const noCacheHdrs = {
    "Cache-Control": "no-cache",
    Pragma: "no-cache"
  };
  const fetchTextSafe = url =>
    withPromiseTimeout(
      fetch(url, {
        credentials: "include",
        cache: "no-store",
        headers: noCacheHdrs,
        signal: AbortSignal.timeout(7500)
      })
        .then(async r => (r.ok ? r.text() : ""))
        .catch(() => ""),
      8000,
      ""
    );
  const fetchJsonSafe = url =>
    withPromiseTimeout(
      fetch(url, {
        credentials: "include",
        cache: "no-store",
        headers: noCacheHdrs,
        signal: AbortSignal.timeout(7500)
      })
        .then(async r => (r.ok ? r.json() : null))
        .catch(() => null),
      8000,
      null
    );
  const webTasksToFetch = [
    fetchFlyoutViewModel(),
    fetchTextSafe("https://rewards.bing.com/earn?_=" + nowBust),
    fetchTextSafe("https://rewards.bing.com/dashboard?_=" + nowBust),
    fetchJsonSafe("https://rewards.bing.com/api/getuserinfo?type=1&_=" + nowBust)
  ];

  const [vmRes, earnRes, dashRes, uiRes] = await Promise.allSettled(webTasksToFetch);

  const vm = vmRes.status === "fulfilled" ? vmRes.value : null;
  const earnHtml = earnRes.status === "fulfilled" ? earnRes.value : "";
  const dashHtml = dashRes.status === "fulfilled" ? dashRes.value : "";
  const userInfo = uiRes.status === "fulfilled" ? uiRes.value : null;

  const earnRsc = earnHtml ? extractRscStreamText(earnHtml) : "";
  const dashRsc = dashHtml ? extractRscStreamText(dashHtml) : "";
  const combinedRsc = earnRsc + "\n" + dashRsc;

  // Đồng bộ tài khoản & chu kỳ ngày TRƯỚC khi lấy OAuth token theo đúng tài khoản
  syncAccountAndCycleContext(vm, combinedRsc);

  let saIos = null;
  let saAndroid = null;
  const validAppToken = await withPromiseTimeout(
    getAccountScopedAppToken(searchState.activeAccountId, {
      allowBackgroundTab: false,
      forceRefresh: false
    }),
    5500,
    null
  );
  if (validAppToken) {
    const bothApp = await fetchBothAppDashboards(validAppToken, "", {
      fastUi: true,
      accountKey: searchState.activeAccountId
    });
    saIos = bothApp.saIos;
    saAndroid = bothApp.saAndroid;
  }

  const ledger = searchState.dailyPointsLedger || createDefaultPointsLedger();
  const statuses = searchState.taskStatuses || createDefaultTaskStatuses();

  // 1. Account Balance, Level, Official Today Points
  let availablePoints = null;
  let lifetimePoints = null;
  let levelName = "";
  let officialTodayPoints = 0;

  const resolvedDoneCounters = resolveConsistentSearchCounters(combinedRsc, vm);
  const isCrossDomainDesync = Boolean(resolvedDoneCounters.domainDesync);

  const uiStatus = !isCrossDomainDesync ? userInfo?.dashboard?.userStatus : null;
  if (uiStatus) {
    if (Number.isFinite(Number(uiStatus.availablePoints))) {
      availablePoints = Number(uiStatus.availablePoints);
    }
    if (Number.isFinite(Number(uiStatus.lifetimePoints))) {
      lifetimePoints = Number(uiStatus.lifetimePoints);
    }
    levelName = uiStatus.levelInfo?.activeLevelName || uiStatus.levelInfo?.activeLevel || "";
    const uiDaily = Number(uiStatus.counters?.dailyPoint?.[0]?.pointProgress) || 0;
    if (uiDaily > officialTodayPoints) officialTodayPoints = uiDaily;
  }

  const rscBalMatch = !isCrossDomainDesync ? combinedRsc.match(/"balance"\s*:\s*(\d+)/) : null;
  if (rscBalMatch) {
    const rBal = parseInt(rscBalMatch[1], 10);
    if (Number.isFinite(rBal) && (availablePoints === null || rBal > availablePoints)) {
      availablePoints = rBal;
    }
  }

  if (vm?.flyoutResult?.userStatus?.availablePoints !== undefined) {
    const fBal = Number(vm.flyoutResult.userStatus.availablePoints);
    if (Number.isFinite(fBal) && (availablePoints === null || fBal > availablePoints)) {
      availablePoints = fBal;
    }
  }
  const fToday = Number(vm?.flyoutResult?.levelInfoPromotion?.attributes?.todays_points) || 0;
  if (fToday > officialTodayPoints) officialTodayPoints = fToday;

  if (saAndroid?.ok && Number.isFinite(Number(saAndroid.data?.response?.balance))) {
    const aBal = Number(saAndroid.data.response.balance);
    if (availablePoints === null || aBal > availablePoints) availablePoints = aBal;
  }
  if (saIos?.ok && Number.isFinite(Number(saIos.data?.response?.balance))) {
    const iBal = Number(saIos.data.response.balance);
    if (availablePoints === null || iBal > availablePoints) availablePoints = iBal;
  }

  // 2. Search PC & Search Mobile exact points (có khóa đối chiếu chéo www.bing.com vs rewards.bing.com)
  let pcDone = ledger.searchpc?.points || 0;
  let pcMax = ledger.searchpc?.maxPoints || 90;
  let mobDone = ledger.searchmobile?.points || 0;
  let mobMax = ledger.searchmobile?.maxPoints || 60;

  const pcObj = resolvedDoneCounters.pcObj;
  if (resolvedDoneCounters.hasCounters) {
    if (resolvedDoneCounters.todayPoints > officialTodayPoints) {
      officialTodayPoints = resolvedDoneCounters.todayPoints;
    }
    pcDone = resolvedDoneCounters.pcDone;
    pcMax = resolvedDoneCounters.pcMax;
    mobDone = resolvedDoneCounters.mobileDone;
    mobMax = resolvedDoneCounters.mobileMax;
  }

  // 3. Read to Earn (SAAndroid)
  let rtePts = ledger.readtoearn?.points || 0;
  let rteMax = ledger.readtoearn?.maxPoints || 30;
  let rteDone = statuses.readtoearn?.state === "done" || rtePts >= rteMax;
  let rteIsFromApp = false;
  if (saAndroid?.ok) {
    const promos = Array.isArray(saAndroid.data?.response?.promotions) ? saAndroid.data.response.promotions : [];
    const readPromo = promos.find(p => {
      const t = String(p?.attributes?.type || "").toLowerCase();
      const oid = String(p?.attributes?.offerid || p?.name || "").toLowerCase();
      return t === "msnreadearn" || oid === "enus_readarticle3_30points";
    });
    if (readPromo) {
      const pProg = parseInt(readPromo.attributes?.pointprogress, 10);
      const pMax = parseInt(readPromo.attributes?.pointmax, 10);
      if (Number.isFinite(pProg)) {
        rtePts = pProg;
        rteIsFromApp = true;
      }
      if (Number.isFinite(pMax) && pMax > 0) rteMax = pMax;
      rteDone = isAppPromoComplete(readPromo) || rtePts >= rteMax;
      recordTaskPoints("readtoearn", { points: rtePts, maxPoints: rteMax });
    }
  }

  // 4. Daily Check-In (Đối chiếu đa nguồn: SAIOS + SAAndroid + Flyout + Earn RSC + Bảng điểm App)
  const ciEval = evaluateCheckInMultiSource({
    saIos,
    saAndroid,
    vm,
    combinedRsc,
    userInfo,
    pcObj,
    ledger,
    statuses,
    rteKnownPoints: rtePts,
    rteIsFromApp,
    ignoreFlyout: isCrossDomainDesync
  });
  const ciDone = ciEval.isDone;
  const ciPts = ciEval.points;
  const ciDetail = ciEval.doneDetail;
  if (statuses.checkin?.state !== "running") {
    if (ciDone) {
      recordTaskPoints("checkin", {
        points: ciPts,
        checkInPoints: ciEval.checkInPoints,
        appPromoPoints: ciEval.appPromoPoints,
        verifiedAppDone: ciEval.keepLedgerAppDone ? true : undefined,
        source: ciEval.source,
        detail: ciDetail
      });
      setTaskStatus("checkin", "done", ciEval.popupText, false);
    } else {
      recordTaskPoints("checkin", {
        points: 0,
        checkInPoints: 0,
        verifiedAppDone: false,
        detail: ciDetail
      });
      setTaskStatus("checkin", "warn", ciEval.popupText, false);
    }
  }

  // 5. Visual Search Streak (lấy dữ liệu live từ /earn RSC làm chuẩn 1..7)
  let vsDone = Boolean(ledger.visualsearch?.points > 0 || statuses.visualsearch?.state === "done");
  let vsDays = 0;
  let vsActiveDay = 1;
  let vsMax = ledger.visualsearch?.maxPoints || 5;
  let vsPts = ledger.visualsearch?.points || 0;
  const parsedDoneVs = combinedRsc ? parseVisualSearchStreakFromRsc(combinedRsc) : null;
  if (parsedDoneVs) {
    vsDone = Boolean(parsedDoneVs.isCurrentDayCompleted);
    vsDays = parsedDoneVs.completedDays || 0;
    vsActiveDay = parsedDoneVs.currentDay || 1;
    const targetDayIdx = Math.max(0, vsActiveDay - 1);
    if (Array.isArray(parsedDoneVs.dailyPoints) && Number(parsedDoneVs.dailyPoints[targetDayIdx]) > 0) {
      vsMax = Number(parsedDoneVs.dailyPoints[targetDayIdx]);
    }
    vsPts = vsDone ? Math.max(vsPts, vsMax) : 0;
  } else if (!isCrossDomainDesync && vm?.flyoutResult?.dailyCheckInPromotion?.attributes) {
    const attrs = vm.flyoutResult.dailyCheckInPromotion.attributes;
    if (attrs.partner_visualsearch_completed !== undefined) {
      vsDone = String(attrs.partner_visualsearch_completed).toLowerCase() === "true";
      const flyVsStep = parseInt(attrs.partner_visualsearch_currentStep, 10) || 1;
      vsDays = vsDone ? flyVsStep : Math.max(0, flyVsStep - 1);
      vsActiveDay = flyVsStep;
      vsPts = vsDone ? Math.max(vsPts, vsMax || 5) : 0;
    }
  }
  if (vsDone) {
    setTaskStatus("visualsearch", "done", "✅ Ngày " + vsActiveDay + "/7", false);
  } else if (parsedDoneVs) {
    setTaskStatus("visualsearch", "warn", "Chưa làm · Ngày " + vsActiveDay + "/7", false);
  }

  // 6. Quest & Claim Điểm Chờ (tính trước để đối soát trần ngân sách điểm ngày cho các thẻ tuần không gắn ngày)
  const questPts = ledger.quest?.points || 0;
  let questState = statuses.quest?.state || "idle";
  let questDetail = (statuses.quest?.text || ledger.quest?.detail || "Đã kiểm tra").replace(/^[\s✅⏳❌⚠️🎁⚡ℹ️⏹🛡️📅📰🎯🧭📷💰💻📱💎]+/u, "").trim();
  if (earnRsc) {
    const qMatches = [...earnRsc.matchAll(/"(\d+)\/(\d+)\s+tasks"/gi)];
    if (qMatches.length > 0) {
      let qDone = 0;
      let qAll = 0;
      for (const m of qMatches) {
        qDone += parseInt(m[1], 10) || 0;
        qAll += parseInt(m[2], 10) || 0;
      }
      if (qAll > 0) {
        questDetail = qDone + "/" + qAll + " mốc nhiệm vụ";
        questState = qDone >= qAll ? "done" : "idle";
      }
    }
  }

  const pendingClaimPts = parseClaimablePointsFromRsc(combinedRsc, isCrossDomainDesync ? null : vm);
  const claimedPts = ledger.claim?.points || 0;
  const claimState = pendingClaimPts > 0 ? "warn" : "done";
  const claimDetail = pendingClaimPts > 0
    ? "Phát hiện mục thưởng đang chờ bấm nhận trên Dashboard!"
    : "Không còn mục thưởng nào bị bỏ sót chờ nhận";

  // 7. Daily Set, More Activities & Explore on Bing (tập trung kiểm tra xem còn thẻ nào chưa bấm hoàn thành hay không)
  let dsPts = ledger.dailyset?.points || 0;
  let dsMainOnlyPts = 0;
  let datedMoreOnlyPts = 0;
  let undatedMoreCandidates = [];
  let moreOnlyPts = 0;
  let moreDoneCards = 0;
  let pendingMoreCards = 0;
  let dsMax = 0;
  let dsDoneCards = 0;
  let dsTotalCards = 0;
  if (!isCrossDomainDesync && vm?.flyoutResult) {
    const todayKey = getFlyoutTodayKey(vm);
    let todayWeekday = "";
    if (todayKey && /^\d{2}\/\d{2}\/\d{4}$/.test(todayKey)) {
      const [mm, dd, yyyy] = todayKey.split("/").map(Number);
      todayWeekday = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"][new Date(yyyy, mm - 1, dd).getDay()] || "";
    } else {
      todayWeekday = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"][new Date().getDay()] || "";
    }

    const dsToday = Array.isArray(vm.flyoutResult.dailySetPromotions?.[todayKey])
      ? vm.flyoutResult.dailySetPromotions[todayKey]
      : [];
    const moreList = Array.isArray(vm.flyoutResult.morePromotions)
      ? vm.flyoutResult.morePromotions.filter(p => {
          if (!p || isExploreOnBingOffer(p)) return false;
          const pVal = Number(p.pointProgressMax || p.attributes?.max) || 0;
          if (pVal <= 0) return false;
          const oidLow = String(p.offerId || p.name || "").toLowerCase();
          const evMatch = oidLow.match(/evergreen_(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i);
          if (evMatch && todayWeekday && evMatch[1].toLowerCase() !== todayWeekday) {
            return false;
          }
          if (p.attributes?.date && todayKey && p.attributes.date !== todayKey) {
            return false;
          }
          return true;
        })
      : [];
    for (const p of dsToday) {
      if (!p || p.exclusiveLockedFeatureStatus === "locked") continue;
      const pVal = Number(p.pointProgressMax || p.attributes?.max) || 0;
      dsTotalCards++;
      dsMax += pVal;
      if (p.complete) {
        dsDoneCards++;
        dsMainOnlyPts += pVal;
      }
    }
    for (const p of moreList) {
      if (!p || p.exclusiveLockedFeatureStatus === "locked") continue;
      const pVal = Number(p.pointProgressMax || p.attributes?.max) || 0;
      const oidLow = String(p.offerId || p.name || "").toLowerCase();
      const isDatedToday = Boolean((p.attributes?.date && todayKey && p.attributes.date === todayKey) || oidLow.includes("evergreen_"));
      if (p.complete) {
        if (isDatedToday) {
          moreDoneCards++;
          datedMoreOnlyPts += pVal;
          moreOnlyPts += pVal;
          dsMax += pVal;
        } else {
          undatedMoreCandidates.push(pVal);
        }
      } else if (p.isRewardable !== false) {
        pendingMoreCards++;
        dsMax += pVal;
      }
    }
  }
  if (dsTotalCards === 0 && combinedRsc) {
    const dsetRscFallback = parsePartnerStreakFromRsc(combinedRsc, "dailyset");
    if (dsetRscFallback) {
      dsTotalCards = dsetRscFallback.activitiesTotal || 3;
      dsDoneCards = dsetRscFallback.activitiesCompleted || (dsetRscFallback.isCurrentDayCompleted ? dsTotalCards : 0);
      dsMax += dsTotalCards * 10;
      if (dsetRscFallback.isCurrentDayCompleted) {
        dsMainOnlyPts = 30;
      }
    }
  }
  const pendingDsMainCards = Math.max(0, dsTotalCards - dsDoneCards);
  const dsMainComplete = dsTotalCards > 0 ? pendingDsMainCards === 0 : (statuses.dailyset?.state === "done");
  const dsAllDone = Boolean(dsMainComplete && pendingMoreCards === 0);

  // 8. Streaks Summary (kiểm tra trạng thái hoàn thành của các chuỗi Streak trên /earn)
  const streaksSummary = buildStreaksBreakdownSummary({
    combinedRsc,
    vm: isCrossDomainDesync ? null : vm,
    ciEval,
    parsedDoneVs,
    vsDone,
    vsDays,
    vsActiveDay,
    vsPts,
    vsMax,
    dsAllDone: dsMainComplete,
    dsDoneCards,
    dsTotalCards,
    dsMainOnlyPts,
    pendingClaimPts,
    ignoreFlyout: isCrossDomainDesync
  });
  const standaloneStreakPointsToday = Number(streaksSummary.standaloneStreakPointsToday) || 0;

  let dsDetailText = "Đã quét toàn bộ thẻ nhiệm vụ trong ngày";
  let dsStatusBadge = "Đã xong";
  if (dsTotalCards > 0) {
    if (pendingDsMainCards > 0) {
      dsDetailText = "Còn sót " + pendingDsMainCards + "/" + dsTotalCards + " thẻ Daily Set" + (pendingMoreCards > 0 ? (" & " + pendingMoreCards + " thẻ phụ chưa bấm") : "");
      dsStatusBadge = "Sót " + (pendingDsMainCards + pendingMoreCards) + " thẻ";
    } else if (pendingMoreCards > 0) {
      dsDetailText = "Xong " + dsDoneCards + "/" + dsTotalCards + " Daily Set · Còn sót " + pendingMoreCards + " thẻ phụ bên dưới chưa làm";
      dsStatusBadge = "Sót " + pendingMoreCards + " thẻ phụ";
    } else {
      dsDetailText = "Đã hoàn thành đủ " + dsDoneCards + "/" + dsTotalCards + " thẻ Daily Set" + (moreDoneCards > 0 ? (" & " + moreDoneCards + " thẻ phụ") : "");
      dsStatusBadge = "Xong " + dsDoneCards + "/" + dsTotalCards + " thẻ";
    }
  } else if (pendingMoreCards > 0) {
    dsDetailText = "Còn sót " + pendingMoreCards + " thẻ nhiệm vụ phụ chưa hoàn thành";
    dsStatusBadge = "Sót " + pendingMoreCards + " thẻ";
  }

  // Explore on Bing
  let exPts = Number(ledger.explore?.points) || 0;
  let exMax = 0;
  let exDoneCnt = 0;
  let exTotalCnt = 0;
  const exMap = new Map();
  const collectEx = (raw, force) => {
    if (!raw) return;
    const oid = String(raw.offerId || raw.name || "").trim();
    if (!oid) return;
    if (!force && !isExploreOnBingOffer(raw)) return;
    const prev = exMap.get(oid) || {};
    exMap.set(oid, {
      points: Number(raw.points || raw.pointProgressMax || raw.attributes?.max || prev.points) || 0,
      isCompleted: Boolean(prev.isCompleted || raw.isCompleted || raw.complete || raw.isRewardable === false),
      isLocked: Boolean(raw.isLocked || raw.exclusiveLockedFeatureStatus === "locked")
    });
  };
  if (!isCrossDomainDesync && Array.isArray(vm?.flyoutResult?.exploreOnBingPromotions)) {
    vm.flyoutResult.exploreOnBingPromotions.forEach(p => collectEx(p, true));
  }
  if (!isCrossDomainDesync && Array.isArray(vm?.flyoutResult?.morePromotions)) {
    vm.flyoutResult.morePromotions.forEach(p => collectEx(p, false));
  }
  if (combinedRsc) {
    extractAllJsonObjectsContaining(combinedRsc, "\"offerId\"").forEach(o => collectEx(o, false));
  }
  for (const ex of exMap.values()) {
    if (ex.isLocked) continue;
    exTotalCnt++;
    exMax += ex.points;
    if (ex.isCompleted) {
      exDoneCnt++;
    }
  }
  const pendingExCnt = Math.max(0, exTotalCnt - exDoneCnt);
  const exIsDone = exTotalCnt > 0 ? pendingExCnt === 0 : true;

  // 9. Streak Protection & 2x Perk
  const spInfo = combinedRsc ? parseStreakProtectionFromRsc(combinedRsc) : null;
  const perksInfo = combinedRsc ? detectSearchMultiplierPerks(combinedRsc, isCrossDomainDesync ? null : userInfo) : [];
  const pendingPerk = perksInfo.find(p => !p.isCompleted);
  const activePerk = perksInfo.find(p => p.isCompleted);
  let spState = "done";
  let spDetail = "Đã kiểm tra trạng thái Bảo vệ Streak & Perk";
  let spBadge = "Đã kiểm tra";
  if (pendingPerk) {
    spState = "warn";
    spDetail = "Phát hiện Perk nhân tốc độ Search (" + pendingPerk.multiplier + "x) chưa được bấm kích hoạt!";
    spBadge = "Chờ bật Perk";
  } else if (spInfo) {
    const dStr = spInfo.remainingDays !== null ? spInfo.remainingDays + " ngày" : "? ngày";
    if (spInfo.isProtectionOn) {
      spState = "done";
      spDetail = "Bảo vệ Streak đang BẬT (còn " + dStr + ")";
      spBadge = activePerk ? "Đang BẬT · ⚡" + activePerk.multiplier + "x" : "Đang BẬT";
    } else if (spInfo.remainingDays !== null && spInfo.remainingDays > 0) {
      spState = "warn";
      spDetail = "Bảo vệ Streak đang TẮT (còn " + dStr + " khả dụng chưa bật)";
      spBadge = "Đang TẮT";
    } else {
      spState = "done";
      spDetail = "Đã kiểm tra · Hết lượt bảo vệ (0 ngày)";
      spBadge = activePerk ? "⚡" + activePerk.multiplier + "x" : "Đã kiểm tra";
    }
  }

  const ptsPerSearch = Math.max(
    1,
    parseInt(
      (!isCrossDomainDesync &&
        (vm?.flyoutResult?.levelInfoPromotion?.attributes?.points_per_pc_search_new_levels ||
          vm?.flyoutResult?.levelInfoPromotion?.attributes?.points_per_pc_search)) ||
        3,
      10
    ) || 3
  );

  const pcTurnsMax = pcMax > 0 ? Math.max(1, Math.round(pcMax / ptsPerSearch)) : 0;
  const pcTurnsDone = pcMax > 0 ? Math.min(pcTurnsMax, Math.floor(pcDone / ptsPerSearch)) : 0;
  const pcTurnsMissing = Math.max(0, pcTurnsMax - pcTurnsDone);
  const pcIsDone = pcMax === 0 || pcDone >= pcMax;

  const mobTurnsMax = mobMax > 0 ? Math.max(1, Math.round(mobMax / ptsPerSearch)) : 0;
  const mobTurnsDone = mobMax > 0 ? Math.min(mobTurnsMax, Math.floor(mobDone / ptsPerSearch)) : 0;
  const mobTurnsMissing = Math.max(0, mobTurnsMax - mobTurnsDone);
  const mobIsDone = mobMax === 0 || mobDone >= mobMax;

  const rteArtMax = Math.max(1, Math.round(rteMax / 3));
  const rteArtDone = rteDone ? rteArtMax : Math.min(rteArtMax, Math.floor(rtePts / 3));
  const rteArtMissing = Math.max(0, rteArtMax - rteArtDone);

  const vsEnabledFlag = parsedDoneVs
    ? Boolean(parsedDoneVs.isEnabled || vsDone)
    : true;
  const vsRowDone = Boolean(vsDone || !vsEnabledFlag);

  const features = [
    {
      key: "searchpc",
      name: "Search PC",
      accent: "blue",
      state: pcIsDone ? "done" : "warn",
      detail: pcMax > 0
        ? (pcIsDone
            ? ("Đã chạy đủ " + pcTurnsMax + "/" + pcTurnsMax + " lượt tìm kiếm PC")
            : ("Còn thiếu " + pcTurnsMissing + " lượt tìm kiếm PC (đã nhận " + pcTurnsDone + "/" + pcTurnsMax + " lượt)"))
        : "Không yêu cầu trên tài khoản này",
      statusBadge: pcMax > 0 ? (pcIsDone ? ("Đủ " + pcTurnsMax + "/" + pcTurnsMax + " lượt") : ("Thiếu " + pcTurnsMissing + " lượt")) : "Không yêu cầu",
      missingLabel: !pcIsDone ? ("Search PC (thiếu " + pcTurnsMissing + " lượt)") : "",
      actionType: "START_SEARCH_ONLY",
      actionMode: "desktop"
    },
    {
      key: "searchmobile",
      name: "Search Mobile",
      accent: "purple",
      state: mobIsDone ? "done" : "warn",
      detail: mobMax > 0
        ? (mobIsDone
            ? ("Đã chạy đủ " + mobTurnsMax + "/" + mobTurnsMax + " lượt tìm kiếm Mobile")
            : ("Còn thiếu " + mobTurnsMissing + " lượt tìm kiếm Mobile (đã nhận " + mobTurnsDone + "/" + mobTurnsMax + " lượt)"))
        : "Tài khoản Level 1 — Không có hạn mức Mobile",
      statusBadge: mobMax > 0 ? (mobIsDone ? ("Đủ " + mobTurnsMax + "/" + mobTurnsMax + " lượt") : ("Thiếu " + mobTurnsMissing + " lượt")) : "Hạng Level 1",
      missingLabel: !mobIsDone ? ("Search Mobile (thiếu " + mobTurnsMissing + " lượt)") : "",
      actionType: "START_SEARCH_ONLY",
      actionMode: "mobile"
    },
    {
      key: "readtoearn",
      name: "Đọc báo (Read to Earn)",
      accent: "amber",
      state: rteDone ? "done" : "warn",
      detail: rteDone
        ? ("Đã đọc đủ " + rteArtMax + "/" + rteArtMax + " bài báo hôm nay")
        : ("Còn thiếu " + rteArtMissing + " bài báo chưa đọc (" + rteArtDone + "/" + rteArtMax + " bài)"),
      statusBadge: rteDone ? ("Đủ " + rteArtMax + "/" + rteArtMax + " bài") : ("Thiếu " + rteArtMissing + " bài"),
      missingLabel: !rteDone ? ("Đọc báo (thiếu " + rteArtMissing + " bài)") : "",
      actionType: "DO_READ_TO_EARN"
    },
    {
      key: "checkin",
      name: "Check-In App",
      accent: "cyan",
      state: ciDone ? "done" : (statuses.checkin?.state === "error" ? "error" : "warn"),
      detail: String(ciDetail).replace(/^[\s✅⏳❌⚠️📅💎]+/u, "").trim() || "Kiểm tra điểm danh App",
      statusBadge: ciDone ? (ciEval.webBugged ? "Đã nhận (App)" : "Đã điểm danh") : "Chưa điểm danh",
      missingLabel: !ciDone ? "Check-In App" : "",
      actionType: "DO_CHECK_IN"
    },
    {
      key: "dailyset",
      name: "Daily Set & Thẻ ngày",
      accent: "violet",
      state: dsAllDone ? "done" : "warn",
      detail: dsDetailText,
      statusBadge: dsStatusBadge,
      missingLabel: !dsAllDone ? ("Daily Set (" + dsStatusBadge.toLowerCase() + ")") : "",
      actionType: "DO_DAILY_SET"
    },
    {
      key: "explore",
      name: "Explore on Bing",
      accent: "teal",
      state: exIsDone ? "done" : "warn",
      detail: exTotalCnt > 0
        ? (exIsDone
            ? ("Đã hoàn thành đủ " + exDoneCnt + "/" + exTotalCnt + " chủ đề Explore")
            : ("Còn sót " + pendingExCnt + "/" + exTotalCnt + " chủ đề Explore chưa tìm kiếm"))
        : "Không có thẻ Explore nào đang chờ làm",
      statusBadge: exTotalCnt > 0 ? (exIsDone ? ("Xong " + exDoneCnt + "/" + exTotalCnt + " thẻ") : ("Còn " + pendingExCnt + " thẻ")) : "Không có thẻ",
      missingLabel: !exIsDone ? ("Explore Bing (còn " + pendingExCnt + " thẻ)") : "",
      actionType: "DO_EXPLORE_BING"
    },
    {
      key: "visualsearch",
      name: "Visual Search Streak",
      accent: "indigo",
      isEnabled: vsEnabledFlag,
      state: vsRowDone ? "done" : (statuses.visualsearch?.state === "error" ? "error" : "warn"),
      detail: !vsEnabledFlag
        ? "Tính năng chưa mở trên tài khoản này"
        : (vsDone
            ? ("Đã hoàn thành tìm kiếm ảnh hôm nay (1/1 · Ngày " + vsActiveDay + "/7)")
            : ("Còn sót lượt tìm kiếm ảnh hôm nay (0/1 · Ngày " + vsActiveDay + "/7)")),
      statusBadge: !vsEnabledFlag ? "Chưa mở" : (vsDone ? ("Xong · Ngày " + vsActiveDay + "/7") : "Chưa làm (0/1)"),
      missingLabel: !vsRowDone ? "Visual Search (0/1)" : "",
      actionType: "DO_VISUAL_SEARCH"
    },
    {
      key: "quest",
      name: "Làm Quest (Punchcard)",
      accent: "rose",
      state: questState === "error" ? "error" : "done",
      detail: questDetail || "Đã quét kiểm tra các mốc mở khóa",
      statusBadge: questState === "error" ? "Lỗi kiểm tra" : (questDetail.includes("/") ? questDetail.replace(" nhiệm vụ", "") : "Đã quét mốc"),
      missingLabel: questState === "error" ? "Làm Quest" : "",
      actionType: "DO_QUESTS"
    },
    {
      key: "claim",
      name: "Nhận Thưởng Chờ (Claim)",
      accent: "gold",
      state: claimState,
      detail: claimDetail,
      statusBadge: pendingClaimPts > 0 ? "Còn mục chờ!" : "Đã nhận sạch",
      missingLabel: pendingClaimPts > 0 ? "Nhận thưởng chờ Claim" : "",
      actionType: "DO_CLAIM_POINTS"
    },
    {
      key: "streakperk",
      name: "Bảo vệ Streak & Perk",
      accent: "emerald",
      hasPendingPerk: Boolean(pendingPerk),
      state: spState,
      detail: spDetail,
      statusBadge: spBadge,
      missingLabel: pendingPerk ? "Bật Perk Search" : (spState === "warn" ? "Bảo vệ Streak đang tắt" : ""),
      actionType: "DO_STREAK_PERK"
    }
  ];

  const doneFeaturesCount = features.filter(f => f.state === "done").length;
  const missingFeatures = features.filter(f => f.state !== "done");
  const missingTaskNames = missingFeatures.map(f => f.missingLabel || f.name);

  if (!levelName && !isCrossDomainDesync && vm?.flyoutResult?.levelInfoPromotion?.attributes) {
    const lAttrs = vm.flyoutResult.levelInfoPromotion.attributes;
    const keys = String(lAttrs.level_keys || "").split(";");
    const vals = String(lAttrs.level_values || "").split(";");
    const curIdx = keys.indexOf(String(lAttrs.level || ""));
    if (curIdx >= 0 && vals[curIdx]) {
      levelName = vals[curIdx];
    }
  }

  return {
    levelName,
    accountEmail: searchState.activeAccountEmail || _lastKnownEmail || "",
    doneFeaturesCount,
    totalFeaturesCount: features.length,
    missingCount: missingFeatures.length,
    missingTaskNames,
    catchUpFixedCount: Number(searchState.catchUpFixedCount) || 0,
    catchUpFixedLabels: Array.isArray(searchState.catchUpFixedLabels) ? searchState.catchUpFixedLabels : [],
    isBusy: Boolean(searchState.isRunning || searchState.standaloneTask),
    statusText: searchState.lastStatusText || "",
    streaksSummary,
    features
  };
}

function buildStreaksBreakdownSummary({
  combinedRsc = "",
  vm = null,
  ciEval = null,
  parsedDoneVs = null,
  vsDone = false,
  vsDays = 0,
  vsActiveDay = 1,
  vsPts = 0,
  vsMax = 5,
  dsAllDone = false,
  dsDoneCards = 0,
  dsTotalCards = 3,
  dsMainOnlyPts = 0,
  pendingClaimPts = 0,
  ignoreFlyout = false
} = {}) {
  const flyAttrs = !ignoreFlyout ? (vm?.flyoutResult?.dailyCheckInPromotion?.attributes || {}) : {};

  // 1. 12 Stamps Tracker (chỉ theo dõi tiến độ tem 0..12, không liệt kê điểm)
  let stampsCurrent = 0;
  let stampsTotal = 12;
  if (combinedRsc) {
    const bonusObjs = extractAllJsonObjectsContaining(combinedRsc, "\"streakBonus\"");
    const bObj = bonusObjs.find(o => o && Number.isFinite(Number(o.streakBonus)) && o.activityProgress !== undefined);
    if (bObj) {
      stampsCurrent = parseInt(bObj.activityProgress, 10) || 0;
      stampsTotal = parseInt(bObj.activitiesTotal, 10) || 12;
    }
  }
  if (stampsCurrent === 0 && !ignoreFlyout && flyAttrs) {
    const fProg = parseInt(flyAttrs.activityProgress, 10);
    const fMax = parseInt(flyAttrs.activity_max, 10);
    if (Number.isFinite(fProg) && fProg > 0) stampsCurrent = fProg;
    if (Number.isFinite(fMax) && fMax > 0) stampsTotal = fMax;
  }
  if (stampsCurrent === 0 && !ignoreFlyout && vm?.flyoutResult?.levelInfoPromotion?.attributes?.hva_puzzle_pieces_completed_amount) {
    const hva = parseInt(vm.flyoutResult.levelInfoPromotion.attributes.hva_puzzle_pieces_completed_amount, 10);
    if (Number.isFinite(hva) && hva > 0) stampsCurrent = hva;
  }

  const items = [];

  // Streak 1: Bing Search Streak ("bing")
  const bingRsc = combinedRsc ? parsePartnerStreakFromRsc(combinedRsc, "bing") : null;
  const bingDone = bingRsc
    ? Boolean(bingRsc.isCurrentDayCompleted)
    : Boolean(!ignoreFlyout && String(flyAttrs.partner_bing_completed || "").toLowerCase() === "true");
  const bingEnabled = bingRsc ? Boolean(bingRsc.isEnabled || bingDone) : true;
  const bingDay = Math.min(7, Math.max(1, bingRsc?.currentDay || parseInt(flyAttrs.partner_bing_currentStep, 10) || 1));
  items.push({
    key: "bing",
    name: "Bing Search Streak",
    isEnabled: bingEnabled,
    isCompletedToday: bingDone,
    dayNumber: bingDay,
    totalDays: 7,
    activitiesCompleted: bingDone ? 1 : 0,
    activitiesTotal: 1,
    activityLabel: "Search: " + (bingDone ? "1/1" : "0/1"),
    badgeText: bingDone ? "Đã xong (1/1)" : "Còn sót (0/1)",
    accountingNote: bingDone
      ? "Đã ghi nhận lượt tìm kiếm giữ chuỗi hôm nay"
      : "Cần chạy ít nhất 1 lượt tìm kiếm để giữ chuỗi"
  });

  // Streak 2: Daily Set Streak ("dailyset")
  const dsetRsc = combinedRsc ? parsePartnerStreakFromRsc(combinedRsc, "dailyset") : null;
  const dsetDone = Boolean(
    dsetRsc?.isCurrentDayCompleted ||
    (!ignoreFlyout && String(flyAttrs.partner_dset_completed || "").toLowerCase() === "true") ||
    (!ignoreFlyout && dsTotalCards > 0 && dsAllDone)
  );
  const dsetDay = Math.min(7, Math.max(1, dsetRsc?.currentDay || parseInt(flyAttrs.partner_dset_currentStep, 10) || 1));
  const dsetActDone = !ignoreFlyout && dsTotalCards > 0
    ? dsDoneCards
    : (dsetRsc?.activitiesCompleted || (dsetDone ? (dsetRsc?.activitiesTotal || 3) : 0));
  const dsetActTotal = !ignoreFlyout && dsTotalCards > 0 ? dsTotalCards : (dsetRsc?.activitiesTotal || 3);
  items.push({
    key: "dailyset",
    name: "Daily Set Streak",
    isEnabled: true,
    isCompletedToday: dsetDone,
    dayNumber: dsetDay,
    totalDays: 7,
    activitiesCompleted: dsetActDone,
    activitiesTotal: dsetActTotal,
    activityLabel: "Activity: " + dsetActDone + "/" + dsetActTotal,
    badgeText: dsetDone ? ("Đã xong (" + dsetActDone + "/" + dsetActTotal + ")") : ("Còn sót (" + dsetActDone + "/" + dsetActTotal + ")"),
    accountingNote: dsetDone
      ? "Đã hoàn thành đủ bộ thẻ Daily Set giữ chuỗi"
      : ("Cần làm nốt " + Math.max(1, dsetActTotal - dsetActDone) + " thẻ Daily Set hôm nay")
  });

  // Streak 3: Bing App Streak ("bingapp" / Check-In)
  const appRsc = combinedRsc ? parseCheckInStreakFromRsc(combinedRsc) : null;
  const appDone = Boolean(ciEval?.isDone);
  const appDay = Math.min(7, Math.max(1, Number(appRsc?.currentDay || ciEval?.dayNumber) || 1));
  const webAppCardLagging = Boolean(appDone && appRsc && !appRsc.isCurrentDayCompleted);
  items.push({
    key: "bingapp",
    name: "Bing App Streak",
    isEnabled: true,
    isCompletedToday: appDone,
    dayNumber: appDay,
    totalDays: 7,
    activitiesCompleted: appDone ? 1 : 0,
    activitiesTotal: 1,
    activityLabel: "Check-in: " + (appDone ? (webAppCardLagging ? "1/1 (App)" : "1/1") : "0/1"),
    badgeText: appDone ? (webAppCardLagging ? "Đã nhận (App)" : "Đã xong (1/1)") : "Còn sót (0/1)",
    accountingNote: appDone
      ? (webAppCardLagging
          ? "App đã ghi nhận điểm danh · thẻ Web đang chờ đồng bộ"
          : "Đã ghi nhận điểm danh App hôm nay")
      : "Cần chạy Check-In để không bị sót chuỗi App"
  });

  // Streak 4: Visual Search Streak ("visualsearch")
  const vsEnabled = parsedDoneVs
    ? Boolean(parsedDoneVs.isEnabled || vsDone)
    : (String(flyAttrs.partner_visualsearch_isEnabled || "true").toLowerCase() === "true" || vsDone);
  const vsDayNum = Math.min(7, Math.max(1, parsedDoneVs?.currentDay || vsActiveDay || 1));
  items.push({
    key: "visualsearch",
    name: "Visual Search Streak",
    isEnabled: vsEnabled,
    isCompletedToday: vsDone,
    dayNumber: vsDayNum,
    totalDays: 7,
    activitiesCompleted: vsDone ? 1 : 0,
    activitiesTotal: 1,
    activityLabel: "Activity: " + (vsDone ? "1/1" : "0/1"),
    badgeText: vsDone ? "Đã xong (1/1)" : (vsEnabled ? "Còn sót (0/1)" : "Chưa mở"),
    accountingNote: vsDone
      ? "Đã hoàn thành tìm kiếm hình ảnh hôm nay"
      : (vsEnabled ? "Cần chạy Visual Search để không sót chuỗi ảnh" : "Tính năng chưa kích hoạt trên tài khoản")
  });

  // Optional Streaks: Edge / Outlook (chỉ hiện nếu đang bật trên tài khoản, không hiện điểm)
  const optionalStreaks = [
    { partner: "edge", title: "Edge Browsing Streak", unit: "Minutes" },
    { partner: "outlook", title: "Outlook Email Streak", unit: "Email" }
  ];
  for (const opt of optionalStreaks) {
    const optRsc = combinedRsc ? parsePartnerStreakFromRsc(combinedRsc, opt.partner) : null;
    if (!optRsc || (!optRsc.isEnabled && !optRsc.isCurrentDayCompleted)) continue;
    const optDone = Boolean(optRsc.isCurrentDayCompleted);
    const optDay = Math.min(7, Math.max(1, optRsc.currentDay || 1));
    items.push({
      key: opt.partner,
      name: opt.title,
      isEnabled: true,
      isCompletedToday: optDone,
      dayNumber: optDay,
      totalDays: 7,
      activitiesCompleted: optRsc.activitiesCompleted || 0,
      activitiesTotal: optRsc.activitiesTotal || 1,
      activityLabel: opt.unit + ": " + (optRsc.activitiesCompleted || 0) + "/" + (optRsc.activitiesTotal || 1),
      badgeText: optDone ? "Đã xong" : "Còn sót",
      accountingNote: optDone ? "Đã hoàn thành trong ngày" : ("Chưa hoàn thành chuỗi " + opt.title)
    });
  }

  const classicStreak = parseClassicDailyStreakInfo(vm, dsetDone, combinedRsc, ignoreFlyout);
  const enabledCoreItems = items.filter(i => i.isEnabled !== false);

  return {
    dailyStreakDays: classicStreak.streakDays || 0,
    bonusStamps: {
      current: stampsCurrent,
      total: stampsTotal
    },
    streaksDoneCount: enabledCoreItems.filter(i => i.isCompletedToday).length,
    streaksTotalCount: enabledCoreItems.length,
    items
  };
}

let _bgInitPromise = null;
function ensureBackgroundReady() {
  if (!_bgInitPromise) {
    _bgInitPromise = (async () => {
      try {
        await loadSettings();
      } catch (err) {
        console.warn("[BingAutoSearch] Startup loadSettings error:", err);
      }
      await disableMobileUA().catch(() => {});
      await disableBingAppUA().catch(() => {});
      await tryRecoverSearch().catch(() => {});
    })();
  }
  return withPromiseTimeout(_bgInitPromise, 1800, null);
}

chrome.runtime.onMessage.addListener((item, index, sendResponse) => {
  if (!item || !item.type) {
    sendResponse({ success: false });
    return false;
  }
  switch (item.type) {
    case "START_SEARCH":
      ensureBackgroundReady().then(() => {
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
      });
      return true;
    case "START_SEARCH_ONLY":
      ensureBackgroundReady().then(() => {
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
      });
      return true;
    case "RUN_CATCH_UP_ALL":
      ensureBackgroundReady().then(() => {
        startSearch({
          catchUpOnly: true,
          silentDoneTab: Boolean(item.silentDoneTab)
        });
        sendResponse({
          success: true
        });
      });
      return true;
    case "STOP_SEARCH":
      stopAllTasks().then(() => {
        sendResponse({
          success: true
        });
      });
      return true;
    case "GET_STATUS":
      ensureBackgroundReady().then(() => {
        sendResponse(getPublicStatusPayload());
      });
      return true;
    case "SYNC_REWARDS_OVERVIEW":
      ensureBackgroundReady()
        .then(() => fetchRewardsQuickOverview(Boolean(item.force)))
        .then(payload => {
          sendResponse(payload);
        })
        .catch(() => {
          sendResponse(getPublicStatusPayload());
        });
      return true;
    case "UPDATE_SETTINGS":
      ensureBackgroundReady().then(() => {
        searchState.settings = {
          ...searchState.settings,
          ...item.settings
        };
        saveSettings();
        sendResponse({
          success: true
        });
      });
      return true;
    case "RESET_KEYWORDS":
      ensureBackgroundReady()
        .then(() => resetKeywords())
        .then(() => sendResponse({ success: true }))
        .catch(() => sendResponse({ success: false }));
      return true;
    case "CLEAR_CACHE":
      clearBingSession().then(() => sendResponse({
        success: true
      })).catch(() => sendResponse({ success: false }));
      return true;
    case "GET_ACCOUNT_AGE":
      (async () => {
        try {
          let tempVal = _cachedAccountAge;
          if (tempVal === null && _lastKnownToken) {
            tempVal = await withPromiseTimeout(getAccountAge(_lastKnownToken, _lastKnownEmail), 6500, null);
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
      ensureBackgroundReady()
        .then(() => runStandaloneCheckIn())
        .then(res => sendResponse(res))
        .catch(err => sendResponse({ success: false, message: err.message }));
      return true;
    case "DO_READ_TO_EARN":
      ensureBackgroundReady()
        .then(() => runStandaloneReadToEarn())
        .then(res => sendResponse(res))
        .catch(err => sendResponse({ success: false, message: err.message }));
      return true;
    case "DO_DAILY_SET":
      ensureBackgroundReady()
        .then(() => runStandaloneDailySet())
        .then(res => sendResponse(res))
        .catch(err => sendResponse({ success: false, message: err.message }));
      return true;
    case "DO_QUESTS":
      ensureBackgroundReady()
        .then(() => runStandaloneQuests())
        .then(res => sendResponse(res))
        .catch(err => sendResponse({ success: false, message: err.message }));
      return true;
    case "DO_EXPLORE_BING":
      ensureBackgroundReady()
        .then(() => runStandaloneExploreBing())
        .then(res => sendResponse(res))
        .catch(err => sendResponse({ success: false, message: err.message }));
      return true;
    case "DO_STREAK_PERK":
      ensureBackgroundReady()
        .then(() => runStandaloneStreakPerk())
        .then(res => sendResponse(res))
        .catch(err => sendResponse({ success: false, message: err.message }));
      return true;
    case "DO_CLAIM_POINTS":
      ensureBackgroundReady()
        .then(() => runStandaloneClaimPoints())
        .then(res => sendResponse(res))
        .catch(err => sendResponse({ success: false, message: err.message }));
      return true;
    case "GET_VISUAL_SEARCH_STATUS":
      ensureBackgroundReady()
        .then(() => fetchVisualSearchStreakStatus())
        .then(vsStatus => {
          sendResponse(vsStatus);
        })
        .catch(err => {
          sendResponse({
            isCurrentDayCompleted: false,
            error: err.message
          });
        });
      return true;
    case "GET_DONE_SUMMARY":
      ensureBackgroundReady()
        .then(() => withPromiseTimeout(fetchFullDoneSummary(Boolean(item.force)), 12000, null))
        .then(summary => {
          if (summary && Array.isArray(summary.features)) {
            sendResponse(summary);
          } else {
            sendResponse({
              error: "timeout",
              features: []
            });
          }
        })
        .catch(err => {
          sendResponse({
            error: err.message,
            features: []
          });
        });
      return true;
    case "DO_VISUAL_SEARCH":
      ensureBackgroundReady()
        .then(() =>
          runStandaloneVisualSearch({
            mode: item.mode,
            imageUrl: item.imageUrl,
            imageDataUrl: item.imageDataUrl,
            fileName: item.fileName
          })
        )
        .then(res => {
          sendResponse(res);
        })
        .catch(err => {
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
      return false;
  }
  return false;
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
ensureBackgroundReady();
chrome.runtime.onStartup.addListener(() => {
  console.log("[BingAutoSearch] Browser Started - onStartup Triggered!");
  clearSearchBackup();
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




