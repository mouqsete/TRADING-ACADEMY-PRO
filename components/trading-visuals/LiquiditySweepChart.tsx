"use client"

import { motion } from "framer-motion"
import { Droplets } from "lucide-react"

interface Candle {
  open: number
  high: number
  low: number
  close: number
}

const candles: Candle[] = [
  { open: 56, high: 60, low: 55, close: 58 },
  { open: 58, high: 61, low: 57, close: 60 },
  { open: 60, high: 64, low: 59, close: 62 },
  { open: 62, high: 66, low: 61, close: 64 },
  { open: 64, high: 68, low: 63, close: 65 },
  { open: 65, high: 70, low: 64, close: 66 },
  { open: 66, high: 78, low: 61, close: 62 },
  { open: 62, high: 64, low: 55, close: 57 },
]

const PREVIOUS_HIGH = 70

export function LiquiditySweepChart() {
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

  return (
    <motion.div
      className="rounded-2xl bg-slate-950/80 border border-slate-800/60 shadow-xl p-4 md:p-6 overflow-hidden"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-2 mb-3">
        <Droplets className="w-4 h-4 text-cyan-400" />
        <h3 className="text-sm font-semibold text-slate-200">Liquidity Sweep</h3>
      </div>
      <p className="text-xs text-slate-400 mb-4">Chasse aux stops au-dessus d&apos;un plus haut puis retournement</p>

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

        {/* Previous high line */}
        <line
          x1={paddingLeft}
          y1={py(PREVIOUS_HIGH)}
          x2={400 - paddingRight}
          y2={py(PREVIOUS_HIGH)}
          stroke="#94a3b8"
          strokeWidth={1.5}
          strokeDasharray="6 4"
          opacity={0.6}
        />
        <motion.text
          x={paddingLeft + 4}
          y={py(PREVIOUS_HIGH) - 4}
          className="text-[10px] fill-slate-400 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          Liquidité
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
          const isSweep = i === 6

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
                stroke={isSweep ? "#fbbf24" : strokeColor}
                strokeWidth={isSweep ? 2 : 1}
                rx={1}
              />
            </motion.g>
          )
        })}

        {/* Sweep label */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.4 }}
        >
          <text
            x={paddingLeft + step * 6.5}
            y={py(candles[6].high) - 6}
            textAnchor="middle"
            className="text-[9px] fill-amber-400 font-bold"
          >
            Sweep
          </text>
        </motion.g>

        {/* Reversal arrow */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.4 }}
        >
          <path
            d={`M ${paddingLeft + step * 6.5} ${py(64)} Q ${paddingLeft + step * 7} ${py(58)}, ${paddingLeft + step * 7.5} ${py(54)}`}
            fill="none"
            stroke="#fb7185"
            strokeWidth={2}
            markerEnd="url(#sweep-arrow)"
          />
          <text
            x={paddingLeft + step * 7}
            y={py(50)}
            textAnchor="middle"
            className="text-[10px] fill-rose-400 font-bold"
          >
            Reversal
          </text>
        </motion.g>

        <defs>
          <marker id="sweep-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#fb7185" />
          </marker>
        </defs>
      </svg>
    </motion.div>
  )
}
