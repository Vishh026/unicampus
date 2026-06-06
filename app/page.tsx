"use client"

import { useEffect, useState } from "react"
import type { ComponentType } from "react"
import { AuthCard } from "@/components/auth-card"
import { NetworkGrid } from "@/components/network-grid"
import {
  ArrowLeft,
  BarChart3,
  Briefcase,
  FileText,
  Megaphone,
  Radio,
  Search,
  Settings,
  ShoppingBag,
  TrendingUp,
  User as UserIcon,
  Users,
} from "lucide-react"
import { cn } from "@/lib/utils"

// Import all sub-dashboard modules collected from both v0 accounts
import { StudentDashboard } from "@/components/dashboard/student-dashboard"
import { ProfileCard } from "@/components/portfolio/profile-card"
import { SkillsHub } from "@/components/portfolio/skills-hub"
import { ProjectGrid } from "@/components/marketplace/project-grid"
import { RecruiterPortal } from "@/components/recruiter/recruiter-portal"
import { TpoDashboard } from "@/components/tpo/tpo-dashboard"
import { CollaborationHub } from "@/components/groups/collaboration-hub"
import { FacultyDashboard } from "@/components/faculty/faculty-dashboard"

// Supported user roles within the ecosystem
type UserRole = "student" | "recruiter" | "tpo" | "faculty" | null

const ROLE_KEYS: UserRole[] = ["student", "recruiter", "tpo", "faculty"]

type CurrentTab =
  | "student_dashboard"
  | "student_portfolio"
  | "student_groups"
  | "student_marketplace"
  | "recruiter_pipeline"
  | "recruiter_drives"
  | "recruiter_directory"
  | "tpo_analytics"
  | "tpo_controls"
  | "tpo_approvals"
  | "faculty_broadcast_console"
  | "faculty_academic_group_tracker"

type NavItem = {
  tab: CurrentTab
  label: string
  icon: ComponentType<{ className?: string }>
}

function normalizeRole(role: string): UserRole {
  const key = role.toLowerCase().trim()
  if (ROLE_KEYS.includes(key as UserRole)) return key as UserRole
  if (key.includes("recruit")) return "recruiter"
  if (key.includes("tpo") || key.includes("placement officer")) return "tpo"
  if (key.includes("facult") || key.includes("admin")) return "faculty"
  return "student"
}

export default function Home() {
  const [userRole, setUserRole] = useState<UserRole>(null)
  const [currentTab, setCurrentTab] = useState<CurrentTab>("student_dashboard")

  const handleLoginSuccess = (role: string) => {
    setUserRole(normalizeRole(role))
  }

  const handleLogout = () => {
    setUserRole(null)
  }

  useEffect(() => {
    if (!userRole) return
    switch (userRole) {
      case "student":
        setCurrentTab("student_dashboard")
        return
      case "recruiter":
        setCurrentTab("recruiter_pipeline")
        return
      case "tpo":
        setCurrentTab("tpo_analytics")
        return
      case "faculty":
        setCurrentTab("faculty_broadcast_console")
        return
    }
  }, [userRole])

  const renderRoleContent = () => {
    if (!userRole) return null

    switch (userRole) {
      case "student": {
        switch (currentTab) {
          case "student_dashboard":
            return <StudentDashboard onLogout={handleLogout} embedded />
          case "student_portfolio":
            return (
              <div className="grid gap-8 lg:grid-cols-2">
                <div>
                  <ProfileCard />
                </div>
                <div>
                  <SkillsHub />
                </div>
              </div>
            )
          case "student_groups":
            return <CollaborationHub />
          case "student_marketplace":
            return <ProjectGrid />
          default:
            return <StudentDashboard onLogout={handleLogout} embedded />
        }
      }
      case "recruiter":
        return <RecruiterPortal />
      case "tpo":
        return <TpoDashboard />
      case "faculty":
        switch (currentTab) {
          case "faculty_academic_group_tracker":
            return <CollaborationHub />
          case "faculty_broadcast_console":
          default:
            return <FacultyDashboard onLogout={handleLogout} />
        }
      default:
        return null
    }
  }

  // Master Layout Wrapper: applies whenever `userRole` is not null.
  if (userRole) {
    const roleLabel =
      userRole === "student"
        ? "Student Workspace"
        : userRole === "recruiter"
          ? "Recruiter Portal"
          : userRole === "tpo"
            ? "TPO Headquarters"
            : "Faculty Console"

    const studentNav: NavItem[] = [
      { tab: "student_dashboard", label: "Dashboard & Broadcasts", icon: Radio },
      { tab: "student_portfolio", label: "My Portfolio", icon: UserIcon },
      { tab: "student_groups", label: "Project Groups", icon: Users },
      { tab: "student_marketplace", label: "Marketplace & Gigs", icon: ShoppingBag },
    ]
    const recruiterNav: NavItem[] = [
      { tab: "recruiter_pipeline", label: "Applicant Tracking Pipeline", icon: Search },
      { tab: "recruiter_drives", label: "Active Job Drives", icon: Briefcase },
      { tab: "recruiter_directory", label: "Student Directory", icon: Users },
    ]
    const tpoNav: NavItem[] = [
      { tab: "tpo_analytics", label: "Executive Analytics", icon: TrendingUp },
      { tab: "tpo_controls", label: "Placement Controls", icon: Settings },
      { tab: "tpo_approvals", label: "Company Approvals", icon: FileText },
    ]
    const facultyNav: NavItem[] = [
      { tab: "faculty_broadcast_console", label: "Broadcast Console", icon: Megaphone },
      { tab: "faculty_academic_group_tracker", label: "Academic Group Tracker", icon: Users },
    ]

    let navItems: NavItem[] = []
    if (userRole === "student") navItems = studentNav
    else if (userRole === "recruiter") navItems = recruiterNav
    else if (userRole === "tpo") navItems = tpoNav
    else if (userRole === "faculty") navItems = facultyNav

    return (
      <main className="min-h-screen bg-zinc-950 text-zinc-50">
        {/* Top application header + global logout */}
        <header className="border-b border-zinc-800 bg-zinc-900/80 px-6 py-3 flex justify-between items-center">
          <span className="text-xs text-zinc-400 font-mono">Logged in as: {roleLabel}</span>
          <button
            onClick={handleLogout}
            className="text-xs flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3 h-3" /> Exit to Login
          </button>
        </header>

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
            {/* Left-side navigation sidebar */}
            <aside className="space-y-2">
              <div className="px-3 py-2 text-xs font-mono text-zinc-500 uppercase tracking-wider">
                Navigation
              </div>

              <div className="space-y-1">
                {navItems.map((item) => {
                  const active = currentTab === item.tab
                  return (
                    <button
                      key={item.tab}
                      type="button"
                      onClick={() => setCurrentTab(item.tab)}
                      className={cn(
                        "w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                        active
                          ? "bg-zinc-800 text-white"
                          : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200"
                      )}
                      aria-current={active ? "page" : undefined}
                    >
                      <item.icon
                        className={cn(
                          "h-4 w-4 shrink-0",
                          active ? "text-white" : "text-zinc-400"
                        )}
                      />
                      <span className="text-left">{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </aside>

            {/* Right-side content viewport */}
            <section className="min-w-0">{renderRoleContent()}</section>
          </div>
        </div>
      </main>
    )
  }

  /* -------------------------------------------------------------------------- */
  /* UNIFIED LANDING & GATEKEEPER VIEW                   */
  /* -------------------------------------------------------------------------- */
  return (
    <main className="min-h-screen relative overflow-hidden bg-zinc-950">
      {/* Background Blobs mapping to your design settings */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 min-h-screen flex">
        {/* Left Branding Panel (Hidden on mobile displays) */}
        <div className="hidden lg:flex lg:w-1/2 flex-col justify-center p-12 xl:p-16 relative border-r border-zinc-900 bg-zinc-900/20">
          <div className="absolute inset-0 opacity-40">
            <NetworkGrid />
          </div>
          
          <div className="relative z-10 max-w-lg">
            <h1 className="text-4xl xl:text-5xl font-bold text-white tracking-tight leading-tight">
              The Unified <br />Campus Engine.
            </h1>
            <p className="mt-4 text-base text-zinc-400 leading-relaxed">
              A premium, high-density dashboard matrix linking student builders, faculty coordinators, and corporate recruiters under one synchronized workspace.
            </p>

            {/* Feature Row Items */}
            <div className="mt-8 space-y-3">
              <div className="flex items-start gap-4 p-3 rounded-lg bg-zinc-900/50 border border-zinc-800">
                <Radio className="w-5 h-5 text-indigo-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-semibold text-zinc-200">Broadcast Feed Architecture</h3>
                  <p className="text-xs text-zinc-400 mt-0.5">Role-targeted, high-priority system announcements.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3 rounded-lg bg-zinc-900/50 border border-zinc-800">
                <Users className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-semibold text-zinc-200">Bidding Marketplace Hub</h3>
                  <p className="text-xs text-zinc-400 mt-0.5">Premium peer-to-peer micro-gigs with open freelance bidding pools.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3 rounded-lg bg-zinc-900/50 border border-zinc-800">
                <BarChart3 className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-semibold text-zinc-200">End-to-End Pipeline Analytics</h3>
                  <p className="text-xs text-zinc-400 mt-0.5">Granular interview metric flows and real-time rejection diagnostics.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Authentication Control Column */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-zinc-950">
          <div className="w-full max-w-md">
            <div className="lg:hidden text-center mb-6">
              <h1 className="text-2xl font-bold text-white tracking-tight">UniCampus Engine</h1>
              <p className="text-zinc-400 text-xs mt-1">Connect • Collaborate • Build</p>
            </div>
            
            {/* Pass the switcher callback directly into your existing form handler */}
            <AuthCard
              onLoginSuccess={({ role }) => handleLoginSuccess(role)}
            />
            
            <p className="text-center text-xs text-zinc-600 mt-8 font-mono">
              v0.app production compilation ecosystem
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}