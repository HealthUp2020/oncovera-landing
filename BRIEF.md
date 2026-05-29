# Oncovera — Landing Page Brief for Claude Code

## Project Overview

Build a warm, human, emotionally resonant landing page for **Oncovera** — a Polish digital health companion for cancer patients. The app guides patients from diagnosis through healing: connecting them with medical professionals, managing side effects, navigating treatment logistics, and scheduling medication.

This landing page is a **standalone web page** (not part of any app). Its single job is to collect waitlist signups.

---

## Tech Stack

| Layer | Tool |
|---|---|
| Runtime | Bun |
| Framework | Plain HTML + CSS + JS (single `index.html` unless you split sensibly) |
| Backend / DB | Supabase (needs scaffolding — see below) |
| Language | Polish |
| Deployment | Static, no SSR needed |

---

## Supabase Setup (scaffold this first)

Create a fresh Supabase project locally configured via `.env`:

```
SUPABASE_URL=your_project_url
SUPABASE_ANON_KEY=your_anon_key
```

Create the following table:

```sql
create table waitlist (
  id uuid default gen_random_uuid() primary key,
  first_name text not null,
  email text not null unique,
  role text check (role in ('patient', 'medical_professional')) not null,
  created_at timestamp with time zone default now()
);
```

Enable Row Level Security (RLS) on the `waitlist` table. Allow inserts from anonymous users only — no reads, no deletes, no updates from the client:

```sql
alter table waitlist enable row level security;

create policy "Allow anonymous inserts"
on waitlist for insert
to anon
with check (true);
```

Use the Supabase JS client (`@supabase/supabase-js`) loaded via CDN or installed via Bun to submit the form.

---

## Primary CTA

A single sign-up form collecting:
- **Imię** (first name) — text input
- **Email** — email input
- **Kim jesteś?** (Who are you?) — two large toggle buttons: `Pacjent / Pacjentka` and `Specjalista medyczny`

On successful submit:
- Show a warm inline confirmation message in Polish (no page reload)
- Example: *"Dziękujemy, [imię]! Damy Ci znać, gdy Oncovera będzie gotowa."*

On error (duplicate email, network fail):
- Show a gentle inline error in Polish
- Duplicate email: *"Ten adres już jest na liście — damy Ci znać!"*
- Generic: *"Coś poszło nie tak. Spróbuj ponownie za chwilę."*

---

## Content Structure (sections in order)

### 1. Hero
- Headline (large, emotional): **"Nie jesteś w tym sam."** *(You are not alone in this.)*
- Subheadline: **"Oncovera to Twój towarzysz przez całą drogę leczenia — od diagnozy do zdrowia."**
- CTA button scrolls to sign-up form
- Simple warm illustration (see Design section)

### 2. What Oncovera Does (3–4 feature tiles)
Short, plain Polish. Suggested:
- 🤝 **Kontakt ze specjalistą** — Lekarz lub pielęgniarka zawsze w zasięgu ręki
- 💊 **Zarządzanie leczeniem** — Przypomnienia o lekach i pomoc w ich zakupie
- 🧭 **Nawigacja przez system** — Rozumiemy polski system ochrony zdrowia
- 💛 **Wsparcie każdego dnia** — Jesteś ważny. Słuchamy.

### 3. Sign-up Form
Headline: **"Bądź pierwszy. Dołącz do listy oczekujących."**
Subtext: *"Oncovera jest w przygotowaniu. Zapisz się, żebyśmy mogli Cię powiadomić jako pierwszego."*
The form described above.

### 4. Footer
- Name: Oncovera
- Tagline: *"Twój towarzysz w drodze do zdrowia."*
- Placeholder links: Polityka prywatności · Kontakt
- Note: *"Projekt powstaje w Polsce 🇵🇱"*

---

## Design Direction

**Tone:** Warm, human, gently illustrated. Like a kind letter from a doctor, not a pharma brochure.

**Visual style:**
- Soft, muted palette — warm off-whites, dusty rose or sage green accents, no harsh blacks
- Simple **line-art cartoon illustrations** — think: a hand holding another hand, a small figure walking a path toward light, a heart with a pulse line. SVG inline preferred. Keep them minimal, not childish.
- Rounded corners everywhere — buttons, cards, inputs
- Generous whitespace
- NO stock photography, NO medical imagery (no pills, no hospitals, no syringes)

**Typography:**
- Display / headline font: something with warmth and personality — consider **Lora**, **DM Serif Display**, or **Fraunces** (Google Fonts, free)
- Body font: **Plus Jakarta Sans** or **Nunito** — readable, friendly
- Do NOT use Inter, Roboto, or Arial

**Color palette (suggested, adjust as needed):**
```
--color-bg:        #FDF8F4   /* warm off-white */
--color-primary:   #D4826A   /* dusty terracotta — warm, not alarming */
--color-secondary: #7BAF9E   /* sage green — calm, clinical softness */
--color-text:      #2E2A27   /* warm near-black */
--color-muted:     #9E8E85   /* for subtitles, placeholders */
--color-surface:   #FFFFFF
```

**Animations:**
- Gentle fade-in on scroll for each section (CSS only, `IntersectionObserver`)
- Button hover: soft lift (`transform: translateY(-2px)`) + shadow
- Form success state: smooth height transition revealing the confirmation message
- Nothing jarring — this audience may be stressed

---

## Accessibility & Security Requirements

- All form inputs must have proper `<label>` elements
- Color contrast must meet WCAG AA minimum
- Form must work without JavaScript (graceful degradation or note the limitation)
- **Never log or expose** the Supabase anon key in client-side console logs
- Input sanitization: trim whitespace, validate email format client-side before submit
- Rate limit awareness: note in code comments that Supabase RLS is the server-side guard
- No third-party analytics or tracking scripts on this page (GDPR — Polish users, EU law)

---

## File Structure (suggested)

```
oncovera-landing/
├── index.html
├── style.css
├── main.js
├── .env              ← Supabase credentials (never commit)
├── .env.example      ← committed, with placeholder values
├── .gitignore        ← must include .env
└── package.json      ← Bun, with @supabase/supabase-js
```

---

## Definition of Done

- [ ] Supabase table created with RLS as specified
- [ ] Form submits successfully and writes to `waitlist` table
- [ ] Duplicate email handled gracefully in Polish
- [ ] Confirmation message shows first name from input
- [ ] Page is fully in Polish
- [ ] No console errors in browser
- [ ] `.env` is gitignored
- [ ] Looks warm and human on mobile (375px) and desktop (1280px)
