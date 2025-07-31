import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus, TrendingUp, TrendingDown } from "lucide-react"
import { FinanceiroForm } from "./FinanceiroForm"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { format, parseISO } from "date-fns"
import { ptBR } from "date-fns/locale"

export interface Movimentacao {
  id: string
  tipo: "Receita" | "Despesa"
  categoria: string
  descricao: string
  valor: number
  data: string
  status: "Pendente" | "Pago" | "Recebido" | "Vencido"
  cliente?: string
  processo?: string
  contaBancaria: string
}

const mockMovimentacoes: Movimentacao[] = [
  {
    id: "1",
    tipo: "Receita",
    categoria: "Honorários",
    descricao: "Honorários contratuais - João Silva",
    valor: 5000,
    data: "2024-02-15",
    status: "Pendente",
    cliente: "João Silva",
    processo: "1234567-89.2024.8.26.0001",
    contaBancaria: "Banco do Brasil"
  },
  {
    id: "2",
    tipo: "Despesa",
    categoria: "Custas Processuais",
    descricao: "Custas iniciais - Ação de Cobrança",
    valor: 500,
    data: "2024-02-10",
    status: "Pago",
    processo: "1234567-89.2024.8.26.0001",
    contaBancaria: "Banco do Brasil"
  },
  {
    id: "3",
    tipo: "Receita",
    categoria: "Honorários de Êxito",
    descricao: "Êxito em ação trabalhista",
    valor: 15000,
    data: "2024-02-05",
    status: "Recebido",
    cliente: "Maria Oliveira",
    processo: "9876543-21.2024.5.02.0001",
    contaBancaria: "Itaú"
  }
]

export function FinanceiroList() {
  const [movimentacoes, setMovimentacoes] = useState<Movimentacao[]>(mockMovimentacoes)
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingMovimentacao, setEditingMovimentacao] = useState<Movimentacao | null>(null)
  const [tipoForm, setTipoForm] = useState<"Receita" | "Despesa">("Receita")

  const filteredMovimentacoes = movimentacoes.filter(mov =>
    mov.descricao.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mov.categoria.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mov.cliente?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mov.processo?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const receitas = filteredMovimentacoes.filter(mov => mov.tipo === "Receita")
  const despesas = filteredMovimentacoes.filter(mov => mov.tipo === "Despesa")

  const totalReceitas = receitas.reduce((total, mov) => 
    mov.status === "Recebido" ? total + mov.valor : total, 0
  )
  
  const totalDespesas = despesas.reduce((total, mov) => 
    mov.status === "Pago" ? total + mov.valor : total, 0
  )

  const saldoAtual = totalReceitas - totalDespesas

  const handleSaveMovimentacao = (movData: Omit<Movimentacao, "id">) => {
    if (editingMovimentacao) {
      setMovimentacoes(prev => prev.map(mov => 
        mov.id === editingMovimentacao.id 
          ? { ...editingMovimentacao, ...movData }
          : mov
      ))
    } else {
      const newMovimentacao: Movimentacao = {
        ...movData,
        id: Date.now().toString()
      }
      setMovimentacoes(prev => [...prev, newMovimentacao])
    }
    setIsDialogOpen(false)
    setEditingMovimentacao(null)
  }

  const handleEditMovimentacao = (movimentacao: Movimentacao) => {
    setEditingMovimentacao(movimentacao)
    setTipoForm(movimentacao.tipo)
    setIsDialogOpen(true)
  }

  const openNewForm = (tipo: "Receita" | "Despesa") => {
    setTipoForm(tipo)
    setEditingMovimentacao(null)
    setIsDialogOpen(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Recebido":
      case "Pago": return "default"
      case "Pendente": return "secondary"
      case "Vencido": return "destructive"
      default: return "default"
    }
  }

  const formatarValor = (valor: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor)
  }

  const formatarData = (data: string) => {
    return format(parseISO(data), "dd/MM/yyyy", { locale: ptBR })
  }

  return (
    <div className="space-y-4">
      {/* Cards de Resumo */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Receitas</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {formatarValor(totalReceitas)}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Despesas</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {formatarValor(totalDespesas)}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Saldo Atual</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${saldoAtual >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatarValor(saldoAtual)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtros e Ações */}
      <div className="flex justify-between items-center">
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar movimentações..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8 w-[300px]"
          />
        </div>
        
        <div className="flex space-x-2">
          <Button onClick={() => openNewForm("Receita")} className="bg-green-600 hover:bg-green-700">
            <Plus className="h-4 w-4 mr-2" />
            Nova Receita
          </Button>
          <Button onClick={() => openNewForm("Despesa")} variant="destructive">
            <Plus className="h-4 w-4 mr-2" />
            Nova Despesa
          </Button>
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingMovimentacao ? 
                `Editar ${editingMovimentacao.tipo}` : 
                `Nova ${tipoForm}`
              }
            </DialogTitle>
          </DialogHeader>
          <FinanceiroForm 
            movimentacao={editingMovimentacao}
            tipo={tipoForm}
            onSave={handleSaveMovimentacao}
            onCancel={() => setIsDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Tabs de Movimentações */}
      <Tabs defaultValue="todas">
        <TabsList>
          <TabsTrigger value="todas">Todas ({filteredMovimentacoes.length})</TabsTrigger>
          <TabsTrigger value="receitas">Receitas ({receitas.length})</TabsTrigger>
          <TabsTrigger value="despesas">Despesas ({despesas.length})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="todas">
          <MovimentacoesTable 
            movimentacoes={filteredMovimentacoes}
            onEdit={handleEditMovimentacao}
            formatarValor={formatarValor}
            formatarData={formatarData}
            getStatusColor={getStatusColor}
          />
        </TabsContent>
        
        <TabsContent value="receitas">
          <MovimentacoesTable 
            movimentacoes={receitas}
            onEdit={handleEditMovimentacao}
            formatarValor={formatarValor}
            formatarData={formatarData}
            getStatusColor={getStatusColor}
          />
        </TabsContent>
        
        <TabsContent value="despesas">
          <MovimentacoesTable 
            movimentacoes={despesas}
            onEdit={handleEditMovimentacao}
            formatarValor={formatarValor}
            formatarData={formatarData}
            getStatusColor={getStatusColor}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}

interface MovimentacoesTableProps {
  movimentacoes: Movimentacao[]
  onEdit: (mov: Movimentacao) => void
  formatarValor: (valor: number) => string
  formatarData: (data: string) => string
  getStatusColor: (status: string) => string
}

function MovimentacoesTable({ 
  movimentacoes, 
  onEdit, 
  formatarValor, 
  formatarData, 
  getStatusColor 
}: MovimentacoesTableProps) {
  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tipo</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Descrição</TableHead>
              <TableHead>Valor</TableHead>
              <TableHead>Data</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Cliente/Processo</TableHead>
              <TableHead>Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {movimentacoes.map((mov) => (
              <TableRow key={mov.id}>
                <TableCell>
                  <Badge variant={mov.tipo === "Receita" ? "default" : "destructive"}>
                    {mov.tipo}
                  </Badge>
                </TableCell>
                <TableCell>{mov.categoria}</TableCell>
                <TableCell>{mov.descricao}</TableCell>
                <TableCell className={mov.tipo === "Receita" ? "text-green-600" : "text-red-600"}>
                  {formatarValor(mov.valor)}
                </TableCell>
                <TableCell>{formatarData(mov.data)}</TableCell>
                <TableCell>
                  <Badge variant={getStatusColor(mov.status) as any}>
                    {mov.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="text-sm">
                    {mov.cliente && <div>{mov.cliente}</div>}
                    {mov.processo && <div className="text-muted-foreground font-mono text-xs">{mov.processo}</div>}
                  </div>
                </TableCell>
                <TableCell>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => onEdit(mov)}
                  >
                    Editar
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}