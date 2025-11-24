# App Flow Document for auth-system-codeguide-lite

## Onboarding and Sign-In/Sign-Up

When a new user first arrives at the application, they land on the public home page accessible at the root URL. From this page, clear links guide the user to either create a new account or sign in if they already have one. Clicking on the “Sign Up” link navigates the user to the `/sign-up` route. On this page, Clerk’s built-in SignUp component presents a form that allows registration via email and password. Beneath that form, social login buttons for Google and Apple appear once those providers are configured in the Clerk dashboard. The user simply selects their preferred sign-up method and follows the usual consent and credential steps. If the user chooses email and password, they complete the fields and submit, which triggers Clerk to create the account, send a verification email, and log them in automatically. If they choose Google or Apple, Clerk opens the provider’s authentication flow and returns them to the app once finished.

If the user already has an account, clicking “Sign In” leads them to the `/sign-in` route. The SignIn component from Clerk displays input fields for email and password and social login buttons below. After entering valid credentials or completing a social login, Clerk creates a session and redirects the user to the protected area of the app. If the user has forgotten their password, a “Forgot password?” link on the sign-in form opens Clerk’s password reset flow, where they enter their email to receive reset instructions. Once they click the emailed link and set a new password, they can sign in normally.

Every sign-in flow ends by redirecting the user to the main application area. To sign out, the user clicks a “Sign Out” button in the app header, which calls Clerk’s sign-out method and returns them to the public home page. Should a user’s session expire, any attempt to access a protected page automatically redirects them to `/sign-in`.

## Main Dashboard or Home Page

After signing in, the user lands on the Dashboard at `/dashboard`. The Dashboard displays a persistent header that shows the application logo on the left, a theme toggle button in the center, and the user avatar on the right. Below the header, a vertical sidebar on the left offers navigation links to the main sections: Dashboard, Chat, and Profile. The central area of the Dashboard page welcomes the user by name and shows a summary widget of recent activity, such as the timestamp of their last AI chat session or the number of messages exchanged.

The sidebar remains visible on every protected page, so the user can quickly move to the Chat page by clicking “Chat” or view their account settings by clicking “Profile.” The header’s avatar button also reveals a dropdown menu containing “Sign Out,” enabling the user to log out at any moment.

## Detailed Feature Flows and Page Transitions

On the Chat page located at `/chat`, the user sees a full-screen chat interface powered by the Vercel AI SDK. At the top of the page, the header and sidebar remain in place. The chat interface itself displays the conversation history in a scrollable panel. Below that panel, an input box invites the user to type a message. When they press Enter or click “Send,” the client-side code calls the server’s `/api/chat` route. The backend uses the configured AI provider (OpenAI or Anthropic Claude) to generate a response. While waiting, the UI shows a loading spinner inside the input area. Once the response arrives, it appends to the conversation history. The user can scroll through earlier messages, start a new conversation by clicking “New Chat,” or delete the current chat session to clear the pane.

The Profile page at `/user-profile` uses Clerk’s UserProfile component to display the user’s account information. Here the user can update their name, upload a new avatar, change their email or password, and manage social connections. Clicking the “Connected Accounts” tab shows which providers (Google, Apple, etc.) they have linked. Clicking “Disconnect” for a provider removes that connection after a confirmation prompt. If they change their password, Clerk sends a confirmation email or re-authentication request as needed. After any update, Clerk automatically refreshes the session and displays a success banner at the top of the page.

When the user clicks “Dashboard” in the sidebar from any of these pages, the app leverages Next.js App Router navigation to load the Dashboard page without a full browser refresh, preserving the header, sidebar, and theme state. Navigating to Chat or Profile follows the same pattern, ensuring the header and sidebar remain persistent.

## Settings and Account Management

Within the Profile page, the user can also adjust application preferences. A “Preferences” tab allows toggling dark mode by switching the theme. This setting writes to local storage via the next-themes package, so it persists across sessions. If the application grows to include email or push notifications, additional toggles would appear here under a “Notifications” section. Users check or uncheck each option, then click “Save Preferences” to update. A transient confirmation message appears, and the app redirects them back to the main Dashboard.

If the app integrates billing or subscription, a new “Billing” tab would appear in Profile, showing their current plan, upcoming invoices, and a payment method form. Clicking “Update Payment Method” opens a secure modal powered by your chosen payment provider. After a successful update, the modal closes and the billing summary refreshes. From any settings tab, users can click “Back to Dashboard” to return to their normal workflow.

## Error States and Alternate Paths

If a user enters invalid data on the sign-up form—such as a weak password or an email already in use—Clerk’s form validation immediately displays an inline error message, and the Submit button remains disabled until corrections are made. During social login, if the provider’s service is unavailable or the user denies consent, a toast notification appears explaining the error and suggests trying again later.

While interacting with the chat interface, network failures display a banner above the input field that reads “Network error. Please check your connection.” The user can retry sending the last message by clicking a retry icon next to it. If the AI provider returns an error, the chat input box displays a message like “AI service is temporarily unavailable. Try again later.”

On protected pages, if the user’s session has expired or they navigate directly via URL without signing in, the middleware automatically redirects to `/sign-in`. After a successful sign-in, they return to the originally requested page. In the rare event the server responds with a 500 status on an API route, the UI shows a generic “Something went wrong. Please refresh the page.” link until service is restored.

## Conclusion and Overall App Journey

A new visitor arrives at the public home page, chooses to sign up via email, Google, or Apple, and follows Clerk’s guided flow to create an account. Once they complete registration, they land on the Dashboard, where they see their name and basic activity summary. From there, they navigate to the Chat page to interact with the AI-powered chat service, sending messages and receiving responses seamlessly. They can return to their profile at any time to update personal details, manage connected accounts, or change their theme preference. Throughout their experience, error states are handled gracefully with clear messages, and the middleware ensures that only authenticated users access protected content. When they want to stop, they click “Sign Out,” ending their session and returning them to the public home page. This flow covers every step from initial discovery to daily usage, ensuring a smooth and secure user experience.