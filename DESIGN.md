---
world: jorge-sys-noc-vu-bridge
seed: seed:34b888d479a2fc14
mode: experience
---

# Design System — jorge.sys (Dark Void · Carmesí · Maui Mist)

## Visual World

One continuous dark nocturnal workshop and field operations console (`jorge.sys`) fused with dark-glass ballistic VU/telemetry gauges (`signals-instruments-vu-meter-bridge`) in Jorge's personal signature palette: **Dark Void (`#0E0E0E`)**, **Deep Crimson (`#390007` / `#6B0F1A`)**, **Signal Crimson (`#E11D38`)**, and **Maui Mist (`#F0F4F5`)**, finished with a minimalist geometric Spider-Man scroll-progress thread cameo on the right edge.

## Palette & Surface Roles

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--ground` | `#0E0E0E` | Primary Dark Void obsidian canvas |
| `--panel` | `#141416` | Recessed instrument bays and service rows |
| `--elevated` | `#1C191B` | Active bezels, headers, interactive controls |
| `--dial` | `#090809` | Smoked obsidian glass face inside ballistic gauges |
| `--crimson-deep` | `#390007` | Deep oxblood bay washes & flagship accents |
| `--crimson-wine` | `#6B0F1A` | Subtle wine borders & hardware highlights |
| `--rule` | `#262124` | Hairline dividers |
| `--rule-strong` | `#3A3034` | Frame borders and control outlines |
| `--ink` | `#F0F4F5` | Primary Maui Mist text (≥17:1 on Dark Void) |
| `--ink-2` | `#A9B4BA` | Secondary body prose (≥8.4:1 on Dark Void) |
| `--ink-3` | `#8A959D` | Monospace metadata & labels (≥5.8:1 on Dark Void) |
| `--accent` | `#E11D38` | Signal crimson (display emphasis, VU peak arc past 0, spider cameo) |
| `--accent-btn` | `#CE1731` | Primary CTA fill (`#F0F4F5` ink ≥4.9:1 WCAG AA) |
| `--accent-hover` | `#E11D38` | Desktop pointer hover on primary CTA |
| `--accent-text` | `#F24E64` | Small monospace crimson labels on dark surfaces (≥5.2:1) |
| `--live` | `#22C55E` | Strictly semantic: live `● operativo` production status only |

## Typography

- **Display:** `Archivo` (`600`, `700`) — tight industrial tracking (`-0.025em`), balanced headings, no eyebrow kickers.
- **Body:** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`).
- **Telemetry / Data:** `JetBrains Mono` (`400`, `500`, `600`) with `font-variant-numeric: tabular-nums`.

## Signature Elements

1. **Dark Crimson-Peak Ballistic VU Gauges:** Smoked obsidian glass meters with steel scale ticks, authentic **Signal Crimson (`#E11D38`)** overload arc past zero, deep `#390007` lower dial glow, and spring-damped Maui Mist needles driven by live `/api/status` HTTP probes.
2. **Articulated Realistic Spider Cameo (`SpiderThread`):** A razor-thin silk scroll-progress thread along the right margin carrying a procedurally articulated obsidian-and-crimson arachnid (8 legs with 3-segment forward kinematics: femur → tibia → tarsus). Her legs cycle in alternating tetrapod gait when scrolling, twitch gently at rest, perk up on hover, and erupt into a rapid startled leg flurry + silk bounce + Spider-Sense cue + live gauge re-ping when clicked or tapped.
