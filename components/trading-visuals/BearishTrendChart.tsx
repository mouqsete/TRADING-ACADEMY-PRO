"use client"

import { motion } from "framer-motion"
import { TrendingDown } from "lucide-react"

interface Candle {
  open: number
  high: number
  low: number
  close: number
}

const candles: Candle[] = [
  { open: 80, high: 82, low: 74, close: 76 },
  { open: 76, high: 79, low: 75, close: 78 },
  { open: 78, high: 79, low: 69, close: 72 },
  { open: 72, high: 74, low: 69, close: 73 },
  { open: 73, high: 74, low: 64, close: 67 },
  { open: 67, high: 69, low: 65, close: 68 },
  { open: 68, high: 69, low: 57, close: 60 },
  { open: 60, high: 62, low: 54, close: 56 },
]

export function BearishTrendChart({ width, height }: { width?: number; height?: number }) {
  const n = candles.length
  const paddingLeft = 44
  const paddingRight = 44
  const paddingTop = 20
  const paddingBottom = 28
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

  const lhIndices = [1, 3, 5]
  const llIndices = [2, 4, 6]

  return (
    <motion.div
      className="rounded-2xl bg-slate-950/80 border border-slate-800/60 shadow-xl p-4 md:p-6 overflow-hidden"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={width || height ? { width, height } : undefined}
    >
      <div className="flex items-center gap-2 mb-3">
        <TrendingDown className="w-4 h-4 text-rose-400" />
        <h3 className="text-sm font-semibold text-slate-200">Tendance baissière</h3>
      </div>
      <p className="text-xs text-slate-400 mb-4">Plus hauts de plus en plus bas, plus bas de plus en plus bas</p>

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

        {/* Trend arrow */}
        <motion.g
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <path
            d="M 60 50 Q 200 100, 340 180"
            fill="none"
            stroke="#fb7185"
            strokeWidth={2}
            strokeDasharray="6 4"
            opacity={0.5}
          />
          <polygon points="340,180 332,168 336,168 336,160 344,160 344,168 348,168" fill="#fb7185" />
        </motion.g>

        <motion.text
          x={280}
          y={175}
          className="text-[10px] fill-rose-400 font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.4 }}
        >
          Tendance baissière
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
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.35 }}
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

        {lhIndices.map((i) => {
          const x = paddingLeft + i * step + step / 2
          return (
            <motion.text
              key={`lh-${i}`}
              x={x}
              y={py(candles[i].high) - 6}
              textAnchor="middle"
              className="text-[9px] fill-rose-400 font-bold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 + i * 0.1, duration: 0.3 }}
            >
              LH
            </motion.text>
          )
        })}

        {llIndices.map((i) => {
          const x = paddingLeft + i * step + step / 2
          return (
            <motion.text
              key={`ll-${i}`}
              x={x}
              y={py(candles[i].low) + 12}
              textAnchor="middle"
              className="text-[9px] fill-orange-400 font-bold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 + i * 0.1, duration: 0.3 }}
            >
              LL
            </motion.text>
          )
        })}
      </svg>
    </motion.div>
  )
}
