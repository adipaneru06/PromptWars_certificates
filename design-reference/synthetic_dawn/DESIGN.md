---
name: Synthetic Dawn
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1b1b1c'
  surface-container: '#202020'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353535'
  on-surface: '#e5e2e1'
  on-surface-variant: '#dbc0c6'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#303030'
  outline: '#a38a91'
  outline-variant: '#554247'
  surface-tint: '#ffb0ca'
  primary: '#ffb0ca'
  on-primary: '#640035'
  primary-container: '#ff7daf'
  on-primary-container: '#770d43'
  inverse-primary: '#a43465'
  secondary: '#ffdd6b'
  on-secondary: '#3b2f00'
  secondary-container: '#e9c001'
  on-secondary-container: '#614f00'
  tertiary: '#ffba45'
  on-tertiary: '#442c00'
  tertiary-container: '#e19a00'
  on-tertiary-container: '#543700'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffd9e3'
  primary-fixed-dim: '#ffb0ca'
  on-primary-fixed: '#3e001f'
  on-primary-fixed-variant: '#851a4d'
  secondary-fixed: '#ffe07c'
  secondary-fixed-dim: '#ecc308'
  on-secondary-fixed: '#231b00'
  on-secondary-fixed-variant: '#564500'
  tertiary-fixed: '#ffddb0'
  tertiary-fixed-dim: '#ffba45'
  on-tertiary-fixed: '#281800'
  on-tertiary-fixed-variant: '#614000'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353535'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 28px
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 25px
    letterSpacing: 0em
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 21px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0em
  label-lg:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.03em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 10px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-sm: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style
The design system reflects the high-octane, visionary atmosphere of next-generation prompt engineering, rapid AI prototyping, and competitive software creation. It pairs dark, focused surfaces with electric warmth—infusing deep carbon backdrops with hot magenta pink and solar gold gradients.

### Design Movement & Aesthetic
- **Atmospheric Dark-Mode Tech:** Rooted in pitch-black and charcoal canvases (`#1e1e1e`), creating a focused environment for builders, developers, and AI researchers.
- **Glassmorphism with Optical Gradients:** Translucent frosted dark panels set against diffuse radial color fields and glowing orbs.
- **Monoline Code Semiotics:** Subtle, floating programmatic glyphs (brackets, slashes, gears, colons, asterisks, and sparkle stars) drifted throughout negative space to express precision, execution, and syntax.
- **Energetic Contrast:** Confident typography paired with pill-shaped interactions evokes modern software tools, dynamic hackathon energy, and high-tier engineering competitions.

## Colors
The palette relies exclusively on warm solar-neon accents, deep neutral carbon tones, and crisp off-white text. Cool spectrum tones (blue, green, cyan, purple) are strictly forbidden to preserve a signature, high-intensity identity.

### Palette Roles
- **Base Canvas (`#1e1e1e`):** The foundational dark matte surface across canvases and primary backdrops.
- **Primary Hot Pink (`#ff7daf`):** High-energy primary accents, glowing hero highlights, interactive focus rings, and start-caps of gradients.
- **Secondary Solar Yellow (`#ffd427`):** Radiant end-stop for interactive gradients, active telemetry, and prize/award states.
- **Tertiary Amber Gold (`#f9ab00`):** Midtone gold providing grounded density for borders, secondary badges, and terminal metadata.
- **High-Contrast White (`#f0f0f0`):** Crisp off-white reserved for dominant headlines, primary labels, and active glyphs.
- **Muted Carbon Greys:**
  - Surface Glass: `rgba(30, 30, 30, 0.65)` to `rgba(255, 255, 255, 0.04)`
  - Subtitle/Tertiary Text: `#a0a0a0`
  - Subtle Ghost Borders: `rgba(255, 255, 255, 0.08)`

### The Signature Gradient
- **Linear Gradient:** `linear-gradient(135deg, #ff7daf 0%, #ffd427 100%)`
- Applied to primary CTA buttons, highlighted badge pills, key stat numbers, and hero badge containers.

## Typography
Typographic hierarchy is designed around stark contrast between geometric sans-serif structural type and monospaced technical telemetry.

### Type Rules
- **Headlines:** Set exclusively in bold sans-serif with sentence case styling. Headings must never use all-caps, maintaining a modern, conversational tech tone. Primary color is `#f0f0f0`.
- **Body & Subheads:** Rendered in regular weight (400) without bold styling in standard text blocks. A strict line-height multiplier of ~1.4 keeps content compact and technical.
- **Labels & Tags:** Rendered in monospace type to evoke computational logic, prompt tokens, terminal stats, and code environments.

## Layout & Spacing
A fluid 12-column responsive grid structures layouts on desktop screens, stepping down to 8 columns on tablets and 4 columns on mobile viewports.

### Rhythm & Alignment
- **Max Width Container:** Centered at 1280px with responsive dynamic horizontal margins (3rem desktop down to 1.25rem mobile).
- **Component Padding Scale:** Small indicators utilize `space-xs` and `space-sm`, pill buttons leverage `space-sm` vertically by `space-lg` horizontally, and content cards maintain `space-lg` to `space-xl` inner breathing room.
- **Backdrop Composition:** Hero sections balance concentrated visual centers with expansive negative space, allowing ambient circular glowing textures and decorative monoline glyphs to float without interfering with text scan paths.

## Elevation & Depth
Visual hierarchy relies on translucent dark planes, ambient color diffusion, and crisp ghost borders rather than conventional muddy box-shadows.

### Layering Principles
- **Backdrop Atmosphere:** Radial blurs of `#ff7daf` and `#ffd427` (spread: 120px to 240px, opacity: 0.12 to 0.25) sit behind central focal spheres and hero headers, giving warm energy to the `#1e1e1e` plane.
- **Glass Surfaces:** Cards and floating modules use translucent backdrops (`rgba(255, 255, 255, 0.03)` to `rgba(30, 30, 30, 0.70)`) with `backdrop-filter: blur(16px)`.
- **Ghost Outlines:** Crisp perimeter borders set at 1px thickness with `rgba(255, 255, 255, 0.08)` define surface bounds against deep black canvases.
- **Active / Accent Glow:** Interactive focus rings or highlighted cards utilize an outer ambient bloom: `box-shadow: 0 0 24px rgba(255, 125, 175, 0.22)`.

## Shapes
The shape language juxtaposes hyper-curved interactive elements against structural architectural cards.

### Corner Radii Guidelines
- **Pills (`border-radius: 9999px`):** Used universally for action buttons, input fields, pill tags, badges, search bars, and status meters.
- **Frosted Cards (`border-radius: 20px - 24px`):** Used for all structural groupings, leaderboards, prompt challenge boxes, and modal dialogs.
- **Floating Glyphs:** Monoline programmatic line art—such as `//`, `{}`, `<>`, `*`, `;`, and gear contours—drawn with uniform 1.5px to 2px stroke weights floating at 15% to 35% opacity in `#f0f0f0`, `#ff7daf`, or `#f9ab00`.

## Components

### Buttons
- **Primary Gradient Pill:** Fully rounded (`border-radius: 9999px`), styled with `linear-gradient(135deg, #ff7daf 0%, #ffd427 100%)`. Text is bold dark charcoal (`#1e1e1e`) for maximum contrast and punch. Hover states apply subtle upward translation (-1px) and a soft ambient pink glow.
- **Secondary Outlined Pill:** Fully rounded with a transparent background and a 1px border using `#ff7daf` or a gradient outline. Text is `#f0f0f0`.
- **Ghost Pill:** Transparent background with subtle border `rgba(255, 255, 255, 0.12)` and off-white monospace text.

### Input Fields & Prompt Terminals
- **Single-Line Inputs:** 9999px pill containers with `rgba(255, 255, 255, 0.04)` fill, 1px `rgba(255, 255, 255, 0.08)` border, and monospace placeholder text in `#777777`. Focus transitions border to `#ff7daf` with a soft aura.
- **Multi-Line Prompt Editors:** 20px rounded frosted cards with monospace text, syntax highlighting limited to white, pink, and gold, and an embedded bottom bar for token counters and run buttons.

### Badges & Pill Chips
- **Category / Metadata Pills:** 9999px rounded containers.
  - *Accent Badge:* Gradient background with dark text.
  - *Outlined Telemetry Badge:* 1px border in `#f9ab00` or `#ff7daf` with matching monospaced text at 12px.
  - *Neutral Badge:* Solid `rgba(255, 255, 255, 0.06)` with `#f0f0f0` typography.

### Cards & Leaderboard Tiles
- **Standard Card:** 20px to 24px rounded frosted surface (`rgba(30, 30, 30, 0.6)`), 1px border (`rgba(255, 255, 255, 0.08)`), `space-lg` internal padding.
- **Highlighted / Winner Card:** Features an ambient background glow and a subtle gradient border transition (`#ff7daf` to `#ffd427`).

### Checkboxes, Radios & Switches
- **Checkboxes:** 6px rounded squares with 1.5px borders in `rgba(255, 255, 255, 0.2)`. Active state fills with the primary signature gradient and an off-white checkmark.
- **Radio Buttons:** Circular with 1.5px border. Selected state shows a concentric glowing dot in `#ffd427`.
- **Switches:** Fully rounded pill track with dark sliding thumb; active tracks ignite with the signature gradient.

### Floating Glyph Motifs
- Vector icons styled as monoline line art (brackets, asterisks, gears, colons, sparkles) positioned absolutely in section margins, floating at 15–35% opacity in `#f0f0f0`, `#ff7daf`, or `#f9ab00` to amplify the code-competition atmosphere.