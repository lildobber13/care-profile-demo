import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Care Profile Demo" },
      {
        name: "description",
        content: "Fictional assistive-care resident profile card for QR code demonstration.",
      },
      { property: "og:title", content: "Care Profile Demo" },
      {
        property: "og:description",
        content: "Fictional assistive-care resident profile card for QR code demonstration.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CareProfilePage,
});

const ALLERGIES = ["Penicillin", "Shellfish", "Latex"] as const;

const VITALS = [
  { label: "Age", value: "78", unit: "years" },
  { label: "Weight", value: "142", unit: "lb" },
  { label: "Height", value: "5'4\"", unit: "" },
  { label: "Heart rate", value: "72", unit: "bpm" },
] as const;

const MEDICATIONS = [
  { name: "Lisinopril", schedule: "10 mg, once daily, morning" },
  { name: "Metformin", schedule: "500 mg, twice daily, with meals" },
  { name: "Acetaminophen", schedule: "500 mg, as needed for pain" },
] as const;

const ASSISTANCE_NEEDS = [
  {
    label: "Mobility",
    detail: "Walker. Needs standby help on stairs. High fall risk.",
  },
  {
    label: "Communication",
    detail: "Speak clearly on her left side. Hearing aid in left ear.",
  },
  {
    label: "Diet",
    detail: "Diabetic diet. No shellfish.",
  },
  {
    label: "Cognition",
    detail: "Alert and oriented. May need reminders for medications.",
  },
] as const;

const EMERGENCY_CONTACTS = [
  { name: "Alex Sample", role: "daughter", phone: "555-0100", href: "tel:5550100" },
  { name: "Dr. Jordan Demo", role: "primary care", phone: "555-0101", href: "tel:5550101" },
] as const;

function CareProfilePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto flex w-full max-w-[560px] flex-col gap-4 px-4 py-4 sm:py-6">
        {/* 1. Yellow notice bar */}
        <div
          role="note"
          className="rounded-2xl border border-notice-border bg-notice-bg px-4 py-3 text-base font-bold leading-snug text-notice-foreground"
        >
          DEMO ONLY. Fictional person and data. Not a real medical record.
        </div>

        {/* 2. Header */}
        <header className="flex items-center gap-4 pt-1 pb-1">
          <div
            aria-hidden="true"
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-card font-display text-2xl font-semibold tracking-wide text-gold"
          >
            SR
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-gold sm:text-4xl">
              Sample Resident
            </h1>
            <p className="mt-1 text-lg leading-snug text-muted-foreground">
              Age 78 · Room 12A · Assisted living
            </p>
          </div>
        </header>

        {/* 3. Allergies card */}
        <section
          aria-labelledby="allergies-heading"
          className="rounded-2xl border-2 border-allergy-border bg-allergy-bg p-5"
        >
          <h2
            id="allergies-heading"
            className="mb-3.5 border-b border-allergy-border/40 pb-2 text-sm font-bold tracking-[0.08em] uppercase text-allergy-title"
          >
            Allergies
          </h2>
          <ul className="flex flex-wrap gap-2" aria-label="Known allergies">
            {ALLERGIES.map((allergy) => (
              <li
                key={allergy}
                className="rounded-full border border-allergy-chip-border bg-allergy-chip-bg px-3.5 py-1 text-base font-bold text-allergy-chip-foreground"
              >
                {allergy}
              </li>
            ))}
          </ul>
          <p className="mt-3.5 text-lg leading-snug text-allergy-chip-foreground">
            Penicillin reaction: hives and swelling. Check meal trays for shellfish.
          </p>
        </section>

        {/* 4. Blood type & Code status */}
        <section aria-label="Critical medical summary" className="grid grid-cols-2 gap-3">
          <div className="care-card flex flex-col justify-between">
            <h2 className="care-section-title">Blood type</h2>
            <p className="font-display text-4xl font-bold leading-none text-vital-value sm:text-5xl">
              O+
            </p>
          </div>
          <div className="care-card flex flex-col justify-between">
            <h2 className="care-section-title">Code status</h2>
            <p className="font-display text-2xl font-semibold leading-tight text-vital-value sm:text-3xl">
              Full code
            </p>
          </div>
        </section>

        {/* 5. Vitals card */}
        <section aria-labelledby="vitals-heading" className="care-card">
          <h2 id="vitals-heading" className="care-section-title">
            Vitals
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            {VITALS.map((vital) => (
              <div
                key={vital.label}
                className="rounded-xl border border-tile-border bg-tile px-3.5 py-3"
              >
                <p className="text-sm font-bold tracking-wide text-muted-foreground">
                  {vital.label}
                </p>
                <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5 font-display text-3xl font-semibold leading-none text-vital-value">
                  <span>{vital.value}</span>
                  {vital.unit ? (
                    <span className="font-sans text-base font-normal text-muted-foreground">
                      {vital.unit}
                    </span>
                  ) : null}
                </p>
              </div>
            ))}
            <div className="col-span-2 rounded-xl border border-tile-border bg-tile px-3.5 py-3">
              <p className="text-sm font-bold tracking-wide text-muted-foreground">
                Blood pressure
              </p>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-2 font-display text-3xl font-semibold leading-none text-vital-value">
                <span>128/78</span>
                <span className="font-sans text-base font-normal text-muted-foreground">mmHg</span>
              </p>
            </div>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Last reading 10:05 AM (demo values)
          </p>
        </section>

        {/* 6. Medications card */}
        <section aria-labelledby="medications-heading" className="care-card">
          <h2 id="medications-heading" className="care-section-title">
            Medications
          </h2>
          <ul className="divide-y divide-gold-rule/50">
            {MEDICATIONS.map((med) => (
              <li key={med.name} className="py-2.5 first:pt-0 last:pb-0">
                <p className="font-bold text-foreground">{med.name}</p>
                <p className="text-muted-foreground">{med.schedule}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 7. Conditions card */}
        <section aria-labelledby="conditions-heading" className="care-card">
          <h2 id="conditions-heading" className="care-section-title">
            Conditions
          </h2>
          <p className="leading-relaxed text-foreground">
            Type 2 diabetes · Hypertension · Mild hearing loss
          </p>
        </section>

        {/* 8. Assistance needs card */}
        <section aria-labelledby="assistance-heading" className="care-card">
          <h2 id="assistance-heading" className="care-section-title">
            Assistance needs
          </h2>
          <dl className="divide-y divide-gold-rule/50">
            {ASSISTANCE_NEEDS.map((need) => (
              <div key={need.label} className="py-2.5 first:pt-0 last:pb-0">
                <dt className="font-bold text-gold">{need.label}</dt>
                <dd className="mt-0.5 text-foreground">{need.detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 9. Emergency contacts card */}
        <section aria-labelledby="contacts-heading" className="care-card">
          <h2 id="contacts-heading" className="care-section-title">
            Emergency contacts
          </h2>
          <ul className="divide-y divide-gold-rule/50">
            {EMERGENCY_CONTACTS.map((contact) => (
              <li
                key={contact.name}
                className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2.5 first:pt-0"
              >
                <div>
                  <span className="font-bold text-foreground">{contact.name}</span>{" "}
                  <span className="text-muted-foreground">({contact.role})</span>
                </div>
                <a
                  href={contact.href}
                  className="rounded-sm font-bold text-gold underline decoration-gold/60 underline-offset-4 hover:decoration-gold"
                >
                  {contact.phone}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="tel:5550100"
            className="mt-4 flex min-h-14 w-full items-center justify-center rounded-xl bg-gold-button px-5 py-3.5 text-center text-lg font-bold text-gold-button-foreground transition-opacity hover:opacity-90 active:opacity-80"
          >
            Call daughter 555-0100
          </a>
        </section>

        {/* 10. Footer */}
        <footer className="pt-1 pb-4 text-center text-sm text-muted-foreground">
          Profile updated Nov 30, 2026 · Demo care card
        </footer>
      </main>
    </div>
  );
}
