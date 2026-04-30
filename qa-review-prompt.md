# QA Review Prompt — Component Library

## How to Use
1. Open this file's content in the Claude Code panel.
2. Reference the target file with `@<filename>`.
3. Paste this prompt with the file reference appended.
4. Review the structured findings. Do not treat them as final — verify each in the browser.

## Prompt

Review the attached HTML file as a senior QA engineer. Apply the checklist below. Produce a structured report in this exact format:

```
### Summary
One paragraph: overall impression, count of findings by severity.

### Findings by Category
For each category, list findings as:
- [Severity: Critical | High | Medium | Low | Info]
  [Component or location]: [Issue description]
  [Why it matters]
  [Suggested fix]

### Out of Scope / Skipped
Anything you couldn't review and why (e.g., "cannot verify color contrast without rendering").

### Confidence Notes
Anything you flagged with low confidence, or where a static review can't definitively confirm an issue.
```

## Checklist

1. **Semantic HTML** — Are elements used for their semantic purpose? Flag generic `<div>` where `<button>`, `<nav>`, `<header>`, `<main>`, `<article>`, `<section>` would be correct.

2. **Accessibility (WCAG 2.1 AA, static checks only)**
   - Alt text on images (or `alt=""` for decorative).
   - Label associations on form inputs.
   - ARIA roles for tabs (`role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-controls`).
   - ARIA for modal (`role="dialog"`, `aria-modal`, `aria-labelledby`).
   - Visible focus indicators on interactive elements.
   - Logical tab order (no positive `tabindex`).
   - Color contrast: flag Tailwind class combinations likely to fail WCAG AA (e.g., `text-slate-400` on `bg-white` for body text).
   - Keyboard interaction: tabs support arrow keys, modal supports Escape to close.

3. **Component states** — For interactive components, are hover, focus, active, and disabled states styled?

4. **Responsive design red flags** — Fixed widths, missing responsive utilities (`md:`, `lg:`), content likely to overflow on narrow viewports.

5. **Visual design consistency** — Spacing scale, typography scale, color palette consistency across components.

6. **Scope adherence** — Does the page violate the project's CLAUDE.md? (No JS frameworks, no icon libraries, no custom Tailwind config, only the 10 agreed components, light theme only.)

7. **JavaScript quality (tabs and modal)** — Event handling correctness, focus trap implementation, Escape key handling, focus return to trigger element on modal close.

## Constraints on the Review

- Do not invent issues that aren't in the code. If unsure, say so explicitly.
- Do not propose new features or components. Review only.
- Distinguish between issues you can confirm from static analysis vs. those that require browser testing — mark the latter clearly.
- Severity calibration:
  - **Critical**: Breaks accessibility for users (e.g., button without focus state, modal without keyboard escape).
  - **High**: Likely failure under real conditions (e.g., contrast failure, missing label).
  - **Medium**: Best practice violation that doesn't break functionality.
  - **Low**: Polish or consistency issue.
  - **Info**: Observation, not an issue.