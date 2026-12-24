# Tour Spotlight Spec

Short name: `tour-spotlight`
Request: "the tour doesn't properly highlight each portion as it doesn't make the background dark and only keep the selected portion visible"

Status: draft for review. No code changes yet.

---

## 1. Problem

The guided tour ("Citizen Walkthrough" / handleiding) highlights only the current step target. It does not dim the rest of the page.

Today, when a step starts, `applyHighlightForStep` in `components/portal-context.tsx`:

1. Adds the class `btcl-guide-highlight` to the element matched by `step.selector`.
2. Scrolls the element into view (`scrollIntoView` with `block: 'center'`).

The class in `app/globals.css` adds a green outline, a soft box shadow, and `z-index: 45`. Nothing covers the page, so the user cannot tell at a glance which part of a busy page is the current step.

The user wants the standard "spotlight" pattern: the whole screen gets dark, and only the selected portion stays fully visible.

---

## 2. Current Code Map

| Area | File | Notes |
| --- | --- | --- |
| Tour state and highlight logic | `components/portal-context.tsx` | `tourActive`, `tourSteps`, `tourIndex`, `startTour`, `startWalkthrough`, `stepTour`, `closeTour`, `applyHighlightForStep`, `clearHighlight` (around lines 316–388) |
| Tour tooltip UI | `components/citizen-guidance.tsx` | `#btcl-tour-tooltip`, fixed bottom center, `z-50`, bottom-20 on all screens |
| Welcome dialog & Help Center | `components/citizen-guidance.tsx` | Opens the tour and task walkthroughs |
| Tour step data | `lib/portal-data.ts` | `GuideStep` interface; `HOME_TOUR_STEPS`, `NOTICE_TOUR_STEPS`, `HOME_WALKTHROUGHS`, `NOTICE_WALKTHROUGHS` |
| Highlight and modal styles | `app/globals.css` | `.btcl-guide-highlight`, `html.a11y-high-contrast`, `html.a11y-dark`, `html.a11y-reduce-motion`, `.btcl-guide-backdrop` (around lines 349–380) |
| Tour triggers | `components/site-header.tsx`, `components/home-view.tsx` | Header/mobile Tour buttons open the welcome dialog |
| Prototypes (do NOT change) | `design/*.html` | Old static tour script; out of scope |

Relevant facts:

- `applyHighlightForStep` currently runs on a 60 ms delay after `startTour` and `startWalkthrough`, and a 30 ms delay after `stepTour`. The new overlay must render in step with the highlight so the dim layer never lags behind or stays after close.
- The overlay layer must be removed when the tour closes (`closeTour`), when the user presses Escape, when a route changes (`clearHighlight` effect), and when a modal, help panel, or accessibility panel opens (existing effect closes the tour in that case).
- `tourActive` is a single flag shared by the main tour and all task walkthroughs. There is no separate flag for walkthroughs.
- Several steps use the same selector in a row (for example the `internet` walkthrough uses `#quick-services` for all 3 steps). The spotlight must stay correct when the target does not change between steps.
- The step selectors include `header`, `#quick-services`, `#latest-notices`, `#citizen-assistance`, `#notice-filter-section`, `#easy-read-example-section`, `#notice-list-section`, `#hero-search-form`, `#guided-citizen`, `#notice-category`.
- The tooltip is fixed at the bottom center (`fixed bottom-20 left-1/2`), width 540px, max 94vw, `z-50`.
- Dialogs and panels (Help Center, Accessibility panel, Welcome dialog) also use `z-50`; the Help Center floating button uses `z-40`.

---

## 3. Decisions (from the interview)

### 3.1 Spotlight look

- **Dark overlay with a cutout.** The full screen is dimmed except for a rectangle that matches the current step target. The target stays at full brightness and looks normal.
- **Dim strength: medium dark.** Use the same tonal family and opacity as the existing `.btcl-guide-backdrop` (`rgba(23, 35, 28, 0.45)`). Page content stays faintly readable behind the overlay.
- **Keep the current green outline on the target.** The existing `.btcl-guide-highlight` outline (3px green, offset 4px, soft shadow, radius 8px) stays. It must sit on or above the overlay so it stays visible against the dark page.
- **No other frame on the cutout.** Just the cutout plus the existing outline.

### 3.2 Interaction

- **Clicks outside the tooltip are blocked.** The overlay must stop pointer events. The user advances only with Next / Previous / Skip / Close. The highlighted target is not clickable during the tour.
- Clicking the dark area does NOT advance the tour.
- The tooltip stays fully interactive: Next, Previous, Skip, Close, guide language switch.
- The target cutout is visual only; pointer events do not pass through it.

### 3.3 Tooltip

- **Keep the tooltip at the bottom center.** Same position, size, and content as today.
- On small screens the bottom tooltip can cover the target. The spotlight and the scroll logic must account for the tooltip height so the cutout does not sit under the tooltip when the target is near the bottom.

### 3.4 Animation

- **Smooth resize and move** of the cutout between steps when Reduce Motion is off. The dark area and cutout transition smoothly to the next target (position and size).
- **Reduce Motion on:** no transition. The cutout jumps instantly to the new target. This matches the existing `html.a11y-reduce-motion` rule that disables transitions on the highlight and tooltip.

### 3.5 Layers

- **Above page content, below tooltip and open panels.** The overlay must cover the page (including the sticky header and the floating Help Center button) but stay under the tour tooltip, the Help Center panel, the Accessibility panel, and the Welcome dialog.
- This keeps the existing close-on-open behavior consistent: if a panel or dialog opens, the tour already closes, so the overlay is removed anyway. The layering rule guarantees no visual glitch during that transition.

### 3.6 Sticky header

- **Dim the sticky header with the page.** The header is covered like the rest of the page, except when it is the current step target (step 1 of the main and notice tours uses selector `header`).
- Because the header is sticky and stays on top on scroll, it must not paint over the overlay when it is not the target. The overlay layer and the cutout handling must account for that.

### 3.7 Scope of flows

- **All guided flows** get the spotlight: the 4-step main tour from the welcome dialog, and every task walkthrough from the Help Center (internet, bill, notice, complaint, plus search on home). They share the same tour engine, so one implementation covers all of them.

### 3.8 Target size and scrolling

- **Clamp the cutout to the visible area.** Some targets are larger than the viewport (tall sections like `#quick-services`, `#notice-list-section`, or the full-width header). For those, the cutout covers only the part of the target inside the viewport. The area outside the viewport stays dimmed.
- **Keep the current scroll behavior.** When the step changes, scroll the target into view with the current `scrollIntoView({ block: 'center' })`, using `auto` when Reduce Motion is on and `smooth` otherwise.
- Adjust the scroll target so the visible part of the target is not hidden behind the bottom tooltip when possible (see 3.3).

### 3.9 Accessibility modes

- **Adapt the overlay to each mode.** The overlay color and opacity must work in Dark Mode (`html.a11y-dark`), High Contrast (`html.a11y-high-contrast`), and Easy Read (`html.a11y-easy-read`).
  - Dark Mode: use a dark overlay tone that still separates clearly from both the bright cutout and the light-green outline.
  - High Contrast: use a strong opaque or near-opaque black overlay so the bright cutout and the yellow/black outline keep maximum contrast.
  - Easy Read: overlay behaves like the default mode; the tooltip already shows the easy text.
- The existing outline overrides in those modes stay as they are.

### 3.10 Keyboard and focus

- **Keep focus inside the tooltip.**
  - On each step change, focus the Next button (the design prototype did this; the React version currently does not).
  - Trap Tab and Shift+Tab inside the tour tooltip while the tour is open.
  - Escape closes the tour (already handled in `portal-context.tsx`) and must also remove the overlay.
  - Restore focus to a sensible element (the element that opened the tour, or the header Tour button) when the tour closes.

### 3.11 Missing target

- **Dim the full page and keep the tooltip.** If `document.querySelector(step.selector)` returns nothing, show the overlay with no cutout, keep the tooltip visible, and do not skip the step.
- The same rule applies if the target element disappears or is hidden (zero width/height).

---

## 4. Implementation Notes (for later, not done yet)

These are suggestions, not final constraints.

- Render one shared overlay in `CitizenGuidance` (next to `#btcl-tour-tooltip`) or as a sibling in `portal-context`-driven UI, keyed off `tourActive` and `activeStep`. It reads the target's `getBoundingClientRect()`.
- Update the cutout rect on: step change, window resize, scroll, and layout changes (for example, sticky header state). Use a `ResizeObserver` on the target and a scroll/resize listener, all cleaned up on close/unmount.
- A simple robust cutout approach: a fixed full-screen element with `z-index` between page and tooltip, and either:
  - four fixed panels around the cutout (top, bottom, left, right), or
  - a single element with a giant box-shadow spread that forms the cutout hole, or
  - an SVG mask.
  Pick one that supports smooth transitions when Reduce Motion is off, rounded corners, and click blocking. The chosen approach must keep the overlay transparent inside the hole.
- The cutout rect should be padded a few pixels so the existing green outline (`outline-offset: 4px`) sits inside the bright area, not on the dark edge. Suggested padding: 8px on each side, clamped to the viewport.
- Make the highlight element sit above the overlay when it is the current target (existing `z-index: 45` on `.btcl-guide-highlight` can be kept, with the overlay placed just below it). Note that a non-target sticky header must not sit above the overlay.
- Keep the highlight class logic in `portal-context.tsx`; expose the target rect (or the target element ref) through context, or compute the rect in the tooltip component from `activeStep.selector`. Avoid duplicating the DOM query in two places if possible.
- On close, route change, or Escape, remove the overlay immediately, not after a timeout.
- The existing delayed `applyHighlightForStep` calls must be coordinated so the overlay and outline appear together. Prefer a single state-driven render over separate timeouts if practical.
- Tooltip height: measure the tooltip (or reserve its known height) and reduce the usable viewport height when clamping the cutout and computing scroll offset. Do not hard-code one height that breaks when the step text wraps.

---

## 5. Acceptance Criteria

1. Starting the main tour from the welcome dialog dims the whole page except the current step target.
2. Task walkthroughs from the Help Center show the same dim overlay and cutout.
3. Only the current step target stays at normal brightness; everything else, including the sticky header when it is not the target, is dimmed.
4. The current green outline stays visible around the target on top of the overlay.
5. The tour tooltip stays at the bottom center, above the overlay, and all its buttons work.
6. Clicking the dark area or the highlighted target does nothing; only tooltip controls change the step.
7. Moving to Next/Previous smoothly moves and resizes the cutout when Reduce Motion is off; it jumps instantly when Reduce Motion is on.
8. Targets taller than the screen have their cutout clamped to the visible area; the rest of the page stays dimmed.
9. Steps whose selector matches nothing show a fully dimmed page with the tooltip still visible.
10. Consecutive steps with the same selector (for example `#quick-services` in the internet walkthrough) keep a correct, stable cutout.
11. Dark Mode, High Contrast, and Easy Read each show a legible overlay with the cutout and outline still visible.
12. On mobile widths, the tooltip does not hide the highlighted part when the target can be scrolled clear of it.
13. Keyboard: focus moves to Next on each step, Tab stays inside the tooltip, Escape closes the tour and removes the overlay, and focus returns to a sensible place after close.
14. Closing the tour, pressing Escape, changing route, or opening a panel/dialog removes the overlay immediately.
15. The overlay covers the floating Help Center button while the tour is active, but the tooltip and any opened panels stay above the overlay (panels/dialogs open only after the tour closes).

---

## 6. Out of Scope

- The static design prototypes in `design/*.html` are not updated.
- No change to the tour step text, order, or selectors in `lib/portal-data.ts` (unless a target proves unusable during implementation; that would need a new decision).
- No change to the tooltip position or visual style beyond what is needed for layering and focus.
- No change to the welcome dialog content.
- No new dependency for the overlay. Use existing React/CSS tools.
