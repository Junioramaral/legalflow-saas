import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Plus, Eye, Edit, FileText } from "lucide-react"
import { ProcessoForm } from "./ProcessoForm"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

export interface Processo {
  id: string
  numero: string
  tipo: string
  cliente: string
  vara: string
  comarca: string
  status: "Em Andamento" | "Suspenso" | "Encerrado" | "Arquivado"
  valorCausa?: string
  dataAbertura: string
  advogadoResponsavel: string
  objeto: string
}

const mockProcessos: Processo[] = [
  {
    id: "1",
    numero: "1234567-89.2024.8.26.0001",
    tipo: "Ação de Cobrança",
    cliente: "João Silva",
    vara: "1ª Vara Cível",
    comarca: "São Paulo",
    status: "Em Andamento",
    valorCausa: "R$ 50.000,00",
    dataAbertura: "2024-01-15",
    advogadoResponsavel: "Dr. Carlos Santos",
    objeto: "Cobrança de débitos em aberto"
  },
  {
    id: "2",
    numero: "9876543-21.2024.5.02.0001",
    tipo: "Ação Trabalhista",
    cliente: "Maria Oliveira",
    vara: "2ª Vara do Trabalho",
    comarca: "Rio de Janeiro",
    status: "Suspenso",
    valorCausa: "R$ 80.000,00",
    dataAbertura: "2024-01-10",
    advogadoResponsavel: "Dra. Ana Costa",
    objeto: "Rescisão indireta de contrato de trabalho"
  }
]

export function ProcessosList() {
  const [processos, setProcessos] = useState<Processo[]>(mockProcessos)
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingProcesso, setEditingProcesso] = useState<Processo | null>(null)

  const filteredProcessos = processos.filter(processo =>
    processo.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
    processo.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
    processo.tipo.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSaveProcesso = (processoData: Omit<Processo, "id">) => {
    if (editingProcesso) {
      setProcessos(prev => prev.map(processo => 
        processo.id === editingProcesso.id 
          ? { ...editingProcesso, ...processoData }
          : processo
      ))
    } else {
      const newProcesso: Processo = {
        ...processoData,
        id: Date.now().toString()
      }
      setProcessos(prev => [...prev, newProcesso])
    }
    setIsDialogOpen(false)
    setEditingProcesso(null)
  }

  const handleEditProcesso = (processo: Processo) => {
    setEditingProcesso(processo)
    setIsDialogOpen(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Em Andamento": return "default"
      case "Suspenso": return "secondary"
      case "Encerrado": return "outline"
      case "Arquivado": return "destructive"
      default: return "default"
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar processos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 w-[300px]"
            />
          </div>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingProcesso(null)}>
              <Plus className="h-4 w-4 mr-2" />
              Novo Processo
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>
                {editingProcesso ? "Editar Processo" : "Novo Processo"}
              </DialogTitle>
            </DialogHeader>
            <ProcessoForm 
              processo={editingProcesso}
              onSave={handleSaveProcesso}
              onCancel={() => setIsDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Processos ({filteredProcessos.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Número</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Vara/Comarca</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Valor da Causa</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProcessos.map((processo) => (
                <TableRow key={processo.id}>
                  <TableCell className="font-mono text-sm">{processo.numero}</TableCell>
                  <TableCell>{processo.tipo}</TableCell>
                  <TableCell>{processo.cliente}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{processo.vara}</div>
                      <div className="text-muted-foreground">{processo.comarca}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(processo.status) as any}>
                      {processo.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{processo.valorCausa}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleEditProcesso(processo)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <FileText className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}