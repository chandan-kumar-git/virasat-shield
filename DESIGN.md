---
name: Virasat Shield
description: A digital-safety toolkit for community heritage archives, built as lavender clay for the working app and a warm storybook for the reading rooms.
colors:
  lavender-page: "#ece6fb"
  lavender-page-deep: "#ddd2f7"
  clay-cream: "#fffdfb"
  clay-cream-2: "#f6f1ea"
  clay-cream-3: "#efe8de"
  ink: "#1b1722"
  ink-2: "#4a4357"
  ink-3: "#6b6479"
  dock-black: "#121016"
  ink-button: "#221d2a"
  lavender: "#b9a2f2"
  lavender-soft: "#e5dbff"
  lavender-deep: "#6a4bd4"
  lavender-ink: "#2a1a5e"
  orange: "#ffb547"
  orange-ink: "#4a2a00"
  periwinkle: "#96a5ff"
  periwinkle-ink: "#17205c"
  pink: "#ff7cca"
  pink-ink: "#4d0d33"
  mint: "#8fdcc0"
  mint-ink: "#0f3d2c"
  butter: "#ffdd72"
  butter-ink: "#4a3600"
  coral: "#ff9585"
  coral-ink: "#4f1209"
  sky: "#9bd3ff"
  sky-ink: "#0b3253"
  public: "#1d6b3e"
  public-soft: "#d7f3e1"
  community: "#7a5000"
  community-soft: "#ffefc2"
  sacred: "#a3241d"
  sacred-soft: "#ffdcd8"
  ochre-ground: "#dcaa6d"
  ochre-ground-deep: "#cf9a5b"
  storybook-cream: "#fff8ec"
  storybook-paper: "#fbefdc"
  storybook-brown: "#8b4e3b"
  storybook-deep-brown: "#5a2f23"
  storybook-ink: "#2b1710"
  storybook-green: "#4e9f57"
  storybook-orange: "#ee8a2e"
typography:
  display-hero:
    fontFamily: "'Bricolage Grotesque Variable', 'Bricolage Grotesque', system-ui, sans-serif"
    fontSize: "clamp(2.9rem, 7.2vw, 5.6rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  display:
    fontFamily: "'Bricolage Grotesque Variable', 'Bricolage Grotesque', system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 6vw, 4.4rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Bricolage Grotesque Variable', 'Bricolage Grotesque', system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "'Bricolage Grotesque Variable', 'Bricolage Grotesque', system-ui, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "'Onest Variable', 'Onest', system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  lede:
    fontFamily: "'Onest Variable', 'Onest', system-ui, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 400
    lineHeight: 1.55
  label-button:
    fontFamily: "'Bricolage Grotesque Variable', 'Bricolage Grotesque', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    letterSpacing: "-0.01em"
  label:
    fontFamily: "'Onest Variable', 'Onest', system-ui, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 600
rounded:
  xs: "10px"
  sm: "16px"
  md: "24px"
  lg: "34px"
  xl: "44px"
  pill: "999px"
spacing:
  gutter: "clamp(16px, 4vw, 40px)"
  card-pad: "clamp(20px, 3vw, 32px)"
  grid-gap: "24px"
  page-max: "1200px"
  dock-height: "76px"
components:
  button-surface:
    backgroundColor: "{colors.clay-cream}"
    textColor: "{colors.ink}"
    typography: "{typography.label-button}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-primary:
    backgroundColor: "{colors.lavender-deep}"
    textColor: "{colors.clay-cream}"
    typography: "{typography.label-button}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-ink:
    backgroundColor: "{colors.ink-button}"
    textColor: "{colors.clay-cream}"
    typography: "{typography.label-button}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-small:
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "42px"
  input-pill:
    backgroundColor: "{colors.clay-cream-2}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "54px"
  icon-bubble:
    backgroundColor: "{colors.lavender}"
    textColor: "{colors.clay-cream}"
    rounded: "{rounded.pill}"
    size: "46px"
  chip:
    backgroundColor: "{colors.clay-cream-2}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "30px"
  level-public:
    backgroundColor: "{colors.public-soft}"
    textColor: "{colors.public}"
    rounded: "{rounded.pill}"
    height: "30px"
  level-community:
    backgroundColor: "{colors.community-soft}"
    textColor: "{colors.community}"
    rounded: "{rounded.pill}"
    height: "30px"
  level-sacred:
    backgroundColor: "{colors.sacred-soft}"
    textColor: "{colors.sacred}"
    rounded: "{rounded.pill}"
    height: "30px"
  card-clay:
    backgroundColor: "{colors.clay-cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-pad}"
  card-tone-orange:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.orange-ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
  card-tone-periwinkle:
    backgroundColor: "{colors.periwinkle}"
    textColor: "{colors.periwinkle-ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
  card-tone-pink:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.pink-ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
  card-tone-mint:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.mint-ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
  notice:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.butter-ink}"
    rounded: "{rounded.md}"
    padding: "14px 18px"
  segmented-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.clay-cream}"
    rounded: "{rounded.pill}"
    height: "40px"
  dock:
    backgroundColor: "{colors.dock-black}"
    rounded: "{rounded.pill}"
    padding: "8px"
  dock-item-active:
    backgroundColor: "{colors.clay-cream}"
    textColor: "{colors.dock-black}"
    size: "46px"
  storybook-panel:
    backgroundColor: "{colors.storybook-brown}"
    textColor: "{colors.storybook-paper}"
    rounded: "40px"
    padding: "clamp(28px, 5vw, 56px)"
  storybook-paper:
    backgroundColor: "{colors.storybook-paper}"
    textColor: "{colors.storybook-ink}"
    rounded: "26px"
    padding: "clamp(18px, 3vw, 26px)"
  storybook-chip:
    backgroundColor: "{colors.storybook-paper}"
    textColor: "{colors.storybook-deep-brown}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "44px"
  storybook-chip-active:
    backgroundColor: "{colors.storybook-deep-brown}"
    textColor: "{colors.storybook-paper}"
---

# Design System: Virasat Shield

## Overview

**Creative North Star: "The Clay Keepsake Box"**

Virasat Shield is a box of soft, hand-pressed things that keep a community's knowledge safe. The working half of the app (home, checklist, tools, scan, activity, login) is lavender claymorphism: a pale lavender room with slowly drifting colour fields, cream clay slabs that catch light on their top edge and cast long soft shadows, bright pastel tone cards that each carry one 3D clay icon, and a black pill dock anchoring the bottom of the screen. Type is heavy and tight, so headings feel stamped into the clay rather than printed on it. Motion is springy: things lift on hover, settle with a slight overshoot, and press in when tapped.

The reading half (Library, Incident drill, References) opens the lid onto a warm storybook. The page turns ochre, panels become brown and deep-brown book boards, and the actual reading happens on cream paper panels. Illustrations here are flat: layered sky, ground and one motif per cover, no glossy highlights. The world switch is driven by route, never by user choice, and the shell, logo accent and ambient fields all re-tint with it.

Density is relaxed and mobile-first. Every surface is a rounded slab or pill; there are no hairline-bordered boxes and no sharp corners anywhere in the product. Dark mode is a full re-tint of both worlds rather than a filter, and the A4 infographic deliberately stays on a fixed light print palette.

**Key Characteristics:**
- Two worlds, chosen by route: lavender clay (`data-world="lav"`) and warm storybook (`data-world="warm"`).
- Cream clay surfaces with an inner top highlight and a long, soft, lavender-tinted drop shadow.
- Heavy (800), tight-tracked (-0.03em) Bricolage Grotesque display over Onest body.
- Pills everywhere: buttons, inputs, chips, segmented controls, the dock.
- 3D clay icons for content; thin lucide glyphs only for UI controls.
- Springy, transform-only motion that collapses under reduced-motion.

## Colors

A pale lavender room holding cream clay, punctuated by saturated pastel tone cards; the storybook world swaps to ochre, brown and paper.

### Primary
- **Deep Violet Clay** (lavender-deep): the single action colour. Primary buttons, focus rings (3px outline), checked check-pill boxes, the logo accent, select chevrons. In dark mode it lightens to a lilac and primary button text flips to near-black.
- **Lavender Clay** (lavender): icon bubbles inside inputs, the dashboard focus card, scrollbar thumbs, text selection, the admin role dot.
- **Lavender Mist** (lavender-soft): checked check-pill background and menu-icon circles.
- **Midnight Violet** (lavender-ink): text on any lavender surface.

### Secondary
The tone-card family. Each colour always ships with its own dark ink partner for text; the pair is the unit, never the fill alone.
- **Marigold** (orange / orange-ink): the warmest tone card; contributor role dot; the avatar's clay ball.
- **Periwinkle** (periwinkle / periwinkle-ink): tool cards and upload activity.
- **Bubblegum** (pink / pink-ink): tool cards, accent bloom on the focus card.
- **Mint Clay** (mint / mint-ink): completion ticks, security activity, viewer role dot.
- **Butter** (butter / butter-ink): the demo/synthetic-data notice and access activity.
- **Coral** (coral / coral-ink): takedown activity and cautionary tone cards.
- **Sky** (sky / sky-ink): informational tone cards.

### Tertiary
The warm storybook world, active only on Library, Incident drill and References.
- **Ochre Ground** (ochre-ground, ochre-ground-deep): the page background; the body background itself changes while that world is mounted.
- **Book-Board Brown** (storybook-brown): detail panels and incident pages, with paper-coloured text.
- **Deep Bark** (storybook-deep-brown): pressed chips, pills inside brown panels, ledes and bylines on ochre.
- **Storybook Cream** (storybook-cream): the large grid tray that holds the covers; role notes.
- **Printed Paper** (storybook-paper): narrative panels inside brown pages, idle filter chips, card hover fills.
- **Storybook Ink** (storybook-ink): text on paper and cream.
- **Field Green / Lantern Orange** (storybook-green, storybook-orange): illustration accents and the drop cap; Lantern Orange becomes the active-chip and logo accent in dark mode.

### Neutral
- **Lavender Room** (lavender-page, lavender-page-deep): page background of the clay world.
- **Clay Cream** (clay-cream, clay-cream-2, clay-cream-3): card surfaces, then input wells and idle chips, then a third recessed step.
- **Plum Ink** (ink, ink-2, ink-3): primary text, secondary text and ledes, hints and timestamps.
- **Dock Black** (dock-black) and **Ink Button** (ink-button): the dock and the secondary ink button. Both invert to near-white in dark mode.
- Lines are translucent plum, not grey: 10% for dividers and 18% for ghost-button rims.

### Sensitivity (semantic)
The cultural-protocol scale. Each level is a strong text colour on its own soft fill, used together as a pill badge with a small clay dot, or as a tinted card header.
- **Public** (public on public-soft): open to everyone.
- **Community-only** (community on community-soft): members of the source community.
- **Sacred** (sacred on sacred-soft): restricted; blurred covers and lock pills in the library.
In dark mode the strong colours lighten and the soft fills darken, preserving AA contrast.

### Named Rules
**The Ink Partner Rule.** A tone fill never carries generic ink or white text. Orange text is orange-ink, mint text is mint-ink, and so on. That pairing is what keeps every tone card at AA.

**The Sensitivity Is Not Decoration Rule.** Public green, Community amber and Sacred red appear only where they mean a sensitivity level. They are never reused for success, warning or error states.

**The Route Picks The World Rule.** Lavender and storybook palettes never mix on one screen. The world follows the route; a component placed in the warm world uses storybook colours, not tone cards.

## Typography

**Display Font:** Bricolage Grotesque Variable (with system-ui fallback)
**Body Font:** Onest Variable (with system-ui fallback)

**Character:** A chunky, slightly quirky grotesque at weight 800 with tight tracking does the shouting; Onest stays plain, round and readable for everything else. The contrast is weight, not style: no italics in display, no uppercase anywhere.

### Hierarchy
- **Display Hero** (800, clamp(2.9rem, 7.2vw, 5.6rem), 1.02): the landing hero only.
- **Display** (800, clamp(2.4rem, 6vw, 4.4rem), 1.02): page titles. Big-card headings in the 2.2 to 3.8rem range share this voice and often drop line-height to 0.92 inside cards.
- **Headline** (800, clamp(1.5rem, 3vw, 2rem), 1.02): section titles, tool-card names, panel headings.
- **Title** (800, 1.1rem, 1.1, -0.02em): library card titles, greeting name, dock labels at 700.
- **Body** (400, 16px, 1.55): all running text, with `text-wrap: pretty`. Ledes run 1.08rem in ink-2, capped at 58ch; storybook reading text runs 1.05 to 1.15rem at line-height 1.6 to 1.7, capped near 56 to 60ch.
- **Label** (600 to 700, 0.82 to 0.9rem): chips, field labels, metadata, sensitivity badges. Sentence case, never tracked out.
- **Button** (Bricolage 700, 1rem, -0.01em): every button and the dock labels speak in the display face.

### Named Rules
**The Stamped Heading Rule.** All h1 to h4 are Bricolage 800 at -0.03em with `text-wrap: balance`. Headings are never set lighter than 800 and never in the body face.

**The Byline Below Rule.** Supporting text goes under a heading (pillar names, times, authors, ledes), never as a small label stacked above it. There are no kickers or eyebrows in this system.

## Layout

A single centred column, `min(1200px, 100%)`, with a fluid side gutter (clamp(16px, 4vw, 40px)). The page reserves bottom padding of the dock height plus 64px so content never hides behind the dock. Page heads are a wrapping flex row: title and lede on the left, actions aligned to the baseline on the right.

Grids are content-driven: tool pages use one column that becomes a 5:6 split at 960px; the tools index goes 1, 2, then a 1.3fr / 1fr / 1fr bento at 1080px with the featured card spanning two rows; the library uses `auto-fill` columns of at least 200px, forced to two columns under 480px. Horizontal pill rows (pillar strip, filter chips, contributor avatars) scroll sideways with hidden scrollbars rather than wrapping. Common gaps are 8 to 10px inside pill rows, 18 to 24px between cards, 32px below page heads.

Breakpoints are component-local rather than a global scale; the recurring ones are about 520 to 560px (phone), 720 to 760px (large phone / tablet), 860 to 980px (two-column) and 1080 to 1100px (wide; dock labels appear).

The top bar is sticky and transparent at rest; once the page scrolls, a frosted pill (blur 18px, saturate 1.4) fades in behind it. The logo centres in the bar only from 900px.

## Elevation & Depth

Depth is physical. Surfaces are clay slabs: an inset white highlight on the top edge, a faint inset tinted shade at the bottom, and a long, soft, negatively spread drop shadow tinted lavender (never neutral grey). Wells (inputs, segmented tracks, check boxes, meter segments) are the inverse: pressed in with an inset shadow. Tone cards use a tighter top highlight, a radial sheen from the top-left, and the same tinted drop. In the storybook world the shadows warm to brown and lose most of their gloss; covers are flat art with a single soft drop. In dark mode the inner highlight shrinks to a 1px line and drops turn black.

### Shadow Vocabulary
- **Clay** (`--clay`): cards, popovers, the main slab.
- **Clay Small** (`--clay-sm`): buttons, the role button, avatars.
- **Clay Pressed** (`--clay-pressed`): inputs, segmented tracks, check boxes, and buttons in `:active`.
- **Tint Shadow** (`--tint-shadow`): under coloured tone cards and the focus card.
- **Primary Glow**: the violet button's own violet drop shadow plus inner highlight.
- **Storybook Drop**: warm brown long shadow under the library tray, detail panel and incident page.

### Named Rules
**The Lit From Above Rule.** Every raised clay surface has a white inner highlight on its top edge and a shadow that falls downward. Do not use hard offset shadows, borders or outlines to separate raised surfaces.

**The Press-In Rule.** Anything you type into or toggle is a pressed well, not a raised slab.

## Shapes

Everything is rounded, and the larger the surface the larger the radius: 10px for tiny insets, 16px for menu rows, 24px for notices and textareas, 34px for clay and tone cards, 40 to 44px for hero panels, the login card and storybook boards. Every interactive control that is not a card is a full pill or a circle: buttons, inputs, chips, segmented controls, the dock, its 46px circular bubbles, avatars, icon bubbles and role dots. Borders are rare; the only routine ones are the ghost button's 1.5px inset rim and the glassy outline on pillar-strip pills. Media is clipped by its container's radius.

Icons have two languages. Content icons are 22 hand-drawn 3D clay SVGs (lit top-left with a radial gradient, glossy highlight and blurred contact shadow) in the tone palette. UI control glyphs (arrows, close, chevrons, eye, print, reset) are thin lucide line icons at 14 to 22px. Storybook covers and chapter plates are flat illustrations: layered sky and ground with a single motif.

## Components

### Buttons
Tactile clay pills that lift on hover and press in on tap.
- **Shape:** full pill, 52px tall (42px small; 48px round icon-only).
- **Default (surface):** cream clay with the small clay shadow, ink text in Bricolage 700.
- **Primary:** Deep Violet Clay with white text and its own violet glow; near-black text in dark mode.
- **Ink:** near-black pill with white text; inverts to near-white with ink text in dark mode.
- **Ghost:** transparent with a 1.5px translucent plum inset rim.
- **Hover / Active / Disabled:** hover lifts 2px with a slight brightness bump on a spring curve; active sinks 1px, scales to 0.98 and swaps to the pressed shadow; disabled is 50% opacity with no motion. Focus is the global 3px violet outline offset 3px.

### Chips
- **Style:** 30px pill, clay-cream-2 fill, ink-2 text, label type; on a tone card the fill becomes 55% white and text inherits the card ink.
- **Sensitivity badges:** same pill with a 12px glossy clay dot in the level colour, on the level's soft fill.
- **Storybook filters:** 44px paper pills that lift 2px on hover and turn Deep Bark with paper text when pressed (Lantern Orange in dark mode).

### Cards / Containers
- **Corner Style:** 34px for clay and tone cards; 40 to 44px for feature and storybook panels.
- **Background:** clay cards are cream with a white sheen fading over the top 120px; tone cards are a tone fill with a top-left radial sheen; storybook panels are brown boards holding paper panels.
- **Shadow Strategy:** Clay, Tint Shadow or Storybook Drop (see Elevation).
- **Border:** none.
- **Internal Padding:** clamp(20px, 3vw, 32px) for clay cards, 24px for tool cards.
- **Tool cards** carry a property chip top-left, a 3D clay icon top-right that rotates -10deg and scales on hover, and the heading pinned to the bottom; the whole card lifts 5px.

### Inputs / Fields
- **Style:** 54px pill well in clay-cream-2 with the pressed shadow; textareas use a 24px radius. Labels sit above in 0.9rem 700 ink-2; hints below in 0.82rem ink-3.
- **Icon field:** a 46px lavender circular icon bubble sits inside the left of the pill (4px inset) with its own glossy clay shading; text indents to 62px.
- **Focus:** the pressed shadow plus a 3px violet ring; no outline jump.
- **Dark mode:** wells sit one step lighter than their card with a faint 1px rim.
- **Check pills:** a 46px pill with a 30px pressed circle that fills violet with a white tick and springs to 1.05 scale when checked; the pill turns Lavender Mist.
- **Segmented control:** pressed pill track; the active segment is a solid ink pill with cream text.

### Navigation
- **Dock:** a fixed black pill centred at the bottom (above the safe area), 8px padding, holding 58px items with 46px circular bubbles. The active item's bubble turns white; from 720px the active item also gains a translucent white pill and shows its label; from 1100px all labels show. In dark mode the whole dock inverts to near-white and the active bubble becomes black. A "More" item opens an upward clay popover menu of rows with soft lavender icon circles.
- **Top bar:** greeting with a glossy orange clay avatar on the left, role switcher and theme toggle on the right, frosted only after scroll; it re-tints to cream glass in the storybook world.
- **Back link:** small ink-2 link with a lucide arrow, above tool page heads.

### Progress
- **Bar:** 10px pill track at 8% black; the fill is a full-width span scaled with `transform: scaleX()` from the left over 0.6s on the ease-out curve.
- **Score ring:** an SVG ring with a Bricolage 800 numeral (3rem, -0.04em) in its centre.

### Storybook Cover Grid (signature)
A cream tray (44px radius) holding flat illustrated covers (24px radius, ~1:0.85). Cards lift 4px and the art scales 1.06 on hover. Sacred items the viewer may not open are blurred (9px), desaturated and overlaid with a dark lock pill; withdrawn items go greyscale with a consent badge top-left. Selecting a cover opens a brown storybook detail board with the art on one side and paper-on-brown text on the other.

### Incident Chapter (signature)
A brown book page with a full-bleed illustrated plate at the top, progress dots, a cream paper panel for the situation (with time underneath in brown) and an orange display drop cap, followed by the question in white display type and choice buttons.

### Motion
- **Curves:** ease-out `cubic-bezier(0.16, 1, 0.3, 1)` for settling and fades; spring `cubic-bezier(0.34, 1.56, 0.64, 1)` for lifts, presses and toggles.
- **Durations:** 0.2 to 0.35s for state changes, 0.5 to 0.6s for art and progress fills, 26 to 38s for ambient field drift, 30s for the slow-spinning flower.
- **Reduced motion:** every animation and transition collapses to 0.01ms globally.

## Do's and Don'ts

### Do:
- **Do** pair every tone fill with its own ink colour (orange with orange-ink, mint with mint-ink).
- **Do** use the lavender world for app, dashboard and tools and the storybook world for Library, Incident drill and References, switched by route.
- **Do** build raised surfaces with the clay shadows and pressed controls with the pressed shadow.
- **Do** make every interactive control a pill or circle, with buttons at 42px or taller and no tap target under 38px.
- **Do** use a 3D clay icon for content (tool cards, empty states, focus card, chapter heads) and lucide line icons only for UI controls.
- **Do** put bylines, pillar names and times under headings.
- **Do** animate `transform` and `opacity` only; progress fills use `scaleX` from the left.
- **Do** re-tint both worlds fully in dark mode, including inverting the dock and ink buttons.
- **Do** keep the A4 infographic on its fixed light print palette regardless of theme.

### Don't:
- **Don't** add kicker or eyebrow labels above headings.
- **Don't** use outline/line glyphs as content icons or illustrations.
- **Don't** animate `width`, `height` or layout properties for progress or reveals.
- **Don't** use Public green, Community amber or Sacred red for anything other than sensitivity levels.
- **Don't** mix tone cards into the storybook world or storybook browns into the lavender world.
- **Don't** use sharp corners, hairline-bordered boxes or neutral grey shadows.
- **Don't** set headings lighter than 800, in uppercase, or with positive letter-spacing.
