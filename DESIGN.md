---
name: Claude Code Guide
description: The practitioner's guide to Claude Code, with docs, tutorials, and role-specific tracks at claudecodeguide.dev
colors:
  paper: "#fafaf8"
  ink: "#0f1115"
  muted: "#454b5a"
  accent: "#4f3fd0"
  accent-ink: "#ffffff"
  chip: "rgba(79, 63, 208, 0.1)"
  glass: "rgba(255, 255, 255, 0.62)"
  glass-strong: "rgba(255, 255, 255, 0.8)"
  line: "rgba(15, 17, 21, 0.12)"
  hair: "rgba(15, 17, 21, 0.06)"
  code-wash: "rgba(15, 17, 21, 0.035)"
  surface: "#ffffff"
  surface-2: "#f1f1ee"
  dark-paper: "#181818"
  dark-ink: "#ececec"
  dark-muted: "#b4b4b4"
  dark-accent: "#aea3ff"
  dark-accent-ink: "#181818"
  dark-chip: "rgba(174, 163, 255, 0.12)"
  dark-glass: "rgba(34, 34, 34, 0.55)"
  dark-glass-strong: "rgba(38, 38, 38, 0.78)"
  dark-line: "rgba(255, 255, 255, 0.14)"
  dark-hair: "rgba(255, 255, 255, 0.05)"
  dark-surface: "#222222"
  dark-surface-2: "#2a2a2a"
  signal-info: "oklch(62.3% 0.214 259.815)"
  signal-warning: "oklch(76.9% 0.188 70.08)"
  signal-error: "oklch(63.7% 0.237 25.331)"
  signal-success: "oklch(72.3% 0.219 149.579)"
  signal-idea: "oklch(70.5% 0.209 60.849)"
  chrome-red: "#ff5f57"
  chrome-yellow: "#febc2e"
  chrome-green: "#28c840"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(38px, 9vw, 84px)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(28px, 1.2rem + 1.9vw, 36px)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.7
  body-ui:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Geist Mono', ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
  mono:
    fontFamily: "'Geist Mono', ui-monospace, monospace"
    fontSize: "14px"
    lineHeight: 1.7
  scale:
    micro: "10px"
    label: "11px"
    caption: "12px"
    compact: "14px"
    ui: "15px"
    body: "17px"
    lead: "20px"
    title: "24px"
    headline: "clamp(28px, 1.2rem + 1.9vw, 36px)"
    display: "clamp(38px, 9vw, 84px)"
    display-article: "clamp(36px, 4.2vw + 14px, 54px)"
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "10px"
  glass: "10px"
  xl: "14px"
  2xl: "18px"
  full: "999px"
spacing:
  gutter-mobile: "16px"
  gutter-desktop: "64px"
  section: "64px"
  stack: "22px"
  grid-gap: "14px"
  card-pad: "24px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "48px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "48px"
  button-header:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
  nav-item-active:
    backgroundColor: "{colors.chip}"
    textColor: "{colors.accent}"
    rounded: "{rounded.lg}"
  card:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "24px"
  card-hover:
    backgroundColor: "{colors.glass-strong}"
  pill:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  menu:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: "6px"
---

# Design System: Claude Code Guide

## 1. Overview

**Creative North Star: "The Working Terminal in the Valley"**

The site sits on a landscape. Every page in the redesigned set renders a generated valley scene behind its content, a day image in light theme and a night image in dark, and the interface floats above it on frosted glass panels. The scene is the one piece of atmosphere; everything laid over it stays plain: one sans family (Geist), cool near-black ink on an off-white ground, one violet accent, and hairline borders. The terminal cards and demo output are still real Claude Code sessions rendered in the browser (animated typing, a blinking caret, the borrowed macOS chrome dots), and they now sit on the same glass as everything else instead of on opaque cards.

The voice matches the visuals. It is plain and specific, and it names a caveat instead of papering over it, because the site's premise is explaining Claude Code honestly to people who have never touched a terminal. The homepage is an author page: a first-person headline, a byline chip with a photo, then glass-panelled sections of link cards.

This system rejects the "Dub.co-inspired" warm storytelling direction once sketched in the repo's CLAUDE.md, which never shipped. It also rejects the false-accessibility move of claiming "you don't need to be technical" and then walking the reader straight into slash commands.

**Migration status.** The redesign (commits efd1cac, e1e3e7e, 0a15b94, shipped 2026-09-27) covers the homepage, header, docs, blog, tutorials, and the article treatment. The persona landing pages (`/pm-pilot` and the `/for-*` pages) have not been migrated. They receive the faded scene backdrop from their layouts and resolve the new color tokens through the Fumadocs `fd-*` aliases, but their components still use the old composition: `fd-*` utility classes, uppercase tracked section labels, and `backdrop-blur` utilities outside the `.glass` class. The old 64px `.bg-grid` background still ships on the `/pm-pilot` hero, and also on `/capabilities` and `/journey`. None of that is part of this system; do not copy from those pages.

**Key Characteristics:**
- A generated day/night valley scene behind every redesigned page, full on the homepage and faded to a quiet wash on docs and blog
- Frosted glass panels (`.glass`) as the default surface, opaque surfaces only for menus and drawers
- One family, Geist, at every level; Geist Mono for code, captions, metadata, and labels
- One accent, violet, reserved for primary actions, active navigation, links, focus rings, and the emphasized node in a diagram
- No italics anywhere; emphasis reads as weight
- Real terminal output, with the borrowed macOS chrome dots, kept literal

## 2. Colors

Cool neutral ink on an off-white ground, one violet accent, and translucent glass tints between them. Every value flips between light (`:root`) and dark (`.dark`) under the same token name in `src/app/globals.css`; the Fumadocs `--color-fd-*` and shadcn variables read from these tokens, so docs pages follow automatically.

### Primary
- **Signal Violet** (accent; dark-accent in dark mode): Primary buttons, active nav items, links in prose, focus outlines, the TOC progress line, callout labels, and accent diagram nodes. The dark value lifts to a pale lavender so it holds contrast on the night ground. Its text partner is accent-ink (white in light mode, the dark ground color in dark mode).
- **Violet Chip** (chip / dark-chip): A 10% to 14% violet wash. Active nav background, hover tint on glass links, accent node fill in diagrams.

### Tertiary
- **Terminal Signal Colors** (signal-info, signal-warning, signal-error, signal-success, signal-idea): Semantic states only: demo output lines, callouts that carry a state, diff add/remove. Never decorative.
- **System Chrome** (chrome-red, chrome-yellow, chrome-green): The macOS traffic-light dots on terminal and demo cards. Hardcoded on purpose; they borrow real OS chrome, not the site palette.

### Neutral
- **Ground** (paper / dark-paper): The page background under the scene. Light is an off-white a hair short of pure white; dark is a deep blue-black, never true black.
- **Ink** (ink / dark-ink): Headings, body text, and prose headings at every level on redesigned pages.
- **Muted Slate** (muted / dark-muted): Secondary copy, card blurbs, captions, metadata, sidebar links at rest.
- **Glass** (glass / dark-glass) and **Strong Glass** (glass-strong / dark-glass-strong): The two translucent panel fills. Glass is the resting surface; Strong Glass is the hover and raised state.
- **Line** (line / dark-line): Every border, including the 1px edge on each glass panel and dividers inside cards.
- **Hair** (hair / dark-hair): A fainter line for sidebar hover fills, diagram node fills, and the vertical rules in the scene overlay.
- **Code Wash** (code-wash): The tint behind code block bodies.
- **Surface** (surface / dark-surface) and **Surface 2** (surface-2 / dark-surface-2): Opaque fills for dropdown menus, the mobile drawer, and the Fumadocs card/secondary roles when a component sits outside a docs article.

### Named Rules
**The One Accent Rule.** Violet is the only hue in the interface. It marks what is primary or current (the main call to action, the active page, a link, focus, the node a diagram is about) and nothing else. Signal colors carry state; they never stand in as a second brand color.

**The Borrowed Chrome Rule.** The macOS traffic-light dots use real system colors, not the site's own palette. A component that wants to signal "this is a real terminal" borrows OS chrome faithfully; it does not invent a stylized approximation.

## 3. Typography

**Display Font:** Geist (via `geist/font/sans`, with ui-sans-serif and system-ui fallbacks)
**Body Font:** Geist
**Label/Mono Font:** Geist Mono

**Character:** One sans family carries every heading and every paragraph, and size, weight, and tight negative tracking do the work a second face used to do. Geist Mono marks anything that is metadata or machine output (code, captions, dates, pills, diagram text), which keeps "a heading making a point" visibly apart from "real output from a real tool."

### Hierarchy
- **Display** (600, fluid 38px to 84px, line-height 1.04, -0.045em): The homepage headline, capped near 14 characters per line. Article titles use the same weight and tracking at a smaller clamp (36px to 54px, line-height 1.06).
- **Headline** (600, fluid 28px to 36px, -0.035em): Homepage section heads inside their glass panels. Article H2 uses the title step at -0.025em, H3 the lead step at -0.02em.
- **Title** (600, 24px, -0.015em to -0.02em): Large card titles and article H2. Small card titles use the body or lead step.
- **Body** (400, 17px, line-height 1.7): Article prose on docs and blog, in a 680px column, at every width. The article lead uses the lead step (20px) at 1.55 in muted.
- **Body UI** (400, 15px, line-height 1.5): Card blurbs, section subtitles, button labels.
- **Label** (Geist Mono 400, 11px or 12px): Breadcrumbs, captions, pills, dates, callout labels, the persona name on homepage cards. Sidebar and TOC group headings and the mobile menu's "Paths" heading run uppercase at the label step with 0.06em tracking; that treatment is navigation chrome only.
- **Mono** (Geist Mono, 14px, line-height 1.7): Code block bodies.

**The ramp.** Every size on the site is one of ten steps, defined as `--text-*` tokens in the `@theme static` block of `src/app/globals.css`, so each one is also a Tailwind utility (`text-caption`, `text-headline`):

| Step | Size | Used for |
|---|---|---|
| micro | 10px | Text inside diagrams and SVG badges only. Never body copy. |
| label | 11px | Mono labels, eyebrows, nav group headings |
| caption | 12px | Captions, pills, dates, callout labels |
| compact | 14px | Nav items, sidebar links, code, dense card copy |
| ui | 15px | Card blurbs, subtitles, button labels |
| body | 17px | Article prose |
| lead | 20px | Article lead, H3, small card titles |
| title | 24px | Article H2, large card titles |
| headline | 28px to 36px, fluid | Section heads |
| display | 38px to 84px, fluid | The homepage headline; articles use `display-article` (36px to 54px) |

Tailwind's own `text-xs` (12px) and `text-sm` (14px) sit on the ramp and stay in use. `text-base`, `text-lg`, `text-3xl`, `text-4xl`, `text-5xl` and `text-6xl` do not; they survive only on the landing pages (`/pm-pilot`, the `/for-*` routes and their components), which keep their own scale. Do not pass the custom `text-*` tokens through `cn()` or `cva`: the `cn` package reads an unknown `text-caption` as a color and drops it when a real color class follows. Use `text-xs` or `text-sm` there instead.

### Named Rules
**The No Italics Rule.** Nothing on the site slants. `em`, `i`, `cite`, and `dfn` render upright at weight 500, and blockquotes and syntax themes are forced upright too. Emphasis is weight, never slant.

**The Tight Heading Rule.** Headings tighten as they grow: -0.015em on small titles, -0.02em to -0.035em on section heads, -0.045em on display. Body text keeps normal tracking.

## 4. Elevation

Depth comes from the scene and the glass, not from shadows. The generated valley sits at the back (z-index -1, drifting a 3% scale over 60 seconds); a faint vertical rule overlay (1px hair lines every 216px) sits on it; glass panels float above with a 1px line border and one backdrop filter, `--glass-blur` (blur 16px, saturate 1.2), shared by `.glass`, code blocks, callouts, blockquotes and cards. Resting cards carry no shadow, and the docs article treatment explicitly strips `shadow-sm` from anything inside it. Cards rise on hover by moving, not by casting: a 4px lift, the border turning violet, and the fill stepping from Glass to Strong Glass over 0.4s. The only shadows left are `shadow-lg` on the opaque dropdown menu and mobile drawer, which need to separate from glass beneath them.

The scene has two variants. **Full** (homepage) shows the image at full strength. **Faded** (docs, blog, tutorials, persona pages) drops it to 26% opacity in light and 34% in dark, desaturates it, blurs it 1px, and masks the middle of the page down to 15% so long text reads on a near-plain ground. The day/night swap is a pure CSS crossfade on the `.dark` class (1.2s), so there is no hydration flash. Under `prefers-reduced-motion` the drift, the crossfade, and every homepage animation stop.

### Named Rules
**The Glass Surface Rule.** Glass is the default surface wherever content sits over the scene: header, section-head panels, cards, code blocks, callouts, blockquotes, diagram figures, and pager cards. A glass panel is always the translucent fill plus a 1px line border plus a backdrop blur, never the blur alone. Anything that must stay legible over other glass (dropdown menus, the mobile drawer) goes opaque on Surface instead. Controls are the exception: secondary buttons, inputs, selectors and segmented tabs sit on an opaque control surface (see Buttons), so they read as objects you press rather than panels you read.

**The Raised Control Rule.** Buttons and form controls carry a 0-blur bottom edge (`box-shadow: 0 var(--edge) 0 0`), 2px on primary and 1px on secondary. This is a physical edge, not a cast shadow, and it is the only shadow a resting element may carry. Hover shrinks the edge and moves the control down 1px; press removes the edge and moves it down 2px (1px on secondary). Defined once in `globals.css` as `.btn-primary`, `.btn-secondary`, `.field` and `.seg`; never restyle a control per page.

**The One Scene Rule.** The valley scene is the only image-based atmosphere on redesigned pages. It is rendered once per page by the scene backdrop component, full on the homepage and faded everywhere else. No page adds a second background texture, pattern, or gradient on top of it.

## 5. Components

Plain, high-contrast type on frosted panels. The terminal cards stay literal, because they are real.

### Buttons
- **Shape:** Gently rounded (lg, 10px). The radius scale is `--radius` (0.625rem) multiplied: xs 4px for tags inside diagrams, sm 6px for tags and small controls, md 8px for diagram nodes and sidebar links, lg 10px for buttons, nav items, section-head panels, code blocks, and callouts, xl 14px for every card (homepage, docs section cards, diagram figures), the header, and menus, 2xl 18px for the large feature panels, full for pills, filters, and the byline chip. Every radius comes from this scale; there is no separate 12px card radius.
- **Primary (`.btn-primary`):** Violet with a soft vertical gradient (12% lighter at the top, `--btn-acc-top`), a 1px darker violet border and a 2px darker violet bottom edge (`--btn-acc-edge`), plus a 1px inner top highlight. Accent-ink text, 8px radius, 48px tall on the homepage (44px in panels), 24px horizontal padding, 15px medium label. One per view region. This is the only filled button style on the site.
- **Secondary (`.btn-secondary`):** Opaque control surface (`--ctl-bg`: white in light, #282828 in dark), a soft 1px border (`--ctl-line`) with a heavier bottom border (`--ctl-edge`) and a 1px drop edge (`--ctl-drop`). Ink text, 8px radius. Hover steps to `--ctl-hover`, press to `--ctl-press`. Selected tiles (OS, IDE, plan pickers) add a violet border on the chip tint.
- **Inputs (`.field`):** The secondary surface and borders without the drop edge; hover darkens the border to the edge tone, focus turns it violet with a 3px chip ring.
- **Segmented tabs (`.seg`):** A recessed track on the code fill; the active option is a `.btn-secondary`, inactive options are flat text.
- **Outline:** A 1px line border on transparent, used for the essay call to action; hover fills with the chip tint.
- **Hover / Press / Focus:** Hover and press follow the Raised Control Rule; `prefers-reduced-motion` drops the movement and keeps the color change. Focus is a 2px violet outline at 2px offset on every interactive element.

### Chips
- **Style:** Pills in Geist Mono at 11.5px to 12px, muted text, a 1px line border, full radius, 2px by 10px padding.
- **State:** Blog filter pills sit on glass; the pressed filter inverts to an ink fill with ground-colored text.

### Cards / Containers
- **Corner Style:** xl (14px) on homepage link cards, docs section cards and diagram figures, 2xl (18px) on large panels such as the three-step journey and the author block.
- **Background:** Glass, with a 1px line border.
- **Shadow Strategy:** None at rest; see Elevation for the hover lift.
- **Internal Padding:** 24px standard, 32px on the two-up practice cards at desktop, 16px by 20px on compact persona cards.
- **Section heads:** Each homepage section title sits in its own small glass panel (10px radius, 20px by 14px padding) with an optional muted subtitle, and an optional glass "more" link aligned to its right.

### Navigation
- **Header:** A floating glass bar, sticky with an 8px top gap on mobile and 20px on desktop, 56px tall (60px desktop), xl radius, capped at 1312px wide. The wordmark is an SVG valley-line logo plus "Claude Code Guide" in 16px semibold. Nav items are 14px medium; active items take the violet chip fill with violet text. A "Paths" dropdown and the mobile drawer open as opaque Surface menus with `shadow-lg`.
- **Header action:** "Start free" is a `.btn-secondary`, 40px tall. In the opaque mobile drawer it becomes the outline button. It never competes with the violet primary.
- **Docs sidebar:** Transparent over the faded scene. Links are 14px muted with a 6px radius and a hair fill on hover; the active link is violet on the chip tint. The right TOC uses a 2px line rail that fills violet from the top down to the active heading.

### Terminal / Demo Cards
- **Chrome:** macOS traffic-light dots in the borrowed system colors, on a code-wash title bar.
- **Surface:** Glass with the shared `--glass-blur` (16px blur, 1.2 saturation), xl radius.
- **Content:** Monospace, animated typing, blinking caret block. Success is green, warning amber, error red, commands bold ink, plain output muted.

### Code Blocks and Callouts
- **Code blocks:** A glass figure (10px radius, 1px line border, the shared `--glass-blur`) with a 40px mono filename bar and a copy control, then a code-wash body at 14px / 1.7.
- **Callouts:** The same glass box with 16px by 18px padding and a 12px mono label in violet on the left.

### Diagrams
- **Figure:** A glass panel (xl, 14px radius, 24px padding) in 12px Geist Mono, with a caption row under a 1px line divider; the figure ID renders in violet.
- **Nodes:** 8px-radius boxes with a 24% ink stroke on a hair fill. Tones are base, accent (violet stroke and chip fill), and ghost (dashed, muted). Connectors switch from vertical to horizontal at a 640px container width, so a diagram reflows the same way in the article column as on a phone.

## 6. Do's and Don'ts

### Do:
- **Do** put content that sits over the scene on a glass panel: translucent fill, 1px line border, and backdrop blur together.
- **Do** keep violet for the single primary action, the current page, links, focus, and the emphasized diagram node.
- **Do** set every heading in Geist semibold with negative tracking, tightening as the size grows (-0.015em to -0.045em).
- **Do** use Geist Mono for metadata and machine output: dates, captions, pills, code, diagram text.
- **Do** render terminal and demo content as real, working sessions (animated typing, genuine output, a blinking caret), never a static screenshot standing in for the real thing.
- **Do** keep the macOS chrome dots as the literal system colors, not a stylized approximation.
- **Do** reserve the five semantic OKLCH signal colors for state.
- **Do** give every interactive element the 2px violet focus outline at 2px offset.
- **Do** name the caveat in copy rather than smoothing it over.

### Home desk, ruled lists and the theme sweep (added 2026-12-31)

- **The desk** (`src/components/home/job-desk.tsx`, `.jd-*` in `globals.css`, copy in `src/data/job-desk.ts`). The home page hero does what the tagline says on the first screen. A ruled rail lists the ten jobs; hovering, focusing or clicking one swaps the framed engraving to that job's room and sets a prompt card on it, with violet fields to fill in and a Copy button. Each rail row also holds a plain link to the job's page, and phones keep the job cards as links and switch prompts with a chip row. The art leans a few pixels away from the pointer. One prompt per job, written to the "goal, material, limits, check" shape; add a job only when its page exists.
- **Ruled list** (`.ruled`, `.ruled-row`). Rows on hairlines with an engraved icon, a title, a blurb and an arrow, like the contents page of a field guide. Hover fills the row with Violet Chip, slides a 2px violet marker in at the left edge and moves the arrow 3px. Use it in place of a grid of identical cards when the items are a list to scan. The desk rail uses the same marker and arrow.
- **Paper** (`.paper`). The glass fill and line without the backdrop blur. Use it for cards on a plain page that hold engraved ink: a blurred backdrop stops the ink from blending into its own card.
- **Ink needs a ground.** `mix-blend-mode` on `.engr-ink` only works when the nearest isolated ancestor has a background, so every layout wrapper that sets `isolate` also sets `bg-[var(--bg)]`. Small icons add `.engr-icon`, which lifts the scan's off-white to pure white.
- **Theme sweep** (`theme-toggle.tsx`, `.theme-sweep`). The new theme is revealed through a circle that grows from the toggle (View Transitions). Browsers without it, and reduced motion, get the plain switch.
- **Reading line** (`.site-bar::after`). A 1px violet line under the header fills as the page scrolls, CSS only (`animation-timeline: scroll()`).
- **Docs index** (`section-index.tsx`, `.di-*`). Each section opens on a strip of the landscape that also closes its pages in the footer, then a mono section number, the name, and its pages on a ruled list. The old centered hero, uppercase eyebrow and line-art cards are gone.
- **Ink bars** (`src/components/figures/ink-bars.tsx`, `.ink-bars-*`, `<InkBars>` in MDX). The site's bar chart: an ink outline filled with hatching, like the engravings. Every value is printed beside its bar, one row may take the accent, and bars are drawn in as the figure scrolls into view. Use it for measured numbers only, and name the source in the caption.
- **Header search.** A raised control next to the theme toggle opens the Fumadocs search dialog; `/` opens it from anywhere outside a text field.

### Don't:
- **Don't** set anything in italics. Emphasis is weight 500.
- **Don't** add a second background (grid, pattern, gradient, or image) on a page that renders the valley scene. The old `.bg-grid` is legacy on unmigrated pages, not a pattern.
- **Don't** put shadows on resting cards. Hover is a lift, a violet border, and a stronger glass fill.
- **Don't** introduce a second display face or a second accent hue.
- **Don't** make dropdowns or drawers glass; they sit over other glass and need the opaque Surface.
- **Don't** add gradient text. The `.text-fade` class survives only as a name on old markup and renders plain ink.
- **Don't** put an uppercase tracked label above a section heading. Uppercase mono is reserved for navigation group labels in the sidebar, TOC, and mobile menu.
- **Don't** claim the site is "for non-technical people" and then require a terminal without naming that tension.
- **Don't** copy styling from `/pm-pilot` or the `/for-*` pages until they are migrated.

## Reading pages: ruler, ink headings, paper panels (added 2026-12-31)

- **Section ruler** (`SectionRuler`): the hairline under an article's byline is a ruler with one tick per page of the section (docs), per post (blog, oldest first) or per translated page (Bangla). The page being read is the 2px violet tick, pages already read are ink, the rest are faint. Pointing at a tick names its page in the mono caption; the caption otherwise reads "Foundations 5 of 26". Ticks are pointer-only shortcuts and stay out of the tab order, because the sidebar already lists the same pages.
- **Crumbs are links** when they have somewhere to go (`docs`, the section, `blog`, `বাংলা`).
- **Prose headings are ink at every level.** A heading links to itself, so it must not take the violet link color. On hover a mono violet `#` appears in the left margin.
- **Paper, not glass, inside prose.** Code blocks, callouts and blockquotes sit on the flat page ground, so they carry no backdrop blur. Callouts keep a 2px rule on the left: violet for notes and tips, ink for warnings.
- **Previous and next** are two ruled rows with a violet underline that draws in on hover, not cards. Blog posts use the same rows for older and newer.
- **Blog post rail** (`PostRail`): from 1280px a post with three or more sections lists them in the right margin, with the same fill-from-the-top line as the docs TOC. Related posts are a ruled list.
- **Guide pages use the same header** (`GuideHeader`): job guides (all six hubs, English and Bangla), tutorials, the free tools and PM Pilot open with the article header and a ruler over their own set (the hub's guides, the tutorial track, the tools, the PM Pilot pages). The old back link and uppercase hub eyebrow are gone; the first crumb is the way back. "What's next" is a ruled title-size link and related guides are a ruled list.
