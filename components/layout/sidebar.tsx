"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  GraduationCap,
  Dumbbell,
  BrainCircuit,
  BookOpen,
  ClipboardList,
  Search,
  User,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetClose,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { createClient } from "@/lib/supabase/client";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Académie", href: "/academy", icon: GraduationCap },
  { label: "Exercices", href: "/exercises", icon: Dumbbell },
  { label: "Quiz", href: "/quiz", icon: BrainCircuit },
  { label: "Journal", href: "/journal", icon: BookOpen },
  { label: "Plan de trade", href: "/plan", icon: ClipboardList },
  { label: "Glossaire", href: "/glossary", icon: Search },
  { label: "Profil", href: "/profile", icon: User },
];

interface SidebarProps {
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
}

export function Sidebar({ expanded = true, onExpandedChange }: SidebarProps) {
  const pathname = usePathname();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

  return (
    <>
      {/* Mobile Sheet Trigger */}
      <div className="fixed top-3 left-3 z-50 md:hidden">
        <Sheet>
          <SheetTrigger
            render={
              <Button variant="ghost" size="icon">
                <Menu className="size-5" />
                <span className="sr-only">Ouvrir le menu</span>
              </Button>
            }
          />
          <SheetContent side="left" className="w-72 bg-sidebar p-0">
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b border-sidebar-border p-4">
                <span className="font-heading text-lg font-semibold text-sidebar-foreground">
                  Trading Academy Pro
                </span>
                <SheetClose
                  render={
                    <Button variant="ghost" size="icon-sm">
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
                    pathname.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                      )}
                    >
                      <item.icon className="size-5 shrink-0" />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="border-t border-sidebar-border p-3">
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                  onClick={handleLogout}
                >
                  <LogOut className="size-5 shrink-0" />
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
          "fixed left-0 top-0 z-40 hidden h-screen flex-col border-r border-border bg-[hsl(225,20%,5%)]/80 backdrop-blur transition-all duration-300 md:flex",
          expanded ? "w-72" : "w-16"
        )}
      >
        <div className="flex h-14 items-center justify-between border-b border-border px-4">
          {expanded ? (
            <span className="font-heading text-base font-semibold text-foreground">
              Trading Academy Pro
            </span>
          ) : (
            <span className="font-heading text-base font-semibold text-foreground">
              TA
            </span>
          )}
          <Button
            variant="ghost"
            size="icon-sm"
            className="text-muted-foreground hover:text-foreground"
            onClick={() => onExpandedChange?.(!expanded)}
          >
            {expanded ? (
              <ChevronLeft className="size-4" />
            ) : (
              <ChevronRight className="size-4" />
            )}
          </Button>
        </div>

        <nav className="flex-1 space-y-1 p-2">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            const linkContent = (
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                  !expanded && "justify-center px-2"
                )}
              >
                <item.icon className="size-5 shrink-0" />
                {expanded && item.label}
              </Link>
            );

            if (!expanded) {
              return (
                <Tooltip key={item.href}>
                  <TooltipTrigger render={linkContent} />
                  <TooltipContent side="right">{item.label}</TooltipContent>
                </Tooltip>
              );
            }

            return <div key={item.href}>{linkContent}</div>;
          })}
        </nav>

        <div className="space-y-1 border-t border-border p-2">
          {expanded ? (
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 text-muted-foreground hover:bg-accent/50 hover:text-foreground"
              onClick={handleLogout}
            >
              <LogOut className="size-5 shrink-0" />
              Se déconnecter
            </Button>
          ) : (
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-full text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                    onClick={handleLogout}
                  >
                    <LogOut className="size-5" />
                    <span className="sr-only">Se déconnecter</span>
                  </Button>
                }
              />
              <TooltipContent side="right">Se déconnecter</TooltipContent>
            </Tooltip>
          )}
        </div>
      </aside>
    </>
  );
}
