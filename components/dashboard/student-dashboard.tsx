"use client"

import { useState, useEffect } from "react"
import { NavRail } from "@/components/dashboard/nav-rail"
import { Header } from "@/components/dashboard/header"
import { BroadcastFeed } from "@/components/dashboard/broadcast-feed"
import { EventTimeline, EventSlider } from "@/components/dashboard/event-timeline"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import {
  Home,
  Radio,
  Calendar,
  Briefcase,
  Bell,
  Settings,
  LogOut,
  X,
} from "lucide-react"

const mobileNavItems = [
  { icon: Home, label: "Home" },
  { icon: Radio, label: "Broadcasts" },
  { icon: Calendar, label: "Events" },
  { icon: Briefcase, label: "Placements" },
  { icon: Bell, label: "Alerts" },
  { icon: Settings, label: "Settings" },
]

// Skeleton Loader Components
function FeedSkeleton() {
  return (
    <div className="py-4 px-4 lg:px-0 space-y-4">
      {/* Filter Bar Skeleton */}
      <div className="flex items-center gap-2 pb-3 border-b border-zinc-800/60">
        {[1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} className="h-8 w-24 rounded-full bg-zinc-800/50" />
        ))}
      </div>
      {/* Card Skeletons */}
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="bg-zinc-900/40 rounded-xl border border-zinc-800/60 p-5"
        >
          <div className="flex justify-between items-start mb-4">
            <Skeleton className="h-6 w-3/4 bg-zinc-800/50" />
            <Skeleton className="h-5 w-16 rounded-full bg-zinc-800/50" />
          </div>
          <Skeleton className="h-4 w-full mb-2 bg-zinc-800/50" />
          <Skeleton className="h-4 w-2/3 mb-4 bg-zinc-800/50" />
          <div className="flex justify-between items-center pt-3 border-t border-zinc-800/60">
            <Skeleton className="h-3 w-20 bg-zinc-800/50" />
            <Skeleton className="h-3 w-16 bg-zinc-800/50" />
          </div>
        </div>
      ))}
    </div>
  )
}

function EventSkeleton() {
  return (
    <div className="py-4 px-4 xl:px-0 space-y-4">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="bg-zinc-900/40 rounded-xl border border-zinc-800/60 p-4"
        >
          <div className="flex gap-4">
            <Skeleton className="w-14 h-14 rounded-lg bg-zinc-800/50" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-3/4 bg-zinc-800/50" />
              <Skeleton className="h-3 w-1/2 bg-zinc-800/50" />
              <div className="flex gap-2 pt-1">
                <Skeleton className="h-7 w-28 rounded-md bg-zinc-800/50" />
                <Skeleton className="h-7 w-20 rounded-md bg-zinc-800/50" />
              </div>
            </div>
          </div>
        </div>
      ))}
      {/* Tech Scraper Skeleton */}
      <div className="mt-6 bg-zinc-900/40 rounded-xl border border-zinc-800/60 p-4">
        <div className="flex items-center gap-3 mb-4">
          <Skeleton className="w-10 h-10 rounded-lg bg-zinc-800/50" />
          <div className="space-y-1">
            <Skeleton className="h-4 w-32 bg-zinc-800/50" />
            <Skeleton className="h-3 w-24 bg-zinc-800/50" />
          </div>
        </div>
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-10 w-full rounded-lg mb-2 bg-zinc-800/50" />
        ))}
      </div>
    </div>
  )
}

function MobileEventSliderSkeleton() {
  return (
    <div className="lg:hidden">
      <div className="px-4 py-3 flex items-center justify-between">
        <Skeleton className="h-4 w-28 bg-zinc-800/50" />
        <Skeleton className="h-4 w-16 bg-zinc-800/50" />
      </div>
      <div className="flex gap-3 overflow-x-auto px-4 pb-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex-shrink-0 w-64 bg-zinc-900/40 rounded-xl border border-zinc-800/60 p-4"
          >
            <div className="flex items-start gap-3">
              <Skeleton className="w-12 h-12 rounded-lg bg-zinc-800/50" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-full bg-zinc-800/50" />
                <Skeleton className="h-3 w-2/3 bg-zinc-800/50" />
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <Skeleton className="h-7 flex-1 rounded-md bg-zinc-800/50" />
              <Skeleton className="h-7 w-10 rounded-md bg-zinc-800/50" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

interface StudentDashboardProps {
  onLogout?: () => void
  embedded?: boolean
}

export function StudentDashboard({ onLogout, embedded = false }: StudentDashboardProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className={cn("min-h-screen", embedded ? "bg-transparent" : "bg-zinc-950")}>
      {/* Mobile Menu Overlay */}
      {!embedded && mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="absolute left-0 top-0 bottom-0 w-64 bg-zinc-900/95 backdrop-blur-xl border-r border-zinc-800/60 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Logo */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
                  <span className="text-white font-bold text-lg">U</span>
                </div>
                <span className="font-semibold text-zinc-100">UniCampus</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Nav Items */}
            <nav className="space-y-1">
              {mobileNavItems.map((item, index) => (
                <button
                  key={item.label}
                  onClick={() => {
                    setMobileActiveIndex(index)
                    setMobileMenuOpen(false)
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all",
                    mobileActiveIndex === index
                      ? "bg-violet-500/20 text-violet-300"
                      : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>

            {/* Logout */}
            <button 
              onClick={onLogout}
              className="absolute bottom-6 left-6 right-6 flex items-center gap-3 px-3 py-2.5 rounded-xl text-zinc-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="flex">
        {/* Desktop Nav Rail */}
        {!embedded && <NavRail onLogout={onLogout} />}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-h-screen">
          {/* Header */}
          {!embedded && (
            <Header
              onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
              isMenuOpen={mobileMenuOpen}
            />
          )}

          {/* Content */}
          <main className="flex-1">
            {isLoading ? (
              <>
                {/* Loading Skeletons */}
                <MobileEventSliderSkeleton />
                <div className="lg:grid lg:grid-cols-[1fr,380px] xl:grid-cols-[1fr,400px]">
                  <div className="lg:border-r lg:border-zinc-800/60">
                    <FeedSkeleton />
                  </div>
                  <div className="hidden lg:flex flex-col">
                    <div
                      className={cn(
                        "sticky z-30 bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-800/60 py-4 px-4 xl:px-0",
                        embedded ? "top-0" : "top-16"
                      )}
                    >
                      <Skeleton className="h-6 w-36 bg-zinc-800/50" />
                    </div>
                    <EventSkeleton />
                  </div>
                </div>
              </>
            ) : (
              <div className="animate-in fade-in duration-500">
                {/* Mobile Event Slider */}
                <EventSlider />

                {/* Desktop 2-Column Layout */}
                <div className="lg:grid lg:grid-cols-[1fr,380px] xl:grid-cols-[1fr,400px]">
                  {/* Center Feed */}
                  <div className="lg:border-r lg:border-zinc-800/60">
                    <BroadcastFeed />
                  </div>

                  {/* Right Timeline - Hidden on Mobile */}
                  <EventTimeline className="hidden lg:flex" />
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
