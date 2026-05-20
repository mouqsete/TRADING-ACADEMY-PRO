"use client"

import { motion } from "framer-motion"
import { ArrowUpCircle, ArrowDownCircle, TrendingUp } from "lucide-react"

export function BuySellChart({ width, height }: { width?: number; height?: number }) {
  return (
    <motion.div
      className="rounded-2xl bg-slate-950/80 border border-slate-800/60 shadow-xl p-4 md:p-6 overflow-hidden"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={width || height ? { width, height } : undefined}
    >
      <div className="flex items-center gap-2 mb-1">
        <TrendingUp className="w-4 h-4 text-emerald-400" />
        <h3 className="text-sm font-semibold text-slate-200">Acheter et Vendre sur le marché</h3>
      </div>
      <p className="text-xs text-slate-400 mb-4">Quand le prix monte, on achète bas pour revendre haut. Quand il baisse, on vend haut pour racheter bas.</p>

      <svg width="100%" viewBox="0 0 420 240" className="overflow-visible">
        {/* Background grid */}
        {[0.25, 0.5, 0.75].map((pct) => (
          <line
            key={pct}
            x1={20}
            y1={240 * pct}
            x2={400}
            y2={240 * pct}
            stroke="currentColor"
            className="text-slate-800/30"
            strokeWidth={1}
            strokeDasharray="4 4"
          />
        ))}

        {/* Price curve */}
        <motion.path
          d="M 40 180 Q 90 160 130 100 T 220 60 T 320 120 T 380 50"
          fill="none"
          stroke="#34d399"
          strokeWidth={2.5}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />

        {/* Buy zone 1 */}
        <motion.g
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <circle cx={130} cy={100} r={5} fill="#10b981" stroke="#34d399" strokeWidth={2} />
          <text x={130} y={90} textAnchor="middle" className="text-[10px] fill-emerald-400 font-semibold">
            ACHETER (BAS)
          </text>
          <ArrowUpCircle className="w-0 h-0" />
          <path d="M 130 95 L 130 88" stroke="#10b981" strokeWidth={1.5} markerEnd="url(#buy-arrow)" />
        </motion.g>

        {/* Sell zone 1 */}
        <motion.g
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <circle cx={220} cy={60} r={5} fill="#f43f5e" stroke="#fb7185" strokeWidth={2} />
          <text x={220} y={48} textAnchor="middle" className="text-[10px] fill-rose-400 font-semibold">
            VENDRE (HAUT)
          </text>
          <path d="M 220 55 L 220 48" stroke="#f43f5e" strokeWidth={1.5} markerEnd="url(#sell-arrow)" />
        </motion.g>

        {/* Buy zone 2 */}
        <motion.g
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          <circle cx={320} cy={120} r={5} fill="#10b981" stroke="#34d399" strokeWidth={2} />
          <text x={320} y={110} textAnchor="middle" className="text-[10px] fill-emerald-400 font-semibold">
            ACHETER
          </text>
          <path d="M 320 115 L 320 108" stroke="#10b981" strokeWidth={1.5} markerEnd="url(#buy-arrow)" />
        </motion.g>

        {/* Sell zone 2 */}
        <motion.g
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
        >
          <circle cx={380} cy={50} r={5} fill="#f43f5e" stroke="#fb7185" strokeWidth={2} />
          <text x={380} y={38} textAnchor="middle" className="text-[10px] fill-rose-400 font-semibold">
            VENDRE
          </text>
          <path d="M 380 45 L 380 38" stroke="#f43f5e" strokeWidth={1.5} markerEnd="url(#sell-arrow)" />
        </motion.g>

        <defs>
          <marker id="buy-arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <polygon points="0 6, 6 3, 0 0" fill="#10b981" />
          </marker>
          <marker id="sell-arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#f43f5e" />
          </marker>
        </defs>
      </svg>

      <div className="mt-3 flex items-center gap-4 text-xs text-slate-400">
        <div className="flex items-center gap-1.5">
          <ArrowUpCircle className="w-3.5 h-3.5 text-emerald-400" />
          <span>Achat = anticipation haussière</span>
        </div>
        <div className="flex items-center gap-1.5">
          <ArrowDownCircle className="w-3.5 h-3.5 text-rose-400" />
          <span>Vente = anticipation baissière</span>
        </div>
      </div>
    </motion.div>
  )
}
