"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  GraduationCap,
  Dumbbell,
  BrainCircuit,
  BookOpen,
  ClipboardList,
  Search,
  BarChart3,
  User,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetClose,
} from "@/components/ui/sheet"
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip"
import { createClient } from "@/lib/supabase/client"

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Académie", href: "/academy", icon: GraduationCap },
  { label: "Exercices", href: "/exercises", icon: Dumbbell },
  { label: "Quiz", href: "/quiz", icon: BrainCircuit },
  { label: "Journal", href: "/journal", icon: BookOpen },
  { label: "Plan de trade", href: "/plan", icon: ClipboardList },
  { label: "Glossaire", href: "/glossary", icon: Search },
  { label: "Graphiques", href: "/graphiques", icon: BarChart3 },
  { label: "Profil", href: "/profile", icon: User },
]

interface SidebarProps {
  expanded?: boolean
  onExpandedChange?: (expanded: boolean) => void
}

export function Sidebar({ expanded = true, onExpandedChange }: SidebarProps) {
  const pathname = usePathname()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    window.location.href = "/login"
  }

  return (
    <>
      {/* Mobile Sheet Trigger */}
      <div className="fixed top-3 left-3 z-50 md:hidden">
        <Sheet>
          <SheetTrigger
            render={
              <Button variant="ghost" size="icon" className="text-foreground hover:bg-white/[0.06]">
                <Menu className="size-5" />
                <span className="sr-only">Ouvrir le menu</span>
              </Button>
            }
          />
          <SheetContent side="left" className="w-72 border-white/[0.06] bg-[hsl(228,25%,3%)] p-0">
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b border-white/[0.06] p-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-md gradient-primary">
                    <TrendingUp className="size-3.5 text-white" />
                  </div>
                  <span className="text-sm font-bold tracking-tight text-foreground">Trading Academy</span>
                </div>
                <SheetClose
                  render={
                    <Button variant="ghost" size="icon-sm" className="text-muted-foreground hover:bg-white/[0.06] hover:text-foreground">
                      <X className="size-4" />
                      <span className="sr-only">Fermer</span>
                    </Button>
                  }
                />
              </div>
              <nav className="flex-1 space-y-1 p-3">
                {navItems.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`)
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                        isActive
                          ? "bg-cyan-500/10 text-cyan-400 shadow-[0_0_12px_hsl(199_89%_48%/0.1)]"
                          : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                      )}
                    >
                      <item.icon className={cn("size-[18px] shrink-0", isActive && "text-cyan-400")} />
                      {item.label}
                    </Link>
                  )
                })}
              </nav>
              <div className="border-t border-white/[0.06] p-3">
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                  onClick={handleLogout}
                >
                  <LogOut className="size-[18px] shrink-0" />
                  Se déconnecter
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 hidden h-screen flex-col border-r border-white/[0.06] bg-[hsl(228,25%,3%)] backdrop-blur-xl transition-all duration-300 md:flex",
          expanded ? "w-64" : "w-[68px]"
        )}
      >
        <div className="flex h-14 items-center justify-between border-b border-white/[0.06] px-4">
          {expanded ? (
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-md gradient-primary">
                <TrendingUp className="size-3.5 text-white" />
              </div>
              <span className="text-sm font-bold tracking-tight text-foreground">Trading Academy</span>
            </div>
          ) : (
            <div className="flex h-7 w-7 items-center justify-center rounded-md gradient-primary mx-auto">
              <TrendingUp className="size-3.5 text-white" />
            </div>
          )}
          <Button
            variant="ghost"
            size="icon-sm"
            className="shrink-0 text-muted-foreground hover:bg-white/[0.06] hover:text-foreground"
            onClick={() => onExpandedChange?.(!expanded)}
          >
            {expanded ? (
              <ChevronLeft className="size-3.5" />
            ) : (
              <ChevronRight className="size-3.5" />
            )}
          </Button>
        </div>

        <nav className="flex-1 space-y-0.5 p-2">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`)
            const linkContent = (
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium transition-all duration-200",
                  isActive
                    ? "bg-cyan-500/10 text-cyan-400 shadow-[0_0_12px_hsl(199_89%_48%/0.08)]"
                    : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground",
                  !expanded && "justify-center px-2"
                )}
              >
                <item.icon className={cn("size-[18px] shrink-0", isActive && "text-cyan-400")} />
                {expanded && item.label}
              </Link>
            )

            if (!expanded) {
              return (
                <Tooltip key={item.href}>
                  <TooltipTrigger render={linkContent} />
                  <TooltipContent side="right" className="border-white/[0.06] bg-[hsl(228,20%,10%)] text-foreground">{item.label}</TooltipContent>
                </Tooltip>
              )
            }

            return <div key={item.href}>{linkContent}</div>
          })}
        </nav>

        <div className="space-y-0.5 border-t border-white/[0.06] p-2">
          {expanded ? (
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 text-[13px] text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
              onClick={handleLogout}
            >
              <LogOut className="size-[18px] shrink-0" />
              Se déconnecter
            </Button>
          ) : (
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-full text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                    onClick={handleLogout}
                  >
                    <LogOut className="size-[18px]" />
                    <span className="sr-only">Se déconnecter</span>
                  </Button>
                }
              />
              <TooltipContent side="right" className="border-white/[0.06] bg-[hsl(228,20%,10%)] text-foreground">Se déconnecter</TooltipContent>
            </Tooltip>
          )}
        </div>
      </aside>
    </>
  )
}