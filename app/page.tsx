import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Mail, Github, Linkedin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import LanguageBadge from "@/components/language-badge"
import TestimonialCard from "@/components/testimonial-card"
import ExperienceCard from "@/components/experience-card"

export default function Home() {
  const languages = [
    { name: "HTML", icon: "html5" },
    { name: "CSS", icon: "css3" },
    { name: "JavaScript", icon: "javascript" },
    { name: "Python", icon: "python" },
    { name: "SQL", icon: "database" },
    { name: "React", icon: "react" },
  ]

  const workExperiences = [
    {
      role: "Frontend Developer Intern",
      company: "Tech Solutions Inc.",
      duration: "Jan 2023 - Jun 2023",
      description:
        "Developed responsive web applications using React and implemented UI/UX designs. Collaborated with the design team to create intuitive user interfaces.",
    },
    {
      role: "Freelance Web Developer",
      company: "Self-employed",
      duration: "Jul 2022 - Present",
      description:
        "Built custom websites for small businesses and startups. Focused on creating responsive, accessible, and performant web experiences.",
    },
  ]

  const communityExperiences = [
    {
      role: "Open Source Contributor",
      organization: "GitHub Community",
      duration: "Mar 2022 - Present",
      description: "Contributed to various open-source projects, focusing on frontend improvements and documentation.",
    },
    {
      role: "Hackathon Participant",
      organization: "Various Tech Events",
      duration: "2021 - Present",
      description: "Participated in multiple hackathons, winning 2nd place in the University Tech Challenge 2022.",
    },
  ]

  const testimonials = [
    {
      quote: "One of the most dedicated developers I've worked with. Always delivers high-quality work on time.",
      name: "Sarah Johnson",
      title: "Project Manager, Tech Solutions Inc.",
      image: "/placeholder.svg?height=50&width=50",
    },
    {
      quote:
        "Exceptional problem-solving skills and a great team player. Highly recommended for any web development project.",
      name: "Michael Chen",
      title: "Senior Developer, WebCraft",
      image: "/placeholder.svg?height=50&width=50",
    },
    {
      quote: "Brings creativity and technical expertise to every project. A pleasure to work with!",
      name: "Emma Rodriguez",
      title: "UI/UX Designer, DesignHub",
      image: "/placeholder.svg?height=50&width=50",
    },
  ]

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between py-12 gap-8">
        <div className="md:w-2/3">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Hi, I'm <span className="text-primary">Jeevesh Pandey</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">Cybersecurity & Full-Stack Developer</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Passionate about creating secure, scalable web applications and solving complex problems. With expertise in
            both frontend and backend technologies, I build comprehensive solutions that prioritize security and user
            experience.
          </p>
          <div className="flex gap-4">
            <Button asChild>
              <Link href="/projects">
                View Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/about">About Me</Link>
            </Button>
          </div>
        </div>
        <div className="md:w-1/3 flex justify-center">
          <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-primary">
            <Image
              src="/placeholder.svg?height=256&width=256"
              alt="Jeevesh Pandey"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Languages Section */}
      <section className="py-12">
        <h2 className="text-3xl font-bold mb-8 text-center">Languages & Technologies</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {languages.map((language) => (
            <LanguageBadge key={language.name} name={language.name} icon={language.icon} />
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-12">
        <h2 className="text-3xl font-bold mb-8">Experience</h2>

        {/* Work Experience */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold mb-6">Work Experience</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {workExperiences.map((exp, index) => (
              <ExperienceCard
                key={index}
                role={exp.role}
                organization={exp.company}
                duration={exp.duration}
                description={exp.description}
              />
            ))}
          </div>
        </div>

        {/* Community Experience */}
        <div>
          <h3 className="text-2xl font-semibold mb-6">Community Experience</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {communityExperiences.map((exp, index) => (
              <ExperienceCard
                key={index}
                role={exp.role}
                organization={exp.organization}
                duration={exp.duration}
                description={exp.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12">
        <h2 className="text-3xl font-bold mb-8 text-center">Testimonials</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              name={testimonial.name}
              title={testimonial.title}
              image={testimonial.image}
            />
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12">
        <h2 className="text-3xl font-bold mb-8 text-center">Get In Touch</h2>
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          <Link
            href="mailto:alex@example.com"
            className="flex items-center gap-2 text-lg hover:text-primary transition-colors"
          >
            <Mail className="h-5 w-5" /> alex@example.com
          </Link>
          <Link
            href="https://github.com/alexdev"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-lg hover:text-primary transition-colors"
          >
            <Github className="h-5 w-5" /> GitHub
          </Link>
          <Link
            href="https://linkedin.com/in/alextaylor"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-lg hover:text-primary transition-colors"
          >
            <Linkedin className="h-5 w-5" /> LinkedIn
          </Link>
          <Link href="tel:+1234567890" className="flex items-center gap-2 text-lg hover:text-primary transition-colors">
            <Phone className="h-5 w-5" /> (123) 456-7890
          </Link>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardContent className="pt-6">
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Name
                  </label>
                  <input id="name" type="text" className="w-full p-2 border rounded-md" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="w-full p-2 border rounded-md"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full p-2 border rounded-md"
                  placeholder="Your message here..."
                />
              </div>
              <Button type="submit" className="w-full">
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>
    </main>
  )
}
