"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Globe, Pencil, Check, X } from "lucide-react"

export function ProfileCard() {
  const [isEditing, setIsEditing] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [profile, setProfile] = useState({
    name: "Vaishnavi Dhavan",
    bio: "Passionate about building scalable web applications and exploring the intersection of AI and user experience. Currently pursuing Computer Science while creating impactful digital solutions.",
  })
  const [editedProfile, setEditedProfile] = useState(profile)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleSave = () => {
    setProfile(editedProfile)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditedProfile(profile)
    setIsEditing(false)
  }

  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  return (
    <Card
      className={`border-zinc-800/80 bg-zinc-900/30 backdrop-blur-sm transition-all duration-500 ${
        mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      <CardContent className="p-6">
        {/* Avatar */}
        <div className="mb-6 flex justify-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 ring-2 ring-zinc-700/50">
            <span className="text-2xl font-bold text-zinc-200">{initials}</span>
          </div>
        </div>

        {/* Profile Info */}
        <div className="space-y-4 text-center">
          {isEditing ? (
            <div className="space-y-4">
              <Input
                value={editedProfile.name}
                onChange={(e) =>
                  setEditedProfile({ ...editedProfile, name: e.target.value })
                }
                className="border-zinc-700/50 bg-zinc-800/50 text-center text-lg font-semibold text-zinc-100"
                placeholder="Your Name"
              />
              <Textarea
                value={editedProfile.bio}
                onChange={(e) =>
                  setEditedProfile({ ...editedProfile, bio: e.target.value })
                }
                className="border-zinc-700/50 bg-zinc-800/50 text-sm text-zinc-400 resize-none"
                rows={4}
                placeholder="Your bio..."
              />
              <div className="flex justify-center gap-2">
                <Button
                  size="sm"
                  onClick={handleSave}
                  className="bg-zinc-100 text-zinc-900 hover:bg-zinc-200"
                >
                  <Check className="mr-1.5 h-3.5 w-3.5" />
                  Save
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleCancel}
                  className="border-zinc-700/50 bg-transparent text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
                >
                  <X className="mr-1.5 h-3.5 w-3.5" />
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div>
                <h1 className="text-xl font-bold text-zinc-100 text-balance">
                  {profile.name}
                </h1>
                <Badge
                  variant="secondary"
                  className="mt-2 border-zinc-700/50 bg-zinc-800/50 text-zinc-400"
                >
                  Student Developer
                </Badge>
              </div>
              <p className="text-sm leading-relaxed text-zinc-400 text-pretty">
                {profile.bio}
              </p>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setIsEditing(true)}
                className="border-zinc-700/50 bg-transparent text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
              >
                <Pencil className="mr-1.5 h-3.5 w-3.5" />
                Edit Bio
              </Button>
            </>
          )}
        </div>

        {/* Social Links */}
        <div className="mt-6 flex justify-center gap-3">
          <Button
            size="icon"
            variant="outline"
            className="h-10 w-10 border-zinc-700/50 bg-transparent text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
            asChild
          >
            <Link
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
            >
              <Github className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            size="icon"
            variant="outline"
            className="h-10 w-10 border-zinc-700/50 bg-transparent text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
            asChild
          >
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            size="icon"
            variant="outline"
            className="h-10 w-10 border-zinc-700/50 bg-transparent text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
            asChild
          >
            <Link
              href="https://portfolio.dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Personal Portfolio"
            >
              <Globe className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
