"use client"

import { cn } from "@/lib/utils"

interface FeatureShowcaseProps {
  icon: React.ReactNode
  title: string
  description: string
  color?: "cyan" | "violet" | "emerald" | "amber" | "rose"
  className?: string
}

const colorMap = {
  cyan: {
    iconBg: "bg-cyan-500/10",
    iconText: "text-cyan-400",
    hoverBorder: "hover:border-cyan-500/20",
    hoverShadow: "hover:shadow-[0_0_30px_hsl(199_89%_48%/0.08)]",
    gradientAccent: "from-cyan-500/5",
  },
  violet: {
    iconBg: "bg-violet-500/10",
    iconText: "text-violet-400",
    hoverBorder: "hover:border-violet-500/20",
    hoverShadow: "hover:shadow-[0_0_30px_hsl(263_70%_58%/0.08)]",
    gradientAccent: "from-violet-500/5",
  },
  emerald: {
    iconBg: "bg-emerald-500/10",
    iconText: "text-emerald-400",
    hoverBorder: "hover:border-emerald-500/20",
    hoverShadow: "hover:shadow-[0_0_30px_hsl(160_64%_45%/0.08)]",
    gradientAccent: "from-emerald-500/5",
  },
  amber: {
    iconBg: "bg-amber-500/10",
    iconText: "text-amber-400",
    hoverBorder: "hover:border-amber-500/20",
    hoverShadow: "hover:shadow-[0_0_30px_hsl(40_92%_56%/0.08)]",
    gradientAccent: "from-amber-500/5",
  },
  rose: {
    iconBg: "bg-rose-500/10",
    iconText: "text-rose-400",
    hoverBorder: "hover:border-rose-500/20",
    hoverShadow: "hover:shadow-[0_0_30px_hsl(0_72%_51%/0.08)]",
    gradientAccent: "from-rose-500/5",
  },
}

export function FeatureShowcase({
  icon,
  title,
  description,
  color = "cyan",
  className,
}: FeatureShowcaseProps) {
  const colors = colorMap[color]

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl border border-white/[0.06]",
        "bg-gradient-to-br from-white/[0.04] to-white/[0.01]",
        "p-6 shadow-lg shadow-black/20 transition-all duration-300",
        "hover:-translate-y-1",
        colors.hoverBorder,
        colors.hoverShadow,
        className
      )}
    >
      <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full opacity-[0.04] transition-opacity duration-300 group-hover:opacity-[0.08]"
        style={{ background: "radial-gradient(circle, currentColor 0%, transparent 70%)" }}
      />
      <div className={cn("mb-4 inline-flex rounded-xl p-3", colors.iconBg, colors.iconText)}>
        {icon}
      </div>
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  )
}