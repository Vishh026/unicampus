"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import {
  Search,
  Users,
  Send,
  Upload,
  FileText,
  Image as ImageIcon,
  Download,
  Key,
  User,
  FolderOpen,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
} from "lucide-react"

interface StudentProfile {
  id: string
  name: string
  stack: string[]
  avatar: string
}

interface ChatMessage {
  id: string
  sender: string
  message: string
  time: string
  isCurrentUser: boolean
}

interface SharedFile {
  id: string
  name: string
  uploadedBy: string
  type: "pdf" | "image" | "zip"
  date: string
}

const DUMMY_STUDENTS: StudentProfile[] = [
  { id: "1", name: "Rahul Sharma", stack: ["React", "Node.js", "MongoDB"], avatar: "RS" },
  { id: "2", name: "Vaishnavi Dhavan", stack: ["MERN", "Next.js", "TypeScript"], avatar: "VD" },
  { id: "3", name: "Amit Patel", stack: ["Python", "Django", "PostgreSQL"], avatar: "AP" },
  { id: "4", name: "Priya Singh", stack: ["React", "GraphQL", "AWS"], avatar: "PS" },
]

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "1",
    sender: "Rahul Sharma",
    message: "Hey team! I've pushed the initial microservices architecture to the repo.",
    time: "10:24 AM",
    isCurrentUser: false,
  },
  {
    id: "2",
    sender: "Vaishnavi Dhavan",
    message: "Great work! I'll start integrating the API gateway module today.",
    time: "10:31 AM",
    isCurrentUser: true,
  },
  {
    id: "3",
    sender: "Amit Patel",
    message: "The database schema is ready. Check the shared artifacts for the ER diagram.",
    time: "10:45 AM",
    isCurrentUser: false,
  },
  {
    id: "4",
    sender: "Priya Singh",
    message: "I'll handle the authentication service. Should we use JWT or OAuth2?",
    time: "11:02 AM",
    isCurrentUser: false,
  },
]

const INITIAL_FILES: SharedFile[] = [
  { id: "1", name: "Project_Synopsis.pdf", uploadedBy: "Admin", type: "pdf", date: "May 20, 2026" },
  { id: "2", name: "System_Architecture_v1.png", uploadedBy: "Rahul Sharma", type: "image", date: "May 22, 2026" },
]

export function CollaborationHub() {
  const [viewContext, setViewContext] = useState<"admin" | "student">("admin")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStudents, setSelectedStudents] = useState<string[]>([])
  const [projectTitle, setProjectTitle] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [isGroupCreated, setIsGroupCreated] = useState(false)
  const [showToast, setShowToast] = useState(false)
  
  // Student workspace state
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES)
  const [newMessage, setNewMessage] = useState("")
  const [sharedFiles, setSharedFiles] = useState<SharedFile[]>(INITIAL_FILES)
  const chatEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const filteredStudents = DUMMY_STUDENTS.filter((student) => {
    if (!searchQuery) return true
    const query = searchQuery.toLowerCase()
    return (
      student.name.toLowerCase().includes(query) ||
      student.stack.some((tech) => tech.toLowerCase().includes(query))
    )
  })

  const handleStudentToggle = (studentId: string) => {
    setSelectedStudents((prev) =>
      prev.includes(studentId)
        ? prev.filter((id) => id !== studentId)
        : [...prev, studentId]
    )
  }

  const handleCreateGroup = () => {
    if (!projectTitle.trim() || selectedStudents.length === 0) return
    
    setIsCreating(true)
    setTimeout(() => {
      setIsCreating(false)
      setIsDialogOpen(false)
      setIsGroupCreated(true)
      setShowToast(true)
      setTimeout(() => setShowToast(false), 4000)
    }, 1000)
  }

  const handleSendMessage = () => {
    if (!newMessage.trim()) return
    
    const message: ChatMessage = {
      id: Date.now().toString(),
      sender: "Vaishnavi Dhavan",
      message: newMessage,
      time: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true }),
      isCurrentUser: true,
    }
    
    setMessages((prev) => [...prev, message])
    setNewMessage("")
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    
    const newFile: SharedFile = {
      id: Date.now().toString(),
      name: file.name,
      uploadedBy: "Vaishnavi Dhavan",
      type: file.name.endsWith(".pdf") ? "pdf" : file.name.match(/\.(png|jpg|jpeg|gif)$/i) ? "image" : "zip",
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    }
    
    setSharedFiles((prev) => [...prev, newFile])
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const getFileIcon = (type: SharedFile["type"]) => {
    switch (type) {
      case "pdf":
        return <FileText className="h-5 w-5 text-red-400" />
      case "image":
        return <ImageIcon className="h-5 w-5 text-blue-400" />
      default:
        return <FolderOpen className="h-5 w-5 text-amber-400" />
    }
  }

  return (
    <Card className="border-zinc-800/80 bg-zinc-900/30 backdrop-blur-sm">
      <CardHeader className="border-b border-zinc-800/60 pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-xl font-semibold text-zinc-100">
              Project Group Builder & Collaboration Hub
            </CardTitle>
            <p className="mt-1 text-sm text-zinc-500">
              Admin-controlled team formation and workspace management
            </p>
          </div>
          
          {/* View Context Toggle */}
          <div className="flex items-center gap-2 rounded-lg bg-zinc-800/50 p-1">
            <span className="px-2 text-xs text-zinc-500">Switch View Context:</span>
            <Button
              variant={viewContext === "admin" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewContext("admin")}
              className={viewContext === "admin" 
                ? "bg-zinc-700 text-zinc-100 hover:bg-zinc-600" 
                : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
              }
            >
              <Key className="mr-1.5 h-3.5 w-3.5" />
              Admin/Faculty
            </Button>
            <Button
              variant={viewContext === "student" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewContext("student")}
              className={viewContext === "student" 
                ? "bg-zinc-700 text-zinc-100 hover:bg-zinc-600" 
                : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
              }
            >
              <User className="mr-1.5 h-3.5 w-3.5" />
              Student Workspace
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-6">
        {viewContext === "admin" ? (
          /* Admin Panel */
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium text-zinc-100">
                  Project Team Architect Control Center
                </h3>
                <p className="text-sm text-zinc-500">
                  Search verified profiles and assemble final-year project teams.
                </p>
              </div>
              {isGroupCreated && (
                <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                  <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
                  Group Configured
                </Badge>
              )}
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <Input
                placeholder="Search student profiles by tech-stack (e.g., React, Python)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border-zinc-800 bg-zinc-900/50 pl-10 text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-700 focus:ring-zinc-700"
                disabled={isGroupCreated}
              />
            </div>

            {/* Student Profile Cards Grid */}
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredStudents.map((student) => (
                <div
                  key={student.id}
                  className={`group relative rounded-lg border p-4 transition-all duration-200 ${
                    isGroupCreated
                      ? "border-zinc-800/50 bg-zinc-900/20 opacity-60"
                      : selectedStudents.includes(student.id)
                      ? "border-emerald-500/50 bg-emerald-500/10"
                      : "border-zinc-800/60 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-800/40"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 text-sm font-medium text-zinc-300">
                      {student.avatar}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-zinc-100">{student.name}</h4>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {student.stack.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="bg-zinc-800/80 text-xs text-zinc-400 hover:bg-zinc-700"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    {!isGroupCreated && (
                      <Checkbox
                        checked={selectedStudents.includes(student.id)}
                        onCheckedChange={() => handleStudentToggle(student.id)}
                        className="border-zinc-700 data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Create Group Button */}
            <Button
              onClick={() => setIsDialogOpen(true)}
              disabled={isGroupCreated || selectedStudents.length === 0}
              className="w-full bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-50"
            >
              <Users className="mr-2 h-4 w-4" />
              Create Group & Assign Members
            </Button>
          </div>
        ) : (
          /* Student Workspace */
          <div className="space-y-4">
            {/* Active Group Header */}
            <div className="flex items-center gap-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20">
                <Users className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-medium text-zinc-100">
                  Project Team #24: Distributed Microservices Engine
                </h3>
                <p className="text-sm text-zinc-500">
                  4 members active | Created by Admin
                </p>
              </div>
            </div>

            {/* Split Workspace */}
            <div className="grid gap-4 lg:grid-cols-2">
              {/* Left: Live Chat */}
              <div className="flex flex-col rounded-lg border border-zinc-800/60 bg-zinc-900/40">
                <div className="flex items-center gap-2 border-b border-zinc-800/60 p-3">
                  <MessageSquare className="h-4 w-4 text-blue-400" />
                  <span className="text-sm font-medium text-zinc-200">Secure Live Chat</span>
                </div>
                
                <div className="flex-1 space-y-3 overflow-y-auto p-4" style={{ maxHeight: "320px" }}>
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.isCurrentUser ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg px-3 py-2 ${
                          msg.isCurrentUser
                            ? "bg-blue-600/80 text-white"
                            : "bg-zinc-800/80 text-zinc-200"
                        }`}
                      >
                        {!msg.isCurrentUser && (
                          <p className="mb-1 text-xs font-medium text-zinc-400">{msg.sender}</p>
                        )}
                        <p className="text-sm">{msg.message}</p>
                        <p className={`mt-1 text-xs ${msg.isCurrentUser ? "text-blue-200" : "text-zinc-500"}`}>
                          {msg.time}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>

                <div className="flex gap-2 border-t border-zinc-800/60 p-3">
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                    className="border-zinc-700 bg-zinc-800/50 text-zinc-100 placeholder:text-zinc-600"
                  />
                  <Button
                    onClick={handleSendMessage}
                    size="icon"
                    className="bg-blue-600 hover:bg-blue-500"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Right: File Sharing */}
              <div className="flex flex-col rounded-lg border border-zinc-800/60 bg-zinc-900/40">
                <div className="flex items-center gap-2 border-b border-zinc-800/60 p-3">
                  <FolderOpen className="h-4 w-4 text-amber-400" />
                  <span className="text-sm font-medium text-zinc-200">Shared Project Artifacts</span>
                </div>

                <div className="flex-1 space-y-2 p-4" style={{ maxHeight: "240px", overflowY: "auto" }}>
                  {sharedFiles.map((file) => (
                    <div
                      key={file.id}
                      className="flex items-center justify-between rounded-lg border border-zinc-800/50 bg-zinc-800/30 p-3 transition-colors hover:bg-zinc-800/50"
                    >
                      <div className="flex items-center gap-3">
                        {getFileIcon(file.type)}
                        <div>
                          <p className="text-sm font-medium text-zinc-200">{file.name}</p>
                          <p className="text-xs text-zinc-500">
                            Uploaded by {file.uploadedBy} | {file.date}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-zinc-400 hover:text-zinc-100"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>

                <div className="border-t border-zinc-800/60 p-3">
                  <label
                    htmlFor="file-upload"
                    className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-zinc-700/50 bg-zinc-800/30 p-4 transition-colors hover:border-zinc-600 hover:bg-zinc-800/50"
                  >
                    <Upload className="mb-2 h-6 w-6 text-zinc-500" />
                    <span className="text-sm text-zinc-400">
                      Drag and drop or click to upload project code zip / reports
                    </span>
                    <input
                      id="file-upload"
                      ref={fileInputRef}
                      type="file"
                      className="hidden"
                      onChange={handleFileUpload}
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>

      {/* Create Group Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="border-zinc-800 bg-zinc-900 text-zinc-100 sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create Project Group</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="project-title" className="text-zinc-300">
                Project Title
              </Label>
              <Input
                id="project-title"
                placeholder="Enter project title..."
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                className="border-zinc-700 bg-zinc-800/50 text-zinc-100"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-300">Selected Members</Label>
              <div className="space-y-2">
                {selectedStudents.map((id) => {
                  const student = DUMMY_STUDENTS.find((s) => s.id === id)
                  if (!student) return null
                  return (
                    <div
                      key={id}
                      className="flex items-center gap-2 rounded-md bg-zinc-800/50 p-2"
                    >
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-700 text-xs font-medium text-zinc-300">
                        {student.avatar}
                      </div>
                      <span className="text-sm text-zinc-300">{student.name}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setIsDialogOpen(false)}
              className="text-zinc-400 hover:text-zinc-100"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateGroup}
              disabled={!projectTitle.trim() || isCreating}
              className="bg-emerald-600 text-white hover:bg-emerald-500"
            >
              {isCreating ? (
                <>
                  <Spinner className="mr-2 h-4 w-4" />
                  Creating...
                </>
              ) : (
                "Create Group"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Success Toast */}
      {showToast && (
        <div className="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom-4 fade-in duration-300">
          <div className="flex items-center gap-3 rounded-lg border border-emerald-500/30 bg-emerald-500/20 px-4 py-3 shadow-lg backdrop-blur-sm">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            <span className="text-sm font-medium text-emerald-100">
              Project Group Formed and Access Keys Dispatched!
            </span>
          </div>
        </div>
      )}
    </Card>
  )
}
