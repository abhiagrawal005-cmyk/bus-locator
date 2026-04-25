# Design Brief

## Direction

Cool Serene Transit — Calm, airy light theme optimized for maps and public transit context with professional ocean blue primary.

## Tone

Clean, trustworthy, instantly comprehensible; prioritizes clarity of real-time data over visual decoration.

## Differentiation

Sidebar with left border accent on active items; subtle card lift on hover; consistent blue/teal vocabulary evoking maps and transit infrastructure.

## Color Palette

| Token      | OKLCH           | Role                             |
| ---------- | --------------- | -------------------------------- |
| background | 0.98 0.008 230  | Light cool off-white foundation  |
| foreground | 0.18 0.015 230  | Deep cool text                   |
| card       | 1.0 0.004 230   | Pure white card surfaces         |
| primary    | 0.38 0.16 240   | Ocean blue CTAs, active states   |
| accent     | 0.60 0.15 170   | Teal highlights, secondary focus |
| muted      | 0.94 0.01 230   | Subtle backgrounds, disabled     |
| sidebar    | 0.96 0.008 230  | Warm navigation contrast         |

## Typography

- Display: Space Grotesk — Tech-forward, modern hierarchy for headings and labels
- Body: General Sans — Clean, readable, spacious for UI and content
- Scale: hero `text-5xl md:text-7xl font-bold`, h2 `text-3xl md:text-5xl font-bold`, label `text-sm font-semibold tracking-widest`, body `text-base`

## Elevation & Depth

Subtle lifted shadows on cards; cool-tinted shadows with blue undertone; no harsh shadows or glows.

## Structural Zones

| Zone    | Background  | Border      | Notes                              |
| ------- | ----------- | ----------- | ---------------------------------- |
| Header  | bg-card     | border-b    | Clean white with subtle divider    |
| Sidebar | bg-sidebar  | border-r    | Warm neutral, left accent on items |
| Content | bg-background | —          | Cool off-white main canvas         |
| Cards   | bg-card     | border      | Lifted with smooth shadow-md       |
| Footer  | bg-muted    | border-t    | Subtle muted background            |

## Spacing & Rhythm

16px base unit; 8px card radius; spacious layout (24–32px gaps between sections); 12px internal card padding for breathing room.

## Component Patterns

- Buttons: primary (ocean blue bg, white text), secondary (muted bg, primary text), hover with shadow-lg lift
- Cards: bg-card, rounded-md, shadow-md, hover:shadow-lg transition-smooth
- Badges: small rounded pill, muted bg with accent text
- Navigation: sidebar item hover state with left border accent, smooth transition

## Motion

- Entrance: fade-in 300ms on page load
- Hover: shadow-md → shadow-lg + slight translate-y-1 on cards, 300ms smooth easing
- Decorative: none (focus on functional clarity)

## Constraints

- No gradients; solid colors only for transit clarity
- No animations beyond hover/focus states
- Maintain 0.9+ contrast on all interactive elements
- Sidebar active state must be instantly identifiable (left border accent)

## Signature Detail

Left border accent on active sidebar items (1px solid primary color) — distinctive transit UX detail that signals active route/role without visual noise.
