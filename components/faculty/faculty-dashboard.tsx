"use client"

import { useState } from "react"
import { Search, Trash2, Eye, ArrowLeft, Send, Loader2, Radio, Megaphone } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useToast } from "@/hooks/use-toast"

type Category = "exams" | "holidays" | "fees" | "placement"
type Urgency = "low" | "medium" | "critical"

interface Broadcast {
  id: string
  date: string
  title: string
  content: string
  category: Category
  urgency: Urgency
  views: number
}

const categoryColors: Record<Category, string> = {
  exams: "bg-violet-500/20 text-violet-300 border-violet-500/30",
  holidays: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  fees: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  placement: "bg-sky-500/20 text-sky-300 border-sky-500/30",
}

const urgencyColors: Record<Urgency, string> = {
  low: "bg-zinc-500/20 text-zinc-300 border-zinc-500/30",
  medium: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  critical: "bg-red-500/20 text-red-300 border-red-500/30",
}

const categoryLabels: Record<Category, string> = {
  exams: "Exams",
  holidays: "Holidays",
  fees: "Fees",
  placement: "Placement",
}

const urgencyLabels: Record<Urgency, string> = {
  low: "Low",
  medium: "Medium",
  critical: "Critical",
}

const initialBroadcasts: Broadcast[] = [
  {
    id: "1",
    date: "2024-01-15",
    title: "End-Sem Exam Timetable Released",
    content: "The final examination schedule for the current semester has been published. Please check the academic portal for your personalized timetable.",
    category: "exams",
    urgency: "critical",
    views: 1247,
  },
  {
    id: "2",
    date: "2024-01-12",
    title: "Republic Day Holiday Notification",
    content: "The campus will remain closed on January 26th in observance of Republic Day. Regular classes resume on January 27th.",
    category: "holidays",
    urgency: "medium",
    views: 892,
  },
  {
    id: "3",
    date: "2024-01-10",
    title: "TPO Registration Alert - Google Campus Drive",
    content: "Google is conducting an on-campus recruitment drive. Eligible students must register through the placement portal by January 20th.",
    category: "placement",
    urgency: "critical",
    views: 2156,
  },
]

interface FacultyDashboardProps {
  onLogout?: () => void
}

export function FacultyDashboard({ onLogout }: FacultyDashboardProps) {
  const [currentPage, setCurrentPage] = useState<"faculty_dashboard" | "student_preview">("faculty_dashboard")
  const [broadcasts, setBroadcasts] = useState<Broadcast[]>(initialBroadcasts)
  const [searchQuery, setSearchQuery] = useState("")
  const [isPublishing, setIsPublishing] = useState(false)
  const { toast } = useToast()

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "" as Category | "",
    urgency: "" as Urgency | "",
  })

  const filteredBroadcasts = broadcasts.filter((b) =>
    b.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handlePublish = async () => {
    if (!formData.title || !formData.content || !formData.category || !formData.urgency) {
      toast({
        title: "Missing Fields",
        description: "Please fill in all required fields before publishing.",
        variant: "destructive",
      })
      return
    }

    setIsPublishing(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const newBroadcast: Broadcast = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      title: formData.title,
      content: formData.content,
      category: formData.category as Category,
      urgency: formData.urgency as Urgency,
      views: 0,
    }

    setBroadcasts([newBroadcast, ...broadcasts])
    setFormData({ title: "", content: "", category: "", urgency: "" })
    setIsPublishing(false)

    toast({
      title: "Notice successfully broadcasted to campus!",
      description: `"${newBroadcast.title}" is now live for all students.`,
    })
  }

  const handleDelete = (id: string) => {
    setBroadcasts(broadcasts.filter((b) => b.id !== id))
    toast({
      title: "Broadcast Deleted",
      description: "The announcement has been removed from the feed.",
    })
  }

  // Student Preview Mode
  if (currentPage === "student_preview") {
    return (
      <div className="min-h-screen bg-zinc-950">
        {/* Preview Banner */}
        <div className="sticky top-0 z-50 bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Eye className="w-5 h-5 text-white" />
            <span className="text-white font-medium">Live Student View Mode</span>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setCurrentPage("faculty_dashboard")}
            className="bg-white/20 hover:bg-white/30 text-white border-0"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back to Admin Console
          </Button>
        </div>

        {/* Student Feed Preview */}
        <div className="max-w-3xl mx-auto p-6 space-y-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600">
              <Radio className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-zinc-100">Campus Broadcasts</h1>
              <p className="text-sm text-zinc-500">How students see your announcements</p>
            </div>
          </div>

          {broadcasts.map((broadcast) => (
            <Card
              key={broadcast.id}
              className="border-zinc-800/50 bg-zinc-900/50 hover:bg-zinc-900/80 transition-colors"
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline" className={categoryColors[broadcast.category]}>
                        {categoryLabels[broadcast.category]}
                      </Badge>
                      {broadcast.urgency === "critical" && (
                        <Badge variant="outline" className={urgencyColors[broadcast.urgency]}>
                          Urgent
                        </Badge>
                      )}
                    </div>
                    <h3 className="text-lg font-medium text-zinc-100">{broadcast.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{broadcast.content}</p>
                    <p className="text-xs text-zinc-600 pt-1">
                      Posted on {new Date(broadcast.date).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  // Admin Dashboard
  return (
    <div className="min-h-screen bg-zinc-950 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-500/20">
              <Megaphone className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-zinc-100">Broadcast Control Center</h1>
              <p className="text-sm text-zinc-500">Faculty & Admin Announcement Panel</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage("student_preview")}
              className="border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 text-zinc-300"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview as Student
            </Button>
            {onLogout && (
              <Button
                variant="outline"
                size="sm"
                onClick={onLogout}
                className="border-zinc-800 bg-zinc-900/50 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/30 text-zinc-300"
              >
                Logout
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Create Broadcast Form */}
        <Card className="border-zinc-800/50 bg-zinc-900/30 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-zinc-100 flex items-center gap-2">
              <Send className="w-5 h-5 text-violet-400" />
              Create Official Broadcast
            </CardTitle>
            <CardDescription className="text-zinc-500">
              Compose and publish announcements to the entire campus
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-zinc-300">
                Title
              </Label>
              <Input
                id="title"
                placeholder="Enter announcement title..."
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="bg-zinc-950/50 border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:border-violet-500/50 focus:ring-violet-500/20"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content" className="text-zinc-300">
                Content
              </Label>
              <Textarea
                id="content"
                placeholder="Write the announcement details..."
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="min-h-[120px] bg-zinc-950/50 border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:border-violet-500/50 focus:ring-violet-500/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-zinc-300">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value: Category) =>
                    setFormData({ ...formData, category: value })
                  }
                >
                  <SelectTrigger className="bg-zinc-950/50 border-zinc-800 text-zinc-100 focus:ring-violet-500/20">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-zinc-800">
                    <SelectItem value="exams">Exams</SelectItem>
                    <SelectItem value="holidays">Holidays</SelectItem>
                    <SelectItem value="fees">Fees</SelectItem>
                    <SelectItem value="placement">Placement</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-zinc-300">Urgency</Label>
                <Select
                  value={formData.urgency}
                  onValueChange={(value: Urgency) =>
                    setFormData({ ...formData, urgency: value })
                  }
                >
                  <SelectTrigger className="bg-zinc-950/50 border-zinc-800 text-zinc-100 focus:ring-violet-500/20">
                    <SelectValue placeholder="Select urgency" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-zinc-800">
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button
              onClick={handlePublish}
              disabled={isPublishing}
              className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-500/20 transition-all duration-200"
            >
              {isPublishing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Publish Broadcast
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Broadcast History Table */}
        <Card className="border-zinc-800/50 bg-zinc-900/30 backdrop-blur-sm">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle className="text-zinc-100">Sent Broadcast History</CardTitle>
                <CardDescription className="text-zinc-500">
                  {broadcasts.length} announcement{broadcasts.length !== 1 ? "s" : ""} dispatched
                </CardDescription>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <Input
                  placeholder="Search broadcasts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-full sm:w-[200px] bg-zinc-950/50 border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:border-violet-500/50 focus:ring-violet-500/20"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-zinc-800/50 overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="border-zinc-800/50 hover:bg-transparent">
                    <TableHead className="text-zinc-400">Date</TableHead>
                    <TableHead className="text-zinc-400">Title</TableHead>
                    <TableHead className="text-zinc-400">Category</TableHead>
                    <TableHead className="text-zinc-400">Urgency</TableHead>
                    <TableHead className="text-zinc-400 text-right">Views</TableHead>
                    <TableHead className="text-zinc-400 w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBroadcasts.length === 0 ? (
                    <TableRow className="border-zinc-800/50">
                      <TableCell colSpan={6} className="text-center text-zinc-500 py-8">
                        {searchQuery ? "No broadcasts match your search" : "No broadcasts yet"}
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredBroadcasts.map((broadcast) => (
                      <TableRow
                        key={broadcast.id}
                        className="border-zinc-800/50 hover:bg-zinc-800/30 transition-colors"
                      >
                        <TableCell className="text-zinc-400 text-sm">
                          {new Date(broadcast.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </TableCell>
                        <TableCell className="text-zinc-200 font-medium max-w-[180px] truncate">
                          {broadcast.title}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={`text-xs ${categoryColors[broadcast.category]}`}
                          >
                            {categoryLabels[broadcast.category]}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={`text-xs ${urgencyColors[broadcast.urgency]}`}
                          >
                            {urgencyLabels[broadcast.urgency]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-zinc-400 text-sm text-right tabular-nums">
                          {broadcast.views.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(broadcast.id)}
                            className="h-8 w-8 text-zinc-500 hover:text-red-400 hover:bg-red-500/10"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
