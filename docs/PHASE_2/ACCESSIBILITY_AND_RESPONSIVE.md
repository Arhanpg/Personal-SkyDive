# Phase 2 — accessibility, keyboard and responsive behavior

## Accessibility baseline

- Semantic headings describe each page and major card.
- Primary navigation and mobile navigation have accessible labels.
- A skip link moves focus to the main content.
- Every form input has a visible label or an explicit accessible name; helper text explains expected input.
- Icon-only controls provide accessible names.
- Button, select, input, textarea and link controls retain native keyboard behavior.
- Focus-visible outlines are high contrast and are not removed.
- Approval/expiry/failure/uncertain feedback is rendered as visible text and appropriate note/alert/status semantics.
- Status badges always include the literal state name; semantic color is supplementary.
- The command dialog has a dialog role, modal semantics, a title, initial focus, Tab wrapping and Escape dismissal.
- Reduced-motion preferences are respected.
- Browser zoom remains enabled; fixed-canvas scaling is not used.

## Keyboard interaction

- `Alt+Shift+Space`: open/close the browser prototype command bar.
- `Tab` / `Shift+Tab`: move through visible controls.
- `Enter` / `Space`: activate native buttons and switches.
- `Escape`: dismiss the command dialog.
- `Ctrl+Enter` / `Cmd+Enter` inside command bar: submit plan preview.

This shortcut only runs while the prototype page is active; it does not register a Windows/macOS global shortcut.

## Responsive breakpoints

- Wide desktop: full sidebar, top toolbar, context strip and multi-column content.
- Tablet: reduced sidebar width, stacked task/approval content and compact two-column card grids.
- Mobile (700px and below): sidebar replaced by four-item bottom dock; “More” opens a reachable menu; safety strip remains sticky; floating command affordance moves above the dock; content becomes single-column; safe-area insets are observed.
- Narrow mobile (380px and below): low-priority chrome is hidden, text entry remains full width and safety actions stay visible.

## Safety UI principles

- Mode and target scope are shown in the persistent session strip.
- Pause, Take over and Stop remain visible on active sessions.
- Offline remote commands explicitly report “not delivered” and are not queued.
- Approval displays exact action, target, consequence, data route, redacted payload and expiry.
- No safety state is expressed by color alone.
- Native capture/microphone/input controls are absent in this phase; the UI labels all samples as synthetic.

## Verification

Playwright tests assert accessible control names, labeled fields, keyboard focus and modal dismissal; the mobile suite asserts the dock, PWA metadata and absence of horizontal overflow at the target viewport. Automated axe/WCAG certification and native screen-reader testing are release-hardening activities and are not claimed as complete in Phase 2.
