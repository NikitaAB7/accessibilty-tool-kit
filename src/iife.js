import { init, isInitialized } from "./core.js";

function autoInit() {
  const run = () => {
    try {
      init();
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("AccessibilityKit failed to initialize", err);
    }
  };

  if (isInitialized()) return;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run, { once: true });
  } else {
    run();
  }
}

autoInit();

export { init };
