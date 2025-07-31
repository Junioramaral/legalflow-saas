import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Plus, Eye, Edit, Trash2 } from "lucide-react"
import { ClienteForm } from "./ClienteForm"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

export interface Cliente {
  id: string
  nome: string
  tipo: "PF" | "PJ"
  documento: string
  email: string
  telefone: string
  endereco: string
  status: "Ativo" | "Inativo"
  createdAt: string
}

const mockClientes: Cliente[] = [
  {
    id: "1",
    nome: "João Silva",
    tipo: "PF",
    documento: "123.456.789-00",
    email: "joao@email.com",
    telefone: "(11) 99999-9999",
    endereco: "Rua A, 123",
    status: "Ativo",
    createdAt: "2024-01-15"
  },
  {
    id: "2", 
    nome: "Empresa XYZ Ltda",
    tipo: "PJ",
    documento: "12.345.678/0001-90",
    email: "contato@xyz.com",
    telefone: "(11) 3333-3333",
    endereco: "Av. B, 456",
    status: "Ativo",
    createdAt: "2024-01-10"
  }
]

export function ClientesList() {
  const [clientes, setClientes] = useState<Cliente[]>(mockClientes)
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingCliente, setEditingCliente] = useState<Cliente | null>(null)

  const filteredClientes = clientes.filter(cliente =>
    cliente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.documento.includes(searchTerm) ||
    cliente.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSaveCliente = (clienteData: Omit<Cliente, "id" | "createdAt">) => {
    if (editingCliente) {
      setClientes(prev => prev.map(cliente => 
        cliente.id === editingCliente.id 
          ? { ...editingCliente, ...clienteData }
          : cliente
      ))
    } else {
      const newCliente: Cliente = {
        ...clienteData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString().split('T')[0]
      }
      setClientes(prev => [...prev, newCliente])
    }
    setIsDialogOpen(false)
    setEditingCliente(null)
  }

  const handleEditCliente = (cliente: Cliente) => {
    setEditingCliente(cliente)
    setIsDialogOpen(true)
  }

  const handleDeleteCliente = (id: string) => {
    setClientes(prev => prev.filter(cliente => cliente.id !== id))
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar clientes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 w-[300px]"
            />
          </div>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingCliente(null)}>
              <Plus className="h-4 w-4 mr-2" />
              Novo Cliente
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingCliente ? "Editar Cliente" : "Novo Cliente"}
              </DialogTitle>
            </DialogHeader>
            <ClienteForm 
              cliente={editingCliente}
              onSave={handleSaveCliente}
              onCancel={() => setIsDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Clientes ({filteredClientes.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Documento</TableHead>
                <TableHead>Contato</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClientes.map((cliente) => (
                <TableRow key={cliente.id}>
                  <TableCell className="font-medium">{cliente.nome}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{cliente.tipo}</Badge>
                  </TableCell>
                  <TableCell>{cliente.documento}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{cliente.email}</div>
                      <div className="text-muted-foreground">{cliente.telefone}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={cliente.status === "Ativo" ? "default" : "secondary"}>
                      {cliente.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleEditCliente(cliente)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleDeleteCliente(cliente.id)}
                      >
                        <Trash2 className="h-4 w-4" />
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