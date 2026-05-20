"use client"

import { Suspense } from "react"
import { cn } from "@/lib/utils"
import {
  tradingVisuals,
  deduceVisualKey,
  type TradingVisualKey,
} from "@/lib/trading-visuals"

// Eager import for generic fallback to avoid dynamic import issues
import { GenericFallbackChart } from "@/components/trading-visuals/GenericFallbackChart"

interface TradingVisualRendererProps {
  visualKey?: string | null
  title?: string
  caption?: string
  contextText?: string
  className?: string
  width?: number
  height?: number
}

export function TradingVisualRenderer({
  visualKey,
  title,
  caption,
  contextText,
  className,
  width,
  height,
}: TradingVisualRendererProps) {
  // 1. Explicit key
  let finalKey: TradingVisualKey | "generic" = (visualKey as TradingVisualKey) || "generic"

  // 2. If not valid, try deduce from context
  if (!tradingVisuals[finalKey]) {
    finalKey = deduceVisualKey(contextText || title || "", undefined)
  }

  // 3. If still invalid, force generic
  if (!tradingVisuals[finalKey]) {
    finalKey = "generic"
  }

  const Component = tradingVisuals[finalKey] || GenericFallbackChart

  return (
    <div className={cn("flex flex-col", className)}>
      {title && (
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-950/60 px-2.5 py-1 text-[10px] font-semibold text-cyan-400 border border-cyan-900/50">
            Graphique pédagogique
          </span>
        </div>
      )}
      {title && (
        <h4 className="text-sm font-semibold text-slate-200 mb-1">{title}</h4>
      )}
      <Suspense
        fallback={
          <div className="min-h-[280px] rounded-2xl border border-slate-800 bg-slate-950/80 animate-pulse" />
        }
      >
        <Component width={width} height={height} />
      </Suspense>
      {caption && (
        <p className="mt-3 text-xs text-slate-400 text-center">{caption}</p>
      )}
    </div>
  )
}
