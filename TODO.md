# Oncovera — Project TODO

Derived from `BRIEF.md`. Check off as you go.

---

## 1. Project Setup

- [x] Initialize Bun project (`bun init`)
- [x] Add `@supabase/supabase-js` — installed as dependency; will load via CDN in the page for zero-build simplicity
- [x] Create `.gitignore` (must exclude `.env`) — verified `.env` is excluded
- [x] Create `.env` with placeholders (gitignored) — **awaiting your real credentials**
- [x] Create `.env.example` with placeholder values (committed)
- [x] Decide on file structure: split — `index.html` (markup + Tailwind config inline) + `main.js` (to be added in step 7). No separate `style.css`.
- [x] `git init` — done; **first commit pending your approval**

## 2. Supabase Backend

- [x] Create Supabase project
- [x] Create `waitlist` table with schema from brief
- [x] Add CHECK constraint on `role` (`'patient'` or `'medical_professional'`)
- [x] Enable Row Level Security on `waitlist`
- [x] Create RLS policy: anonymous INSERT only
- [x] Verify: anonymous client can insert
- [x] Verify: anonymous client CANNOT select/update/delete
- [x] Verify: duplicate email returns code 23505

**Important learning for step 7 (form):** the form must NOT call `.select()` after `.insert()` —
that triggers an implicit SELECT-after-insert which RLS blocks, surfacing a misleading
"RLS violation" error even when the insert succeeded. Use bare `.insert({...})` only.

**Cleanup task:** there are leftover test rows in the table from all our verification runs.
Run this in the SQL Editor when convenient:
```sql
delete from waitlist where email like '%@oncovera-test.local' or email like '%@test.local' or email = 'manual@example.com';
```

## 3. HTML Structure

- [x] Set `<html lang="pl">`
- [x] Meta tags: charset, viewport, description (Polish), OG tags, robots
- [x] Page title in Polish
- [x] Favicon (inline SVG heart, no extra file needed)
- [x] Navigation bar with wordmark + CTA — anchored to `#signup`
- [x] Hero section with anchored CTAs (→ `#signup` and `#features`)
- [x] Features section with `id="features"`
- [x] Sign-up form section with `id="signup"`
- [x] Footer (year updated to 2026)
- [x] Anchor links wired across sections
- [x] All form inputs have proper `<label for>` / `id` associations; radios in `<fieldset>` + `<legend>`
- [x] Radio values set: `patient`, `family`, `medical_professional` — match new DB CHECK constraint
- [x] Feedback element added (`<p id="waitlist-feedback" aria-live="polite">`) ready for step 7

**Schema change**: DB CHECK constraint extended to allow `'family'` for "Osoba bliska". Migration file
in `supabase/migrations/20260529135433_create_waitlist.sql` updated to match.

## 4. Polish Copy (exact strings from brief)

- [ ] Hero headline: "Nie jesteś w tym sam."
- [ ] Hero subheadline: "Oncovera to Twój towarzysz przez całą drogę leczenia — od diagnozy do zdrowia."
- [ ] Feature 1: "Kontakt ze specjalistą" / "Lekarz lub pielęgniarka zawsze w zasięgu ręki"
- [ ] Feature 2: "Zarządzanie leczeniem" / "Przypomnienia o lekach i pomoc w ich zakupie"
- [ ] Feature 3: "Nawigacja przez system" / "Rozumiemy polski system ochrony zdrowia"
- [ ] Feature 4: "Wsparcie każdego dnia" / "Jesteś ważny. Słuchamy."
- [ ] Form headline: "Bądź pierwszy. Dołącz do listy oczekujących."
- [ ] Form subtext: "Oncovera jest w przygotowaniu. Zapisz się, żebyśmy mogli Cię powiadomić jako pierwszego."
- [ ] Form labels: "Imię", "Email", "Kim jesteś?"
- [ ] Toggle options: "Pacjent / Pacjentka" and "Specjalista medyczny"
- [ ] Success message template: "Dziękujemy, [imię]! Damy Ci znać, gdy Oncovera będzie gotowa."
- [ ] Duplicate email error: "Ten adres już jest na liście — damy Ci znać!"
- [ ] Generic error: "Coś poszło nie tak. Spróbuj ponownie za chwilę."
- [ ] Footer tagline: "Twój towarzysz w drodze do zdrowia."
- [ ] Footer links: "Polityka prywatności", "Kontakt"
- [ ] Footer note: "Projekt powstaje w Polsce 🇵🇱"

## 5. Styling (CSS)

- [ ] Define CSS variables for the palette from brief
- [ ] Load Google Fonts: Fraunces (headlines) + Plus Jakarta Sans (body)
- [ ] Apply rounded corners (16–24px) to all buttons, cards, inputs
- [ ] Set generous whitespace (min 120px section padding desktop)
- [ ] Hero: two-column desktop layout
- [ ] Features: 4-column grid desktop, stacks on mobile
- [ ] Form: max-width 480px, centered
- [ ] Toggle buttons: pill-shaped, selected vs unselected states
- [ ] Mobile layout: single column at 375px
- [ ] Desktop layout: looks right at 1280px

## 6. Illustrations

- [ ] Hero illustration: hands cupping a glowing heart (inline SVG, terracotta + sage)
- [ ] Feature card icon 1: open hands meeting palms-up
- [ ] Feature card icon 2: hand placing a small light into a circle
- [ ] Feature card icon 3: two figures walking toward a sun
- [ ] Feature card icon 4: open hand holding a small heart
- [ ] Sign-up section illustration: envelope passed between hands
- [ ] Footer illustration: single hand with heart in palm
- [ ] All illustrations: inline SVG, 2px terracotta strokes, no faces, no medical objects

## 7. Sign-Up Form Behavior (JavaScript)

- [x] Supabase client initialised from `window.OncoveraConfig` (generated by `scripts/build-config.js`)
- [x] Anon key never logged (only consumed once in the createClient call)
- [x] Form submit captured, page reload prevented
- [x] Client-side validation: non-empty name, email regex, role in allowed set
- [x] Whitespace trimmed on name and email; email lowercased
- [x] Submit to `waitlist` via bare `.insert()` (no `.select()` — RLS would mis-fire)
- [x] Submit button disabled + label changed to "Zapisuję…" while in flight
- [x] Success: form fades out, "Dziękujemy, [imię]!" fades in
- [x] Duplicate email (code 23505): "Ten adres już jest na liście — damy Ci znać!"
- [x] Other errors: "Coś poszło nie tak. Spróbuj ponownie za chwilę."
- [x] Dev server: `bun run dev` → http://localhost:3000

**Awaiting**: in-browser smoke test by user (I have no browser). Golden path + 4 edge cases listed in the conversation.

## 8. Animations

- [ ] Fade-in on scroll for each section (IntersectionObserver, CSS-driven)
- [ ] Button hover: `translateY(-2px)` + soft shadow
- [ ] Form success: smooth height transition
- [ ] All transitions feel gentle (no jarring movement — audience may be stressed)

## 9. Accessibility

- [ ] All form fields have associated `<label>` elements
- [ ] Toggle buttons are keyboard-accessible (role, state, focus visible)
- [ ] Color contrast meets WCAG AA on every text/background combo
- [ ] Focus styles visible on all interactive elements
- [ ] Form is usable without a mouse
- [ ] Page is readable with reduced motion (`prefers-reduced-motion` respected)
- [ ] Form gracefully degrades or shows a note if JS is disabled
- [ ] All illustrations have `aria-hidden="true"` or appropriate alt text

## 10. Security & Privacy

- [ ] `.env` confirmed in `.gitignore` before any commit
- [ ] Supabase anon key never logged to console
- [ ] No third-party analytics or tracking scripts (GDPR)
- [ ] Comment in `main.js` noting RLS is the server-side guard
- [ ] No external font/script loads beyond Google Fonts + Supabase
- [ ] Verify no PII appears in browser console or network errors

## 11. Definition of Done Verification

- [ ] Form submits successfully and row appears in Supabase `waitlist` table
- [ ] Submitting same email twice shows the Polish duplicate message
- [ ] Confirmation message shows the user's first name
- [ ] Entire page in Polish, no English leftovers
- [ ] Zero console errors on page load and submit
- [ ] Tested at 375px (mobile) — looks warm and human
- [ ] Tested at 1280px (desktop) — looks warm and human
- [ ] `.env` is not in git history
- [ ] Tested in at least Chrome and Safari

## 12. Deployment (post-MVP)

- [ ] Choose host (Vercel / Netlify / Cloudflare Pages)
- [ ] Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` as env vars in host dashboard
- [ ] Configure build command for Bun
- [ ] Connect custom domain (when ready)
- [ ] Verify form works in production
- [ ] Verify HTTPS is enforced
