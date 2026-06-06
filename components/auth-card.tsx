"use client"

import * as React from "react"
import { useState } from "react"
import { X, Github, Building2, Globe, Sparkles, CheckCircle2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

type Role = "student" | "faculty" | "recruiter" | "tpo" | ""

type StoredUser = {
  fullName: string
  email: string
  password: string
  role: Role
  githubUrl?: string
  techStack?: string[]
  companyName?: string
  websiteUrl?: string
}

interface FormData {
  fullName: string
  email: string
  password: string
  role: Role
  githubUrl: string
  techStack: string[]
  companyName: string
  websiteUrl: string
}

interface AuthCardProps {
  onLoginSuccess?: (data: { name: string; role: string }) => void
}

export function AuthCard({ onLoginSuccess }: AuthCardProps) {
  const [activeTab, setActiveTab] = useState<"signin" | "signup">("signin") // Default to signin for testing
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    password: "",
    role: "student", // Set default role fallback string
    githubUrl: "",
    techStack: [],
    companyName: "",
    websiteUrl: "",
  })
  const [techInput, setTechInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [serverRole, setServerRole] = useState<Role | null>(null)
  const { toast } = useToast()

  const roleLabels: Record<Role, string> = {
    student: "Student",
    faculty: "College Faculty",
    recruiter: "Company Recruiter",
    tpo: "Training & Placement Officer (TPO)",
    "": "",
  }

  const getStoredUsers = (): StoredUser[] => {
    if (typeof window === "undefined") return []
    try {
      return JSON.parse(window.localStorage.getItem("unicampus-users") || "[]") as StoredUser[]
    } catch {
      return []
    }
  }

  const saveStoredUsers = (users: StoredUser[]) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("unicampus-users", JSON.stringify(users))
    }
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleRoleChange = (value: Role) => {
    setFormData((prev) => ({
      ...prev,
      role: value,
      githubUrl: "",
      techStack: [],
      companyName: "",
      websiteUrl: "",
    }))
  }

  const addTechTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && techInput.trim()) {
      e.preventDefault()
      if (!formData.techStack.includes(techInput.trim())) {
        setFormData((prev) => ({
          ...prev,
          techStack: [...prev.techStack, techInput.trim()],
        }))
      }
      setTechInput("")
    }
  }

  const removeTechTag = (tag: string) => {
    setFormData((prev) => ({
      ...prev,
      techStack: prev.techStack.filter((t) => t !== tag),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setIsLoggedIn(false)
    setServerRole(null)

    try {
      const email = formData.email.trim().toLowerCase()
      const password = formData.password.trim()
      const role = (formData.role || "student") as Role

      if (!email || !password) {
        throw new Error("Email and password are required to continue.")
      }

      if (activeTab === "signup") {
        if (!formData.fullName.trim()) {
          throw new Error("Please enter your full name to create an account.")
        }

        const users = getStoredUsers()
        const alreadyExists = users.some((user) => user.email.toLowerCase() === email)

        if (alreadyExists) {
          throw new Error("An account with this email already exists. Try signing in instead.")
        }

        const nextUser: StoredUser = {
          fullName: formData.fullName.trim(),
          email,
          password,
          role,
          githubUrl: formData.githubUrl,
          techStack: formData.techStack,
          companyName: formData.companyName,
          websiteUrl: formData.websiteUrl,
        }

        saveStoredUsers([...users, nextUser])

        setFormData((prev) => ({ ...prev, role }))
        setServerRole(role)
        setIsLoggedIn(true)
        setIsLoading(false)

        setTimeout(() => {
          onLoginSuccess?.({
            name: nextUser.fullName,
            role,
          })
        }, 800)
        return
      }

      const users = getStoredUsers()
      const matchedUser = users.find((user) => user.email.toLowerCase() === email && user.password === password)

      if (!matchedUser) {
        throw new Error("No matching account found. Create an account or check your credentials.")
      }

      const verifiedRole = matchedUser.role || role
      setFormData((prev) => ({ ...prev, role: verifiedRole }))
      setServerRole(verifiedRole)
      setIsLoggedIn(true)
      setIsLoading(false)

      setTimeout(() => {
        onLoginSuccess?.({
          name: matchedUser.fullName || matchedUser.email,
          role: verifiedRole,
        })
      }, 800)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Authentication handshake failure"
      setIsLoading(false)
      setIsLoggedIn(false)
      toast({
        title: activeTab === "signin" ? "Sign in failed" : "Registration failed",
        description: message,
        variant: "destructive",
      })
    }
  }

  return (
    <Card className="w-full max-w-md border-white/10 bg-slate-950/80 backdrop-blur-xl text-zinc-50 shadow-2xl shadow-indigo-500/10 relative overflow-hidden">
      {/* Success Overlay */}
      {isLoggedIn && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/95 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="text-center space-y-4 p-6">
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 animate-ping rounded-full bg-emerald-500/30" />
                <CheckCircle2 className="h-16 w-16 text-emerald-400 relative" />
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-zinc-50">
                {activeTab === "signin" ? "Welcome Back!" : "Account Registered!"}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Redirecting to Campus Dashboard as{" "}
                <span className="text-indigo-400 font-medium">
                  {roleLabels[(serverRole ?? formData.role) as Role] || "User"}
                </span>
                ...
              </p>
            </div>
            <div className="flex justify-center gap-1 pt-2">
              <span className="h-2 w-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:-0.3s]" />
              <span className="h-2 w-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:-0.15s]" />
              <span className="h-2 w-2 rounded-full bg-indigo-500 animate-bounce" />
            </div>
          </div>
        </div>
      )}

      <CardHeader className="space-y-1 pb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-indigo-400" />
          <CardTitle className="text-2xl font-semibold tracking-tight text-zinc-50">
            UniCampus Hub
          </CardTitle>
        </div>
        <CardDescription className="text-zinc-400">
          {activeTab === "signin"
            ? "Sign in to your account to continue"
            : "Create an account to get started"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as "signin" | "signup")}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-2 bg-slate-900/50 border border-white/5">
            <TabsTrigger
              value="signin"
              className="data-[state=active]:bg-indigo-500/20 data-[state=active]:text-indigo-300 text-zinc-400 transition-all duration-200"
            >
              Sign In
            </TabsTrigger>
            <TabsTrigger
              value="signup"
              className="data-[state=active]:bg-indigo-500/20 data-[state=active]:text-indigo-300 text-zinc-400 transition-all duration-200"
            >
              Sign Up
            </TabsTrigger>
          </TabsList>

          <form onSubmit={handleSubmit} className="mt-6">
            <TabsContent value="signin" className="mt-0 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signin-email" className="text-zinc-300 text-sm font-medium">
                  Email Address
                </Label>
                <Input
                  id="signin-email"
                  type="email"
                  placeholder="student@unicampus.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="border-white/10 bg-slate-900/50 text-zinc-50 placeholder:text-zinc-500 focus-visible:border-indigo-500 focus-visible:ring-indigo-500/30 transition-all duration-200"
                  required={activeTab === "signin"}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signin-password" className="text-zinc-300 text-sm font-medium">
                  Password
                </Label>
                <Input
                  id="signin-password"
                  type="password"
                  placeholder="Enter security password"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  className="border-white/10 bg-slate-900/50 text-zinc-50 placeholder:text-zinc-500 focus-visible:border-indigo-500 focus-visible:ring-indigo-500/30 transition-all duration-200"
                  required={activeTab === "signin"}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signin-role" className="text-zinc-300 text-sm font-medium">
                  Sign in context role allocation
                </Label>
                <Select
                  value={formData.role || "student"}
                  onValueChange={handleRoleChange}
                >
                  <SelectTrigger
                    id="signin-role"
                    className="w-full border-white/10 bg-slate-900/50 text-zinc-50 focus:border-indigo-500 focus:ring-indigo-500/30"
                  >
                    <SelectValue placeholder="Choose your role" />
                  </SelectTrigger>
                  <SelectContent className="border-white/10 bg-slate-900/95 backdrop-blur-xl">
                    <SelectItem value="student" className="text-zinc-50 focus:bg-indigo-500/20 focus:text-indigo-300">
                      Student
                    </SelectItem>
                    <SelectItem value="faculty" className="text-zinc-50 focus:bg-indigo-500/20 focus:text-indigo-300">
                      College Faculty
                    </SelectItem>
                    <SelectItem value="recruiter" className="text-zinc-50 focus:bg-indigo-500/20 focus:text-indigo-300">
                      Company Recruiter
                    </SelectItem>
                    <SelectItem value="tpo" className="text-zinc-50 focus:bg-indigo-500/20 focus:text-indigo-300">
                      Training & Placement Officer (TPO)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-medium transition-all duration-300 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40"
                disabled={isLoading}
              >
                {isLoading ? "Validating Session Tokens..." : "Sign In"}
              </Button>
            </TabsContent>

            <TabsContent value="signup" className="mt-0 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullname" className="text-zinc-300 text-sm font-medium">
                  Full Name
                </Label>
                <Input
                  id="fullname"
                  type="text"
                  placeholder="Vaishnavi Dhavan"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange("fullName", e.target.value)}
                  className="border-white/10 bg-slate-900/50 text-zinc-50 placeholder:text-zinc-500 focus-visible:border-indigo-500 focus-visible:ring-indigo-500/30 transition-all duration-200"
                  required={activeTab === "signup"}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-zinc-300 text-sm font-medium">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@domain.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="border-white/10 bg-slate-900/50 text-zinc-50 placeholder:text-zinc-500 focus-visible:border-indigo-500 focus-visible:ring-indigo-500/30 transition-all duration-200"
                  required={activeTab === "signup"}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-zinc-300 text-sm font-medium">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Create custom security code"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  className="border-white/10 bg-slate-900/50 text-zinc-50 placeholder:text-zinc-500 focus-visible:border-indigo-500 focus-visible:ring-indigo-500/30 transition-all duration-200"
                  required={activeTab === "signup"}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role" className="text-zinc-300 text-sm font-medium">
                  Select Profile Account Category Type
                </Label>
                <Select value={formData.role} onValueChange={handleRoleChange}>
                  <SelectTrigger
                    id="role"
                    className="w-full border-white/10 bg-slate-900/50 text-zinc-50 focus:border-indigo-500 focus:ring-indigo-500/30"
                  >
                    <SelectValue placeholder="Choose profile type" />
                  </SelectTrigger>
                  <SelectContent className="border-white/10 bg-slate-900/95 backdrop-blur-xl">
                    <SelectItem value="student" className="text-zinc-50 focus:bg-indigo-500/20 focus:text-indigo-300">Student</SelectItem>
                    <SelectItem value="faculty" className="text-zinc-50 focus:bg-indigo-500/20 focus:text-indigo-300">College Faculty</SelectItem>
                    <SelectItem value="recruiter" className="text-zinc-50 focus:bg-indigo-500/20 focus:text-indigo-300">Company Recruiter</SelectItem>
                    <SelectItem value="tpo" className="text-zinc-50 focus:bg-indigo-500/20 focus:text-indigo-300">Training & Placement Officer (TPO)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Student Parameter Configuration Fields */}
              <div className={cn("space-y-4 overflow-hidden transition-all duration-300", formData.role === "student" ? "max-h-96 opacity-100" : "max-h-0 opacity-0")}>
                <div className="space-y-2">
                  <Label htmlFor="github" className="text-zinc-300 text-sm font-medium flex items-center gap-2">
                    <Github className="h-4 w-4 text-emerald-400" /> GitHub Repo Link
                  </Label>
                  <Input
                    id="github"
                    type="url"
                    placeholder="https://github.com/profile"
                    value={formData.githubUrl}
                    onChange={(e) => handleInputChange("githubUrl", e.target.value)}
                    className="border-white/10 bg-slate-900/50 text-zinc-50 focus-visible:border-emerald-500 focus-visible:ring-emerald-500/30"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="techstack" className="text-zinc-300 text-sm font-medium">Framework Competencies</Label>
                  <Input
                    id="techstack"
                    type="text"
                    placeholder="Type skill tag and press Enter"
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    onKeyDown={addTechTag}
                    className="border-white/10 bg-slate-900/50 text-zinc-50 focus-visible:border-emerald-500 focus-visible:ring-emerald-500/30"
                  />
                  {formData.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {formData.techStack.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 cursor-pointer gap-1 pr-1.5 border border-emerald-500/30"
                          onClick={() => removeTechTag(tag)}
                        >
                          {tag} <X className="h-3 w-3" />
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Recruiter Parameter Configuration Fields */}
              <div className={cn("space-y-4 overflow-hidden transition-all duration-300", formData.role === "recruiter" ? "max-h-96 opacity-100" : "max-h-0 opacity-0")}>
                <div className="space-y-2">
                  <Label htmlFor="company" className="text-zinc-300 text-sm font-medium flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-emerald-400" /> Corporate Entity Title
                  </Label>
                  <Input
                    id="company"
                    type="text"
                    placeholder="Enterprise Title"
                    value={formData.companyName}
                    onChange={(e) => handleInputChange("companyName", e.target.value)}
                    className="border-white/10 bg-slate-900/50 text-zinc-50 focus-visible:border-emerald-500 focus-visible:ring-emerald-500/30"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website" className="text-zinc-300 text-sm font-medium flex items-center gap-2">
                    <Globe className="h-4 w-4 text-emerald-400" /> Production Domain Link
                  </Label>
                  <Input
                    id="website"
                    type="url"
                    placeholder="https://company.com"
                    value={formData.websiteUrl}
                    onChange={(e) => handleInputChange("websiteUrl", e.target.value)}
                    className="border-white/10 bg-slate-900/50 text-zinc-50 focus-visible:border-emerald-500 focus-visible:ring-emerald-500/30"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-medium transition-all duration-300 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40"
                disabled={isLoading}
              >
                {isLoading ? "Writing Record Matrix..." : "Register System Profile"}
              </Button>
            </TabsContent>
          </form>
        </Tabs>

        <p className="mt-6 text-center text-sm text-zinc-500">
          {activeTab === "signin" ? (
            <>
              {"Don't have an account? "}
              <button
                type="button"
                onClick={() => setActiveTab("signup")}
                className="text-indigo-400 hover:text-indigo-300 transition-colors font-medium"
              >
                Create one here
              </button>
            </>
          ) : (
            <>
              Already holding credential tokens?{" "}
              <button
                type="button"
                onClick={() => setActiveTab("signin")}
                className="text-indigo-400 hover:text-indigo-300 transition-colors font-medium"
              >
                Sign in here
              </button>
            </>
          )}
        </p>
      </CardContent>
    </Card>
  )
}