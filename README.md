# Accredian Enterprise Clone

A responsive partial clone of the Accredian Enterprise landing page built using Next.js App Router, TypeScript, and Tailwind CSS as part of the Full Stack Developer Internship assignment.

---

## Live Demo

**Vercel:** https://your-vercel-url.vercel.app

---

## GitHub Repository

https://github.com/your-username/accredian-enterprise-clone

---

## Tech Stack

- Next.js 15 (App Router)
- React
- TypeScript
- Tailwind CSS
- Next.js Route Handlers (API)
- next/image
- Google Fonts

---

## Features

- Pixel-close landing page recreation
- Fully responsive (Mobile, Tablet, Desktop)
- Sticky Navigation
- Active Navigation Indicator (Scroll Spy)
- Smooth scrolling between sections
- Reusable UI Components
- Contact Us Modal
- Lead Capture Form
- Backend API using Next.js Route Handlers
- Local JSON Storage for submitted leads
- Loading, Success, and Error states
- Accessible components

---

## Folder Structure

```text
app/
 ├── api/
 ├── components/
 ├── sections/
 ├── lib/
 ├── types/
 └── page.tsx

public/

data/
```

---

## Setup Instructions

Clone the repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

Open

```
http://localhost:3000
```

---

## Approach Taken

The development process began with a thorough analysis of the reference website to understand its core design system, typography hierarchy, color palette, spacing grid, responsive layout behaviors, and UI component patterns. All required graphic and visual assets were gathered and structured before writing code.

The project foundation was initialized using Next.js 15 App Router, TypeScript, and Tailwind CSS with a clean, modular folder architecture prioritizing component reusability and maintainability. AI was utilized strictly as a brainstorming and planning assistant to outline an implementation roadmap and initial component hierarchy. Every section was then manually built, refined, and styled line-by-line rather than relying on raw AI output.

Key milestones of the implementation process:
- **Design & Layout Analysis**: Studied design tokens, component composition, and responsive behavior across breakpoints.
- **Asset & Project Setup**: Organized static visual assets and established a scalable folder structure with Next.js 15, TypeScript, and Tailwind CSS.
- **Architectural Planning**: Used AI tools for preliminary workflow planning, component breakdown, and initial strategy design.
- **Manual Component Development**: Built the landing page section by section, ensuring custom styling, proper flex/grid structures, and component reuse.
- **Interactive Features & API Integration**: Implemented an accessible Contact Us modal dialog coupled with a Next.js Route Handler (`POST /api/leads`) for lead capture.
- **Responsive Testing & Polish**: Continuously tested and adjusted layouts across mobile, tablet, and desktop viewports to ensure consistent spacing, hover states, and smooth interactions.

---

## API

Endpoint

```
POST /api/leads
```

Payload

```json
{
  "fullName": "",
  "email": "",
  "phone": "",
  "company": "",
  "message": ""
}
```

For this assignment, submitted leads are stored in a local JSON file.

---

## AI Usage

AI tools used:

- ChatGPT

AI assisted with:

- Component architecture suggestions
- Responsive layout guidance
- Tailwind CSS improvements
- Backend API structure
- Accessibility recommendations
- Code review
- Documentation

Manual work completed:

- UI implementation
- Component development
- Responsive adjustments
- Layout refinement
- Styling
- Debugging
- Integration
- Testing
- Final polishing

---

## Improvements With More Time

Given additional development time and a production scope, I would implement the following enhancements:

- **Database & Persistence Layer**: Transition from local JSON file storage to a relational database like PostgreSQL managed via Prisma ORM for robust persistence and concurrent data handling.
- **Form Management & Validation**: Integrate React Hook Form combined with Zod schema validation for type-safe, declarative client and server input validation.
- **API Architecture**: Abstract API calls into a modular HTTP client service layer using Axios with request/response interceptors.
- **Security & Rate Limiting**: Implement API rate limiting (e.g. Upstash Redis) and add JWT or NextAuth.js authentication for administrative lead management.
- **Testing & Quality Assurance**: Write comprehensive unit tests for UI components and API handlers using Vitest/React Testing Library, along with end-to-end tests using Playwright.
- **SEO & Metadata**: Expand dynamic Open Graph metadata, structured JSON-LD schemas, and dynamic sitemap generation for enhanced search indexing.
- **Design System & Micro-Interactions**: Refine animations using Framer Motion, establish centralized design tokens, and expand dark mode / theme customization support.
- **Accessibility & Auditing**: Conduct full WCAG 2.1 AA audits to ensure complete screen reader compatibility and keyboard navigation parity across all dynamic components.

---




