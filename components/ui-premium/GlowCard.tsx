"use client"

import { cn } from "@/lib/utils"

interface GlowCardProps {
  children: React.ReactNode
  className?: string
  glowColor?: "cyan" | "violet" | "emerald" | "amber" | "rose" | "none"
  hover?: boolean
  borderGradient?: boolean
  as?: "div" | "article" | "section"
}

const glowColorMap = {
  cyan: "hover:shadow-[0_0_30px_hsl(199_89%_48%/0.1),0_0_60px_hsl(199_89%_48%/0.05)]",
  violet: "hover:shadow-[0_0_30px_hsl(263_70%_58%/0.1),0_0_60px_hsl(263_70%_58%/0.05)]",
  emerald: "hover:shadow-[0_0_30px_hsl(160_64%_45%/0.1),0_0_60px_hsl(160_64%_45%/0.05)]",
  amber: "hover:shadow-[0_0_30px_hsl(40_92%_56%/0.1),0_0_60px_hsl(40_92%_56%/0.05)]",
  rose: "hover:shadow-[0_0_30px_hsl(0_72%_51%/0.1),0_0_60px_hsl(0_72%_51%/0.05)]",
  none: "",
}

export function GlowCard({
  children,
  className,
  glowColor = "cyan",
  hover = true,
  borderGradient = false,
  as: Tag = "div",
}: GlowCardProps) {
  return (
    <Tag
      className={cn(
        "relative overflow-hidden rounded-xl border border-white/[0.06]",
        "bg-gradient-to-br from-white/[0.04] to-white/[0.01]",
        "shadow-lg shadow-black/20",
        "transition-all duration-300",
        hover && "premium-card-hover",
        hover && glowColorMap[glowColor],
        className
      )}
    >
      {borderGradient && (
        <div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300"
          style={{
            background:
              "linear-gradient(135deg, hsl(199 89% 48% / 20%), transparent 40%, transparent 60%, hsl(263 70% 58% / 20%))",
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </Tag>
  )
}