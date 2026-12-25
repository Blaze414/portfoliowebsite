---
version: alpha
name: Al Zadid Yusuf Portfolio
description: An engineering drawing sheet for a software engineer's work. Graph paper, hairlines, condensed signage type and one orange accent.
colors:
  primary: "#ff571a"
  on-primary: "#0b131e"
  background: "#0b131e"
  on-background: "#e9eff2"
  surface: "#101a28"
  on-surface: "#e9eff2"
  on-surface-variant: "#90a1ad"
  outline: "#2b4050"
  light-primary: "#c23400"
  light-on-primary: "#faf9f4"
  light-background: "#f7f4ed"
  light-on-background: "#0f1b29"
  light-on-surface-variant: "#55606d"
typography:
  display:
    fontFamily: Big Shoulders Display
    fontSize: 60px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.025em
  heading:
    fontFamily: Big Shoulders Display
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.025em
  title:
    fontFamily: Archivo
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: Archivo
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.625
  tech:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.625
rounded:
  sm: 2px
spacing:
  grid: 32px
  gutter: 24px
  section: 112px
components:
  button-primary:
    backgroundColor: "{colors.on-background}"
    textColor: "{colors.background}"
    rounded: "{rounded.sm}"
    padding: 12px
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
  card-text:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-variant}"
  light-button-primary-hover:
    backgroundColor: "{colors.light-primary}"
    textColor: "{colors.light-on-primary}"
  light-text:
    backgroundColor: "{colors.light-background}"
    textColor: "{colors.light-on-surface-variant}"
---

# Design

## Overview

The site reads like an engineering drawing: a graph-paper ground, hairline rules, sharp corners and one signal-orange accent. Dark blueprint navy is the default and warm paper is the light theme. The live values are the CSS variables in `src/index.css`.

## Colors

Orange carries links on hover, the location in the hero, focus rings and the scroll ruler. The light theme uses a deeper orange because the bright one fails AA contrast on paper.

## Typography

Big Shoulders Display is for the name, section headings and group headings. Archivo is for everything people read. JetBrains Mono appears only on technology lists.

## Layout

Content sits in a 1152px column. Featured projects are one wide card followed by three. Every other project is a row in a grouped list, so the page stays quick to scan.

## Shapes

Corners are 2px. Borders are one hairline. The crosshair mark appears on a featured card on hover.

## Components

- **Hero name:** drawn on a canvas as a particle grid that moves away from the cursor. The first frame must be legible without `requestAnimationFrame`, because browsers pause it in background tabs. The real `h1` stays in the DOM.
- **Project links:** say "Case study", "Source", "Live demo" or "Website". A marketing page is never called a demo.
- **Navigation:** the header marks the current section with a sliding orange underline. Links above the projects jump to each group.
- **Motion:** the name assembles once on load, then sleeps until the cursor returns. Heading rules draw in from the left and featured cards fade in one after another. Everything respects `prefers-reduced-motion`.

## Do's and Don'ts

- Do use real screenshots with alt text, width and height.
- Do keep body copy at 16px and labels at 13px or larger.
- Don't add section numbers, document codes or other decorative labels.
- Don't describe projects as production systems. See `PRODUCT.md`.
