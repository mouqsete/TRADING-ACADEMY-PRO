"use client"

import { motion } from "framer-motion"
import { Target } from "lucide-react"

interface Candle {
  open: number
  high: number
  low: number
  close: number
}

const candles: Candle[] = [
  { open: 52, high: 55, low: 51, close: 54 },
  { open: 54, high: 56, low: 52, close: 53 },
  { open: 53, high: 57, low: 52, close: 56 },
  { open: 56, high: 60, low: 54, close: 58 },
  { open: 58, high: 63, low: 57, close: 61 },
  { open: 61, high: 67, low: 60, close: 65 },
]

const ENTRY = 58
const STOP_LOSS = 55
const TAKE_PROFIT = 70

export function RiskRewardChart() {
  const n = candles.length
  const paddingLeft = 44
  const paddingRight = 44
  const paddingTop = 20
  const paddingBottom = 28
  const chartW = 400 - paddingLeft - paddingRight
  const chartH = 220 - paddingTop - paddingBottom

  const prices = candles.flatMap((c) => [c.open, c.high, c.low, c.close])
  const minPrice = Math.min(...prices, STOP_LOSS) - 3
  const maxPrice = Math.max(...prices, TAKE_PROFIT) + 3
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
        <Target className="w-4 h-4 text-emerald-400" />
        <h3 className="text-sm font-semibold text-slate-200">Ratio Risque / Gain</h3>
      </div>
      <p className="text-xs text-slate-400 mb-4">Exemple de plan de trade avec stop loss et take profit</p>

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

        {/* Stop Loss line */}
        <line
          x1={paddingLeft}
          y1={py(STOP_LOSS)}
          x2={400 - paddingRight}
          y2={py(STOP_LOSS)}
          stroke="#fb7185"
          strokeWidth={1.5}
          strokeDasharray="6 4"
          opacity={0.9}
        />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.4 }}>
          <circle cx={paddingLeft - 10} cy={py(STOP_LOSS)} r={3} fill="#fb7185" />
          <text x={paddingLeft + 4} y={py(STOP_LOSS) + 12} className="text-[10px] fill-rose-400 font-semibold">
            Stop Loss
          </text>
        </motion.g>

        {/* Entry line */}
        <line
          x1={paddingLeft}
          y1={py(ENTRY)}
          x2={400 - paddingRight}
          y2={py(ENTRY)}
          stroke="#34d399"
          strokeWidth={1.5}
          opacity={0.9}
        />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.4 }}>
          <circle cx={paddingLeft + step * 3.5} cy={py(ENTRY)} r={4} fill="#34d399" />
          <text x={paddingLeft + 4} y={py(ENTRY) - 4} className="text-[10px] fill-emerald-400 font-semibold">
            Entrée
          </text>
        </motion.g>

        {/* Take Profit line */}
        <line
          x1={paddingLeft}
          y1={py(TAKE_PROFIT)}
          x2={400 - paddingRight}
          y2={py(TAKE_PROFIT)}
          stroke="#34d399"
          strokeWidth={1.5}
          strokeDasharray="6 4"
          opacity={0.9}
        />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.4 }}>
          <circle cx={paddingLeft - 10} cy={py(TAKE_PROFIT)} r={3} fill="#34d399" />
          <text x={paddingLeft + 4} y={py(TAKE_PROFIT) - 4} className="text-[10px] fill-emerald-400 font-semibold">
            Take Profit
          </text>
        </motion.g>

        {/* Risk/Gain brackets */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.5 }}>
          {/* Risk bracket */}
          <line x1={400 - paddingRight + 6} y1={py(ENTRY)} x2={400 - paddingRight + 10} y2={py(ENTRY)} stroke="#fb7185" strokeWidth={1} />
          <line x1={400 - paddingRight + 6} y1={py(STOP_LOSS)} x2={400 - paddingRight + 10} y2={py(STOP_LOSS)} stroke="#fb7185" strokeWidth={1} />
          <line x1={400 - paddingRight + 10} y1={py(ENTRY)} x2={400 - paddingRight + 10} y2={py(STOP_LOSS)} stroke="#fb7185" strokeWidth={1} />
          <text x={400 - paddingRight + 14} y={(py(ENTRY) + py(STOP_LOSS)) / 2 + 3} className="text-[10px] fill-rose-400 font-semibold">
            Risque 1
          </text>

          {/* Gain bracket */}
          <line x1={400 - paddingRight + 6} y1={py(ENTRY)} x2={400 - paddingRight + 10} y2={py(ENTRY)} stroke="#34d399" strokeWidth={1} />
          <line x1={400 - paddingRight + 6} y1={py(TAKE_PROFIT)} x2={400 - paddingRight + 10} y2={py(TAKE_PROFIT)} stroke="#34d399" strokeWidth={1} />
          <line x1={400 - paddingRight + 10} y1={py(ENTRY)} x2={400 - paddingRight + 10} y2={py(TAKE_PROFIT)} stroke="#34d399" strokeWidth={1} />
          <text x={400 - paddingRight + 14} y={(py(ENTRY) + py(TAKE_PROFIT)) / 2 + 3} className="text-[10px] fill-emerald-400 font-semibold">
            Gain 2
          </text>
        </motion.g>

        {/* Ratio label */}
        <motion.text
          x={paddingLeft + chartW / 2}
          y={py(TAKE_PROFIT) - 10}
          textAnchor="middle"
          className="text-xs fill-amber-400 font-bold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.4 }}
        >
          Ratio 1:2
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
