"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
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
import { Building2, Briefcase, Users, CheckCircle2, Clock, X } from "lucide-react"

type Status = "Awaited" | "Passed" | "Failed"

interface Applicant {
  id: string
  name: string
  stream: string
  score: number
  maxScore: number
  status: Status
  feedbackTag?: string
  feedbackNotes?: string
}

const feedbackTags = [
  "#DSA_Weakness",
  "#Communication_Issues",
  "#System_Design_Fail",
  "#Core_Fundamentals_Fail",
]

const initialApplicants: Applicant[] = [
  { id: "1", name: "Rahul Sharma", stream: "Computer Science", score: 92, maxScore: 100, status: "Passed" },
  { id: "2", name: "Vaishnavi Dhavan", stream: "Information Technology", score: 88, maxScore: 100, status: "Awaited" },
  { id: "3", name: "Amit Patel", stream: "Data Science", score: 75, maxScore: 100, status: "Awaited" },
  { id: "4", name: "Priya Singh", stream: "Software Engineering", score: 65, maxScore: 100, status: "Failed", feedbackTag: "#DSA_Weakness" },
]

export function RecruiterPortal() {
  const [applicants, setApplicants] = useState<Applicant[]>(initialApplicants)
  const [expandedRow, setExpandedRow] = useState<string | null>(null)
  const [pendingFeedback, setPendingFeedback] = useState<{
    tag: string | null
    notes: string
  }>({ tag: null, notes: "" })

  const stats = {
    total: applicants.length,
    passed: applicants.filter((a) => a.status === "Passed").length,
    awaited: applicants.filter((a) => a.status === "Awaited").length,
  }

  const handleStatusChange = (id: string, newStatus: Status) => {
    if (newStatus === "Failed") {
      setExpandedRow(id)
      setPendingFeedback({ tag: null, notes: "" })
    } else {
      setApplicants((prev) =>
        prev.map((a) =>
          a.id === id
            ? { ...a, status: newStatus, feedbackTag: undefined, feedbackNotes: undefined }
            : a
        )
      )
      setExpandedRow(null)
    }
  }

  const handleSaveFeedback = (id: string) => {
    if (!pendingFeedback.tag) return
    setApplicants((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status: "Failed" as Status,
              feedbackTag: pendingFeedback.tag || undefined,
              feedbackNotes: pendingFeedback.notes || undefined,
            }
          : a
      )
    )
    setExpandedRow(null)
    setPendingFeedback({ tag: null, notes: "" })
  }

  const cancelFeedback = () => {
    setExpandedRow(null)
    setPendingFeedback({ tag: null, notes: "" })
  }

  const getStatusColor = (status: Status) => {
    switch (status) {
      case "Passed":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
      case "Failed":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-amber-500/20 text-amber-400 border-amber-500/30"
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-emerald-400"
    if (score >= 70) return "text-amber-400"
    return "text-red-400"
  }

  return (
    <Card className="border-zinc-800 bg-zinc-900/40 backdrop-blur-sm">
      <CardHeader className="border-b border-zinc-800 pb-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-800">
              <Building2 className="h-6 w-6 text-zinc-300" />
            </div>
            <div>
              <CardTitle className="text-xl text-zinc-100">Google Careers Hub</CardTitle>
              <div className="mt-1 flex items-center gap-2 text-sm text-zinc-400">
                <Briefcase className="h-4 w-4" />
                <span>Role: Software Engineer Intern (2026)</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 rounded-lg bg-zinc-800/50 px-4 py-2">
              <Users className="h-4 w-4 text-zinc-400" />
              <span className="text-sm text-zinc-400">Total Candidates:</span>
              <span className="font-semibold text-zinc-100">{stats.total}</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-4 py-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span className="text-sm text-emerald-400">Passed:</span>
              <span className="font-semibold text-emerald-400">{stats.passed}</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-amber-500/10 px-4 py-2">
              <Clock className="h-4 w-4 text-amber-400" />
              <span className="text-sm text-amber-400">Awaited:</span>
              <span className="font-semibold text-amber-400">{stats.awaited}</span>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {/* Desktop Table View */}
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow className="border-zinc-800 hover:bg-transparent">
                <TableHead className="text-zinc-400">Student Name</TableHead>
                <TableHead className="text-zinc-400">Applied Stream</TableHead>
                <TableHead className="text-zinc-400">Technical Test Score</TableHead>
                <TableHead className="text-zinc-400">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {applicants.map((applicant) => (
                <>
                  <TableRow
                    key={applicant.id}
                    className={`border-zinc-800 transition-colors ${
                      applicant.status === "Failed"
                        ? "bg-red-500/5"
                        : "hover:bg-zinc-800/50"
                    }`}
                  >
                    <TableCell className="font-medium text-zinc-100">
                      {applicant.name}
                      {applicant.feedbackTag && (
                        <Badge
                          variant="outline"
                          className="ml-2 border-red-500/30 bg-red-500/10 text-red-400"
                        >
                          {applicant.feedbackTag}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-zinc-400">{applicant.stream}</TableCell>
                    <TableCell>
                      <span className={`font-mono font-semibold ${getScoreColor(applicant.score)}`}>
                        {applicant.score}/{applicant.maxScore}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Select
                        value={applicant.status}
                        onValueChange={(value) =>
                          handleStatusChange(applicant.id, value as Status)
                        }
                      >
                        <SelectTrigger
                          className={`w-32 border ${getStatusColor(applicant.status)} bg-transparent focus:ring-zinc-600`}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="border-zinc-700 bg-zinc-900">
                          <SelectItem value="Awaited">Awaited</SelectItem>
                          <SelectItem value="Passed">Passed</SelectItem>
                          <SelectItem value="Failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>

                  {expandedRow === applicant.id && (
                    <TableRow key={`${applicant.id}-feedback`} className="border-zinc-800 bg-zinc-900/80">
                      <TableCell colSpan={4} className="p-0">
                        <div className="animate-in slide-in-from-top-2 border-l-2 border-red-500 bg-red-500/5 p-4">
                          <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-between">
                              <h4 className="font-medium text-red-400">
                                Rejection Feedback Required
                              </h4>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={cancelFeedback}
                                className="h-8 w-8 p-0 text-zinc-400 hover:text-zinc-100"
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              {feedbackTags.map((tag) => (
                                <Badge
                                  key={tag}
                                  variant="outline"
                                  className={`cursor-pointer transition-all ${
                                    pendingFeedback.tag === tag
                                      ? "border-red-500 bg-red-500/20 text-red-400"
                                      : "border-zinc-700 text-zinc-400 hover:border-zinc-600 hover:text-zinc-300"
                                  }`}
                                  onClick={() =>
                                    setPendingFeedback((prev) => ({ ...prev, tag }))
                                  }
                                >
                                  {tag}
                                </Badge>
                              ))}
                            </div>

                            <Textarea
                              placeholder="Optional Recruiter Notes..."
                              value={pendingFeedback.notes}
                              onChange={(e) =>
                                setPendingFeedback((prev) => ({
                                  ...prev,
                                  notes: e.target.value,
                                }))
                              }
                              className="max-h-24 resize-none border-zinc-700 bg-zinc-800/50 text-zinc-100 placeholder:text-zinc-500 focus:border-zinc-600 focus:ring-zinc-600"
                            />

                            <div className="flex justify-end">
                              <Button
                                onClick={() => handleSaveFeedback(applicant.id)}
                                disabled={!pendingFeedback.tag}
                                className="bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
                              >
                                Save Feedback
                              </Button>
                            </div>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Mobile Card View */}
        <div className="block space-y-3 p-4 md:hidden">
          {applicants.map((applicant) => (
            <div key={applicant.id}>
              <div
                className={`rounded-lg border p-4 transition-colors ${
                  applicant.status === "Failed"
                    ? "border-red-500/30 bg-red-500/5"
                    : "border-zinc-800 bg-zinc-800/30"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <h3 className="font-medium text-zinc-100">{applicant.name}</h3>
                    <p className="mt-1 text-sm text-zinc-400">{applicant.stream}</p>
                    {applicant.feedbackTag && (
                      <Badge
                        variant="outline"
                        className="mt-2 border-red-500/30 bg-red-500/10 text-red-400"
                      >
                        {applicant.feedbackTag}
                      </Badge>
                    )}
                  </div>
                  <div className="text-right">
                    <span
                      className={`font-mono text-lg font-semibold ${getScoreColor(applicant.score)}`}
                    >
                      {applicant.score}/{applicant.maxScore}
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <Select
                    value={applicant.status}
                    onValueChange={(value) =>
                      handleStatusChange(applicant.id, value as Status)
                    }
                  >
                    <SelectTrigger
                      className={`w-full border ${getStatusColor(applicant.status)} bg-transparent focus:ring-zinc-600`}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-zinc-700 bg-zinc-900">
                      <SelectItem value="Awaited">Awaited</SelectItem>
                      <SelectItem value="Passed">Passed</SelectItem>
                      <SelectItem value="Failed">Failed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {expandedRow === applicant.id && (
                <div className="animate-in slide-in-from-top-2 mt-2 rounded-lg border-l-2 border-red-500 bg-red-500/5 p-4">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-red-400">Rejection Feedback Required</h4>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={cancelFeedback}
                        className="h-8 w-8 p-0 text-zinc-400 hover:text-zinc-100"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {feedbackTags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className={`cursor-pointer transition-all ${
                            pendingFeedback.tag === tag
                              ? "border-red-500 bg-red-500/20 text-red-400"
                              : "border-zinc-700 text-zinc-400 hover:border-zinc-600 hover:text-zinc-300"
                          }`}
                          onClick={() =>
                            setPendingFeedback((prev) => ({ ...prev, tag }))
                          }
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <Textarea
                      placeholder="Optional Recruiter Notes..."
                      value={pendingFeedback.notes}
                      onChange={(e) =>
                        setPendingFeedback((prev) => ({
                          ...prev,
                          notes: e.target.value,
                        }))
                      }
                      className="max-h-24 resize-none border-zinc-700 bg-zinc-800/50 text-zinc-100 placeholder:text-zinc-500 focus:border-zinc-600 focus:ring-zinc-600"
                    />

                    <Button
                      onClick={() => handleSaveFeedback(applicant.id)}
                      disabled={!pendingFeedback.tag}
                      className="w-full bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
                    >
                      Save Feedback
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
