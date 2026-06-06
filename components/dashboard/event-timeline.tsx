"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import {
  CalendarPlus,
  ExternalLink,
  MapPin,
  Globe,
  Sparkles,
  Building2,
} from "lucide-react"

interface Event {
  id: string
  title: string
  date: { day: string; month: string }
  location: string
  type: "on-campus" | "virtual" | "hybrid"
  registerUrl: string
}

interface HiringDrive {
  id: string
  company: string
  role: string
  deadline: string
}

const events: Event[] = [
  {
    id: "1",
    title: "Google Cloud Study Jam",
    date: { day: "25", month: "MAY" },
    location: "On-Campus Lab B3",
    type: "on-campus",
    registerUrl: "#",
  },
  {
    id: "2",
    title: "Global Virtual Hackathon 2026",
    date: { day: "01", month: "JUN" },
    location: "Global Virtual Event",
    type: "virtual",
    registerUrl: "#",
  },
  {
    id: "3",
    title: "AWS Workshop Series",
    date: { day: "05", month: "JUN" },
    location: "Hybrid - Lab A1 + Online",
    type: "hybrid",
    registerUrl: "#",
  },
  {
    id: "4",
    title: "React India Conference",
    date: { day: "15", month: "JUN" },
    location: "Virtual Conference",
    type: "virtual",
    registerUrl: "#",
  },
]

const hiringDrives: HiringDrive[] = [
  { id: "1", company: "Microsoft", role: "SDE Intern", deadline: "May 30" },
  { id: "2", company: "Amazon", role: "SDE I", deadline: "Jun 5" },
  { id: "3", company: "Google", role: "STEP Intern", deadline: "Jun 10" },
  { id: "4", company: "Meta", role: "Production Engineer", deadline: "Jun 12" },
]

const typeStyles = {
  "on-campus": { icon: Building2, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  virtual: { icon: Globe, color: "text-violet-400", bg: "bg-violet-500/10" },
  hybrid: { icon: Sparkles, color: "text-amber-400", bg: "bg-amber-500/10" },
}

export function EventTimeline({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col h-full", className)}>
      {/* Section Header */}
      <div className="sticky top-16 z-30 bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-800/60 py-4 px-4 xl:px-0">
        <h2 className="text-lg font-semibold text-zinc-100 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Upcoming Events
        </h2>
      </div>

      <ScrollArea className="flex-1">
        <div className="py-4 px-4 xl:px-0 space-y-4">
          {/* Event Cards */}
          {events.map((event) => {
            const TypeIcon = typeStyles[event.type].icon
            return (
              <div
                key={event.id}
                className="bg-zinc-900/40 backdrop-blur-md rounded-xl border border-zinc-800/60 p-4 transition-all duration-200 hover:border-zinc-700/80 hover:bg-zinc-900/60 group"
              >
                <div className="flex gap-4">
                  {/* Date Block */}
                  <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-gradient-to-br from-violet-500/20 to-indigo-500/20 border border-violet-500/30 flex flex-col items-center justify-center">
                    <span className="text-lg font-bold text-violet-300 leading-none">
                      {event.date.day}
                    </span>
                    <span className="text-[10px] font-semibold text-violet-400 uppercase tracking-wider">
                      {event.date.month}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-zinc-100 mb-1 truncate group-hover:text-violet-300 transition-colors">
                      {event.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-500 mb-3">
                      <MapPin className="w-3 h-3" />
                      <span className="truncate">{event.location}</span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        className="h-7 text-xs bg-violet-500/20 text-violet-300 border border-violet-500/30 hover:bg-violet-500/30 hover:text-violet-200"
                      >
                        <CalendarPlus className="w-3 h-3 mr-1" />
                        Add to Calendar
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-7 text-xs text-zinc-400 hover:text-zinc-200"
                      >
                        <ExternalLink className="w-3 h-3 mr-1" />
                        Register
                      </Button>
                    </div>
                  </div>

                  {/* Type Badge */}
                  <div className={cn("flex-shrink-0", typeStyles[event.type].bg, "p-1.5 rounded-lg h-fit")}>
                    <TypeIcon className={cn("w-4 h-4", typeStyles[event.type].color)} />
                  </div>
                </div>
              </div>
            )
          })}

          {/* Tech Scraper Block */}
          <div className="mt-6 bg-zinc-900/40 backdrop-blur-md rounded-xl border border-zinc-800/60 p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 flex items-center justify-center">
                <Globe className="w-5 h-5 text-emerald-400 animate-spin" style={{ animationDuration: "3s" }} />
              </div>
              <div>
                <h3 className="font-semibold text-zinc-100 text-sm">
                  Automated Tech Scraper
                </h3>
                <p className="text-xs text-zinc-500">Global hiring drives</p>
              </div>
            </div>

            <div className="space-y-2">
              {hiringDrives.map((drive) => (
                <div
                  key={drive.id}
                  className="flex items-center justify-between py-2 px-3 rounded-lg bg-zinc-800/30 hover:bg-zinc-800/50 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm text-zinc-200 group-hover:text-emerald-300 transition-colors">
                      {drive.company}
                    </span>
                    <Badge
                      variant="outline"
                      className="text-[10px] bg-zinc-800/50 text-zinc-400 border-zinc-700"
                    >
                      {drive.role}
                    </Badge>
                  </div>
                  <span className="text-xs text-zinc-500">{drive.deadline}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}

// Mobile horizontal slider version
export function EventSlider() {
  return (
    <div className="lg:hidden">
      <div className="px-4 py-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-zinc-300 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Upcoming Events
        </h2>
        <button className="text-xs text-violet-400 font-medium">View All</button>
      </div>
      <div className="flex gap-3 overflow-x-auto px-4 pb-4 scrollbar-hide">
        {events.map((event) => (
          <div
            key={event.id}
            className="flex-shrink-0 w-64 bg-zinc-900/40 backdrop-blur-md rounded-xl border border-zinc-800/60 p-4"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-violet-500/20 to-indigo-500/20 border border-violet-500/30 flex flex-col items-center justify-center">
                <span className="text-base font-bold text-violet-300 leading-none">
                  {event.date.day}
                </span>
                <span className="text-[9px] font-semibold text-violet-400 uppercase">
                  {event.date.month}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-sm text-zinc-100 truncate mb-1">
                  {event.title}
                </h3>
                <p className="text-xs text-zinc-500 truncate">{event.location}</p>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <Button
                size="sm"
                className="flex-1 h-7 text-[11px] bg-violet-500/20 text-violet-300 border border-violet-500/30 hover:bg-violet-500/30"
              >
                <CalendarPlus className="w-3 h-3 mr-1" />
                Add
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="h-7 text-[11px] text-zinc-400"
              >
                <ExternalLink className="w-3 h-3" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
