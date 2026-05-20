"use client"

import { motion } from "framer-motion"
import { Brain, AlertTriangle, ShieldCheck, HeartCrack } from "lucide-react"

export function EmotionalDisciplineIllustration({ width, height }: { width?: number; height?: number }) {
  return (
    <motion.div
      className="rounded-2xl bg-slate-950/80 border border-slate-800/60 shadow-xl p-4 md:p-6 overflow-hidden"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={width || height ? { width, height } : undefined}
    >
      <div className="flex items-center gap-2 mb-1">
        <Brain className="w-4 h-4 text-violet-400" />
        <h3 className="text-sm font-semibold text-slate-200">Discipline émotionnelle</h3>
      </div>
      <p className="text-xs text-slate-400 mb-4">Le contrôle des émotions sépare un trader durable d&apos;un trader éliminé.</p>

      <svg width="100%" viewBox="0 0 420 260" className="overflow-visible">
        {/* Left side: Emotional trading (red zone) */}
        <motion.g
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <rect x={30} y={30} width={160} height={200} rx={12} fill="rgba(244,63,94,0.08)" stroke="rgba(244,63,94,0.3)" strokeWidth={1.5} />
          <text x={110} y={55} textAnchor="middle" className="text-xs fill-rose-400 font-bold">TRADING ÉMOTIONNEL</text>

          {/* Fear */}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            <circle cx={70} cy={90} r={16} fill="rgba(244,63,94,0.15)" stroke="#fb7185" strokeWidth={1} />
            <foreignObject x={54} y={74} width={32} height={32}>
              <div className="flex items-center justify-center w-full h-full"><HeartCrack className="w-4 h-4 text-rose-400" /></div>
            </foreignObject>
            <text x={70} y={120} textAnchor="middle" className="text-[9px] fill-rose-300 font-medium">Peur</text>
          </motion.g>

          {/* Greed */}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>
            <circle cx={150} cy={90} r={16} fill="rgba(244,63,94,0.15)" stroke="#fb7185" strokeWidth={1} />
            <foreignObject x={134} y={74} width={32} height={32}>
              <div className="flex items-center justify-center w-full h-full"><AlertTriangle className="w-4 h-4 text-rose-400" /></div>
            </foreignObject>
            <text x={150} y={120} textAnchor="middle" className="text-[9px] fill-rose-300 font-medium">Cupidité</text>
          </motion.g>

          {/* Result */}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
            <text x={110} y={160} textAnchor="middle" className="text-[10px] fill-rose-400 font-semibold">Résultat</text>
            <line x1={80} y1={170} x2={140} y2={170} stroke="#fb7185" strokeWidth={2} />
            <text x={110} y={190} textAnchor="middle" className="text-[9px] fill-rose-300">Overtrading</text>
            <text x={110} y={205} textAnchor="middle" className="text-[9px] fill-rose-300">Revenge trading</text>
            <text x={110} y={220} textAnchor="middle" className="text-[9px] fill-rose-300">Drawdown élevé</text>
          </motion.g>
        </motion.g>

        {/* Arrow center */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
          <line x1={200} y1={130} x2={220} y2={130} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#disc-arrow)" />
          <text x={210} y={120} textAnchor="middle" className="text-[9px] fill-slate-400">vs</text>
        </motion.g>

        {/* Right side: Disciplined trading (green zone) */}
        <motion.g
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <rect x={230} y={30} width={160} height={200} rx={12} fill="rgba(16,185,129,0.08)" stroke="rgba(16,185,129,0.3)" strokeWidth={1.5} />
          <text x={310} y={55} textAnchor="middle" className="text-xs fill-emerald-400 font-bold">TRADING DISCIPLINÉ</text>

          {/* Plan */}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            <circle cx={270} cy={90} r={16} fill="rgba(16,185,129,0.15)" stroke="#34d399" strokeWidth={1} />
            <foreignObject x={254} y={74} width={32} height={32}>
              <div className="flex items-center justify-center w-full h-full"><ShieldCheck className="w-4 h-4 text-emerald-400" /></div>
            </foreignObject>
            <text x={270} y={120} textAnchor="middle" className="text-[9px] fill-emerald-300 font-medium">Plan</text>
          </motion.g>

          {/* Journal */}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>
            <circle cx={350} cy={90} r={16} fill="rgba(16,185,129,0.15)" stroke="#34d399" strokeWidth={1} />
            <foreignObject x={334} y={74} width={32} height={32}>
              <div className="flex items-center justify-center w-full h-full"><Brain className="w-4 h-4 text-emerald-400" /></div>
            </foreignObject>
            <text x={350} y={120} textAnchor="middle" className="text-[9px] fill-emerald-300 font-medium">Journal</text>
          </motion.g>

          {/* Result */}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
            <text x={310} y={160} textAnchor="middle" className="text-[10px] fill-emerald-400 font-semibold">Résultat</text>
            <line x1={280} y1={170} x2={340} y2={170} stroke="#34d399" strokeWidth={2} />
            <text x={310} y={190} textAnchor="middle" className="text-[9px] fill-emerald-300">Constance</text>
            <text x={310} y={205} textAnchor="middle" className="text-[9px] fill-emerald-300">Gestion du risque</text>
            <text x={310} y={220} textAnchor="middle" className="text-[9px] fill-emerald-300">Croissance du capital</text>
          </motion.g>
        </motion.g>

        <defs>
          <marker id="disc-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>
      </svg>
    </motion.div>
  )
}
