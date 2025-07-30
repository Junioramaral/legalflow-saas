import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, FileText, Calendar, TrendingUp } from "lucide-react"

const statsData = [
  {
    title: "Total de Clientes",
    value: "245",
    icon: Users,
    change: "+12% este mês",
    changeType: "positive" as const,
  },
  {
    title: "Processos Ativos",
    value: "1,234",
    icon: FileText,
    change: "+8% este mês",
    changeType: "positive" as const,
  },
  {
    title: "Prazos Próximos",
    value: "18",
    icon: Calendar,
    change: "Próximos 7 dias",
    changeType: "neutral" as const,
  },
  {
    title: "Receita Mensal",
    value: "R$ 125.400",
    icon: TrendingUp,
    change: "+23% vs mês anterior",
    changeType: "positive" as const,
  },
]

export function DashboardCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statsData.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {stat.title}
            </CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className={`text-xs ${
              stat.changeType === 'positive' 
                ? 'text-green-600' 
                : 'text-muted-foreground'
            }`}>
              {stat.change}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}