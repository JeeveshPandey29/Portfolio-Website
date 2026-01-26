import { Code, Database, FileJson, Globe, Cpu, Server, Braces, FileCode } from "lucide-react"

interface LanguageBadgeProps {
  name: string
  icon: string
}

export default function LanguageBadge({ name, icon }: LanguageBadgeProps) {
  const getIcon = () => {
    switch (icon.toLowerCase()) {
      case "html5":
        return <Globe className="h-6 w-6" />
      case "css3":
        return <FileCode className="h-6 w-6" />
      case "javascript":
        return <Braces className="h-6 w-6" />
      case "python":
        return <Code className="h-6 w-6" />
      case "database":
        return <Database className="h-6 w-6" />
      case "react":
        return <Cpu className="h-6 w-6" />
      case "node":
        return <Server className="h-6 w-6" />
      case "json":
        return <FileJson className="h-6 w-6" />
      default:
        return <Code className="h-6 w-6" />
    }
  }

  return (
    <div className="flex flex-col items-center justify-center p-4 border rounded-lg hover:border-primary transition-colors">
      <div className="mb-2 text-primary">{getIcon()}</div>
      <span className="text-sm font-medium">{name}</span>
    </div>
  )
}
