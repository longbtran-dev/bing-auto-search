(function () {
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
  let profileIdx = 13;
  const hashMatch = window.location.hash.match(/_e=(\d+)/);
  if (hashMatch) {
    profileIdx = parseInt(hashMatch[1]);
    try {
      window.name = "_adb_" + profileIdx;
    } catch (err) {}
    try {
      history.replaceState(null, "", window.location.href.replace(/(#.*)?$/, ""));
    } catch (err) {}
  } else {
    try {
      const nameMatch = window.name.match(/_adb_(\d+)/);
      if (nameMatch) {
        profileIdx = parseInt(nameMatch[1]);
      }
    } catch (err) {}
  }
  const profile = MOBILE_PROFILES[profileIdx] || MOBILE_PROFILES[13];
  const spoofedFns = new WeakMap();
  const origFunctionToString = Function.prototype.toString;
  const toStringProxy = new Proxy(origFunctionToString, {
    apply: function (target, thisArg, args) {
      if (spoofedFns.has(thisArg)) {
        return spoofedFns.get(thisArg);
      }
      if (thisArg === toStringProxy) {
        return "function toString() { [native code] }";
      }
      return target.apply(thisArg, args);
    }
  });
  try {
    Object.defineProperty(Function.prototype, "toString", {
      value: toStringProxy,
      configurable: true,
      enumerable: false,
      writable: false
    });
  } catch (err) {}
  const registerNativeFn = (fn, fnName) => {
    spoofedFns.set(fn, "function " + fnName + "() { [native code] }");
  };
  const defineGetter = (targetObj, propName, propVal) => {
    const getterFn = function () {
      return propVal;
    };
    registerNativeFn(getterFn, "get " + propName);
    try {
      Object.defineProperty(targetObj.prototype ? targetObj.prototype : targetObj, propName, {
        get: getterFn,
        configurable: true
      });
    } catch (err) {}
  };
  const navProps = {
    userAgent: profile.ua,
    appVersion: profile.ua.replace("Mozilla/", ""),
    platform: profile.platform,
    vendor: profile.vendor || "Apple Computer, Inc.",
    maxTouchPoints: profile.tap,
    hardwareConcurrency: profile.hc,
    plugins: [],
    mimeTypes: [],
    userAgentData: undefined
  };
  for (const [propKey, propValue] of Object.entries(navProps)) {
    defineGetter(Navigator, propKey, propValue);
    try {
      const instGetter = function () {
        return propValue;
      };
      registerNativeFn(instGetter, "get " + propKey);
      Object.defineProperty(navigator, propKey, {
        get: instGetter,
        configurable: true
      });
    } catch (err) {}
  }
  try {
    delete Navigator.prototype.deviceMemory;
    delete navigator.deviceMemory;
    delete Navigator.prototype.connection;
    delete navigator.connection;
    if (window.chrome) {
      delete window.chrome;
      Object.defineProperty(window, "chrome", {
        get: () => undefined,
        configurable: true
      });
    }
    if (window.performance && window.performance.memory) {
      delete window.performance.memory;
    }
  } catch (err) {}
  try {
    const hasWebGL1 = typeof WebGLRenderingContext !== "undefined";
    const hasWebGL2 = typeof WebGL2RenderingContext !== "undefined";
    const origGl1GetParam = hasWebGL1 ? WebGLRenderingContext.prototype.getParameter : null;
    const origGl1GetExts = hasWebGL1 ? WebGLRenderingContext.prototype.getSupportedExtensions : null;
    const origGl2GetParam = hasWebGL2 ? WebGL2RenderingContext.prototype.getParameter : null;
    const origGl2GetExts = hasWebGL2 ? WebGL2RenderingContext.prototype.getSupportedExtensions : null;
    const gl1GetParamWrapper = function (pname) {
      if (pname === 37445) {
        return "Apple Inc.";
      }
      if (pname === 37446) {
        return "Apple GPU";
      }
      if (origGl1GetParam) {
        return origGl1GetParam.call(this, pname);
      } else {
        return null;
      }
    };
    const gl2GetParamWrapper = function (pname) {
      if (pname === 37445) {
        return "Apple Inc.";
      }
      if (pname === 37446) {
        return "Apple GPU";
      }
      if (origGl2GetParam) {
        return origGl2GetParam.call(this, pname);
      } else {
        return null;
      }
    };
    const gl1GetExtsWrapper = function () {
      const exts = origGl1GetExts ? origGl1GetExts.call(this) : [];
      if (exts) {
        return exts.filter(ext => typeof ext === "string" && !ext.includes("WEBGL_debug_renderer_info") && !ext.includes("WEBGL_debug_shaders"));
      } else {
        return [];
      }
    };
    const gl2GetExtsWrapper = function () {
      const exts = origGl2GetExts ? origGl2GetExts.call(this) : [];
      if (exts) {
        return exts.filter(ext => typeof ext === "string" && !ext.includes("WEBGL_debug_renderer_info") && !ext.includes("WEBGL_debug_shaders"));
      } else {
        return [];
      }
    };
    if (hasWebGL1) {
      registerNativeFn(gl1GetParamWrapper, "getParameter");
      registerNativeFn(gl1GetExtsWrapper, "getSupportedExtensions");
      WebGLRenderingContext.prototype.getParameter = gl1GetParamWrapper;
      WebGLRenderingContext.prototype.getSupportedExtensions = gl1GetExtsWrapper;
    }
    if (hasWebGL2) {
      registerNativeFn(gl2GetParamWrapper, "getParameter");
      registerNativeFn(gl2GetExtsWrapper, "getSupportedExtensions");
      WebGL2RenderingContext.prototype.getParameter = gl2GetParamWrapper;
      WebGL2RenderingContext.prototype.getSupportedExtensions = gl2GetExtsWrapper;
    }
  } catch (err) {}
  try {
    const noiseSeed = (profileIdx + 1) * 2654435761 >>> 0;
    const applyPixelNoise = imageData => {
      const pixels = imageData.data;
      let seedState = noiseSeed;
      for (let i = 0; i < pixels.length; i += 4) {
        if (pixels[i + 3] === 0) {
          continue;
        }
        seedState = seedState + 1831565813 >>> 0;
        let hash = seedState;
        hash = Math.imul(hash ^ hash >>> 15, hash | 1);
        hash ^= hash + Math.imul(hash ^ hash >>> 7, hash | 61);
        const randBits = (hash ^ hash >>> 14) >>> 0;
        pixels[i] = Math.max(0, Math.min(255, pixels[i] + ((randBits & 3) - 1)));
        pixels[i + 1] = Math.max(0, Math.min(255, pixels[i + 1] + ((randBits >> 2 & 3) - 1)));
        pixels[i + 2] = Math.max(0, Math.min(255, pixels[i + 2] + ((randBits >> 4 & 3) - 1)));
      }
      return imageData;
    };
    const origToDataURL = HTMLCanvasElement.prototype.toDataURL;
    const origToBlob = HTMLCanvasElement.prototype.toBlob;
    const origGetImageData = CanvasRenderingContext2D.prototype.getImageData;
    const cloneAndNoiseCanvas = srcCanvas => {
      const tmpCanvas = document.createElement("canvas");
      tmpCanvas.width = srcCanvas.width;
      tmpCanvas.height = srcCanvas.height;
      const ctx2d = tmpCanvas.getContext("2d");
      ctx2d.drawImage(srcCanvas, 0, 0);
      const imgData = origGetImageData.call(ctx2d, 0, 0, tmpCanvas.width, tmpCanvas.height);
      applyPixelNoise(imgData);
      ctx2d.putImageData(imgData, 0, 0);
      return tmpCanvas;
    };
    const getImageDataWrapper = function () {
      const imgData = origGetImageData.apply(this, arguments);
      return applyPixelNoise(imgData);
    };
    const toDataURLWrapper = function () {
      if (this.width > 0 && this.height > 0) {
        try {
          const noisedCanvas = cloneAndNoiseCanvas(this);
          return origToDataURL.apply(noisedCanvas, arguments);
        } catch (err) {}
      }
      return origToDataURL.apply(this, arguments);
    };
    const toBlobWrapper = function () {
      if (this.width > 0 && this.height > 0) {
        try {
          const noisedCanvas = cloneAndNoiseCanvas(this);
          return origToBlob.apply(noisedCanvas, arguments);
        } catch (err) {}
      }
      return origToBlob.apply(this, arguments);
    };
    registerNativeFn(getImageDataWrapper, "getImageData");
    registerNativeFn(toDataURLWrapper, "toDataURL");
    registerNativeFn(toBlobWrapper, "toBlob");
    CanvasRenderingContext2D.prototype.getImageData = getImageDataWrapper;
    HTMLCanvasElement.prototype.toDataURL = toDataURLWrapper;
    HTMLCanvasElement.prototype.toBlob = toBlobWrapper;
  } catch (err) {}
  try {
    const safariChromeHeight = Math.floor(Math.random() * 36) + 110;
    const spoofedInnerHeight = profile.height - safariChromeHeight;
    const screenProps = {
      width: profile.width,
      height: profile.height,
      availWidth: profile.width,
      availHeight: profile.height,
      colorDepth: 32,
      pixelDepth: 32
    };
    for (const [propKey, propValue] of Object.entries(screenProps)) {
      defineGetter(Screen, propKey, propValue);
    }
    Object.defineProperty(window, "devicePixelRatio", {
      value: profile.r,
      configurable: true,
      writable: true
    });
    Object.defineProperty(window, "innerWidth", {
      value: profile.width,
      configurable: true,
      writable: true
    });
    Object.defineProperty(window, "innerHeight", {
      value: spoofedInnerHeight,
      configurable: true,
      writable: true
    });
    Object.defineProperty(window, "outerWidth", {
      value: profile.width,
      configurable: true,
      writable: true
    });
    Object.defineProperty(window, "outerHeight", {
      value: profile.height,
      configurable: true,
      writable: true
    });
  } catch (err) {}
  try {
    if (!("ontouchstart" in window)) {
      window.ontouchstart = null;
    }
    if (typeof DeviceOrientationEvent === "undefined") {
      window.DeviceOrientationEvent = function () {};
    }
    if (typeof DeviceMotionEvent === "undefined") {
      window.DeviceMotionEvent = function () {};
    }
    const origMatchMedia = window.matchMedia;
    window.matchMedia = function (mediaQuery) {
      const normalizedQuery = mediaQuery.replace(/\s*:\s*/g, ":");
      function createMediaQueryList(matches, media) {
        return {
          matches: matches,
          media: media,
          onchange: null,
          addListener: () => {},
          removeListener: () => {},
          addEventListener: () => {},
          removeEventListener: () => {},
          dispatchEvent: () => false
        };
      }
      if (normalizedQuery.includes("pointer:fine") || normalizedQuery.includes("hover:hover")) {
        return createMediaQueryList(false, mediaQuery);
      }
      if (normalizedQuery.includes("pointer:coarse") || normalizedQuery.includes("hover:none")) {
        return createMediaQueryList(true, mediaQuery);
      }
      return origMatchMedia.call(this, mediaQuery);
    };
  } catch (err) {}
  try {
    const batteryLevel = parseFloat((Math.random() * 0.6 + 0.3).toFixed(2));
    const isCharging = Math.random() > 0.7;
    const getBatteryWrapper = function () {
      return Promise.resolve({
        charging: isCharging,
        chargingTime: isCharging ? Math.floor(Math.random() * 3000) : Infinity,
        dischargingTime: isCharging ? Infinity : Math.floor(Math.random() * 10000) + 3000,
        level: batteryLevel,
        onchargingchange: null,
        onchargingtimechange: null,
        ondischargingtimechange: null,
        onlevelchange: null
      });
    };
    registerNativeFn(getBatteryWrapper, "getBattery");
    Navigator.prototype.getBattery = getBatteryWrapper;
    const getConnectionWrapper = function () {
      return {
        effectiveType: "4g",
        rtt: Math.floor(Math.random() * 50) + 50,
        downlink: parseFloat((Math.random() * 5 + 5).toFixed(1)),
        saveData: false,
        onchange: null
      };
    };
    registerNativeFn(getConnectionWrapper, "get connection");
    Object.defineProperty(Navigator.prototype, "connection", {
      get: getConnectionWrapper,
      configurable: true
    });
  } catch (err) {}
  try {
    if (navigator.permissions && Permissions.prototype.query) {
      const origPermissionsQuery = Permissions.prototype.query;
      const cameraState = Math.random() > 0.5 ? "prompt" : "denied";
      const micState = Math.random() > 0.5 ? "denied" : "prompt";
      const geoState = Math.random() > 0.7 ? "granted" : "prompt";
      const notifState = Math.random() > 0.8 ? "granted" : "denied";
      const permissionsQueryWrapper = function (permDesc) {
        if (permDesc) {
          if (permDesc.name === "camera") {
            return Promise.resolve({
              name: permDesc.name,
              state: cameraState,
              onchange: null
            });
          }
          if (permDesc.name === "microphone") {
            return Promise.resolve({
              name: permDesc.name,
              state: micState,
              onchange: null
            });
          }
          if (permDesc.name === "geolocation") {
            return Promise.resolve({
              name: permDesc.name,
              state: geoState,
              onchange: null
            });
          }
          if (permDesc.name === "notifications") {
            return Promise.resolve({
              name: permDesc.name,
              state: notifState,
              onchange: null
            });
          }
        }
        return origPermissionsQuery.apply(this, arguments);
      };
      registerNativeFn(permissionsQueryWrapper, "query");
      Permissions.prototype.query = permissionsQueryWrapper;
    }
  } catch (err) {}
  try {
    if (!window.ApplePaySession) {
      const ApplePaySessionMock = function (version, paymentRequest) {};
      registerNativeFn(ApplePaySessionMock, "ApplePaySession");
      ApplePaySessionMock.canMakePayments = function () {
        return false;
      };
      registerNativeFn(ApplePaySessionMock.canMakePayments, "canMakePayments");
      ApplePaySessionMock.supportsVersion = function () {
        return true;
      };
      registerNativeFn(ApplePaySessionMock.supportsVersion, "supportsVersion");
      window.ApplePaySession = ApplePaySessionMock;
    }
  } catch (err) {}
})();
