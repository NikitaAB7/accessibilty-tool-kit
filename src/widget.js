const WIDGET_BUTTON_ID = "ak-widget-button";
const WIDGET_PANEL_ID = "ak-widget-panel";

function ensureWidgetStyles() {
  const existing = document.getElementById("ak-widget-styles");
  if (existing) return;

  const style = document.createElement("style");
  style.id = "ak-widget-styles";
  style.textContent = `
    #${WIDGET_PANEL_ID} button {
      margin: 4px;
    }
  `;
  document.head.appendChild(style);
}

export function initWidget() {
  if (document.getElementById(WIDGET_BUTTON_ID)) return;

  ensureWidgetStyles();

  const btn = document.createElement("button");
  btn.id = WIDGET_BUTTON_ID;
  btn.type = "button";
  btn.innerText = "♿";
  btn.setAttribute("aria-label", "Accessibility Options");
  btn.setAttribute("aria-controls", WIDGET_PANEL_ID);
  btn.setAttribute("aria-expanded", "false");

  Object.assign(btn.style, {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    zIndex: 9999,
    padding: "10px",
    borderRadius: "50%",
    background: "black",
    color: "white",
    border: "none",
    cursor: "pointer",
  });

  const panel = document.createElement("div");
  panel.id = WIDGET_PANEL_ID;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Accessibility Controls");
  panel.style.cssText = `
    position: fixed;
    bottom: 70px;
    right: 20px;
    background: white;
    border: 1px solid #ccc;
    padding: 10px;
    display: none;
    z-index: 9999;
  `;

  panel.innerHTML = `
    <button type="button" id="ak-inc">A+</button>
    <button type="button" id="ak-dec">A-</button>
    <button type="button" id="ak-contrast">Contrast</button>
    <button type="button" id="ak-grayscale">Grayscale</button>
    <button type="button" id="ak-reset">Reset</button>
  `;

  document.body.appendChild(btn);
  document.body.appendChild(panel);

  let fontSize = 100;

  const setPanelOpen = (open) => {
    panel.style.display = open ? "block" : "none";
    btn.setAttribute("aria-expanded", String(open));

    if (open) {
      const first = panel.querySelector("button");
      first?.focus();
    } else {
      btn.focus();
    }
  };

  btn.addEventListener("click", () => {
    const isOpen = panel.style.display === "block";
    setPanelOpen(!isOpen);
  });

  panel.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setPanelOpen(false);
    }
  });

  panel.querySelector("#ak-inc")?.addEventListener("click", () => {
    fontSize += 10;
    document.body.style.fontSize = fontSize + "%";
  });

  panel.querySelector("#ak-dec")?.addEventListener("click", () => {
    fontSize -= 10;
    document.body.style.fontSize = fontSize + "%";
  });

  panel.querySelector("#ak-contrast")?.addEventListener("click", () => {
    document.body.classList.toggle("ak-contrast");
  });

  panel.querySelector("#ak-grayscale")?.addEventListener("click", () => {
    document.body.classList.toggle("ak-grayscale");
  });

  panel.querySelector("#ak-reset")?.addEventListener("click", () => {
    fontSize = 100;
    document.body.style.fontSize = "100%";
    document.body.classList.remove("ak-contrast", "ak-grayscale");
  });
}
