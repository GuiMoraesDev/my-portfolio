---
name: guimoraes.dev
description: A plum night with one pixel guide, where measured results glow yellow
colors:
  night: "#0d020d"
  elevated: "#26101f"
  card: "#35182b"
  text-primary: "#fbf5f9"
  text-secondary: "#d6c2ce"
  text-muted: "#b195a6"
  border-subtle: "#3f1c31"
  border-strong: "#7a4568"
  gold: "#ebb220"
  plum: "#ce8bb3"
  blush: "#daa8c6"
  visit: "#7ff0e2"
  visit-soft: "#123b3b"
typography:
  display:
    fontFamily: "Geist, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Geist, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    letterSpacing: "-0.025em"
  result:
    fontFamily: "Geist, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
  body:
    fontFamily: "Geist, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Geist Mono, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
spacing:
  sm: "8px"
  md: "24px"
  lg: "56px"
  xl: "112px"
components:
  button-primary:
    backgroundColor: "{colors.text-primary}"
    textColor: "{colors.night}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 16px"
  button-secondary:
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 16px"
  tag:
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.md}"
    padding: "6px 12px"
  card-project:
    backgroundColor: "{colors.elevated}"
    rounded: "{rounded.lg}"
    padding: "24px"
  pill-visit:
    backgroundColor: "{colors.visit-soft}"
    textColor: "{colors.visit}"
    padding: "1px 10px"
---

# Design System: guimoraes.dev

## Overview

**Creative North Star: "The Plum Night Workshop"**

A dark plum room, lit softly from behind, where the work on the bench is easy to see. Large, plain type states what the work does, and yellow marks what was measured or what can be opened. The pixel pieces (logo, Cria, clock, Plum Hunt) are the owner's things in the room. They give it a person without standing in front of the evidence.

The North Star name was inferred from PRODUCT.md and the shipped page, not chosen in an interview.

**Key Characteristics:**

- Dark plum canvas with large, soft glows and no hard light
- One sans for reading, one mono for facts
- Yellow for actions and results, teal for anything made for the visitor
- Pixel art for characters and objects, never for text to read

## Colors

A near-black plum with one warm signal and one cool one.

### Primary

- **Gold** (#ebb220): links, calls to action, focus rings, the new value of a measured result.

### Secondary

- **Visitor Teal** (#7ff0e2 on #123b3b): anything tailored to the visit, always with an explanation.

### Tertiary

- **Plum** (#ce8bb3) and **Blush** (#daa8c6): prompts, roles, the job title and the logo.

### Neutral

- **Night** (#0d020d): the page.
- **Elevated** (#26101f) and **Card** (#35182b): project cards and teammate cards.
- **Primary, Secondary and Muted Text** (#fbf5f9, #d6c2ce, #b195a6): headings, sentences, dates and labels.

### Named Rules

**The Two Meanings Rule.** Gold means "you can click this" or "this was measured". Decoration never uses it, except the pixel art and the terminal's caret.

**The Teal Promise Rule.** Teal appears only on something made for the visitor, and it always says why.

## Typography

**Display and Body Font:** Geist. **Label Font:** Geist Mono.

### Hierarchy

- **Display** (600, 60 px, 36 px on phones, line height 1.05): the headline only.
- **Closing heading** (600, 36 px, 30 px on phones): the footer heading only.
- **Result** (500, 24 px): the new value of a measured result.
- **Headline** (600, 24 px): section titles.
- **Title** (500, 18 px): jobs, focus areas, articles and projects.
- **Body** (400, 16 px, line height 1.625, at most 62 characters): sentences.
- **Label** (400, 14 px, mono): dates, tools, old values and calls to action. Tags and pills use 12 px.

### Named Rules

**The Mono Is Data Rule.** Mono is for dates, numbers, commands and tool names. Sentences are always sans.

## Layout

One 1024 px column with 16 px side padding, 32 px from 768 px up. From 768 px, sections put a 160 px title column beside the content. Sections sit 112 px apart, and related ones 56 px. The terminal docks beside the text only from 1200 px, where there is free room.

## Elevation & Depth

Depth comes from tone and light, not shadow: night, then elevated, then card, with blurred plum glows behind. Only things that float have a shadow.

### Shadow Vocabulary

- **Balloon** (`0 25px 50px -12px rgb(0 0 0 / 0.25)`): Cria's balloon.
- **Window** (`0 16px 48px rgba(0, 0, 0, 0.7)`): the open terminal.

## Shapes

Gently rounded: 6 px for buttons and tags, 8 px for project cards, 12 px for teammate cards and the balloon. Borders are 1 px. Pixel art keeps crisp square edges.

## Components

### Buttons

- **Primary:** near-white with night text, 44 px tall. One per view: the resume.
- **Secondary:** a 1 px strong border, elevated on hover: the email.
- **Focus:** a 2 px gold ring with a 2 px gap (`focus-ring`).

### Cards

- **Project card:** a whole-card link that rises 2 px on hover.
- **Teammate card:** holds a quote, is not a link, and does not react to hover.

### Results race

An old and a new bar grow at the same speed, end in true proportion, and state their scale. The final bars show at once with reduced motion or paused animations.

### Visitor pill

Teal on dark teal, with a tooltip that explains what it is based on.

### Terminal and Cria

The terminal is near-black with plum prompts. Cria's balloon is the only light surface, so it reads as speech and not as part of the page.

## Do's and Don'ts

### Do:

- **Do** use the tokens in `src/styles/globals.css`; pixel art, flags and logos keep their own colors.
- **Do** stop endless animations under `:root:has([data-paused="true"])` and with reduced motion.
- **Do** keep targets at least 24 px tall, and main buttons 44 px.

### Don't:

- **Don't** give hover effects to things that cannot be clicked.
- **Don't** let anything but Cria float over the text on narrow screens.
- **Don't** use gradient text or easing that bounces.
- **Don't** put a box around text that needs no frame.
