# Aayush Arya Portfolio

<p>
  <a href="https://ko-fi.com/M7W22C5JNI"><img src="https://img.shields.io/badge/Ko--fi-FF5E5B?style=for-the-badge&logo=kofi&logoColor=white" alt="Support me on Ko-fi" height="36"></a>
  <a href="https://buymeacoffee.com/aayusharyaiam"><img src="https://img.shields.io/badge/Buy_Me_a_Coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy me a coffee" height="36"></a>
  <a href="https://github.com/sponsors/aayusharyaiam"><img src="https://img.shields.io/badge/Sponsor-24292F?style=for-the-badge&logo=githubsponsors&logoColor=EA4AAA" alt="Sponsor on GitHub" height="36"></a>
</p>

Personal portfolio for Aayush Arya, a full-stack web developer. The site presents selected projects, technical skills, experience, certifications, social profiles, and contact details through a responsive single-page experience.

**Live site:** [classic.aayusharya.tech](https://classic.aayusharya.tech/)

## Highlights

- Hand-drawn paper-and-pencil visual style with custom Tailwind utilities.
- Animated hero, section reveals, parallax elements, hover states, and SVG path animations with Framer Motion.
- Responsive sections for Home, About, Projects, Skills, Experience, Highlights, and Contact.
- Featured work including Technika'26, Prakrida'26, IEEE Student Branch, and IMPACT'25.
- Resume viewer with an animated receipt-style modal and the bundled PDF at `src/assets/AayushArya_Resume.pdf`.
- Contact form submits to Web3Forms, reports sending and completion status, and provides an email fallback if delivery cannot be confirmed.
- External links to GitHub, LinkedIn, LeetCode, live projects, and public source repositories.

## Tech Stack

- React 18 with TypeScript
- Vite 5
- Tailwind CSS 3 and PostCSS
- Framer Motion
- React Router
- TanStack Query
- Radix UI primitives and shadcn-style components
- Lucide React icons
- ESLint and TypeScript for code quality

## Getting Started

### Requirements

- Node.js 18 or newer
- npm, or Bun when using the included `bun.lockb` file

### Installation

```bash
git clone https://github.com/aayusharyaiam/portfolio-main-aayusharya.git
cd portfolio-main-aayusharya
npm install
```

### Development

```bash
npm run dev
```

Vite will print the local URL in the terminal, usually `http://localhost:5173`.

### Other scripts

```bash
npm run build       # Production build
npm run build:dev   # Development-mode build
npm run preview     # Preview the production build locally
npm run lint        # Run ESLint
```

## Project Structure

```text
src/
  components/       Page sections and reusable UI components
  components/ui/    Radix-based interface primitives
  pages/            Routed page components
  assets/           Resume and other local assets
  App.tsx           Providers and application routes
  index.css         Global styles and Tailwind layers
```

The application currently exposes the portfolio at `/` and a fallback `NotFound` page for unknown routes.

## Contact Form

The form in `src/components/Contact.tsx` submits to Web3Forms at `https://api.web3forms.com/submit` and delivers to `connect@aayusharya.tech`. It reports whether submission was confirmed and offers a direct email link if it cannot confirm delivery. The recipient is tied to the Web3Forms access key in `VITE_WEB3FORMS_KEY`, read at build time. Set it in Vercel and, for local work, in `.env.local` using `.env.example` as a reference. The key is visible in the built site by design. To change the recipient, create a new key, update the variable, and redeploy.

## Links

- [GitHub](https://github.com/aayusharyaiam)
- [LinkedIn](https://www.linkedin.com/in/aayusharyaiam/)
- [LeetCode](https://leetcode.com/u/aayusharya_i_am/)
