# Audit: home page (2026-12-28)

Production build of commit bc3dd72. Chromium at 1440, 1024, 768, 390 and 320 px; WebKit for the terminal; axe-core 2.2 AA rules; the Impeccable detector; code review.

| # | Dimension | Score | Key finding |
|---|---|---|---|
| 1 | Accessibility | 2 | Focus loss, silent terminal, hidden footer links |
| 2 | Performance | 3 | Fast, but one chunk with React and Sentry replay is about half the JavaScript |
| 3 | Theming | 3 | Strong tokens, four files with hard-coded UI colors |
| 4 | Responsive | 2 | Terminal input disappears on iPhone-sized WebKit |
| 5 | Implementation integrity | 2 | Session replay is not disclosed |
| | **Total** | **12/20** | **Acceptable** |

Integrity verdict: fail, because of the replay disclosure only. The visual system itself is coherent and specific to this site.

Issues: 0 P0, 7 P1, 7 P2, 2 P3.

## P1

1. **Terminal input disappears on phones.** `TerminalInput.tsx:32`. Typing `/` opens suggestions that cannot shrink and push the input outside the window (WebKit at 390x844, 320x568 and 844x390). Responsive. Fix: cap the list height and let it scroll. `/impeccable adapt`
2. **Terminal output is silent to screen readers.** `TerminalWindow.tsx:86`. The dialog has no live region. WCAG 4.1.3. Fix: make the output a `role="log"`. `/impeccable harden`
3. **Keyboard focus is lost in Cria.** `CriaBalloon.tsx:40,66,72,104`. Focus falls to the page body after choosing an answer, opening a question or closing. WCAG 2.4.3. Fix: move focus to the new content, and to Cria on close. `/impeccable harden`
4. **Cria's open balloon covers focused links.** GitHub and LinkedIn in the footer are fully hidden at 1024 px, LinkedIn at 1440 px. WCAG 2.4.11. Fix: leave room at the page end, or fold the balloon on scroll. `/impeccable adapt`
5. **Tooltips fail the hover and focus rules.** `BasedOn.tsx:53,118`. Escape does not close them and the pointer cannot move onto them. WCAG 1.4.13. `/impeccable harden`
6. **The language button's name is wrong.** `Header.tsx:97`. It omits the visible "PT-BR EN" and is always in English, even on the Portuguese page. WCAG 2.5.3. Fix: a translated name that includes the visible text. `/impeccable clarify`
7. **Session replay is not disclosed.** `instrumentation-client.ts:16-26`. Production is configured to record 100% of sessions with Sentry, while the comment says 10% and "See how" does not mention it. This breaks the PRODUCT.md rule on collected data. Not checked: whether production has a Sentry DSN set. Fix: remove replay or disclose it. `/impeccable clarify`

## P2

1. **Tab completion throws focus away.** `useTerminalInput.ts:76`. Completing `/he` moves focus to the Close button; Shift+Tab does nothing while suggestions show. `/impeccable harden`
2. **Suggestions are not exposed to assistive technology.** `TerminalInput.tsx`. No combobox or listbox semantics. WCAG 4.1.2. `/impeccable harden`
3. **Invalid list, and an output area the axe scan flagged as not keyboard scrollable.** `TerminalWindow.tsx:86,126`. WCAG 1.3.1 and 2.1.1. `/impeccable harden`
4. **Endless motion has no pause control.** Caret, footer heading and background glows. All stop with reduced motion, but WCAG 2.2.2 (level A) asks for a way to stop them on the page. `/impeccable animate`
5. **Smooth scrolling ignores reduced motion.** `layout.tsx:97`. `/impeccable animate`
6. **200% text on a 390 px screen cuts off the language button.** `Header.tsx`. `/impeccable adapt`
7. **Heavy main chunk.** 164 KB of about 332 KB of compressed JavaScript, including Sentry replay. `/impeccable optimize`

## P3

1. Hard-coded colors in `Teammates.tsx:24`, `Overlap.tsx:48,55`, `PixelClock.tsx:70` and `Gem.tsx:7`. `/impeccable polish`
2. The terminal's close button is 14 px and its cross appears only on hover, not on focus or touch. `/impeccable polish`

## Working well

- Measured text contrast on the page is at least 7.48:1, and 6.39:1 in the plum theme. One lower reading on mobile was a measurement artifact.
- No horizontal overflow from 320 to 1440 px at normal text size.
- Largest paint 0.18 s on desktop and about 0.9 s with a slowed phone CPU and network, against a local server. Layout shift is near zero.
- Visible focus outlines on the page controls, real headings and landmarks, and no console errors.

## Detector notes

Seven hits: gradient footer heading, bouncy balloon easing, blinking caret, Geist font and one short last line. All are taste, not defects; the caret also appears under P2.4.

## Not tested

Real devices and screen readers, touch dragging in Safari, and Plum Hunt beyond its opening scene. Contrast was not measured inside Cria or the terminal.

## Order of work

1. `/impeccable harden`
2. `/impeccable adapt`
3. `/impeccable clarify`
4. `/impeccable animate`
5. `/impeccable optimize`
6. `/impeccable polish`
