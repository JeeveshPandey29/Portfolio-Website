import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

interface TestimonialCardProps {
  quote: string
  name: string
  title: string
  image: string
}

export default function TestimonialCard({ quote, name, title, image }: TestimonialCardProps) {
  return (
    <Card className="h-full">
      <CardContent className="pt-6 flex flex-col h-full">
        <div className="text-primary mb-4">
          <Quote className="h-6 w-6" />
        </div>
        <p className="text-muted-foreground mb-6 flex-grow">"{quote}"</p>
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 rounded-full overflow-hidden">
            <Image src={image || "/placeholder.svg"} alt={name} fill className="object-cover" />
          </div>
          <div>
            <p className="font-medium">{name}</p>
            <p className="text-xs text-muted-foreground">{title}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
