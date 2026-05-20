"use client"

import { cn } from "@/lib/utils"

interface GlassPanelProps {
  children: React.ReactNode
  className?: string
  intensity?: "light" | "medium" | "heavy"
  borderGlow?: boolean
  as?: "div" | "article" | "section" | "header" | "nav"
}

const intensityMap = {
  light: "bg-white/[0.03] backdrop-blur-xl border-white/[0.06]",
  medium: "bg-white/[0.05] backdrop-blur-2xl border-white/[0.08]",
  heavy: "bg-white/[0.08] backdrop-blur-3xl border-white/[0.1]",
}

export function GlassPanel({
  children,
  className,
  intensity = "medium",
  borderGlow = false,
  as: Tag = "div",
}: GlassPanelProps) {
  return (
    <Tag
      className={cn(
        "relative overflow-hidden rounded-xl",
        intensityMap[intensity],
        "shadow-lg shadow-black/20",
        "transition-all duration-300",
        borderGlow && "hover:border-hsl(199 89% 48% / 20%)",
        className
      )}
    >
      {borderGlow && (
        <div
          className="pointer-events-none absolute inset-0 rounded-xl"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, hsl(199 89% 48% / 8%) 0%, transparent 60%)",
          }}
        />
      )}
      {children}
    </Tag>
  )
}