"use client";

import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
  useUser
} from "@clerk/nextjs";
import Chat from "@/components/chat";
import { Button } from "@/components/ui/button";
import {
  CheckCircle,
  Zap,
  Database,
  Shield,
  ExternalLink,
  User,
  Settings,
  ArrowRight,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const { isSignedIn, user } = useUser();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header Navigation */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <Image
                src="/codeguide-logo.png"
                alt="CodeGuide Logo"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 bg-clip-text text-transparent">
                CodeGuide Starter
              </h1>
            </div>

            {/* Navigation */}
            <nav className="flex items-center gap-4">
              <ThemeToggle />

              <SignedOut>
                <div className="flex items-center gap-2 sm:gap-3">
                  <SignInButton mode="modal">
                    <Button variant="ghost" size="sm">
                      Sign In
                    </Button>
                  </SignInButton>
                  <SignUpButton mode="modal">
                    <Button size="sm" className="text-xs sm:text-sm">
                      Get Started
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </SignUpButton>
                </div>
              </SignedOut>

              <SignedIn>
                <div className="flex items-center gap-3">
                  <Link href="/user-profile">
                    <Button variant="ghost" size="sm">
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </Button>
                  </Link>
                  <UserButton
                    appearance={{
                      elements: {
                        avatarBox: {
                          width: 36,
                          height: 36,
                        },
                      },
                    }}
                  />
                </div>
              </SignedIn>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="text-center py-12 sm:py-16 relative px-4">
        <SignedIn>
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-semibold text-foreground mb-2">
              Welcome back, {user?.firstName || 'User'}! 👋
            </h2>
            <p className="text-lg text-muted-foreground">
              Ready to build with your AI coding agent?
            </p>
          </div>
        </SignedIn>

        <SignedOut>
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 bg-clip-text text-transparent mb-4">
              CodeGuide Starter
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
              Build faster with your AI coding agent
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <SignUpButton mode="modal">
                <Button size="lg" className="text-sm sm:text-base">
                  Get Started Free
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </SignUpButton>
              <SignInButton mode="modal">
                <Button variant="outline" size="lg" className="text-sm sm:text-base">
                  Sign In
                </Button>
              </SignInButton>
            </div>
          </div>
        </SignedOut>
      </div>

      <main className="container mx-auto px-4 sm:px-6 pb-12 sm:pb-8 max-w-5xl">
        <SignedOut>
          <div className="text-center mb-8">
            <div className="text-4xl sm:text-5xl mb-2">⚠️</div>
            <div className="font-bold text-lg sm:text-xl mb-1">Setup Required</div>
            <div className="text-sm sm:text-base text-muted-foreground">
              Add environment variables to get started
            </div>
          </div>
        </SignedOut>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {/* Clerk */}
          <div className="text-center p-3 sm:p-4 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10">
            <div className="flex justify-center mb-3">
              <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500" />
            </div>
            <div className="font-semibold mb-2 text-sm sm:text-base">
              Clerk Auth
            </div>
            <div className="text-xs text-muted-foreground mb-2">
              <div className="font-mono bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded mb-1">NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY</div>
              <div className="font-mono bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded">CLERK_SECRET_KEY</div>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                window.open("https://dashboard.clerk.com", "_blank")
              }
              className="w-full text-xs sm:text-sm"
            >
              <ExternalLink className="w-3 h-3 mr-1" />
              Dashboard
            </Button>
          </div>

          {/* Supabase */}
          <div className="text-center p-3 sm:p-4 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10">
            <div className="flex justify-center mb-3">
              <Database className="w-6 h-6 sm:w-8 sm:h-8 text-green-500" />
            </div>
            <div className="font-semibold mb-2 text-sm sm:text-base">
              Supabase DB
            </div>
            <div className="text-xs text-muted-foreground mb-2">
              <div className="font-mono bg-green-100 dark:bg-green-800 px-2 py-1 rounded mb-1">NEXT_PUBLIC_SUPABASE_URL</div>
              <div className="font-mono bg-green-100 dark:bg-green-800 px-2 py-1 rounded">NEXT_PUBLIC_SUPABASE_ANON_KEY</div>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                window.open("https://supabase.com/dashboard", "_blank")
              }
              className="w-full text-xs sm:text-sm"
            >
              <ExternalLink className="w-3 h-3 mr-1" />
              Dashboard
            </Button>
          </div>

          {/* AI */}
          <div className="text-center p-3 sm:p-4 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/10 dark:to-pink-900/10 sm:col-span-2 md:col-span-1">
            <div className="flex justify-center mb-3">
              <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-purple-500" />
            </div>
            <div className="font-semibold mb-2 text-sm sm:text-base">
              AI SDK
            </div>
            <div className="text-xs text-muted-foreground mb-2">
              <div className="font-mono bg-purple-100 dark:bg-purple-800 px-2 py-1 rounded mb-1">OPENAI_API_KEY</div>
              <div className="font-mono bg-purple-100 dark:bg-purple-800 px-2 py-1 rounded">ANTHROPIC_API_KEY</div>
            </div>
            <div className="grid grid-cols-2 gap-1 sm:gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  window.open("https://platform.openai.com", "_blank")
                }
                className="text-xs px-1 sm:px-2"
              >
                OpenAI
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  window.open("https://console.anthropic.com", "_blank")
                }
                className="text-xs px-1 sm:px-2"
              >
                Anthropic
              </Button>
            </div>
          </div>
        </div>

        {/* Chat Section */}
        <SignedIn>
          <div className="mt-6 sm:mt-8">
            <Chat />
          </div>
        </SignedIn>
      </main>
    </div>
  );
}
