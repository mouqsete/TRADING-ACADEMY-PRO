"use client";

import { AuthForm } from "@/components/auth/auth-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-foreground">
            Trading Academy Pro
          </h1>
          <p className="mt-2 text-muted-foreground">
            Connecte-toi pour continuer ton apprentissage
          </p>
        </div>
        <AuthForm mode="login" />
      </div>
    </div>
  );
}
