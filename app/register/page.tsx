"use client";

import { AuthForm } from "@/components/auth/auth-form";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-foreground">
            Créer un compte
          </h1>
          <p className="mt-2 text-muted-foreground">
            Rejoins Trading Academy Pro et commence ton parcours
          </p>
        </div>
        <AuthForm mode="register" />
        <div className="mt-6 rounded-lg border border-warning/30 bg-warning/5 p-4 text-center text-sm text-warning">
          Le trading comporte des risques importants de perte en capital. Cette
          application est strictement éducative et ne constitue pas un conseil
          financier.
        </div>
      </div>
    </div>
  );
}
