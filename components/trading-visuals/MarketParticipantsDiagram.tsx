"use client"

import { motion } from "framer-motion"
import { Users, Building2, UserCircle, TrendingUp, TrendingDown } from "lucide-react"

export function MarketParticipantsDiagram({ width, height }: { width?: number; height?: number }) {
  const participants = [
    {
      label: "Banques & Institutions",
      icon: Building2,
      x: 210,
      y: 50,
      color: "#fbbf24",
      desc: "Volumes énormes, influence majeure",
    },
    {
      label: "Fonds d'investissement",
      icon: TrendingUp,
      x: 80,
      y: 130,
      color: "#34d399",
      desc: "Positions à long terme",
    },
    {
      label: "Retail Traders",
      icon: UserCircle,
      x: 340,
      y: 130,
      color: "#60a5fa",
      desc: "Traders individuels comme toi",
    },
    {
      label: "Market Makers",
      icon: TrendingDown,
      x: 210,
      y: 210,
      color: "#a78bfa",
      desc: "Fournissent la liquidité",
    },
  ]

  return (
    <motion.div
      className="rounded-2xl bg-slate-950/80 border border-slate-800/60 shadow-xl p-4 md:p-6 overflow-hidden"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={width || height ? { width, height } : undefined}
    >
      <div className="flex items-center gap-2 mb-1">
        <Users className="w-4 h-4 text-amber-400" />
        <h3 className="text-sm font-semibold text-slate-200">Qui se trouve sur le marché ?</h3>
      </div>
      <p className="text-xs text-slate-400 mb-4">Différents acteurs influencent le prix selon leurs objectifs et leurs volumes.</p>

      <svg width="100%" viewBox="0 0 420 260" className="overflow-visible">
        {/* Center market circle */}
        <motion.circle
          cx={210}
          cy={130}
          r={35}
          fill="rgba(16,185,129,0.15)"
          stroke="#34d399"
          strokeWidth={1.5}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        />
        <motion.text
          x={210}
          y={134}
          textAnchor="middle"
          className="text-[10px] fill-emerald-400 font-bold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          MARCHÉ
        </motion.text>

        {participants.map((p, i) => {
          const Icon = p.icon
          return (
            <motion.g
              key={p.label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.4 }}
            >
              {/* Connection line to center */}
              <line
                x1={p.x}
                y1={p.y}
                x2={210}
                y2={130}
                stroke={p.color}
                strokeWidth={1}
                opacity={0.4}
                strokeDasharray="3 3"
              />
              {/* Participant circle */}
              <circle cx={p.x} cy={p.y} r={28} fill={`${p.color}20`} stroke={p.color} strokeWidth={1.5} />
              <foreignObject x={p.x - 10} y={p.y - 10} width={20} height={20}>
                <div className="flex items-center justify-center w-full h-full">
                  <Icon className="w-4 h-4" style={{ color: p.color }} />
                </div>
              </foreignObject>
              {/* Label */}
              <text
                x={p.x}
                y={p.y + 42}
                textAnchor="middle"
                className="text-[10px] fill-slate-200 font-semibold"
              >
                {p.label}
              </text>
              <text
                x={p.x}
                y={p.y + 55}
                textAnchor="middle"
                className="text-[9px] fill-slate-500"
              >
                {p.desc}
              </text>
            </motion.g>
          )
        })}
      </svg>
    </motion.div>
  )
}
