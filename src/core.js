import { initWidget } from "./widget.js";
import { applyAccessibilityFixes } from "./accessibility.js";
import { runAudit } from "./audit.js";

let initialized = false;

export function init() {
  if (initialized) return;
  initialized = true;

  initWidget();
  applyAccessibilityFixes();
  runAudit();
}

export function isInitialized() {
  return initialized;
}
