import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/ui/use-toast"
import { 
  validateCPF, 
  validateCNPJ, 
  formatCPF, 
  formatCNPJ, 
  formatPhone, 
  formatCEP, 
  consultarCEP 
} from "@/lib/validations"
import { Cliente } from "./ClientesList"

interface ClienteFormProps {
  cliente?: Cliente | null
  onSave: (data: Omit<Cliente, "id" | "createdAt">) => void
  onCancel: () => void
}

export function ClienteForm({ cliente, onSave, onCancel }: ClienteFormProps) {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    nome: cliente?.nome || "",
    tipo: cliente?.tipo || "PF" as "PF" | "PJ",
    documento: cliente?.documento || "",
    email: cliente?.email || "",
    telefone: cliente?.telefone || "",
    status: cliente?.status || "Ativo" as "Ativo" | "Inativo" | "Encerrado" | "Negociando",
    parte: cliente?.parte || "Autor(a)" as "Autor(a)" | "Reu(a)" | "Reclamante" | "Reclamado",
    tipoContrato: cliente?.tipoContrato || "Assessoria Juridica Continua" as "Assessoria Juridica Continua" | "Quota Litius(êxito)" | "Valor fixo" | "Por Hora" | "Cobrança" | "Consulta" | "Demanda" | "Contratos",
    // Endereço
    cep: cliente?.cep || "",
    rua: cliente?.rua || "",
    numero: cliente?.numero || "",
    complemento: cliente?.complemento || "",
    bairro: cliente?.bairro || "",
    cidade: cliente?.cidade || "",
    estado: cliente?.estado || ""
  })
  const [loadingCEP, setLoadingCEP] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validação de documento
    if (formData.tipo === "PF" && !validateCPF(formData.documento)) {
      toast({
        title: "Erro de validação",
        description: "CPF inválido. Verifique os dados inseridos.",
        variant: "destructive"
      })
      return
    }
    
    if (formData.tipo === "PJ" && !validateCNPJ(formData.documento)) {
      toast({
        title: "Erro de validação", 
        description: "CNPJ inválido. Verifique os dados inseridos.",
        variant: "destructive"
      })
      return
    }
    
    onSave(formData)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleDocumentoChange = (value: string) => {
    const formatted = formData.tipo === "PF" ? formatCPF(value) : formatCNPJ(value)
    setFormData(prev => ({ ...prev, documento: formatted }))
  }

  const handleTelefoneChange = (value: string) => {
    const formatted = formatPhone(value)
    setFormData(prev => ({ ...prev, telefone: formatted }))
  }

  const handleCEPChange = async (value: string) => {
    const formatted = formatCEP(value)
    setFormData(prev => ({ ...prev, cep: formatted }))
    
    // Consultar CEP quando completo
    if (formatted.replace(/\D/g, '').length === 8) {
      setLoadingCEP(true)
      const endereco = await consultarCEP(formatted)
      if (endereco) {
        setFormData(prev => ({
          ...prev,
          rua: endereco.rua,
          bairro: endereco.bairro,
          cidade: endereco.cidade,
          estado: endereco.estado
        }))
        toast({
          title: "CEP encontrado",
          description: "Endereço preenchido automaticamente."
        })
      } else {
        toast({
          title: "CEP não encontrado",
          description: "Verifique o CEP informado.",
          variant: "destructive"
        })
      }
      setLoadingCEP(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Dados Principais */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Dados Principais</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="nome">Nome/Razão Social *</Label>
            <Input
              id="nome"
              value={formData.nome}
              onChange={(e) => handleInputChange("nome", e.target.value)}
              placeholder="Nome completo ou razão social"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="tipo">Tipo de Cliente *</Label>
            <Select value={formData.tipo} onValueChange={(value) => {
              setFormData(prev => ({ ...prev, tipo: value as "PF" | "PJ", documento: "" }))
            }}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione o tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PF">Pessoa Física</SelectItem>
                <SelectItem value="PJ">Pessoa Jurídica</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="documento">
              {formData.tipo === "PF" ? "CPF *" : "CNPJ *"}
            </Label>
            <Input
              id="documento"
              value={formData.documento}
              onChange={(e) => handleDocumentoChange(e.target.value)}
              placeholder={formData.tipo === "PF" ? "000.000.000-00" : "00.000.000/0000-00"}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="email@exemplo.com"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="telefone">Telefone</Label>
            <Input
              id="telefone"
              value={formData.telefone}
              onChange={(e) => handleTelefoneChange(e.target.value)}
              placeholder="(11) 99999-9999"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select value={formData.status} onValueChange={(value) => handleInputChange("status", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione o status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Ativo">Ativo</SelectItem>
                <SelectItem value="Inativo">Inativo</SelectItem>
                <SelectItem value="Encerrado">Encerrado</SelectItem>
                <SelectItem value="Negociando">Negociando</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="parte">Parte</Label>
            <Select value={formData.parte} onValueChange={(value) => handleInputChange("parte", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione a parte" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Autor(a)">Autor(a)</SelectItem>
                <SelectItem value="Reu(a)">Réu(Ré)</SelectItem>
                <SelectItem value="Reclamante">Reclamante</SelectItem>
                <SelectItem value="Reclamado">Reclamado</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="tipoContrato">Tipo de Contrato</Label>
            <Select value={formData.tipoContrato} onValueChange={(value) => handleInputChange("tipoContrato", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione o tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Assessoria Juridica Continua">Assessoria Jurídica Contínua</SelectItem>
                <SelectItem value="Quota Litius(êxito)">Quota Litis (êxito)</SelectItem>
                <SelectItem value="Valor fixo">Valor Fixo</SelectItem>
                <SelectItem value="Por Hora">Por Hora</SelectItem>
                <SelectItem value="Cobrança">Cobrança</SelectItem>
                <SelectItem value="Consulta">Consulta</SelectItem>
                <SelectItem value="Demanda">Demanda</SelectItem>
                <SelectItem value="Contratos">Contratos</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Endereço */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Endereço</h3>
        
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="cep">CEP</Label>
            <Input
              id="cep"
              value={formData.cep}
              onChange={(e) => handleCEPChange(e.target.value)}
              placeholder="00000-000"
              disabled={loadingCEP}
            />
            {loadingCEP && <span className="text-xs text-muted-foreground">Consultando CEP...</span>}
          </div>
          
          <div className="space-y-2 col-span-2">
            <Label htmlFor="rua">Rua</Label>
            <Input
              id="rua"
              value={formData.rua}
              onChange={(e) => handleInputChange("rua", e.target.value)}
              placeholder="Nome da rua"
            />
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label htmlFor="numero">Número</Label>
            <Input
              id="numero"
              value={formData.numero}
              onChange={(e) => handleInputChange("numero", e.target.value)}
              placeholder="123"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="complemento">Complemento</Label>
            <Input
              id="complemento"
              value={formData.complemento}
              onChange={(e) => handleInputChange("complemento", e.target.value)}
              placeholder="Apto, Sala, etc."
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="bairro">Bairro</Label>
            <Input
              id="bairro"
              value={formData.bairro}
              onChange={(e) => handleInputChange("bairro", e.target.value)}
              placeholder="Nome do bairro"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="cidade">Cidade</Label>
            <Input
              id="cidade"
              value={formData.cidade}
              onChange={(e) => handleInputChange("cidade", e.target.value)}
              placeholder="Nome da cidade"
            />
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label htmlFor="estado">Estado</Label>
            <Input
              id="estado"
              value={formData.estado}
              onChange={(e) => handleInputChange("estado", e.target.value)}
              placeholder="UF"
              maxLength={2}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">
          {cliente ? "Atualizar" : "Salvar"}
        </Button>
      </div>
    </form>
  )
}