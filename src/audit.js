function getAccessibleName(el) {
  const text = (el.textContent || "").trim();
  if (text) return text;

  const ariaLabel = el.getAttribute("aria-label");
  if (ariaLabel && ariaLabel.trim()) return ariaLabel.trim();

  const ariaLabelledBy = el.getAttribute("aria-labelledby");
  if (ariaLabelledBy) {
    const ref = document.getElementById(ariaLabelledBy);
    const refText = (ref?.textContent || "").trim();
    if (refText) return refText;
  }

  return "";
}

export function runAudit() {
  // eslint-disable-next-line no-console
  console.group("Accessibility Audit");

  document.querySelectorAll("img").forEach((img) => {
    if (!img.hasAttribute("alt")) {
      // eslint-disable-next-line no-console
      console.warn("Missing alt text:", img);
    }
  });

  document.querySelectorAll("input").forEach((input) => {
    const isWrappedByLabel = Boolean(input.closest("label"));
    const id = input.getAttribute("id");
    const hasForLabel = Boolean(id && document.querySelector(`label[for="${CSS.escape(id)}"]`));

    if (!isWrappedByLabel && !hasForLabel) {
      // eslint-disable-next-line no-console
      console.warn("Input missing label:", input);
    }
  });

  document.querySelectorAll("button").forEach((btn) => {
    if (!getAccessibleName(btn)) {
      // eslint-disable-next-line no-console
      console.warn("Button missing label:", btn);
    }
  });

  // eslint-disable-next-line no-console
  console.groupEnd();
}
