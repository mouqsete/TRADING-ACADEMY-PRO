"use client"

import { cn } from "@/lib/utils"

interface PremiumStatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: React.ReactNode
  color?: "cyan" | "violet" | "emerald" | "amber" | "rose"
  trend?: "up" | "down" | "neutral"
  className?: string
}

const colorMap = {
  cyan: {
    bg: "bg-cyan-500/10",
    text: "text-cyan-400",
    glow: "shadow-[0_0_20px_hsl(199_89%_48%/0.08)]",
    border: "border-cyan-500/20",
    gradient: "from-cyan-500/10 via-transparent to-transparent",
  },
  violet: {
    bg: "bg-violet-500/10",
    text: "text-violet-400",
    glow: "shadow-[0_0_20px_hsl(263_70%_58%/0.08)]",
    border: "border-violet-500/20",
    gradient: "from-violet-500/10 via-transparent to-transparent",
  },
  emerald: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    glow: "shadow-[0_0_20px_hsl(160_64%_45%/0.08)]",
    border: "border-emerald-500/20",
    gradient: "from-emerald-500/10 via-transparent to-transparent",
  },
  amber: {
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    glow: "shadow-[0_0_20px_hsl(40_92%_56%/0.08)]",
    border: "border-amber-500/20",
    gradient: "from-amber-500/10 via-transparent to-transparent",
  },
  rose: {
    bg: "bg-rose-500/10",
    text: "text-rose-400",
    glow: "shadow-[0_0_20px_hsl(0_72%_51%/0.08)]",
    border: "border-rose-500/20",
    gradient: "from-rose-500/10 via-transparent to-transparent",
  },
}

export function PremiumStatCard({
  title,
  value,
  subtitle,
  icon,
  color = "cyan",
  className,
}: PremiumStatCardProps) {
  const colors = colorMap[color]

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01]",
        "p-5 shadow-lg shadow-black/20 transition-all duration-300",
        "hover:border-white/[0.1] hover:shadow-xl hover:shadow-black/30",
        colors.glow,
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          backgroundImage: `linear-gradient(135deg, var(--tw-gradient-stops))`,
        }}
      />
      <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full opacity-[0.06]"
        style={{ background: `radial-gradient(circle, currentColor 0%, transparent 70%)` }}
      />
      <div className="relative z-10 flex items-start gap-4">
        <div className={cn("rounded-lg p-2.5", colors.bg, colors.text)}>
          {icon}
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {title}
          </span>
          <span className={cn("text-2xl font-bold tracking-tight", colors.text)}>
            {value}
          </span>
          {subtitle && (
            <span className="text-xs text-muted-foreground">{subtitle}</span>
          )}
        </div>
      </div>
    </div>
  )
}