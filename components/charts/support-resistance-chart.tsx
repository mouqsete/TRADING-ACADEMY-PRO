"use client"

import { motion } from "framer-motion"

interface ZoneData {
  price: number
  type: "support" | "resistance"
  label: string
}

interface SupportResistanceChartProps {
  zones?: ZoneData[]
  width?: number
  height?: number
}

const defaultZones: ZoneData[] = [
  { price: 50, type: "support", label: "Support" },
  { price: 70, type: "resistance", label: "Résistance" },
]

export function SupportResistanceChart({
  zones = defaultZones,
  width = 320,
  height = 160,
}: SupportResistanceChartProps) {
  const padding = 28
  const w = width - padding * 2
  const h = height - padding * 2

  const prices = zones.map((z) => z.price)
  const max = Math.max(...prices, ...prices.map((p) => p + 10))
  const min = Math.min(...prices, ...prices.map((p) => p - 10))
  const range = max - min || 1

  function y(price: number) {
    return padding + h - ((price - min) / range) * h
  }

  const pricePath =
    `M 0 ${y(min + range * 0.2)} ` +
    `Q ${w * 0.25} ${y(min + range * 0.5)}, ${w * 0.5} ${y(min + range * 0.35)} ` +
    `T ${w} ${y(min + range * 0.6)}`

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <motion.path
        d={pricePath}
        fill="none"
        stroke="#94a3b8"
        strokeWidth={1.5}
        strokeDasharray="4 4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />

      {zones.map((zone, i) => {
        const color = zone.type === "support" ? "#10b981" : "#f43f5e"
        const yPos = y(zone.price)

        return (
          <motion.g
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.2, duration: 0.4 }}
          >
            <line
              x1={padding}
              y1={yPos}
              x2={width - padding}
              y2={yPos}
              stroke={color}
              strokeWidth={1.5}
              strokeDasharray="6 4"
              opacity={0.8}
            />
            <rect
              x={width - padding + 4}
              y={yPos - 8}
              width={80}
              height={16}
              rx={4}
              fill={color}
              opacity={0.15}
            />
            <text
              x={width - padding + 8}
              y={yPos + 4}
              className={`text-[10px] font-medium ${zone.type === "support" ? "fill-emerald-400" : "fill-rose-400"}`}
            >
              {zone.label}
            </text>
            <text
              x={padding - 4}
              y={yPos + 4}
              textAnchor="end"
              className="fill-muted-foreground text-[10px]"
            >
              {zone.price}
            </text>
          </motion.g>
        )
      })}
    </svg>
  )
}
