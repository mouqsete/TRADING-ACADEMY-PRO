"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
  LayoutDashboard,
  GraduationCap,
  Dumbbell,
  ClipboardList,
  MoreHorizontal,
  X,
  BrainCircuit,
  BookOpen,
  Search,
  BarChart3,
  User,
  LogOut,
  TrendingUp,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { createClient } from "@/lib/supabase/client"

const mainItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Académie", href: "/academy", icon: GraduationCap },
  { label: "Exercices", href: "/exercises", icon: Dumbbell },
  { label: "Plan", href: "/plan", icon: ClipboardList },
]

const moreItems = [
  { label: "Quiz", href: "/quiz", icon: BrainCircuit },
  { label: "Journal", href: "/journal", icon: BookOpen },
  { label: "Glossaire", href: "/glossary", icon: Search },
  { label: "Graphiques", href: "/graphiques", icon: BarChart3 },
  { label: "Profil", href: "/profile", icon: User },
]

export function BottomNav() {
  const pathname = usePathname()
  const [showMore, setShowMore] = useState(false)

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    window.location.href = "/login"
  }

  return (
    <>
      {showMore && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={() => setShowMore(false)}
        />
      )}

      {showMore && (
        <div className="fixed bottom-20 left-4 right-4 z-50 overflow-hidden rounded-2xl border border-white/[0.08] bg-[hsl(228,25%,6%)]/95 backdrop-blur-xl shadow-2xl shadow-black/50">
          <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded gradient-primary">
                <TrendingUp className="size-2.5 text-white" />
              </div>
              <span className="text-sm font-semibold text-foreground">Plus</span>
            </div>
            <button
              onClick={() => setShowMore(false)}
              className="rounded-lg p-1.5 text-muted-foreground hover:bg-white/[0.06] hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1 p-3">
            {moreItems.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setShowMore(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-cyan-500/10 text-cyan-400"
                      : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                  )}
                >
                  <item.icon className="size-5 shrink-0" />
                  {item.label}
                </Link>
              )
            })}
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-rose-400 transition-colors hover:bg-rose-500/10"
            >
              <LogOut className="size-5 shrink-0" />
              Se déconnecter
            </button>
          </div>
        </div>
      )}

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/[0.06] bg-[hsl(228,25%,3%)]/90 backdrop-blur-xl md:hidden">
        <div className="flex h-16 items-center justify-around px-2">
          {mainItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-medium transition-all duration-200",
                  isActive ? "text-cyan-400" : "text-muted-foreground"
                )}
              >
                <div className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-lg transition-all duration-200",
                  isActive ? "bg-cyan-500/10" : ""
                )}>
                  <item.icon className="size-[18px]" />
                </div>
                <span>{item.label}</span>
              </Link>
            )
          })}
          <button
            onClick={() => setShowMore(!showMore)}
            className={cn(
              "flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-medium transition-all duration-200",
              showMore ? "text-cyan-400" : "text-muted-foreground"
            )}
          >
            <div className={cn(
              "flex h-7 w-7 items-center justify-center rounded-lg transition-all duration-200",
              showMore ? "bg-cyan-500/10" : ""
            )}>
              <MoreHorizontal className="size-[18px]" />
            </div>
            <span>Plus</span>
          </button>
        </div>
      </nav>
    </>
  )
}