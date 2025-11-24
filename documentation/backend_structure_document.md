# Backend Structure Document for auth-system-codeguide-lite

This document outlines the backend setup for the `auth-system-codeguide-lite` starter kit. It covers the architecture, databases, APIs, hosting, infrastructure, security, monitoring, and maintenance in everyday language so that anyone can understand how the backend works and how it is put together.

## 1. Backend Architecture

### Overall Design

- The backend is built on **Next.js 15** using its App Router. This means all API routes and server-side rendering run in a unified codebase.
- We follow a **component-based** and **serverless** approach. Each API route lives under `src/app/api/` and automatically becomes a serverless function when deployed.
- Key design patterns:
  - **Middleware-based protection**: A global `middleware.ts` file checks authentication before granting access to protected routes.
  - **Separation of concerns**: UI components, business logic, and data access are split into `components/`, `lib/`, and `supabase/migrations/` respectively.
  - **Provider pattern**: A `<ClerkProvider>` wraps the entire app to make authentication state available globally.

### Why This Architecture Works

- **Scalability**: Serverless functions scale automatically to handle increased traffic, and Supabase scales the database as needed.
- **Maintainability**: Clear folder structure (`app/`, `components/`, `lib/`) makes it easy to find and update code.
- **Performance**: Next.js optimizes server-side rendering and static generation, and Vercel’s global CDN ensures fast responses worldwide.

## 2. Database Management

### Technologies Used

- Database type: **SQL**
- Service: **Supabase** (managed PostgreSQL) with built-in real-time features

### Data Handling

- **Row Level Security (RLS)** ties every row to a Clerk user ID (`auth.uid()`). This means a user can only access their own records.
- **Migrations** are kept under `supabase/migrations/` so you can version and apply schema changes reliably.
- A secure Supabase client is configured in `src/lib/supabase.ts` to separate server and client environments.

## 3. Database Schema

Below is a human-readable view and an example SQL schema. You can extend these tables as needed.

### Human-Readable Schema

1. Profiles
   - **id**: Unique user identifier (UUID)
   - **email**: User’s email address
   - **username**: Chosen username
   - **created_at** / **updated_at**: Timestamps

2. Notes (example user data)
   - **id**: Note identifier (UUID)
   - **user_id**: References Profiles.id
   - **content**: Text content of the note
   - **created_at** / **updated_at**: Timestamps

3. ChatHistory (optional for AI chat logs)
   - **id**: Message identifier (UUID)
   - **session_id**: Identifier for a chat session
   - **user_id**: References Profiles.id
   - **role**: `user` or `assistant`
   - **message**: Text of the chat message
   - **timestamp**: When the message was sent

### Example SQL Schema (PostgreSQL)

```sql
-- Table: profiles
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT auth.uid(),
  email TEXT UNIQUE NOT NULL,
  username TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table: notes
CREATE TABLE public.notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table: chat_history
CREATE TABLE public.chat_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  role TEXT CHECK (role IN ('user', 'assistant')),
  message TEXT NOT NULL,
  timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security example for notes
ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can access their notes" ON public.notes
  FOR ALL USING (auth.uid() = user_id);
```  

## 4. API Design and Endpoints

### Approach

- We use **RESTful** Next.js API routes under `src/app/api/`.
- Each file in `api/` becomes an endpoint (e.g., `chat/route.ts` maps to `/api/chat`).

### Key Endpoints

- **POST /api/chat**
  - Purpose: Send user message to the AI model and return a response.
  - Flow: Receives `{ message, sessionId }`, routes to Vercel AI SDK, returns `{ reply }`.

- **GET /api/profiles/[id]**
  - Purpose: Fetch a user’s profile by ID.
  - Flow: Uses Supabase client with RLS to return the profile.

- **POST /api/notes**
  - Purpose: Create a new note linked to the authenticated user.
  - Flow: Takes `{ content }`, inserts into `notes`, returns the new record.

- **GET /api/notes**
  - Purpose: List all notes for the current user.

*Additional endpoints* can be added similarly (e.g., `/api/notes/[id]` for update and delete).

## 5. Hosting Solutions

- **Next.js app**: Deployed on **Vercel**, which provides:
  - Zero-config deployments
  - Automatic scaling of serverless functions
  - Global CDN for static files and server-rendered pages
- **Supabase database**: Managed by **Supabase** (hosting on AWS), offering:
  - Automatic backups and scaling
  - Low-cost tiers and pay-as-you-go pricing
- **Clerk**: Hosted authentication service, handling sign-in, sign-up, and social logins without managing your own servers.

## 6. Infrastructure Components

- **Load Balancing & CDN**
  - Vercel automatically routes traffic to the nearest edge location.
- **Caching**
  - Edge caching for static assets and ISR content on Vercel.
  - In-browser data fetching libraries (e.g., SWR or React Query) for client caching.
- **Middleware**
  - Next.js middleware runs at the edge to enforce authentication before pages or APIs load.

## 7. Security Measures

- **Authentication**: Clerk handles login, logout, session management, and multi-factor authentication.
- **Authorization**: Supabase Row Level Security (RLS) ensures users can only access their own data at the database layer.
- **Encryption**:
  - All network traffic uses HTTPS/TLS by default (Vercel, Supabase, Clerk).
  - Data at rest in Supabase is encrypted automatically by the provider.
- **Environment Variables**:
  - Sensitive keys (Clerk API keys, Supabase URL/KEY) are stored securely in Vercel and not checked into source control.

## 8. Monitoring and Maintenance

- **Logging & Analytics**
  - Vercel’s built-in analytics for request metrics and latency.
  - Supabase Studio provides database logs and query performance insights.
- **Error Tracking**
  - Integrate tools like Sentry or Logflare in `src/lib/` for capturing uncaught exceptions.
- **Routine Maintenance**
  - Keep migrations up to date and apply them via Supabase CLI.
  - Regularly update dependencies (Next.js, Clerk SDK, Supabase client) in your `.devcontainer` and CI workflow.
  - Schedule periodic security reviews of RLS policies and environment configurations.

## 9. Conclusion and Overall Backend Summary

The backend for `auth-system-codeguide-lite` is a modern, serverless architecture built on Next.js and powered by best-in-class managed services:

- **Clerk** secures user authentication and social logins.
- **Supabase** offers a reliable, RLS-enforced PostgreSQL database.
- **Vercel** provides global, auto-scaling hosting and a CDN for fast delivery.

This setup ensures your application is:

- **Secure**: Authentication and authorization are handled by specialized services.
- **Scalable**: Serverless functions and a managed database grow with your user base.
- **Maintainable**: Clear structure, versioned migrations, and containerized development reduce friction for new team members.

With this foundation, you can focus on building features and a great user experience, knowing that your backend is robust, performant, and cost-effective.