# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Recruiters, hiring managers, and technical collaborators evaluating Al Zadid Yusuf as a software engineer — scanning quickly for credibility, breadth, and proof of shipped work before deciding to reach out.

## Product Purpose
Personal portfolio site for Al Zadid Yusuf, a graduate software engineer. Exists to establish credibility, showcase real built projects and experience, and convert a visitor into a contact/interview.

## Positioning
Full-stack breadth across mobile (Flutter), web (React/Next.js/TypeScript), IoT (ESP32/MQTT), and cloud (AWS) — not a single-stack specialist. Early-career (2024 grad) with real internship experience, not just coursework. Do not describe him as "shipping production systems" or otherwise imply professional-scale production deployment he hasn't done — he builds real, working software (personal projects, internship work, coursework), not production systems at scale.

## Operating Context
Home page with sections: Hero (which holds the five main projects, each on the machine it runs on), About, Projects (the rest), Skills, Certifications, Contact. PS5 Themes, HR Onboarding, MAME NX Reborn 2003 Plus and HakiOS on the Xiaomi 12 Pro also have case studies at `/work/<slug>`. Visitors mostly arrive via a shared link (LinkedIn, resume, GitHub) and skim on both desktop and mobile.

## Capabilities and Constraints
- Content (bio, experience, education, projects, certs) is real and fixed — preserve it; do not fabricate new facts, testimonials, or metrics.
- Existing stack: Vite + React + TypeScript, Tailwind, shadcn/radix, framer-motion. Keep this stack.
- Light/dark theme toggle is an existing feature — preserve it.

## Brand Commitments
Name: Al Zadid Yusuf. Title: Software Engineer, moving to Dhaka in January 2027 and open to roles worldwide. B.Eng (Honours) Software, Swinburne University of Technology (2021–2024).

## Evidence on Hand
Real experience: Software Engineer Intern (RTOLogic), Research Assistant Intern (Haemograph Pty), Junior IT All Rounder Intern (AAKonsult Pty). Real project and skill content lives in `src/data/projects.ts`, `src/data/skills.ts` and `src/components/Certifications.tsx`. The case studies in `src/data/caseStudies.ts` come from those repos' own docs. No press or testimonials — do not invent any.

## Product Principles
- Credibility over decoration: every visual flourish must still read as "this person ships real, production-grade work."
- Fast to scan: a recruiter gets the pitch in one viewport, details are one scroll away.
- Distinct, not generic-SaaS: avoid the default "blue gradient dev portfolio" template look.
- Preserve all real content and facts; redesign is visual world only.

## Accessibility & Inclusion
No specific requirement established beyond standard WCAG AA contrast and keyboard/reduced-motion support.
