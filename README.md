# DoctorAP — Doctor Serial Booking (Bangladesh)

A mobile-first, bilingual (**বাংলা / English**) web app for booking a doctor's serial at a local chamber in Bangladesh, then tracking the queue live, so patients don't have to wait at the chamber for hours.

The UI is implemented from the **CoreCraft Solutions** Figma design and built with React 19, Vite and Tailwind CSS v4.

> **Status:** Front-end prototype. All doctors, bookings and queue data are generated in the browser. There is no backend yet (see [Limitations](#limitations)).

---

## Table of contents

- [Features](#features)
- [User flow](#user-flow)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [How it works](#how-it-works)
- [Customisation](#customisation)
- [Accessibility](#accessibility)
- [Limitations](#limitations)
- [Roadmap](#roadmap)

---

## Features

| Area | What it does |
| --- | --- |
| **Doctor search** | Search by doctor name, specialty or condition, in Bangla or English. Filter with horizontally scrollable specialty cards (Medicine, Paediatrics, Gynaecology, Cardiology). |
| **64 districts** | Searchable district picker covering all 64 districts of Bangladesh. Each district has at least 3 doctors. |
| **Doctor details** | Chamber, visiting hours, experience, visit fee, today's free serials and the serial now being served. One tap calls the chamber. |
| **3-step booking** | 1) Pick a day and an available serial, each with an estimated time. 2) Enter patient info for yourself or a family member, with validation. 3) Confirm. |
| **Booking ticket** | Large serial number, estimated time, booking reference and a Google Maps directions link. Designed to be screenshot-friendly. |
| **Live queue** | Shows the serial now being served and your serial, a 4-step progress track, estimated wait and arrival time. You can cancel, with a confirmation dialog. |
| **My Doctor** | Save doctors with a heart button for quick access. |
| **Profile** | Save your name and phone number, which prefill "for myself" bookings. Choose language, and open Help & FAQ. |
| **Bilingual** | The whole UI, including doctor data, switches between Bangla and English. Digits and times are localised (১৪ / 14, সন্ধ্যা ৬:৩৬ / 6:36 PM). |
| **Mobile-native feel** | iOS-style status bar, a 4-tab bottom navigation fixed to the screen with a home indicator, safe-area support and hidden scrollbars. The layout also widens for tablets and desktops. |
| **Persistence** | Language, district, saved doctors, profile and the active booking are stored in `localStorage`. |

## User flow

```
Search ──► Doctor details ──► Select day & serial ──► Patient info ──► Booking confirmed
   ▲                                                                        │
   │                                                                        ▼
   └──────────── Profile ◄──── My Doctor ◄──── Schedule (live queue) ◄──────┘
                                                   │
                                                   └──► Cancel confirmation dialog
```

Bottom navigation tabs: **Search · Schedule · My Doctor · Profile**

## Tech stack

- **React 19** + **TypeScript 5.7**
- **Vite 8**
- **Tailwind CSS v4** (via `@tailwindcss/vite`, no config file)
- **Fonts:** Noto Sans Bengali and Inter (Google Fonts)
- **Formatting:** oxfmt

No router or state library is used. Navigation is a small in-app screen stack, and state lives in React hooks.

## Getting started

**Prerequisites:** Node.js 20+ and pnpm (versions are pinned in `.mise.toml`).

```bash
git clone https://github.com/dev-smashik/DoctorAP.git
cd DoctorAP
pnpm install
pnpm dev        # start the dev server
pnpm build      # production build into dist/
pnpm preview    # serve the production build
pnpm format     # format the code with oxfmt
```

Open the dev server URL. The app works best in a mobile viewport (use your browser's device toolbar).

## Project structure

```
.
├── public/
│   └── assets/          # SVG icons exported from the Figma design
├── src/
│   ├── App.tsx          # All screens, components, data and app state
│   ├── index.css        # Tailwind import, fonts, theme tokens, base styles
│   └── main.tsx         # React entry point
├── index.html           # HTML shell (viewport-fit=cover for iOS safe areas)
├── vite.config.ts
└── package.json
```

### Main pieces of `src/App.tsx`

| Section | Contents |
| --- | --- |
| **i18n** | `EN` dictionary (Bangla string → English), `t()` / `tr()` helpers and `bn()` for digit localisation |
| **Data** | `DISTRICTS` (64), `BASE_DOCTORS`, generated doctors per district, `DAYS`, serial availability |
| **Shared UI** | `StatusBar`, `Header`, `LangToggle`, `Btn`, `Banner`, `Stepper`, `Field`, `ChoiceCard`, `BottomNav`, `FavButton` |
| **Screens** | `HomeScreen`, `DistrictPicker`, `DetailsScreen`, `SerialScreen`, `PatientScreen`, `ConfirmScreen`, `LiveScreen`, `MyDoctorsScreen`, `ProfileScreen`, `HelpScreen`, `CancelDialog` |
| **App** | Screen stack and history, booking state, simulated queue, persistence |

## How it works

- **Estimated time:** Each doctor has a start time, and every patient is assumed to take 12 minutes, so serial *n* gets `start + (n − 1) × 12 min`.
- **Live queue:** When you book, the queue starts 3 serials before yours, and the serial now being served advances every 3 minutes until it reaches yours.
- **Doctor generation:** Doctors for each district come from a seeded random generator, so the data stays the same on every load. Every generated doctor has a Bangla and an English version.
- **Localisation:** UI strings are written in Bangla and looked up in the `EN` dictionary when English is active. Unknown strings fall back to Bangla.
- **Validation:** Patient name must be at least 3 characters. Mobile numbers must be valid 11-digit Bangladeshi numbers (`01[3-9]XXXXXXXX`), entered in Bangla or English digits.

## Customisation

- **Add real doctors:** Add entries to `BASE_DOCTORS` in `src/App.tsx`, set `district` to the district's Bangla name, and add English translations to `EN`.
- **Add a specialty:** Add it to `SPECIALTIES` (label and icon) and to the doctors' `tags`.
- **Change translations:** Edit the `EN` dictionary.
- **Colours and typography:** Taken from the Figma tokens (primary `#155eef`, text `#101828`, muted `#667085`). Fonts are defined in `src/index.css` under `@theme`.

## Accessibility

- Semantic buttons, radio groups, switches and dialogs with ARIA states
- Visible keyboard focus rings; Escape closes dialogs
- Touch targets of 48px or larger, as specified in the design
- Errors use an icon plus text, never colour alone
- Respects `prefers-reduced-motion`

## Limitations

This is a front-end prototype:

- No backend or database. Bookings exist only in the current browser.
- No real SMS, payments or authentication.
- Generated doctors and their phone numbers are **fictional**. Replace them before any real-world use.
- The live queue is simulated, not driven by the chamber.

## Roadmap

- [ ] Backend (API and database) for doctors, chambers and bookings
- [ ] Real-time queue updates from the chamber (WebSocket)
- [ ] SMS confirmations and "Coming / Not coming" replies
- [ ] Phone OTP login
- [ ] Booking history and multiple active bookings
- [ ] Chamber / doctor admin panel
- [ ] More specialties (Dermatology, Eye, Dental, ENT, …)

---

<sub>UI design: CoreCraft Solutions (Figma). Built with React, Vite and Tailwind CSS.</sub>
