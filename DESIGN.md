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
  light-surface: "#faf8f5"
  light-outline: "#b9c1cb"
  light-on-background: "#0f1b29"
  light-on-surface-variant: "#55606d"
typography:
  page:
    fontFamily: Big Shoulders Display
    fontSize: 72px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.025em
  section:
    fontFamily: Big Shoulders Display
    fontSize: 60px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.025em
  statement:
    fontFamily: Big Shoulders Display
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.025em
  group:
    fontFamily: Big Shoulders Display
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.025em
  subgroup:
    fontFamily: Big Shoulders Display
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.333
    letterSpacing: -0.025em
  title:
    fontFamily: Archivo
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: -0.025em
  lead:
    fontFamily: Archivo
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: Archivo
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: Archivo
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
  tech:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.625
rounded:
  sm: 2px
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
  grid: 32px
  gutter: 24px
  section-compact: 64px
  section: 96px
  column: 1152px
  control: 44px
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
  enter:
    duration: 500ms
    delay: 0ms
    timingFunction: ease-out
  rule-draw:
    duration: 700ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
components:
  button-primary:
    backgroundColor: "{colors.on-background}"
    textColor: "{colors.background}"
    rounded: "{rounded.sm}"
    padding: 12px 24px
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  button-small:
    textColor: "{colors.on-background}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    height: "{spacing.control}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: "{spacing.6}"
  card-text:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-variant}"
  light-card:
    backgroundColor: "{colors.light-surface}"
    textColor: "{colors.light-on-background}"
    rounded: "{rounded.sm}"
  light-button-primary-hover:
    backgroundColor: "{colors.light-primary}"
    textColor: "{colors.light-on-primary}"
  light-text:
    backgroundColor: "{colors.light-background}"
    textColor: "{colors.light-on-surface-variant}"
---

# Design

## Overview

The site reads like an engineering drawing: a graph-paper ground, hairline rules, sharp corners and one signal-orange accent. Dark blueprint navy is the default and warm paper is the light theme.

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

Orange carries links on hover, the second half of the hero statement, focus rings and the scroll ruler. The light theme uses a deeper orange because the bright one fails AA contrast on paper.

Use the theme names (`text-muted-foreground`, `border-border`), never a hex value in a component. Body text is the muted colour and headings are the full foreground colour, so weight and colour both show rank.

## Typography

Big Shoulders Display is for the name, section headings and group headings. Archivo is for everything people read. JetBrains Mono appears only on technology lists.

| Role | Class | Below 768px | From 768px |
| --- | --- | --- | --- |
| Page title | `type-page` | 48px | 72px |
| Section heading | `type-section` | 48px | 60px |
| Hero statement | `type-statement` | 36px | 48px |
| Group heading | `type-group` | 30px | 30px |
| Subgroup heading | `type-subgroup` | 24px | 24px |
| Card title | `text-xl font-semibold` | 20px | 20px, 24px on the lead card |
| Case study tagline | `text-xl md:text-2xl` | 20px | 24px |
| Item title in a list | `font-semibold` | 16px | 16px |
| Lead text | `text-lg` | 18px | 18px, 20px in the hero |
| Body | none | 16px | 16px |
| Label and link | `text-sm` | 14px | 14px |
| Technology list | `type-tech` | 13px | 13px |

Running text stops at `max-w-measure` (60ch), about 70 to 75 characters in Archivo. That is longer than the 40 to 60 Material suggests, but keeps project rows to two or three lines so the list stays quick to scan. Nothing is smaller than 13px. Sizes are in rem so they follow the visitor's text size setting.

## Layout

**Grid.** One centred column, 1152px at most, with a 24px gutter at every width. The gutter only shrinks on a phone with very large text. Wrap each section in `page-section` and its content in `page-column`. Anything outside a section, such as the header, uses `page-gutter`. The graph paper behind it repeats every 32px, and section padding is two squares on phones and three from 768px.

**Spacing.** Use only the steps in the token list: 4, 8, 12, 16, 24, 32, 40, 48, 64 and 96px. They are all on Carbon's scale, and other systems' in-between steps, such as 6 and 20px, are not used.

- 4 and 8px: inside a component, such as an icon and its label.
- 12 to 24px: between items in a group, and padding in cards and buttons.
- 32 to 48px: between groups, and below a section heading.
- 64 and 96px: between groups of projects, and around sections.

Space inside a group is always smaller than the space around it. A negative margin is allowed only to line up something optically, such as an icon button with the edge of the column.

**Alignment.** Everything starts at the left edge of the column. Screenshots crop from the right, so their titles and sidebars stay visible. Only the contact section and the 404 page are centred, because each asks for a single action. In lists, titles, text and links keep their own column edges from row to row.

**White space.** Rows of projects are dense and the space around sections is generous. Separate with space first, then a hairline. Use a card only for something with an image or a whole-surface link.

**Responsive.** Breakpoints are in rem, so large browser text also moves a visitor to the narrower layout.

| Width | Layout |
| --- | --- |
| Below 640px | One column, menu button, full-width contact buttons, skills in two columns |
| 640px | Credentials in two columns |
| 768px | Full navigation. Featured cards are full width with the image beside the text. Project rows are title and text, with links under the text. Skills in three columns |
| 1024px | Lead card above three cards. Project rows gain a links column. Credentials in three columns, skills in five |
| 1280px | The scroll ruler appears, once the margin can hold it |

Nothing is removed on small screens except the scroll ruler. The page never scrolls sideways from 320px up. On a phone with text at 200%, cards and buttons narrow their side padding to 8px, scaled with the text, so words stay whole. Only the email address breaks, before the @.

**Accessibility.** From Apple's guidelines, met in both themes.

- Text has at least 4.5:1 contrast. Someone whose device asks for more contrast gets stronger text and borders.
- Controls are at least 44px. Buttons sit at least 12px apart and links without a border 24px, measured between the edges you can see.
- Hairlines are faint on purpose (about 1.7:1), so nothing depends on seeing one. They reach at least 5:1 when more contrast is asked for.
- Colour never carries meaning alone. The current section also has an underline.
- Keyboard focus is always visible and never hidden by the header.
- Text can grow to 200%, and motion stops for anyone who asks for less.

## Shapes

Corners are 2px everywhere, through `rounded-sm`. Borders are one hairline. The crosshair mark appears on a featured card on hover.

## Motion & Micro-interaction

The name assembles once on load, then sleeps until the cursor returns. Heading rules draw in from the left and featured cards fade in one after another. Colour changes and the phone menu take 200ms. Pages fade into each other in 200ms, and a project's screenshot grows into its case study's in 400ms, because it travels further. Everything respects `prefers-reduced-motion`.

## Components

- **Buttons:** `btn-solid` for the one main action in a group, `btn-line` for the others, `btn-line-sm` in toolbars. All have a border, so they share a height.
- **Copy button:** copies the email address. Its icon turns into a tick and "Copied" shows above it for two seconds, or "Copy failed".
- **Icon buttons:** `btn-icon`, a 44px square with a 20px icon.
- **Icons:** [Tabler](https://tabler.io/icons) outline only, including logos. 16px beside text and 20px (`w-5 h-5`) alone in a button, always in the text's colour. `.tabler-icon` squares their line ends and sets the 1.5 stroke. Use one only where it says what a link does or where it goes.
- **Screenshots:** a tiny blurred copy (`blurred` in `src/data/projects.ts`) fills the space until the real one loads. A new screenshot needs its own.
- **Text links:** `text-link` for links that stand alone. It is 44px high, with side padding that widens the target without moving the text.
- **Cards:** `spec-card`, with 24px padding, or 32px on the lead card from 1024px.
- **Hero name:** drawn on a canvas as a particle grid that moves away from the cursor. The first frame must be legible without `requestAnimationFrame`, because browsers pause it in background tabs. The real `h1` stays in the DOM.
- **Project links:** say "Case study", "Source", "Live demo" or "Website". A marketing page is never called a demo.
- **Navigation:** the header marks the current section with a sliding orange underline. Links above the projects jump to each group.
- **Case study video:** a silent diagram in the dark theme's colours, placed under the paragraph it explains. It has controls, a caption and a poster, never plays by itself, and loads only when played. Its text is at least 13px when the video is shown on a 320px screen.
- **Résumé preview:** the PDF viewer's toolbar uses the site's colours, corners and 44px buttons, set in `src/index.css`. Its page buttons appear only when the résumé has more than one page.

## Do's and Don'ts

- Do use real screenshots with alt text, width and height.
- Do keep body copy at 16px and labels at 13px or larger.
- Do check a changed page at 320, 390, 600, 768, 1024, 1440 and 1920px, in both themes and with large browser text.
- Don't write one-off sizes such as `text-[13px]`, `rounded-[4px]` or `py-7`. Add a token here first if one is missing.
- Don't add section numbers, document codes or other decorative labels.
- Don't describe projects as production systems. See `PRODUCT.md`.
