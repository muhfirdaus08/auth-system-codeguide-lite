import { UserProfile } from "@clerk/nextjs";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function UserProfilePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Back to Home Button */}
        <Link href="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        {/* User Profile Component */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <UserProfile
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
                  backgroundColor: "transparent",
                  border: "none",
                  boxShadow: "none",
                },
                headerTitle: {
                  color: "hsl(var(--foreground))",
                },
                headerSubtitle: {
                  color: "hsl(var(--muted-foreground))",
                },
                profileSectionTitle: {
                  color: "hsl(var(--foreground))",
                },
                profileSectionPrimaryButton: {
                  backgroundColor: "hsl(221.2 83.2% 53.3%)",
                  "&:hover": {
                    backgroundColor: "hsl(221.2 83.2% 53.3%)",
                    opacity: 0.9,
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
                navbarButton: {
                  color: "hsl(var(--foreground))",
                  "&:hover": {
                    backgroundColor: "hsl(var(--accent))",
                  },
                },
                navbarButtonActive: {
                  color: "hsl(221.2 83.2% 53.3%)",
                  borderBottomColor: "hsl(221.2 83.2% 53.3%)",
                },
              },
            }}
            path="/user-profile"
          />
        </div>
      </div>
    </div>
  );
}