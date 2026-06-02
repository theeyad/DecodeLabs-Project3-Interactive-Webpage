# Idea Vault

A minimalist, high-fidelity interactive web application built as part of the DecodeLabs internship (Task 3: Interactive Web Elements). Designed with a premium, Apple-inspired visual aesthetic, the vault allows you to seamlessly capture, structure, and persist your creative flashes.

---

## 🎨 Design Foundations

The interface is engineered using the **Premium Design System**:
- **Accent Color System**: Sleek Apple Indigo (`#5856D6` / hover `#4F46E5`) for logos, focus indicators, checked states, and active outlines.
- **Typography Scale**: Built on `Inter` (sans-serif) for system text and headers, and `JetBrains Mono` (monospace) for status badges.
- **Spacing Rhythm**: Governed strictly by a modular `4px` grid (spacing variables matching sizes 4, 8, 12, 16, 24, 32px).
- **Dark/Light Themes**: Seamless visual transition (0.3s bezier) mapping dedicated HSL variable sets for both modes.

---

## ⚡ Core Features

1. **Global Theme Switcher**: 🌓 Toggles between light and true black themes, dynamically updating visual icons and persisting the choice across sessions via `localStorage`.
2. **Local Storage Vault Persistence**: 🔒 Keeps your ideas safe and completely intact across browser refreshes, saving both text records and completed states securely.
3. **Dynamic Node Management**: 🪄 Generates live elements in real-time (`document.createElement` & `appendChild`) with clean visual transitions (0.2s fade-and-scale animations).
4. **Interactive Completion Toggles**: ✅ Marks ideas complete or active via pointer clicks or keyboard keys (`Space` / `Enter`).
5. **Safe Data Injection**: 🛡️ Exclusively uses `.textContent` to print user data to the DOM, fully blocking Cross-Site Scripting (XSS) injection attempts.
6. **Adaptive Toast Notifications**: 🔔 Spawns non-intrusive status alerts for contextual feedback that smoothly fade out and auto-destruct.
7. **Dynamic Copyright Footer**: 📅 Updates the copyright footer dynamically to show the correct current system year.

---

## ♿ Accessibility (WCAG 2.2 AA Compliance)

- **Keyboard-First Navigation**: Tab controls let users access and action all widgets without pointers.
- **Visible Focus States**: System-wide high-contrast outline (`outline: 2px solid var(--color-primary); outline-offset: 2px`) for keyboard-active selectors.
- **Semantic State Hooks**: Checklist triggers contain accessible `role="checkbox"`, `tabindex="0"`, and `aria-checked` states.
- **Aria Live Panels**: Toast boxes and lists utilize `aria-live` to dynamically report status updates to screen readers.

---

## 📁 File Structure

```
IdeaVault/
│
├── index.html   # HTML5 Semantic Blueprint (includes embedded custom SVG favicon)
├── style.css    # Clean CSS3 design engine (comment-free, fluid HSL design variables)
├── app.js       # Vanilla ES6 Nervous System (comment-free, localStorage & event logic)
└── README.md    # Project overview and specifications
```

---

## 🚀 Running the Project

Since the project is engineered using **Vanilla Web Technologies** (pure HTML, CSS, and Vanilla JavaScript), there are no complex build systems, bundle installers, or setup configurations required.

To run the application:
1. Clone or open the workspace folder.
2. Double-click or open **`index.html`** in any modern web browser (Safari, Chrome, Firefox, Edge).
