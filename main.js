// Waitlist signup behaviour.
// Server-side guard is the Supabase RLS policy (anon → INSERT only). Client-side
// checks here exist purely for UX; never rely on them for security.

(() => {
  const cfg = window.OncoveraConfig;
  if (!cfg?.url || !cfg?.key || !window.supabase) {
    console.error("Oncovera: config or supabase-js missing — form will not submit");
    return;
  }

  const client = window.supabase.createClient(cfg.url, cfg.key);

  const form = document.getElementById("waitlist-form");
  const feedback = document.getElementById("waitlist-feedback");
  const submitBtn = form.querySelector('button[type="submit"]');
  const submitBtnDefaultText = submitBtn.textContent.trim();
  const ALLOWED_ROLES = ["patient", "family", "medical_professional"];

  function setFeedback(message, kind) {
    feedback.textContent = message;
    feedback.classList.remove("text-error", "text-on-surface", "text-on-surface-variant");
    feedback.classList.add(
      kind === "error" ? "text-error" : kind === "success" ? "text-on-surface" : "text-on-surface-variant",
    );
  }

  function isValidEmail(s) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
  }

  function showSuccess(firstName) {
    const wrapper = form.parentElement;
    const success = document.createElement("div");
    success.className = "transition-opacity duration-500 opacity-0 text-center space-y-3";
    success.innerHTML = `
      <p class="text-headline-md font-headline-md text-on-surface">Dziękujemy, ${escapeHtml(firstName)}!</p>
      <p class="text-body-md text-on-surface-variant">Damy Ci znać, gdy Oncovera będzie gotowa.</p>
    `;
    form.style.transition = "opacity 300ms ease";
    form.style.opacity = "0";
    setTimeout(() => {
      form.style.display = "none";
      wrapper.appendChild(success);
      requestAnimationFrame(() => success.classList.replace("opacity-0", "opacity-100"));
    }, 320);
  }

  function escapeHtml(s) {
    const div = document.createElement("div");
    div.textContent = s;
    return div.innerHTML;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const firstName = String(data.get("first_name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim().toLowerCase();
    const role = String(data.get("role") ?? "");

    if (!firstName) {
      setFeedback("Wpisz swoje imię.", "error");
      return;
    }
    if (!isValidEmail(email)) {
      setFeedback("Podaj prawidłowy adres email.", "error");
      return;
    }
    if (!ALLOWED_ROLES.includes(role)) {
      setFeedback("Wybierz, kim jesteś.", "error");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Zapisuję…";
    setFeedback("", "info");

    // Important: bare .insert() — no .select(). RLS blocks the implicit
    // SELECT-after-insert and surfaces a misleading error if we ask for the row back.
    const { error } = await client.from("waitlist").insert({
      first_name: firstName,
      email,
      role,
    });

    if (!error) {
      showSuccess(firstName);
      return;
    }

    submitBtn.disabled = false;
    submitBtn.textContent = submitBtnDefaultText;

    if (error.code === "23505") {
      setFeedback("Ten adres już jest na liście — damy Ci znać!", "error");
    } else {
      setFeedback("Coś poszło nie tak. Spróbuj ponownie za chwilę.", "error");
    }
  });
})();
