## guimoraes.dev home page: design critique

*Reviewed in one pass instead of two independent reviews, because this session only starts helper agents when asked to.*

### The short version
The page belongs to one person and proves its main claim with measured numbers, which few portfolios do. It undersells them: the results sit in small text under a grey label, and the way to get in touch is at the far end. On phones, the docked terminal and Cria's label cover the text being read. The biggest opportunity is to give the results the size and place the headline already has.

### Does it feel made for Guilherme?
Yes. The pixel logo, Cria, the clock with the visitor's flag, the tilted terminal and the plum glows could not move to another portfolio unchanged. The middle is weaker: "What I do" and the tool list could appear on any developer's site.

The automated scan found six patterns: a blinking caret, a bouncy balloon, gradient text in the footer, Geist as a common font, and one short last line at each size. The caret is right for a terminal and the font is a settled choice, so both stay. The gradient and the bounce agree with the design review. Only the measuring tool caught the 2 px baseline miss in the footer.

### What's working
- **Evidence over claims.** Before and after values with bars say more than adjectives.
- **Honest customization.** Everything made for the visitor is teal, explained, and can be turned off.
- **A clear opening.** One headline, one main button, short supporting text.

### Worth fixing (9)
**On phones, floating pieces cover the text being read.**
The docked terminal and the "Made for your visit" label sit over job descriptions and quotes for the whole scroll.
Fix: dock the terminal only where there is free space beside the text, and drop the label once the visitor scrolls.
Where: `src/styles/terminal.css`, `src/components/organisms/Cria/Cria.tsx`.

**The results are easy to miss.**
The strongest evidence is 14 px text inside the first job, under a generic "Achievements" heading.
Fix: show each new value at display size, with the old value beside it.
Where: `src/components/organisms/Experience/Experience.tsx`.

**The first screen has no way to write.**
Success is an email, but the hero offers a resume, GitHub and LinkedIn. The email is about 3,700 px down on desktop and 5,500 px on a phone.
Fix: add an email action beside the resume.
Where: `src/components/molecules/SocialMedia/SocialMedia.tsx`.

**Section titles look like captions, except one.**
"Experience" and "Writing" are 13 px grey, while "What teammates say" is 36 px. A visitor who skims cannot find the sections.
Fix: give every section title the same readable role.
Where: `src/components/molecules/Section/Section.tsx`, `Teammates.tsx`.

**Text sizes are too close to mean anything.**
Seven sizes sit between 11 and 18 px, and 13, 14, 15 and 16 px share similar jobs.
Fix: reduce to a few named roles.
Where: `src/app/[locale]/(home)/page.tsx`, `Experience.tsx`, `Teammates.tsx`.

**Yellow means both "click" and "look".**
It marks links, the job title and the Achievements heading, so it does not reliably say what can be clicked.
Fix: keep yellow for actions and results.
Where: `page.tsx`, `Experience.tsx`.

**The same facts repeat.**
"Same country as you" appears on three jobs in a row, and most tools are listed under jobs and again in "Tools I work with".
Fix: mark the first matching job, and list under jobs only what the tool list does not say.
Where: `Experience.tsx`, `page.tsx`.

**The terminal opens to an empty box.**
The first screen is one line that asks the visitor to type a help command.
Fix: open with something already answered, and say what the buttons do.
Where: `src/components/organisms/TerminalContact/src/`.

**Writing titles are not headings.**
Someone moving by headings with a screen reader skips all three articles.
Fix: make them `h3`, like the projects.
Where: `src/app/[locale]/(home)/page.tsx`.

### Polish (6)
- **The footer heading uses animated gradient text.** Use one color; size already carries it. `Footer.tsx`.
- **Cria's balloon bounces past its size.** Use a plain ease-out. `src/styles/cria.css`.
- **Footer links are 18 px tall.** Give them at least 24 px. `Footer.tsx`.
- **"Pause animations" sits 2 px off its neighbors' baseline.** Same fix as above. `Footer.tsx`.
- **The terminal's close button is 14 px and shows its cross only on hover.** Enlarge the target and show the cross on focus and touch. `TerminalWindow.tsx`.
- **Four files use colors outside the tokens.** Name them. `Teammates.tsx`, `Overlap.tsx`, `PixelClock.tsx`, `Gem.tsx`.

### How different visitors fare
- **A recruiter with one minute** sees a clear headline, then has to read closely to find the results, and has to know that "Contact" jumps to the end.
- **Someone on a phone, often interrupted** loses part of each paragraph behind the docked terminal.
- **Someone using a screen reader** gets good names and announcements, but no headings in Writing.

### Design health: 26 of 36, good
| | Score | What would raise it |
|---|---|---|
| You can tell what's happening | 3 | The terminal opens to an empty box |
| Speaks the visitor's language | 3 | The results are easy to miss |
| Easy to undo and get out | 4 | |
| Consistent | 2 | Section titles look like captions; Yellow means both; Text sizes are too close |
| Prevents mistakes | 3 | The terminal's close button |
| Nothing to remember | 3 | The first screen has no way to write |
| Fast for people who come back | n/a | One short page |
| Nothing unnecessary | 2 | Floating pieces cover the text; The same facts repeat |
| Helps recover from errors | 3 | The terminal opens to an empty box |
| Help when it's needed | 3 | The terminal opens to an empty box |

### Worth thinking about
- If a visitor reads only one screen, should it be the headline or the three numbers?
- Does "What I do" say anything the experience does not already prove?

First run for this page, no trend yet.

---

#### All Findings
| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F1 | P2 | 8 | terminal.css, Cria.tsx | On phones, floating pieces cover the text being read | Dock only in free space, drop the label on scroll |
| F2 | P2 | 2 | Experience.tsx | The results are easy to miss | New values at display size |
| F3 | P2 | 6 | SocialMedia.tsx | The first screen has no way to write | Email action in the hero |
| F4 | P2 | 4 | Section.tsx | Section titles look like captions, except one | One readable role |
| F5 | P2 | 4 | page.tsx, Experience.tsx | Text sizes are too close to mean anything | Fewer named roles |
| F6 | P2 | 4 | page.tsx, Experience.tsx | Yellow means both "click" and "look" | Actions and results only |
| F7 | P2 | 8 | Experience.tsx, page.tsx | The same facts repeat | First match only, no repeated tools |
| F8 | P2 | 1 | TerminalContact | The terminal opens to an empty box | Open with an answer |
| F9 | P2 | 4 | page.tsx | Writing titles are not headings | h3 |
| F10 | P3 | 8 | Footer.tsx | The footer heading uses animated gradient text | One color |
| F11 | P3 | 8 | cria.css | Cria's balloon bounces past its size | Ease-out |
| F12 | P3 | 5 | Footer.tsx | Footer links are 18 px tall | 24 px or more |
| F13 | P3 | 4 | Footer.tsx | "Pause animations" sits 2 px off | Shared line box |
| F14 | P3 | 5 | TerminalWindow.tsx | The terminal's close button is 14 px | Larger target, visible cross |
| F15 | P3 | 4 | Teammates, Overlap, PixelClock, Gem | Four files use colors outside the tokens | Tokens |

#### Heuristic Scores
1: 3, 2: 3, 3: 4, 4: 2, 5: 3, 6: 3, 7: n/a, 8: 2, 9: 3, 10: 3

#### Run Details
Method: single-context (helper agents only on request). Production build at 1440x900 and 390x844, detector on source and URL, `measure align` and `measure optical` at 1440x900. The in-page overlay was skipped, because the URL scan already gave the same data.
