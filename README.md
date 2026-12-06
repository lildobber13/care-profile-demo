# Care Profile Demo

Build a single-page, mobile-first static site called "Care Profile Demo": a fictional assistive-care resident card that people reach by scanning a QR code on a phone. No backend, no login, no database. Everything is clearly DEMO data.

Layout, top to bottom, one column, max width 560px, centered, 16px side gutters, large readable type (18px body), high contrast, supports light and dark mode via prefers-color-scheme:
1. Yellow notice bar: "DEMO ONLY. Fictional person and data. Not a real medical record."
2. Header: circular avatar with initials "SR", name "Sample Resident", subline "Age 78 · Room 12A · Assisted living".
3. Allergies card (prominent, red border and light red background): chips "Penicillin", "Shellfish", "Latex". Note: "Penicillin reaction: hives and swelling. Check meal trays for shellfish."
4. Two small cards side by side: Blood type "O+" (big number) and Code status "Full code".
5. Vitals card, 2-column grid of tiles: Age 78 years, Weight 142 lb, Height 5'4", Heart rate 72 bpm, and a full-width tile Blood pressure 128/78 mmHg. Caption: "Last reading 10:05 AM (demo values)".
6. Medications card (list): Lisinopril 10 mg, once daily, morning; Metformin 500 mg, twice daily, with meals; Acetaminophen 500 mg, as needed for pain.
7. Conditions card: "Type 2 diabetes · Hypertension · Mild hearing loss".
8. Assistance needs card (list): Mobility: Walker. Needs standby help on stairs. High fall risk. Communication: Speak clearly on her left side. Hearing aid in left ear. Diet: Diabetic diet. No shellfish. Cognition: Alert and oriented. May need reminders for medications.
9. Emergency contacts card: Alex Sample (daughter) 555-0100; Dr. Jordan Demo (primary care) 555-0101; plus a large button "Call daughter 555-0100" linking to tel:5550100.
10. Footer: "Profile updated Nov 30, 2026 · Demo care card".

Style: gold accent theme to match a black and gold watch UI. Dark navy/black background option with gold (#D4AF37) titles, thin gold rules under section headings, and thin gold card borders; allergies stay red; vitals numbers in white. Light mode: off-white background, dark text, darker gold (#9A7B1A) accents. Serif display font for the name and big numbers, a highly legible sans for body. Cards have 16px radius. Visible keyboard focus states. Page title: "Care Profile Demo". Make sure it works well at 360px width.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://care-profile-demo.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d93e2997-11b2-4c5c-8124-720768da8016).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
