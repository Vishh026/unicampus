"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Plus } from "lucide-react"

const initialSkills = [
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "MongoDB",
  "TypeScript",
  "PostgreSQL",
  "Git",
]

export function SkillsHub() {
  const [skills, setSkills] = useState<string[]>(initialSkills)
  const [newSkill, setNewSkill] = useState("")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const addSkill = () => {
    const trimmedSkill = newSkill.trim()
    if (trimmedSkill && !skills.includes(trimmedSkill)) {
      setSkills([...skills, trimmedSkill])
      setNewSkill("")
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addSkill()
    }
  }

  return (
    <Card
      className={`border-zinc-800/80 bg-zinc-900/30 backdrop-blur-sm transition-all duration-500 delay-100 ${
        mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-zinc-100">
          Verified Tech Stack
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Skills Grid */}
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <Badge
              key={skill}
              variant="secondary"
              className={`border-zinc-700/50 bg-zinc-800/50 px-3 py-1.5 text-sm text-zinc-300 transition-all duration-300 hover:bg-zinc-700/50 hover:text-zinc-100 ${
                mounted
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              }`}
              style={{
                transitionDelay: mounted ? `${index * 50}ms` : "0ms",
              }}
            >
              {skill}
            </Badge>
          ))}
        </div>

        {/* Add Skill Form */}
        <div className="flex gap-2 pt-2">
          <Input
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Add skill..."
            className="flex-1 border-zinc-700/50 bg-zinc-800/50 text-zinc-100 placeholder:text-zinc-500 focus-visible:ring-zinc-600"
          />
          <Button
            onClick={addSkill}
            size="sm"
            disabled={!newSkill.trim()}
            className="bg-zinc-100 px-4 text-zinc-900 hover:bg-zinc-200 disabled:opacity-40"
          >
            <Plus className="mr-1.5 h-4 w-4" />
            Add Skill
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
