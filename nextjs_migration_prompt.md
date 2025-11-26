# Prompt for Advanced Next.js HVAC Landing Page

You are an expert full-stack developer and UI/UX designer specializing in high-converting landing pages.

**Goal:** Rebuild an existing HTML/CSS HVAC landing page into a premium, high-performance **Next.js** application with advanced design and animations.

## 1. Tech Stack
- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS (for rapid, premium styling)
- **Animations:** Framer Motion (for smooth entrance effects and interactions)
- **Icons:** Lucide React
- **Language:** TypeScript
- **Forms:** React Hook Form + Zod (for validation)

## 2. Project Requirements

### A. Core Features
1.  **Dual Language Support:**
    - Create a language switcher (English / Spanish).
    - **English Version:** "Emergency AC Repair in Las Vegas | Ice Hot’s HVAC"
    - **Spanish Version:** "Reparación de Aire Acondicionado de Emergencia en Las Vegas | Ice Hot’s HVAC"
    - Ensure all copy is localized correctly based on the provided "Scientific Anatomy" documents (PAS Formula).

2.  **Conversion Logic (Scientific Anatomy):**
    - **Hero Section:** High urgency, clear value prop ("60 Minutes or Less").
    - **CTA:** Sticky button on mobile ("GET HELP NOW" / "OBTENER AYUDA AHORA").
    - **Trust Elements:** Trust bar with "24/7", "Licensed", "Insured".
    - **Social Proof:** Section with logos (Yelp, Google, HomeAdvisor) and testimonials.
    - **How It Works:** 3-step process with icons.
    - **Pop-up Form:** Modal triggered by CTA buttons. Fields: Name, Phone, Email, Problem.

### B. Design & Aesthetics (Premium Feel)
- **Color Palette:**
    - Primary CTA: `#FF5722` (Vibrant Orange) - Use for all main action buttons.
    - Trust/Accent: `#007BFF` (Trust Blue) - Use for links and trust icons.
    - Backgrounds: Clean white/light gray `#F9F9F9` for contrast.
- **Typography:** Modern Sans-Serif (e.g., `Inter` or `Montserrat` for headers, `Open Sans` for body).
- **Visuals:**
    - Use glassmorphism effects for the modal and sticky headers.
    - Subtle gradients and shadows to add depth.
    - **Animations:**
        - Fade-in elements as the user scrolls (using Framer Motion).
        - Hover effects on buttons (scale/brightness).
        - Smooth transition for the modal opening/closing.

### C. Specific Content (Las Vegas Localization)
- **Business Name:** Ice Hot’s HVAC
- **Location:** Las Vegas
- **Phone:** (305) 555-0100 (Make this a clickable `tel:` link)
- **Copy:** Use the "Problem-Agitate-Solution" (PAS) framework.
    - *Problem:* "AC Broken in Las Vegas?"
    - *Agitate:* "Heat is unbearable, don't wait."
    - *Solution:* "Technicians at your door in 60 mins."

## 3. Implementation Steps
1.  Initialize a new Next.js project.
2.  Set up Tailwind CSS with the custom color palette.
3.  Create reusable components: `Hero`, `SocialProof`, `HowItWorks`, `TrustBar`, `Modal`, `LanguageSwitcher`.
4.  Implement the landing page layout (`page.tsx`) ensuring mobile-first responsiveness.
5.  Add Framer Motion animations to sections.
6.  Ensure the "GET HELP NOW" button opens the Modal and is sticky on mobile screens.

**Output:** Provide the full code structure, including `tailwind.config.ts`, `globals.css`, and the main page components.
