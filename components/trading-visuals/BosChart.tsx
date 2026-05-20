"use client"

import { motion } from "framer-motion"
import { Zap } from "lucide-react"

interface Candle {
  open: number
  high: number
  low: number
  close: number
}

const candles: Candle[] = [
  { open: 78, high: 80, low: 74, close: 75 },
  { open: 75, high: 77, low: 72, close: 73 },
  { open: 73, high: 74, low: 68, close: 70 },
  { open: 70, high: 72, low: 67, close: 68 },
  { open: 68, high: 69, low: 63, close: 65 },
  { open: 65, high: 66, low: 61, close: 62 },
  { open: 62, high: 64, low: 60, close: 61 },
  { open: 61, high: 70, low: 60, close: 68 },
]

const OLD_HIGH = 72

const POINT_A = { x: 2, label: "Point A" }
const POINT_B = { x: 7, label: "Point B" }
const POINT_C = { x: 5, label: "Point C" }

export function BosChart({ width, height }: { width?: number; height?: number }) {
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
      style={width || height ? { width, height } : undefined}
    >
      <div className="flex items-center gap-2 mb-3">
        <Zap className="w-4 h-4 text-amber-400" />
        <h3 className="text-sm font-semibold text-slate-200">Break of Structure (BOS)</h3>
      </div>
      <p className="text-xs text-slate-400 mb-4">Le prix casse un plus haut précédent = continuation haussière</p>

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

        {/* Old high line */}
        <line
          x1={paddingLeft}
          y1={py(OLD_HIGH)}
          x2={400 - paddingRight}
          y2={py(OLD_HIGH)}
          stroke="#94a3b8"
          strokeWidth={1.5}
          strokeDasharray="6 4"
          opacity={0.7}
        />
        <motion.text
          x={paddingLeft + 4}
          y={py(OLD_HIGH) - 4}
          className="text-[10px] fill-slate-400 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          Ancien sommet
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
          const isBos = i === n - 1

          return (
            <motion.g
              key={i}
              initial={{ opacity: 0, y: isBos ? 12 : 6 }}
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
                stroke={isBos ? "#fbbf24" : strokeColor}
                strokeWidth={isBos ? 2 : 1}
                rx={1}
              />
            </motion.g>
          )
        })}

        {/* BOS arrow */}
        <motion.g
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
        >
          <line
            x1={paddingLeft + step * 7 + candleWidth / 2 + 8}
            y1={py(candles[7].close)}
            x2={paddingLeft + step * 7 + candleWidth / 2 + 28}
            y2={py(candles[7].close) - 20}
            stroke="#fbbf24"
            strokeWidth={2}
            markerEnd="url(#bos-arrow)"
          />
          <text
            x={paddingLeft + step * 7 + candleWidth / 2 + 32}
            y={py(candles[7].close) - 16}
            className="text-[10px] fill-amber-400 font-bold"
          >
            BOS
          </text>
        </motion.g>

        {/* Point labels */}
        {[POINT_A, POINT_B, POINT_C].map((pt, idx) => {
          const x = paddingLeft + pt.x * step + (step - candleWidth) / 2 + candleWidth / 2
          const candle = candles[pt.x]
          const y = py(Math.max(candle.open, candle.close)) - 18
          return (
            <motion.g
              key={pt.label}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + idx * 0.15, duration: 0.35 }}
            >
              <rect
                x={x - 26}
                y={y - 6}
                width={52}
                height={16}
                rx={4}
                fill="rgba(15,23,42,0.9)"
                stroke={pt.x === POINT_B.x ? "#fbbf24" : "#475569"}
                strokeWidth={1}
              />
              <text
                x={x}
                y={y + 5}
                textAnchor="middle"
                className={`text-[9px] font-bold ${pt.x === POINT_B.x ? "fill-amber-400" : "fill-slate-300"}`}
              >
                {pt.label}
              </text>
            </motion.g>
          )
        })}

        {/* New trend label */}
        <motion.text
          x={paddingLeft + chartW / 2}
          y={py(74)}
          textAnchor="middle"
          className="text-[10px] fill-emerald-400 font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.4 }}
        >
          Nouvelle tendance haussière
        </motion.text>

        <defs>
          <marker id="bos-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#fbbf24" />
          </marker>
        </defs>
      </svg>
    </motion.div>
  )
}
