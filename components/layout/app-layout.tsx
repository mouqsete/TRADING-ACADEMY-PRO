"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Sidebar } from "./sidebar";
import { BottomNav } from "./bottom-nav";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="flex min-h-screen">
      <Sidebar expanded={expanded} onExpandedChange={setExpanded} />
      <main
        className={cn(
          "flex-1 transition-all duration-300 pb-16 md:pb-0",
          expanded ? "md:pl-72" : "md:pl-16"
        )}
      >
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
