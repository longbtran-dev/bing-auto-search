(() => {
  'use strict';

  try {
    const initialOuterHeight = window.outerHeight;
    Object.defineProperty(window, "innerHeight", {
      get: () => initialOuterHeight,
      configurable: true
    });
    Object.defineProperty(window, "outerHeight", {
      get: () => initialOuterHeight,
      configurable: true
    });
    window.onresize = null;
  } catch (err) {}
})();
