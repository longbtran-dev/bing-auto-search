(() => {
  'use strict';

  const isBingSearchPage = location.hostname.includes("bing.com") && location.pathname.includes("/search");
  if (isBingSearchPage) {
    function removeBingAppBanners() {
      const bannerElements = document.querySelectorAll("#bnp_container, #bnp_btn_accept, .bnp_container, .b_appBanner, #mobileappbanner, .app-banner, [data-appbanner], .bnp_ttc_cont, .b_footer_content .b_appbnr, .bnp_bop_cta");
      bannerElements.forEach(el => {
        el.remove();
        console.log("[BingAutoSearch] 🚫 Removed app banner element");
      });
      const bannerContainer = document.querySelector("#bnp_container, .bnp_container, .b_appBanner, #mobileappbanner");
      if (bannerContainer) {
        const dismissBtn = bannerContainer.querySelector("a, button, span");
        if (dismissBtn) {
          dismissBtn.click();
          console.log("[BingAutoSearch] 🚫 Dismissed app banner via click");
        }
      }
      return bannerElements.length > 0;
    }
    removeBingAppBanners();
    setTimeout(removeBingAppBanners, 1500);
    setTimeout(removeBingAppBanners, 4000);
    const bannerObserver = new MutationObserver(() => removeBingAppBanners());
    bannerObserver.observe(document.body || document.documentElement, {
      childList: true,
      subtree: true
    });
    setTimeout(() => bannerObserver.disconnect(), 15000);
  }
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (!request || !request.action) {
      return false;
    }
    switch (request.action) {
      case "GET_USER_AGENT":
        {
          const uaResponse = {
            result: navigator.userAgent
          };
          sendResponse(uaResponse);
          break;
        }
      case "SCROLL_PAGE":
        {
          try {
            const maxScrollHeight = Math.min(document.body.scrollHeight, 2000);
            const totalSteps = 2 + Math.floor(Math.random() * 3);
            let currentStep = 0;
            function scrollStep() {
              if (currentStep < totalSteps) {
                window.scrollTo({
                  top: Math.floor(maxScrollHeight / totalSteps * (currentStep + 1)) + Math.floor(Math.random() * 80) - 40,
                  behavior: "smooth"
                });
                currentStep++;
                setTimeout(scrollStep, 600 + Math.floor(Math.random() * 800));
              }
            }
            scrollStep();
            sendResponse({
              result: true
            });
          } catch (err) {
            const errResponse = {
              result: false,
              error: err.message
            };
            sendResponse(errResponse);
          }
          break;
        }
      case "SCROLL_PAGE_ADVANCED":
        {
          try {
            const maxScrollHeight = Math.min(document.body.scrollHeight, 2000);
            const totalSteps = 2 + Math.floor(Math.random() * 4);
            let currentStep = 0;
            function scrollStep() {
              if (currentStep < totalSteps) {
                const targetY = Math.floor(maxScrollHeight / totalSteps * (currentStep + 1)) + Math.floor(Math.random() * 100) - 50;
                window.scrollTo({
                  top: Math.max(0, targetY),
                  behavior: "smooth"
                });
                currentStep++;
                setTimeout(scrollStep, 600 + Math.floor(Math.random() * 800));
              } else if (Math.random() > 0.5) {
                setTimeout(() => {
                  window.scrollTo({
                    top: Math.floor(Math.random() * 500),
                    behavior: "smooth"
                  });
                }, 500 + Math.floor(Math.random() * 500));
              }
            }
            scrollStep();
            sendResponse({
              result: true
            });
          } catch (err) {
            const errResponse = {
              result: false,
              error: err.message
            };
            sendResponse(errResponse);
          }
          break;
        }
      case "CHECK_LOGIN_STATUS":
        {
          try {
            const hostname = window.location.hostname;
            const pathname = window.location.pathname;
            if (hostname.includes("bing.com") && (pathname.includes("/fd") || pathname.includes("/Passport"))) {
              sendResponse({
                result: false
              });
              break;
            }
            if (pathname.includes("/Abuse") || pathname.includes("/abuse")) {
              sendResponse({
                result: "ABUSE_LOCKED"
              });
              break;
            }
            if (hostname.includes("login.live.com") || hostname.includes("login.microsoftonline.com") || hostname.includes("login.microsoft.com")) {
              let cancelOrSkipBtn = document.querySelector("#idBtn_Back, #cancelLink, #CancelLinkButton, a[name=\"Cancel\"], #btnAskLater");
              if (!cancelOrSkipBtn) {
                const buttonsAndLinks = Array.from(document.querySelectorAll("button, a, input[type=\"button\"], input[type=\"submit\"]"));
                const skipKeywords = ["hủy", "cancel", "bỏ qua", "để sau", "không, cảm ơn", "no thanks", "skip", "not now"];
                cancelOrSkipBtn = buttonsAndLinks.find(el => {
                  const text = (el.innerText || el.value || "").toLowerCase().trim();
                  return skipKeywords.some(kw => text === kw || text.includes(kw));
                });
              }
              if (cancelOrSkipBtn) {
                cancelOrSkipBtn.click();
              } else if (pathname.includes("/fido/create")) {
                window.location.href = "https://www.bing.com/";
                sendResponse({
                  result: true
                });
                break;
              }
              sendResponse({
                result: false
              });
              break;
            }
            if (hostname.includes("bing.com") && (pathname === "/" || pathname === "")) {
              sendResponse({
                result: true
              });
              break;
            }
            sendResponse({
              result: false
            });
          } catch (err) {
            const errResponse = {
              result: false,
              error: err.message
            };
            sendResponse(errResponse);
          }
          break;
        }
      case "GET_RESULT_COORDS":
        {
          try {
            const algoResults = document.querySelectorAll("#b_results > li.b_algo, .b_algo, #b_results .b_algo");
            const candidateLinks = [];
            const seenHrefs = new Set();
            for (let i = 0; i < algoResults.length && candidateLinks.length < 3; i++) {
              const linkEl = algoResults[i].querySelector("h2 a") || algoResults[i].querySelector(".b_title a") || algoResults[i].querySelector("a[href]");
              if (linkEl && linkEl.href && !seenHrefs.has(linkEl.href)) {
                seenHrefs.add(linkEl.href);
                candidateLinks.push(linkEl);
              }
            }
            if (candidateLinks.length > 0) {
              const chosenLink = candidateLinks[Math.floor(Math.random() * candidateLinks.length)];
              const scrollOpts = {
                behavior: "instant",
                block: "center"
              };
              chosenLink.scrollIntoView(scrollOpts);
              setTimeout(() => {
                const rect = chosenLink.getBoundingClientRect();
                sendResponse({
                  result: {
                    title: (chosenLink.textContent || "").substring(0, 60),
                    x: Math.round(rect.left + rect.width / 2),
                    y: Math.round(rect.top + rect.height / 2)
                  }
                });
              }, 400);
              return true;
            } else {
              sendResponse({
                result: null
              });
            }
          } catch (err) {
            sendResponse({
              result: null
            });
          }
          break;
        }
      case "JS_CLICK_RESULT":
        {
          try {
            const algoResults = document.querySelectorAll("#b_results > li.b_algo, .b_algo, #b_results .b_algo");
            const seenHrefs = new Set();
            for (let i = 0; i < algoResults.length && seenHrefs.size < 3; i++) {
              const linkEl = algoResults[i].querySelector("h2 a") || algoResults[i].querySelector(".b_title a") || algoResults[i].querySelector("a[href]");
              if (linkEl && linkEl.href && !seenHrefs.has(linkEl.href)) {
                seenHrefs.add(linkEl.href);
                console.log("[BingAutoSearch] 🔗 JS fallback click: \"" + linkEl.textContent?.substring(0, 40) + "\"");
                linkEl.click();
                sendResponse({
                  result: true
                });
                return;
              }
            }
            sendResponse({
              result: false
            });
          } catch (err) {
            sendResponse({
              result: false
            });
          }
          break;
        }
      case "GET_SEARCH_COORDS":
        {
          try {
            const isHidden = document.hidden;
            const viewportW = window.innerWidth || 1024;
            const viewportH = window.innerHeight || 768;
            const searchInput = document.querySelector("#sb_form_q") || document.querySelector("input[name=\"q\"]");
            if (!searchInput) {
              sendResponse({
                result: null
              });
              break;
            }
            const inputRect = searchInput.getBoundingClientRect();
            const searchBtn = document.querySelector("#search_icon") || document.querySelector("#sb_form_go");
            const btnRect = searchBtn ? searchBtn.getBoundingClientRect() : null;
            sendResponse({
              result: {
                isHidden: isHidden,
                w: viewportW,
                h: viewportH,
                inputX: inputRect.left + inputRect.width / 2 + (Math.random() * 20 - 10),
                inputY: inputRect.top + inputRect.height / 2 + (Math.random() * 6 - 3),
                hasBtn: !!btnRect,
                btnX: btnRect ? btnRect.left + btnRect.width / 2 + (Math.random() * 10 - 5) : 0,
                btnY: btnRect ? btnRect.top + btnRect.height / 2 + (Math.random() * 6 - 3) : 0
              }
            });
          } catch (err) {
            const errResponse = {
              result: null,
              error: err.message
            };
            sendResponse(errResponse);
          }
          break;
        }
      case "FOCUS_SEARCH_INPUT":
        {
          try {
            const searchInput = document.querySelector("#sb_form_q") || document.querySelector("input[name=\"q\"]");
            if (searchInput) {
              searchInput.focus();
            }
            sendResponse({
              result: true
            });
          } catch (err) {
            const errResponse = {
              result: false,
              error: err.message
            };
            sendResponse(errResponse);
          }
          break;
        }
      case "SUBMIT_FAKE_FORM":
        {
          try {
            const targetUrl = request.url;
            const fakeForm = document.createElement("form");
            fakeForm.action = "/search";
            fakeForm.method = "GET";
            fakeForm.style.display = "none";
            const parsedUrl = new URL(targetUrl);
            parsedUrl.searchParams.forEach((paramVal, paramKey) => {
              const hiddenInput = document.createElement("input");
              hiddenInput.type = "hidden";
              hiddenInput.name = paramKey;
              hiddenInput.value = paramVal;
              fakeForm.appendChild(hiddenInput);
            });
            document.body.appendChild(fakeForm);
            fakeForm.submit();
            sendResponse({
              result: true
            });
          } catch (err) {
            const errResponse = {
              result: false,
              error: err.message
            };
            sendResponse(errResponse);
          }
          break;
        }
      case "CHECK_SEARCH_NAVIGATED":
        {
          try {
            const currentHref = window.location.href;
            const hasNavigated = currentHref.includes("/search?") && (currentHref.includes("&q=") || currentHref.includes("?q="));
            const navResponse = {
              result: hasNavigated
            };
            sendResponse(navResponse);
          } catch (err) {
            const errResponse = {
              result: false,
              error: err.message
            };
            sendResponse(errResponse);
          }
          break;
        }
      case "DETECT_RANK":
        {
          try {
            const bodyText = document.body.innerText.toLowerCase();
            if (bodyText.includes("has been suspended") || bodyText.includes("đã bị tạm ngưng") || bodyText.includes("suspended")) {
              if (document.querySelector("h1")?.innerText?.toLowerCase()?.includes("suspended") || bodyText.includes("account has been suspended") || bodyText.includes("vi phạm thỏa thuận dịch vụ")) {
                sendResponse({
                  result: "BANNED"
                });
                break;
              }
            }
            if (window.location.pathname.includes("/Abuse") || window.location.pathname.includes("/abuse") || bodyText.includes("đã bị khóa") || bodyText.includes("has been locked") || bodyText.includes("chứng minh mình là người thật") || bodyText.includes("prove you are a real person")) {
              sendResponse({
                result: "ABUSE_LOCKED"
              });
              break;
            }
            if (window.location.pathname.includes("/welcome") || bodyText.includes("start earning") && bodyText.includes("sign in") && bodyText.includes("getting started")) {
              sendResponse({
                result: "NOT_LOGGED_IN"
              });
              break;
            }
            const badgeEl = document.querySelector("[class*=\"rewardsLevelBadge\"], [class*=\"rewardsGoldBadge\"], [class*=\"rewardsSilverBadge\"]");
            if (badgeEl) {
              const badgeText = badgeEl.innerText.trim().toLowerCase();
              if (badgeText.includes("gold") || badgeText.includes("silver") || badgeText.includes("vàng") || badgeText.includes("bạc")) {
                sendResponse({
                  result: 2
                });
                break;
              }
              if (badgeText.includes("member") || badgeText.includes("thành viên")) {
                sendResponse({
                  result: 1
                });
                break;
              }
            }
            const allElements = document.querySelectorAll("span, p, div, a, h1, h2, h3, h4, h5, h6, [class*=\"badge\"], [class*=\"level\"]");
            for (let el of allElements) {
              const elText = el.innerText.trim().toLowerCase();
              const isLevel2 = ["silver", "gold", "level 2", "level2", "bạc", "vàng", "gold member", "silver member"].includes(elText) || elText.length < 30 && (elText.includes("gold") || elText.includes("silver") || elText.includes("vàng") || elText.includes("bạc") || elText.includes("level 2") || elText.includes("cấp 2"));
              if (isLevel2 && !elText.includes("progress")) {
                sendResponse({
                  result: 2
                });
                return;
              }
              const isLevel1 = ["member", "level 1", "level1", "cấp 1", "level 1 member", "thành viên"].includes(elText) || elText.length < 30 && (elText.includes("level 1") || elText.includes("cấp 1") || elText.includes("member") || elText.includes("thành viên"));
              if (isLevel1 && !elText.includes("progress")) {
                sendResponse({
                  result: 1
                });
                return;
              }
            }
            const profileContainer = document.querySelector(".m-dashboard-profile") || document.querySelector(".profile-info-container") || document.querySelector("div[id*=\"profile\"], div[class*=\"profile\"]");
            if (profileContainer) {
              const profileText = profileContainer.innerText.toLowerCase();
              if (profileText.includes("gold") || profileText.includes("silver") || profileText.includes("vàng") || profileText.includes("bạc") || profileText.includes("cập 2")) {
                sendResponse({
                  result: 2
                });
                break;
              }
            }
            sendResponse({
              result: 0
            });
          } catch (err) {
            const errResponse = {
              result: 0,
              error: err.message
            };
            sendResponse(errResponse);
          }
          break;
        }
      case "CHECK_DASHBOARD_LOADED":
        {
          try {
            const expectedUrl = request.expectedUrl || "";
            const attempt = request.attempt || 0;
            const hostname = window.location.hostname;
            if (hostname.includes("login.live.com") || hostname.includes("login.microsoftonline.com")) {
              sendResponse({
                result: {
                  status: "waiting"
                }
              });
              break;
            }
            const expectsEarn = expectedUrl.includes("/earn");
            if (expectsEarn && attempt >= 4 && (window.location.pathname === "/dashboard" || window.location.pathname === "/")) {
              sendResponse({
                result: {
                  status: "skip"
                }
              });
              break;
            }
            const expectsDashboard = expectedUrl.includes("/dashboard");
            const isOldUI = expectsDashboard && document.querySelector("#dailyset, #moreactivities, mee-card") !== null && !window.location.pathname.includes("/earn");
            if (document.body) {
              const bodyText = document.body.innerText.toLowerCase();
              if (bodyText.includes("has been suspended") || bodyText.includes("đã bị tạm ngưng") || bodyText.includes("suspended")) {
                if (document.querySelector("h1")?.innerText?.toLowerCase()?.includes("suspended") || bodyText.includes("account has been suspended") || bodyText.includes("vi phạm thỏa thuận dịch vụ")) {
                  sendResponse({
                    result: {
                      status: "BANNED"
                    }
                  });
                  break;
                }
              }
              if (window.location.pathname.includes("/Abuse") || window.location.pathname.includes("/abuse") || bodyText.includes("đã bị khóa") || bodyText.includes("has been locked") || bodyText.includes("chứng minh mình là người thật") || bodyText.includes("prove you are a real person")) {
                sendResponse({
                  result: {
                    status: "ABUSE_LOCKED"
                  }
                });
                break;
              }
              if (window.location.pathname.includes("/welcome") || bodyText.includes("start earning") && bodyText.includes("sign in") && bodyText.includes("getting started") || bodyText.includes("sign in") && !document.querySelector("[data-bi-id*=\"rewards\"]") && hostname.includes("rewards")) {
                const notLoggedInStatus = {
                  status: "NOT_LOGGED_IN"
                };
                const notLoggedInRes = {
                  result: notLoggedInStatus
                };
                sendResponse(notLoggedInRes);
                break;
              }
              if (bodyText.includes("you will be redirected") || bodyText.includes("liên kết này không hoạt động") || bodyText.includes("không tìm thấy")) {
                sendResponse({
                  result: {
                    status: "skip"
                  }
                });
                break;
              }
            }
            const hasRewardCards = document.querySelectorAll("a[href*=\"search?q=\"], a[href*=\"filters=\"], a.CardRewards, a.ds-card-sec, mee-card a[href], .c-card a[href]").length > 0;
            const hasDashboardSections = attempt >= 5 && (document.querySelector("#dailyset") !== null || document.querySelector("#moreactivities") !== null || document.querySelector(".group.a") !== null);
            const isQuestPageLoaded = window.location.pathname.includes("/earn/quest/") && (document.querySelector("main") || document.querySelector("h1") || document.querySelector("h2"));
            if (hasRewardCards || hasDashboardSections || isQuestPageLoaded) {
              sendResponse({
                result: {
                  status: "loaded",
                  isOldUI: isOldUI
                }
              });
            } else {
              sendResponse({
                result: {
                  status: "waiting"
                }
              });
            }
          } catch (err) {
            sendResponse({
              result: {
                status: "waiting"
              },
              error: err.message
            });
          }
          break;
        }
      case "CHECK_DASHBOARD_LOADED_SIMPLE":
        {
          try {
            const expectedUrl = request.expectedUrl || "";
            const attempt = request.attempt || 0;
            const hostname = window.location.hostname;
            if (hostname.includes("login.live.com") || hostname.includes("login.microsoftonline.com")) {
              sendResponse({
                result: false
              });
              break;
            }
            const expectsEarn = expectedUrl.includes("/earn");
            if (expectsEarn && attempt >= 4 && (window.location.pathname === "/dashboard" || window.location.pathname === "/")) {
              sendResponse({
                result: "skip"
              });
              break;
            }
            if (document.body && (document.body.innerText.includes("You will be redirected") || document.body.innerText.includes("Liên kết này không hoạt động") || document.body.innerText.includes("không tìm thấy"))) {
              const skipRes = {
                result: "skip"
              };
              sendResponse(skipRes);
              break;
            }
            const hasRewardCards = document.querySelectorAll("a[href*=\"search?q=\"], a[href*=\"filters=\"], a.CardRewards, a.ds-card-sec, mee-card a[href], .c-card a[href]").length > 0;
            const hasDashboardSections = attempt >= 4 && (document.querySelector("#dailyset") !== null || document.querySelector("#moreactivities") !== null || document.querySelector(".group.a") !== null);
            const isQuestPageLoaded = window.location.pathname.includes("/earn/quest/") && (document.querySelector("main") || document.querySelector("h1") || document.querySelector("h2"));
            sendResponse({
              result: hasRewardCards || hasDashboardSections || isQuestPageLoaded
            });
          } catch (err) {
            const errResponse = {
              result: false,
              error: err.message
            };
            sendResponse(errResponse);
          }
          break;
        }
      case "EXPAND_HIDDEN_DRAWERS":
        {
          try {
            const collapsedDrawers = Array.from(document.querySelectorAll("button[aria-expanded=\"false\"]")).filter(btn => {
              const label = (btn.getAttribute("aria-label") || btn.innerText || "").toLowerCase();
              return label.includes("daily set") || label.includes("activity") || label.includes("progress") || label.includes("achievement");
            });
            collapsedDrawers.forEach(btn => {
              btn.dispatchEvent(new MouseEvent("mousedown", {
                bubbles: true,
                cancelable: true
              }));
              btn.dispatchEvent(new MouseEvent("mouseup", {
                bubbles: true,
                cancelable: true
              }));
              btn.click();
            });
            const expandRes = {
              result: collapsedDrawers.length
            };
            sendResponse(expandRes);
          } catch (err) {
            const errResponse = {
              result: 0,
              error: err.message
            };
            sendResponse(errResponse);
          }
          break;
        }
      case "SCAN_AND_CLICK_TASKS":
        {
          try {
            const allLinks = Array.from(document.querySelectorAll("a[href]"));
            const taskCandidates = [];
            const questUrls = [];
            allLinks.forEach(linkEl => {
              const hrefLower = linkEl.href.toLowerCase();
              if (hrefLower === "https://www.bing.com/" || hrefLower === "https://bing.com/" || hrefLower.startsWith("javascript:")) {
                return;
              }
              if (hrefLower === "https://rewards.bing.com/" || hrefLower === "https://rewards.bing.com/dashboard" || hrefLower === "https://rewards.bing.com/earn") {
                return;
              }
              if ((hrefLower.includes("rewards.bing.com/#") || hrefLower.includes("rewards.bing.com/?")) && !hrefLower.includes("search?q=")) {
                return;
              }
              if (hrefLower.includes("microsoft-edge:")) {
                return;
              }
              if (linkEl.disabled || linkEl.getAttribute("aria-disabled") === "true" || linkEl.getAttribute("data-disabled") === "true") {
                return;
              }
              let cardContainer = linkEl.closest("mee-card, .c-card, a.ds-card-sec, a.CardRewards, [class*=\"card\" i], [class*=\"promo\" i]");
              if (window.location.pathname.includes("/earn/quest/")) {
                cardContainer = linkEl.closest(".flex-row") || linkEl.parentElement || linkEl;
                const hasLockIcon = cardContainer.querySelector("svg path[d*=\"M5 3.5a3 3\"], [aria-label*=\"locked\" i], [aria-label*=\"khóa\" i]");
                if (hasLockIcon) {
                  return;
                }
              } else {
                cardContainer = cardContainer || linkEl;
              }
              if (hrefLower.includes("/earn/quest/")) {
                const cardText = cardContainer.innerText || "";
                if (cardText.includes("Get started with Rewards") || cardText.includes("Welcome") || cardText.includes("Bắt đầu với Rewards")) {
                  return;
                }
                const isQuestDone = cardContainer.querySelector(".mee-icon-SkypeCircleCheck, .mee-icon-CheckMedium, .c-icon.c-action-success, [class*=\"SkypeCircleCheck\"], .bg-statusSuccessBg3, .bg-statusSuccessRewardsBg, [class*=\"statusSuccess\"]") || cardText && (cardText.includes("Completed") || cardText.match(/\d+\/\d+ tasks/)?.[0]?.match(/(\d+)\/\1/));
                if (!isQuestDone) {
                  questUrls.push(linkEl.href);
                }
                return;
              }
              const isInsideDailyOrActivities = linkEl.closest("#dailyset, #moreactivities") !== null;
              const isTaskCard = cardContainer !== linkEl || isInsideDailyOrActivities || (linkEl.className || "").toLowerCase().includes("card") || (linkEl.className || "").includes("CardRewards") || (linkEl.className || "").includes("ds-card-sec") || hrefLower.includes("search?q=") || hrefLower.includes("filters=");
              if (!isTaskCard) {
                return;
              }
              const excludedPaths = ["rewards.bing.com/dashboard", "rewards.bing.com/earn", "/redeem", "/about", "/status", "/badges", "/history", "/refer", "/invite", "rnoreward=1", "givewith", "bing.com/give", "/goal", "twitter.com", "x.com", "facebook.com", "support.microsoft", "/redeem/checkout", "/redeem/shop", "/redeem/vn/shop", "redeemsupport", "rwgbopen", "levelbenefit"];
              if (excludedPaths.some(excluded => hrefLower.includes(excluded)) && !hrefLower.includes("search?q=") && !hrefLower.includes("filters=") && !hrefLower.includes("referandearn")) {
                return;
              }
              const cardText = cardContainer.innerText || "";
              const isCompleted = cardContainer.querySelector(".mee-icon-SkypeCircleCheck, .mee-icon-CheckMedium, .c-icon.c-action-success, [class*=\"SkypeCircleCheck\"], .bg-statusSuccessBg3, .bg-statusSuccessRewardsBg, [class*=\"statusSuccess\"], [aria-label*=\"Completed\" i], [aria-label*=\"Hoàn thành\" i]") || cardText.includes("Completed") || cardText.includes("Hoàn thành") || cardText.includes("Đã xong");
              if (!isCompleted) {
                taskCandidates.push(linkEl);
              }
            });
            const uniqueTasks = [];
            const seenTaskHrefs = new Set();
            for (const taskLink of taskCandidates) {
              if (!seenTaskHrefs.has(taskLink.href)) {
                seenTaskHrefs.add(taskLink.href);
                uniqueTasks.push(taskLink);
              }
            }
            const uniqueQuests = Array.from(new Set(questUrls));
            uniqueTasks.forEach((taskLink, idx) => {
              setTimeout(() => {
                if (taskLink.target !== "_blank") {
                  taskLink.target = "_blank";
                }
                taskLink.dispatchEvent(new MouseEvent("mousedown", {
                  bubbles: true,
                  cancelable: true
                }));
                taskLink.dispatchEvent(new MouseEvent("mouseup", {
                  bubbles: true,
                  cancelable: true
                }));
                taskLink.click();
              }, idx * 800);
            });
            const scanData = {
              clicked: uniqueTasks.length,
              quests: uniqueQuests,
              taskUrls: uniqueTasks.map(el => el.href)
            };
            const scanRes = {
              result: scanData
            };
            sendResponse(scanRes);
          } catch (err) {
            const errResponse = {
              result: {
                clicked: 0,
                quests: [],
                taskUrls: []
              },
              error: err.message
            };
            sendResponse(errResponse);
          }
          break;
        }
      case "SCAN_AND_CLICK_REMAINING":
        {
          try {
            const allLinks = Array.from(document.querySelectorAll("a[href]"));
            const taskCandidates = [];
            allLinks.forEach(linkEl => {
              const hrefLower = linkEl.href.toLowerCase();
              if (hrefLower === "https://www.bing.com/" || hrefLower === "https://bing.com/" || hrefLower.startsWith("javascript:")) {
                return;
              }
              if (hrefLower === "https://rewards.bing.com/" || hrefLower === "https://rewards.bing.com/dashboard" || hrefLower === "https://rewards.bing.com/earn") {
                return;
              }
              if ((hrefLower.includes("rewards.bing.com/#") || hrefLower.includes("rewards.bing.com/?")) && !hrefLower.includes("search?q=")) {
                return;
              }
              if (hrefLower.includes("microsoft-edge:")) {
                return;
              }
              const cardContainer = linkEl.closest("mee-card, .c-card, a.ds-card-sec, a.CardRewards, [class*=\"card\" i], [class*=\"promo\" i]") || linkEl;
              const isInsideDailyOrActivities = linkEl.closest("#dailyset, #moreactivities") !== null;
              const isTaskCard = cardContainer !== linkEl || isInsideDailyOrActivities || (linkEl.className || "").toLowerCase().includes("card") || (linkEl.className || "").includes("CardRewards") || (linkEl.className || "").includes("ds-card-sec") || hrefLower.includes("search?q=") || hrefLower.includes("filters=");
              if (!isTaskCard) {
                return;
              }
              const excludedPaths = ["rewards.bing.com/dashboard", "rewards.bing.com/earn", "/redeem", "/about", "/status", "/badges", "/history", "/refer", "/invite", "rnoreward=1", "givewith", "bing.com/give", "/goal", "twitter.com", "x.com", "facebook.com", "support.microsoft", "/redeem/checkout", "/redeem/shop", "/redeem/vn/shop", "redeemsupport", "rwgbopen", "levelbenefit"];
              if (excludedPaths.some(excluded => hrefLower.includes(excluded)) && !hrefLower.includes("search?q=") && !hrefLower.includes("filters=") && !hrefLower.includes("referandearn")) {
                return;
              }
              const cardText = cardContainer.innerText || "";
              const isCompleted = cardContainer.querySelector(".mee-icon-SkypeCircleCheck, .mee-icon-CheckMedium, .c-icon.c-action-success, [class*=\"SkypeCircleCheck\"], .bg-statusSuccessBg3, .bg-statusSuccessRewardsBg, [class*=\"statusSuccess\"], [aria-label*=\"Completed\" i], [aria-label*=\"Hoàn thành\" i]") || cardText.includes("Completed") || cardText.includes("Hoàn thành") || cardText.includes("Đã xong");
              if (!isCompleted) {
                taskCandidates.push(linkEl);
              }
            });
            const uniqueTasks = [];
            const seenTaskHrefs = new Set();
            for (const taskLink of taskCandidates) {
              if (!seenTaskHrefs.has(taskLink.href)) {
                seenTaskHrefs.add(taskLink.href);
                uniqueTasks.push(taskLink);
              }
            }
            uniqueTasks.forEach((taskLink, idx) => {
              setTimeout(() => {
                if (taskLink.target !== "_blank") {
                  taskLink.target = "_blank";
                }
                taskLink.dispatchEvent(new MouseEvent("mousedown", {
                  bubbles: true,
                  cancelable: true
                }));
                taskLink.dispatchEvent(new MouseEvent("mouseup", {
                  bubbles: true,
                  cancelable: true
                }));
                taskLink.click();
              }, idx * 800);
            });
            const remainingRes = {
              result: uniqueTasks.length,
              taskUrls: uniqueTasks.map(el => el.href)
            };
            sendResponse(remainingRes);
          } catch (err) {
            const errResponse = {
              result: 0,
              taskUrls: [],
              error: err.message
            };
            sendResponse(errResponse);
          }
          break;
        }
      case "SHOW_ALERT":
        {
          try {
            alert(request.text || "");
            sendResponse({
              result: true
            });
          } catch (err) {
            const errResponse = {
              result: false,
              error: err.message
            };
            sendResponse(errResponse);
          }
          break;
        }
      case "SHOW_TOAST":
        {
          try {
            const existingToast = document.getElementById("bing-auto-toast");
            if (existingToast) {
              existingToast.remove();
            }
            const toastEl = document.createElement("div");
            toastEl.id = "bing-auto-toast";
            toastEl.textContent = request.text || "";
            const toastStyles = {
              position: "fixed",
              top: "0",
              left: "0",
              right: "0",
              zIndex: "999999",
              padding: "16px 30px",
              background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
              color: "#fff",
              fontSize: "16px",
              fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif",
              fontWeight: "600",
              textAlign: "center",
              boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
              opacity: "0",
              transform: "translateY(-100%)",
              transition: "all 0.3s ease",
              pointerEvents: "none",
              letterSpacing: "0.3px"
            };
            Object.assign(toastEl.style, toastStyles);
            document.body.appendChild(toastEl);
            requestAnimationFrame(() => {
              toastEl.style.opacity = "1";
              toastEl.style.transform = "translateY(0)";
            });
            const durationMs = request.duration || 5000;
            if (durationMs > 0) {
              setTimeout(() => {
                toastEl.style.opacity = "0";
                toastEl.style.transform = "translateY(-10px)";
                setTimeout(() => toastEl.remove(), 300);
              }, durationMs);
            }
            sendResponse({
              result: true
            });
          } catch (err) {
            const errResponse = {
              result: false,
              error: err.message
            };
            sendResponse(errResponse);
          }
          break;
        }
      case "PERFORM_VISUAL_SEARCH":
        {
          (async () => {
            try {
              const sleep = ms => new Promise(r => setTimeout(r, ms));

              // Tự động gạt bỏ các banner chặn (cookie consent, app banner, popup)
              try {
                const blockingEls = document.querySelectorAll("#bnp_container, #bnp_btn_accept, .bnp_btn_accept, .b_appBanner, #mobileappbanner, .app-banner, [data-appbanner], .bnp_ttc_cont, .b_footer_content .b_appbnr, .bnp_bop_cta, #id_d, .id_button");
                blockingEls.forEach(item => {
                  try {
                    if (item.tagName === "BUTTON" || item.tagName === "A" || item.getAttribute("role") === "button") {
                      item.click();
                    } else {
                      item.remove();
                    }
                  } catch (e) {}
                });
              } catch (e) {}

              const searchInput = document.querySelector("#sb_form_q") || document.querySelector("input[name=\"q\"]");
              if (searchInput) {
                searchInput.focus();
              }
              let dialogOpened = false;
              const cameraSelectors = [
                "#sb_sbi",
                "#sb_sbip",
                "#sbi_b",
                "#sb_sbi_btn",
                "#camera_icon",
                ".sbi_hpicn",
                ".sbi_b",
                ".sbi-btn",
                "[data-action=\"visualsearch\"]",
                "[data-id=\"vs\"]",
                ".b_icon.tooltip[aria-label*=\"image\" i]",
                ".b_icon.tooltip[aria-label*=\"visual\" i]",
                "[aria-label*=\"Visual search\" i]",
                "[aria-label*=\"Search using an image\" i]",
                "[aria-label*=\"Tìm kiếm bằng hình ảnh\" i]",
                "[aria-label*=\"Tìm kiếm bằng ảnh\" i]",
                "[title*=\"Visual search\" i]",
                "[title*=\"Search using an image\" i]",
                "[title*=\"Tìm kiếm bằng hình ảnh\" i]",
                "[title*=\"Tìm kiếm bằng ảnh\" i]",
                "button:has(svg.sbi_ico)",
                "svg.sbi_ico",
                "svg[data-icon=\"camera\"]",
                "div[role=\"button\"][aria-label*=\"image\" i]",
                "div[role=\"button\"][aria-label*=\"visual\" i]"
              ];

              for (let i = 0; i < 18; i++) {
                const dlg = document.querySelector("#sb_sbidialog");
                const imgpst = document.querySelector("#sb_imgpst");
                const fileInput = document.querySelector("#sb_fileinput, input[type=\"file\"], .sbi_finput");
                if (dlg && (imgpst || fileInput) && dlg.getBoundingClientRect().width > 0) {
                  dialogOpened = true;
                  break;
                }
                for (const sel of cameraSelectors) {
                  try {
                    const btn = document.querySelector(sel);
                    if (btn) {
                      btn.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
                      btn.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
                      btn.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
                      btn.dispatchEvent(new PointerEvent("pointerup", { bubbles: true }));
                      btn.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
                      btn.click();
                    }
                  } catch (e) {}
                }
                await sleep(400);
              }

              // Chuẩn bị URL ảnh dự phòng
              let targetUrl = (request.imageUrl || "").trim();
              if (!targetUrl || !targetUrl.startsWith("http")) {
                const preloadImg = document.querySelector("link[rel=\"preload\"][as=\"image\"]")?.href;
                const bingThumb = Array.from(document.querySelectorAll("img")).map(img => img.src).find(src => src && src.startsWith("https://") && (src.includes("th.bing.com/th") || src.includes("bing.com/th")) && !src.includes(".svg"));
                targetUrl = (preloadImg && preloadImg.startsWith("http") && !preloadImg.includes(".svg"))
                  ? preloadImg
                  : (bingThumb || "https://www.bing.com/th?id=OMR.VisualSearch.VNext.BackgroundImage.png&pid=Rewards");
              }

              if (!dialogOpened && !document.querySelector("#sb_imgpst") && !document.querySelector("#sb_fileinput, input[type=\"file\"]")) {
                sendResponse({
                  result: {
                    success: false,
                    error: "CAMERA_DIALOG_NOT_FOUND",
                    targetUrl: targetUrl
                  }
                });
                return;
              }
              await sleep(600);
              const preferredMode = request.mode || (request.imageDataUrl ? "file" : "url");
              if (preferredMode === "file") {
                const fileInput = document.querySelector("#sb_fileinput, input[type=\"file\"], .sbi_finput");
                if (!fileInput) {
                  sendResponse({
                    result: {
                      success: false,
                      error: "FILE_INPUT_NOT_FOUND",
                      targetUrl: targetUrl
                    }
                  });
                  return;
                }
                let blob = null;
                const fileName = request.fileName || "visual_search_photo.jpg";
                if (request.imageDataUrl && request.imageDataUrl.startsWith("data:image/")) {
                  const fetchRes = await fetch(request.imageDataUrl);
                  blob = await fetchRes.blob();
                } else {
                  const canvas = document.createElement("canvas");
                  canvas.width = 480;
                  canvas.height = 320;
                  const ctx = canvas.getContext("2d");
                  const grad = ctx.createLinearGradient(0, 0, 480, 320);
                  grad.addColorStop(0, "#1e3c72");
                  grad.addColorStop(0.5, "#2a5298");
                  grad.addColorStop(1, "#7e8ba3");
                  ctx.fillStyle = grad;
                  ctx.fillRect(0, 0, 480, 320);
                  ctx.fillStyle = "#ffd700";
                  ctx.beginPath();
                  ctx.arc(380, 70, 35, 0, Math.PI * 2);
                  ctx.fill();
                  ctx.fillStyle = "#2d5a27";
                  ctx.beginPath();
                  ctx.moveTo(0, 320);
                  ctx.lineTo(140, 170);
                  ctx.lineTo(290, 320);
                  ctx.fill();
                  ctx.fillStyle = "#3b7a33";
                  ctx.beginPath();
                  ctx.moveTo(180, 320);
                  ctx.lineTo(340, 150);
                  ctx.lineTo(480, 320);
                  ctx.fill();
                  ctx.fillStyle = "#ffffff";
                  ctx.font = "bold 28px sans-serif";
                  ctx.fillText("Nature Mountain Park", 40, 280);
                  blob = await new Promise(r => canvas.toBlob(r, "image/jpeg", 0.92));
                }
                const file = new File([blob], fileName, { type: blob.type || "image/jpeg" });
                const dt = new DataTransfer();
                dt.items.add(file);
                fileInput.files = dt.files;
                fileInput.dispatchEvent(new Event("input", { bubbles: true }));
                fileInput.dispatchEvent(new Event("change", { bubbles: true }));
                sendResponse({
                  result: {
                    success: true,
                    method: "file",
                    usedInput: fileName
                  }
                });
                return;
              }

              const input = document.querySelector("#sb_imgpst");
              if (!input) {
                sendResponse({
                  result: {
                    success: false,
                    error: "URL_INPUT_NOT_FOUND",
                    targetUrl: targetUrl
                  }
                });
                return;
              }

              input.focus();
              input.value = targetUrl;
              input.dispatchEvent(new Event("input", { bubbles: true }));
              input.dispatchEvent(new Event("change", { bubbles: true }));
              await sleep(400);

              // 1. Dispatch keydown Enter
              const kdEvent = new KeyboardEvent("keydown", {
                bubbles: true,
                cancelable: true,
                key: "Enter",
                code: "Enter",
                charCode: 13,
                keyCode: 13,
                which: 13
              });
              input.dispatchEvent(kdEvent);

              // 2. Dispatch keypress Enter
              const kpEvent = new KeyboardEvent("keypress", {
                bubbles: true,
                cancelable: true,
                key: "Enter",
                code: "Enter",
                charCode: 13,
                keyCode: 13,
                which: 13
              });
              input.dispatchEvent(kpEvent);

              // 3. Dispatch keyup Enter
              const kuEvent = new KeyboardEvent("keyup", {
                bubbles: true,
                cancelable: true,
                key: "Enter",
                code: "Enter",
                charCode: 13,
                keyCode: 13,
                which: 13
              });
              input.dispatchEvent(kuEvent);

              // 4. Bấm nút Submit bên cạnh ô dán link nếu có
              await sleep(250);
              const submitBtn = document.querySelector("#sb_imgpsts, .sbi_paste_submit, #sb_sbi_go, #sb_imgpst + button, #sb_imgpst + div, [aria-label*=\"Search\" i], [aria-label*=\"Tìm kiếm\" i]");
              if (submitBtn) {
                submitBtn.dispatchEvent(new MouseEvent("click", { bubbles: true }));
              }
              try {
                if (input.form && typeof input.form.requestSubmit === "function") {
                  input.form.requestSubmit();
                }
              } catch (e) {}

              sendResponse({
                result: {
                  success: true,
                  method: "url",
                  usedInput: targetUrl
                }
              });
            } catch (err) {
              sendResponse({
                result: {
                  success: false,
                  error: err.message
                }
              });
            }
          })();
          return true;
        }
      default:
        {
          sendResponse({
            result: null,
            error: "Unknown action: " + request.action
          });
          break;
        }
    }
    return true;
  });
  console.log("[BingAutoSearch] bing_content.js loaded on", window.location.hostname);
})();
