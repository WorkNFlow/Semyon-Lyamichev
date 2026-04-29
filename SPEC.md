# SPECIFICATION: Semyon Lyamichev Portfolio & Services

## Project Description
Semyon Lyamichev is a professional portfolio and service platform for a Frontend & Full-stack developer. The project showcases technical skills, offers custom website development services, and provides digital products like AI prompt templates and courses. It emphasizes a modern, high-performance web experience built with AI-assisted workflows.

## Pages
- **Home (`/`)**: Main landing page showcasing the developer's profile, experience, skills, and contact information.
- **Website Creation (`/website-creation`)**: Service catalog for custom web development with tiered pricing (Business Card, Landing Page, Corporate Website) and a detailed FAQ.
- **AI Prompts (`/ai-prompts`)**: Sales page for optimized AI prompt templates designed to improve workflow efficiency.
- **Course Payment (`/course-payment`)**: (Planned) Dedicated page for Robokassa payment processing and automated access granting via Whop.
- **Legal (`/legal/:slug`)**: Dynamic routes for legal documentation including Privacy Policy, User Agreement, and Delivery & Returns.

## Features & Roadmap
- [x] **Done**: Multilingual support (RU/EN) with context-based state management.
- [x] **Done**: Dynamic Theme Switching (Light/Dark mode) using Tailwind CSS and CSS variables.
- [x] **Done**: Responsive Design with a "Mobile First" approach and custom typography.
- [x] **Done**: Interactive UI with Framer Motion animations and Radix UI primitives.
- [ ] **MVP**: Robokassa Payment Integration for digital products.
- [ ] **MVP**: Whop.com API Integration for automated content delivery.
- [ ] **Later**: Advanced Dashboard for customers to manage their digital purchases.
- [ ] **Later**: Blog/Articles section for SEO and knowledge sharing.

## Folder Structure
- `src/components`: UI components, layout elements (Header, Footer), and section-specific components.
- `src/pages`: Main page components (Landing, WebsiteCreation, AIPrompts).
- `src/routes`: Legal pages and specialized routing logic.
- `src/contexts`: React Contexts for Theme and Language.
- `src/i18n`: Centralized translation dictionaries.
- `src/lib`: Utility functions and helper modules.
- `src/fonts`: Local custom font files (Aktifo-A).
- `src/types`: TypeScript interfaces and types.

## Design System
- **Style**: Modern, clean, "glassmorphism" elements, and smooth micro-animations.
- **Typography**: Custom font family **Aktifo-A** (Light to Black weights).
- **Colors**:
  - **Primary/Accent**: `#009090` (Teal) / `#00aaaa` (Dark mode).
  - **Background**: `#FFFFFF` (Light) / `#121212` (Dark).
  - **Secondary**: `#F3F4F6` (Light) / `#1F2937` (Dark).
  - **Text**: `#1A1A1A` (Light) / `#E5E5E5` (Dark).
