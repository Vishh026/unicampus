"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ExternalLink } from "lucide-react"

type ProjectCategory = "all" | "web" | "ai"

interface Project {
  id: string
  title: string
  description: string
  category: "web" | "ai"
  languages: { name: string; color: string }[]
  repoUrl: string
}

const projects: Project[] = [
  {
    id: "1",
    title: "MERN Distributed Marketplace",
    description:
      "A full-stack e-commerce platform built with the MERN stack featuring real-time inventory management and distributed microservices architecture.",
    category: "web",
    languages: [
      { name: "JavaScript", color: "#f7df1e" },
      { name: "TypeScript", color: "#3178c6" },
    ],
    repoUrl: "https://github.com",
  },
  {
    id: "2",
    title: "Automated n8n Lead Agent",
    description:
      "An intelligent automation workflow that captures, qualifies, and nurtures leads using AI-powered decision trees and multi-channel outreach.",
    category: "ai",
    languages: [
      { name: "TypeScript", color: "#3178c6" },
      { name: "Python", color: "#3776ab" },
    ],
    repoUrl: "https://github.com",
  },
  {
    id: "3",
    title: "High-Performance YouTube Clone",
    description:
      "A video streaming platform clone with optimized video delivery, real-time comments, and recommendation algorithms for personalized content.",
    category: "web",
    languages: [
      { name: "TypeScript", color: "#3178c6" },
      { name: "Go", color: "#00add8" },
    ],
    repoUrl: "https://github.com",
  },
]

export function ProjectGrid() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <Card
      className={`border-zinc-800/80 bg-zinc-900/30 backdrop-blur-sm transition-all duration-500 delay-200 ${
        mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-lg font-semibold text-zinc-100">
            Project Repository
          </CardTitle>
          <Tabs
            value={activeCategory}
            onValueChange={(v) => setActiveCategory(v as ProjectCategory)}
          >
            <TabsList className="h-9 bg-zinc-800/50 p-1">
              <TabsTrigger
                value="all"
                className="px-3 text-xs data-[state=active]:bg-zinc-700 data-[state=active]:text-zinc-100"
              >
                All Projects
              </TabsTrigger>
              <TabsTrigger
                value="web"
                className="px-3 text-xs data-[state=active]:bg-zinc-700 data-[state=active]:text-zinc-100"
              >
                <span className="mr-1">🌐</span> Web Apps
              </TabsTrigger>
              <TabsTrigger
                value="ai"
                className="px-3 text-xs data-[state=active]:bg-zinc-700 data-[state=active]:text-zinc-100"
              >
                <span className="mr-1">🤖</span> AI/ML
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              mounted={mounted}
            />
          ))}
        </div>
        {filteredProjects.length === 0 && (
          <div className="flex h-32 items-center justify-center text-sm text-zinc-500">
            No projects found in this category.
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function ProjectCard({
  project,
  index,
  mounted,
}: {
  project: Project
  index: number
  mounted: boolean
}) {
  return (
    <div
      className={`group rounded-lg border border-zinc-800/80 bg-zinc-800/30 p-4 transition-all duration-300 hover:border-zinc-700/80 hover:bg-zinc-800/50 ${
        mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
      style={{
        transitionDelay: mounted ? `${300 + index * 100}ms` : "0ms",
      }}
    >
      <div className="space-y-3">
        {/* Title */}
        <h3 className="font-semibold text-zinc-100 text-balance">
          {project.title}
        </h3>

        {/* Description */}
        <p className="line-clamp-2 text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>

        {/* Languages & Link */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-3">
            {project.languages.map((lang) => (
              <div key={lang.name} className="flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: lang.color }}
                  aria-hidden="true"
                />
                <span className="text-xs text-zinc-500">{lang.name}</span>
              </div>
            ))}
          </div>
          <Button
            size="sm"
            variant="ghost"
            className="h-8 px-3 text-xs text-zinc-400 hover:bg-zinc-700/50 hover:text-zinc-100"
            asChild
          >
            <Link
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} repository`}
            >
              View Repository
              <ExternalLink className="ml-1.5 h-3 w-3" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
