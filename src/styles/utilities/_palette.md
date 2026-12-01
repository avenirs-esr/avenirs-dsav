# Palette

_Last updated: 2026-12-01_

## ✨ Introduction

This `palette` utility provides reusable classes for applying usual text colors, background colors, border colors and linear gradients.

## 🏷️ Class patterns

| Class pattern | Description |
|---------------|-------------|
| `.av-text-{error\|icon\|primary1\|text1\|text2\|title}` | Applies the specified text color |
| `.av-background-{base\|card\|card2\|primary1}` | Applies the specified background color |
| `.av-border-stroke` | Applies the stroke color to borders |
| `.av-bg-linear-gradient` | Applies a configurable linear gradient background |

## 📝 Notes

- The `.av-bg-linear-gradient` class uses the following CSS custom properties:
  - `--gradient-direction`: Gradient direction (default: `135deg`).
  - `--gradient-from`: Starting color (default: `var(--light-background-accent)`).
  - `--gradient-to`: Ending color (default: `var(--light-background-info)`).
- These custom properties can be overridden directly on the element to customize the gradient.
- Gradient color stops are fixed at `0%` and `100%`.

## 🎨 Some CSS results

```css
.av-text-error {
  color: var(--dark-background-error) !important;
}

.av-text-icon {
  color: var(--icon) !important;
}

.av-text-primary1 {
  color: var(--dark-background-primary1) !important;
}

.av-text-text1 {
  color: var(--text1) !important;
}

.av-text-text2 {
  color: var(--text2) !important;
}

.av-text-title {
  color: var(--title) !important;
}

.av-background-base {
  background-color: var(--other-background-base) !important;
}

.av-background-card {
  background-color: var(--card) !important;
}

.av-background-card2 {
  background-color: var(--card2) !important;
}

.av-background-primary1 {
  background-color: var(--dark-background-primary1) !important;
}

.av-border-stroke {
  border-color: var(--stroke) !important;
}

.av-bg-linear-gradient {
  background: linear-gradient(
    var(--gradient-direction),
    var(--gradient-from) 0%,
    var(--gradient-to) 100%
  ) !important;
}
```

## 💡 Examples of use

```html
<!-- Text colors -->
<span class="av-text-error">Error text</span>
<span class="av-text-icon">Icon color</span>
<span class="av-text-primary1">Primary text</span>
<span class="av-text-text1">Text 1</span>
<span class="av-text-text2">Text 2</span>
<span class="av-text-title">Title</span>

<!-- Background colors -->
<div class="av-background-base">Base background</div>
<div class="av-background-card">Card background</div>
<div class="av-background-card2">Card 2 background</div>
<div class="av-background-primary1">Primary 1 background</div>

<!-- Border colors -->
<div class="av-border-stroke">Stroke border</div>

<!-- Default linear gradient -->
<div class="av-bg-linear-gradient">
  Default gradient
</div>

<!-- Custom linear gradient -->
<div
  class="av-bg-linear-gradient"
  style="
    --gradient-direction: 90deg;
    --gradient-from: #6366f1;
    --gradient-to: #a855f7;
  "
>
  Custom gradient
</div>
```