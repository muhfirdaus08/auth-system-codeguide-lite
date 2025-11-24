flowchart TD
    A[User visits Sign-Up Page] --> B[Render Clerk SignUp]
    C[User visits Sign-In Page] --> D[Render Clerk SignIn]
    B --> E[Submit Credentials]
    D --> E
    E --> F{Auth Success}
    F -->|Yes| G[Initialize Session]
    F -->|No| H[Display Error]
    G --> I[Middleware Auth Check]
    I -->|Authenticated| J[Allow Access]
    I -->|Not Authenticated| D
    J --> K[Load Protected Route]
    K --> L[Fetch Data via Supabase]
    L --> M[RLS Enforces User Data]
    K --> N[Access Chat Feature]
    N --> O[Vercel AI SDK]
    O --> P[Render AI Response]
    J --> Q[User Profile Page]