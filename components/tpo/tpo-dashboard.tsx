"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useToast } from "@/hooks/use-toast"
import {
  TrendingUp,
  Building2,
  Trophy,
  Users,
  FileText,
} from "lucide-react"

type Department = "all" | "cs" | "it" | "mech" | "entc"

interface DepartmentData {
  placementRate: number
  companiesVisited: number
  highestPackage: number
  totalOffers: number
  monthlyData: number[]
}

const departmentMetrics: Record<Department, DepartmentData> = {
  all: {
    placementRate: 84,
    companiesVisited: 28,
    highestPackage: 42,
    totalOffers: 342,
    monthlyData: [65, 78, 82, 70, 88, 92, 85, 90, 95, 88, 92, 96],
  },
  cs: {
    placementRate: 92,
    companiesVisited: 24,
    highestPackage: 42,
    totalOffers: 156,
    monthlyData: [70, 85, 90, 82, 95, 98, 92, 96, 100, 94, 98, 100],
  },
  it: {
    placementRate: 88,
    companiesVisited: 22,
    highestPackage: 38,
    totalOffers: 98,
    monthlyData: [68, 80, 85, 75, 90, 94, 88, 92, 96, 90, 94, 98],
  },
  mech: {
    placementRate: 72,
    companiesVisited: 15,
    highestPackage: 18,
    totalOffers: 52,
    monthlyData: [55, 62, 68, 58, 72, 78, 70, 75, 80, 74, 78, 82],
  },
  entc: {
    placementRate: 78,
    companiesVisited: 18,
    highestPackage: 24,
    totalOffers: 36,
    monthlyData: [60, 70, 75, 65, 80, 85, 78, 82, 88, 82, 86, 90],
  },
}

const departmentLabels: Record<Department, string> = {
  all: "All Departments",
  cs: "Computer Science",
  it: "Information Technology",
  mech: "Mechanical",
  entc: "E&TC",
}

interface CampusDrive {
  id: string
  company: string
  eligibleBranches: string[]
  driveDate: string
  roundsCompleted: number
  totalRounds: number
  status: "Pre-Placement Talk" | "Technical Test Live" | "Interview Stage" | "Drive Completed"
  stats: {
    registered: number
    appeared: number
    shortlisted: number
    selected: number
  }
}

const campusDrives: CampusDrive[] = [
  {
    id: "1",
    company: "TCS Ninja Drive",
    eligibleBranches: ["CS", "IT", "E&TC"],
    driveDate: "2024-01-15",
    roundsCompleted: 2,
    totalRounds: 4,
    status: "Technical Test Live",
    stats: { registered: 245, appeared: 218, shortlisted: 86, selected: 0 },
  },
  {
    id: "2",
    company: "Infosys SP Recruitment",
    eligibleBranches: ["CS", "IT"],
    driveDate: "2024-01-18",
    roundsCompleted: 1,
    totalRounds: 3,
    status: "Pre-Placement Talk",
    stats: { registered: 180, appeared: 175, shortlisted: 0, selected: 0 },
  },
  {
    id: "3",
    company: "Cognizant GenC",
    eligibleBranches: ["CS", "IT", "Mech", "E&TC"],
    driveDate: "2024-01-12",
    roundsCompleted: 4,
    totalRounds: 4,
    status: "Drive Completed",
    stats: { registered: 320, appeared: 298, shortlisted: 124, selected: 72 },
  },
]

const statusColors: Record<CampusDrive["status"], string> = {
  "Pre-Placement Talk": "bg-blue-500/20 text-blue-400 border-blue-500/30",
  "Technical Test Live": "bg-amber-500/20 text-amber-400 border-amber-500/30",
  "Interview Stage": "bg-purple-500/20 text-purple-400 border-purple-500/30",
  "Drive Completed": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
}

export function TpoDashboard() {
  const [selectedDept, setSelectedDept] = useState<Department>("all")
  const { toast } = useToast()
  const metrics = departmentMetrics[selectedDept]
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

  const handleGenerateReport = (drive: CampusDrive) => {
    const conversionRate = drive.stats.appeared > 0 
      ? ((drive.stats.selected / drive.stats.appeared) * 100).toFixed(1)
      : "0"
    
    toast({
      title: `${drive.company} - Report Generated`,
      description: `Registered: ${drive.stats.registered} | Appeared: ${drive.stats.appeared} | Shortlisted: ${drive.stats.shortlisted} | Selected: ${drive.stats.selected} | Conversion: ${conversionRate}%`,
    })
  }

  return (
    <Card className="border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
      <CardHeader className="border-b border-zinc-800 pb-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-xl font-semibold text-zinc-100">
              TPO Analytics Dashboard
            </CardTitle>
            <p className="mt-1 text-sm text-zinc-400">
              Training & Placement Office - Real-time Metrics
            </p>
          </div>
          <Badge variant="outline" className="w-fit border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            Live Data
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 pt-6">
        {/* Executive Metric Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Placement Rate */}
          <div className="group rounded-xl border border-zinc-800 bg-zinc-900/80 p-4 transition-all hover:border-zinc-700 hover:shadow-lg hover:shadow-emerald-500/5">
            <div className="flex items-center justify-between">
              <div className="rounded-lg bg-emerald-500/10 p-2">
                <TrendingUp className="h-5 w-5 text-emerald-400" />
              </div>
              <span className="text-2xl font-bold text-emerald-400">{metrics.placementRate}%</span>
            </div>
            <p className="mt-3 text-sm font-medium text-zinc-300">Overall Placement Rate</p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-500"
                style={{ width: `${metrics.placementRate}%` }}
              />
            </div>
          </div>

          {/* Companies Visited */}
          <div className="group rounded-xl border border-zinc-800 bg-zinc-900/80 p-4 transition-all hover:border-zinc-700 hover:shadow-lg hover:shadow-blue-500/5">
            <div className="flex items-center justify-between">
              <div className="rounded-lg bg-blue-500/10 p-2">
                <Building2 className="h-5 w-5 text-blue-400" />
              </div>
              <span className="text-2xl font-bold text-blue-400">{metrics.companiesVisited}</span>
            </div>
            <p className="mt-3 text-sm font-medium text-zinc-300">Total Companies Visited</p>
            <p className="mt-1 text-xs text-zinc-500">+4 from last semester</p>
          </div>

          {/* Highest Package */}
          <div className="group rounded-xl border border-zinc-800 bg-zinc-900/80 p-4 transition-all hover:border-zinc-700 hover:shadow-lg hover:shadow-amber-500/5">
            <div className="flex items-center justify-between">
              <div className="rounded-lg bg-amber-500/10 p-2">
                <Trophy className="h-5 w-5 text-amber-400" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-amber-400">₹{metrics.highestPackage} LPA</span>
                <Badge className="border-0 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 text-amber-300">
                  Top
                </Badge>
              </div>
            </div>
            <p className="mt-3 text-sm font-medium text-zinc-300">Highest Package Offered</p>
            <p className="mt-1 text-xs text-zinc-500">Microsoft India</p>
          </div>

          {/* Total Offers */}
          <div className="group rounded-xl border border-zinc-800 bg-zinc-900/80 p-4 transition-all hover:border-zinc-700 hover:shadow-lg hover:shadow-rose-500/5">
            <div className="flex items-center justify-between">
              <div className="rounded-lg bg-rose-500/10 p-2">
                <Users className="h-5 w-5 text-rose-400" />
              </div>
              <span className="text-2xl font-bold text-rose-400">{metrics.totalOffers}</span>
            </div>
            <p className="mt-3 text-sm font-medium text-zinc-300">Total Offers Generated</p>
            <p className="mt-1 text-xs text-zinc-500">Across all branches</p>
          </div>
        </div>

        {/* Department Filter & Chart Section */}
        <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
          {/* Department Filter */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-4">
            <h3 className="mb-4 text-sm font-semibold text-zinc-300">Filter by Department</h3>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(departmentLabels) as Department[]).map((dept) => (
                <Button
                  key={dept}
                  variant={selectedDept === dept ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedDept(dept)}
                  className={
                    selectedDept === dept
                      ? "bg-zinc-100 text-zinc-900 hover:bg-zinc-200"
                      : "border-zinc-700 bg-transparent text-zinc-400 hover:border-zinc-600 hover:bg-zinc-800 hover:text-zinc-200"
                  }
                >
                  {departmentLabels[dept]}
                </Button>
              ))}
            </div>
          </div>

          {/* Monthly Hiring Trajectory Chart */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-4">
            <h3 className="mb-4 text-sm font-semibold text-zinc-300">Monthly Hiring Trajectory</h3>
            <div className="flex h-32 items-end justify-between gap-1">
              {metrics.monthlyData.map((value, index) => (
                <div key={index} className="group flex flex-1 flex-col items-center gap-1">
                  <div className="relative w-full">
                    <div
                      className="w-full rounded-t bg-gradient-to-t from-blue-600 to-blue-400 transition-all duration-300 group-hover:from-blue-500 group-hover:to-blue-300"
                      style={{ height: `${value}px` }}
                    />
                    <div className="absolute -top-6 left-1/2 hidden -translate-x-1/2 rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-300 group-hover:block">
                      {value}%
                    </div>
                  </div>
                  <span className="text-[10px] text-zinc-500">{months[index]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Live Campus Drive Tracker */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/80">
          <div className="border-b border-zinc-800 p-4">
            <h3 className="text-sm font-semibold text-zinc-300">Live Campus Drive Tracker</h3>
            <p className="mt-1 text-xs text-zinc-500">Active placement drives on campus</p>
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <Table>
              <TableHeader>
                <TableRow className="border-zinc-800 hover:bg-transparent">
                  <TableHead className="text-zinc-400">Company Name</TableHead>
                  <TableHead className="text-zinc-400">Eligible Branches</TableHead>
                  <TableHead className="text-zinc-400">Drive Date</TableHead>
                  <TableHead className="text-zinc-400">Rounds</TableHead>
                  <TableHead className="text-zinc-400">Status</TableHead>
                  <TableHead className="text-right text-zinc-400">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campusDrives.map((drive) => (
                  <TableRow key={drive.id} className="border-zinc-800 hover:bg-zinc-800/50">
                    <TableCell className="font-medium text-zinc-200">{drive.company}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {drive.eligibleBranches.map((branch) => (
                          <Badge
                            key={branch}
                            variant="outline"
                            className="border-zinc-700 bg-zinc-800 text-xs text-zinc-400"
                          >
                            {branch}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-zinc-400">
                      {new Date(drive.driveDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </TableCell>
                    <TableCell className="text-zinc-400">
                      <span className="text-zinc-200">{drive.roundsCompleted}</span>/{drive.totalRounds}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={statusColors[drive.status]}>
                        {drive.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleGenerateReport(drive)}
                        className="text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                      >
                        <FileText className="mr-1.5 h-4 w-4" />
                        Generate Report
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Cards */}
          <div className="space-y-3 p-4 md:hidden">
            {campusDrives.map((drive) => (
              <div
                key={drive.id}
                className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium text-zinc-200">{drive.company}</h4>
                    <p className="mt-1 text-xs text-zinc-500">
                      {new Date(drive.driveDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <Badge variant="outline" className={statusColors[drive.status]}>
                    {drive.status}
                  </Badge>
                </div>
                <div className="mt-3 flex flex-wrap gap-1">
                  {drive.eligibleBranches.map((branch) => (
                    <Badge
                      key={branch}
                      variant="outline"
                      className="border-zinc-700 bg-zinc-800 text-xs text-zinc-400"
                    >
                      {branch}
                    </Badge>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm text-zinc-400">
                    Rounds: <span className="text-zinc-200">{drive.roundsCompleted}</span>/{drive.totalRounds}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleGenerateReport(drive)}
                    className="text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                  >
                    <FileText className="mr-1.5 h-4 w-4" />
                    Report
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
