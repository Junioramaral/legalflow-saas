import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const recentProcesses = [
  {
    id: "1",
    number: "5001234-56.2024.8.26.0100",
    client: "João Silva",
    type: "Trabalhista",
    status: "Em Andamento",
    lastUpdate: "2 horas atrás",
  },
  {
    id: "2", 
    number: "1002345-67.2024.8.26.0200",
    client: "Maria Santos",
    type: "Civil",
    status: "Aguardando Documentos",
    lastUpdate: "1 dia atrás",
  },
  {
    id: "3",
    number: "2003456-78.2024.8.26.0300",
    client: "Empresa ABC Ltda",
    type: "Empresarial",
    status: "Recurso",
    lastUpdate: "3 dias atrás",
  },
  {
    id: "4",
    number: "3004567-89.2024.8.26.0400", 
    client: "Pedro Costa",
    type: "Criminal",
    status: "Arquivado",
    lastUpdate: "1 semana atrás",
  },
]

const statusColors = {
  "Em Andamento": "bg-blue-100 text-blue-800",
  "Aguardando Documentos": "bg-yellow-100 text-yellow-800", 
  "Recurso": "bg-purple-100 text-purple-800",
  "Arquivado": "bg-gray-100 text-gray-800",
}

export function RecentProcesses() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Processos Recentes</CardTitle>
        <CardDescription>
          Últimas movimentações nos seus processos
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentProcesses.map((process) => (
            <div key={process.id} className="flex items-center justify-between border-b border-border pb-3 last:border-0">
              <div className="space-y-1">
                <p className="text-sm font-medium leading-none">
                  {process.number}
                </p>
                <p className="text-sm text-muted-foreground">
                  {process.client} • {process.type}
                </p>
              </div>
              <div className="text-right space-y-1">
                <Badge 
                  className={statusColors[process.status as keyof typeof statusColors]}
                  variant="secondary"
                >
                  {process.status}
                </Badge>
                <p className="text-xs text-muted-foreground">
                  {process.lastUpdate}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}