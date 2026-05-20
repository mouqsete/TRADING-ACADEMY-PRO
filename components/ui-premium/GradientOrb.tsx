"use client"

import { cn } from "@/lib/utils"

interface GradientOrbProps {
  color?: "cyan" | "violet" | "emerald" | "amber" | "rose"
  size?: "sm" | "md" | "lg" | "xl"
  opacity?: number
  className?: string
  style?: React.CSSProperties
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "center"
}

const colorMap = {
  cyan: "hsl(199 89% 48%)",
  violet: "hsl(263 70% 58%)",
  emerald: "hsl(160 64% 45%)",
  amber: "hsl(40 92% 56%)",
  rose: "hsl(0 72% 51%)",
}

const sizeMap = {
  sm: 200,
  md: 400,
  lg: 600,
  xl: 900,
}

const positionMap = {
  "top-left": { top: "-10%", left: "-10%" },
  "top-right": { top: "-10%", right: "-10%" },
  "bottom-left": { bottom: "-10%", left: "-10%" },
  "bottom-right": { bottom: "-10%", right: "-10%" },
  center: { top: "50%", left: "50%", transform: "translate(-50%, -50%)" },
}

export function GradientOrb({
  color = "cyan",
  size = "lg",
  opacity = 0.12,
  className,
  style,
  position = "top-right",
}: GradientOrbProps) {
  const pixelSize = sizeMap[size]
  const colorValue = colorMap[color]
  const posStyle = positionMap[position]

  return (
    <div
      className={cn("pointer-events-none absolute", className)}
      style={{
        ...posStyle,
        width: pixelSize,
        height: pixelSize,
        ...style,
      }}
    >
      <div
        className="h-full w-full rounded-full"
        style={{
          background: `radial-gradient(circle, ${colorValue} / ${opacity} 0%, transparent 70%)`,
          filter: "blur(60px)",
        }}
      />
    </div>
  )
}