import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Plus, Calendar, Clock, AlertTriangle } from "lucide-react"
import { PrazoForm } from "./PrazoForm"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { format, differenceInDays, parseISO } from "date-fns"
import { ptBR } from "date-fns/locale"

export interface Prazo {
  id: string
  tipo: "Prazo" | "Audiência"
  titulo: string
  processo: string
  cliente: string
  dataVencimento: string
  horaVencimento?: string
  local?: string
  status: "Pendente" | "Cumprido" | "Vencido"
  responsavel: string
  descricao: string
  prioridade: "Baixa" | "Média" | "Alta"
}

const mockPrazos: Prazo[] = [
  {
    id: "1",
    tipo: "Prazo",
    titulo: "Contestação",
    processo: "1234567-89.2024.8.26.0001",
    cliente: "João Silva",
    dataVencimento: "2024-02-15",
    status: "Pendente",
    responsavel: "Dr. Carlos Santos",
    descricao: "Prazo para apresentação de contestação",
    prioridade: "Alta"
  },
  {
    id: "2",
    tipo: "Audiência",
    titulo: "Audiência de Conciliação",
    processo: "9876543-21.2024.5.02.0001",
    cliente: "Maria Oliveira",
    dataVencimento: "2024-02-10",
    horaVencimento: "14:00",
    local: "2ª Vara do Trabalho - Sala 3",
    status: "Pendente",
    responsavel: "Dra. Ana Costa",
    descricao: "Audiência de tentativa de conciliação",
    prioridade: "Média"
  }
]

export function PrazosList() {
  const [prazos, setPrazos] = useState<Prazo[]>(mockPrazos)
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingPrazo, setEditingPrazo] = useState<Prazo | null>(null)

  const filteredPrazos = prazos.filter(prazo =>
    prazo.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prazo.processo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prazo.cliente.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSavePrazo = (prazoData: Omit<Prazo, "id">) => {
    if (editingPrazo) {
      setPrazos(prev => prev.map(prazo => 
        prazo.id === editingPrazo.id 
          ? { ...editingPrazo, ...prazoData }
          : prazo
      ))
    } else {
      const newPrazo: Prazo = {
        ...prazoData,
        id: Date.now().toString()
      }
      setPrazos(prev => [...prev, newPrazo])
    }
    setIsDialogOpen(false)
    setEditingPrazo(null)
  }

  const handleEditPrazo = (prazo: Prazo) => {
    setEditingPrazo(prazo)
    setIsDialogOpen(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pendente": return "default"
      case "Cumprido": return "outline"
      case "Vencido": return "destructive"
      default: return "default"
    }
  }

  const getPrioridadeColor = (prioridade: string) => {
    switch (prioridade) {
      case "Alta": return "destructive"
      case "Média": return "default"
      case "Baixa": return "secondary"
      default: return "default"
    }
  }

  const getDiasRestantes = (dataVencimento: string) => {
    const hoje = new Date()
    const vencimento = parseISO(dataVencimento)
    return differenceInDays(vencimento, hoje)
  }

  const formatarData = (data: string) => {
    return format(parseISO(data), "dd/MM/yyyy", { locale: ptBR })
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar prazos e audiências..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 w-[300px]"
            />
          </div>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingPrazo(null)}>
              <Plus className="h-4 w-4 mr-2" />
              Novo Prazo/Audiência
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>
                {editingPrazo ? "Editar Prazo/Audiência" : "Novo Prazo/Audiência"}
              </DialogTitle>
            </DialogHeader>
            <PrazoForm 
              prazo={editingPrazo}
              onSave={handleSavePrazo}
              onCancel={() => setIsDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Prazos e Audiências ({filteredPrazos.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tipo</TableHead>
                <TableHead>Título</TableHead>
                <TableHead>Processo/Cliente</TableHead>
                <TableHead>Vencimento</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Prioridade</TableHead>
                <TableHead>Responsável</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPrazos.map((prazo) => {
                const diasRestantes = getDiasRestantes(prazo.dataVencimento)
                return (
                  <TableRow key={prazo.id}>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {prazo.tipo === "Audiência" ? (
                          <Calendar className="h-4 w-4 text-blue-600" />
                        ) : (
                          <Clock className="h-4 w-4 text-orange-600" />
                        )}
                        <span>{prazo.tipo}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{prazo.titulo}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div className="font-mono text-xs">{prazo.processo}</div>
                        <div className="text-muted-foreground">{prazo.cliente}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div className="flex items-center space-x-1">
                          {diasRestantes < 0 && <AlertTriangle className="h-3 w-3 text-red-500" />}
                          <span>{formatarData(prazo.dataVencimento)}</span>
                        </div>
                        {prazo.horaVencimento && (
                          <div className="text-muted-foreground">{prazo.horaVencimento}</div>
                        )}
                        <div className="text-xs text-muted-foreground">
                          {diasRestantes === 0 ? "Hoje" : 
                           diasRestantes === 1 ? "Amanhã" :
                           diasRestantes > 0 ? `${diasRestantes} dias` :
                           `${Math.abs(diasRestantes)} dias atrasado`}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(prazo.status) as any}>
                        {prazo.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getPrioridadeColor(prazo.prioridade) as any}>
                        {prazo.prioridade}
                      </Badge>
                    </TableCell>
                    <TableCell>{prazo.responsavel}</TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleEditPrazo(prazo)}
                        >
                          Editar
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}