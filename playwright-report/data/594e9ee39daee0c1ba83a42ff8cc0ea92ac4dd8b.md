# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: modal.spec.ts >> Modal >> body scroll is locked while the modal is open
- Location: tests\modal.spec.ts:121:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "hidden"
Received: "visible"
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - heading "Component Library" [level=1] [ref=e4]
  - main [ref=e5]:
    - generic [ref=e6]:
      - paragraph [ref=e7]: A living reference of UI components built with Tailwind CSS. Each section below demonstrates a single pattern — structure, variants, and usage notes.
      - generic [ref=e8]:
        - region "Buttons" [ref=e9]:
          - heading "Buttons" [level=2] [ref=e10]
          - generic [ref=e11]:
            - button "Primary" [ref=e12] [cursor=pointer]
            - button "Secondary" [ref=e13] [cursor=pointer]
            - button "Ghost" [ref=e14] [cursor=pointer]
            - button "Destructive" [ref=e15] [cursor=pointer]
            - button "Disabled" [disabled] [ref=e16]
        - region "Form Inputs" [ref=e17]:
          - heading "Form Inputs" [level=2] [ref=e18]
          - generic [ref=e19]:
            - generic [ref=e20]:
              - generic [ref=e21]: Full name
              - textbox "Full name" [ref=e22]:
                - /placeholder: Jane Doe
              - paragraph [ref=e23]: Enter your first and last name.
            - generic [ref=e24]:
              - generic [ref=e25]: Email address
              - textbox "Email address" [ref=e26]:
                - /placeholder: you@example.com
              - paragraph [ref=e27]: We'll never share your email with anyone.
            - generic [ref=e28]:
              - generic [ref=e29]: Password
              - textbox "Password" [ref=e30]:
                - /placeholder: ••••••••
              - paragraph [ref=e31]: Minimum 8 characters.
            - generic [ref=e32]:
              - generic [ref=e33]: Message
              - textbox "Message" [ref=e34]:
                - /placeholder: Write your message here…
              - paragraph [ref=e35]: Maximum 500 characters.
        - region "Select" [ref=e36]:
          - heading "Select" [level=2] [ref=e37]
          - generic [ref=e38]:
            - generic [ref=e39]: Country
            - generic [ref=e40]:
              - combobox "Country" [ref=e41]:
                - option "Select a country…" [selected]
                - option "Philippines"
                - option "United States"
                - option "United Kingdom"
                - option "Australia"
                - option "Japan"
              - generic: ▾
            - paragraph [ref=e42]: Used for shipping calculations.
        - region "Cards" [ref=e43]:
          - heading "Cards" [level=2] [ref=e44]
          - generic [ref=e45]:
            - article [ref=e46]:
              - heading "Basic Card" [level=3] [ref=e47]
              - paragraph [ref=e48]: A simple content container with a title and supporting body copy. No image, no actions.
            - article [ref=e49]:
              - generic [ref=e50]: ▦
              - generic [ref=e51]:
                - heading "Card with Image" [level=3] [ref=e52]
                - paragraph [ref=e53]: A top image region followed by title and body content.
            - article [ref=e54]:
              - heading "Card with Actions" [level=3] [ref=e55]
              - paragraph [ref=e56]: Includes a button row at the bottom for primary and secondary actions.
              - generic [ref=e57]:
                - button "Confirm" [ref=e58] [cursor=pointer]
                - button "Cancel" [ref=e59] [cursor=pointer]
        - region "Alerts" [ref=e60]:
          - heading "Alerts" [level=2] [ref=e61]
          - generic [ref=e62]:
            - status [ref=e63]:
              - generic [ref=e64]: ℹ
              - generic [ref=e65]:
                - paragraph [ref=e66]: Info
                - paragraph [ref=e67]: Your session will expire in 15 minutes.
            - status [ref=e68]:
              - generic [ref=e69]: ✓
              - generic [ref=e70]:
                - paragraph [ref=e71]: Success
                - paragraph [ref=e72]: Your changes have been saved successfully.
            - alert [ref=e73]:
              - generic [ref=e74]: ⚠
              - generic [ref=e75]:
                - paragraph [ref=e76]: Warning
                - paragraph [ref=e77]: This action cannot be undone. Proceed with caution.
            - alert [ref=e78]:
              - generic [ref=e79]: ✕
              - generic [ref=e80]:
                - paragraph [ref=e81]: Error
                - paragraph [ref=e82]: Failed to submit the form. Please check your inputs.
        - region "Badges" [ref=e83]:
          - heading "Badges" [level=2] [ref=e84]
          - generic [ref=e85]:
            - generic [ref=e86]: Default
            - generic [ref=e87]: Info
            - generic [ref=e88]: Success
            - generic [ref=e89]: Warning
            - generic [ref=e90]: Error
            - 'generic "Status: active" [ref=e91]':
              - generic [ref=e93]: Active
            - 'generic "Status: offline" [ref=e94]':
              - generic [ref=e96]: Offline
            - generic "12 notifications" [ref=e97]: "12"
        - region "Tabs" [ref=e98]:
          - heading "Tabs" [level=2] [ref=e99]
          - generic [ref=e100]:
            - tablist "Content sections" [ref=e101]:
              - tab "Overview" [selected] [ref=e102] [cursor=pointer]
              - tab "Features" [ref=e103] [cursor=pointer]
              - tab "Specifications" [ref=e104] [cursor=pointer]
            - tabpanel "Overview" [ref=e105]:
              - heading "Overview" [level=3] [ref=e106]
              - paragraph [ref=e107]: Tabs organize content into separate views, showing one panel at a time. They reduce visual clutter while keeping related content accessible without a page reload.
        - region "Modal / Dialog" [ref=e108]:
          - heading "Modal / Dialog" [level=2] [ref=e109]
          - button "Open Modal" [ref=e110] [cursor=pointer]
        - region "Table" [ref=e111]:
          - heading "Table" [level=2] [ref=e112]
          - table "Sample user data" [ref=e114]:
            - caption [ref=e115]: Sample user data with name, role, status, and join date columns.
            - rowgroup [ref=e116]:
              - row "Name Role Status Joined" [ref=e117]:
                - columnheader "Name" [ref=e118]
                - columnheader "Role" [ref=e119]
                - columnheader "Status" [ref=e120]
                - columnheader "Joined" [ref=e121]
            - rowgroup [ref=e122]:
              - row "Sean Silverio Admin Active Jan 2024" [ref=e123]:
                - cell "Sean Silverio" [ref=e124]
                - cell "Admin" [ref=e125]
                - cell "Active" [ref=e126]:
                  - generic [ref=e127]: Active
                - cell "Jan 2024" [ref=e128]
              - row "Jane Doe Editor Active Mar 2024" [ref=e129]:
                - cell "Jane Doe" [ref=e130]
                - cell "Editor" [ref=e131]
                - cell "Active" [ref=e132]:
                  - generic [ref=e133]: Active
                - cell "Mar 2024" [ref=e134]
              - row "Carlos Reyes Viewer Offline Jun 2024" [ref=e135]:
                - cell "Carlos Reyes" [ref=e136]
                - cell "Viewer" [ref=e137]
                - cell "Offline" [ref=e138]:
                  - generic [ref=e139]: Offline
                - cell "Jun 2024" [ref=e140]
              - row "Priya Nair Editor Pending Sep 2024" [ref=e141]:
                - cell "Priya Nair" [ref=e142]
                - cell "Editor" [ref=e143]
                - cell "Pending" [ref=e144]:
                  - generic [ref=e145]: Pending
                - cell "Sep 2024" [ref=e146]
        - region "Avatar" [ref=e147]:
          - heading "Avatar" [level=2] [ref=e148]
          - generic [ref=e149]:
            - generic [ref=e150]:
              - generic "Sean Silverio" [ref=e151]: SS
              - generic "Jane Doe" [ref=e152]: JD
            - 'group "Team: Sean Silverio, Jane Doe, Carlos Reyes, and 2 others" [ref=e153]':
              - generic [ref=e154]: SS
              - generic [ref=e155]: JD
              - generic [ref=e156]: CR
              - generic [ref=e157]: "+2"
  - contentinfo [ref=e158]:
    - generic [ref=e159]: © 2026 Sean John Silverio. All rights reserved.
  - dialog "Confirm action" [ref=e161]:
    - generic [ref=e162]:
      - heading "Confirm action" [level=2] [ref=e163]
      - button "Close dialog" [active] [ref=e164] [cursor=pointer]: ✕
    - generic [ref=e165]:
      - paragraph [ref=e166]: Are you sure you want to proceed? This will apply your changes immediately and cannot be undone.
      - paragraph [ref=e167]: Review your selections carefully before confirming.
    - generic [ref=e168]:
      - button "Cancel" [ref=e169] [cursor=pointer]
      - button "Confirm" [ref=e170] [cursor=pointer]
```

# Test source

```ts
  25  |     await expect(page.locator('#modal-dialog')).toHaveAttribute('aria-modal', 'true');
  26  |   });
  27  | 
  28  |   test('modal has an accessible title via aria-labelledby', async ({ page }) => {
  29  |     await page.locator('#modal-trigger').click();
  30  |     await expect(page.locator('#modal-overlay')).toBeVisible();
  31  |     const titleId = await page.locator('#modal-dialog').getAttribute('aria-labelledby');
  32  |     await expect(page.locator(`#${titleId}`)).toHaveText('Confirm action');
  33  |   });
  34  | 
  35  |   test('focus moves to the first focusable element inside the modal on open', async ({ page }) => {
  36  |     await page.locator('#modal-trigger').click();
  37  |     await expect(page.locator('#modal-overlay')).toBeVisible();
  38  |     await expect(page.locator('#modal-close')).toBeFocused();
  39  |   });
  40  | 
  41  |   test('Escape key closes the modal and returns focus to the trigger', async ({ page }) => {
  42  |     await page.locator('#modal-trigger').click();
  43  |     await expect(page.locator('#modal-overlay')).toBeVisible();
  44  |     await page.keyboard.press('Escape');
  45  |     await expect(page.locator('#modal-overlay')).toBeHidden();
  46  |     await expect(page.locator('#modal-trigger')).toBeFocused();
  47  |   });
  48  | 
  49  |   test('clicking the backdrop closes the modal', async ({ page }) => {
  50  |     await page.locator('#modal-trigger').click();
  51  |     await expect(page.locator('#modal-overlay')).toBeVisible();
  52  |     await page.locator('#modal-overlay').click({ position: { x: 10, y: 10 } });
  53  |     await expect(page.locator('#modal-overlay')).toBeHidden();
  54  |   });
  55  | 
  56  |   test('clicking Cancel closes the modal', async ({ page }) => {
  57  |     await page.locator('#modal-trigger').click();
  58  |     await expect(page.locator('#modal-overlay')).toBeVisible();
  59  |     await page.locator('#modal-cancel').click();
  60  |     await expect(page.locator('#modal-overlay')).toBeHidden();
  61  |   });
  62  | 
  63  |   test('clicking Confirm closes the modal', async ({ page }) => {
  64  |     await page.locator('#modal-trigger').click();
  65  |     await expect(page.locator('#modal-overlay')).toBeVisible();
  66  |     await page.locator('#modal-confirm').click();
  67  |     await expect(page.locator('#modal-overlay')).toBeHidden();
  68  |   });
  69  | 
  70  |   test('focus returns to the trigger button after close, regardless of how the modal is dismissed', async ({ page }) => {
  71  |     await page.locator('#modal-trigger').click();
  72  |     await expect(page.locator('#modal-overlay')).toBeVisible();
  73  |     await page.keyboard.press('Escape');
  74  |     await expect(page.locator('#modal-trigger')).toBeFocused();
  75  | 
  76  |     await page.locator('#modal-trigger').click();
  77  |     await expect(page.locator('#modal-overlay')).toBeVisible();
  78  |     await page.locator('#modal-overlay').click({ position: { x: 10, y: 10 } });
  79  |     await expect(page.locator('#modal-trigger')).toBeFocused();
  80  | 
  81  |     await page.locator('#modal-trigger').click();
  82  |     await expect(page.locator('#modal-overlay')).toBeVisible();
  83  |     await page.locator('#modal-cancel').click();
  84  |     await expect(page.locator('#modal-trigger')).toBeFocused();
  85  | 
  86  |     await page.locator('#modal-trigger').click();
  87  |     await expect(page.locator('#modal-overlay')).toBeVisible();
  88  |     await page.locator('#modal-confirm').click();
  89  |     await expect(page.locator('#modal-trigger')).toBeFocused();
  90  |   });
  91  | 
  92  |   test('Tab wraps from the last focusable element back to the first inside the modal', async ({ page }) => {
  93  |     await page.locator('#modal-trigger').click();
  94  |     await expect(page.locator('#modal-overlay')).toBeVisible();
  95  |     await page.locator('#modal-confirm').focus();
  96  |     await page.keyboard.press('Tab');
  97  |     await expect(page.locator('#modal-close')).toBeFocused();
  98  |   });
  99  | 
  100 |   test('Shift+Tab wraps from the first focusable element to the last inside the modal', async ({ page }) => {
  101 |     await page.locator('#modal-trigger').click();
  102 |     await expect(page.locator('#modal-overlay')).toBeVisible();
  103 |     await page.locator('#modal-close').focus();
  104 |     await page.keyboard.press('Shift+Tab');
  105 |     await expect(page.locator('#modal-confirm')).toBeFocused();
  106 |   });
  107 | 
  108 |   test('no focusable element outside the modal is reachable via Tab while it is open', async ({ page }) => {
  109 |     await page.locator('#modal-trigger').click();
  110 |     await expect(page.locator('#modal-overlay')).toBeVisible();
  111 |     await page.locator('#modal-close').focus();
  112 |     for (let i = 0; i < 5; i++) {
  113 |       await page.keyboard.press('Tab');
  114 |       const isInsideDialog = await page.evaluate(
  115 |         () => document.querySelector('#modal-dialog')!.contains(document.activeElement)
  116 |       );
  117 |       expect(isInsideDialog).toBe(true);
  118 |     }
  119 |   });
  120 | 
  121 |   test('body scroll is locked while the modal is open', async ({ page }) => {
  122 |     await page.locator('#modal-trigger').click();
  123 |     await expect(page.locator('#modal-overlay')).toBeVisible();
  124 |     const overflow = await page.evaluate(() => getComputedStyle(document.body).overflow);
> 125 |     expect(overflow).toBe('hidden');
      |                      ^ Error: expect(received).toBe(expected) // Object.is equality
  126 |   });
  127 | });
  128 | 
```