# Audit: home page after the Impeccable stack (2026-12-28)

Production build of the last branch in the stack. Chromium at 1440, 1024, 768 and 390 px; WebKit for the terminal; axe-core 2.2 AA rules; the Impeccable detector; code review. Compare with `home.md`, the first audit of the same day.

| # | Dimension | Before | Now | Key finding |
|---|---|---|---|---|
| 1 | Accessibility | 2 | 3 | No known AA failure; no real screen reader tested |
| 2 | Performance | 3 | 3 | Faster start, same total JavaScript |
| 3 | Theming | 3 | 3 | Tokens named; the plum theme is still partial |
| 4 | Responsive | 2 | 3 | Nothing cut off or covered; no real phone tested |
| 5 | Implementation integrity | 2 | 4 | Analytics and replay are disclosed; one documented system |
| | **Total** | **12/20** | **16/20** | **Good** |

Integrity verdict: pass.

Issues: 0 P0, 0 P1, 1 P2, 3 P3. All 7 P1, all 7 P2 and both P3 of the first audit are closed, except that P2 7 (heavy main chunk) is closed by loading order, not by total size.

## P2

1. **JavaScript is still about 302 KB compressed.** Sentry now loads after the page, but it still downloads. Leaving out its performance tracing would make it smaller, at the cost of the loading times it reports. That is a product decision.

## P3

1. **Cria's text uses 13 and 15 px**, outside the text roles in `DESIGN.md`. `parts.tsx`, `CriaBalloon.tsx`.
2. **The terminal preview's name** does not include the sample commands drawn inside it. They are decorative and hidden from screen readers. axe flags it.
3. **The plum prize theme** changes only the background and the accent. Cards and borders keep their usual colors.

## Fixed during this audit

- With 200% text at 390 px, the "Read" links in Writing pushed the page 21 px too wide. They now wrap below the title.

## Measured

- Text contrast on the page: at least 7.48:1, and 6.39:1 in the plum theme. At least 7.04:1 in the visible part of Cria and 5.60:1 in the terminal. Lower readings came from text scrolled out of view.
- Keyboard: no focused control was fully covered in 43 Tab steps at any of the four sizes.
- The terminal input stays inside the window with suggestions open in WebKit at 390x844, 320x568 and 844x390.
- Slowed phone (4x CPU): largest paint 0.89 s, main-thread blocking 49 ms, layout shift 0.004. One run each.

## Not tested

Real devices and screen readers, the on-screen keyboard over the terminal, touch dragging in Safari, Plum Hunt's color contrast, and analytics and Sentry against their real projects.
