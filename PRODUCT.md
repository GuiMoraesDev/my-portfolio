# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and hiring managers at product companies in the United States and Europe. They are judging whether Guilherme fits a senior frontend role, and the site succeeds when they send an email about it.

Secondary: engineers who want to see how the work was done, and visitors who are just looking. When needs conflict, the hiring visitor wins.

## Product Purpose

guimoraes.dev is the personal portfolio of Guilherme Moraes, a Senior Software Engineer in Brazil who has worked remotely since 2020. It lets a hiring team check experience, results and working style quickly, then get in touch.

Success is a message about a role.

## Positioning

Frontend systems that stay reliable as products and teams grow, proven by measured results rather than claims.

AI-assisted development with quality gates and the craft of the site itself support this position; they do not replace it.

## Operating Context

- Visitors may arrive from LinkedIn, GitHub, the resume or a direct link. `?from=` or the referrer identifies the source.
- Visitors are often in another time zone, so working-hours overlap with Brazil (UTC−3) is a real hiring question.
- Contact is by email. The resume, GitHub and LinkedIn support the decision.

## Capabilities and Constraints

- One home page: hero, experience, teammates, focus areas, tools, writing and side projects.
- English and Portuguese, with no locale prefix in the URL. All user-facing text ships in both.
- The visitor version adapts to time zone, country, source, past visits and what the visitor told Cria. A standard version is always available.
- Anything customized must be visibly marked and explain its reason. What is collected or saved must match the "See how" text.
- Writing entries link to LinkedIn. Drafts in `src/posts/` are not rendered on the site.

Terminology: **Cria** (the mascot and guide), **Plum Hunt** (the hidden game), **piece** (one of three parts of the plum color code), **standard version** and **visitor version**.

## Brand Commitments

Future design work must keep:

- Cria, the visitor version and its explanations.
- The interactive terminal and Plum Hunt, including the plum palette prize.
- The pixel plum logo, the share image and the guimoraes.dev name.
- English and Portuguese.

## Evidence on Hand

- Results at Resquared, in `src/i18n/locales/`: the same 532 unit tests went from 225 s to 6.7 s, click handling in long lists from 111 ms to under 40 ms, and extension CPU while typing from over 90% to about 5%.
- Roles at Resquared, GlobalPassport (tech lead), Blissbook and Media Contactless, in the same files.
- Three teammate quotes from LinkedIn recommendations, with assets in `public/teammates/`.
- Resume: `public/GM-Resume.pdf`.
- Side projects: taskflow, cria-virtual and Rock Paper Scissors, linked in `src/constants/`.

The repository has no client logos, awards, press or full case studies. Do not invent them, or any new number or quote.

## Product Principles

1. Answer the hiring question first; play never stands between a visitor and the evidence or the contact link.
2. Show a measured result instead of making a claim.
3. Be open about customization: say what is known, how, and let the visitor turn it off.
4. The site is evidence too, so it must be as reliable as the work it describes.
5. Reward curiosity without requiring it.

## Accessibility & Inclusion

Target: WCAG 2.2 AA on every surface, including Cria, the terminal and Plum Hunt. The audit of 2026-12-28 found open gaps, listed in `.impeccable/audit/home.md`.
