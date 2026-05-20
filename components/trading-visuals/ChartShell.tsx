"use client"

import { BarChart3 } from "lucide-react"
import { cn } from "@/lib/utils"

interface ChartShellProps {
  title?: string
  badge?: string
  children: React.ReactNode
  className?: string
  legend?: string
}

export function ChartShell({ title, badge = "Graphique pédagogique", children, className, legend }: ChartShellProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col overflow-hidden rounded-xl border border-white/[0.06]",
        "bg-gradient-to-br from-white/[0.04] to-white/[0.01]",
        "shadow-lg shadow-black/20",
        className
      )}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 pb-0">
        {badge && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/5 px-2.5 py-1 text-[10px] font-semibold text-cyan-400">
            <BarChart3 className="size-3" />
            {badge}
          </span>
        )}
      </div>

      {title && (
        <h3 className="px-4 mt-2 text-sm font-semibold text-foreground">{title}</h3>
      )}

      {/* Chart area */}
      <div className="flex-1 p-4 pt-2 min-h-[260px]">
        {children}
      </div>

      {/* Legend */}
      <div className="px-4 pb-4">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">À observer</p>
        <p className="mt-1 text-xs text-muted-foreground/80">
          {legend || "Zones, cassures et structures clés sur ce graphique."}
        </p>
      </div>
    </div>
  )
}