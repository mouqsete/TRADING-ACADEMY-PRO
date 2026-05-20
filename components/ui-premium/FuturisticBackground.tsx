"use client"

import { cn } from "@/lib/utils"

interface FuturisticBackgroundProps {
  className?: string
  variant?: "minimal" | "grid" | "mesh" | "dots"
  intensity?: "subtle" | "medium" | "strong"
  children?: React.ReactNode
}

export function FuturisticBackground({
  className,
  variant = "minimal",
  intensity = "subtle",
  children,
}: FuturisticBackgroundProps) {
  const intensityMap = {
    subtle: 0.03,
    medium: 0.06,
    strong: 0.1,
  }

  const opacity = intensityMap[intensity]

  return (
    <div className={cn("relative", className)}>
      {variant === "grid" && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(hsl(199 89% 48% / ${opacity}) 1px, transparent 1px),
              linear-gradient(90deg, hsl(199 89% 48% / ${opacity}) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
            maskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, black 20%, transparent 70%)",
          }}
        />
      )}
      {variant === "mesh" && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 50% 50% at 20% 20%, hsl(199 89% 48% / ${opacity * 3}) 0%, transparent 50%),
              radial-gradient(ellipse 40% 40% at 80% 80%, hsl(263 70% 58% / ${opacity * 2}) 0%, transparent 50%),
              radial-gradient(ellipse 30% 30% at 60% 40%, hsl(160 64% 45% / ${opacity}) 0%, transparent 50%)
            `,
          }}
        />
      )}
      {variant === "dots" && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle, hsl(199 89% 48% / ${opacity * 2}) 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, black 20%, transparent 70%)",
          }}
        />
      )}
      {variant === "minimal" && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 80% 50% at 50% -5%, hsl(199 89% 48% / ${opacity * 4}) 0%, transparent 60%),
              radial-gradient(ellipse 60% 40% at 80% 50%, hsl(263 70% 58% / ${opacity * 2}) 0%, transparent 50%)
            `,
          }}
        />
      )}
      {children}
    </div>
  )
}