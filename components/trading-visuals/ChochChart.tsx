"use client"

import { motion } from "framer-motion"
import { AlertTriangle } from "lucide-react"

interface Candle {
  open: number
  high: number
  low: number
  close: number
}

const candles: Candle[] = [
  { open: 50, high: 55, low: 49, close: 54 },
  { open: 54, high: 58, low: 53, close: 56 },
  { open: 56, high: 61, low: 55, close: 60 },
  { open: 60, high: 63, low: 59, close: 62 },
  { open: 62, high: 67, low: 61, close: 65 },
  { open: 65, high: 68, low: 64, close: 66 },
  { open: 66, high: 70, low: 65, close: 68 },
  { open: 68, high: 69, low: 58, close: 60 },
]

const OLD_LOW = 61

const POINT_A = { x: 7, label: "Point A" }
const POINT_B = { x: 3, label: "Point B" }
const POINT_C = { x: 1, label: "Point C" }

export function ChochChart({ width, height }: { width?: number; height?: number }) {
  const n = candles.length
  const paddingLeft = 44
  const paddingRight = 44
  const paddingTop = 20
  const paddingBottom = 28
  const chartW = 400 - paddingLeft - paddingRight
  const chartH = 220 - paddingTop - paddingBottom

  const prices = candles.flatMap((c) => [c.open, c.high, c.low, c.close])
  const minPrice = Math.min(...prices, OLD_LOW) - 3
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
      <div className="flex items-center gap-2 mb-3">
        <AlertTriangle className="w-4 h-4 text-rose-400" />
        <h3 className="text-sm font-semibold text-slate-200">Change of Character (CHoCH)</h3>
      </div>
      <p className="text-xs text-slate-400 mb-4">Le prix casse un plus bas précédent = retournement baissier</p>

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

        {/* Old low line */}
        <line
          x1={paddingLeft}
          y1={py(OLD_LOW)}
          x2={400 - paddingRight}
          y2={py(OLD_LOW)}
          stroke="#94a3b8"
          strokeWidth={1.5}
          strokeDasharray="6 4"
          opacity={0.7}
        />
        <motion.text
          x={paddingLeft + 4}
          y={py(OLD_LOW) + 12}
          className="text-[10px] fill-slate-400 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          Dernier creux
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
          const isChoch = i === n - 1

          return (
            <motion.g
              key={i}
              initial={{ opacity: 0, y: isChoch ? -12 : 6 }}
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
                stroke={isChoch ? "#fbbf24" : strokeColor}
                strokeWidth={isChoch ? 2 : 1}
                rx={1}
              />
            </motion.g>
          )
        })}

        {/* CHoCH arrow */}
        <motion.g
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
        >
          <line
            x1={paddingLeft + step * 7 + candleWidth / 2 + 8}
            y1={py(candles[7].close)}
            x2={paddingLeft + step * 7 + candleWidth / 2 + 28}
            y2={py(candles[7].close) + 20}
            stroke="#fbbf24"
            strokeWidth={2}
            markerEnd="url(#choch-arrow)"
          />
          <text
            x={paddingLeft + step * 7 + candleWidth / 2 + 32}
            y={py(candles[7].close) + 26}
            className="text-[10px] fill-amber-400 font-bold"
          >
            CHoCH
          </text>
        </motion.g>

        {/* Point labels */}
        {[POINT_A, POINT_B, POINT_C].map((pt, idx) => {
          const x = paddingLeft + pt.x * step + (step - candleWidth) / 2 + candleWidth / 2
          const candle = candles[pt.x]
          const y = py(Math.min(candle.open, candle.close)) + 18
          return (
            <motion.g
              key={pt.label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + idx * 0.15, duration: 0.35 }}
            >
              <rect
                x={x - 26}
                y={y - 10}
                width={52}
                height={16}
                rx={4}
                fill="rgba(15,23,42,0.9)"
                stroke={pt.x === POINT_A.x ? "#fbbf24" : "#475569"}
                strokeWidth={1}
              />
              <text
                x={x}
                y={y + 2}
                textAnchor="middle"
                className={`text-[9px] font-bold ${pt.x === POINT_A.x ? "fill-amber-400" : "fill-slate-300"}`}
              >
                {pt.label}
              </text>
            </motion.g>
          )
        })}

        <motion.text
          x={paddingLeft + chartW / 2}
          y={py(55)}
          textAnchor="middle"
          className="text-[10px] fill-rose-400 font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.4 }}
        >
          Changement de caractère
        </motion.text>

        <defs>
          <marker id="choch-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#fbbf24" />
          </marker>
        </defs>
      </svg>
    </motion.div>
  )
}
