"use client"

import { motion } from "framer-motion"
import { BarChart3 } from "lucide-react"

interface Candle {
  open: number
  high: number
  low: number
  close: number
}

const candles: Candle[] = [
  { open: 45, high: 48, low: 43, close: 47 },
  { open: 47, high: 50, low: 46, close: 49 },
  { open: 49, high: 52, low: 47, close: 48 },
  { open: 48, high: 51, low: 46, close: 50 },
  { open: 50, high: 54, low: 49, close: 53 },
  { open: 53, high: 56, low: 51, close: 55 },
  { open: 55, high: 58, low: 54, close: 52 },
  { open: 52, high: 55, low: 50, close: 54 },
  { open: 54, high: 60, low: 53, close: 58 },
  { open: 58, high: 62, low: 57, close: 61 },
]

export function GenericFallbackChart({ width, height }: { width?: number; height?: number }) {
  const n = candles.length
  const paddingLeft = 44
  const paddingRight = 44
  const paddingTop = 24
  const paddingBottom = 32
  const chartW = 400 - paddingLeft - paddingRight
  const chartH = 220 - paddingTop - paddingBottom

  const prices = candles.flatMap((c) => [c.open, c.high, c.low, c.close])
  const minPrice = Math.min(...prices) - 2
  const maxPrice = Math.max(...prices) + 2
  const range = maxPrice - minPrice

  function py(price: number) {
    return paddingTop + chartH - ((price - minPrice) / range) * chartH
  }

  const candleWidth = 10
  const step = chartW / n

  return (
    <div
      className="overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-4 shadow-lg shadow-black/20"
      style={width || height ? { width, height } : undefined}
    >
      <div className="flex items-center gap-2 mb-1">
        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-cyan-500/10">
          <BarChart3 className="size-3.5 text-cyan-400" />
        </div>
        <h3 className="text-sm font-semibold text-foreground">Graphique pédagogique</h3>
      </div>
      <p className="text-xs text-muted-foreground mb-4">Analyse la structure du prix : tendance, zones et patterns.</p>

      <svg width="100%" viewBox="0 0 400 220" className="overflow-visible">
        {[0.2, 0.4, 0.6, 0.8].map((pct) => (
          <line
            key={pct}
            x1={paddingLeft}
            y1={220 * pct}
            x2={400 - paddingRight}
            y2={220 * pct}
            stroke="currentColor"
            className="text-white/[0.04]"
            strokeWidth={1}
            strokeDasharray="4 4"
          />
        ))}

        {candles.map((c, i) => {
          const x = paddingLeft + i * step + (step - candleWidth) / 2
          const isBullish = c.close >= c.open
          const bodyTop = py(Math.max(c.open, c.close))
          const bodyBottom = py(Math.min(c.open, c.close))
          const bodyHeight = Math.max(1, bodyBottom - bodyTop)

          return (
            <motion.g
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.35 }}
            >
              <line
                x1={x + candleWidth / 2}
                y1={py(c.high)}
                x2={x + candleWidth / 2}
                y2={py(c.low)}
                stroke={isBullish ? "rgba(16,185,129,0.7)" : "rgba(244,63,94,0.7)"}
                strokeWidth={1.5}
              />
              <rect
                x={x}
                y={bodyTop}
                width={candleWidth}
                height={bodyHeight}
                fill={isBullish ? "rgba(16,185,129,0.8)" : "rgba(244,63,94,0.8)"}
                stroke={isBullish ? "#34d399" : "#fb7185"}
                strokeWidth={1}
                rx={1}
              />
            </motion.g>
          )
        })}

        {/* Trend arrow */}
        <motion.g
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <line
            x1={paddingLeft + 20}
            y1={py(46)}
            x2={400 - paddingRight - 20}
            y2={py(56)}
            stroke="#34d399"
            strokeWidth={2}
            strokeDasharray="6 3"
            markerEnd="url(#generic-arrow)"
          />
          <text
            x={400 - paddingRight - 18}
            y={py(58)}
            textAnchor="end"
            className="text-[10px] fill-emerald-400 font-semibold"
          >
            Tendance haussière
          </text>
        </motion.g>

        <defs>
          <marker id="generic-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#34d399" />
          </marker>
        </defs>
      </svg>

      <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm bg-emerald-500/80" />
          <span>Haussière</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm bg-rose-500/80" />
          <span>Baissière</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-3 bg-muted-foreground/60" />
          <span>Mèche</span>
        </div>
      </div>
    </div>
  )
}