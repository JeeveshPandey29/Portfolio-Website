"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"

interface Certificate {
  id: number
  title: string
  organization: string
  issueDate: string
  image: string
  linkedInLink?: string
}

export default function CertificatesPage() {
  const certificates: Certificate[] = [
    {
      id: 1,
      title: "Certified Ethical Hacker (CEH)",
      organization: "EC-Council",
      issueDate: "June 2023",
      image: "/placeholder.svg?height=600&width=800",
      linkedInLink: "https://linkedin.com/in/alextaylor/detail/certificate/1",
    },
    {
      id: 2,
      title: "AWS Certified Solutions Architect",
      organization: "Amazon Web Services",
      issueDate: "March 2023",
      image: "/placeholder.svg?height=600&width=800",
      linkedInLink: "https://linkedin.com/in/alextaylor/detail/certificate/2",
    },
    {
      id: 3,
      title: "Full-Stack Web Development",
      organization: "Udemy",
      issueDate: "December 2022",
      image: "/placeholder.svg?height=600&width=800",
    },
    {
      id: 4,
      title: "React Advanced Concepts",
      organization: "Frontend Masters",
      issueDate: "October 2022",
      image: "/placeholder.svg?height=600&width=800",
      linkedInLink: "https://linkedin.com/in/alextaylor/detail/certificate/4",
    },
    {
      id: 5,
      title: "Python for Data Science",
      organization: "DataCamp",
      issueDate: "August 2022",
      image: "/placeholder.svg?height=600&width=800",
    },
    {
      id: 6,
      title: "Cybersecurity Fundamentals",
      organization: "Coursera",
      issueDate: "May 2022",
      image: "/placeholder.svg?height=600&width=800",
      linkedInLink: "https://linkedin.com/in/alextaylor/detail/certificate/6",
    },
  ]

  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null)

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">My Certificates</h1>

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {certificates.map((certificate) => (
          <Card key={certificate.id} className="overflow-hidden">
            <div className="relative h-48 cursor-pointer" onClick={() => setSelectedCertificate(certificate)}>
              <Image
                src={certificate.image || "/placeholder.svg"}
                alt={certificate.title}
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <CardContent className="pt-6">
              <h3 className="text-xl font-semibold mb-2">{certificate.title}</h3>
              <p className="text-muted-foreground mb-1">{certificate.organization}</p>
              <p className="text-sm text-muted-foreground">Issued: {certificate.issueDate}</p>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button onClick={() => setSelectedCertificate(certificate)}>View Certificate</Button>
              {certificate.linkedInLink && (
                <Button variant="outline" asChild>
                  <Link href={certificate.linkedInLink} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </Link>
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Certificate Modal */}
      {selectedCertificate && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto">
            <div className="p-4 flex justify-between items-center border-b">
              <h3 className="text-xl font-semibold">{selectedCertificate.title}</h3>
              <Button variant="ghost" size="icon" onClick={() => setSelectedCertificate(null)} aria-label="Close">
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="p-4">
              <div className="relative h-[60vh]">
                <Image
                  src={selectedCertificate.image || "/placeholder.svg"}
                  alt={selectedCertificate.title}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="mt-4">
                <p className="font-medium">{selectedCertificate.organization}</p>
                <p className="text-sm text-muted-foreground">Issued: {selectedCertificate.issueDate}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
