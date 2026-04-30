# Test Plan — Component Library Playwright Suite

## Stack
- Playwright (latest)
- @axe-core/playwright for accessibility audits
- TypeScript for test files

## Test Organization

One test file per component, plus cross-cutting suites:

- `tests/buttons.spec.ts`
- `tests/forms.spec.ts`
- `tests/select.spec.ts`
- `tests/cards.spec.ts`
- `tests/alerts.spec.ts`
- `tests/badges.spec.ts`
- `tests/tabs.spec.ts`
- `tests/modal.spec.ts`
- `tests/table.spec.ts`
- `tests/avatar.spec.ts`
- `tests/accessibility.spec.ts`
- `tests/responsive.spec.ts`
- `tests/console.spec.ts`
- `tests/visual.spec.ts`
- `tests/interaction-states.spec.ts`

---

## Per-Component Test Cases

### Buttons

Five buttons rendered in a flex row: Primary, Secondary, Ghost, Destructive, Disabled.
No click handlers — these are static demo elements.

- All five button variants are present in the DOM
  - What it verifies: Five `<button>` elements render inside the Buttons section.
  - How it's verified: `page.locator('section[aria-labelledby="heading-buttons"] button')` → `toHaveCount(5)`.
  - Why it matters: A broken template or a CSS `display:none` can silently remove a variant.

- Each enabled button displays its visible label text
  - What it verifies: Primary, Secondary, Ghost, and Destructive buttons each show the correct text.
  - How it's verified: `expect(page.locator('button:has-text("Primary")')).toBeVisible()` repeated for each label.
  - Why it matters: A template regression can swap label text between variants.

- Disabled button has the native `disabled` attribute
  - What it verifies: The Disabled variant is marked with the HTML `disabled` attribute, not just visually styled.
  - How it's verified: `expect(page.locator('button:has-text("Disabled")')).toBeDisabled()`.
  - Why it matters: Without the native `disabled` attribute the button is still interactive — click and keyboard events fire unexpectedly.

- Disabled button is not in the Tab order
  - What it verifies: Tabbing through all buttons never lands focus on the Disabled button.
  - How it's verified: Cycle Tab keypresses; after each press, `page.evaluate(() => document.activeElement.textContent.trim())`; assert the value is never `"Disabled"`.
  - Why it matters: A disabled button that receives focus misleads keyboard users into believing the action is available.

- Enabled buttons receive keyboard focus via Tab
  - What it verifies: Each of the four enabled buttons becomes `document.activeElement` when tabbed to.
  - How it's verified: `locator.focus()` + `expect(locator).toBeFocused()` for each enabled button.
  - Why it matters: A button outside the Tab order is completely unreachable to keyboard-only users.

- Focus-visible ring appears on keyboard focus
  - What it verifies: A visible ring style is applied when a button receives keyboard focus.
  - How it's verified: Read `outline` and `box-shadow` computed values before focus; `locator.focus()`; read again; assert at least one value changed.
  - Why it matters: Without a visible focus indicator, keyboard navigation is invisible — a WCAG 2.4.7 failure.

- Hover changes the button's background color
  - What it verifies: Hovering applies a different background from the resting state.
  - How it's verified: Read `backgroundColor` via `getComputedStyle`; `await locator.hover()`; read again; assert the two values are not equal.
  - Why it matters: A missing `hover:` class removes the interactive affordance cue.

- Space and Enter do not throw errors when a button is focused
  - What it verifies: Native button keyboard activation (`Space`, `Enter`) fires without producing a JS error or console message.
  - How it's verified: Attach a `page.on('pageerror')` listener; `locator.focus()`; `page.keyboard.press('Space')`; `page.keyboard.press('Enter')`; assert zero errors captured.
  - Why it matters: A `<div role="button">` without JS fails keyboard activation; a native `<button>` must not throw on key events even with no handler attached.

---

### Forms

Four inputs: Full name (text), Email address (email), Password (password), Message (textarea).
No `required` attributes are set; no error state CSS exists. See Out of Scope at the end of this section.

- Every input has a programmatically associated `<label>`
  - What it verifies: The `for` attribute on each label matches the `id` of its paired input.
  - How it's verified: `expect(page.locator('label[for="input-text"]')).toBeVisible()` for each of the four label/input pairs.
  - Why it matters: Without an associated label, screen readers announce no purpose for the input.

- Each input has an `aria-describedby` that resolves to a visible hint element
  - What it verifies: The `aria-describedby` ID on each input resolves to an existing, visible DOM element.
  - How it's verified: For each input, read `aria-describedby` via `getAttribute`; `page.locator('#' + value)` → `toBeVisible()`.
  - Why it matters: A typo or mismatched ID silently removes the supplementary hint from the accessibility tree.

- Text input accepts and retains typed input
  - What it verifies: The Full name field receives keyboard input and the value persists.
  - How it's verified: `page.locator('#input-text').fill('Jane Doe')` → `expect(locator).toHaveValue('Jane Doe')`.
  - Why it matters: A read-only or disabled state silently blocks entry with no visible error.

- Email input's native validity rejects a non-email value
  - What it verifies: `type="email"` activates browser-native format checking.
  - How it's verified: `locator.fill('notanemail')` → `page.evaluate(el => el.validity.typeMismatch, handle)` → assert `true`.
  - Why it matters: `type="text"` instead of `type="email"` drops format validation silently.

- Password input masks its value via `type="password"`
  - What it verifies: The password field has the correct type attribute, causing the browser to mask characters.
  - How it's verified: `expect(page.locator('#input-password')).toHaveAttribute('type', 'password')`.
  - Why it matters: `type="text"` would expose credentials in plain text on screen.

- Textarea accepts multi-line input and retains newlines
  - What it verifies: Line breaks entered into the textarea are preserved in its value.
  - How it's verified: `locator.fill('Line 1\nLine 2')` → `expect(locator).toHaveValue(/Line 1\nLine 2/)`.
  - Why it matters: A single-line input would silently strip newlines, corrupting message content.

- Labels are persistent elements, not placeholder-only labels
  - What it verifies: Each `<label>` is visible when its input is empty — label text is not only in placeholder.
  - How it's verified: Assert each `<label>` is `toBeVisible()` without filling the input first.
  - Why it matters: Placeholder-as-label fails WCAG 1.3.1 and disappears once the user starts typing.

- Each input has a correct `autocomplete` attribute
  - What it verifies: `autocomplete="name"`, `autocomplete="email"`, `autocomplete="current-password"` are set on the right fields.
  - How it's verified: `expect(page.locator('#input-text')).toHaveAttribute('autocomplete', 'name')` for each field.
  - Why it matters: Missing or wrong `autocomplete` values prevent password managers and mobile keyboards from assisting users.

- Inputs show a visible focus ring on keyboard focus
  - What it verifies: Computed `outline` or `box-shadow` changes between unfocused and focused states.
  - How it's verified: Read computed style before `locator.focus()`; read after; assert at least one property changed.
  - Why it matters: Form fields without visible focus indicators are unusable for keyboard-only users.

**Out of scope for this component:** Required field validation UI and inline error-state styling — no `required` attributes are set on any input and no error CSS classes are defined. Tests for those behaviors have nothing to assert until the feature is added to the HTML.

---

### Select

One native `<select>`: Country (`#select-country`), with label, hint, decorative chevron.

- Select has a programmatically associated label "Country"
  - What it verifies: `<label for="select-country">` exists, is visible, and contains the text "Country".
  - How it's verified: `expect(page.locator('label[for="select-country"]')).toHaveText('Country')`.
  - Why it matters: An unlabeled select gives AT users no announced purpose.

- Default option "Select a country…" is selected on page load
  - What it verifies: The select's initial value is the empty placeholder, not the first real country.
  - How it's verified: `expect(page.locator('#select-country')).toHaveValue('')`.
  - Why it matters: A pre-selected real option could silently submit an unintended choice.

- All five country options are present in the list
  - What it verifies: Philippines, United States, United Kingdom, Australia, and Japan are all available.
  - How it's verified: `page.locator('#select-country option:not([value=""])')` → `toHaveCount(5)`; assert each expected country text via individual text assertions.
  - Why it matters: A missing option is invisible from the UI when the dropdown is collapsed.

- Selecting an option updates the select's value
  - What it verifies: `selectOption()` changes the `select.value`.
  - How it's verified: `page.locator('#select-country').selectOption('ph')` → `expect(locator).toHaveValue('ph')`.
  - Why it matters: A broken value-to-option mapping silently submits the wrong country code.

- Decorative chevron has `aria-hidden="true"`
  - What it verifies: The `▾` span is excluded from the accessibility tree.
  - How it's verified: `expect(page.locator('.pointer-events-none[aria-hidden="true"]')).toHaveAttribute('aria-hidden', 'true')`.
  - Why it matters: Without `aria-hidden`, screen readers announce the decoration as content ("down-pointing triangle"), polluting the label.

- Select is keyboard-focusable and operable with arrow keys
  - What it verifies: The select receives focus via Tab and changes value when arrow keys are pressed.
  - How it's verified: `locator.focus()` → `expect(locator).toBeFocused()`; `page.keyboard.press('ArrowDown')` → assert `select.value` is no longer the placeholder.
  - Why it matters: A `pointer-events-none` overlay or z-index issue can silently block keyboard interaction.

- `aria-describedby` resolves to the visible hint text
  - What it verifies: `aria-describedby="select-country-hint"` maps to an existing, visible element.
  - How it's verified: Locate `#select-country-hint` → `toBeVisible()` and `toHaveText('Used for shipping calculations.')`.
  - Why it matters: A broken `aria-describedby` silently removes the supplementary description from AT.

---

### Cards

Three `<article>` elements: Basic Card, Card with Image, Card with Actions.

- Three card articles are rendered
  - What it verifies: Exactly three `<article>` elements appear inside the Cards section.
  - How it's verified: `page.locator('section[aria-labelledby="heading-cards"] article')` → `toHaveCount(3)`.
  - Why it matters: A CSS grid error can collapse cards off-screen while they remain in the DOM.

- Each card contains a visible `<h3>` heading
  - What it verifies: All three articles have a heading element.
  - How it's verified: For each article locator, `locator.locator('h3')` → `toBeVisible()`.
  - Why it matters: A missing heading breaks the document outline and removes an AT navigation landmark.

- Basic card and Card with Image contain visible body text
  - What it verifies: Descriptive `<p>` copy renders inside the first two cards.
  - How it's verified: `expect(article.locator('p').first()).toBeVisible()` for cards 1 and 2.
  - Why it matters: Overflow-hidden or text color matching background can make content invisible without failing any layout test.

- Card with Image renders the image placeholder region with non-zero height
  - What it verifies: The gradient div used as an image placeholder is visible.
  - How it's verified: Locate the second `<article>`; `expect(article.locator('.h-36')).toBeVisible()`.
  - Why it matters: A real `<img>` with a broken `src` collapses to zero height; this test guards the placeholder shape.

- Image placeholder decorative element has `aria-hidden="true"`
  - What it verifies: The `▦` character inside the placeholder is hidden from AT.
  - How it's verified: `expect(page.locator('[aria-hidden="true"]:has-text("▦")')).toHaveAttribute('aria-hidden', 'true')`.
  - Why it matters: Without `aria-hidden`, screen readers announce the Unicode block character as content.

- Card with Actions renders exactly two buttons — Confirm and Cancel
  - What it verifies: Both action buttons are present and labeled correctly.
  - How it's verified: `page.locator('article').nth(2).locator('button')` → `toHaveCount(2)`; text assertions for "Confirm" and "Cancel".
  - Why it matters: A broken flex layout can hide buttons that are technically in the DOM.

- Card action buttons are keyboard-focusable and show a visible focus ring
  - What it verifies: Confirm and Cancel are in the Tab order and have a visible focus indicator.
  - How it's verified: `locator.focus()` + `expect(locator).toBeFocused()` + computed style diff (`outline`/`box-shadow`) for each button.
  - Why it matters: Card buttons losing focus styles are inaccessible to keyboard-only users.

---

### Alerts

Four alert banners: Info and Success use `role="status"`; Warning and Error use `role="alert"`. All are static and always visible.

- Info alert has `role="status"`
  - What it verifies: The Info alert uses the non-interruptive live region role.
  - How it's verified: Locate the alert containing "Info" text → `toHaveAttribute('role', 'status')`.
  - Why it matters: Using `role="alert"` for informational messages causes unnecessary AT interruptions.

- Success alert has `role="status"`
  - What it verifies: The Success alert also uses the non-interruptive role.
  - How it's verified: Locate the alert containing "Success" text → `toHaveAttribute('role', 'status')`.
  - Why it matters: Same as Info — confirmations should not aggressively interrupt reading flow.

- Warning alert has `role="alert"`
  - What it verifies: The Warning alert uses the assertive live region role.
  - How it's verified: Locate the alert containing "Warning" text → `toHaveAttribute('role', 'alert')`.
  - Why it matters: A warning using `role="status"` may be missed by screen readers that only surface it politely.

- Error alert has `role="alert"`
  - What it verifies: The Error alert uses the assertive role for critical feedback.
  - How it's verified: Locate the alert containing "Error" text → `toHaveAttribute('role', 'alert')`.
  - Why it matters: An error that doesn't assertively notify AT users may go completely unannounced.

- Each alert displays both a title and body text
  - What it verifies: All four alerts render both a `<p class="font-medium">` title and a body `<p>`.
  - How it's verified: For each alert, `locator.locator('p')` → `toHaveCount(2)`; first `<p>` `toHaveText(expected title)`.
  - Why it matters: A template regression can collapse alert content to just the icon.

- Alert icons have `aria-hidden="true"`
  - What it verifies: The decorative icon spans (ℹ, ✓, ⚠, ✕) are excluded from the accessibility tree.
  - How it's verified: All four `<span aria-hidden="true">` icon elements within alerts → `toHaveAttribute('aria-hidden', 'true')`.
  - Why it matters: Without `aria-hidden`, screen readers announce "check mark" or "warning sign" before the alert text.

- All four alerts are visible on page load
  - What it verifies: No CSS `display:none`, `visibility:hidden`, or `hidden` attribute hides any alert at rest.
  - How it's verified: `page.locator('[role="status"], [role="alert"]')` → `toHaveCount(4)`; each → `toBeVisible()`.
  - Why it matters: Alerts hidden by accident (e.g., wrong `hidden` attribute) silently fail to show users critical information.

---

### Badges

Five text badges, two dot indicators (Active, Offline), one count badge.

- All five text badge variants are rendered
  - What it verifies: Default, Info, Success, Warning, and Error text badges are present and visible.
  - How it's verified: Assert each badge by text in the Badges section — `page.locator('section[aria-labelledby="heading-badges"] span.rounded-full:has-text("Default")')` etc., each → `toBeVisible()`.
  - Why it matters: A missing badge variant is invisible in a flex-wrapped layout that reflows without gaps.

- Each text badge displays the correct label
  - What it verifies: Badge labels read "Default", "Info", "Success", "Warning", "Error" — none empty or swapped.
  - How it's verified: `toHaveText()` on each located badge span.
  - Why it matters: A class swap can change badge color while the text stays stale, producing a misleading signal (e.g., red "Success" badge).

- Active dot indicator has `aria-label="Status: active"`
  - What it verifies: The green-dot span communicates its meaning to AT.
  - How it's verified: `expect(page.locator('[aria-label="Status: active"]')).toBeVisible()`.
  - Why it matters: Without `aria-label`, a screen reader announces nothing for a purely visual indicator.

- Offline dot indicator has `aria-label="Status: offline"`
  - What it verifies: The grey-dot span communicates its meaning to AT.
  - How it's verified: `expect(page.locator('[aria-label="Status: offline"]')).toBeVisible()`.
  - Why it matters: Color-only status fails WCAG 1.4.1 when the label is absent.

- Dot indicator inner circles have `aria-hidden="true"`
  - What it verifies: The colored dot `<span>` children are hidden from AT; the parent carries the accessible label.
  - How it's verified: Both inner `<span aria-hidden="true" class="... rounded-full ...">` within the dot indicators → `toHaveAttribute('aria-hidden', 'true')`.
  - Why it matters: Without `aria-hidden` on the dot, AT may announce the dot character separately from the adjacent text label.

- Count badge has `aria-label="12 notifications"` and displays the text "12"
  - What it verifies: The count badge is labeled for AT and the visible number matches the label.
  - How it's verified: `expect(page.locator('[aria-label="12 notifications"]')).toBeVisible()` and `toHaveText('12')`.
  - Why it matters: Without `aria-label`, a screen reader announces only "12" with no context of what is being counted.

---

### Tabs

Three tabs: Overview, Features, Specifications. Keyboard navigation managed by vanilla JS using roving tabindex.

- Overview tab is active on page load (`aria-selected="true"`, `tabindex="0"`)
  - What it verifies: The default active tab is correctly marked for AT and placed in the natural Tab order.
  - How it's verified: `expect(page.locator('#tab-overview')).toHaveAttribute('aria-selected', 'true')` and `toHaveAttribute('tabindex', '0')`.
  - Why it matters: A page load with no active tab leaves AT users without context about the current state.

- Inactive tabs have `aria-selected="false"` and `tabindex="-1"` on page load
  - What it verifies: Features and Specifications tabs are correctly excluded from the Tab order and marked inactive.
  - How it's verified: `expect(page.locator('#tab-features')).toHaveAttribute('aria-selected', 'false')` and `toHaveAttribute('tabindex', '-1')`.
  - Why it matters: Multiple tabs with `tabindex="0"` break the roving tabindex pattern and create unwanted Tab stops.

- Overview panel is visible; Features and Specifications panels are hidden on load
  - What it verifies: Only the active tab's panel is shown.
  - How it's verified: `expect(page.locator('#panel-overview')).toBeVisible()`; `expect(page.locator('#panel-features')).toBeHidden()`; `expect(page.locator('#panel-specs')).toBeHidden()`.
  - Why it matters: All panels visible simultaneously means the tab component is not functioning.

- Clicking the Features tab activates it and reveals its panel
  - What it verifies: Click interaction switches the active tab and shows the correct panel.
  - How it's verified: `page.locator('#tab-features').click()`; assert `#tab-features` has `aria-selected="true"`, `#panel-overview` is hidden, `#panel-features` is visible.
  - Why it matters: A wrong panel ID in `aria-controls` causes the wrong panel to toggle.

- ArrowRight key moves focus from Overview to Features and activates it
  - What it verifies: Right arrow navigates to the next tab per the ARIA tabs keyboard contract.
  - How it's verified: Focus `#tab-overview` → `page.keyboard.press('ArrowRight')` → assert `#tab-features` is focused and `aria-selected="true"`.
  - Why it matters: Without arrow key navigation, keyboard users cannot navigate between tabs — the ARIA pattern requires it.

- ArrowLeft key moves focus from Features back to Overview
  - What it verifies: Left arrow navigates to the previous tab.
  - How it's verified: Focus `#tab-features` → `page.keyboard.press('ArrowLeft')` → assert `#tab-overview` is focused and `aria-selected="true"`.
  - Why it matters: Bidirectional arrow navigation is required by the ARIA tabs pattern.

- Home key jumps to the first tab (Overview) from any position
  - What it verifies: Home key activates the first tab directly.
  - How it's verified: Focus `#tab-specs` → `page.keyboard.press('Home')` → assert `#tab-overview` is focused and `aria-selected="true"`.
  - Why it matters: Without Home/End, navigating a long tablist requires repeated arrow presses.

- End key jumps to the last tab (Specifications) from any position
  - What it verifies: End key activates the last tab directly.
  - How it's verified: Focus `#tab-overview` → `page.keyboard.press('End')` → assert `#tab-specs` is focused and `aria-selected="true"`.
  - Why it matters: Same as Home — required by the ARIA tabs keyboard pattern.

- ArrowRight wraps from Specifications (last tab) back to Overview (first tab)
  - What it verifies: Arrow navigation wraps around at the boundary.
  - How it's verified: Focus `#tab-specs` → `page.keyboard.press('ArrowRight')` → assert `#tab-overview` is focused.
  - Why it matters: Without wrap-around, the last tab becomes a dead end for right-arrow navigation.

- Tab key moves focus out of the tablist, not to the next tab
  - What it verifies: Pressing Tab while on a tab button exits the tablist — arrow keys navigate within it.
  - How it's verified: First click the Features tab so its `tabindex="0"` (ensuring focus is on a non-first tab). Then `page.keyboard.press('Tab')` and assert `document.activeElement` is outside the tablist — `page.evaluate(() => document.activeElement.getAttribute('role'))` must not be `"tab"`.
  - Why it matters: If Tab navigates between tabs instead of Arrow keys, it traps keyboard users inside the tablist.

- `aria-controls` on each tab resolves to its panel's `id`
  - What it verifies: The `aria-controls` attribute correctly points to a real panel element.
  - How it's verified: For each tab, read `aria-controls` → `page.locator('#' + value)` → `toBeAttached()`.
  - Why it matters: A mismatched ID means AT cannot programmatically discover the controlled panel.

---

### Modal

Trigger: `#modal-trigger`. Overlay: `#modal-overlay`. Dialog: `#modal-dialog`. Focus trap and keyboard handlers implemented in vanilla JS.

- Modal overlay is hidden on page load
  - What it verifies: The overlay is not visible before user interaction.
  - How it's verified: `expect(page.locator('#modal-overlay')).toBeHidden()`.
  - Why it matters: A modal visible on load is an immediate UX failure that interrupts page flow.

- Clicking "Open Modal" makes the overlay visible
  - What it verifies: The trigger button's click handler shows the overlay.
  - How it's verified: `page.locator('#modal-trigger').click()` → `expect(page.locator('#modal-overlay')).toBeVisible()`.
  - Why it matters: A broken event binding means the modal never opens.

- Modal dialog has `role="dialog"` and `aria-modal="true"`
  - What it verifies: The dialog is correctly identified to AT as a modal dialog.
  - How it's verified: `expect(page.locator('#modal-dialog')).toHaveAttribute('role', 'dialog')` and `toHaveAttribute('aria-modal', 'true')`.
  - Why it matters: Without these attributes, AT users may not recognize they are inside a dialog, and virtual cursor may escape it.

- Modal has an accessible title via `aria-labelledby`
  - What it verifies: `aria-labelledby="modal-title"` resolves to the visible `<h2>` inside the dialog.
  - How it's verified: Read `aria-labelledby` → locate that ID → `toHaveText('Confirm action')`.
  - Why it matters: An unlabeled dialog forces AT users to explore inside to discover the dialog's purpose.

- Focus moves to the first focusable element inside the modal on open
  - What it verifies: After opening, `document.activeElement` is the close button (`#modal-close`).
  - How it's verified: `page.locator('#modal-trigger').click()` → `page.evaluate(() => document.activeElement.id)` → assert `'modal-close'`.
  - Why it matters: Without focus move, keyboard users remain focused on the trigger behind the open dialog.

- Escape key closes the modal and returns focus to the trigger
  - What it verifies: Pressing Escape closes the overlay and restores focus.
  - How it's verified: Open modal → `page.keyboard.press('Escape')` → `expect(page.locator('#modal-overlay')).toBeHidden()` → `expect(page.locator('#modal-trigger')).toBeFocused()`.
  - Why it matters: Escape is the universally expected keyboard shortcut to dismiss a dialog.

- Clicking the backdrop (overlay, not dialog) closes the modal
  - What it verifies: A click on `#modal-overlay` outside the dialog box closes the modal.
  - How it's verified: Open modal → `page.locator('#modal-overlay').click({ position: { x: 10, y: 10 } })` → `expect(page.locator('#modal-overlay')).toBeHidden()`.
  - Why it matters: A missing backdrop close handler leaves mouse users needing to find the close button.

- Clicking Cancel closes the modal
  - What it verifies: The Cancel button triggers the close handler.
  - How it's verified: Open modal → `page.locator('#modal-cancel').click()` → `expect(page.locator('#modal-overlay')).toBeHidden()`.
  - Why it matters: A broken event binding makes the cancel action a no-op.

- Clicking Confirm closes the modal
  - What it verifies: The Confirm button also triggers the close handler.
  - How it's verified: Open modal → `page.locator('#modal-confirm').click()` → `expect(page.locator('#modal-overlay')).toBeHidden()`.
  - Why it matters: A broken handler traps users in the dialog.

- Focus returns to the trigger button after close, regardless of how the modal is dismissed
  - What it verifies: Closing via Escape, backdrop, Cancel, or Confirm all return focus to `#modal-trigger`.
  - How it's verified: After each close mechanism, `page.evaluate(() => document.activeElement.id)` → assert `'modal-trigger'`.
  - Why it matters: Focus lost to `<body>` after close leaves keyboard users at an arbitrary position in the page.

- Tab wraps from the last focusable element back to the first inside the modal
  - What it verifies: Tab from the last element (Confirm button) wraps to the first (Close button) — focus trap holds.
  - How it's verified: Open modal → Tab to `#modal-confirm` → `page.keyboard.press('Tab')` → `page.evaluate(() => document.activeElement.id)` → assert `'modal-close'`.
  - Why it matters: Without a focus trap, Tab exits the dialog into background content — a WCAG 2.1.2 violation.

- Shift+Tab wraps from the first focusable element to the last inside the modal
  - What it verifies: Shift+Tab from the Close button wraps to the Confirm button.
  - How it's verified: Open modal → focus `#modal-close` → `page.keyboard.press('Shift+Tab')` → assert `#modal-confirm` is focused.
  - Why it matters: Without backward trap, Shift+Tab escapes the dialog on the first try.

- No focusable element outside the modal is reachable via Tab while it is open
  - What it verifies: Tab cycling through all elements never moves focus outside `#modal-dialog`.
  - How it's verified: Open modal → Tab in a loop for `n` presses (where `n` = number of focusable elements + 2); after each press assert `document.activeElement` is a descendant of `#modal-dialog`.
  - Why it matters: Reaching background content through Tab while a modal is open bypasses the dialog's modal contract entirely.

- Body scroll is locked while the modal is open
  - What it verifies: `document.body`'s computed overflow is `hidden` while the overlay is visible.
  - How it's verified: Open modal → `page.evaluate(() => getComputedStyle(document.body).overflow)` → assert `'hidden'`.
  - **Known gap — this test is expected to fail.** The current JS shows the overlay via `display:flex` but never sets `document.body.style.overflow`. This test acts as a regression guard for when the fix is added.
  - Why it matters: Without scroll lock, the page behind the modal scrolls while the dialog is open, creating a disorienting visual artifact.

---

### Table

One table with `aria-label="Sample user data"`. Columns: Name, Role, Status, Joined. Four data rows.

- Table has `aria-label="Sample user data"`
  - What it verifies: The table announces its purpose to AT directly.
  - How it's verified: `expect(page.locator('table')).toHaveAttribute('aria-label', 'Sample user data')`.
  - Why it matters: An unlabeled table forces AT users to scan column headers to infer context.

- Table has a `<caption>` element
  - What it verifies: A `<caption>` is present in the DOM even though it is visually hidden via `sr-only`.
  - How it's verified: `expect(page.locator('table caption')).toBeAttached()`.
  - Why it matters: Some AT implementations prefer `<caption>` over `aria-label`; both present provides maximum compatibility.

- All four column headers have `scope="col"`
  - What it verifies: The `<th>` elements for Name, Role, Status, and Joined all have `scope="col"`.
  - How it's verified: `page.locator('th[scope="col"]')` → `toHaveCount(4)`.
  - Why it matters: Without `scope`, AT cannot associate column headers with their data cells.

- Four data rows are rendered in `<tbody>`
  - What it verifies: The body contains exactly four `<tr>` elements.
  - How it's verified: `page.locator('tbody tr')` → `toHaveCount(4)`.
  - Why it matters: A template error could produce zero or an incorrect number of rows.

- Status column displays correctly labeled badge text for each row
  - What it verifies: Row 1 (Sean) and Row 2 (Jane) show "Active" (green); Row 3 (Carlos) shows "Offline" (grey); Row 4 (Priya) shows "Pending" (yellow).
  - How it's verified: For each row, `page.locator('tbody tr').nth(n).locator('span.rounded-full')` → assert `toHaveText(expected label)` and `toHaveCSS('background-color', expectedRegex)`. Use regex for color: Active rows match `/220,\s*252/` (green-100), Offline rows match `/241,\s*245/` (slate-100), Pending rows match `/254,\s*249/` (yellow-100). Treat these as approximate anchors — exact RGB depends on Tailwind's rendered output.
  - Why it matters: A badge class swap produces the wrong color for a status — a critical visual signal corruption.

- Table container has `overflow-x-auto` for responsive horizontal scrolling
  - What it verifies: The wrapping `<div>` allows horizontal scroll on narrow viewports.
  - How it's verified: `expect(page.locator('div.overflow-x-auto:has(table)')).toBeAttached()`.
  - Why it matters: Without overflow handling, table columns are clipped at narrow widths with no scroll affordance.

- All four row names are present and visible
  - What it verifies: Sean Silverio, Jane Doe, Carlos Reyes, and Priya Nair all render in the Name column.
  - How it's verified: `expect(page.locator('td:has-text("Sean Silverio")')).toBeVisible()` for each name.
  - Why it matters: A rendering error can silently omit rows while the surrounding layout looks correct.

---

### Avatar

Two single avatars: SS (`aria-label="Sean Silverio"`, h-10) and JD (`aria-label="Jane Doe"`, h-12). One group of four: SS, JD, CR, +2 with a single group `aria-label`.

- SS avatar has `aria-label="Sean Silverio"`
  - What it verifies: The SS initials span is labeled for AT users.
  - How it's verified: `expect(page.locator('[aria-label="Sean Silverio"]')).toBeVisible()`.
  - Why it matters: "SS" announced without a label is meaningless to screen readers.

- JD avatar has `aria-label="Jane Doe"`
  - What it verifies: The JD initials span is labeled for AT users.
  - How it's verified: `expect(page.locator('[aria-label="Jane Doe"]')).toBeVisible()`.
  - Why it matters: Same as SS — initials require a label for AT comprehension.

- Group avatar has the full `aria-label` describing all members including overflow
  - What it verifies: The group container announces the complete team composition.
  - How it's verified: Locate the group container and assert `expect(locator).toHaveAttribute('aria-label', /Sean Silverio.*Jane Doe.*Carlos Reyes.*2/)`.
  - Why it matters: Without a group label, AT announces four separate meaningless strings ("SS", "JD", "CR", "+2") with no shared context.

- Individual avatar spans inside the group have `aria-hidden="true"`
  - What it verifies: All four inner spans (SS, JD, CR, +2) inside the group are hidden from AT since the group label covers them.
  - How it's verified: Locate the group element; `locator.locator('[aria-hidden="true"]')` → `toHaveCount(4)`.
  - Why it matters: Without `aria-hidden`, AT announces each avatar individually in addition to the group label — double-announcing all four.

- Overflow indicator "+2" is visible
  - What it verifies: The overflow count span renders with the text "+2".
  - How it's verified: `expect(page.locator('span[aria-hidden="true"]:has-text("+2")')).toBeVisible()`.
  - Why it matters: A CSS overflow or negative margin issue can hide the overflow indicator behind adjacent avatars.

- Circle rendering is covered by the visual regression baseline (`avatar.png`); no separate computed-style test needed.

---

## Accessibility Tests

`tests/accessibility.spec.ts`

- Full-page axe audit returns zero critical or serious violations
  - What it verifies: No automated accessibility violations at the critical or serious impact level exist on the full rendered page.
  - How it's verified: `new AxeBuilder({ page }).analyze()` → `violations.filter(v => ['critical', 'serious'].includes(v.impact))` → assert `length === 0`.
  - Why it matters: axe catches a broad class of structural a11y bugs (missing labels, role misuse, contrast failures) in a single automated pass.

- All interactive elements are in the Tab order or reachable via documented keyboard interaction
  - What it verifies: Every button, input, select, and focusable element has `tabIndex >= 0` or is natively focusable.
  - How it's verified: `page.evaluate()` to collect all elements matching the focusable selector (`button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])`); assert none are excluded unexpectedly. **Static attribute check only** — manual verification with a real keyboard is required for confidence on tab order sequence.
  - Why it matters: A single inadvertent `tabindex="-1"` silently removes an element from keyboard access with no visual indication.

**Out of scope:** Screen reader announcement text and timing (requires assistive technology — NVDA, JAWS, VoiceOver — not simulatable by Playwright). Dynamic live region announcement ordering. `prefers-reduced-motion` behavior.

---

## Responsive Tests

`tests/responsive.spec.ts`

- No horizontal scroll at 375px (mobile)
  - What it verifies: `document.body.scrollWidth <= window.innerWidth` at a typical mobile width.
  - How it's verified: `page.setViewportSize({ width: 375, height: 812 })` → `page.evaluate(() => document.body.scrollWidth <= window.innerWidth)` → assert `true`.
  - Why it matters: Horizontal overflow at mobile forces side-scrolling, breaking mobile UX.

- No horizontal scroll at 768px (tablet)
  - What it verifies: Same check at a typical tablet breakpoint.
  - How it's verified: Same assertion at `width: 768`.
  - Why it matters: Overflow at tablet often indicates a component missing a responsive width constraint.

- No horizontal scroll at 1280px (desktop)
  - What it verifies: Same at the baseline desktop width.
  - How it's verified: Same assertion at `width: 1280`.
  - Why it matters: If this fails, the issue is a fixed-width element wider than 1280px.

- No child element overflows the viewport width at 375px
  - What it verifies: No element's bounding rect extends past `window.innerWidth` at mobile width.
  - How it's verified: `page.evaluate()` finds all elements where `getBoundingClientRect().right > window.innerWidth`; assert the list is empty.
  - Why it matters: `overflow-x-hidden` on a parent can mask `scrollWidth` overflow while content is still visually clipping.

---

## Console Health

`tests/console.spec.ts`

- Page loads with zero console errors
  - What it verifies: No `console.error()` calls or uncaught exceptions fire during initial page load.
  - How it's verified: `page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })`; after `goto` assert `errors.length === 0`. Console listener must be attached before `page.goto()`.
  - Why it matters: Console errors often surface broken asset loads or JS exceptions invisible in the UI.

- Page loads with zero unhandled promise rejections
  - What it verifies: No unhandled `Promise` rejections fire on load.
  - How it's verified: `page.on('pageerror', err => rejections.push(err))`; after load assert `rejections.length === 0`. Console listener must be attached before `page.goto()`.
  - Why it matters: Unhandled rejections silently abort async logic and can leave the page partially initialized.

- No console errors fire after a full modal open/close cycle
  - What it verifies: The modal's event handlers produce no errors during interaction.
  - How it's verified: Attach console listener before the test; open modal via trigger; close via Escape; assert zero error messages captured.
  - Why it matters: A `null` element reference in an event handler throws only at interaction time, not on load.

- No console errors fire after a full tab navigation cycle
  - What it verifies: Clicking through all three tabs and using keyboard navigation produces no errors.
  - How it's verified: Attach console listener; click Features, click Specifications, click Overview; ArrowRight/ArrowLeft through all tabs; assert zero errors.
  - Why it matters: The tab JS uses `document.getElementById()` — a wrong panel ID reference throws a TypeError at runtime.

---

## Visual Regression Baseline

`tests/visual.spec.ts`

On first run, Playwright creates `.png` snapshot files. On subsequent runs it compares against them. Intentionally update snapshots with `--update-snapshots`. Baselines committed to `tests/__snapshots__/`.

Visual regression tests are inherently sensitive to browser and OS rendering differences. Failures must always be reviewed visually before regenerating snapshots. Do not blindly run `--update-snapshots`.

- Buttons section matches baseline
  - What it verifies: The buttons row renders identically to the approved baseline screenshot.
  - How it's verified: `await expect(page.locator('section[aria-labelledby="heading-buttons"]')).toHaveScreenshot('buttons.png')`.
  - Why it matters: Catches unintended CSS regressions — a changed Tailwind CDN version or removed class alters button appearance silently.

- Forms section matches baseline
  - How it's verified: `toHaveScreenshot('forms.png')` on `section[aria-labelledby="heading-inputs"]`.

- Select section matches baseline
  - How it's verified: `toHaveScreenshot('select.png')` on `section[aria-labelledby="heading-select"]`.

- Cards section matches baseline
  - How it's verified: `toHaveScreenshot('cards.png')` on `section[aria-labelledby="heading-cards"]`.

- Alerts section matches baseline
  - How it's verified: `toHaveScreenshot('alerts.png')` on `section[aria-labelledby="heading-alerts"]`.

- Badges section matches baseline
  - How it's verified: `toHaveScreenshot('badges.png')` on `section[aria-labelledby="heading-badges"]`.

- Tabs section matches baseline (default state — Overview tab active)
  - How it's verified: `toHaveScreenshot('tabs-default.png')` on `section[aria-labelledby="heading-tabs"]`.

- Modal open state matches baseline
  - How it's verified: Open modal → `toHaveScreenshot('modal-open.png')` on full page.

- Table section matches baseline
  - How it's verified: `toHaveScreenshot('table.png')` on `section[aria-labelledby="heading-table"]`.

- Avatar section matches baseline
  - How it's verified: `toHaveScreenshot('avatar.png')` on `section[aria-labelledby="heading-avatar"]`.

---

## Hover and Focus State Existence

`tests/interaction-states.spec.ts`

For every interactive element, verify that computed styles change between default, hover, and focus states. Exact values are not asserted — only that something changes. Tests use computed style diffing, not class name inspection (class names are implementation details).

- Primary button: hover changes `backgroundColor`
  - What it verifies: A different background is rendered on hover vs. at rest.
  - How it's verified: Read `backgroundColor` before hover; `await locator.hover()`; read after; assert not equal.
  - Why it matters: A missing `hover:` class makes buttons appear non-interactive.

- Primary button: focus changes `outline` or `box-shadow`
  - What it verifies: A visible ring style is applied on keyboard focus.
  - How it's verified: Read `outline`/`box-shadow` before; `locator.focus()`; read after; assert at least one changed.
  - Why it matters: Invisible focus is a WCAG 2.4.7 failure.

- Secondary button: hover and focus state existence
  - How it's verified: Same computed style diff for `backgroundColor` on hover and `outline`/`box-shadow` on focus.

- Ghost button: hover and focus state existence
  - How it's verified: Same pattern.

- Destructive button: hover and focus state existence
  - How it's verified: Same pattern.

- Full name text input: focus changes `border-color` or `outline`
  - How it's verified: Read `border-color` and `outline` before; `locator.focus()`; read after; assert at least one changed.

- Email input: focus state existence
  - How it's verified: Same pattern.

- Password input: focus state existence
  - How it's verified: Same pattern.

- Textarea: focus state existence
  - How it's verified: Same pattern.

- Country select: focus changes `border-color` or `outline`
  - How it's verified: Same pattern applied to the select element.

- Card Confirm button: hover and focus state existence
  - How it's verified: Same pattern.

- Card Cancel button: hover and focus state existence
  - How it's verified: Same pattern.

- Modal Close button: focus state existence (asserted while modal is open)
  - How it's verified: Open modal; `locator.focus()` on `#modal-close`; assert style change.

- Modal Cancel button: focus state existence (while modal is open)
  - How it's verified: Same.

- Modal Confirm button: focus state existence (while modal is open)
  - How it's verified: Same.

- Tab buttons: hover changes `color` or `border-color`
  - How it's verified: `locator.hover()` on each inactive tab; assert `color` or `border-color` changes.

- Tab buttons: focus-visible ring state existence
  - How it's verified: `locator.focus()` on each tab; assert `outline` or `box-shadow` changes.

---

## Out of Scope

- **Screen reader announcements**: Playwright cannot drive assistive technology. Requires manual testing with NVDA, JAWS, or VoiceOver.
- **`prefers-reduced-motion`**: Tailwind's `motion-reduce:` variants require OS-level system preference — not simulatable via Playwright API.
- **Subjective design quality**: Spacing choices, color palette decisions, and typography scale cannot be automated.
- **Performance under load**: No server; no load testing.
- **`file://` protocol limitations**: Tests running via `file://` cannot verify behavior requiring a real HTTP origin — CORS, `fetch()` to relative URLs, service workers, CSP response headers, or cookies with `SameSite=Strict`.
- **Cross-browser specifics**: Tests run in Chromium by default. Firefox and WebKit configurations can be added to `playwright.config.ts` and run optionally, but browser-specific rendering deltas are not in scope for this component library.
- **Required field validation UI and error state styling**: No `required` attributes are set on any form input and no error CSS classes exist in the current HTML. These tests are deferred until the feature is added to `index.html`.
- **Modal body scroll lock**: Currently not implemented in the JS (modal uses `display:flex`; `document.body.overflow` is never set). A failing test is included in the Modal section as an explicit regression guard for when the fix lands.

---

## Test Conventions

- Each test must fail with a clear, actionable error message — no generic "expected true but got false".
- No flaky tests — timing-dependent assertions must use Playwright's built-in auto-wait, not `page.waitForTimeout`.
- Tests run against the local file via `file://` protocol; no dev server is required.
- Screenshot baselines live in `tests/__snapshots__/` and are committed alongside test files.
- Interaction-states tests use computed style diffing — not class name inspection. Class names are implementation details that can change without breaking visual behavior.
