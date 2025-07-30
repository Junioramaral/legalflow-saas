import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, AlertTriangle } from "lucide-react"

const upcomingDeadlines = [
  {
    id: "1",
    type: "Contestação",
    process: "5001234-56.2024.8.26.0100",
    client: "João Silva",
    dueDate: "2024-01-15",
    daysRemaining: 2,
    priority: "high" as const,
  },
  {
    id: "2",
    type: "Recurso",
    process: "1002345-67.2024.8.26.0200", 
    client: "Maria Santos",
    dueDate: "2024-01-18",
    daysRemaining: 5,
    priority: "medium" as const,
  },
  {
    id: "3",
    type: "Manifestação",
    process: "2003456-78.2024.8.26.0300",
    client: "Empresa ABC Ltda",
    dueDate: "2024-01-22",
    daysRemaining: 9,
    priority: "low" as const,
  },
  {
    id: "4",
    type: "Audiência",
    process: "3004567-89.2024.8.26.0400",
    client: "Pedro Costa", 
    dueDate: "2024-01-20",
    daysRemaining: 7,
    priority: "medium" as const,
  },
]

const priorityConfig = {
  high: {
    icon: AlertTriangle,
    color: "text-red-600",
    bgColor: "bg-red-100",
    textColor: "text-red-800",
  },
  medium: {
    icon: Clock,
    color: "text-yellow-600", 
    bgColor: "bg-yellow-100",
    textColor: "text-yellow-800",
  },
  low: {
    icon: Clock,
    color: "text-green-600",
    bgColor: "bg-green-100", 
    textColor: "text-green-800",
  },
}

export function UpcomingDeadlines() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Prazos Próximos</CardTitle>
        <CardDescription>
          Prazos e audiências que vencem nos próximos dias
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {upcomingDeadlines.map((deadline) => {
            const config = priorityConfig[deadline.priority]
            const Icon = config.icon
            
            return (
              <div key={deadline.id} className="flex items-center justify-between border-b border-border pb-3 last:border-0">
                <div className="flex items-center space-x-3">
                  <Icon className={`h-4 w-4 ${config.color}`} />
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {deadline.type}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {deadline.client}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {deadline.process}
                    </p>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <Badge 
                    className={`${config.bgColor} ${config.textColor}`}
                    variant="secondary"
                  >
                    {deadline.daysRemaining} dias
                  </Badge>
                  <p className="text-xs text-muted-foreground">
                    {new Date(deadline.dueDate).toLocaleDateString('pt-BR')}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}