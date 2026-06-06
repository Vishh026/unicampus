"use client"

import { useState } from "react"
import { Search, Plus, Zap, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface JobDrive {
  id: string
  companyName: string
  companyLogo?: string
  jobTitle: string
  targetBatches: string[]
  status: "active" | "closed" | "upcoming"
  applicantsCount: number
  postedDate: string
}

const jobDrivesData: JobDrive[] = [
  {
    id: "1",
    companyName: "Google",
    jobTitle: "Frontend Engineer",
    targetBatches: ["2024", "2025"],
    status: "active",
    applicantsCount: 45,
    postedDate: "2 days ago",
  },
  {
    id: "2",
    companyName: "Microsoft",
    jobTitle: "System Architect",
    targetBatches: ["2023", "2024"],
    status: "active",
    applicantsCount: 32,
    postedDate: "5 days ago",
  },
  {
    id: "3",
    companyName: "Amazon",
    jobTitle: "Backend Engineer",
    targetBatches: ["2024", "2025"],
    status: "active",
    applicantsCount: 58,
    postedDate: "1 day ago",
  },
  {
    id: "4",
    companyName: "Meta",
    jobTitle: "Full Stack Developer",
    targetBatches: ["2024"],
    status: "active",
    applicantsCount: 27,
    postedDate: "3 days ago",
  },
  {
    id: "5",
    companyName: "Apple",
    jobTitle: "iOS Developer",
    targetBatches: ["2023", "2024", "2025"],
    status: "active",
    applicantsCount: 19,
    postedDate: "1 week ago",
  },
  {
    id: "6",
    companyName: "Tesla",
    jobTitle: "DevOps Engineer",
    targetBatches: ["2024"],
    status: "active",
    applicantsCount: 41,
    postedDate: "4 days ago",
  },
]

// Company Logo Placeholder Component
function CompanyLogoPlaceholder({ companyName }: { companyName: string }) {
  const initials = companyName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()

  const colors = [
    "bg-gradient-to-br from-indigo-500 to-indigo-600",
    "bg-gradient-to-br from-purple-500 to-purple-600",
    "bg-gradient-to-br from-blue-500 to-blue-600",
    "bg-gradient-to-br from-cyan-500 to-cyan-600",
    "bg-gradient-to-br from-teal-500 to-teal-600",
    "bg-gradient-to-br from-emerald-500 to-emerald-600",
  ]

  const colorIndex = companyName.charCodeAt(0) % colors.length
  const bgColor = colors[colorIndex]

  return (
    <div
      className={cn(
        "w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-sm",
        bgColor
      )}
    >
      {initials}
    </div>
  )
}

// Active Status Badge with Pulsing Animation
function ActiveStatusBadge() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30">
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-xs font-medium text-emerald-400">Active</span>
      </div>
    </div>
  )
}

// Job Card Component
function JobCard({ drive }: { drive: JobDrive }) {
  return (
    <Card className="bg-slate-950/60 border-zinc-800/40 hover:border-zinc-700/60 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/5 group">
      <CardContent className="p-6">
        {/* Header with Logo and Status */}
        <div className="flex items-start justify-between mb-4">
          <CompanyLogoPlaceholder companyName={drive.companyName} />
          <ActiveStatusBadge />
        </div>

        {/* Job Title */}
        <h3 className="text-lg font-semibold text-zinc-100 mb-1 line-clamp-2 group-hover:text-zinc-50 transition-colors">
          {drive.jobTitle}
        </h3>

        {/* Company Name */}
        <p className="text-sm text-zinc-500 mb-4">{drive.companyName}</p>

        {/* Target Batches */}
        <div className="mb-4">
          <p className="text-xs text-zinc-400 mb-2">Target Batches</p>
          <div className="flex flex-wrap gap-2">
            {drive.targetBatches.map((batch) => (
              <Badge
                key={batch}
                variant="secondary"
                className="bg-indigo-500/10 text-indigo-300 border-indigo-500/30 hover:bg-indigo-500/20"
              >
                {batch}
              </Badge>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-zinc-800/50 my-4" />

        {/* Footer with Applicants and Button */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-zinc-400">
            <Users className="w-4 h-4 text-indigo-400" />
            <span>
              <span className="text-zinc-200 font-medium">{drive.applicantsCount}</span> Applicants
            </span>
          </div>
          <Button
            size="sm"
            className="bg-indigo-600 hover:bg-indigo-700 text-white h-8 px-3 text-xs font-medium transition-all"
          >
            View Applicants
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

// Main Component
export function ActiveJobDrives() {
  const [searchQuery, setSearchQuery] = useState("")

  // Filter job drives based on search query
  const filteredDrives = jobDrivesData.filter(
    (drive) =>
      drive.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      drive.companyName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="w-full min-h-screen bg-slate-950 p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-zinc-50 flex items-center gap-2">
                <Zap className="w-8 h-8 text-indigo-500" />
                Active Job Drives
              </h1>
              <p className="text-zinc-400 mt-1">
                Manage and track all active job postings and applicant responses
              </p>
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Input */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
              <Input
                type="text"
                placeholder="Search job titles or companies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-zinc-900/50 border-zinc-800/60 text-zinc-100 placeholder:text-zinc-600 h-10 focus-visible:ring-indigo-500/50 focus-visible:border-indigo-500/50"
              />
            </div>

            {/* Create New Drive Button */}
            <Button
              className="h-10 px-4 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/30 whitespace-nowrap flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Create New Drive
            </Button>
          </div>
        </div>

        {/* Results Count */}
        <div className="text-sm text-zinc-400 mb-6">
          Showing <span className="text-zinc-200 font-medium">{filteredDrives.length}</span> active job drive
          {filteredDrives.length !== 1 ? "s" : ""}
        </div>

        {/* Job Cards Grid */}
        {filteredDrives.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDrives.map((drive) => (
              <JobCard key={drive.id} drive={drive} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 px-4">
            <div className="w-16 h-16 rounded-full bg-zinc-900/50 border border-zinc-800/50 flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-zinc-600" />
            </div>
            <h3 className="text-lg font-semibold text-zinc-200 mb-1">No job drives found</h3>
            <p className="text-zinc-400 text-center">
              Try adjusting your search or create a new job drive to get started.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
