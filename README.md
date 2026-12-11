# Taherali Tharadara — Personal Portfolio

Personal developer portfolio for **Taherali Tharadara**, Software Engineer and Flutter Developer based in Bengaluru, India. Built with React 19, Vite 8, Tailwind CSS 4, Framer Motion, and Lenis.

- **Live Portfolio:** *Pending Vercel deployment verification*
- **GitHub Profile:** https://github.com/TaherAli4429
- **LinkedIn:** https://linkedin.com/in/taheralitharadara-2321442b9

---

## About Me

Software Engineer and Flutter Developer with 1 year 8 months of internship experience building cross-platform mobile applications with Flutter and Dart, following MVVM architecture, integrating REST APIs, and working with backend fundamentals in Java, Python, and MySQL. Currently pursuing an MCA at REVA University, Bengaluru.

---

## Tech Stack

- **Frontend Framework:** React 19
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS 4
- **Animations & Scroll:** Framer Motion, Lenis (`lenis/react`)
- **Icons:** Lucide React
- **Contact Delivery:** EmailJS (`@emailjs/browser`, optional) with `mailto:` fallback

---

## Featured Projects

1. **FD Greens (`Fd_greensbyinspire`)** — Flutter grocery delivery mobile application featuring product search, cart management, delivery addresses, persistent cart state, and backend order integration.
2. **Banquet Booking System (`bbs_adminpanel`)** — Cross-platform Flutter application to browse banquet venues, review event space details, and manage bookings for weddings, parties, and corporate events.
3. **AI CareerSync** — Career development platform built around Google Gemini AI for resume analysis, personalized career guidance, skill-gap analysis, and job matching.

---

## Experience

- **Flutter Developer** — *Inspire Software Co.* (Siddhpur, Gujarat, India · March 2024 – October 2025 · 1 Year 8 Months)
  - Built cross-platform Flutter and Dart mobile apps following MVVM architecture.
  - Created reusable responsive widgets, navigation flows, state management, and REST API integrations.
  - Tested and debugged production issues to improve app stability and responsiveness.

---

## Education

- **Master of Computer Applications (MCA)** — REVA University, Bengaluru, India *(2025 – 2027 · Pursuing)*
- **Bachelor of Computer Applications (BCA)** — Hemchandracharya North Gujarat University, Gujarat, India *(2022 – 2025 · Completed)*

---

## Getting Started

The Git repository lives at the outer workspace folder, while the Vite React application sits in [`taherali-portfolio/`](./taherali-portfolio).

### Prerequisites

- Node.js 20+ and npm

### Local Development

```bash
cd taherali-portfolio
npm install
npm run dev
```

### Optional EmailJS Configuration

Copy [`taherali-portfolio/.env.example`](./taherali-portfolio/.env.example) to `taherali-portfolio/.env` and set your public EmailJS credentials if you want direct in-page delivery:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

When these variables are omitted or left as placeholders, the Contact form automatically opens a pre-filled `mailto:` draft to `tharadrataher@gmail.com` instead. No custom backend server is required.

---

## Production Build

```bash
cd taherali-portfolio
npm run lint
npm run build
npm run preview
```

---

## Deployment

Configured as a static **Vite** frontend on **Vercel**:

- **Framework Preset:** `Vite`
- **Root Directory:** `taherali-portfolio`
- **Install Command:** `npm install`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

---

## Contact

- **Email:** [tharadrataher@gmail.com](mailto:tharadrataher@gmail.com)
- **GitHub:** https://github.com/TaherAli4429
- **LinkedIn:** https://linkedin.com/in/taheralitharadara-2321442b9
- **Location:** Bengaluru, India
