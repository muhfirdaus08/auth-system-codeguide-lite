import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
      <div className="w-full max-w-md">
        <SignIn
          appearance={{
            variables: {
              colorPrimary: "hsl(221.2 83.2% 53.3%)",
              colorBackground: "hsl(var(--background))",
              colorInputBackground: "hsl(var(--background))",
              colorInputText: "hsl(var(--foreground))",
            },
            elements: {
              formButtonPrimary: {
                backgroundColor: "hsl(221.2 83.2% 53.3%)",
                "&:hover": {
                  backgroundColor: "hsl(221.2 83.2% 53.3%)",
                  opacity: 0.9,
                },
              },
              card: {
                backgroundColor: "hsl(var(--card))",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
              },
              headerTitle: {
                color: "hsl(var(--foreground))",
              },
              headerSubtitle: {
                color: "hsl(var(--muted-foreground))",
              },
              socialButtonsBlockButtonText: {
                color: "hsl(var(--foreground))",
              },
              socialButtonsBlockButton: {
                borderColor: "hsl(var(--border))",
                "&:hover": {
                  backgroundColor: "hsl(var(--accent))",
                },
              },
              formFieldLabel: {
                color: "hsl(var(--foreground))",
              },
              formFieldInput: {
                backgroundColor: "hsl(var(--background))",
                borderColor: "hsl(var(--border))",
                color: "hsl(var(--foreground))",
              },
              footerActionLink: {
                color: "hsl(221.2 83.2% 53.3%)",
                "&:hover": {
                  color: "hsl(221.2 83.2% 43.3%)",
                },
              },
            },
          }}
          redirectUrl="/"
          path="/sign-in"
        />
      </div>
    </div>
  );
}