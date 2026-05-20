"use client"

import { motion } from "framer-motion"
import { ArrowLeftRight } from "lucide-react"

interface Candle {
  open: number
  high: number
  low: number
  close: number
}

const candles: Candle[] = [
  { open: 56, high: 62, low: 55, close: 60 },
  { open: 60, high: 68, low: 58, close: 66 },
  { open: 66, high: 70, low: 64, close: 65 },
  { open: 65, high: 66, low: 54, close: 56 },
  { open: 56, high: 58, low: 49, close: 53 },
  { open: 53, high: 62, low: 51, close: 60 },
  { open: 60, high: 70, low: 59, close: 68 },
  { open: 68, high: 71, low: 59, close: 62 },
]

const SUPPORT = 50
const RESISTANCE = 70

export function RangeMarketChart({ width, height }: { width?: number; height?: number }) {
  const n = candles.length
  const paddingLeft = 44
  const paddingRight = 44
  const paddingTop = 20
  const paddingBottom = 28
  const chartW = 400 - paddingLeft - paddingRight
  const chartH = 220 - paddingTop - paddingBottom

  const prices = candles.flatMap((c) => [c.open, c.high, c.low, c.close])
  const minPrice = Math.min(...prices, SUPPORT) - 4
  const maxPrice = Math.max(...prices, RESISTANCE) + 4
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
      <div className="flex items-center gap-2 mb-3">
        <ArrowLeftRight className="w-4 h-4 text-amber-400" />
        <h3 className="text-sm font-semibold text-slate-200">Range / Consolidation</h3>
      </div>
      <p className="text-xs text-slate-400 mb-4">Le prix oscille entre un support et une résistance horizontaux</p>

      <svg width="100%" viewBox="0 0 400 220" className="overflow-visible">
        {/* Grid */}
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

        {/* Support zone */}
        <rect
          x={paddingLeft}
          y={py(SUPPORT + 3)}
          width={chartW}
          height={py(SUPPORT - 3) - py(SUPPORT + 3)}
          fill="hsl(142 76% 36% / 0.15)"
          rx={4}
        />
        <line
          x1={paddingLeft}
          y1={py(SUPPORT)}
          x2={400 - paddingRight}
          y2={py(SUPPORT)}
          stroke="#34d399"
          strokeWidth={1.5}
          strokeDasharray="6 4"
          opacity={0.8}
        />
        <text x={400 - paddingRight + 4} y={py(SUPPORT) + 3} className="text-[10px] fill-emerald-400 font-medium">
          Support
        </text>

        {/* Resistance zone */}
        <rect
          x={paddingLeft}
          y={py(RESISTANCE + 3)}
          width={chartW}
          height={py(RESISTANCE - 3) - py(RESISTANCE + 3)}
          fill="hsl(346 87% 56% / 0.15)"
          rx={4}
        />
        <line
          x1={paddingLeft}
          y1={py(RESISTANCE)}
          x2={400 - paddingRight}
          y2={py(RESISTANCE)}
          stroke="#fb7185"
          strokeWidth={1.5}
          strokeDasharray="6 4"
          opacity={0.8}
        />
        <text x={400 - paddingRight + 4} y={py(RESISTANCE) + 3} className="text-[10px] fill-rose-400 font-medium">
          Résistance
        </text>

        {/* Range label */}
        <motion.text
          x={paddingLeft + chartW / 2}
          y={py((SUPPORT + RESISTANCE) / 2) + 3}
          textAnchor="middle"
          className="text-xs fill-amber-400 font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
        >
          Range
        </motion.text>

        {candles.map((c, i) => {
          const x = paddingLeft + i * step + (step - candleWidth) / 2
          const isBullish = c.close >= c.open
          const bodyTop = py(Math.max(c.open, c.close))
          const bodyBottom = py(Math.min(c.open, c.close))
          const bodyHeight = Math.max(1, bodyBottom - bodyTop)
          const fillColor = isBullish ? "rgba(16,185,129,0.9)" : "rgba(244,63,94,0.9)"
          const strokeColor = isBullish ? "#34d399" : "#fb7185"
          const wickColor = isBullish ? "rgba(52,211,153,0.8)" : "rgba(251,113,133,0.8)"

          return (
            <motion.g
              key={i}
              initial={{ opacity: 0, y: 6 }}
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
            </motion.g>
          )
        })}
      </svg>
    </motion.div>
  )
}
