# Accessibility Kit (MVP)

A lightweight, plug-and-play JavaScript accessibility plugin that adds a visible widget, applies baseline enhancements, and runs a small audit that logs issues to the console.

This is a **baseline** accessibility layer aligned with common WCAG Level A patterns, but it **does not guarantee full WCAG compliance**.

## What it does

- Visible accessibility widget (bottom-right)
  - Font size increase/decrease
  - High contrast toggle
  - Grayscale toggle
  - Reset
- Automatic enhancements
  - Enforces visible focus outlines
  - Adds a “Skip to content” link
  - Adds fallback `aria-label` to unlabeled buttons
- Developer audit (console warnings)
  - Images missing `alt`
  - Inputs missing labels
  - Buttons missing labels

## CDN usage (single script)

After building/publishing, include the minified bundle:

```html
<script src="./dist/accessibility.min.js"></script>
```

Expected output:
- Floating accessibility button appears
- Panel opens with controls
- Enhancements are applied automatically
- Console logs “Accessibility Audit” warnings

## NPM usage

```bash
npm install accessibility-kit
```

```js
import { init } from "accessibility-kit";
init();
```

## Notes / limitations

- Baseline layer only (not a compliance guarantee)
- Works best on static sites
- For dynamic DOM apps (React/Vue/etc.), rerunning `init()` is safe (it’s idempotent), but you may want to trigger audits after major UI updates
