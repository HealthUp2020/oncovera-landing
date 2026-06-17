# Oncovera — Design System

Warm, human, emotionally resonant design language for **Oncovera**, a Polish digital health companion that guides cancer patients from diagnosis through healing — connecting them with medical professionals, managing side effects, navigating treatment logistics, and supporting them every day.

> *"Nie jesteś w tym sam."* — You are not alone in this.

This system codifies the visual + verbal language used across Oncovera's surfaces (today: the waitlist landing page) so any new screen, deck, or asset reads as unmistakably Oncovera: **a kind letter from a doctor, not a pharma brochure.**

---

## Sources

Built by reading the real product source. Explore these to go deeper:

- **GitHub — landing page & brief:** https://github.com/HealthUp2020/oncovera-landing
  - `BRIEF.md` — the original product/design brief (tone, palette, type, motifs)
  - `index.html` — the shipped waitlist landing page (Tailwind config holds the full color/type/spacing scale, lifted verbatim into `tokens/`)

All tokens, illustrations, copy, and the UI-kit recreation trace directly to that repo. If you have access, read it for further context.

---

## Content Fundamentals

How Oncovera writes. **The product is entirely in Polish** — keep it that way.

- **Voice:** Warm, calm, reassuring. Speaks *to* the patient ("Twój towarzysz", "Tworzymy to z myślą o Tobie"). Uses informal second person (**Ty / Twój**), never the cold formal register. The brand is a companion walking beside you, not an authority above you.
- **Tone under stress:** This audience may be frightened. Nothing alarming, urgent, or clinical. No countdowns, no "limited spots", no fear. Gentle and unhurried.
- **Casing:** Sentence case everywhere. Headlines may be short declarative sentences ending in a period — *"Nie jesteś w tym sam."*, *"Bądź pierwszy."* The period is part of the warmth.
- **Length:** Short. Plain Polish. One idea per sentence. Subheads expand the headline in 1–2 lines.
- **Reassurance pattern:** Confirmation copy thanks the person by name and promises to stay in touch — *"Dziękujemy, Anna! Damy Ci znać, gdy Oncovera będzie gotowa."* Errors stay gentle — *"Ten adres już jest na liście — damy Ci znać!"* / *"Coś poszło nie tak. Spróbuj ponownie za chwilę."*
- **Emoji:** Essentially none in UI. The brief flirts with a 🇵🇱 in the footer, but the shipped page uses words, not emoji. **Default: no emoji.** Warmth comes from copy + illustration, not symbols.
- **Provenance line:** Proudly Polish — *"Projekt powstaje w Polsce."*

**Examples of on-brand copy:** "Nie jesteś w tym sam." · "Oncovera to Twój towarzysz przez całą drogę leczenia." · "Bądź pierwszy. Dołącz do listy oczekujących." · "Jesteś ważny. Słuchamy."

---

## Visual Foundations

- **Palette:** Warm off-white canvas (`#FDF8F4`), **dusty terracotta** primary (`#D4826A` — warm, never the red of alarm), **sage green** secondary (`#7BAF9E` — calm, clinical softness). Text is a warm near-black (`#2E2A27`), **never pure `#000`**. The whole surface family is warm beige, not gray. Full Material-3-derived scale lives in `tokens/colors.css`.
- **Typography:** **Fraunces** (serif) for all display + headlines — warmth and personality. **Plus Jakarta Sans** for body, UI, labels — friendly and readable. **Never Inter, Roboto, or Arial.** Scale in `tokens/typography.css`.
- **Backgrounds:** Flat warm color fields. **No gradients, no stock photography, no medical imagery** (no pills, hospitals, syringes). Sections alternate `#FDF8F4` ↔ pure white; the signup well sits on a faint sage tint. A large soft sage circle cradles the hero illustration.
- **Illustration (the brand's whole visual voice):** Minimal **line-art** in terracotta with sage accents — a heart cradled in cupped hands, two figures walking a path toward the sun, an open palm holding a light, a care envelope passed between hands. Hand-drawn-feeling but never childish. Stroke weight ~2–3px, rounded caps/joins. See `assets/` and the `Illustration` component.
- **Corner radii:** Rounded everywhere — inputs 8px, cards 24px, large panels 32px, buttons/chips fully rounded (pill). Nothing sharp.
- **Cards:** Soft white surface, hairline `--border-subtle` border, 24px radius, very soft shadow. On hover they lift gently and the shadow deepens.
- **Shadows:** Soft and **warm-tinted** (built on `rgba(46,42,39,…)`), never harsh black. A terracotta-tinted lift shadow is reserved for primary-button hover.
- **Motion:** Gentle and slow — `cubic-bezier(0.22,0.61,0.36,1)`, 150–600ms. Fade-in on scroll, smooth height transition to reveal form success. Button hover lifts `-2px`. **Nothing jarring** — the audience may be stressed. Honors `prefers-reduced-motion`.
- **Hover / press states:** Primary button deepens terracotta → `--accent-hover` (`#8E412E`) and lifts; press settles back to `translateY(0)`. Secondary fills with a faint warm tint. Inputs draw a terracotta border + soft 3px focus halo.
- **Borders:** Hairline `--border-subtle` (`#DAC1BB`) for cards/inputs; `--border-strong` (`#87726D`) for outline buttons.
- **Transparency / blur:** Minimal. Used as low-opacity color washes (sage circle at ~14–28%, accent dots at 45%), not glass/blur effects.
- **Layout:** Centered, max content width **1200px**. Generous whitespace. Page margins 16px mobile / 64px desktop. Sticky top nav with a hairline border + soft shadow.
- **Imagery vibe:** There is no photography — warmth is carried entirely by the warm palette and the terracotta/sage line-art.

---

## Iconography

- **Functional UI icons:** **Material Symbols Outlined** (Google Fonts, loaded in `tokens/fonts.css`). Outlined weight, used sparingly (e.g. the mobile menu glyph). Use via `<span class="material-symbols-outlined">menu</span>`.
- **Brand icons / spot illustrations:** Custom **line-art SVGs** are the heart of the brand — terracotta stroke + sage accent. These are NOT a generic icon set; they're emotional vignettes (hands, hearts, a path to the sun). Copied into `assets/icons/` and `assets/illustrations/`, and exposed through the `Illustration` component (which recolors them via tokens). **Prefer these over any stock icon** for feature tiles and hero moments.
- **Emoji:** Not used in the shipped UI. Don't introduce them.
- **Unicode glyphs:** Not used as icons.
- **When you need an icon that doesn't exist:** reach for Material Symbols Outlined (matching the outlined, ~400-weight style) before inventing anything, and never hand-roll a "cute" SVG that competes with the brand line-art.

---

## Index / Manifest

**Foundations**
- `styles.css` — global entry point (consumers link this one file; `@import`s only)
- `tokens/colors.css` · `typography.css` · `spacing.css` · `fonts.css` · `base.css`
- `guidelines/*.card.html` — foundation specimen cards (Colors, Type, Spacing, Brand)

**Components** (`window.OncoveraDesignSystem_*` after loading `_ds_bundle.js`)
- `components/forms/` — **Button**, **Input**, **RoleSelect**
- `components/core/` — **Card**, **FeatureCard**, **Badge**
- `components/brand/` — **Logo**, **Illustration**

**UI Kits**
- `ui_kits/landing/` — full interactive recreation of the Oncovera waitlist landing page (hero · features · signup with working fake submit · footer)

**Assets**
- `assets/logo/` — heart mark · `assets/illustrations/` — hero line-art · `assets/icons/` — brand line-art icons

**Other**
- `SKILL.md` — makes this folder usable as a downloadable Agent Skill

---

## Using this system

Link the one stylesheet and load the bundle:

```html
<link rel="stylesheet" href="styles.css">
<script src="_ds_bundle.js"></script>
<script>
  const { Button, Input, FeatureCard, Illustration, Logo } = window.OncoveraDesignSystem_88b955;
</script>
```

Everything is driven by CSS custom properties — build with `var(--accent)`, `var(--surface-card)`, `var(--font-display)`, etc., and new work will sit comfortably beside the existing product.
