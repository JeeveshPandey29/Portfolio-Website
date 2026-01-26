"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import ProjectCard from "@/components/project-card"

export default function ProjectsPage() {
  const projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      description:
        "A full-stack e-commerce platform with user authentication, product management, and payment integration.",
      image: "/placeholder.svg?height=300&width=500",
      tags: ["Frontend", "Backend", "React"],
      techStack: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
      demoLink: "https://example.com/ecommerce",
      repoLink: "https://github.com/username/ecommerce",
    },
    {
      id: 2,
      title: "Cybersecurity Dashboard",
      description: "A dashboard for monitoring security threats and vulnerabilities in real-time.",
      image: "/placeholder.svg?height=300&width=500",
      tags: ["Cybersecurity", "Frontend", "Data Visualization"],
      techStack: ["React", "D3.js", "Python", "Flask", "PostgreSQL"],
      demoLink: "https://example.com/security-dashboard",
      repoLink: "https://github.com/username/security-dashboard",
    },
    {
      id: 3,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates and team features.",
      image: "/placeholder.svg?height=300&width=500",
      tags: ["Frontend", "Backend", "Mobile"],
      techStack: ["React Native", "Firebase", "Redux", "Node.js"],
      demoLink: "https://example.com/task-app",
      repoLink: "https://github.com/username/task-app",
    },
    {
      id: 4,
      title: "Personal Blog",
      description: "A blog built with Next.js and MDX for sharing technical articles and tutorials.",
      image: "/placeholder.svg?height=300&width=500",
      tags: ["Frontend", "Content"],
      techStack: ["Next.js", "MDX", "Tailwind CSS", "Vercel"],
      demoLink: "https://example.com/blog",
      repoLink: "https://github.com/username/blog",
    },
    {
      id: 5,
      title: "Weather Forecast App",
      description: "A weather application that provides real-time forecasts and historical weather data.",
      image: "/placeholder.svg?height=300&width=500",
      tags: ["Frontend", "API Integration"],
      techStack: ["React", "OpenWeather API", "Chart.js", "Tailwind CSS"],
      demoLink: "https://example.com/weather-app",
      repoLink: "https://github.com/username/weather-app",
    },
    {
      id: 6,
      title: "Network Security Scanner",
      description: "A tool for scanning networks and identifying potential security vulnerabilities.",
      image: "/placeholder.svg?height=300&width=500",
      tags: ["Cybersecurity", "Backend"],
      techStack: ["Python", "Flask", "Docker", "PostgreSQL"],
      demoLink: "https://example.com/security-scanner",
      repoLink: "https://github.com/username/security-scanner",
    },
  ]

  const allTags = [...new Set(projects.flatMap((project) => project.tags))]
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  const filteredProjects = selectedTag ? projects.filter((project) => project.tags.includes(selectedTag)) : projects

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">My Projects</h1>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        <Button
          variant={selectedTag === null ? "default" : "outline"}
          onClick={() => setSelectedTag(null)}
          className="mb-2"
        >
          All
        </Button>
        {allTags.map((tag) => (
          <Button
            key={tag}
            variant={selectedTag === tag ? "default" : "outline"}
            onClick={() => setSelectedTag(tag)}
            className="mb-2"
          >
            {tag}
          </Button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            image={project.image}
            tags={project.tags}
            techStack={project.techStack}
            demoLink={project.demoLink}
            repoLink={project.repoLink}
          />
        ))}
      </div>
    </div>
  )
}
