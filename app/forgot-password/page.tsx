"use client";

import { AuthForm } from "@/components/auth/auth-form";

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-foreground">
            Mot de passe oublié
          </h1>
          <p className="mt-2 text-muted-foreground">
            Recevoir un lien de réinitialisation par email
          </p>
        </div>
        <AuthForm mode="forgot" />
      </div>
    </div>
  );
}
