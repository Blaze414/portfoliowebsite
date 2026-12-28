---
version: alpha
name: Al Zadid Yusuf Portfolio
description: A shelf of real machines for a software engineer's work. Console-shell grey, slate, keyboard type and one red accent.
colors:
  primary: "#ff8c75"
  on-primary: "#1b2327"
  background: "#1b2327"
  on-background: "#eceee8"
  surface: "#262f36"
  on-surface: "#eceee8"
  on-surface-variant: "#aab4b6"
  outline: "#49545b"
  light-primary: "#a62a17"
  light-on-primary: "#ffffff"
  light-background: "#d9dcd6"
  light-surface: "#e9ebe6"
  light-outline: "#acb1aa"
  light-on-background: "#1e2529"
  light-on-surface-variant: "#475157"
typography:
  page:
    fontFamily: SUSE Mono
    fontSize: 72px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.03em
  section:
    fontFamily: SUSE Mono
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.03em
  statement:
    fontFamily: SUSE Mono
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.025em
  group:
    fontFamily: SUSE Mono
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.025em
  subgroup:
    fontFamily: SUSE Mono
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.025em
  lead:
    fontFamily: SUSE
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: SUSE
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: SUSE
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.43
  tech:
    fontFamily: SUSE
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.625
rounded:
  sm: 10px
spacing:
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "6": 24px
  "8": 32px
  "10": 40px
  "12": 48px
  "16": 64px
  "24": 96px
  gutter: 24px
  section-compact: 64px
  section: 96px
  column: 1312px
  control: 44px
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
  machine-swap:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 0.8, 0.2, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: 12px 24px
  button-primary-hover:
    backgroundColor: "{colors.on-background}"
    textColor: "{colors.background}"
  button-small:
    textColor: "{colors.on-background}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    height: "{spacing.control}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: "{spacing.4}"
  card-text:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-variant}"
  light-card:
    backgroundColor: "{colors.light-surface}"
    textColor: "{colors.light-on-background}"
    rounded: "{rounded.sm}"
  light-button-primary:
    backgroundColor: "{colors.light-primary}"
    textColor: "{colors.light-on-primary}"
  light-text:
    backgroundColor: "{colors.light-background}"
    textColor: "{colors.light-on-surface-variant}"
---

# Design

## Overview

The site shows software running on the machine it was built for. A TV, laptop, handheld, keyboard phone and touch phone are drawn in CSS around real screenshots, and the rest of the page takes its look from them: console-shell grey, slate ink, rounded corners and one trigger red. Light is the default and slate is the dark theme.

The first screen answers a recruiter's questions in order: who, what kind of role, what they build, the résumé, and proof. Experience comes straight after it.

Visitors are recruiters and engineers who arrive from a link and skim, often on a phone. So the rules favour fast scanning, one reading column and few choices.

The live values are in `src/index.css` and `tailwind.config.ts`. This file mirrors them, and `src/test/design.test.ts` fails if the colours, heading sizes, layout sizes or corner radius disagree, or if a page uses a one-off font size, radius, colour, spacing step or colour-change duration. Font weights are not tested. Change both files together.

### Where the rules come from

Apple's guidelines are the base, and usability and accessibility win any conflict. There is one spacing scale. The other systems only fill gaps.

| Source | Used here | Left out |
| --- | --- | --- |
| [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/layout) | The base: important content first, alignment, grouping, contrast, 44px controls, larger text, optional motion | Platform materials and native bars |
| [Fluent 2](https://fluent2.microsoft.design/layout) | 4px base unit, reflow as the window grows | Its breakpoints, because Tailwind's are already in place |
| [Carbon](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview) | The spacing scale, and sections one step down on small screens | The component library, made for dense enterprise tools |
| [Atlassian](https://atlassian.design/foundations/spacing) | Roles for small, medium and large spacing, optical corrections | The 80px ceiling, too tight between sections of a single long page |
| [Material 3](https://m3.material.io/foundations/layout/breakpoints/overview) | One pane on medium windows | Multi-pane app layouts, because there is no app here |
| [Ant Design](https://ant.design/docs/spec/layout/) | Even numbers and a fixed gutter | The 24-column grid, meant for dashboards |

## Colors

Red carries the main button, the availability line, links on hover, focus rings and the line under the current section. The dark theme uses a lighter red, because the deep one fails AA contrast on slate.

Use the theme names (`text-muted-foreground`, `border-border`), never a hex value in a component. Body text is the muted colour and headings are the full foreground colour, so weight and colour both show rank.

The machines have their own colours: `--shell`, `--shell-part`, `--shell-edge` and `--shell-accent`. The closing `band` is dark in both themes, so it also needs the `dark` class.

## Typography

SUSE Mono is for the name and headings, because its letters look like they belong on a keyboard. SUSE, its partner, is for everything people read. Both are free under the SIL Open Font License and served from `src/assets/fonts`.

| Role | Class | Below 768px | From 768px |
| --- | --- | --- | --- |
| Page title | `type-page` | 36px | 72px |
| Section heading | `type-section` | 36px | 48px |
| Hero statement | `type-statement` | 20px | 24px |
| Group heading | `type-group` | 24px | 24px |
| Machine caption heading | `type-subgroup` | 20px | 20px |
| Case study tagline | `text-xl md:text-2xl` | 20px | 24px |
| Item title in a list | `font-semibold` | 16px | 16px |
| Lead text | `text-lg` | 18px | 18px |
| Body | none | 16px | 16px |
| Label, link, machine picker, technology list | `text-sm`, `type-tech` | 14px | 14px |

Running text stops at `max-w-measure` (60ch). Nothing people need to read is smaller than 14px. Letters on the drawn keyboard are decoration and hidden from screen readers. Sizes are in rem so they follow the visitor's text size setting.

## Layout

**Grid.** One centred column, 1312px at most, with a 24px gutter at every width. The gutter only shrinks on a phone with very large text. Wrap each section in `page-section` and its content in `page-column`. Anything outside a section, such as the header, uses `page-gutter`. Section padding is 64px on phones and 96px from 768px.

**Spacing.** Use only the steps in the token list: 4, 8, 12, 16, 24, 32, 40, 48, 64 and 96px. They are all on Carbon's scale, and other systems' in-between steps, such as 6 and 20px, are not used.

- 4 and 8px: inside a component, such as an icon and its label.
- 12 to 24px: between items in a group, and padding in cards and buttons.
- 32 to 48px: between groups, and below a section heading.
- 64 and 96px: between groups of projects, and around sections.

Space inside a group is always smaller than the space around it. A negative margin is allowed only to line up something optically, such as an icon button with the edge of the column.

**Alignment.** Everything starts at the left edge of the column. Only the drawn machines and the 404 page are centred.

**White space.** The project shelf is dense and the space around sections is generous. Separate with space first, then a hairline. Use a card only for something that opens.

**Responsive.** Breakpoints are in rem, so large browser text also moves a visitor to the narrower layout.

| Width | Layout |
| --- | --- |
| Below 640px | One column, menu button, full-width contact buttons, skills in two columns |
| 640px | Shelf and credentials in two columns |
| 768px | Full navigation. Skills in three columns |
| 1024px | Hero text beside the machine. Shelf and credentials in three columns, skills in five |

Nothing is removed on small screens. The page never scrolls sideways from 320px up. On a phone with text at 200%, cards and buttons narrow their side padding to 8px, scaled with the text, so words stay whole. Only the email address breaks, before the @.

**Accessibility.** From Apple's guidelines, met in both themes.

- Text has at least 4.5:1 contrast. Someone whose device asks for more contrast gets stronger text and borders.
- Controls are at least 44px. Buttons sit at least 12px apart and links without a border 24px, measured between the edges you can see.
- Hairlines are faint on purpose (about 1.7:1), so nothing depends on seeing one. They reach at least 5:1 when more contrast is asked for.
- Colour never carries meaning alone. The current section also has an underline.
- Keyboard focus is always visible and never hidden by the header.
- Text can grow to 200%, and motion stops for anyone who asks for less.

## Shapes

Corners are 10px everywhere, through `rounded-sm`. Buttons and picker tabs have a 2px border, cards a hairline. The machine drawings are the exception: they keep the corners of the things they show, set in `src/index.css`. They are generic shapes and carry no maker's logo.

## Motion & Micro-interaction

Choosing a machine lifts it into place in 400ms while the last one fades. Nothing else moves on its own: content is there when the page loads, with no fades on scroll. Colour changes and the phone menu take 200ms. Pages fade into each other in 200ms, and a project's screenshot grows into its case study's in 400ms, because it travels further. Everything respects `prefers-reduced-motion`.

## Components

- **Buttons:** `btn-solid` for the one main action in a group, `btn-line` for the others, `btn-line-sm` in toolbars. All have a border, so they share a height.
- **Copy button:** copies the email address. Its icon turns into a tick and "Copied" shows above it for two seconds, or "Copy failed".
- **Icon buttons:** `btn-icon`, a 44px square with a 20px icon.
- **Icons:** [Tabler](https://tabler.io/icons) outline only, including logos. The one exception is the PlayStation mark in the machine picker, from Simple Icons, because Tabler has none and a TV icon would say "television". 16px beside text and 20px (`w-5 h-5`) alone in a button, always in the text's colour. `.tabler-icon` sets the 1.75 stroke. Use one only where it says what a link does or where it goes.
- **Screenshots:** a tiny blurred copy (`blurred` in `src/data/projects.ts`) fills the space until the real one loads. A new screenshot needs its own.
- **Text links:** `text-link` for links that stand alone. It is 44px high, with side padding that widens the target without moving the text.
- **Machines:** the picker in `Machines.tsx`, one featured project per machine. It is a tab list, so arrow keys work. All panels share one grid cell and the stage has a fixed height, so switching never moves the page. A new machine needs an entry in `machines`, a drawing in `src/index.css` and a screenshot in the shape of its screen.
- **Shelf:** `cartridge`, a `<details>` for each other project. Closed, it shows the title and two technologies.
- **Credentials and jobs:** plain text in columns, with no boxes. Dates have their own column from 640px.
- **Closing band:** `band` holds the contact section and the footer.
- **Project links:** say "Case study", "Source", "Live demo" or "Website". A marketing page is never called a demo.
- **Navigation:** the header marks the current section with a sliding red underline. "Projects" leads to the machines, and stays marked on the shelf. Links above the shelf jump to each group.
- **Case study video:** a silent diagram in the dark theme's colours, placed under the paragraph it explains. It has controls, a caption and a poster, never plays by itself, and loads only when played. Its text is at least 13px when the video is shown on a 320px screen.
- **Résumé preview:** the PDF viewer's toolbar uses the site's colours, corners and 44px buttons, set in `src/index.css`. Its page buttons appear only when the résumé has more than one page.

## Do's and Don'ts

- Do use real screenshots with alt text, width and height.
- Do keep body copy at 16px and labels at 14px or larger.
- Do check a changed page at 320, 390, 600, 768, 1024, 1440 and 1920px, in both themes and with large browser text.
- Don't write one-off sizes such as `text-[13px]`, `rounded-[4px]` or `py-7`. Add a token here first if one is missing.
- Don't add a custom cursor, magnetic buttons, pointer glows, coloured side or top stripes, frosted glass or fades on scroll.
- Don't write filler such as "passionate", "driven by" or "end-to-end". Say what was built.
- Don't add section numbers, document codes or other decorative labels.
- Don't describe projects as production systems. See `PRODUCT.md`.
