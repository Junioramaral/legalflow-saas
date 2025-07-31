import { AppLayout } from "@/components/Layout/AppLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, FileText, DollarSign, Users, BarChart3, Download } from "lucide-react"

const relatoriosDisponiveis = [
  {
    id: "clientes",
    titulo: "Relatório de Clientes",
    descricao: "Lista completa de clientes com filtros por status, tipo e período",
    icone: Users,
    categoria: "Gestão",
    cor: "bg-blue-500"
  },
  {
    id: "processos",
    titulo: "Relatório de Processos",
    descricao: "Processos por status, vara, tipo de ação e período",
    icone: FileText,
    categoria: "Jurídico",
    cor: "bg-green-500"
  },
  {
    id: "financeiro",
    titulo: "Relatório Financeiro",
    descricao: "Receitas, despesas e fluxo de caixa detalhado",
    icone: DollarSign,
    categoria: "Financeiro",
    cor: "bg-yellow-500"
  },
  {
    id: "prazos",
    titulo: "Relatório de Prazos",
    descricao: "Prazos vencidos, próximos ao vencimento e audiências",
    icone: Calendar,
    categoria: "Jurídico",
    cor: "bg-red-500"
  },
  {
    id: "produtividade",
    titulo: "Relatório de Produtividade",
    descricao: "Análise de produtividade por advogado e período",
    icone: BarChart3,
    categoria: "Gestão",
    cor: "bg-purple-500"
  },
  {
    id: "dre",
    titulo: "DRE Simplificado",
    descricao: "Demonstração do Resultado do Exercício",
    icone: BarChart3,
    categoria: "Financeiro",
    cor: "bg-indigo-500"
  }
]

const relatoriosRecentes = [
  {
    nome: "Clientes - Janeiro 2024",
    data: "15/02/2024",
    tipo: "PDF",
    tamanho: "2.3 MB"
  },
  {
    nome: "Financeiro - Q4 2023",
    data: "10/02/2024", 
    tipo: "Excel",
    tamanho: "1.8 MB"
  },
  {
    nome: "Processos por Status",
    data: "05/02/2024",
    tipo: "PDF",
    tamanho: "3.1 MB"
  }
]

export default function Relatorios() {
  const handleGerarRelatorio = (relatorioId: string) => {
    console.log(`Gerando relatório: ${relatorioId}`)
    // Aqui seria implementada a lógica de geração do relatório
  }

  const getCategoriaColor = (categoria: string) => {
    switch (categoria) {
      case "Gestão": return "bg-blue-100 text-blue-800"
      case "Jurídico": return "bg-green-100 text-green-800"
      case "Financeiro": return "bg-yellow-100 text-yellow-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <AppLayout>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Relatórios</h1>
          <p className="text-muted-foreground">
            Gere relatórios detalhados sobre todas as áreas do escritório
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Relatórios Disponíveis */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Relatórios Disponíveis</h2>
          
          <div className="grid gap-4">
            {relatoriosDisponiveis.map((relatorio) => {
              const IconeComponent = relatorio.icone
              return (
                <Card key={relatorio.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${relatorio.cor} text-white`}>
                          <IconeComponent className="h-5 w-5" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{relatorio.titulo}</CardTitle>
                          <Badge 
                            variant="secondary" 
                            className={getCategoriaColor(relatorio.categoria)}
                          >
                            {relatorio.categoria}
                          </Badge>
                        </div>
                      </div>
                      <Button 
                        size="sm"
                        onClick={() => handleGerarRelatorio(relatorio.id)}
                      >
                        Gerar
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription>{relatorio.descricao}</CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Relatórios Recentes e Estatísticas */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Estatísticas Rápidas</h2>
          
          {/* Cards de Estatísticas */}
          <div className="grid gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total de Clientes</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">247</div>
                <p className="text-xs text-muted-foreground">
                  +12% em relação ao mês anterior
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Processos Ativos</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">156</div>
                <p className="text-xs text-muted-foreground">
                  8 novos esta semana
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Receita Mensal</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">R$ 85.420</div>
                <p className="text-xs text-muted-foreground">
                  +23% em relação ao mês anterior
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Prazos esta Semana</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">
                  3 vencendo hoje
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Relatórios Recentes */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Relatórios Recentes</CardTitle>
              <CardDescription>
                Seus últimos relatórios gerados
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {relatoriosRecentes.map((relatorio, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">{relatorio.nome}</p>
                        <p className="text-xs text-muted-foreground">
                          {relatorio.data} • {relatorio.tipo} • {relatorio.tamanho}
                        </p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      <Download className="h-3 w-3 mr-1" />
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}