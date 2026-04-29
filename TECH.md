# TECHNICAL STACK: Semyon Lyamichev Portfolio

## Core Stack
- **Framework**: [React 19.2.0](https://react.dev/)
- **Build Tool**: [Vite 7.3.1](https://vitejs.dev/)
- **Language**: [TypeScript 5.9.3](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4.1.18](https://tailwindcss.com/)
- **Routing**: [React Router 7.13.0](https://reactrouter.com/)
- **Animations**: [Framer Motion 12.34.0](https://www.framer.com/motion/)

## Rationale
- **React 19**: Leverages the latest performance improvements and concurrent features.
- **Vite**: Provides an extremely fast development environment and optimized production builds.
- **Tailwind 4**: Utility-first CSS for rapid UI development with a modernized engine and better performance.
- **TypeScript**: Ensures type safety and improves developer experience in a growing codebase.
- **React Router 7**: Unified routing solution for single-page applications.

## Development Commands
- `npm install`: Install dependencies.
- `npm run dev`: Start the development server.
- `npm run build`: Build the application for production.
- `npm run lint`: Run ESLint to check for code quality issues.
- `npm run preview`: Preview the production build locally.

## Key Dependencies
- `lucide-react`: For high-quality, consistent iconography.
- `radix-ui/react-slot`: For flexible component composition.
- `clsx` & `tailwind-merge`: For dynamic and conflict-free class management.
- `react-markdown`: For rendering legal documents from markdown sources.

## Architectural Rules
- **Component Isolation**: All reusable UI elements go into `src/components/ui`.
- **Page Logic**: Main page views reside in `src/pages`.
- **State Management**: Use React Context for global state (Theme, Language).
- **Data Centralization**: All text and labels must be defined in `src/i18n/translations.ts` to support multi-language features.
- **Styling**: Strictly use Tailwind CSS utility classes and CSS variables defined in `src/index.css`. No inline styles or CSS modules unless absolutely necessary.
- **Type Safety**: Avoid using `any`. Define interfaces for all data structures in `src/types`.
