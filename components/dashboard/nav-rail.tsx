"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  Home,
  Radio,
  Calendar,
  Briefcase,
  Bell,
  Settings,
  LogOut,
} from "lucide-react"

const navItems = [
  { icon: Home, label: "Home", active: true },
  { icon: Radio, label: "Broadcasts" },
  { icon: Calendar, label: "Events" },
  { icon: Briefcase, label: "Placements" },
  { icon: Bell, label: "Alerts" },
  { icon: Settings, label: "Settings" },
]

interface NavRailProps {
  onLogout?: () => void
}

export function NavRail({ onLogout }: NavRailProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <nav className="hidden lg:flex flex-col items-center justify-between py-6 px-3 h-screen sticky top-0 bg-zinc-900/40 backdrop-blur-md border-r border-zinc-800/60">
      <div className="flex flex-col items-center gap-2">
        {/* Logo */}
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center mb-6 shadow-lg shadow-violet-500/20">
          <span className="text-white font-bold text-lg">U</span>
        </div>

        {/* Nav Items */}
        {navItems.map((item, index) => (
          <button
            key={item.label}
            onClick={() => setActiveIndex(index)}
            className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 group relative",
              activeIndex === index
                ? "bg-violet-500/20 text-violet-400 shadow-lg shadow-violet-500/10"
                : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50"
            )}
          >
            <item.icon className="w-5 h-5" />
            {/* Tooltip */}
            <span className="absolute left-14 px-2 py-1 rounded-md bg-zinc-800 text-zinc-200 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
              {item.label}
            </span>
            {/* Active indicator */}
            {activeIndex === index && (
              <span className="absolute -left-3 w-1 h-5 rounded-r-full bg-violet-500" />
            )}
          </button>
        ))}
      </div>

      {/* Logout */}
      <button 
        onClick={onLogout}
        className="w-10 h-10 rounded-xl flex items-center justify-center text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 group relative"
      >
        <LogOut className="w-5 h-5" />
        <span className="absolute left-14 px-2 py-1 rounded-md bg-zinc-800 text-zinc-200 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
          Logout
        </span>
      </button>
    </nav>
  )
}
