# Project Requirements Document (PRD)

## 1. Project Overview

This project, **auth-system-codeguide-lite**, is a starter kit built on Next.js that gives you a fully functional foundation for secure user authentication, persistent data storage, and AI-powered chat. Instead of wiring up sign-up, sign-in, password resets, social logins, database rules, UI themes, and chat from scratch, you get a pre-configured setup that follows best practices. It addresses the common pain points of integrating multiple third-party services and configuring security policies so you can jump straight into building your custom features.

The kit is being built to save time and reduce errors when creating a modern web application with user accounts. Key objectives are: 1) Delivering bullet-proof authentication with email/password and social providers (Google, Apple) via Clerk; 2) Storing user data safely in Supabase with Row Level Security (RLS); 3) Enabling simple AI chat using the Vercel AI SDK; 4) Providing a cohesive, responsive UI using Tailwind CSS and shadcn/ui; and 5) Ensuring developers have a consistent environment through Docker. Success means you can clone the repo, configure environment variables, and have a production-ready auth and data layer in minutes.

## 2. In-Scope vs. Out-of-Scope

**In-Scope (First Version):**
- Email/password sign-up, sign-in, password reset via Clerk.
- Social logins: Google and Apple integration through Clerk.
- User profile management (view/update user info, connect/disconnect social accounts).
- Supabase database with RLS policies that link records to `auth.uid()`.
- Basic AI chat endpoint using Vercel AI SDK with support for OpenAI and Anthropic Claude models.
- Responsive UI built with Tailwind CSS v4 and shadcn/ui components.
- Dark mode toggle via `next-themes`.
- Middleware-based route protection in Next.js App Router.
- Docker `.devcontainer` for consistent local development.

**Out-of-Scope (Later Phases):**
- Admin dashboards or role-based access beyond simple user vs. guest.
- Custom analytics or reporting modules.
- Multi-tenant support or organization management.
- Payment integrations or subscription billing.
- Native mobile app or React Native support.
- Extended AI features like vector search, embeddings, or fine-tuning models.
- Complex UI theming beyond CSS variables and Tailwind overrides.

## 3. User Flow

A new visitor lands on the home page of the application. They click “Sign Up” in the navigation bar and are taken to `/sign-up`, where Clerk’s prebuilt `<SignUp />` component offers email/password and social login options (Google, Apple). After completing registration or social authorization, Clerk creates a user session and redirects them to the protected dashboard. The Next.js middleware checks the session, allowing access only to authenticated users.

Once on the dashboard, users see a sidebar with navigation links (Dashboard, Chat, Profile). They can open the Chat screen to interact with an AI model or visit the Profile page to update their name, email, or manage connected social accounts. A dark mode toggle sits in the header, letting users switch themes. When they choose “Sign Out,” Clerk ends the session and the middleware sends them back to the public home page.

## 4. Core Features
- **Clerk Authentication**: Email/password, password reset, social logins (Google, Apple), multi-factor support, session management.
- **Supabase Database**: PostgreSQL storage, Row Level Security policies tied to Clerk user ID, real-time updates.
- **AI Chat Endpoint**: Vercel AI SDK integration in `api/chat/route.ts` supporting OpenAI and Anthropic Claude models.
- **Responsive UI**: Tailwind CSS v4 utility classes and shadcn/ui component library for buttons, forms, dialogs, etc.
- **Dark Mode**: Theme management via `next-themes` with system-default and user-toggle options.
- **Next.js App Router**: File-based routing, server components, client components, API routes.
- **Route Protection Middleware**: `src/middleware.ts` enforces auth on protected paths.
- **Dev Container**: `.devcontainer` configuration for Docker-based environment consistency.

## 5. Tech Stack & Tools
- **Frontend Framework**: Next.js 15 (App Router) with React.
- **Language**: TypeScript for type safety.
- **Authentication Service**: Clerk (prebuilt React components, session & social login management).
- **Database**: Supabase (PostgreSQL) with RLS policies.
- **Styling**: Tailwind CSS v4 and shadcn/ui component library.
- **Theming**: `next-themes` for dark/light mode.
- **AI Integration**: Vercel AI SDK calling OpenAI GPT-4 and Anthropic Claude.
- **Containerization**: Docker `.devcontainer` for VS Code.
- **IDE Plugins (optional)**: Windsurf (for AI-driven code completion), Cursor (for keyboard-centric navigation).

## 6. Non-Functional Requirements
- **Performance**: Initial page load ≤ 2s on broadband; API response times < 500 ms under normal load.
- **Security**: All traffic over HTTPS; RLS enforced at database level; follow OWASP Top 10 guidelines.
- **Scalability**: Handle 1,000 concurrent users with horizontal scaling on Vercel or similar.
- **Usability**: WCAG 2.1 AA accessibility; responsive layout on mobile, tablet, desktop.
- **Reliability**: 99.9% uptime SLA; automated health checks for auth and database services.
- **Maintainability**: Clear code structure (`app/`, `components/`, `lib/`); TypeScript types; documentation for env variables.

## 7. Constraints & Assumptions
- **Third-Party Dependencies**: Requires active Clerk and Supabase accounts; environment variables for API keys must be set.
- **Browser Support**: Modern evergreen browsers (Chrome, Firefox, Edge, Safari).
- **Node.js Version**: v18 or higher assumed in `.devcontainer`.
- **AI Model Availability**: Assumes access to OpenAI GPT-4 and Anthropic Claude via Vercel AI SDK.
- **Network**: Stable internet connection for third-party service calls.

## 8. Known Issues & Potential Pitfalls
- **API Rate Limits**: OpenAI or Anthropic may throttle requests; implement exponential backoff or local caching.
- **Social Login Setup**: Google/Apple OAuth credentials must be configured correctly in Clerk dashboard; misconfiguration leads to failed logins.
- **RLS Complexity**: Row Level Security policies must match Clerk user ID claims; any mismatch blocks data access.
- **SSR Caching**: Protecting server components may conflict with aggressive CDN caching; ensure middleware bypass for private routes.
- **Environment Drift**: Developers missing `.env` keys or Docker setup issues; include a preflight script to validate required variables.

---

This PRD provides a clear blueprint for the AI model to generate subsequent technical documents—Tech Stack details, Frontend Guidelines, Backend Structure, etc.—without ambiguity. Every essential feature, tool, and constraint is spelled out to keep the implementation focused and predictable.