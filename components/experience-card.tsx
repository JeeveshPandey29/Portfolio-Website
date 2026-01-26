import { Card, CardContent } from "@/components/ui/card"
import { CalendarDays } from "lucide-react"

interface ExperienceCardProps {
  role: string
  organization: string
  duration: string
  description: string
}

export default function ExperienceCard({ role, organization, duration, description }: ExperienceCardProps) {
  return (
    <Card>
      <CardContent className="pt-6">
        <h4 className="text-xl font-semibold mb-1">{role}</h4>
        <p className="text-primary font-medium mb-2">{organization}</p>
        <div className="flex items-center text-sm text-muted-foreground mb-4">
          <CalendarDays className="h-4 w-4 mr-1" />
          <span>{duration}</span>
        </div>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  )
}
