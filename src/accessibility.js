function ensureEnhancementStyles() {
  const existing = document.getElementById("ak-enhancement-styles");
  if (existing) return;

  const style = document.createElement("style");
  style.id = "ak-enhancement-styles";
  style.textContent = `
    *:focus {
      outline: 2px solid blue !important;
      outline-offset: 2px;
    }

    .ak-contrast {
      background: black !important;
      color: white !important;
    }

    .ak-grayscale {
      filter: grayscale(100%);
    }

    #ak-skip-link {
      position: absolute;
      top: -40px;
      left: 0;
      background: black;
      color: white;
      padding: 8px;
      z-index: 9999;
    }

    #ak-skip-link:focus {
      top: 0;
    }
  `;

  document.head.appendChild(style);
}

function ensureSkipTarget() {
  let target = document.getElementById("main");
  if (target) return target;

  const main = document.querySelector("main");
  if (main) {
    main.id = "main";
    return main;
  }

  target = document.createElement("div");
  target.id = "main";
  target.tabIndex = -1;
  target.style.cssText = "position:absolute; left:-9999px; top:auto; width:1px; height:1px; overflow:hidden;";
  document.body.prepend(target);
  return target;
}

export function applyAccessibilityFixes() {
  ensureEnhancementStyles();

  if (!document.getElementById("ak-skip-link")) {
    const skipTarget = ensureSkipTarget();

    const skip = document.createElement("a");
    skip.id = "ak-skip-link";
    skip.href = "#main";
    skip.innerText = "Skip to content";

    skip.addEventListener("click", () => {
      // Ensure focus moves even if browser doesn't.
      setTimeout(() => skipTarget.focus?.(), 0);
    });

    document.body.prepend(skip);
  }

  document.querySelectorAll("button").forEach((btn) => {
    const text = (btn.textContent || "").trim();
    const hasAriaLabel = btn.hasAttribute("aria-label") || btn.hasAttribute("aria-labelledby");

    if (!text && !hasAriaLabel) {
      btn.setAttribute("aria-label", "Button");
    }
  });
}
