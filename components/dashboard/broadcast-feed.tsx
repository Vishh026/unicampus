"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Clock, Hash } from "lucide-react"

type FilterTag = "all" | "exams" | "holidays" | "fees" | "placement"
type Urgency = "critical" | "medium" | "low"

interface Announcement {
  id: string
  title: string
  description: string
  timestamp: string
  category: string
  filterTag: FilterTag
  urgency: Urgency
}

const announcements: Announcement[] = [
  {
    id: "1",
    title: "End Semester Examination Schedule Released",
    description: "The detailed timetable for May 2026 end semester examinations has been published. Check your registered courses and prepare accordingly.",
    timestamp: "10 mins ago",
    category: "Exams",
    filterTag: "exams",
    urgency: "critical",
  },
  {
    id: "2",
    title: "Summer Internship Registration Deadline",
    description: "Last date to register for summer internship program is May 28th. Companies like Google, Microsoft, and Amazon are participating.",
    timestamp: "2 hours ago",
    category: "Placement",
    filterTag: "placement",
    urgency: "critical",
  },
  {
    id: "3",
    title: "Tuition Fee Payment Reminder",
    description: "Fee payment window for Fall 2026 semester opens next week. Early bird discount available until June 15th.",
    timestamp: "5 hours ago",
    category: "Fees",
    filterTag: "fees",
    urgency: "medium",
  },
  {
    id: "4",
    title: "Independence Day Holiday Notice",
    description: "Campus will remain closed on August 15th. All scheduled classes and activities will be rescheduled.",
    timestamp: "1 day ago",
    category: "Holiday",
    filterTag: "holidays",
    urgency: "low",
  },
  {
    id: "5",
    title: "Mock Interview Sessions by TPO",
    description: "Practice sessions with industry professionals. Slots available from June 1-10. Limited seats per session.",
    timestamp: "2 days ago",
    category: "Placement",
    filterTag: "placement",
    urgency: "medium",
  },
  {
    id: "6",
    title: "Mid-Term Exam Results Published",
    description: "Results for all mid-term examinations are now available on the student portal. Contact your department for any discrepancies.",
    timestamp: "3 days ago",
    category: "Exams",
    filterTag: "exams",
    urgency: "low",
  },
]

const filterTags: { id: FilterTag; label: string; emoji?: string }[] = [
  { id: "all", label: "All Updates" },
  { id: "exams", label: "Exams", emoji: "📝" },
  { id: "holidays", label: "Holidays", emoji: "🎉" },
  { id: "fees", label: "Fees", emoji: "💰" },
  { id: "placement", label: "Placement", emoji: "💼" },
]

const urgencyStyles: Record<Urgency, { dot: string; badge: string; glow: string }> = {
  critical: {
    dot: "bg-red-500",
    badge: "bg-red-500/10 text-red-400 border-red-500/30",
    glow: "shadow-red-500/20",
  },
  medium: {
    dot: "bg-amber-500",
    badge: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    glow: "shadow-amber-500/20",
  },
  low: {
    dot: "bg-slate-500",
    badge: "bg-slate-500/10 text-slate-400 border-slate-500/30",
    glow: "",
  },
}

export function BroadcastFeed() {
  const [activeFilter, setActiveFilter] = useState<FilterTag>("all")

  const filteredAnnouncements = announcements.filter(
    (a) => activeFilter === "all" || a.filterTag === activeFilter
  )

  return (
    <div className="flex flex-col h-full">
      {/* Filter Bar */}
      <div className="sticky top-16 z-30 bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-800/60 py-3 px-4 lg:px-0">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
          {filterTags.map((tag) => (
            <button
              key={tag.id}
              onClick={() => setActiveFilter(tag.id)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap",
                activeFilter === tag.id
                  ? "bg-violet-500/20 text-violet-300 ring-1 ring-violet-500/40 shadow-lg shadow-violet-500/10"
                  : "bg-zinc-800/50 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-300"
              )}
            >
              {tag.emoji && <span>{tag.emoji}</span>}
              {tag.label}
            </button>
          ))}
        </div>
      </div>

      {/* Announcement Cards */}
      <div className="flex-1 py-4 px-4 lg:px-0 space-y-4">
        {filteredAnnouncements.map((announcement) => (
          <article
            key={announcement.id}
            className={cn(
              "relative bg-zinc-900/40 backdrop-blur-md rounded-xl border border-zinc-800/60 p-5 transition-all duration-200 hover:border-zinc-700/80 hover:bg-zinc-900/60 group cursor-pointer",
              urgencyStyles[announcement.urgency].glow && `shadow-lg ${urgencyStyles[announcement.urgency].glow}`
            )}
          >
            {/* Urgency Indicator */}
            <div className="absolute top-5 right-5 flex items-center gap-2">
              <span
                className={cn(
                  "w-2.5 h-2.5 rounded-full",
                  urgencyStyles[announcement.urgency].dot,
                  announcement.urgency === "critical" && "animate-pulse"
                )}
              />
              <Badge
                variant="outline"
                className={cn(
                  "text-[10px] uppercase tracking-wider font-semibold",
                  urgencyStyles[announcement.urgency].badge
                )}
              >
                {announcement.urgency}
              </Badge>
            </div>

            {/* Content */}
            <div className="pr-24">
              <h3 className="text-lg font-semibold text-zinc-100 mb-2 group-hover:text-violet-300 transition-colors">
                {announcement.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2 mb-4">
                {announcement.description}
              </p>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-zinc-800/60">
              <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                <Clock className="w-3.5 h-3.5" />
                <span>{announcement.timestamp}</span>
              </div>
              <button className="flex items-center gap-1 text-xs text-zinc-500 hover:text-violet-400 transition-colors">
                <Hash className="w-3.5 h-3.5" />
                <span>{announcement.category}</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
