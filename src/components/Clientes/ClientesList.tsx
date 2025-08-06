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
  status: "Ativo" | "Inativo" | "Encerrado" | "Negociando"
  parte: "Autor(a)" | "Reu(a)" | "Reclamante" | "Reclamado"
  tipoContrato: "Assessoria Juridica Continua" | "Quota Litius(êxito)" | "Valor fixo" | "Por Hora" | "Cobrança" | "Consulta" | "Demanda" | "Contratos"
  
  // Dados Básicos
  nomeFantasia?: string // Apenas PJ
  
  // Contatos
  telefoneComercial?: string
  celular?: string
  emailCobranca?: string
  
  // Endereço
  cep: string
  rua: string
  numero: string
  complemento?: string
  bairro: string
  cidade: string
  estado: string
  pais: string
  
  // Campos específicos PF
  cpf?: string
  rg?: string
  orgaoEmissor?: string
  ufEmissor?: string
  dataNascimento?: string
  nacionalidade?: string
  estadoCivil?: "Solteiro(a)" | "Casado(a)" | "Divorciado(a)" | "Viúvo(a)" | "União Estável"
  profissao?: string
  nomeMae?: string
  nomePai?: string
  
  // Campos específicos PJ
  cnpj?: string
  inscricaoEstadual?: string
  inscricaoMunicipal?: string
  dataFundacao?: string
  naturezaJuridica?: string
  atividadePrincipal?: string
  atividadesSecundarias?: string
  capitalSocial?: number
  representanteLegal?: string
  
  // Campos adicionais
  observacoes?: string
  origemCliente?: "Indicação" | "Website" | "Redes Sociais" | "Evento" | "Outro"
  
  createdAt: string
}

export function ClientesList() {
  const [clientes, setClientes] = useState<Cliente[]>([
    {
      id: "1",
      nome: "João Silva Santos",
      tipo: "PF",
      documento: "123.456.789-00",
      email: "joao@email.com",
      telefone: "(11) 99999-9999",
      status: "Ativo",
      parte: "Autor(a)",
      tipoContrato: "Valor fixo",
      cep: "01310-100",
      rua: "Av. Paulista",
      numero: "1000",
      complemento: "Apto 101",
      bairro: "Bela Vista",
      cidade: "São Paulo",
      estado: "SP",
      pais: "Brasil",
      createdAt: "2024-01-15"
    },
    {
      id: "2",
      nome: "Empresa ABC Ltda",
      tipo: "PJ",
      documento: "12.345.678/0001-90",
      email: "contato@empresaabc.com",
      telefone: "(11) 88888-8888",
      status: "Ativo",
      parte: "Reclamante",
      tipoContrato: "Assessoria Juridica Continua",
      cep: "04038-001",
      rua: "Rua Vergueiro",
      numero: "2000",
      complemento: "Sala 202",
      bairro: "Vila Mariana",
      cidade: "São Paulo",
      estado: "SP",
      pais: "Brasil",
      createdAt: "2024-01-20"
    },
    {
      id: "3",
      nome: "Maria Oliveira",
      tipo: "PF",
      documento: "987.654.321-00",
      email: "maria@email.com",
      telefone: "(11) 77777-7777",
      status: "Encerrado",
      parte: "Reu(a)",
      tipoContrato: "Quota Litius(êxito)",
      cep: "05407-002",
      rua: "Rua Teodoro Sampaio",
      numero: "500",
      complemento: "",
      bairro: "Pinheiros",
      cidade: "São Paulo",
      estado: "SP",
      pais: "Brasil",
      createdAt: "2024-01-25"
    }
  ])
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
                <TableHead>Email</TableHead>
                <TableHead>Telefone</TableHead>
                <TableHead>Parte</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClientes.map((cliente) => (
                <TableRow key={cliente.id}>
                  <TableCell className="font-medium">{cliente.nome}</TableCell>
                  <TableCell>
                    <Badge variant={cliente.tipo === "PF" ? "default" : "secondary"}>
                      {cliente.tipo}
                    </Badge>
                  </TableCell>
                  <TableCell>{cliente.documento}</TableCell>
                  <TableCell>{cliente.email}</TableCell>
                  <TableCell>{cliente.telefone}</TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {cliente.parte}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={
                        cliente.status === "Ativo" ? "default" : 
                        cliente.status === "Negociando" ? "secondary" :
                        "destructive"
                      }
                    >
                      {cliente.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditCliente(cliente)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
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