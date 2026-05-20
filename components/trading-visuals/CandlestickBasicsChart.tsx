"use client"

import { motion } from "framer-motion"
import { Flame } from "lucide-react"

interface Candle {
  open: number
  high: number
  low: number
  close: number
}

const candles: Candle[] = [
  { open: 52, high: 56, low: 50, close: 55 },
  { open: 55, high: 57, low: 53, close: 53 },
  { open: 53, high: 60, low: 52, close: 58 },
  { open: 58, high: 61, low: 56, close: 56 },
  { open: 56, high: 64, low: 55, close: 62 },
  { open: 62, high: 65, low: 59, close: 60 },
  { open: 60, high: 68, low: 59, close: 66 },
  { open: 66, high: 69, low: 64, close: 63 },
  { open: 63, high: 71, low: 62, close: 69 },
  { open: 69, high: 71, low: 66, close: 67 },
]

const LABEL_CANDLE_INDEX = 4

export function CandlestickBasicsChart({ width, height }: { width?: number; height?: number }) {
  const n = candles.length
  const paddingLeft = 48
  const paddingRight = 48
  const paddingTop = 20
  const paddingBottom = 44
  const chartW = 400 - paddingLeft - paddingRight
  const chartH = 220 - paddingTop - paddingBottom

  const prices = candles.flatMap((c) => [c.open, c.high, c.low, c.close])
  const minPrice = Math.min(...prices) - 3
  const maxPrice = Math.max(...prices) + 3
  const range = maxPrice - minPrice

  function py(price: number) {
    return paddingTop + chartH - ((price - minPrice) / range) * chartH
  }

  const candleWidth = 10
  const step = chartW / n

  return (
    <motion.div
      className="rounded-2xl bg-slate-950/80 border border-slate-800/60 shadow-xl p-4 md:p-6 overflow-hidden"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={width || height ? { width, height } : undefined}
    >
      <div className="flex items-center gap-2 mb-1">
        <Flame className="w-4 h-4 text-amber-400" />
        <h3 className="text-sm font-semibold text-slate-200">Anatomie d&apos;une bougie japonaise</h3>
      </div>
      <p className="text-xs text-slate-400 mb-4">Une bougie montre l&apos;ouverture, la clôture, le plus haut et le plus bas.</p>

      <svg width="100%" viewBox="0 0 400 220" className="overflow-visible">
        {[0.2, 0.4, 0.6, 0.8].map((pct) => (
          <line
            key={pct}
            x1={paddingLeft}
            y1={220 * pct}
            x2={400 - paddingRight}
            y2={220 * pct}
            stroke="currentColor"
            className="text-slate-800/30"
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
          const fillColor = isBullish ? "rgba(16,185,129,0.9)" : "rgba(244,63,94,0.9)"
          const strokeColor = isBullish ? "#34d399" : "#fb7185"
          const wickColor = isBullish ? "rgba(52,211,153,0.8)" : "rgba(251,113,133,0.8)"
          const showLabels = i === LABEL_CANDLE_INDEX

          return (
            <motion.g
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
            >
              <line
                x1={x + candleWidth / 2}
                y1={py(c.high)}
                x2={x + candleWidth / 2}
                y2={py(c.low)}
                stroke={wickColor}
                strokeWidth={1.5}
              />
              <rect
                x={x}
                y={bodyTop}
                width={candleWidth}
                height={bodyHeight}
                fill={fillColor}
                stroke={strokeColor}
                strokeWidth={1}
                rx={1}
              />

              {showLabels && (
                <g>
                  <text x={x + candleWidth + 6} y={py(c.open) + 3} className="text-[9px] fill-emerald-400 font-medium">
                    Open
                  </text>
                  <text x={x + candleWidth + 6} y={py(c.close) + 3} className="text-[9px] fill-emerald-400 font-medium">
                    Close
                  </text>
                  <text x={x + candleWidth + 6} y={py(c.high) - 2} className="text-[9px] fill-slate-300 font-medium">
                    High
                  </text>
                  <text x={x + candleWidth + 6} y={py(c.low) + 8} className="text-[9px] fill-slate-300 font-medium">
                    Low
                  </text>
                  <text x={x - 4} y={(bodyTop + bodyBottom) / 2 + 3} textAnchor="end" className="text-[9px] fill-amber-400 font-semibold">
                    Corps
                  </text>
                  <text x={x - 4} y={(py(c.high) + bodyTop) / 2 + 3} textAnchor="end" className="text-[9px] fill-slate-400 font-medium">
                    Mèche haute
                  </text>
                  <text x={x - 4} y={(bodyBottom + py(c.low)) / 2 + 3} textAnchor="end" className="text-[9px] fill-slate-400 font-medium">
                    Mèche basse
                  </text>
                </g>
              )}
            </motion.g>
          )
        })}
      </svg>

      <div className="mt-3 flex items-center gap-4 text-xs text-slate-400">
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-sm bg-emerald-500/90 border border-emerald-400" />
          <span>Haussière</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-sm bg-rose-500/90 border border-rose-400" />
          <span>Baissière</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-0.5 bg-slate-400/80" />
          <span>Mèche</span>
        </div>
      </div>
    </motion.div>
  )
}
