import Image from "next/image"
import Link from "next/link"
import { FileText, Github, Linkedin, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function AboutPage() {
  const education = [
    {
      degree: "Master of Science in Cybersecurity",
      institution: "Tech University",
      year: "2021 - 2023",
      description:
        "Specialized in network security and ethical hacking. Completed thesis on advanced threat detection systems.",
    },
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "State University",
      year: "2017 - 2021",
      description: "Focused on software engineering and web development. Graduated with honors.",
    },
    {
      degree: "Web Development Bootcamp",
      institution: "Code Academy",
      year: "2020",
      description: "Intensive 12-week program covering full-stack web development technologies.",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12">
          <div className="md:w-1/3">
            <div className="relative w-64 h-64 rounded-lg overflow-hidden">
              <Image src="/placeholder.svg?height=256&width=256" alt="Jeevesh Pandey" fill className="object-cover" />
            </div>
          </div>

          <div className="md:w-2/3">
            <h1 className="text-4xl font-bold mb-4">About Me</h1>
            <div className="space-y-4 text-lg">
              <p>
                Hello! I'm Jeevesh Pandey, a passionate Cybersecurity and Full-Stack Developer with a strong focus on
                building secure, scalable web applications. With a background in computer science and specialized
                training in cybersecurity, I bring a unique perspective to development that prioritizes both
                functionality and security.
              </p>
              <p>
                My journey in tech began during my undergraduate studies, where I discovered my passion for coding and
                problem-solving. Since then, I've worked on various projects, from e-commerce platforms to security
                tools, always striving to create solutions that are not only efficient but also secure and
                user-friendly.
              </p>
              <p>
                When I'm not coding, you can find me participating in hackathons, contributing to open-source projects,
                or exploring the latest advancements in cybersecurity. I'm always eager to learn new technologies and
                methodologies to enhance my skills and deliver better solutions.
              </p>
            </div>
          </div>
        </div>

        {/* Education Timeline */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-8">Education</h2>
          <div className="space-y-6">
            {education.map((item, index) => (
              <Card key={index} className="border-l-4 border-l-primary">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold">{item.degree}</h3>
                    <span className="text-sm bg-muted px-2 py-1 rounded">{item.year}</span>
                  </div>
                  <p className="text-muted-foreground mb-2">{item.institution}</p>
                  <p>{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Personal Links */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Connect With Me</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button asChild variant="outline" className="h-16 justify-start gap-3">
              <Link href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <FileText className="h-5 w-5" />
                <div className="text-left">
                  <div className="font-semibold">Resume</div>
                  <div className="text-xs text-muted-foreground">Download PDF</div>
                </div>
              </Link>
            </Button>

            <Button asChild variant="outline" className="h-16 justify-start gap-3">
              <Link href="https://github.com/alexdev" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" />
                <div className="text-left">
                  <div className="font-semibold">GitHub</div>
                  <div className="text-xs text-muted-foreground">View my repositories</div>
                </div>
              </Link>
            </Button>

            <Button asChild variant="outline" className="h-16 justify-start gap-3">
              <Link href="https://linkedin.com/in/alextaylor" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5" />
                <div className="text-left">
                  <div className="font-semibold">LinkedIn</div>
                  <div className="text-xs text-muted-foreground">Connect professionally</div>
                </div>
              </Link>
            </Button>

            <Button asChild variant="outline" className="h-16 justify-start gap-3">
              <Link href="https://dev.to/alextaylor" target="_blank" rel="noopener noreferrer">
                <BookOpen className="h-5 w-5" />
                <div className="text-left">
                  <div className="font-semibold">Blog</div>
                  <div className="text-xs text-muted-foreground">Read my articles</div>
                </div>
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
