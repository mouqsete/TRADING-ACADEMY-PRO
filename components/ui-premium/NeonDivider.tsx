"use client"

import { cn } from "@/lib/utils"

interface NeonDividerProps {
  color?: "cyan" | "violet" | "emerald" | "gradient"
  className?: string
  label?: string
}

export function NeonDivider({ color = "cyan", className, label }: NeonDividerProps) {
  const colorStyles: Record<string, React.CSSProperties> = {
    cyan: {
      background: "linear-gradient(90deg, transparent, hsl(199 89% 48% / 40%), transparent)",
      boxShadow: "0 0 8px hsl(199 89% 48% / 20%)",
    },
    violet: {
      background: "linear-gradient(90deg, transparent, hsl(263 70% 58% / 40%), transparent)",
      boxShadow: "0 0 8px hsl(263 70% 58% / 20%)",
    },
    emerald: {
      background: "linear-gradient(90deg, transparent, hsl(160 64% 45% / 40%), transparent)",
      boxShadow: "0 0 8px hsl(160 64% 45% / 20%)",
    },
    gradient: {
      background: "linear-gradient(90deg, transparent, hsl(199 89% 48% / 40%), hsl(263 70% 58% / 40%), transparent)",
      boxShadow: "0 0 8px hsl(263 70% 58% / 15%)",
    },
  }

  if (label) {
    return (
      <div className={cn("flex items-center gap-4", className)}>
        <div className="h-px flex-1" style={colorStyles[color]} />
        <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground">
          {label}
        </span>
        <div className="h-px flex-1" style={colorStyles[color]} />
      </div>
    )
  }

  return (
    <div className={cn("h-px w-full", className)} style={colorStyles[color]} />
  )
}